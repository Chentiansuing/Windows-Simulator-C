/*
 * app_host.c - helper to register and create a simulator app window uniquely
 * Each app calls sim_app_register(classname, proc, brush) once (idempotent)
 * and sim_app_create(classname, title, w, h) to open a window.
 */
#include "sim.h"

void sim_app_register(const char *cls, WNDPROC proc, HBRUSH brush)
{
    WNDCLASSEXA wc;
    if (GetClassInfoExA(g_hInst, cls, &wc)) return; /* already registered */
    ZeroMemory(&wc, sizeof(wc));
    wc.cbSize        = sizeof(wc);
    wc.lpfnWndProc   = proc;
    wc.hInstance     = g_hInst;
    wc.hIcon         = LoadIcon(NULL, IDI_APPLICATION);
    wc.hCursor       = LoadCursor(NULL, IDC_ARROW);
    wc.hbrBackground = brush ? brush : (HBRUSH)(COLOR_WINDOW+1);
    wc.lpszClassName = cls;
    RegisterClassExA(&wc);
}

HWND sim_app_create(const char *cls, const char *title, int w, int h)
{
    HWND hwnd = CreateWindowExA(WS_EX_APPWINDOW, cls, title,
        WS_OVERLAPPEDWINDOW, CW_USEDEFAULT, CW_USEDEFAULT, w, h,
        NULL, NULL, g_hInst, NULL);
    if (hwnd) { sim_window_center(hwnd); ShowWindow(hwnd, SW_SHOW); UpdateWindow(hwnd); }
    return hwnd;
}

/* default handler helper: paint a title strip and return background brush */
void sim_app_default_paint(HDC hdc, HWND hwnd, const char *title)
{
    (void)title;
    RECT rc;
    GetClientRect(hwnd, &rc);
    FillRect(hdc, &rc, g_brushBg);
    SetBkMode(hdc, TRANSPARENT);
}
