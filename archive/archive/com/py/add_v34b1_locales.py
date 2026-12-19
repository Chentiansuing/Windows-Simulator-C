# -*- coding: utf-8 -*-
"""34.0 Beta 1 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
    'zh-CN': {
        'version_v34b1': '34.0 β1',
        'wn34b1_title': '34.0 Beta 1 有什么新功能',
        'wn_desc34b1': '34.0 Beta 1，从 33.0 基线重建的大型更新：Aero 3.0、Explorer 标签页、命令历史、诊断中心与更多视觉细节。',
        'wn_v34b1': 'A LARGE UPDATE',
        'wn34b1_aero': 'Aero 3.0', 'wn34b1_aero_d': '五种材质，包括动态 Aurora；三层窗口深度、强调色染色与辉光，全部在 Aero 中心调节。',
        'wn34b1_explorer': '资源管理器标签页', 'wn34b1_explorer_d': '新建、切换、关闭标签页，或用 Ctrl+T 快速新建。',
        'wn34b1_cmds': '命令面板历史', 'wn34b1_cmds_d': '最近使用的命令置顶显示并带紫色标记；新增 Aero 中心、诊断中心与 Aurora 动作。',
        'wn34b1_diag': '诊断中心', 'wn34b1_diag_d': '一键检查外壳、开始菜单、设置、右键菜单、贴靠、Aero、壁纸、标签页、命令与 11 语言。',
        'welcome_body_v34b1': '安装已完成。34.0 Beta 1 大型更新：Aero 3.0、标签页、命令历史与诊断中心。',
        'app_aerocenter': 'Aero 中心', 'app_diag': '诊断中心',
        'v34b_sub': '实时调节 Aero 3.0 材质与深度。', 'v34b_build': '构建',
        'v34b_materials': '材质', 'v34b_glass': '玻璃', 'v34b_acrylic': '亚克力', 'v34b_mica': '云母', 'v34b_aurora': '极光', 'v34b_solid': '纯色',
        'v34b_depth_label': '窗口深度', 'v34b_depth_1': '浅', 'v34b_depth_2': '标准', 'v34b_depth_3': '深',
        'v34b_tune': '调节', 'v34b_tint': '染色强度', 'v34b_glow': '强调色辉光',
        'v34b_new_tab': '新建标签页', 'v34b_recent': '最近使用',
        'v34b_diag_sub': '检查系统功能是否全部可用。', 'v34b_ok': '正常', 'v34b_fail': '异常',
        'v34b_act_aurora': '切换 Aurora 材质',
        'v34b_c_shell': '任务栏与外壳', 'v34b_c_start': '开始菜单', 'v34b_c_settings': '设置',
        'v34b_c_context': '右键菜单', 'v34b_c_snap': '贴靠与最大化', 'v34b_c_aero': 'Aero 材质',
        'v34b_c_wall': 'Bloom 壁纸', 'v34b_c_tabs': '资源管理器标签页', 'v34b_c_cmd': '命令面板', 'v34b_c_locales': '11 种语言'
    },
    'zh-TW': {
        'version_v34b1': '34.0 β1',
        'wn34b1_title': '34.0 Beta 1 有什麼新功能',
        'wn_desc34b1': '34.0 Beta 1，從 33.0 基準重建的大型更新：Aero 3.0、Explorer 標籤頁、命令記錄、診斷中心與更多視覺細節。',
        'wn_v34b1': 'A LARGE UPDATE',
        'wn34b1_aero': 'Aero 3.0', 'wn34b1_aero_d': '五種材質，包括動態 Aurora；三層視窗深度、強調色染色與發光，全部在 Aero 中心調整。',
        'wn34b1_explorer': '檔案總管標籤頁', 'wn34b1_explorer_d': '新增、切換、關閉標籤頁，或用 Ctrl+T 快速新增。',
        'wn34b1_cmds': '命令選擇區記錄', 'wn34b1_cmds_d': '最近使用的命令置頂顯示並有紫色標記；新增 Aero 中心、診斷中心與 Aurora 動作。',
        'wn34b1_diag': '診斷中心', 'wn34b1_diag_d': '一鍵檢查外殼、開始、設定、右鍵選單、貼靠、Aero、桌布、標籤頁、命令與 11 語言。',
        'welcome_body_v34b1': '安裝已完成。34.0 Beta 1 大型更新：Aero 3.0、標籤頁、命令記錄與診斷中心。',
        'app_aerocenter': 'Aero 中心', 'app_diag': '診斷中心',
        'v34b_sub': '即時調整 Aero 3.0 材質與深度。', 'v34b_build': '組建',
        'v34b_materials': '材質', 'v34b_glass': '玻璃', 'v34b_acrylic': '亞克力', 'v34b_mica': '雲母', 'v34b_aurora': '極光', 'v34b_solid': '純色',
        'v34b_depth_label': '視窗深度', 'v34b_depth_1': '淺', 'v34b_depth_2': '標準', 'v34b_depth_3': '深',
        'v34b_tune': '調整', 'v34b_tint': '染色強度', 'v34b_glow': '強調色發光',
        'v34b_new_tab': '新增標籤頁', 'v34b_recent': '最近使用',
        'v34b_diag_sub': '檢查系統功能是否全部可用。', 'v34b_ok': '正常', 'v34b_fail': '異常',
        'v34b_act_aurora': '切換 Aurora 材質',
        'v34b_c_shell': '工作列與外殼', 'v34b_c_start': '開始功能表', 'v34b_c_settings': '設定',
        'v34b_c_context': '右鍵選單', 'v34b_c_snap': '貼靠與最大化', 'v34b_c_aero': 'Aero 材質',
        'v34b_c_wall': 'Bloom 桌布', 'v34b_c_tabs': '檔案總管標籤頁', 'v34b_c_cmd': '命令選擇區', 'v34b_c_locales': '11 種語言'
    },
    'en-US': {
        'version_v34b1': '34.0 β1',
        'wn34b1_title': "What's new in 34.0 Beta 1",
        'wn_desc34b1': '34.0 Beta 1, rebuilt from the 33.0 baseline: Aero 3.0, Explorer tabs, command history, Diagnostics Center and more visual detail.',
        'wn_v34b1': 'A LARGE UPDATE',
        'wn34b1_aero': 'Aero 3.0', 'wn34b1_aero_d': 'Five materials including animated Aurora, three window depth levels, accent tint and glow — all in Aero Center.',
        'wn34b1_explorer': 'Explorer tabs', 'wn34b1_explorer_d': 'Create, switch and close tabs, or press Ctrl+T for a new tab.',
        'wn34b1_cmds': 'Command Palette history', 'wn34b1_cmds_d': 'Recently used commands are pinned on top with a purple marker; new Aero Center, Diagnostics and Aurora actions.',
        'wn34b1_diag': 'Diagnostics Center', 'wn34b1_diag_d': 'One-click checks for shell, Start, Settings, context menus, snap, Aero, wallpaper, tabs, commands and 11 languages.',
        'welcome_body_v34b1': 'Setup is complete. 34.0 Beta 1 large update: Aero 3.0, tabs, command history and Diagnostics.',
        'app_aerocenter': 'Aero Center', 'app_diag': 'Diagnostics',
        'v34b_sub': 'Tune Aero 3.0 materials and depth live.', 'v34b_build': 'Build',
        'v34b_materials': 'Materials', 'v34b_glass': 'Glass', 'v34b_acrylic': 'Acrylic', 'v34b_mica': 'Mica', 'v34b_aurora': 'Aurora', 'v34b_solid': 'Solid',
        'v34b_depth_label': 'Window depth', 'v34b_depth_1': 'Shallow', 'v34b_depth_2': 'Standard', 'v34b_depth_3': 'Deep',
        'v34b_tune': 'Tune', 'v34b_tint': 'Accent tint', 'v34b_glow': 'Accent glow',
        'v34b_new_tab': 'New tab', 'v34b_recent': 'Recent',
        'v34b_diag_sub': 'Check that every system feature is usable.', 'v34b_ok': 'OK', 'v34b_fail': 'FAIL',
        'v34b_act_aurora': 'Switch to Aurora material',
        'v34b_c_shell': 'Taskbar and shell', 'v34b_c_start': 'Start menu', 'v34b_c_settings': 'Settings',
        'v34b_c_context': 'Context menus', 'v34b_c_snap': 'Snap and maximize', 'v34b_c_aero': 'Aero materials',
        'v34b_c_wall': 'Bloom wallpaper', 'v34b_c_tabs': 'Explorer tabs', 'v34b_c_cmd': 'Command Palette', 'v34b_c_locales': '11 languages'
    },
    'ja-JP': {
        'version_v34b1': '34.0 β1',
        'wn34b1_title': '34.0 Beta 1 の新機能',
        'wn_desc34b1': '34.0 Beta 1、33.0 ベースから再構築：Aero 3.0、エクスプローラー タブ、コマンド履歴、診断センターなど。',
        'wn_v34b1': 'A LARGE UPDATE',
        'wn34b1_aero': 'Aero 3.0', 'wn34b1_aero_d': '動的 Aurora を含む 5 種類のマテリアル、3 段階の深度、アクセント染色と発光を Aero センターで調整。',
        'wn34b1_explorer': 'エクスプローラー タブ', 'wn34b1_explorer_d': 'タブの作成、切り替え、閉じる操作。Ctrl+T も使用できます。',
        'wn34b1_cmds': 'コマンド パレット履歴', 'wn34b1_cmds_d': '最近のコマンドが紫のマーカー付きで先頭に表示。Aero センターなどの操作を追加。',
        'wn34b1_diag': '診断センター', 'wn34b1_diag_d': 'シェル、スタート、設定、右クリック、スナップ、Aero、壁紙、タブ、コマンド、11 言語を一括チェック。',
        'welcome_body_v34b1': 'インストールが完了しました。34.0 Beta 1：Aero 3.0、タブ、コマンド履歴、診断センター。',
        'app_aerocenter': 'Aero センター', 'app_diag': '診断センター',
        'v34b_sub': 'Aero 3.0 のマテリアルと深度をライブ調整。', 'v34b_build': 'ビルド',
        'v34b_materials': 'マテリアル', 'v34b_glass': 'ガラス', 'v34b_acrylic': 'アクリル', 'v34b_mica': 'マイカ', 'v34b_aurora': 'オーロラ', 'v34b_solid': 'ソリッド',
        'v34b_depth_label': 'ウィンドウ深度', 'v34b_depth_1': '浅い', 'v34b_depth_2': '標準', 'v34b_depth_3': '深い',
        'v34b_tune': '調整', 'v34b_tint': '染色の強さ', 'v34b_glow': 'アクセント発光',
        'v34b_new_tab': '新しいタブ', 'v34b_recent': '最近使用',
        'v34b_diag_sub': 'すべての機能が利用可能か確認します。', 'v34b_ok': '正常', 'v34b_fail': '異常',
        'v34b_act_aurora': 'Aurora に切り替える',
        'v34b_c_shell': 'タスクバーとシェル', 'v34b_c_start': 'スタート メニュー', 'v34b_c_settings': '設定',
        'v34b_c_context': '右クリック メニュー', 'v34b_c_snap': 'スナップと最大化', 'v34b_c_aero': 'Aero マテリアル',
        'v34b_c_wall': 'Bloom 壁紙', 'v34b_c_tabs': 'エクスプローラー タブ', 'v34b_c_cmd': 'コマンド パレット', 'v34b_c_locales': '11 言語'
    },
    'ko-KR': {
        'version_v34b1': '34.0 β1',
        'wn34b1_title': '34.0 Beta 1의 새로운 기능',
        'wn_desc34b1': '34.0 Beta 1, 33.0 기준에서 재구축: Aero 3.0, 탐색기 탭, 명령 기록, 진단 센터 등.',
        'wn_v34b1': 'A LARGE UPDATE',
        'wn34b1_aero': 'Aero 3.0', 'wn34b1_aero_d': '동적 Aurora를 포함한 5가지 재질, 3단계 창 깊이, 강조색 염색과 발광을 Aero 센터에서 조절합니다.',
        'wn34b1_explorer': '탐색기 탭', 'wn34b1_explorer_d': '탭을 만들고 전환하고 닫을 수 있습니다. Ctrl+T도 지원합니다.',
        'wn34b1_cmds': '명령 팔레트 기록', 'wn34b1_cmds_d': '최근 명령이 보라색 표시와 함께 맨 위에 표시됩니다. Aero 센터 등의 작업을 추가했습니다.',
        'wn34b1_diag': '진단 센터', 'wn34b1_diag_d': '셸, 시작, 설정, 상황 메뉴, 스냅, Aero, 배경화면, 탭, 명령, 11개 언어를 한 번에 확인합니다.',
        'welcome_body_v34b1': '설치가 완료되었습니다. 34.0 Beta 1: Aero 3.0, 탭, 명령 기록, 진단 센터.',
        'app_aerocenter': 'Aero 센터', 'app_diag': '진단 센터',
        'v34b_sub': 'Aero 3.0 재질과 깊이를 실시간 조절합니다.', 'v34b_build': '빌드',
        'v34b_materials': '재질', 'v34b_glass': '유리', 'v34b_acrylic': '아크릴', 'v34b_mica': '운모', 'v34b_aurora': '오로라', 'v34b_solid': '단색',
        'v34b_depth_label': '창 깊이', 'v34b_depth_1': '얕게', 'v34b_depth_2': '표준', 'v34b_depth_3': '깊게',
        'v34b_tune': '조절', 'v34b_tint': '염색 강도', 'v34b_glow': '강조색 발광',
        'v34b_new_tab': '새 탭', 'v34b_recent': '최근 사용',
        'v34b_diag_sub': '모든 기능이 사용 가능한지 확인합니다.', 'v34b_ok': '정상', 'v34b_fail': '실패',
        'v34b_act_aurora': 'Aurora로 전환',
        'v34b_c_shell': '작업 표시줄과 셸', 'v34b_c_start': '시작 메뉴', 'v34b_c_settings': '설정',
        'v34b_c_context': '상황에 맞는 메뉴', 'v34b_c_snap': '스냅과 최대화', 'v34b_c_aero': 'Aero 재질',
        'v34b_c_wall': 'Bloom 배경화면', 'v34b_c_tabs': '탐색기 탭', 'v34b_c_cmd': '명령 팔레트', 'v34b_c_locales': '11개 언어'
    }
}


def apply():
    for code, data in KEYS.items():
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
