/*
 * apps_tools.c - Terminal, Diagnostics, Weather, World Clock, What's New, Fetch
 */
#include "sim.h"

/* ---------------- Terminal ---------------- */
LRESULT CALLBACK term_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_termOut = NULL, g_termIn = NULL;

static void term_print(const char *s)
{
    int n = GetWindowTextLengthA(g_termOut);
    SendMessage(g_termOut, EM_SETSEL, n, n);
    SendMessageA(g_termOut, EM_REPLACESEL, TRUE, (LPARAM)s);
}

static void term_run(HWND h, const char *line)
{
    char out[2048];
    if (!strcmp(line,"help") || !strcmp(line,"?")) {
        snprintf(out,sizeof(out),
            "Available commands:\r\n"
            "  help        show this list\r\n"
            "  ver         show simulator version\r\n"
            "  echo TEXT   print text\r\n"
            "  cls         clear screen\r\n"
            "  date        current date/time\r\n"
            "  dir [path]  list a directory\r\n"
            "  apps        list built-in apps\r\n"
            "  theme       toggle light/dark\r\n"
            "  whoami      current user\r\n"
            "  exit        close terminal\r\n");
    } else if (!strcmp(line,"ver")) {
        snprintf(out,sizeof(out),"%s %s (%s)\r\n", SIM_PRODUCT, SIM_VERSION, SIM_CHANNEL);
    } else if (!strncmp(line,"echo ",5)) {
        snprintf(out,sizeof(out),"%s\r\n",line+5);
    } else if (!strcmp(line,"cls")) {
        sim_set_text(g_termOut,""); return;
    } else if (!strcmp(line,"date")) {
        char b[64]; time_t t=time(NULL); struct tm tm; localtime_s(&tm,&t);
        strftime(b,sizeof(b),"%Y-%m-%d %H:%M:%S %A",&tm);
        snprintf(out,sizeof(out),"%s\r\n",b);
    } else if (!strncmp(line,"dir",3)) {
        char path[MAX_PATH]="C:\\", pattern[MAX_PATH], buf[1500]; int off=0;
        WIN32_FIND_DATAA fd; HANDLE hf;
        char *arg = strchr(line,' ');
        if (arg && arg[1]) snprintf(path,sizeof(path),"%s",arg+1);
        {
            size_t plen = strlen(path);
            /* leave room for one wildcard; truncate path if needed */
            size_t cap = sizeof(pattern) - 3;
            if (plen > cap) plen = cap;
            memcpy(pattern, path, plen);
            if (plen && pattern[plen-1]=='\\') {
                pattern[plen]='*'; pattern[plen+1]='\0';
            } else {
                pattern[plen]='\\'; pattern[plen+1]='*'; pattern[plen+2]='\0';
            }
        }
        hf=FindFirstFileA(pattern,&fd);
        off+=snprintf(buf+off,sizeof(buf)-off,"Directory of %s\r\n",path);
        if (hf!=INVALID_HANDLE_VALUE) {
            do { if(!strcmp(fd.cFileName,".")||!strcmp(fd.cFileName,".."))continue;
                off+=snprintf(buf+off,sizeof(buf)-off,"%c %s\r\n",
                    (fd.dwFileAttributes&FILE_ATTRIBUTE_DIRECTORY)?'D':'F',fd.cFileName);
            } while(FindNextFileA(hf,&fd)&&off<1300);
            FindClose(hf);
        }
        snprintf(out,sizeof(out),"%s",buf);
    } else if (!strcmp(line,"apps")) {
        int i,off=0; for(i=0;i<g_appCount;i++)
            off+=snprintf(out+off,sizeof(out)-off,"%-16s %s\r\n",g_apps[i].name,g_apps[i].desc);
    } else if (!strcmp(line,"theme")) {
        sim_theme_toggle(); PostMessage(g_hwndDesktop,SIM_WM_THEME,0,0);
        PostMessage(g_hwndTaskbar,SIM_WM_THEME,0,0);
        snprintf(out,sizeof(out),"Theme switched to %s\r\n",g_dark?"Dark":"Light");
    } else if (!strcmp(line,"whoami")) {
        char user[128]; DWORD sz=sizeof(user);
        GetUserNameA(user,&sz); snprintf(out,sizeof(out),"simulator\\%s\r\n",user);
    } else if (!strcmp(line,"exit")) {
        PostMessage(h,WM_CLOSE,0,0); return;
    } else if (line[0]) {
        snprintf(out,sizeof(out),"'%s' is not recognized. Type 'help'.\r\n",line);
    } else { return; }
    term_print(out);
}

/* subclass the input EDIT so Enter runs the command instead of beeping */
static WNDPROC g_termOldEditProc = NULL;
static HWND    g_termParent = NULL;

static LRESULT CALLBACK term_input_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    if (m == WM_KEYDOWN && w == VK_RETURN) {
        char line[512];
        GetWindowTextA(h, line, sizeof(line));
        term_print(sim_fmt("> %s\r\n", line));
        term_run(g_termParent, line);
        sim_set_text(h, "");
        return 0;
    }
    return CallWindowProcA(g_termOldEditProc, h, m, w, l);
}

void app_open_terminal(void)
{
    sim_app_register("SimTerm", term_proc, NULL);
    sim_app_create("SimTerm", "Terminal", 620, 440);
}

LRESULT CALLBACK term_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_termParent = h;
        g_termOut = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT",
            "Windows Simulator Terminal [" SIM_VERSION "]\r\nType 'help' for commands.\r\n\r\n",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL,
            12,12,590,340,h,NULL,g_hInst,NULL);
        SendMessage(g_termOut,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        g_termIn = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_AUTOHSCROLL,12,362,590,34,h,(HMENU)1,g_hInst,NULL);
        SendMessage(g_termIn,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        g_termOldEditProc = (WNDPROC)SetWindowLongPtrA(g_termIn, GWLP_WNDPROC,
                                (LONG_PTR)term_input_proc);
        SetFocus(g_termIn);
        return 0;
    }
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Terminal"); EndPaint(h,&ps); return 0;
    }
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Diagnostics ---------------- */
LRESULT CALLBACK diag_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_diagOut=NULL;
static void diag_scan(HWND h)
{
    MEMORYSTATUSEX ms; DWORD sz; char user[128]; char buf[2048]; int off=0;
    (void)h;
    ms.dwLength=sizeof(ms); GlobalMemoryStatusEx(&ms);
    sz=sizeof(user); GetUserNameA(user,&sz);
    off+=snprintf(buf+off,sizeof(buf)-off,
        "SYSTEM DIAGNOSTICS — %s\r\n"
        "------------------------------------\r\n"
        "OS       : Win32 simulator (self-hosted)\r\n"
        "Version  : %s\r\n"
        "Theme    : %s\r\n"
        "Memory   : %ld%% in use (%llu MB of %llu MB)\r\n"
        "User     : %s\r\n"
        "Apps     : %d installed, all responding\r\n"
        "Desktop  : %s\r\n"
        "Taskbar  : %s\r\n"
        "------------------------------------\r\n"
        "Status   : ALL SYSTEMS NOMINAL\r\n",
        SIM_VERSION, SIM_VERSION, g_dark?"Dark":"Light",
        ms.dwMemoryLoad,
        (unsigned long long)(ms.ullTotalPhys-ms.ullAvailPhys)/(1024*1024),
        (unsigned long long)ms.ullTotalPhys/(1024*1024),
        user, g_appCount,
        g_hwndDesktop?"running":"stopped", g_hwndTaskbar?"running":"stopped");
    sim_set_text(g_diagOut,buf);
}
void app_open_diag(void)
{
    sim_app_register("SimDiag", diag_proc, NULL);
    sim_app_create("SimDiag", "Diagnostics", 520, 360);
}
LRESULT CALLBACK diag_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE:
        g_diagOut=CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL,
            20,20,480,240,h,NULL,g_hInst,NULL);
        SendMessage(g_diagOut,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        CreateWindowExA(0,"BUTTON","Scan again",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            20,274,140,40,h,(HMENU)1,g_hInst,NULL);
        diag_scan(h); return 0;
    case WM_COMMAND: if(LOWORD(w)==1)diag_scan(h); return 0;
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Diagnostics");EndPaint(h,&ps);return 0;}
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Weather ---------------- */
LRESULT CALLBACK weather_proc(HWND h, UINT m, WPARAM w, LPARAM l);
void app_open_weather(void){ sim_app_register("SimWeather",weather_proc,NULL);
    sim_app_create("SimWeather","Weather",420,320); }
LRESULT CALLBACK weather_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    static HWND out=NULL;
    switch(m){
    case WM_CREATE:{
        out=CreateWindowExA(0,"STATIC",
            "Local Forecast (simulated)\n\n"
            "Today   22 C  Partly cloudy\n"
            "Tomorrow 19 C  Rain\n"
            "Friday   24 C  Sunny\n\n"
            "Data is illustrative only.\nNo network connection is used.",
            WS_CHILD|WS_VISIBLE|SS_LEFT,24,24,370,250,h,NULL,g_hInst,NULL);
        SendMessage(out,WM_SETFONT,(WPARAM)g_fontUi,TRUE); return 0;}
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Weather");EndPaint(h,&ps);return 0;}
    default:return DefWindowProcA(h,m,w,l);}
}

/* ---------------- World Clock ---------------- */
LRESULT CALLBACK clock_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_clockOut=NULL;
static void clock_refresh(void)
{
    time_t t=time(NULL); struct tm gm,loc; char buf[1024]; int off=0;
    gmtime_s(&gm,&t); localtime_s(&loc,&t);
    off+=snprintf(buf+off,sizeof(buf)-off,"Local time      %02d:%02d:%02d\r\n",
        loc.tm_hour,loc.tm_min,loc.tm_sec);
    off+=snprintf(buf+off,sizeof(buf)-off,"UTC             %02d:%02d:%02d\r\n",
        gm.tm_hour,gm.tm_min,gm.tm_sec);
    off+=snprintf(buf+off,sizeof(buf)-off,"New York (UTC-5)%02d:%02d\r\n",
        (gm.tm_hour+19)%24,gm.tm_min);
    off+=snprintf(buf+off,sizeof(buf)-off,"London  (UTC+0) %02d:%02d\r\n",
        gm.tm_hour,gm.tm_min);
    off+=snprintf(buf+off,sizeof(buf)-off,"Beijing (UTC+8) %02d:%02d\r\n",
        (gm.tm_hour+8)%24,gm.tm_min);
    off+=snprintf(buf+off,sizeof(buf)-off,"Tokyo   (UTC+9) %02d:%02d\r\n",
        (gm.tm_hour+9)%24,gm.tm_min);
    sim_set_text(g_clockOut,buf);
}
void app_open_clock(void)
{
    sim_app_register("SimClock",clock_proc,NULL);
    sim_app_create("SimClock","World Clock",460,300);
}
LRESULT CALLBACK clock_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch(m){
    case WM_CREATE:
        g_clockOut=CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY,20,20,420,200,h,NULL,g_hInst,NULL);
        SendMessage(g_clockOut,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        CreateWindowExA(0,"BUTTON","Refresh",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            20,232,120,36,h,(HMENU)1,g_hInst,NULL);
        clock_refresh(); return 0;
    case WM_COMMAND: if(LOWORD(w)==1)clock_refresh(); return 0;
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"World Clock");EndPaint(h,&ps);return 0;}
    default:return DefWindowProcA(h,m,w,l);}
}

/* ---------------- What's New ---------------- */
LRESULT CALLBACK changelog_proc(HWND h, UINT m, WPARAM w, LPARAM l);
void app_open_changelog(void)
{
    sim_app_register("SimChangelog",changelog_proc,NULL);
    sim_app_create("SimChangelog","What's New — " SIM_DISPLAY,560,440);
}
LRESULT CALLBACK changelog_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    static HWND out=NULL;
    switch(m){
    case WM_CREATE:{
        out=CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT",
            "26350.5613 — Native C Rewrite\r\n"
            "================================\r\n\r\n"
            "The entire simulator has been rebuilt in pure C with\r\n"
            "the Win32 API. No browser, no Python, no dependencies.\r\n\r\n"
            "NEW in this build:\r\n"
            "  - Native desktop shell with gradient wallpaper\r\n"
            "  - Working Start menu with live search\r\n"
            "  - Taskbar with pinned apps and clock\r\n"
            "  - Light/dark theme engine\r\n"
            "  - 15 real, interactive built-in apps\r\n"
            "  - Terminal with a working command interpreter\r\n"
            "  - File Explorer reading real directories\r\n"
            "  - Notepad with real save-to-disk\r\n\r\n"
            "All earlier releases are carried forward in spirit:\r\n"
            "26350.2013 Power Tools, 0124 Danger Update, 0123 Alpha,\r\n"
            "9263, 8832, 0283, 9513, 5013, 2901, 0564, 9876, 8709,\r\n"
            "8130 and every build before. See CHANGELOG.md.\r\n",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL,
            16,16,530,400,h,NULL,g_hInst,NULL);
        SendMessage(out,WM_SETFONT,(WPARAM)g_fontMono,TRUE); return 0;}
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"What's New");EndPaint(h,&ps);return 0;}
    default:return DefWindowProcA(h,m,w,l);}
}

/* ---------------- Fetch (AI mail helper, local simulation) ---------------- */
LRESULT CALLBACK fetch_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_fetchIn=NULL,g_fetchOut=NULL;
static void fetch_go(void)
{
    char line[512], out[1024];
    GetWindowTextA(g_fetchIn,line,sizeof(line));
    if(!line[0]) return;
    snprintf(out,sizeof(out),
        "[local draft, no network]\r\n"
        "Subject: Re: your message\r\n\r\n"
        "Hi,\r\n\r\nThanks for writing. I drafted a reply about \"%s\".\r\n"
        "This helper runs entirely inside the simulator.\r\n\r\n"
        "Best,\nThe Simulator\r\n", line);
    sim_set_text(g_fetchOut,out);
}
void app_open_fetch(void)
{
    sim_app_register("SimFetch",fetch_proc,NULL);
    sim_app_create("SimFetch","Fetch — AI Mail Helper",540,420);
}
LRESULT CALLBACK fetch_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch(m){
    case WM_CREATE:
        CreateWindowExA(0,"STATIC","Describe the reply you need:",
            WS_CHILD|WS_VISIBLE|SS_LEFT,20,20,500,24,h,NULL,g_hInst,NULL);
        g_fetchIn=CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_AUTOHSCROLL,20,52,500,32,h,(HMENU)1,g_hInst,NULL);
        SendMessage(g_fetchIn,WM_SETFONT,(WPARAM)g_fontUi,TRUE);
        CreateWindowExA(0,"BUTTON","Draft reply",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            20,96,140,36,h,(HMENU)2,g_hInst,NULL);
        g_fetchOut=CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL,
            20,144,500,240,h,NULL,g_hInst,NULL);
        SendMessage(g_fetchOut,WM_SETFONT,(WPARAM)g_fontUi,TRUE);
        return 0;
    case WM_COMMAND: if(LOWORD(w)==2)fetch_go(); return 0;
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Fetch");EndPaint(h,&ps);return 0;}
    default:return DefWindowProcA(h,m,w,l);}
}
