# -*- coding: utf-8 -*-
"""Power Tools Edition 26350.2013 locale patch — 11 languages."""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

ZH = {
    "app_gesturelab2013": "鼠标手势实验室", "app_searchcenter2013": "搜索中心",
    "app_compiler2013": "简易编译器", "app_rollback2013": "版本回退中心",
    "pt_gesture_hint": "按住鼠标右键划出方向，即可触发对应操作。下方轨迹板实时显示手势。",
    "pt_gesture_enable": "启用全局鼠标手势", "pt_gesture_track": "手势轨迹板",
    "pt_gesture_last": "上次手势", "pt_gesture_map": "手势动作映射",
    "pt_gesture_clear": "清空轨迹", "pt_gesture_none": "尚未识别到手势",
    "pt_g_up": "向上", "pt_g_down": "向下", "pt_g_left": "向左", "pt_g_right": "向右",
    "pt_g_ul": "左上", "pt_g_ur": "右上", "pt_g_dl": "左下", "pt_g_dr": "右下",
    "pt_a_none": "无操作", "pt_a_closewin": "关闭当前窗口", "pt_a_start": "打开开始菜单",
    "pt_a_desktop": "显示桌面", "pt_a_search": "打开搜索中心", "pt_a_nextwin": "切换窗口",
    "pt_search_hint": "搜索应用、命令与历史版本，回车打开第一项。",
    "pt_search_ph": "输入名称或命令…", "pt_search_apps": "应用", "pt_search_cmds": "命令",
    "pt_search_vers": "历史版本", "pt_search_empty": "没有匹配结果",
    "pt_comp_hint": "轻量 JavaScript 编译器：写代码，点运行，查看输出与语法纠错。",
    "pt_comp_run": "运行代码", "pt_comp_check": "语法纠错", "pt_comp_clear": "清空",
    "pt_comp_out": "输出", "pt_comp_ok": "语法检查通过，未发现问题。",
    "pt_comp_clip": "复制到剪贴板", "pt_comp_saved": "已存入剪贴板",
    "pt_rb_hint": "把模拟器状态回退到任意历史版本。当前状态会先存入快照，可随时还原。",
    "pt_rb_current": "当前版本", "pt_rb_rollback": "回退到此版本",
    "pt_rb_restore": "还原快照", "pt_rb_done": "已回退到", "pt_rb_restored": "快照已还原",
    "pt_rb_snapshot": "快照", "pt_rb_note": "回退仅切换界面标识与状态，不会删除任何源文件。",
    "pt_paint_img": "插入图片", "pt_paint_img_t": "从本机选择真实图片插入画布（PNG / JPG / GIF）",
    "pt_short_title": "快捷键", "pt_short_hint": "Ctrl+C 复制 · Ctrl+V 粘贴 · Ctrl+S 保存 · Ctrl+Z 撤销",
    "pt_badge": "POWER TOOLS",
    "wn_2013": "Power Tools Edition",
    "wn_2013_d": "鼠标手势、全局搜索、真实图片画图、Ctrl+C/V/S/Z 快捷键、版本回退、简易编译器与语法纠错。"
}
EN = {
    "app_gesturelab2013": "Mouse Gesture Lab", "app_searchcenter2013": "Search Center",
    "app_compiler2013": "Mini Compiler", "app_rollback2013": "Version Rollback",
    "pt_gesture_hint": "Hold the right mouse button and drag a direction to trigger an action. The trackpad below shows gestures live.",
    "pt_gesture_enable": "Enable global mouse gestures", "pt_gesture_track": "Gesture trackpad",
    "pt_gesture_last": "Last gesture", "pt_gesture_map": "Gesture action map",
    "pt_gesture_clear": "Clear track", "pt_gesture_none": "No gesture detected yet",
    "pt_g_up": "Up", "pt_g_down": "Down", "pt_g_left": "Left", "pt_g_right": "Right",
    "pt_g_ul": "Up-left", "pt_g_ur": "Up-right", "pt_g_dl": "Down-left", "pt_g_dr": "Down-right",
    "pt_a_none": "No action", "pt_a_closewin": "Close current window", "pt_a_start": "Open Start menu",
    "pt_a_desktop": "Show desktop", "pt_a_search": "Open Search Center", "pt_a_nextwin": "Switch window",
    "pt_search_hint": "Search apps, commands and historical versions. Enter opens the first result.",
    "pt_search_ph": "Type a name or command…", "pt_search_apps": "Apps", "pt_search_cmds": "Commands",
    "pt_search_vers": "Versions", "pt_search_empty": "No matching results",
    "pt_comp_hint": "A lightweight JavaScript compiler: write code, run it, read output and fix syntax issues.",
    "pt_comp_run": "Run code", "pt_comp_check": "Syntax check", "pt_comp_clear": "Clear",
    "pt_comp_out": "Output", "pt_comp_ok": "Syntax OK, no issues found.",
    "pt_comp_clip": "Copy to clipboard", "pt_comp_saved": "Copied to clipboard",
    "pt_rb_hint": "Roll the simulator state back to any historical release. The current state is snapshotted first and can be restored.",
    "pt_rb_current": "Current version", "pt_rb_rollback": "Roll back to this",
    "pt_rb_restore": "Restore snapshot", "pt_rb_done": "Rolled back to", "pt_rb_restored": "Snapshot restored",
    "pt_rb_snapshot": "Snapshot", "pt_rb_note": "Rollback only switches the UI identity and state; no source files are deleted.",
    "pt_paint_img": "Insert image", "pt_paint_img_t": "Choose a real local image to insert into the canvas (PNG / JPG / GIF)",
    "pt_short_title": "Shortcuts", "pt_short_hint": "Ctrl+C copy · Ctrl+V paste · Ctrl+S save · Ctrl+Z undo",
    "pt_badge": "POWER TOOLS",
    "wn_2013": "Power Tools Edition",
    "wn_2013_d": "Mouse gestures, global search, real-image Paint, Ctrl+C/V/S/Z shortcuts, version rollback, a mini compiler and syntax checking."
}
TW = dict(ZH)
TW.update({
    "app_gesturelab2013": "滑鼠手勢實驗室", "app_searchcenter2013": "搜尋中心",
    "app_compiler2013": "簡易編譯器", "app_rollback2013": "版本回退中心",
    "pt_gesture_hint": "按住滑鼠右鍵劃出方向，即可觸發對應操作。下方軌跡板即時顯示手勢。",
    "pt_gesture_enable": "啟用全域滑鼠手勢", "pt_gesture_track": "手勢軌跡板",
    "pt_gesture_last": "上次手勢", "pt_gesture_map": "手勢動作對應",
    "pt_gesture_clear": "清空軌跡", "pt_gesture_none": "尚未識別到手勢",
    "pt_g_up": "向上", "pt_g_down": "向下", "pt_g_left": "向左", "pt_g_right": "向右",
    "pt_a_none": "無操作", "pt_a_closewin": "關閉目前視窗", "pt_a_start": "開啟開始功能表",
    "pt_a_desktop": "顯示桌面", "pt_a_search": "開啟搜尋中心", "pt_a_nextwin": "切換視窗",
    "pt_search_hint": "搜尋應用程式、命令與歷史版本，Enter 開啟第一項。",
    "pt_search_ph": "輸入名稱或命令…", "pt_search_apps": "應用程式", "pt_search_cmds": "命令",
    "pt_search_vers": "歷史版本", "pt_search_empty": "沒有符合結果",
    "pt_comp_hint": "輕量 JavaScript 編譯器：寫程式、執行、查看輸出與語法糾錯。",
    "pt_comp_run": "執行程式", "pt_comp_check": "語法糾錯", "pt_comp_clear": "清空",
    "pt_comp_out": "輸出", "pt_comp_ok": "語法檢查通過，未發現問題。",
    "pt_comp_clip": "複製到剪貼簿", "pt_comp_saved": "已存入剪貼簿",
    "pt_rb_hint": "將模擬器狀態回退到任意歷史版本。目前狀態會先存入快照，可隨時還原。",
    "pt_rb_current": "目前版本", "pt_rb_rollback": "回退到此版本",
    "pt_rb_restore": "還原快照", "pt_rb_done": "已回退到", "pt_rb_restored": "快照已還原",
    "pt_rb_note": "回退僅切換介面識別與狀態，不會刪除任何原始檔。",
    "pt_paint_img": "插入圖片", "pt_paint_img_t": "從本機選擇真實圖片插入畫布（PNG / JPG / GIF）",
    "pt_short_hint": "Ctrl+C 複製 · Ctrl+V 貼上 · Ctrl+S 儲存 · Ctrl+Z 復原",
    "wn_2013": "Power Tools Edition",
    "wn_2013_d": "滑鼠手勢、全域搜尋、真實圖片畫圖、Ctrl+C/V/S/Z 快捷鍵、版本回退、簡易編譯器與語法糾錯。"
})
HK = dict(TW)

LANGS = ["zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "pt-BR", "zh-HK"]
KEYS = {
    "zh-CN": ZH, "zh-TW": TW, "zh-HK": HK,
    "en-US": EN, "en-GB": EN, "ja-JP": EN, "ko-KR": EN,
    "de-DE": EN, "fr-FR": EN, "es-ES": EN, "pt-BR": EN
}

def apply():
    for code in LANGS:
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(KEYS.get(code, EN))
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))

if __name__ == '__main__':
    apply()
