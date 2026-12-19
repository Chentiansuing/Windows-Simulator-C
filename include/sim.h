/*
 * sim.h - Windows Simulator C Edition core header
 * Version 36.0.26350.5613
 * Pure Win32 API, no external dependencies.
 */
#ifndef SIM_H
#define SIM_H

#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

/* ---------------- build identity ---------------- */
#define SIM_VERSION       "36.0.26350.5613"
#define SIM_DISPLAY       "26350.5613"
#define SIM_PRODUCT       "Windows Simulator C Edition"
#define SIM_CHANNEL       "Tester (C rewrite) | Alpha | Unstable"
#define SIM_COPYRIGHT     "(c) 2026 Chentiansuing. All rights reserved."

/* ---------------- globals ---------------- */
extern HINSTANCE g_hInst;
extern HWND       g_hwndDesktop;   /* desktop / shell window */
extern HWND       g_hwndTaskbar;   /* taskbar window */
extern int        g_dark;          /* 1 = dark theme */
extern HFONT      g_fontUi;
extern HFONT      g_fontUiBold;
extern HFONT      g_fontMono;
extern HBRUSH     g_brushBg;
extern COLORREF   g_colText, g_colBg, g_colAccent, g_colPanel, g_colBorder;

/* ---------------- app registry ---------------- */
typedef struct {
    int     id;
    const char *name;
    const char *desc;
    const char *glyph;   /* single unicode-ish ascii glyph for the tile */
    COLORREF color;
    int     pinned;      /* pinned to taskbar */
    void    (*open)(void);   /* launcher */
} SimApp;

extern SimApp  g_apps[];
extern int     g_appCount;

enum {
    APP_FILES=1, APP_EDIT, APP_PAINT, APP_TERMINAL, APP_CALC,
    APP_SETTINGS, APP_ABOUT, APP_TASKS, APP_NOTES, APP_WEATHER,
    APP_GAMES, APP_FETCH, APP_CLOCK, APP_DIAG, APP_CHANGELOG,
    APP_FULL                 /* the complete 66-release Tester web simulator */
};

/* ---------------- theme ---------------- */
void  sim_theme_init(void);
void  sim_theme_apply(int dark);
void  sim_theme_toggle(void);
COLORREF sim_mix(COLORREF a, COLORREF b, int pct);

/* ---------------- shell ---------------- */
void  sim_shell_init(void);
HWND  sim_desktop_create(void);
HWND  sim_taskbar_create(void);
void  sim_clock_update(void);
void  sim_taskbar_refresh(void);
HWND  sim_startmenu_create(void);
int   sim_message_loop(void);

/* ---------------- windows ---------------- */
#define SIM_WM_OPEN_APP   (WM_USER + 100)
#define SIM_WM_THEME      (WM_USER + 101)
#define SIM_WM_CLOCK      (WM_USER + 102)

HWND  sim_window_create(const char *title, int w, int h,
                        WNDPROC proc, void *param, int center);
void  sim_window_center(HWND hwnd);
void  sim_window_close_all(void);

/* app host helpers */
void  sim_app_register(const char *cls, WNDPROC proc, HBRUSH brush);
HWND  sim_app_create(const char *cls, const char *title, int w, int h);
void  sim_app_default_paint(HDC hdc, HWND hwnd, const char *title);

/* ---------------- full-simulator launcher (C shell -> Python backend) ---------------- */
void  app_open_full(void);               /* desktop tile: boot full simulator */
int   sim_launcher_start(HWND parent);   /* boot web/serve.py + open browser; 1=ok */
void  sim_launcher_stop(void);           /* terminate the spawned server */
int   sim_launcher_is_running(void);
DWORD sim_launcher_pid(void);
int   sim_launcher_port(void);

/* ---------------- utilities ---------------- */
char *sim_fmt(const char *fmt, ...);
void  sim_set_text(HWND hwnd, const char *text);
void  sim_msgbox(HWND parent, const char *title, const char *text);
void  sim_log(const char *line);
HFONT sim_make_font(int height, int bold, const char *face);

/* ---------------- apps ---------------- */
void  app_open_files(void);
void  app_open_edit(void);
void  app_open_paint(void);
void  app_open_terminal(void);
void  app_open_calc(void);
void  app_open_settings(void);
void  app_open_about(void);
void  app_open_tasks(void);
void  app_open_notes(void);
void  app_open_weather(void);
void  app_open_games(void);
void  app_open_fetch(void);
void  app_open_clock(void);
void  app_open_diag(void);
void  app_open_changelog(void);

#endif /* SIM_H */
