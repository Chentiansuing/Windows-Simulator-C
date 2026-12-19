# -*- coding: utf-8 -*-
"""34.0 Beta 2 Fluent UI 3.0 设置语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v34b2':'34.0 β2','wn34b2_title':'34.0 Beta 2 有什么新功能','wn_desc34b2':'34.0 Beta 2：设置页彻底推倒重来，使用 Fluent UI 3.0 重写，易用度大幅提升。',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'完全重写的设置','wn34b2_rebuild_d':'旧导航、旧卡片、旧事件全部不再使用。新的命令栏、搜索、导航窗格与 Fluent 卡片式设置全部重建。',
  'wn34b2_usability':'更好用','wn34b2_usability_d':'设置搜索、分段控件、开关、滑块与色板统一交互；所有修改原位即时生效，不再跳转页面。',
  'welcome_body_v34b2':'安装已完成。34.0 Beta 2：设置已用 Fluent UI 3.0 完全重写。',
  'v34b2_search_ph':'搜索设置','v34b2_general':'常规','v34b2_appearance':'外观','v34b2_colors':'颜色','v34b2_privacy_group':'隐私与安全','v34b2_updates_group':'更新','v34b2_about_group':'关于',
  'v34b2_applied':'已应用','v34b2_no_results':'没有找到匹配的设置','v34b2_open':'打开',
  'v34b2_theme_mode':'主题模式','v34b2_theme_desc':'选择浅色或深色外观。','v34b2_shell':'外壳样式','v34b2_shell_desc':'切换 Windows 11 或浮动外壳。',
  'v34b2_density':'界面密度','v34b2_density_desc':'调整界面元素的紧凑程度。','v34b2_transparency':'透明效果','v34b2_transparency_d':'开启窗口与任务栏的半透明材质。',
  'v34b2_effects_row':'动效','v34b2_effects_d':'关闭后可减少动画与渐变流动。','v34b2_material':'Aero 材质','v34b2_material_d':'选择窗口与外壳的材质。',
  'v34b2_depth':'窗口深度','v34b2_depth_d':'调整窗口阴影与悬浮层次。','v34b2_tint':'强调色染色','v34b2_tint_d':'调整 Aero 材质中的强调色强度。',
  'v34b2_accent':'强调色','v34b2_accent_d':'选择系统强调色。','v34b2_wallpaper':'壁纸','v34b2_wallpaper_d':'选择 Bloom 壁纸。',
  'v34b2_aero_link':'Aero 中心','v34b2_aero_link_d':'打开完整的 Aero 3.0 调节面板。','v34b2_snap':'贴靠辅助','v34b2_snap_d':'悬停最大化按钮时显示贴靠布局。',
  'v34b2_tabs_row':'资源管理器标签页','v34b2_tabs_d':'打开文件资源管理器体验标签页。','v34b2_history_row':'命令历史','v34b2_history_d':'打开命令面板查看最近使用的命令。',
  'v34b2_diag_row':'诊断数据','v34b2_diag_d':'允许诊断中心检查系统功能。','v34b2_time':'当前时间','v34b2_time_d':'系统时钟显示的本地时间。',
  'v34b2_update_row':'检查更新','v34b2_update_d':'查看当前构建版本信息。','v34b2_build':'构建版本','v34b2_device':'设备名称',
  'v34b2_bt':'蓝牙','v34b2_bt_d':'开启或关闭本机蓝牙无线电。','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'开启或关闭无线网络连接。',
  'v34b2_start_apps':'显示最近添加的应用','v34b2_start_apps_d':'在开始菜单中显示最近添加的应用。','v34b2_sync':'账户同步','v34b2_sync_d':'同步主题与偏好设置到当前账户。'
 },
 'zh-TW': {
  'version_v34b2':'34.0 β2','wn34b2_title':'34.0 Beta 2 有什麼新功能','wn_desc34b2':'34.0 Beta 2：設定頁徹底推倒重來，使用 Fluent UI 3.0 重寫，易用度大幅提升。',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'完全重寫的設定','wn34b2_rebuild_d':'舊導覽、舊卡片、舊事件全部不再使用。新的命令列、搜尋、導覽窗格與 Fluent 卡片式設定全部重建。',
  'wn34b2_usability':'更好用','wn34b2_usability_d':'設定搜尋、區段控制、開關、滑桿與色板統一互動；所有修改原位即時生效，不再跳轉頁面。',
  'welcome_body_v34b2':'安裝已完成。34.0 Beta 2：設定已用 Fluent UI 3.0 完全重寫。',
  'v34b2_search_ph':'搜尋設定','v34b2_general':'一般','v34b2_appearance':'外觀','v34b2_colors':'色彩','v34b2_privacy_group':'隱私權與安全性','v34b2_updates_group':'更新','v34b2_about_group':'關於',
  'v34b2_applied':'已套用','v34b2_no_results':'找不到符合的設定','v34b2_open':'開啟',
  'v34b2_theme_mode':'主題模式','v34b2_theme_desc':'選擇淺色或深色外觀。','v34b2_shell':'外殼樣式','v34b2_shell_desc':'切換 Windows 11 或浮動外殼。',
  'v34b2_density':'介面密度','v34b2_density_desc':'調整介面元素的緊湊程度。','v34b2_transparency':'透明效果','v34b2_transparency_d':'開啟視窗與工作列的半透明材質。',
  'v34b2_effects_row':'動畫效果','v34b2_effects_d':'關閉後可減少動畫與漸層流動。','v34b2_material':'Aero 材質','v34b2_material_d':'選擇視窗與外殼的材質。',
  'v34b2_depth':'視窗深度','v34b2_depth_d':'調整視窗陰影與浮動層次。','v34b2_tint':'強調色染色','v34b2_tint_d':'調整 Aero 材質中的強調色強度。',
  'v34b2_accent':'強調色','v34b2_accent_d':'選擇系統強調色。','v34b2_wallpaper':'桌布','v34b2_wallpaper_d':'選擇 Bloom 桌布。',
  'v34b2_aero_link':'Aero 中心','v34b2_aero_link_d':'開啟完整的 Aero 3.0 調整面板。','v34b2_snap':'貼靠輔助','v34b2_snap_d':'將游標移到最大化按鈕時顯示貼靠配置。',
  'v34b2_tabs_row':'檔案總管標籤頁','v34b2_tabs_d':'開啟檔案總管體驗標籤頁。','v34b2_history_row':'命令記錄','v34b2_history_d':'開啟命令選擇區查看最近使用的命令。',
  'v34b2_diag_row':'診斷資料','v34b2_diag_d':'允許診斷中心檢查系統功能。','v34b2_time':'目前時間','v34b2_time_d':'系統時鐘顯示的當地時間。',
  'v34b2_update_row':'檢查更新','v34b2_update_d':'查看目前組建版本資訊。','v34b2_build':'組建版本','v34b2_device':'裝置名稱',
  'v34b2_bt':'藍牙','v34b2_bt_d':'開啟或關閉本機藍牙無線電。','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'開啟或關閉無線網路連線。',
  'v34b2_start_apps':'顯示最近新增的應用程式','v34b2_start_apps_d':'在開始功能表顯示最近新增的應用程式。','v34b2_sync':'帳戶同步','v34b2_sync_d':'同步主題與喜好設定到目前帳戶。'
 },
 'en-US': {
  'version_v34b2':'34.0 β2','wn34b2_title':"What's new in 34.0 Beta 2",'wn_desc34b2':'34.0 Beta 2: Settings has been rebuilt from scratch with Fluent UI 3.0 for much better usability.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'A completely rebuilt Settings','wn34b2_rebuild_d':'The old navigation, cards and event handling are gone. A new command bar, search, navigation pane and Fluent cards were built from zero.',
  'wn34b2_usability':'Easier to use','wn34b2_usability_d':'Search, segmented controls, switches, sliders and swatches share one interaction model; every change applies in place without page jumps.',
  'welcome_body_v34b2':'Setup is complete. 34.0 Beta 2: Settings fully rewritten with Fluent UI 3.0.',
  'v34b2_search_ph':'Search settings','v34b2_general':'General','v34b2_appearance':'Appearance','v34b2_colors':'Colors','v34b2_privacy_group':'Privacy & security','v34b2_updates_group':'Updates','v34b2_about_group':'About',
  'v34b2_applied':'Applied','v34b2_no_results':'No matching settings found','v34b2_open':'Open',
  'v34b2_theme_mode':'Theme mode','v34b2_theme_desc':'Choose a light or dark appearance.','v34b2_shell':'Shell style','v34b2_shell_desc':'Switch between Windows 11 and floating shell.',
  'v34b2_density':'UI density','v34b2_density_desc':'Adjust how compact interface elements are.','v34b2_transparency':'Transparency effects','v34b2_transparency_d':'Enable translucent materials for windows and taskbar.',
  'v34b2_effects_row':'Animation effects','v34b2_effects_d':'Turn off to reduce motion and gradient flow.','v34b2_material':'Aero material','v34b2_material_d':'Choose the material used by windows and shell.',
  'v34b2_depth':'Window depth','v34b2_depth_d':'Adjust window shadow and elevation.','v34b2_tint':'Accent tint','v34b2_tint_d':'Adjust accent strength in Aero materials.',
  'v34b2_accent':'Accent color','v34b2_accent_d':'Choose the system accent color.','v34b2_wallpaper':'Wallpaper','v34b2_wallpaper_d':'Choose a Bloom wallpaper.',
  'v34b2_aero_link':'Aero Center','v34b2_aero_link_d':'Open the full Aero 3.0 tuning panel.','v34b2_snap':'Snap assist','v34b2_snap_d':'Show snap layouts when hovering the maximize button.',
  'v34b2_tabs_row':'Explorer tabs','v34b2_tabs_d':'Open File Explorer to try tabs.','v34b2_history_row':'Command history','v34b2_history_d':'Open the Command Palette to see recent commands.',
  'v34b2_diag_row':'Diagnostics data','v34b2_diag_d':'Allow Diagnostics Center to check system features.','v34b2_time':'Current time','v34b2_time_d':'Local time shown by the system clock.',
  'v34b2_update_row':'Check for updates','v34b2_update_d':'View the current build information.','v34b2_build':'Build','v34b2_device':'Device name',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Turn the device Bluetooth radio on or off.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'Turn wireless network connection on or off.',
  'v34b2_start_apps':'Show most used apps','v34b2_start_apps_d':'Show recently added apps in Start.','v34b2_sync':'Account sync','v34b2_sync_d':'Sync theme and preferences to the current account.'
 },
 'ja-JP': {
  'version_v34b2':'34.0 β2','wn34b2_title':'34.0 Beta 2 の新機能','wn_desc34b2':'34.0 Beta 2：設定を完全に作り直し、Fluent UI 3.0 で使いやすさを大幅に改善しました。',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'完全に再構築された設定','wn34b2_rebuild_d':'古いナビゲーション、カード、イベントは一切使用しません。新しいコマンドバー、検索、ナビゲーション ウィンドウ、Fluent カードをゼロから構築しました。',
  'wn34b2_usability':'さらに使いやすく','wn34b2_usability_d':'検索、セグメント、スイッチ、スライダー、色見本を統一操作にしました。変更はその場ですぐ反映され、ページ移動しません。',
  'welcome_body_v34b2':'インストールが完了しました。34.0 Beta 2：設定は Fluent UI 3.0 で完全に書き直されました。',
  'v34b2_search_ph':'設定を検索','v34b2_general':'全般','v34b2_appearance':'外観','v34b2_colors':'色','v34b2_privacy_group':'プライバシーとセキュリティ','v34b2_updates_group':'更新','v34b2_about_group':'バージョン情報',
  'v34b2_applied':'適用済み','v34b2_no_results':'一致する設定がありません','v34b2_open':'開く',
  'v34b2_theme_mode':'テーマ モード','v34b2_theme_desc':'明るいまたは暗い外観を選択します。','v34b2_shell':'シェル スタイル','v34b2_shell_desc':'Windows 11 とフローティング シェルを切り替えます。',
  'v34b2_density':'UI の密度','v34b2_density_desc':'要素の compactness を調整します。','v34b2_transparency':'透過効果','v34b2_transparency_d':'ウィンドウとタスクバーに半透明マテリアルを有効にします。',
  'v34b2_effects_row':'アニメーション効果','v34b2_effects_d':'オフにすると動きやグラデーションを抑えます。','v34b2_material':'Aero マテリアル','v34b2_material_d':'ウィンドウとシェルのマテリアルを選択します。',
  'v34b2_depth':'ウィンドウ深度','v34b2_depth_d':'影と浮き上がりを調整します。','v34b2_tint':'アクセント染色','v34b2_tint_d':'Aero マテリアルのアクセント強度を調整します。',
  'v34b2_accent':'アクセント カラー','v34b2_accent_d':'システムのアクセント色を選択します。','v34b2_wallpaper':'壁紙','v34b2_wallpaper_d':'Bloom 壁紙を選択します。',
  'v34b2_aero_link':'Aero センター','v34b2_aero_link_d':'Aero 3.0 の調整パネルを開きます。','v34b2_snap':'スナップ補助','v34b2_snap_d':'最大化ボタンにカーソルを合わせるとスナップ配置を表示します。',
  'v34b2_tabs_row':'エクスプローラー タブ','v34b2_tabs_d':'ファイル エクスプローラーでタブを試します。','v34b2_history_row':'コマンド履歴','v34b2_history_d':'コマンド パレットで最近のコマンドを表示します。',
  'v34b2_diag_row':'診断データ','v34b2_diag_d':'診断センターによるシステム機能の確認を許可します。','v34b2_time':'現在時刻','v34b2_time_d':'システム時計に表示される現地時刻です。',
  'v34b2_update_row':'更新を確認','v34b2_update_d':'現在のビルド情報を表示します。','v34b2_build':'ビルド','v34b2_device':'デバイス名',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Bluetooth 無線をオンまたはオフにします。','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'ワイヤレス接続をオンまたはオフにします。',
  'v34b2_start_apps':'最近追加したアプリを表示','v34b2_start_apps_d':'スタート メニューに最近追加したアプリを表示します。','v34b2_sync':'アカウント同期','v34b2_sync_d':'テーマと設定を現在のアカウントに同期します。'
 },
 'ko-KR': {
  'version_v34b2':'34.0 β2','wn34b2_title':'34.0 Beta 2의 새로운 기능','wn_desc34b2':'34.0 Beta 2: 설정을 완전히 다시 만들고 Fluent UI 3.0으로 사용성을 크게 개선했습니다.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'완전히 재구성된 설정','wn34b2_rebuild_d':'이전 탐색, 카드, 이벤트 처리를 전혀 사용하지 않습니다. 새 명령 모음, 검색, 탐색 창, Fluent 카드를 처음부터 구축했습니다.',
  'wn34b2_usability':'더 쉽게 사용','wn34b2_usability_d':'검색, 세그먼트, 스위치, 슬라이더, 색상 견본을 하나의 조작 방식으로 통일했습니다. 모든 변경이 제자리에서 즉시 적용됩니다.',
  'welcome_body_v34b2':'설치가 완료되었습니다. 34.0 Beta 2: 설정이 Fluent UI 3.0으로 완전히 재작성되었습니다.',
  'v34b2_search_ph':'설정 검색','v34b2_general':'일반','v34b2_appearance':'개인 설정','v34b2_colors':'색','v34b2_privacy_group':'개인 정보 및 보안','v34b2_updates_group':'업데이트','v34b2_about_group':'정보',
  'v34b2_applied':'적용됨','v34b2_no_results':'일치하는 설정이 없습니다','v34b2_open':'열기',
  'v34b2_theme_mode':'테마 모드','v34b2_theme_desc':'밝은 테마 또는 어두운 테마를 선택합니다.','v34b2_shell':'셸 스타일','v34b2_shell_desc':'Windows 11과 플로팅 셸을 전환합니다.',
  'v34b2_density':'UI 밀도','v34b2_density_desc':'인터페이스 요소의 간격을 조절합니다.','v34b2_transparency':'투명 효과','v34b2_transparency_d':'창과 작업 표시줄에 반투명 재질을 사용합니다.',
  'v34b2_effects_row':'애니메이션 효과','v34b2_effects_d':'끄면 움직임과 그라데이션을 줄입니다.','v34b2_material':'Aero 재질','v34b2_material_d':'창과 셸에 사용할 재질을 선택합니다.',
  'v34b2_depth':'창 깊이','v34b2_depth_d':'그림자와 높이를 조절합니다.','v34b2_tint':'강조색 염색','v34b2_tint_d':'Aero 재질의 강조색 강도를 조절합니다.',
  'v34b2_accent':'강조색','v34b2_accent_d':'시스템 강조색을 선택합니다.','v34b2_wallpaper':'배경화면','v34b2_wallpaper_d':'Bloom 배경화면을 선택합니다.',
  'v34b2_aero_link':'Aero 센터','v34b2_aero_link_d':'전체 Aero 3.0 조절 패널을 엽니다.','v34b2_snap':'스냅 도움말','v34b2_snap_d':'최대화 버튼에 마우스를 올리면 스냅 레이아웃을 표시합니다.',
  'v34b2_tabs_row':'탐색기 탭','v34b2_tabs_d':'파일 탐색기를 열어 탭을 사용합니다.','v34b2_history_row':'명령 기록','v34b2_history_d':'명령 팔레트에서 최근 명령을 봅니다.',
  'v34b2_diag_row':'진단 데이터','v34b2_diag_d':'진단 센터가 시스템 기능을 검사하도록 허용합니다.','v34b2_time':'현재 시간','v34b2_time_d':'시스템 시계에 표시되는 현지 시간입니다.',
  'v34b2_update_row':'업데이트 확인','v34b2_update_d':'현재 빌드 정보를 봅니다.','v34b2_build':'빌드','v34b2_device':'장치 이름',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'장치 Bluetooth 무선을 켜거나 끕니다.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'무선 연결을 켜거나 끕니다.',
  'v34b2_start_apps':'최근 추가한 앱 표시','v34b2_start_apps_d':'시작 메뉴에 최근 추가한 앱을 표시합니다.','v34b2_sync':'계정 동기화','v34b2_sync_d':'테마와 기본 설정을 현재 계정에 동기화합니다.'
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
