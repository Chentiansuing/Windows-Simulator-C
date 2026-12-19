/*
 * theme.c - light/dark palette, fonts, color helpers
 */
#include "sim.h"

COLORREF sim_mix(COLORREF a, COLORREF b, int pct)
{
    if (pct < 0) pct = 0;
    if (pct > 100) pct = 100;
    return RGB(
        (GetRValue(a)*(100-pct) + GetRValue(b)*pct)/100,
        (GetGValue(a)*(100-pct) + GetGValue(b)*pct)/100,
        (GetBValue(a)*(100-pct) + GetBValue(b)*pct)/100);
}

HFONT sim_make_font(int height, int bold, const char *face)
{
    return CreateFontA(height, 0, 0, 0,
        bold ? FW_BOLD : FW_NORMAL, 0, 0, 0,
        DEFAULT_CHARSET, OUT_RASTER_PRECIS, CLIP_DEFAULT_PRECIS,
        CLEARTYPE_QUALITY, DEFAULT_PITCH | FF_DONTCARE, face);
}

void sim_theme_init(void)
{
    g_fontUi     = sim_make_font(18, 0, "Segoe UI");
    g_fontUiBold = sim_make_font(18, 1, "Segoe UI");
    g_fontMono   = sim_make_font(16, 0, "Consolas");
    sim_theme_apply(g_dark);
}

/* repaint every simulator-owned top level window on theme change */
static BOOL CALLBACK repaint_proc(HWND hwnd, LPARAM lParam)
{
    (void)lParam;
    if (GetParent(hwnd) == NULL) InvalidateRect(hwnd, NULL, TRUE);
    return TRUE;
}

void sim_theme_apply(int dark)
{
    g_dark = dark;
    if (dark) {
        g_colBg     = RGB(28, 30, 34);
        g_colPanel  = RGB(40, 43, 49);
        g_colText   = RGB(235, 238, 244);
        g_colAccent = RGB(90, 150, 235);
        g_colBorder = RGB(70, 74, 82);
    } else {
        g_colBg     = RGB(243, 245, 249);
        g_colPanel  = RGB(255, 255, 255);
        g_colText   = RGB(28, 30, 34);
        g_colAccent = RGB(0, 120, 215);
        g_colBorder = RGB(210, 214, 222);
    }
    if (g_brushBg) DeleteObject(g_brushBg);
    g_brushBg = CreateSolidBrush(g_colBg);

    if (g_hwndDesktop) InvalidateRect(g_hwndDesktop, NULL, TRUE);
    if (g_hwndTaskbar) InvalidateRect(g_hwndTaskbar, NULL, TRUE);
    /* only repaint other windows once the shell exists (avoid touching
       unrelated system windows during early startup) */
    if (g_hwndDesktop) EnumWindows(repaint_proc, 0);
}

void sim_theme_toggle(void)
{
    sim_theme_apply(!g_dark);
}
