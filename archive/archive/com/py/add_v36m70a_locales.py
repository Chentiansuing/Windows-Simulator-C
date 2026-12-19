# -*- coding: utf-8 -*-
"""36.0 Build 70a 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36m70a':'36.0 70a','wn70a_title':'36.0 Build 70a 有什么新功能','wn_desc70a':'彻底更新：系统级视觉刷新、快捷键总览、设置导入导出与重置、全量诊断。',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'系统刷新','wn70a_refresh_d':'统一圆角、控件、动效、焦点环与紧凑布局，可一键应用。',
  'wn70a_keys':'体验与设置','wn70a_keys_d':'快捷键总览、Ctrl+K 搜索、Esc 关闭面板；设置可导出、导入与重置。',
  'wn70a_diag':'全量诊断','wn70a_diag_d':'诊断中心新增三项检查；Fluent 设置新增“系统更新”页。',
  'welcome_body_v36m70a':'安装已完成。36.0 Build 70a 彻底更新。',
  'app_sysrefresh':'系统刷新','app_shortcutmap':'快捷键总览','app_settingsport':'设置迁移','set_systemupdate':'系统更新',
  'v70a_refresh_sub':'统一系统视觉与交互层。','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'一次应用视觉、动效、焦点与密度的完整刷新。','v70a_apply_all':'一键刷新','v70a_last':'上次刷新','v70a_never':'从未','v70a_applied':'系统刷新已应用',
  'v70a_r_visual':'视觉刷新','v70a_r_visual_d':'统一圆角、边框与控件表面。','v70a_r_motion':'动效刷新','v70a_r_motion_d':'更平滑的悬停、淡入和过渡。',
  'v70a_r_focus':'焦点环','v70a_r_focus_d':'键盘导航时显示清晰焦点。','v70a_r_compact':'紧凑布局','v70a_r_compact_d':'减少窗口内边距，显示更多内容。',
  'v70a_shortcuts_sub':'常用键盘快捷键一览。','v70a_k_fullscreen':'切换全屏','v70a_k_search':'聚焦开始菜单搜索','v70a_k_escape':'关闭面板','v70a_k_start':'打开开始菜单','v70a_k_save':'保存当前内容',
  'v70a_port_sub':'导出、导入或重置本地设置。','v70a_export':'导出设置','v70a_import':'导入设置','v70a_reset':'重置设置','v70a_no_keys':'没有可迁移的设置。',
  'v70a_export_done':'设置已导出','v70a_import_done':'设置已导入','v70a_import_fail':'设置文件无效','v70a_reset_confirm':'确定要重置所有本地设置吗？','v70a_reset_done':'设置已重置','v70a_build':'构建',
  'v70a_link_refresh_d':'打开系统刷新。','v70a_link_keys_d':'打开快捷键总览。','v70a_link_port_d':'打开设置迁移。',
  'v70a_c_refresh':'系统刷新','v70a_c_keys':'快捷键总览','v70a_c_port':'设置迁移'
 },
 'zh-TW': {
  'version_v36m70a':'36.0 70a','wn70a_title':'36.0 Build 70a 有什麼新功能','wn_desc70a':'徹底更新：系統級視覺重新整理、快捷鍵總覽、設定匯出匯入與重設、全量診斷。',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'系統重新整理','wn70a_refresh_d':'統一圓角、控制項、動效、焦點環與緊湊版面，可一鍵套用。',
  'wn70a_keys':'體驗與設定','wn70a_keys_d':'快捷鍵總覽、Ctrl+K 搜尋、Esc 關閉面板；設定可匯出、匯入與重設。',
  'wn70a_diag':'全量診斷','wn70a_diag_d':'診斷中心新增三項檢查；Fluent 設定新增「系統更新」頁。',
  'welcome_body_v36m70a':'安裝已完成。36.0 Build 70a 徹底更新。',
  'app_sysrefresh':'系統重新整理','app_shortcutmap':'快捷鍵總覽','app_settingsport':'設定遷移','set_systemupdate':'系統更新',
  'v70a_refresh_sub':'統一系統視覺與互動層。','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'一次套用視覺、動效、焦點與密度的完整重新整理。','v70a_apply_all':'一鍵重新整理','v70a_last':'上次重新整理','v70a_never':'從未','v70a_applied':'系統重新整理已套用',
  'v70a_r_visual':'視覺重新整理','v70a_r_visual_d':'統一圓角、框線與控制項表面。','v70a_r_motion':'動效重新整理','v70a_r_motion_d':'更平滑的懸停、淡入與過渡。',
  'v70a_r_focus':'焦點環','v70a_r_focus_d':'鍵盤導覽時顯示清晰焦點。','v70a_r_compact':'緊湊版面','v70a_r_compact_d':'減少視窗內邊距，顯示更多內容。',
  'v70a_shortcuts_sub':'常用鍵盤快捷鍵一覽。','v70a_k_fullscreen':'切換全螢幕','v70a_k_search':'聚焦開始功能表搜尋','v70a_k_escape':'關閉面板','v70a_k_start':'開啟開始功能表','v70a_k_save':'儲存目前內容',
  'v70a_port_sub':'匯出、匯入或重設本機設定。','v70a_export':'匯出設定','v70a_import':'匯入設定','v70a_reset':'重設設定','v70a_no_keys':'沒有可遷移的設定。',
  'v70a_export_done':'設定已匯出','v70a_import_done':'設定已匯入','v70a_import_fail':'設定檔無效','v70a_reset_confirm':'確定要重設所有本機設定嗎？','v70a_reset_done':'設定已重設','v70a_build':'組建',
  'v70a_link_refresh_d':'開啟系統重新整理。','v70a_link_keys_d':'開啟快捷鍵總覽。','v70a_link_port_d':'開啟設定遷移。',
  'v70a_c_refresh':'系統重新整理','v70a_c_keys':'快捷鍵總覽','v70a_c_port':'設定遷移'
 },
 'en-US': {
  'version_v36m70a':'36.0 70a','wn70a_title':"What's new in 36.0 Build 70a",'wn_desc70a':'Thorough update: system-wide visual refresh, shortcut map, settings export/import/reset and full diagnostics.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'System refresh','wn70a_refresh_d':'Unified corners, controls, motion, focus rings and compact layout — apply in one click.',
  'wn70a_keys':'Experience & settings','wn70a_keys_d':'Shortcut map, Ctrl+K search, Esc to dismiss panels; settings can be exported, imported and reset.',
  'wn70a_diag':'Full diagnostics','wn70a_diag_d':'Three new Diagnostics checks and a System Update page in Fluent Settings.',
  'welcome_body_v36m70a':'Setup is complete. 36.0 Build 70a thorough update.',
  'app_sysrefresh':'System Refresh','app_shortcutmap':'Shortcut Map','app_settingsport':'Settings Portability','set_systemupdate':'System Update',
  'v70a_refresh_sub':'Unify the system visual and interaction layer.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'Apply a complete refresh of visuals, motion, focus and density at once.','v70a_apply_all':'Apply all','v70a_last':'Last refresh','v70a_never':'Never','v70a_applied':'System refresh applied',
  'v70a_r_visual':'Visual refresh','v70a_r_visual_d':'Unified corners, borders and control surfaces.','v70a_r_motion':'Motion refresh','v70a_r_motion_d':'Smoother hover, fade and transitions.',
  'v70a_r_focus':'Focus rings','v70a_r_focus_d':'Clear focus for keyboard navigation.','v70a_r_compact':'Compact layout','v70a_r_compact_d':'Reduce window padding to show more content.',
  'v70a_shortcuts_sub':'Common keyboard shortcuts at a glance.','v70a_k_fullscreen':'Toggle fullscreen','v70a_k_search':'Focus Start search','v70a_k_escape':'Dismiss panels','v70a_k_start':'Open Start','v70a_k_save':'Save current content',
  'v70a_port_sub':'Export, import or reset local settings.','v70a_export':'Export settings','v70a_import':'Import settings','v70a_reset':'Reset settings','v70a_no_keys':'No portable settings found.',
  'v70a_export_done':'Settings exported','v70a_import_done':'Settings imported','v70a_import_fail':'Invalid settings file','v70a_reset_confirm':'Reset all local settings?','v70a_reset_done':'Settings reset','v70a_build':'Build',
  'v70a_link_refresh_d':'Open System Refresh.','v70a_link_keys_d':'Open Shortcut Map.','v70a_link_port_d':'Open Settings Portability.',
  'v70a_c_refresh':'System Refresh','v70a_c_keys':'Shortcut Map','v70a_c_port':'Settings Portability'
 },
 'ja-JP': {
  'version_v36m70a':'36.0 70a','wn70a_title':'36.0 Build 70a の新機能','wn_desc70a':'徹底更新：システム全体の視覚更新、ショートカット一覧、設定の書き出し/読み込み/リセット、全診断。',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'システム更新','wn70a_refresh_d':'角丸、コントロール、動き、フォーカス、コンパクト配置を統一し、ワンクリックで適用。',
  'wn70a_keys':'操作と設定','wn70a_keys_d':'ショートカット一覧、Ctrl+K 検索、Esc でパネルを閉じる。設定の書き出し/読み込み/リセットに対応。',
  'wn70a_diag':'全診断','wn70a_diag_d':'診断に 3 件のチェックを追加。Fluent 設定に「システム更新」ページを追加。',
  'welcome_body_v36m70a':'インストールが完了しました。36.0 Build 70a 徹底更新。',
  'app_sysrefresh':'システム更新','app_shortcutmap':'ショートカット一覧','app_settingsport':'設定の移行','set_systemupdate':'システム更新',
  'v70a_refresh_sub':'視覚と操作レイヤーを統一します。','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'視覚、動き、フォーカス、密度を一度に更新します。','v70a_apply_all':'すべて適用','v70a_last':'最終更新','v70a_never':'未実施','v70a_applied':'システム更新を適用しました',
  'v70a_r_visual':'視覚更新','v70a_r_visual_d':'角丸、枠線、サーフェスを統一。','v70a_r_motion':'モーション更新','v70a_r_motion_d':'ホバー、フェード、遷移を滑らかに。',
  'v70a_r_focus':'フォーカスリング','v70a_r_focus_d':'キーボード操作時のフォーカスを明確に。','v70a_r_compact':'コンパクト配置','v70a_r_compact_d':'余白を減らして多くの情報を表示。',
  'v70a_shortcuts_sub':'よく使うキーボード ショートカット。','v70a_k_fullscreen':'全画面の切り替え','v70a_k_search':'スタート検索にフォーカス','v70a_k_escape':'パネルを閉じる','v70a_k_start':'スタートを開く','v70a_k_save':'現在の内容を保存',
  'v70a_port_sub':'ローカル設定を書き出し、読み込み、リセットします。','v70a_export':'設定を書き出す','v70a_import':'設定を読み込む','v70a_reset':'設定をリセット','v70a_no_keys':'移行できる設定がありません。',
  'v70a_export_done':'設定を書き出しました','v70a_import_done':'設定を読み込みました','v70a_import_fail':'設定ファイルが無効です','v70a_reset_confirm':'すべてのローカル設定をリセットしますか？','v70a_reset_done':'設定をリセットしました','v70a_build':'ビルド',
  'v70a_link_refresh_d':'システム更新を開きます。','v70a_link_keys_d':'ショートカット一覧を開きます。','v70a_link_port_d':'設定の移行を開きます。',
  'v70a_c_refresh':'システム更新','v70a_c_keys':'ショートカット一覧','v70a_c_port':'設定の移行'
 },
 'ko-KR': {
  'version_v36m70a':'36.0 70a','wn70a_title':'36.0 Build 70a의 새로운 기능','wn_desc70a':'철저한 업데이트: 시스템 시각 새로고침, 단축키 맵, 설정 내보내기/가져오기/초기화, 전체 진단.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'시스템 새로고침','wn70a_refresh_d':'모서리, 컨트롤, 모션, 초점 링, 압축 레이아웃을 통일하고 한 번에 적용합니다.',
  'wn70a_keys':'환경 및 설정','wn70a_keys_d':'단축키 맵, Ctrl+K 검색, Esc로 패널 닫기; 설정 내보내기/가져오기/초기화 지원.',
  'wn70a_diag':'전체 진단','wn70a_diag_d':'진단에 3개 검사를 추가하고 Fluent 설정에 시스템 업데이트 페이지를 추가했습니다.',
  'welcome_body_v36m70a':'설치가 완료되었습니다. 36.0 Build 70a 철저한 업데이트.',
  'app_sysrefresh':'시스템 새로고침','app_shortcutmap':'단축키 맵','app_settingsport':'설정 이전','set_systemupdate':'시스템 업데이트',
  'v70a_refresh_sub':'시각 및 상호작용 계층을 통일합니다.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'시각, 모션, 초점, 밀도를 한 번에 새로고침합니다.','v70a_apply_all':'모두 적용','v70a_last':'마지막 새로고침','v70a_never':'실행 안 함','v70a_applied':'시스템 새로고침 적용됨',
  'v70a_r_visual':'시각 새로고침','v70a_r_visual_d':'모서리, 테두리, 컨트롤 표면을 통일합니다.','v70a_r_motion':'모션 새로고침','v70a_r_motion_d':'호버, 페이드, 전환을 부드럽게 합니다.',
  'v70a_r_focus':'초점 링','v70a_r_focus_d':'키보드 탐색 시 초점을 명확하게 표시합니다.','v70a_r_compact':'압축 레이아웃','v70a_r_compact_d':'여백을 줄여 더 많은 내용을 표시합니다.',
  'v70a_shortcuts_sub':'자주 사용하는 키보드 단축키입니다.','v70a_k_fullscreen':'전체 화면 전환','v70a_k_search':'시작 검색에 초점','v70a_k_escape':'패널 닫기','v70a_k_start':'시작 메뉴 열기','v70a_k_save':'현재 내용 저장',
  'v70a_port_sub':'로컬 설정을 내보내기, 가져오기 또는 초기화합니다.','v70a_export':'설정 내보내기','v70a_import':'설정 가져오기','v70a_reset':'설정 초기화','v70a_no_keys':'이전할 설정이 없습니다.',
  'v70a_export_done':'설정을 내보냈습니다','v70a_import_done':'설정을 가져왔습니다','v70a_import_fail':'설정 파일이 유효하지 않습니다','v70a_reset_confirm':'모든 로컬 설정을 초기화할까요?','v70a_reset_done':'설정을 초기화했습니다','v70a_build':'빌드',
  'v70a_link_refresh_d':'시스템 새로고침을 엽니다.','v70a_link_keys_d':'단축키 맵을 엽니다.','v70a_link_port_d':'설정 이전을 엽니다.',
  'v70a_c_refresh':'시스템 새로고침','v70a_c_keys':'단축키 맵','v70a_c_port':'설정 이전'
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
