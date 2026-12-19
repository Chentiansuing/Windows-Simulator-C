/*
 * main.c - entry point, global state, app registry
 * Windows Simulator C Edition - 36.0.26350.5613
 */
#include "sim.h"

/* ---------------- global definitions ---------------- */
HINSTANCE g_hInst = NULL;
HWND      g_hwndDesktop = NULL;
HWND      g_hwndTaskbar = NULL;
int       g_dark = 0;
HFONT     g_fontUi = NULL, g_fontUiBold = NULL, g_fontMono = NULL;
HBRUSH    g_brushBg = NULL;
COLORREF  g_colText = 0, g_colBg = 0, g_colAccent = 0, g_colPanel = 0, g_colBorder = 0;

/* ---------------- app registry ---------------- */
SimApp g_apps[] = {
    { APP_FULL,     "Full Sim",     "The complete 66-release Tester", "W", RGB(0,120,180), 1, app_open_full },
    { APP_FILES,    "Files",        "Browse folders",        "F", RGB(0,122,204), 1, app_open_files },
    { APP_EDIT,     "Notepad",      "Edit plain text",       "N", RGB(220,180,80), 1, app_open_edit },
    { APP_PAINT,    "Paint",        "Draw on a canvas",      "P", RGB(200,90,140),  1, app_open_paint },
    { APP_TERMINAL, "Terminal",     "Run local commands",    ">", RGB(40,44,52),   1, app_open_terminal },
    { APP_SETTINGS, "Settings",     "Theme & system options","S", RGB(100,110,190), 1, app_open_settings },
    { APP_CALC,     "Calculator",   "Do the math",           "=", RGB(90,150,120), 0, app_open_calc },
    { APP_TASKS,    "Task Manager", "See running processes", "T", RGB(60,140,150),  0, app_open_tasks },
    { APP_NOTES,    "Sticky Notes", "Quick notes",           "#", RGB(230,190,70),  0, app_open_notes },
    { APP_WEATHER,  "Weather",      "Local forecast",        "W", RGB(70,150,210),  0, app_open_weather },
    { APP_GAMES,    "Arcade",       "Mini games",            "G", RGB(150,90,190),  0, app_open_games },
    { APP_FETCH,    "Fetch",        "AI mail helper",        "@", RGB(110,120,200), 0, app_open_fetch },
    { APP_CLOCK,    "World Clock",  "Time around the world", "C", RGB(80,110,140),  0, app_open_clock },
    { APP_DIAG,     "Diagnostics",  "System health report",  "D", RGB(70,160,110),  0, app_open_diag },
    { APP_CHANGELOG,"What's New",   "Release history",       "!", RGB(180,110,70),  0, app_open_changelog },
    { APP_ABOUT,    "About",        "This simulator",        "?", RGB(90,100,120),  0, app_open_about }
};
int g_appCount = (int)(sizeof(g_apps)/sizeof(g_apps[0]));

/* forward decls from shell.c */
void  sim_shell_init(void);
int   sim_message_loop(void);

/* ---------------- WinMain (ANSI, no -municode needed) ---------------- */
int WINAPI WinMain(HINSTANCE hInst, HINSTANCE hPrev, LPSTR lpCmdLine, int nCmdShow)
{
    (void)hPrev;
    g_hInst = hInst;

    /* --dark arms the hidden dark mode once; normal launches stay light */
    if (lpCmdLine && strstr(lpCmdLine, "--dark")) g_dark = 1;

    sim_theme_init();
    sim_shell_init();                 /* register window classes */

    g_hwndDesktop = sim_desktop_create();
    if (!g_hwndDesktop) {
        sim_msgbox(NULL, "Fatal", "Could not create the simulator desktop.");
        return 1;
    }

    g_hwndTaskbar = sim_taskbar_create();
    sim_clock_update();

    ShowWindow(g_hwndDesktop, nCmdShow);
    UpdateWindow(g_hwndDesktop);
    if (g_hwndTaskbar) { ShowWindow(g_hwndTaskbar, SW_SHOW); UpdateWindow(g_hwndTaskbar); }

    /*
     * Default: launch the complete bundled Tester simulator automatically,
     * so a plain double-click of the exe goes straight to the full experience.
     * Pass --shell-only to stay in the lightweight native C desktop instead.
     */
    if (!lpCmdLine || !strstr(lpCmdLine, "--shell-only")) {
        sim_launcher_start(g_hwndDesktop);
    }

    return sim_message_loop();
}
