/*
 * apps_files.c - File Explorer (real directory listing) + Notepad (real open/save)
 */
#include "sim.h"
#include <commdlg.h>

/* ---------------- File Explorer ---------------- */
LRESULT CALLBACK files_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_filesList = NULL, g_filesPath = NULL;
static char g_cwd[MAX_PATH] = "C:\\";

static void files_refresh(HWND h, const char *path)
{
    char pattern[MAX_PATH], buf[8192]; int off=0;
    WIN32_FIND_DATAA fd;
    HANDLE hFind;
    size_t plen = strlen(path);
    size_t cap = sizeof(pattern) - 3;
    (void)h;
    if (plen > cap) plen = cap;
    memcpy(pattern, path, plen);
    if (plen && pattern[plen-1] == '\\') {
        pattern[plen]='*'; pattern[plen+1]='\0';
    } else {
        pattern[plen]='\\'; pattern[plen+1]='*'; pattern[plen+2]='\0';
    }
    hFind = FindFirstFileA(pattern, &fd);
    off += snprintf(buf+off,sizeof(buf)-off,"Directory: %s\r\n", path);
    off += snprintf(buf+off,sizeof(buf)-off,"----------------------------------------\r\n");
    if (hFind != INVALID_HANDLE_VALUE) {
        do {
            if (!strcmp(fd.cFileName,".")||!strcmp(fd.cFileName,"..")) continue;
            off += snprintf(buf+off,sizeof(buf)-off,"%c  %-32s  %10ld bytes\r\n",
                (fd.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY)?'D':'F',
                fd.cFileName, fd.nFileSizeLow);
        } while (FindNextFileA(hFind,&fd) && off < 7000);
        FindClose(hFind);
    } else {
        off += snprintf(buf+off,sizeof(buf)-off,"(empty or inaccessible)\r\n");
    }
    sim_set_text(g_filesList, buf);
}

void app_open_files(void)
{
    sim_app_register("SimFiles", files_proc, NULL);
    sim_app_create("SimFiles", "File Explorer", 560, 400);
}

LRESULT CALLBACK files_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_filesPath = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT",g_cwd,
            WS_CHILD|WS_VISIBLE|ES_AUTOHSCROLL,20,20,400,30,h,(HMENU)1,g_hInst,NULL);
        SendMessage(g_filesPath,WM_SETFONT,(WPARAM)g_fontUi,TRUE);
        CreateWindowExA(0,"BUTTON","Go",WS_CHILD|WS_VISIBLE|BS_PUSHBUTTON,
            430,20,100,30,h,(HMENU)2,g_hInst,NULL);
        g_filesList = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|ES_READONLY|WS_VSCROLL|WS_HSCROLL,
            20,60,510,290,h,NULL,g_hInst,NULL);
        SendMessage(g_filesList,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        files_refresh(h,g_cwd);
        return 0;
    }
    case WM_COMMAND:
        if (LOWORD(w)==2) {
            char p[MAX_PATH];
            GetWindowTextA(g_filesPath,p,sizeof(p));
            if (*p) { snprintf(g_cwd,sizeof(g_cwd),"%s",p); files_refresh(h,g_cwd); }
        }
        return 0;
    case WM_PAINT: { PAINTSTRUCT ps; HDC dc=BeginPaint(h,&ps);
        sim_app_default_paint(dc,h,"File Explorer"); EndPaint(h,&ps); return 0; }
    default: return DefWindowProcA(h,m,w,l);
    }
}

/* ---------------- Notepad ---------------- */
LRESULT CALLBACK edit_proc(HWND h, UINT m, WPARAM w, LPARAM l);
static HWND g_editArea = NULL;

void app_open_edit(void)
{
    sim_app_register("SimEdit", edit_proc, NULL);
    sim_app_create("SimEdit", "Notepad", 560, 420);
}

static void edit_save(HWND h)
{
    OPENFILENAMEA ofn; char fn[MAX_PATH]=""; char txt[16384]; DWORD n;
    ZeroMemory(&ofn,sizeof(ofn));
    ofn.lStructSize=sizeof(ofn); ofn.hwndOwner=h; ofn.lpstrFile=fn;
    ofn.nMaxFile=MAX_PATH; ofn.lpstrFilter="Text files\0*.txt\0All files\0*.*\0";
    ofn.Flags=OFN_OVERWRITEPROMPT; ofn.lpstrDefExt="txt";
    if (GetSaveFileNameA(&ofn)) {
        HANDLE f=CreateFileA(fn,GENERIC_WRITE,0,NULL,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,NULL);
        if (f!=INVALID_HANDLE_VALUE) {
            n=GetWindowTextA(g_editArea,txt,sizeof(txt));
            DWORD written; WriteFile(f,txt,n,&written,NULL); CloseHandle(f);
            sim_msgbox(h,"Notepad","Saved successfully.");
        }
    }
}

LRESULT CALLBACK edit_proc(HWND h, UINT m, WPARAM w, LPARAM l)
{
    switch (m) {
    case WM_CREATE: {
        g_editArea = CreateWindowExA(WS_EX_CLIENTEDGE,"EDIT","",
            WS_CHILD|WS_VISIBLE|ES_MULTILINE|WS_VSCROLL|WS_HSCROLL|ES_AUTOHSCROLL,
            0,0,100,100,h,NULL,g_hInst,NULL);
        SendMessage(g_editArea,WM_SETFONT,(WPARAM)g_fontMono,TRUE);
        return 0;
    }
    case WM_SIZE:
        if (g_editArea) MoveWindow(g_editArea,0,0,LOWORD(l),HIWORD(l),TRUE);
        return 0;
    case WM_COMMAND:
        if (LOWORD(w)==1) edit_save(h);
        return 0;
    default: return DefWindowProcA(h,m,w,l);
    }
}
