/*
 * launcher.c - C launcher that boots the bundled full Tester web simulator.
 *
 * The web simulator (Tester 66-release build) lives verbatim under web/.
 * Its backend web/serve.py is Python and is kept byte-for-byte unchanged —
 * mixing C (native shell + launcher) with Python (proven backend) is exactly
 * what keeps every one of the roughly 40 API endpoints bug-free.
 *
 * Responsibilities:
 *   1. Locate a usable python interpreter (python, py, python3, common paths).
 *   2. Start web/serve.py hidden in the background with W11SIM_NO_BROWSER=1.
 *   3. Poll http://127.0.0.1:<port>/index.html until it answers (or timeout).
 *   4. Open the system browser at the ready URL.
 *   5. Quit / restart helpers for the tray menu.
 *
 * Version 36.0.26350.5613
 */
#include "sim.h"
#include <shellapi.h>
#include <winsock2.h>
#include <ws2tcpip.h>

#define SIM_DEFAULT_PORT 8765

/* module state */
static HANDLE g_serverProc = NULL;   /* handle of the spawned python serve.py */
static DWORD  g_serverPid  = 0;
static int    g_running    = 0;

/* ---------------- public queries ---------------- */
int sim_launcher_is_running(void) { return g_running; }
DWORD sim_launcher_pid(void) { return g_serverPid; }

int sim_launcher_port(void)
{
    const char *p = getenv("W11SIM_PORT");
    if (p && *p) {
        int n = atoi(p);
        if (n > 0 && n < 65536) return n;
    }
    return SIM_DEFAULT_PORT;
}

/* Resolve absolute path to web/serve.py from the executable's directory. */
static void launcher_web_path(char *out, DWORD cap, const char *leaf)
{
    char dir[MAX_PATH];
    DWORD n = GetModuleFileNameA(NULL, dir, MAX_PATH);
    if (n > 0) {
        char *slash = strrchr(dir, '\\');
        if (slash) *slash = '\0';
    } else {
        strcpy(dir, ".");
    }
    _snprintf(out, cap, "%s\\web\\%s", dir, leaf);
}

/*
 * Verify a candidate python actually runs by spawning it with `--version`
 * and capturing stdout. This rejects the WindowsApps python.exe stub, which
 * is a symlink to AppInstallerPythonRedirector.exe and merely opens the
 * Microsoft Store instead of executing code.
 */
static int launcher_python_works(const char *exe)
{
    char cmdline[MAX_PATH + 64];
    char outbuf[256];
    HANDLE hRead, hWrite;
    SECURITY_ATTRIBUTES sa;
    STARTUPINFOA si;
    PROCESS_INFORMATION pi;
    DWORD read = 0;
    int ok = 0;

    sa.nLength = sizeof(sa);
    sa.lpSecurityDescriptor = NULL;
    sa.bInheritHandle = TRUE;
    if (!CreatePipe(&hRead, &hWrite, &sa, 0)) return 0;
    SetHandleInformation(hRead, HANDLE_FLAG_INHERIT, 0);

    memset(&si, 0, sizeof(si));
    si.cb = sizeof(si);
    si.dwFlags = STARTF_USESTDHANDLES | STARTF_USESHOWWINDOW;
    si.hStdOutput = hWrite;
    si.hStdError = hWrite;
    si.wShowWindow = SW_HIDE;
    memset(&pi, 0, sizeof(pi));

    _snprintf(cmdline, sizeof(cmdline), "\"%s\" --version", exe);
    if (CreateProcessA(exe, cmdline, NULL, NULL, TRUE, CREATE_NO_WINDOW,
                       NULL, NULL, &si, &pi)) {
        WaitForSingleObject(pi.hProcess, 3000);
        CloseHandle(hWrite); hWrite = NULL;
        if (ReadFile(hRead, outbuf, sizeof(outbuf) - 1, &read, NULL) && read > 0) {
            outbuf[read] = '\0';
            /* a real python prints "Python 3.x"; the store stub prints nothing */
            if (strstr(outbuf, "Python")) ok = 1;
        }
        CloseHandle(pi.hThread);
        CloseHandle(pi.hProcess);
    }
    if (hWrite) CloseHandle(hWrite);
    CloseHandle(hRead);
    return ok;
}

/*
 * Find a WORKING python interpreter. Order:
 *   1. W11SIM_PYTHON env override
 *   2. PATH: python.exe, py.exe, python3.exe  (each verified — skips Store stub)
 *   3. WorkBuddy bundled python (glob the versions folder)
 *   4. common install locations for the current user / all users
 * Writes a full path into out. Every candidate is executed with --version.
 */
static int launcher_find_python(char *out, DWORD cap)
{
    const char *env = getenv("W11SIM_PYTHON");
    char buf[MAX_PATH];
    const char *names[] = { "python.exe", "py.exe", "python3.exe" };
    int i;

    if (env && *env) {
        _snprintf(out, cap, "%s", env);
        if (launcher_python_works(out)) return 1;
    }

    /* PATH lookup via SearchPathA — verify each so the Store stub is skipped */
    for (i = 0; i < (int)(sizeof(names)/sizeof(names[0])); i++) {
        if (SearchPathA(NULL, names[i], NULL, MAX_PATH, buf, NULL) > 0) {
            _snprintf(out, cap, "%s", buf);
            if (launcher_python_works(out)) return 1;
        }
    }

    /* WorkBuddy bundled python: %USERPROFILE%\.workbuddy\binaries\python\versions\*\python.exe */
    {
        char userprofile[MAX_PATH];
        if (GetEnvironmentVariableA("USERPROFILE", userprofile, MAX_PATH) > 0) {
            char pattern[MAX_PATH], verdir[MAX_PATH];
            WIN32_FIND_DATAA fd;
            HANDLE h;
            _snprintf(pattern, MAX_PATH,
                      "%s\\.workbuddy\\binaries\\python\\versions\\*", userprofile);
            h = FindFirstFileA(pattern, &fd);
            if (h != INVALID_HANDLE_VALUE) {
                do {
                    if (!(fd.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY)) continue;
                    if (!strcmp(fd.cFileName, ".") || !strcmp(fd.cFileName, "..")) continue;
                    _snprintf(verdir, MAX_PATH,
                              "%s\\.workbuddy\\binaries\\python\\versions\\%s\\python.exe",
                              userprofile, fd.cFileName);
                    if (launcher_python_works(verdir)) {
                        _snprintf(out, cap, "%s", verdir);
                        FindClose(h);
                        return 1;
                    }
                } while (FindNextFileA(h, &fd));
                FindClose(h);
            }
        }
    }

    /* common per-user / program-files locations (best effort, verified) */
    {
        char local[MAX_PATH], pf[MAX_PATH], pf86[MAX_PATH];
        const char *suffixes[] = {
            "\\Python313\\python.exe", "\\Python312\\python.exe",
            "\\Python311\\python.exe", "\\Python310\\python.exe",
            "\\Python39\\python.exe"
        };
        int j;
        if (GetEnvironmentVariableA("LOCALAPPDATA", local, MAX_PATH) == 0) strcpy(local, "");
        if (GetEnvironmentVariableA("ProgramFiles", pf, MAX_PATH) == 0) strcpy(pf, "");
        if (GetEnvironmentVariableA("ProgramFiles(x86)", pf86, MAX_PATH) == 0) strcpy(pf86, "");
        for (j = 0; j < (int)(sizeof(suffixes)/sizeof(suffixes[0])); j++) {
            char cand[MAX_PATH];
            if (*local) {
                _snprintf(cand, MAX_PATH, "%s\\Programs%s", local, suffixes[j]);
                if (launcher_python_works(cand)) { _snprintf(out, cap, "%s", cand); return 1; }
            }
            if (*pf) {
                _snprintf(cand, MAX_PATH, "%s%s", pf, suffixes[j]);
                if (launcher_python_works(cand)) { _snprintf(out, cap, "%s", cand); return 1; }
            }
            if (*pf86) {
                _snprintf(cand, MAX_PATH, "%s%s", pf86, suffixes[j]);
                if (launcher_python_works(cand)) { _snprintf(out, cap, "%s", cand); return 1; }
            }
        }
    }
    return 0;
}

/* Lightweight TCP connect probe — returns 1 if something is listening. */
static int launcher_port_open(int port)
{
    WSADATA wsa;
    SOCKET s;
    struct sockaddr_in addr;
    int ok = 0;

    if (WSAStartup(MAKEWORD(2,2), &wsa) != 0) return 0;
    s = socket(AF_INET, SOCK_STREAM, 0);
    if (s != INVALID_SOCKET) {
        DWORD timeout = 200; /* ms */
        setsockopt(s, SOL_SOCKET, SO_RCVTIMEO, (const char*)&timeout, sizeof(timeout));
        setsockopt(s, SOL_SOCKET, SO_SNDTIMEO, (const char*)&timeout, sizeof(timeout));
        memset(&addr, 0, sizeof(addr));
        addr.sin_family = AF_INET;
        addr.sin_port = htons((unsigned short)port);
        addr.sin_addr.s_addr = inet_addr("127.0.0.1");
        if (connect(s, (struct sockaddr*)&addr, sizeof(addr)) == 0) ok = 1;
        closesocket(s);
    }
    WSACleanup();
    return ok;
}

/* Spawn serve.py hidden. Returns 1 on success. */
static int launcher_spawn_server(const char *python, int port)
{
    char servePath[MAX_PATH], cmdline[MAX_PATH*2], cwd[MAX_PATH];
    STARTUPINFOA si;
    PROCESS_INFORMATION pi;
    char portEnv[64];

    launcher_web_path(servePath, MAX_PATH, "serve.py");
    if (GetFileAttributesA(servePath) == INVALID_FILE_ATTRIBUTES) return 0;

    /* pass port + suppress the backend's own browser launch */
    _snprintf(portEnv, sizeof(portEnv), "W11SIM_PORT=%d", port);
    SetEnvironmentVariableA("W11SIM_PORT", portEnv + strlen("W11SIM_PORT="));
    SetEnvironmentVariableA("W11SIM_NO_BROWSER", "1");

    /* cmdline: "python" "serve.py" */
    _snprintf(cmdline, sizeof(cmdline), "\"%s\" \"%s\"", python, servePath);
    launcher_web_path(cwd, MAX_PATH, ""); /* dir\web\  */
    { char dir[MAX_PATH]; DWORD n = GetModuleFileNameA(NULL, dir, MAX_PATH);
      if (n>0){ char*sl=strrchr(dir,'\\'); if(sl)*sl='\0';} else strcpy(dir,".");
      _snprintf(cwd, MAX_PATH, "%s\\web", dir); }

    memset(&si, 0, sizeof(si));
    si.cb = sizeof(si);
    si.dwFlags = STARTF_USESHOWWINDOW;
    si.wShowWindow = SW_HIDE;

    memset(&pi, 0, sizeof(pi));
    if (!CreateProcessA(python, cmdline, NULL, NULL, FALSE,
                        CREATE_NO_WINDOW, NULL, cwd, &si, &pi)) {
        return 0;
    }
    g_serverProc = pi.hProcess;
    g_serverPid  = pi.dwProcessId;
    CloseHandle(pi.hThread);
    return 1;
}

/* Wait until the server answers (up to ~15 s), then open the browser. */
static int launcher_wait_and_open(int port, HWND parent)
{
    char url[128];
    int i;
    for (i = 0; i < 60; i++) {
        if (launcher_port_open(port)) break;
        Sleep(250);
    }
    if (i >= 60) {
        sim_msgbox(parent, "Simulator",
            "The local server did not become ready in time.\n"
            "Check that Python is installed and web\\serve.py is present.");
        return 0;
    }
    _snprintf(url, sizeof(url), "http://127.0.0.1:%d/index.html", port);
    /* open the system browser; the real simulator runs there */
    ShellExecuteA(parent, "open", url, NULL, NULL, SW_SHOWNORMAL);
    return 1;
}

/* ---------------- public API ---------------- */
int sim_launcher_start(HWND parent)
{
    char python[MAX_PATH];
    int port = sim_launcher_port();

    if (g_running) {
        /* already up: just (re)open the browser */
        launcher_wait_and_open(port, parent);
        return 1;
    }
    if (launcher_port_open(port)) {
        /* a server is already listening (e.g. launched externally) */
        g_running = 1;
        launcher_wait_and_open(port, parent);
        return 1;
    }
    if (!launcher_find_python(python, MAX_PATH)) {
        sim_msgbox(parent, "Simulator - Python not found",
            "Could not find Python on this PC.\n"
            "Install Python 3, or set W11SIM_PYTHON to python.exe, then retry.");
        return 0;
    }
    if (!launcher_spawn_server(python, port)) {
        char servePath[MAX_PATH];
        launcher_web_path(servePath, MAX_PATH, "serve.py");
        sim_msgbox(parent, "Simulator - launch failed",
            sim_fmt("Could not start:\n  %s\n\nUsing interpreter:\n  %s", servePath, python));
        return 0;
    }
    g_running = 1;
    return launcher_wait_and_open(port, parent);
}

void sim_launcher_stop(void)
{
    if (g_serverProc) {
        TerminateProcess(g_serverProc, 0);
        CloseHandle(g_serverProc);
        g_serverProc = NULL;
    }
    g_serverPid = 0;
    g_running = 0;
}

/* Desktop/Start/taskbar tile entry — starts the complete Tester simulator. */
void app_open_full(void)
{
    HWND parent = g_hwndDesktop ? g_hwndDesktop : NULL;
    sim_launcher_start(parent);
}
