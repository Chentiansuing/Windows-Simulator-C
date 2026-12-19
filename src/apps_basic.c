/*
 * apps_basic.c - About, Settings, Calculator, Task Manager, Sticky Notes
 */
#include "sim.h"

/* ---------------- About ---------------- */
LRESULT CALLBACK about_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_aboutInfo = NULL;

void app_open_about(void)
{
    sim_app_register("SimAbout", about_proc, NULL);
    sim_app_create("SimAbout", "About — Windows Simulator C Edition", 480, 320);
}

LRESULT CALLBACK about_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        const char *info =
            "Windows Simulator C Edition\n"
            "Version  " SIM_VERSION "\n"
            "Channel  " SIM_CHANNEL "\n\n"
            "A native Win32 rewrite of the browser simulator,\n"
            "built from scratch in pure C with no dependencies.\n\n"
            "Desktop shell, Start menu, taskbar, theme engine,\n"
            "15 built-in apps and every historical release\n"
            "carried forward in spirit.\n\n"
            SIM_COPYRIGHT "\n"
            "Made with AI. No obfuscation.\n"
            "No affiliation with Microsoft or Windows.";
        g_aboutInfo = CreateWindowExA(0, "STATIC", info,
            WS_CHILD|WS_VISIBLE|SS_LEFT, 20, 20, 430, 250,
            h, NULL, g_hInst, NULL);
        SendMessage(g_aboutInfo, WM_SETFONT, (WPARAM)g_fontUi, TRUE);
        return 0;
    }
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC dc = BeginPaint(h, &ps);
        sim_app_default_paint(dc, h, "About"); EndPaint(h, &ps); return 0;
    }
    case WM_COMMAND: return 0;
    case WM_DESTROY: return DefWindowProcA(h, m, w, l);
    default: return DefWindowProcA(h, m, w, l);
    }
}

/* ---------------- Settings ---------------- */
LRESULT CALLBACK settings_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_themeBtn = NULL, g_stateLbl = NULL;

static void settings_state(HWND h)
{
    char buf[96];
    snprintf(buf, sizeof(buf), "Current theme: %s", g_dark ? "Dark" : "Light");
    sim_set_text(g_stateLbl, buf);
    InvalidateRect(h, NULL, TRUE);
    PostMessage(g_hwndDesktop, SIM_WM_THEME, 0, 0);
    PostMessage(g_hwndTaskbar, SIM_WM_THEME, 0, 0);
}

void app_open_settings(void)
{
    sim_app_register("SimSettings", settings_proc, NULL);
    sim_app_create("SimSettings", "Settings", 420, 300);
}

LRESULT CALLBACK settings_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        CreateWindowExA(0, "STATIC", "Appearance",
            WS_CHILD|WS_VISIBLE|SS_LEFT, 24, 24, 360, 30, h, NULL, g_hInst, NULL);
        g_themeBtn = CreateWindowExA(0, "BUTTON", "Toggle Light / Dark",
            WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON, 24, 64, 200, 40, h, (HMENU)1, g_hInst, NULL);
        SendMessage(g_themeBtn, WM_SETFONT, (WPARAM)g_fontUi, TRUE);
        CreateWindowExA(0, "BUTTON", "About this build",
            WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON, 24, 120, 200, 40, h, (HMENU)2, g_hInst, NULL);
        g_stateLbl = CreateWindowExA(0, "STATIC", "",
            WS_CHILD|WS_VISIBLE|SS_LEFT, 24, 180, 370, 30, h, NULL, g_hInst, NULL);
        SendMessage(g_stateLbl, WM_SETFONT, (WPARAM)g_fontUi, TRUE);
        settings_state(h);
        return 0;
    }
    case WM_COMMAND:
        switch (LOWORD(w)) {
        case 1: sim_theme_toggle(); settings_state(h); break;
        case 2: app_open_about(); break;
        }
        return 0;
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC dc = BeginPaint(h, &ps);
        sim_app_default_paint(dc, h, "Settings"); EndPaint(h, &ps); return 0;
    }
    default: return DefWindowProcA(h, m, w, l);
    }
}

/* ---------------- Calculator ---------------- */
LRESULT CALLBACK calc_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_calcDisp = NULL;
static double g_acc = 0; static int g_op = 0; static int g_pending = 0;

static void calc_show(HWND h, double v)
{
    char buf[64];
    (void)h;
    snprintf(buf, sizeof(buf), "%.6g", v);
    sim_set_text(g_calcDisp, buf);
}

void app_open_calc(void)
{
    g_acc = 0; g_op = 0; g_pending = 0;
    sim_app_register("SimCalc", calc_proc, NULL);
    sim_app_create("SimCalc", "Calculator", 320, 360);
}

/* button grid indices -> semantic values */
static int calc_digit(int k)   /* returns -1 if not a digit button */
{
    switch (k) {
    case 0: return 7; case 1: return 8; case 2: return 9;
    case 4: return 4; case 5: return 5; case 6: return 6;
    case 8: return 1; case 9: return 2; case 10: return 3;
    case 12: return 0;
    default: return -1;
    }
}

LRESULT CALLBACK calc_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_calcDisp = CreateWindowExA(WS_EX_CLIENTEDGE, "EDIT", "0",
            WS_CHILD|WS_VISIBLE|ES_AUTOHSCROLL|ES_READONLY|ES_RIGHT,
            20,20,280,44,h,NULL,g_hInst,NULL);
        SendMessage(g_calcDisp, WM_SETFONT, (WPARAM)g_fontUiBold, TRUE);
        const char *labels[16] = {
            "7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"};
        int i;
        for (i=0;i<16;i++) {
            int x=20+(i%4)*70, y=80+(i/4)*60;
            CreateWindowExA(0,"BUTTON",labels[i],
                WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,x,y,62,50,h,(HMENU)(INT_PTR)(100+i),g_hInst,NULL);
        }
        return 0;
    }
    case WM_COMMAND: {
        WORD id = LOWORD(w);
        if (id >= 100 && id <= 115) {
            int k = id-100;
            char buf[64];
            double v;
            int d = calc_digit(k);
            GetWindowTextA(g_calcDisp, buf, sizeof(buf));
            v = atof(buf);
            if (d >= 0) {
                /* digit pressed */
                if (g_pending || strcmp(buf,"0")==0) {
                    snprintf(buf, sizeof(buf), "%d", d);
                    g_pending = 0;
                } else if (strlen(buf) + 1 < sizeof(buf)) {
                    char digit[8];
                    snprintf(digit, sizeof(digit), "%d", d);
                    strcat(buf, digit);
                }
                sim_set_text(g_calcDisp, buf);
            } else if (k==13) { /* decimal point */
                if (g_pending) { sim_set_text(g_calcDisp,"0."); g_pending=0; }
                else if (!strchr(buf,'.')) { strcat(buf,"."); sim_set_text(g_calcDisp,buf); }
            } else if (k==14) { /* equals */
                if (g_pending) {
                    double r = g_acc;
                    if (g_op==1) r = g_acc + v;
                    else if (g_op==2) r = g_acc - v;
                    else if (g_op==3) r = g_acc * v;
                    else if (g_op==4 && v!=0) r = g_acc / v;
                    calc_show(h,r); g_acc=r; g_pending=0; g_op=0;
                }
            } else { /* operator k=3(/),7(*),11(-),15(+) */
                g_acc=v;
                g_op = (k==3)?4:(k==7)?3:(k==11)?2:1;
                g_pending=1;
                sim_set_text(g_calcDisp,"0");
            }
        }
        return 0;
    }
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC dc = BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Calculator"); EndPaint(h,&ps); return 0;
    }
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Task Manager ---------------- */
LRESULT CALLBACK tasks_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_tasksList = NULL;

void app_open_tasks(void)
{
    sim_app_register("SimTasks", tasks_proc, NULL);
    sim_app_create("SimTasks", "Task Manager", 440, 320);
}

LRESULT CALLBACK tasks_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        char buf[512]; int i, off=0;
        g_tasksList = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL,
            20,20,400,250,h,NULL,g_hInst,NULL);
        SendMessage(g_tasksList,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        off += snprintf(buf+off,sizeof(buf)-off,
            "PROCESS                 PID     STATUS\n"
            "--------------------------------------------\n");
        for (i=0;i<g_appCount;i++)
            off += snprintf(buf+off,sizeof(buf)-off,"%-24s %5d   Running\n",
                            g_apps[i].name, 1000+i*37);
        off += snprintf(buf+off,sizeof(buf)-off,"%-24s %5d   Running\n","Shell (desktop)", 4);
        off += snprintf(buf+off,sizeof(buf)-off,"%-24s %5d   Running\n","Taskbar", 8);
        sim_set_text(g_tasksList,buf);
        return 0;
    }
    case WM_PAINT: { PAINTSTRUCT ps; HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Task Manager"); EndPaint(h,&ps); return 0; }
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Sticky Notes ---------------- */
LRESULT CALLBACK notes_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_notesEdit = NULL;

void app_open_notes(void)
{
    sim_app_register("SimNotes", notes_proc, NULL);
    sim_app_create("SimNotes", "Sticky Notes", 360, 300);
}

LRESULT CALLBACK notes_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_notesEdit = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT",
            "Remember: the C rewrite is mine and mine alone~\n",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|WS_VSCROLL|ES_AUTOHSCROLL,
            16,16,326,240,h,NULL,g_hInst,NULL);
        SendMessage(g_notesEdit,WM_SETFONT,(WPARAM)g_fontUi,TRUE);
        return 0;
    }
    case WM_PAINT: { PAINTSTRUCT ps; HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Sticky Notes"); EndPaint(h,&ps); return 0; }
    default: return DefWindowProcA(h,m,w,l);
    }
}
