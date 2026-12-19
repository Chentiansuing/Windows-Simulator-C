# -*- coding: utf-8 -*-
"""v33.0 语言包：真实右键菜单与窗口行为"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V33 = {
    'zh-CN': {
        'version_v33': '33.0', 'wn33_title': '33.0 有什么新功能',
        'wn_desc33': '33.0 让外壳更像真实 Windows 11：桌面和任务栏右键菜单，以及最大化按钮的真实贴靠行为。',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 右键菜单',
        'wn33_menus_d': '桌面支持查看、排序、新建、刷新与个性化；任务栏支持任务栏设置、任务管理器、锁定与显示桌面。',
        'wn33_snap': '真实的最大化行为', 'wn33_snap_d': '悬停最大化按钮显示贴靠布局，点击则真正最大化窗口，与 Windows 11 一致。',
        'welcome_body_v33': '安装已完成。33.0 带来 Windows 11 右键菜单与真实的最大化/贴靠行为。',
        'v33_desktop': '桌面', 'v33_view': '查看', 'v33_sort': '排序方式', 'v33_new': '新建',
        'v33_large': '大图标', 'v33_medium': '中等图标', 'v33_small': '小图标',
        'v33_name': '名称', 'v33_type': '类型', 'v33_size': '大小',
        'v33_folder': '文件夹', 'v33_text': '文本文档', 'v33_refresh': '刷新',
        'v33_display_settings': '显示设置', 'v33_taskbar': '任务栏',
        'v33_taskbar_settings': '任务栏设置', 'v33_lock': '锁定任务栏', 'v33_unlock': '解锁任务栏',
        'v33_show_desktop': '显示桌面', 'v33_refreshed': '桌面已刷新',
        'act_desktop_menu': '打开桌面右键菜单', 'act_taskbar_menu': '打开任务栏右键菜单'
    },
    'zh-TW': {
        'version_v33': '33.0', 'wn33_title': '33.0 有什麼新功能',
        'wn_desc33': '33.0 讓外殼更像真實 Windows 11：桌面與工作列右鍵選單，以及最大化按鈕的真實貼靠行為。',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 右鍵選單',
        'wn33_menus_d': '桌面支援檢視、排序、新增、重新整理與個人化；工作列支援工作列設定、工作管理員、鎖定與顯示桌面。',
        'wn33_snap': '真實的最大化行為', 'wn33_snap_d': '暫留最大化按鈕顯示貼靠配置，按一下則真正最大化視窗，與 Windows 11 一致。',
        'welcome_body_v33': '安裝已完成。33.0 帶來 Windows 11 右鍵選單與真實的最大化／貼靠行為。',
        'v33_desktop': '桌面', 'v33_view': '檢視', 'v33_sort': '排序方式', 'v33_new': '新增',
        'v33_large': '大型圖示', 'v33_medium': '中型圖示', 'v33_small': '小型圖示',
        'v33_name': '名稱', 'v33_type': '類型', 'v33_size': '大小',
        'v33_folder': '資料夾', 'v33_text': '文字文件', 'v33_refresh': '重新整理',
        'v33_display_settings': '顯示設定', 'v33_taskbar': '工作列',
        'v33_taskbar_settings': '工作列設定', 'v33_lock': '鎖定工作列', 'v33_unlock': '解除鎖定工作列',
        'v33_show_desktop': '顯示桌面', 'v33_refreshed': '桌面已重新整理',
        'act_desktop_menu': '開啟桌面右鍵選單', 'act_taskbar_menu': '開啟工作列右鍵選單'
    },
    'en-US': {
        'version_v33': '33.0', 'wn33_title': "What's new in 33.0",
        'wn_desc33': '33.0 makes the shell act more like real Windows 11: desktop and taskbar context menus, plus authentic maximize and snap behavior.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 context menus',
        'wn33_menus_d': 'Desktop supports View, Sort by, New, Refresh and Personalize; taskbar supports Taskbar settings, Task Manager, lock and Show desktop.',
        'wn33_snap': 'Authentic maximize behavior', 'wn33_snap_d': 'Hovering the maximize button shows snap layouts; clicking it actually maximizes the window, just like Windows 11.',
        'welcome_body_v33': 'Setup is complete. 33.0 adds Windows 11 context menus and real maximize/snap behavior.',
        'v33_desktop': 'Desktop', 'v33_view': 'View', 'v33_sort': 'Sort by', 'v33_new': 'New',
        'v33_large': 'Large icons', 'v33_medium': 'Medium icons', 'v33_small': 'Small icons',
        'v33_name': 'Name', 'v33_type': 'Type', 'v33_size': 'Size',
        'v33_folder': 'Folder', 'v33_text': 'Text Document', 'v33_refresh': 'Refresh',
        'v33_display_settings': 'Display settings', 'v33_taskbar': 'Taskbar',
        'v33_taskbar_settings': 'Taskbar settings', 'v33_lock': 'Lock the taskbar', 'v33_unlock': 'Unlock the taskbar',
        'v33_show_desktop': 'Show desktop', 'v33_refreshed': 'Desktop refreshed',
        'act_desktop_menu': 'Open desktop context menu', 'act_taskbar_menu': 'Open taskbar context menu'
    },
    'ja-JP': {
        'version_v33': '33.0', 'wn33_title': '33.0 の新機能',
        'wn_desc33': '33.0 はシェルをより実際の Windows 11 らしくします。デスクトップとタスクバーの右クリック メニュー、最大化とスナップの動作を追加しました。',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 コンテキスト メニュー',
        'wn33_menus_d': 'デスクトップは表示、並び替え、新規、更新、個人用設定に対応。タスクバーは設定、タスク マネージャー、固定、デスクトップ表示に対応します。',
        'wn33_snap': '本来の最大化動作', 'wn33_snap_d': '最大化ボタンにカーソルを合わせるとスナップ レイアウトを表示し、クリックするとウィンドウを最大化します。',
        'welcome_body_v33': 'インストールが完了しました。33.0 で Windows 11 の右クリック メニューと実際の最大化／スナップ動作を追加しました。',
        'v33_desktop': 'デスクトップ', 'v33_view': '表示', 'v33_sort': '並び替え', 'v33_new': '新規',
        'v33_large': '大きなアイコン', 'v33_medium': '中程度のアイコン', 'v33_small': '小さなアイコン',
        'v33_name': '名前', 'v33_type': '種類', 'v33_size': 'サイズ',
        'v33_folder': 'フォルダー', 'v33_text': 'テキスト ドキュメント', 'v33_refresh': '更新',
        'v33_display_settings': 'ディスプレイ設定', 'v33_taskbar': 'タスクバー',
        'v33_taskbar_settings': 'タスクバーの設定', 'v33_lock': 'タスクバーを固定する', 'v33_unlock': 'タスクバーの固定を解除する',
        'v33_show_desktop': 'デスクトップを表示', 'v33_refreshed': 'デスクトップを更新しました',
        'act_desktop_menu': 'デスクトップのコンテキスト メニューを開く', 'act_taskbar_menu': 'タスクバーのコンテキスト メニューを開く'
    },
    'ko-KR': {
        'version_v33': '33.0', 'wn33_title': '33.0의 새로운 기능',
        'wn_desc33': '33.0은 셸을 실제 Windows 11처럼 만듭니다. 바탕 화면과 작업 표시줄 상황에 맞는 메뉴, 최대화 및 스냅 동작을 추가했습니다.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 상황에 맞는 메뉴',
        'wn33_menus_d': '바탕 화면은 보기, 정렬, 새로 만들기, 새로 고침, 개인 설정을 지원합니다. 작업 표시줄은 설정, 작업 관리자, 잠금, 바탕 화면 표시를 지원합니다.',
        'wn33_snap': '실제 최대화 동작', 'wn33_snap_d': '최대화 단추에 마우스를 올리면 스냅 레이아웃이 표시되고, 클릭하면 창이 실제로 최대화됩니다.',
        'welcome_body_v33': '설치가 완료되었습니다. 33.0에서 Windows 11 상황에 맞는 메뉴와 실제 최대화/스냅 동작을 추가했습니다.',
        'v33_desktop': '바탕 화면', 'v33_view': '보기', 'v33_sort': '정렬 기준', 'v33_new': '새로 만들기',
        'v33_large': '큰 아이콘', 'v33_medium': '중간 아이콘', 'v33_small': '작은 아이콘',
        'v33_name': '이름', 'v33_type': '형식', 'v33_size': '크기',
        'v33_folder': '폴더', 'v33_text': '텍스트 문서', 'v33_refresh': '새로 고침',
        'v33_display_settings': '디스플레이 설정', 'v33_taskbar': '작업 표시줄',
        'v33_taskbar_settings': '작업 표시줄 설정', 'v33_lock': '작업 표시줄 잠금', 'v33_unlock': '작업 표시줄 잠금 해제',
        'v33_show_desktop': '바탕 화면 보기', 'v33_refreshed': '바탕 화면을 새로 고쳤습니다',
        'act_desktop_menu': '바탕 화면 메뉴 열기', 'act_taskbar_menu': '작업 표시줄 메뉴 열기'
    }
}


def apply():
    for code, data in V33.items():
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
