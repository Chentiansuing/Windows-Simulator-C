/*
 * apps_media.c - Paint (real mouse drawing) + Arcade (mini games)
 */
#include "sim.h"

/* ---------------- Paint ---------------- */
LRESULT CALLBACK paint_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND    g_paintCanvas = NULL;
static HDC     g_memDC = NULL;       /* offscreen buffer so strokes persist */
static HBITMAP g_bmp = NULL;
static int     g_drawing = 0;
static POINT   g_lastPt = {0,0};
static COLORREF g_penColor = RGB(0,0,0);
static int     g_penSize = 3;

/* subclass the canvas STATIC so it receives mouse messages directly */
static WNDPROC g_canvasOldProc = NULL;

static LRESULT CALLBACK canvas_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_LBUTTONDOWN:
        g_drawing = 1;
        g_lastPt.x = LOWORD(l); g_lastPt.y = HIWORD(l);
        SetCapture(h);
        return 0;
    case WM_MOUSEMOVE:
        if (g_drawing && g_memDC) {
            POINT pt; pt.x = LOWORD(l); pt.y = HIWORD(l);
            HPEN pen = CreatePen(PS_SOLID, g_penSize, g_penColor);
            HPEN old = (HPEN)SelectObject(g_memDC, pen);
            MoveToEx(g_memDC, g_lastPt.x, g_lastPt.y, NULL);
            LineTo(g_memDC, pt.x, pt.y);
            SelectObject(g_memDC, old); DeleteObject(pen);
            g_lastPt = pt;
            InvalidateRect(h, NULL, FALSE);
        }
        return 0;
    case WM_LBUTTONUP:
        g_drawing = 0; ReleaseCapture(); return 0;
    case WM_PAINT: {
        /* paint the offscreen buffer into the canvas */
        PAINTSTRUCT ps; HDC dc = BeginPaint(h, &ps);
        if (g_memDC) {
            RECT rc; GetClientRect(h, &rc);
            BitBlt(dc, 0, 0, rc.right, rc.bottom, g_memDC, 0, 0, SRCCOPY);
        }
        EndPaint(h, &ps);
        return 0;
    }
    default:
        return CallWindowProcA(g_canvasOldProc, h, m, w, l);
    }
}

static void paint_clear(void)
{
    RECT rc; HBRUSH b;
    if (!g_memDC || !g_paintCanvas) return;
    GetClientRect(g_paintCanvas, &rc);
    b = CreateSolidBrush(RGB(255,255,255));
    FillRect(g_memDC, &rc, b); DeleteObject(b);
    InvalidateRect(g_paintCanvas, NULL, FALSE);
}

void app_open_paint(void)
{
    sim_app_register("SimPaint", paint_proc, NULL);
    sim_app_create("SimPaint", "Paint", 660, 520);
}

LRESULT CALLBACK paint_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_paintCanvas = CreateWindowExA(WS_EX_CLIENTEDGE,"STATIC","",
            WS_CHILD|WS_VISIBLE|SS_NOTIFY,20,60,600,400,h,NULL,g_hInst,NULL);
        /* create offscreen bitmap for persistent drawing */
        g_memDC = CreateCompatibleDC(NULL);
        g_bmp = CreateCompatibleBitmap(GetDC(NULL), 600, 400);
        SelectObject(g_memDC, g_bmp);
        paint_clear();
        g_canvasOldProc = (WNDPROC)SetWindowLongPtrA(g_paintCanvas, GWLP_WNDPROC,
                              (LONG_PTR)canvas_proc);
        /* color buttons */
        { int i; COLORREF cols[]={RGB(0,0,0),RGB(255,0,0),RGB(0,120,215),
              RGB(0,160,80),RGB(220,80,160),RGB(255,255,255)};
          for(i=0;i<6;i++){ CreateWindowExA(0,"BUTTON","",
              WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,20+i*44,20,38,30,h,
              (HMENU)(100+i),g_hInst,NULL); } }
        CreateWindowExA(0,"BUTTON","Clear",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            300,20,80,30,h,(HMENU)200,g_hInst,NULL);
        CreateWindowExA(0,"BUTTON","Save PNG",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            390,20,100,30,h,(HMENU)201,g_hInst,NULL);
        return 0;
    }
    case WM_COMMAND: {
        WORD id=LOWORD(w);
        if (id>=100 && id<106) {
            COLORREF cols[]={RGB(0,0,0),RGB(255,0,0),RGB(0,120,215),
                RGB(0,160,80),RGB(220,80,160),RGB(255,255,255)};
            g_penColor=cols[id-100];
        } else if (id==200) {
            paint_clear();
        } else if (id==201) {
            sim_msgbox(h,"Paint","Canvas is kept in memory; PNG export needs GDI+\n"
                "and is omitted in pure-C mode. Use Notepad for real files.");
        }
        return 0;
    }
    case WM_PAINT: {
        PAINTSTRUCT ps; HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Paint");
        EndPaint(h,&ps); return 0;
    }
    case WM_DESTROY:
        if (g_bmp) DeleteObject(g_bmp);
        if (g_memDC) DeleteDC(g_memDC);
        g_bmp = NULL; g_memDC = NULL;
        return DefWindowProcA(h,m,w,l);
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Arcade (click reaction mini-game) ---------------- */
LRESULT CALLBACK games_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_gameBtn=NULL, g_gameScore=NULL;
static int g_score=0;
static UINT_PTR g_gameTimer=0;

void app_open_games(void)
{
    g_score=0;
    sim_app_register("SimGames", games_proc, NULL);
    sim_app_create("SimGames", "Arcade — Reaction", 420, 320);
}

LRESULT CALLBACK games_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        CreateWindowExA(0,"STATIC","Click the button as fast as you can!",
            WS_CHILD|WS_VISIBLE|SS_LEFT,20,20,380,30,h,NULL,g_hInst,NULL);
        g_gameBtn=CreateWindowExA(0,"BUTTON","CLICK ME",
            WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,110,80,200,90,h,(HMENU)1,g_hInst,NULL);
        SendMessage(g_gameBtn,WM_SETFONT,(WPARAM)g_fontUiBold,TRUE);
        g_gameScore=CreateWindowExA(0,"STATIC","Score: 0",
            WS_CHILD|WS_VISIBLE|SS_LEFT,20,200,380,40,h,NULL,g_hInst,NULL);
        SendMessage(g_gameScore,WM_SETFONT,(WPARAM)g_fontUi,TRUE);
        return 0;
    }
    case WM_COMMAND:
        if (LOWORD(w)==1) {
            char buf[64];
            g_score++;
            snprintf(buf,sizeof(buf),"Score: %d — good!",g_score);
            sim_set_text(g_gameScore,buf);
        }
        return 0;
    case WM_PAINT:{PAINTSTRUCT ps;HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"Arcade");EndPaint(h,&ps);return 0;}
    case WM_DESTROY:
        if (g_gameTimer) KillTimer(h,g_gameTimer);
        return DefWindowProcA(h,m,w,l);
    default: return DefWindowProcA(h,m,w,l);
    }
}
