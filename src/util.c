/*
 * util.c - shared helpers
 */
#include "sim.h"
#include <stdarg.h>
#include <wchar.h>

char *sim_fmt(const char *fmt, ...)
{
    static char buf[2048];
    va_list ap;
    va_start(ap, fmt);
    vsnprintf(buf, sizeof(buf), fmt, ap);
    va_end(ap);
    return buf;
}

void sim_set_text(HWND hwnd, const char *text)
{
    SetWindowTextA(hwnd, text);
}

void sim_msgbox(HWND parent, const char *title, const char *text)
{
    MessageBoxA(parent, text, title, MB_OK | MB_ICONINFORMATION);
}

void sim_log(const char *line)
{
    OutputDebugStringA(line);
    OutputDebugStringA("\n");
}

void sim_window_center(HWND hwnd)
{
    RECT rc; int w, h, sw, sh;
    GetWindowRect(hwnd, &rc);
    w = rc.right - rc.left; h = rc.bottom - rc.top;
    sw = GetSystemMetrics(SM_CXSCREEN); sh = GetSystemMetrics(SM_CYSCREEN);
    SetWindowPos(hwnd, NULL, (sw-w)/2, (sh-h)/2, 0, 0,
                 SWP_NOSIZE | SWP_NOZORDER);
}

HWND sim_window_create(const char *title, int w, int h,
                       WNDPROC proc, void *param, int center)
{
    (void)title; (void)w; (void)h; (void)proc; (void)param; (void)center;
    return NULL; /* app windows now use sim_app_create() */
}

static BOOL CALLBACK close_proc(HWND hwnd, LPARAM lParam)
{
    (void)lParam;
    /* close only simulator app windows, never the shell windows here */
    if (hwnd != g_hwndDesktop && hwnd != g_hwndTaskbar &&
        IsWindowVisible(hwnd) && GetParent(hwnd) == NULL) {
        char cls[64];
        GetClassNameA(hwnd, cls, sizeof(cls));
        if (strncmp(cls, "Sim", 3) == 0 && strcmp(cls, "SimDesktop") &&
            strcmp(cls, "SimTaskbar") && strcmp(cls, "SimStart"))
            PostMessage(hwnd, WM_CLOSE, 0, 0);
    }
    return TRUE;
}

void sim_window_close_all(void)
{
    EnumWindows(close_proc, 0);
}
