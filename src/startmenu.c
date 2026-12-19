/*
 * startmenu.c - the Start menu: all apps list + search + power (exit)
 */
#include "sim.h"

#define MENU_W  360
#define ROW_H   44
#define HEAD_H  92
#define MAX_VIS 15

static char g_query[128] = "";
static HWND g_edit = NULL;

LRESULT CALLBACK start_proc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp);

/* count apps matching current query */
static int match_count(void)
{
    int i, n = 0;
    for (i = 0; i < g_appCount; i++) {
        if (!g_query[0] || strstr(g_apps[i].name, g_query) ||
            strstr(g_apps[i].desc, g_query)) n++;
    }
    return n;
}

static int nth_match(int n)
{
    int i, k = 0;
    for (i = 0; i < g_appCount; i++) {
        if (!g_query[0] || strstr(g_apps[i].name, g_query) ||
            strstr(g_apps[i].desc, g_query)) {
            if (k == n) return i;
            k++;
        }
    }
    return -1;
}

static void start_paint(HDC hdc, HWND hwnd)
{
    RECT rc; int i; int y;
    GetClientRect(hwnd, &rc);
    {
        HBRUSH b = CreateSolidBrush(g_colPanel);
        FillRect(hdc, &rc, b); DeleteObject(b);
    }
    {
        HBRUSH b = CreateSolidBrush(g_colAccent);
        FillRect(hdc, &(RECT){0,0,6,rc.bottom}, b); DeleteObject(b);
    }

    SelectObject(hdc, g_fontUiBold);
    SetTextColor(hdc, g_colText); SetBkMode(hdc, TRANSPARENT);
    DrawTextA(hdc, "All apps", -1, &(RECT){20,HEAD_H-40,rc.right-20,HEAD_H-8},
              DT_LEFT|DT_VCENTER|DT_SINGLELINE);

    SetTextColor(hdc, g_colText);
    for (i = 0; i < match_count(); i++) {
        int idx = nth_match(i);
        if (idx < 0) break;
        y = HEAD_H + i*ROW_H;
        {
            HBRUSH b = CreateSolidBrush(g_apps[idx].color);
            FillRect(hdc, &(RECT){20,y+6,20+30,y+36}, b); DeleteObject(b);
        }
        SelectObject(hdc, g_fontUiBold);
        SetTextColor(hdc, RGB(255,255,255));
        DrawTextA(hdc, g_apps[idx].glyph, -1, &(RECT){20,y+6,20+30,y+36},
                  DT_CENTER|DT_VCENTER|DT_SINGLELINE);
        SelectObject(hdc, g_fontUi);
        SetTextColor(hdc, g_colText);
        DrawTextA(hdc, g_apps[idx].name, -1, &(RECT){60,y+4,rc.right-20,y+ROW_H-4},
                  DT_LEFT|DT_VCENTER|DT_SINGLELINE);
    }
}

LRESULT CALLBACK start_proc(HWND hwnd, UINT msg, WPARAM wp, LPARAM lp)
{
    switch (msg) {
    case WM_CREATE: {
        /* search edit box */
        g_edit = CreateWindowExA(WS_EX_CLIENTEDGE, "EDIT", "",
            WS_CHILD|WS_VISIBLE|ES_AUTOHSCROLL,
            20, 40, MENU_W-40, 28, hwnd, (HMENU)1, g_hInst, NULL);
        SendMessage(g_edit, WM_SETFONT, (WPARAM)g_fontUi, TRUE);
        return 0;
    }
    case WM_SHOWWINDOW:
        if (wp && g_edit) { SetFocus(g_edit); SetWindowTextA(g_edit, ""); g_query[0] = 0; }
        return 0;
    case WM_COMMAND: {
        WORD id = LOWORD(wp);
        if (id == 1 && HIWORD(wp) == EN_CHANGE) {
            GetWindowTextA(g_edit, g_query, sizeof(g_query));
            InvalidateRect(hwnd, NULL, TRUE);
            return 0;
        }
        return 0;
    }
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC hdc = BeginPaint(hwnd, &ps);
        start_paint(hdc, hwnd); EndPaint(hwnd, &ps); return 0;
    }
    case WM_LBUTTONDOWN: {
        int x = LOWORD(lp), y = HIWORD(lp);
        int i, n = match_count();
        /* power button in header top-right */
        if (y < 40 && x > MENU_W-90) {
            sim_window_close_all();
            PostQuitMessage(0);
            return 0;
        }
        for (i = 0; i < n && i < MAX_VIS; i++) {
            int yy = HEAD_H + i*ROW_H;
            if (y >= yy && y <= yy+ROW_H) {
                int idx = nth_match(i);
                if (idx >= 0) {
                    g_apps[idx].open();
                    ShowWindow(hwnd, SW_HIDE);
                }
                return 0;
            }
        }
        return 0;
    }
    case WM_ACTIVATE:
        if (LOWORD(wp) == WA_INACTIVE) ShowWindow(hwnd, SW_HIDE);
        return 0;
    case WM_ERASEBKGND: return 1;
    default: return DefWindowProcA(hwnd, msg, wp, lp);
    }
}

HWND sim_startmenu_create(void)
{
    int sh = GetSystemMetrics(SM_CYSCREEN);
    int h = HEAD_H + MAX_VIS*ROW_H + 20;
    HWND hwnd = CreateWindowExA(WS_EX_TOPMOST | WS_EX_TOOLWINDOW,
        "SimStart", "Start", WS_POPUP,
        0, sh - 56 - h, MENU_W, h,
        NULL, NULL, g_hInst, NULL);
    return hwnd;
}
