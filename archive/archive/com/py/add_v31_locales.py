# -*- coding: utf-8 -*-
"""v31.0 语言包：原版 Windows 11 收尾（壁纸 / Win 键 / 运行）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V31 = {
    "zh-CN": {
        "version_v31": "31.0",
        "wn31_title": "31.0 有什么新功能",
        "wn_desc31": "31.0 是原版 Windows 11 收尾版：壁纸、外壳、快捷键与运行入口全部补齐。",
        "wn_v31": "RESTORATION COMPLETE",
        "wn31_wallpapers": "原版风格壁纸",
        "wn31_wallpapers_d": "七张 Bloom 风格壁纸替换原有渐变背景，设置中的壁纸预览同步更新。",
        "wn31_shortcuts": "Win 键操作",
        "wn31_shortcuts_d": "Win+E、I、R、A、N、W、V、G、D 等常用组合现已生效，键盘帮助同步列出。",
        "wn31_run": "运行对话框",
        "wn31_run_d": "输入应用名或系统命令即可启动，命令面板也能打开它。",
        "welcome_body_v31": "安装已完成。31.0 原版 Windows 11 收尾版：Bloom 壁纸、Win 键操作与运行对话框。",
        "app_run": "运行",
        "v31_run_sub": "输入应用名称或系统命令，按 Enter 启动。",
        "v31_run_ph": "例如 notepad、calc、settings…",
        "v31_run_go": "确定",
        "v31_run_empty": "没有匹配的命令",
        "v31_run_not_found": "找不到该命令",
        "v31_act_run": "打开运行对话框",
        "v31_help_win": "Win+E 资源管理器 · Win+I 设置 · Win+R 运行 · Win+A 快速设置 · Win+N 通知 · Win+W 小组件 · Win+V 剪贴板 · Win+G 游戏栏 · Win+D 桌面"
    },
    "zh-TW": {
        "version_v31": "31.0",
        "wn31_title": "31.0 有什麼新功能",
        "wn_desc31": "31.0 係原版 Windows 11 收尾版：桌布、外殼、快速鍵同執行入口全部補齊。",
        "wn_v31": "RESTORATION COMPLETE",
        "wn31_wallpapers": "原版風格桌布",
        "wn31_wallpapers_d": "七張 Bloom 風格桌布取代原有漸層背景，設定中的桌布預覽同步更新。",
        "wn31_shortcuts": "Win 鍵操作",
        "wn31_shortcuts_d": "Win+E、I、R、A、N、W、V、G、D 等常用組合现已生效，鍵盤說明同步列出。",
        "wn31_run": "執行對話框",
        "wn31_run_d": "輸入應用程式名稱或系統命令即可啟動，命令選擇區亦能開啟。",
        "welcome_body_v31": "安裝已完成。31.0 原版 Windows 11 收尾版：Bloom 桌布、Win 鍵操作同執行對話框。",
        "app_run": "執行",
        "v31_run_sub": "輸入應用程式名稱或系統命令，按 Enter 啟動。",
        "v31_run_ph": "例如 notepad、calc、settings…",
        "v31_run_go": "確定",
        "v31_run_empty": "沒有符合的命令",
        "v31_run_not_found": "找不到該命令",
        "v31_act_run": "開啟執行對話框",
        "v31_help_win": "Win+E 檔案總管 · Win+I 設定 · Win+R 執行 · Win+A 快速設定 · Win+N 通知 · Win+W 小工具 · Win+V 剪貼簿 · Win+G 遊戲列 · Win+D 桌面"
    },
    "en-US": {
        "version_v31": "31.0",
        "wn31_title": "What's new in 31.0",
        "wn_desc31": "31.0 completes the original Windows 11 restoration: wallpapers, shell, keyboard shortcuts and Run entry.",
        "wn_v31": "RESTORATION COMPLETE",
        "wn31_wallpapers": "Authentic-style wallpapers",
        "wn31_wallpapers_d": "Seven Bloom-style wallpapers replace the original gradients, and Settings previews are updated to match.",
        "wn31_shortcuts": "Windows key actions",
        "wn31_shortcuts_d": "Win+E, I, R, A, N, W, V, G and D now work, and the keyboard help lists them.",
        "wn31_run": "Run dialog",
        "wn31_run_d": "Type an app name or system command to launch it; also available from Command Palette.",
        "welcome_body_v31": "Setup is complete. 31.0 completes the original Windows 11 restoration: Bloom wallpapers, Windows key actions and Run.",
        "app_run": "Run",
        "v31_run_sub": "Type an app name or system command, then press Enter.",
        "v31_run_ph": "For example notepad, calc, settings…",
        "v31_run_go": "OK",
        "v31_run_empty": "No matching commands",
        "v31_run_not_found": "Command not found",
        "v31_act_run": "Open Run dialog",
        "v31_help_win": "Win+E Explorer · Win+I Settings · Win+R Run · Win+A Quick settings · Win+N Notifications · Win+W Widgets · Win+V Clipboard · Win+G Game Bar · Win+D Desktop"
    },
    "ja-JP": {
        "version_v31": "31.0",
        "wn31_title": "31.0 の新機能",
        "wn_desc31": "31.0 は原版 Windows 11 復元の仕上げです。壁紙、シェル、ショートカット、実行ダイアログを揃えました。",
        "wn_v31": "RESTORATION COMPLETE",
        "wn31_wallpapers": "本来のスタイルの壁紙",
        "wn31_wallpapers_d": "7 枚の Bloom スタイル壁紙が古いグラデーションを置き換え、設定のプレビューも更新されました。",
        "wn31_shortcuts": "Windows キー操作",
        "wn31_shortcuts_d": "Win+E、I、R、A、N、W、V、G、D が使用可能になり、ヘルプにも表示されます。",
        "wn31_run": "ファイル名を指定して実行",
        "wn31_run_d": "アプリ名やシステム コマンドを入力して起動します。コマンド パレットからも開けます。",
        "welcome_body_v31": "インストールが完了しました。31.0 は原版 Windows 11 復元の仕上げです。Bloom 壁紙、Windows キー操作、実行ダイアログ。",
        "app_run": "ファイル名を指定して実行",
        "v31_run_sub": "アプリ名またはシステム コマンドを入力し、Enter を押します。",
        "v31_run_ph": "例: notepad、calc、settings…",
        "v31_run_go": "OK",
        "v31_run_empty": "一致するコマンドがありません",
        "v31_run_not_found": "コマンドが見つかりません",
        "v31_act_run": "実行ダイアログを開く",
        "v31_help_win": "Win+E エクスプローラー · Win+I 設定 · Win+R 実行 · Win+A クイック設定 · Win+N 通知 · Win+W ウィジェット · Win+V クリップボード · Win+G ゲーム バー · Win+D デスクトップ"
    },
    "ko-KR": {
        "version_v31": "31.0",
        "wn31_title": "31.0의 새로운 기능",
        "wn_desc31": "31.0은 원래 Windows 11 복원의 완성판입니다. 배경화면, 셸, 단축키, 실행 창을 모두 갖췄습니다.",
        "wn_v31": "RESTORATION COMPLETE",
        "wn31_wallpapers": "원래 스타일 배경화면",
        "wn31_wallpapers_d": "7개의 Bloom 스타일 배경화면이 기존 그라데이션을 대체하고 설정 미리보기도 업데이트되었습니다.",
        "wn31_shortcuts": "Windows 키 동작",
        "wn31_shortcuts_d": "Win+E, I, R, A, N, W, V, G, D가 작동하며 도움말에도 표시됩니다.",
        "wn31_run": "실행 창",
        "wn31_run_d": "앱 이름이나 시스템 명령을 입력해 실행합니다. 명령 팔레트에서도 열 수 있습니다.",
        "welcome_body_v31": "설치가 완료되었습니다. 31.0은 원래 Windows 11 복원의 완성판입니다. Bloom 배경화면, Windows 키 동작, 실행 창.",
        "app_run": "실행",
        "v31_run_sub": "앱 이름이나 시스템 명령을 입력한 뒤 Enter를 누르세요.",
        "v31_run_ph": "예: notepad, calc, settings…",
        "v31_run_go": "확인",
        "v31_run_empty": "일치하는 명령이 없습니다",
        "v31_run_not_found": "명령을 찾을 수 없습니다",
        "v31_act_run": "실행 창 열기",
        "v31_help_win": "Win+E 탐색기 · Win+I 설정 · Win+R 실행 · Win+A 빠른 설정 · Win+N 알림 · Win+W 위젯 · Win+V 클립보드 · Win+G 게임 바 · Win+D 바탕 화면"
    }
}


def apply():
    for code, data in V31.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
