/*
 * shell.c - window class registration, desktop, taskbar, clock, message loop
 */
#include "sim.h"

#define TASKBAR_H 56
#define TB_BTN_W  48
#define START_W   64

static HWND g_hwndStart = NULL;

/* ---------------- forward proc declarations ---------------- */
LRESULT CALLBACK desktop_proc(HWND, UINT, WPARAM, LPARAM);
LRESULT CALLBACK taskbar_proc(HWND, UINT, WPARAM, LPARAM);
LRESULT CALLBACK start_proc(HWND, UINT, WPARAM, LPARAM);

/* ---------------- class registration ---------------- */
static void reg_class(const char *name, WNDPROC proc, HBRUSH brush)
{
    WNDCLASSEXA wc;
    ZeroMemory(&wc, sizeof(wc));
    wc.cbSize        = sizeof(wc);
    wc.lpfnWndProc   = proc;
    wc.hInstance     = g_hInst;
    wc.hCursor       = LoadCursor(NULL, IDC_ARROW);
    wc.hbrBackground = brush;
    wc.lpszClassName = name;
    RegisterClassExA(&wc);
}

void sim_shell_init(void)
{
    reg_class("SimDesktop", desktop_proc, (HBRUSH)(COLOR_BACKGROUND+1));
    reg_class("SimTaskbar", taskbar_proc, NULL);
    reg_class("SimStart",   start_proc,   NULL);
}

/* ---------------- desktop ---------------- */
HWND sim_desktop_create(void)
{
    HWND hwnd = CreateWindowExA(0, "SimDesktop", "Windows Simulator Desktop",
        WS_POPUP | WS_VISIBLE | WS_CLIPCHILDREN,
        0, 0, GetSystemMetrics(SM_CXSCREEN),
        GetSystemMetrics(SM_CYSCREEN) - TASKBAR_H,
        NULL, NULL, g_hInst, NULL);
    return hwnd;
}

/* paint a soft gradient wallpaper + desktop icons down the left column */
static void desktop_paint(HDC hdc)
{
    RECT rc; int y, i; int sh;
    GetClientRect(g_hwndDesktop, &rc);
    sh = rc.bottom;
    for (y = 0; y < sh; y++) {
        int pct = (int)(y * 100 / (sh ? sh : 1));
        COLORREF c = sim_mix(g_dark ? RGB(16,20,34) : RGB(58,110,190),
                             g_dark ? RGB(8,10,16)  : RGB(150,200,245), pct);
        HBRUSH b = CreateSolidBrush(c);
        FillRect(hdc, &(RECT){0,y,rc.right,y+1}, b);
        DeleteObject(b);
    }

    SelectObject(hdc, g_fontUi);
    SetTextColor(hdc, RGB(255,255,255));
    SetBkMode(hdc, TRANSPARENT);

    /* title watermark */
    {
        HFONT big = sim_make_font(96, 1, "Segoe UI");
        HFONT old = (HFONT)SelectObject(hdc, big);
        RECT tr = {60, 70, rc.right-60, 200};
        DrawTextA(hdc, "Windows", -1, &tr, DT_LEFT);
        SelectObject(hdc, old);
        DeleteObject(big);
        SetTextColor(hdc, RGB(230,240,255));
        DrawTextA(hdc, SIM_DISPLAY, -1, &(RECT){64,168,rc.right-60,210}, DT_LEFT);
    }

    /* app icons in a grid */
    SetTextColor(hdc, RGB(255,255,255));
    for (i = 0; i < g_appCount; i++) {
        int col = i / 8, row = i % 8;
        int x = 30 + col*96, y = 250 + row*92;
        HBRUSH tile = CreateSolidBrush(g_apps[i].color);
        FillRect(hdc, &(RECT){x,y,x+56,y+56}, tile);
        DeleteObject(tile);
        {
            HFONT bold = g_fontUiBold;
            HFONT old = (HFONT)SelectObject(hdc, bold);
            RECT gr = {x,y,x+56,y+56};
            DrawTextA(hdc, g_apps[i].glyph, -1, &gr,
                      DT_CENTER|DT_VCENTER|DT_SINGLELINE);
            SelectObject(hdc, old);
        }
        {
            RECT lr = {x-8,y+58,x+64,y+80};
            DrawTextA(hdc, g_apps[i].name, -1, &lr,
                      DT_CENTER|DT_TOP|DT_SINGLELINE);
        }
    }
}

LRESULT CALLBACK desktop_proc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp)
{
    switch (msg) {
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC hdc = BeginPaint(hwnd, &ps);
        desktop_paint(hdc);
        EndPaint(hwnd, &ps);
        return 0;
    }
    case WM_LBUTTONDBLCLK: {
        int x = LOWORD(lp), y = HIWORD(lp), i;
        for (i = 0; i < g_appCount; i++) {
            int col = i/8, row = i%8, ax = 30+col*96, ay = 250+row*92;
            if (x>=ax && x<=ax+56 && y>=ay && y<=ay+56) {
                g_apps[i].open();
                return 0;
            }
        }
        return 0;
    }
    case WM_RBUTTONUP: {
        /* right-click desktop -> toggle theme (hidden, no UI affordance) */
        sim_theme_toggle();
        return 0;
    }
    case WM_ERASEBKGND: return 1;
    case SIM_WM_THEME:  InvalidateRect(hwnd, NULL, TRUE); return 0;
    case WM_DESTROY:    PostQuitMessage(0); return 0;
    default: return DefWindowProcA(hwnd, msg, wp, lp);
    }
}

/* ---------------- taskbar ---------------- */
HWND sim_taskbar_create(void)
{
    int sw = GetSystemMetrics(SM_CXSCREEN);
    HWND hwnd = CreateWindowExA(WS_EX_TOOLWINDOW, "SimTaskbar", "Taskbar",
        WS_POPUP | WS_VISIBLE | WS_CLIPCHILDREN,
        0, GetSystemMetrics(SM_CYSCREEN)-TASKBAR_H, sw, TASKBAR_H,
        NULL, NULL, g_hInst, NULL);
    return hwnd;
}

static void taskbar_paint(HDC hdc)
{
    RECT rc; int i, x;
    GetClientRect(g_hwndTaskbar, &rc);
    {
        HBRUSH b = CreateSolidBrush(g_dark ? RGB(20,22,26) : RGB(245,247,251));
        FillRect(hdc, &rc, b); DeleteObject(b);
    }
    /* top border */
    {
        HBRUSH b = CreateSolidBrush(g_colBorder);
        FillRect(hdc, &(RECT){0,0,rc.right,2}, b); DeleteObject(b);
    }

    /* Start button */
    {
        HBRUSH b = CreateSolidBrush(g_colAccent);
        FillRect(hdc, &(RECT){8,10,8+START_W,TASKBAR_H-10}, b); DeleteObject(b);
        SelectObject(hdc, g_fontUiBold);
        SetTextColor(hdc, RGB(255,255,255)); SetBkMode(hdc, TRANSPARENT);
        DrawTextA(hdc, "START", -1, &(RECT){8,10,8+START_W,TASKBAR_H-10},
                  DT_CENTER|DT_VCENTER|DT_SINGLELINE);
    }

    /* pinned app buttons */
    x = 8 + START_W + 12;
    SelectObject(hdc, g_fontUiBold);
    for (i = 0; i < g_appCount; i++) {
        if (!g_apps[i].pinned) continue;
        {
            HBRUSH b = CreateSolidBrush(sim_mix(g_apps[i].color, g_colPanel, 25));
            FillRect(hdc, &(RECT){x,10,x+TB_BTN_W,TASKBAR_H-10}, b);
            DeleteObject(b);
        }
        SetTextColor(hdc, RGB(255,255,255));
        DrawTextA(hdc, g_apps[i].glyph, -1, &(RECT){x,10,x+TB_BTN_W,TASKBAR_H-10},
                  DT_CENTER|DT_VCENTER|DT_SINGLELINE);
        x += TB_BTN_W + 6;
    }

    /* clock + version at right */
    {
        char tbuf[64];
        time_t now = time(NULL);
        struct tm tmnow;
        char ver[128];
        localtime_s(&tmnow, &now);
        strftime(tbuf, sizeof(tbuf), "%H:%M", &tmnow);
        snprintf(ver, sizeof(ver), "%s  |  %s", tbuf, SIM_DISPLAY);
        SelectObject(hdc, g_fontUi);
        SetTextColor(hdc, g_colText);
        DrawTextA(hdc, ver, -1, &(RECT){rc.right-260,0,rc.right-12,TASKBAR_H},
                  DT_RIGHT|DT_VCENTER|DT_SINGLELINE);
    }
}

LRESULT CALLBACK taskbar_proc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp)
{
    switch (msg) {
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC hdc = BeginPaint(hwnd, &ps);
        taskbar_paint(hdc); EndPaint(hwnd, &ps); return 0;
    }
    case WM_LBUTTONDOWN: {
        int x = LOWORD(lp), i, bx;
        if (x >= 8 && x <= 8+START_W) {
            if (!g_hwndStart) g_hwndStart = sim_startmenu_create();
            if (g_hwndStart) {
                ShowWindow(g_hwndStart, SW_SHOW);
                SetForegroundWindow(g_hwndStart);
            }
            return 0;
        }
        bx = 8 + START_W + 12;
        for (i = 0; i < g_appCount; i++) {
            if (!g_apps[i].pinned) continue;
            if (x >= bx && x <= bx+TB_BTN_W) { g_apps[i].open(); return 0; }
            bx += TB_BTN_W + 6;
        }
        return 0;
    }
    case SIM_WM_CLOCK:
    case SIM_WM_THEME: InvalidateRect(hwnd, NULL, TRUE); return 0;
    case WM_ERASEBKGND: return 1;
    default: return DefWindowProcA(hwnd, msg, wp, lp);
    }
}

void sim_clock_update(void)
{
    if (g_hwndTaskbar) PostMessage(g_hwndTaskbar, SIM_WM_CLOCK, 0, 0);
}

void sim_taskbar_refresh(void)
{
    if (g_hwndTaskbar) InvalidateRect(g_hwndTaskbar, NULL, TRUE);
}

/* ---------------- message loop ---------------- */
int sim_message_loop(void)
{
    MSG msg;
    UINT_PTR timer = SetTimer(NULL, 0, 15000, NULL); /* clock tick every 15s */
    while (GetMessage(&msg, NULL, 0, 0)) {
        if (msg.message == WM_TIMER && msg.wParam == timer) {
            sim_clock_update();
            continue;
        }
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }
    KillTimer(NULL, timer);
    return (int)msg.wParam;
}
