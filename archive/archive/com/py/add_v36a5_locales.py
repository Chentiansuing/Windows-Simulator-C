# -*- coding: utf-8 -*-
"""36.0 Alpha 5 — WinUI rewrite + Icon Pack 2.0 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36a5':'36.0 α5','wn36a5_title':'36.0 Alpha 5 有什么新功能','wn_desc36a5':'WinUI 视觉系统重写与图标包 2.0：更统一的圆角、材质、控件和全套矢量图标。',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 视觉系统','wn36a5_ui_d':'窗口、任务栏、开始菜单、通知中心采用统一圆角、亚克力材质与新的交互反馈。',
  'wn36a5_icons':'图标包 2.0','wn36a5_icons_d':'统一网格的矢量图标覆盖 50+ 应用，可在图标画廊搜索、调整大小并复制 SVG。',
  'wn36a5_gallery':'WinUI 画廊','wn36a5_gallery_d':'控件、材质与字体示例集中展示；Fluent 设置新增外观页与诊断检查。',
  'welcome_body_v36a5':'安装已完成。36.0 Alpha 5：WinUI 重写与图标包 2.0。',
  'app_winui':'WinUI 画廊','app_icongallery':'图标包 2.0','set_winui':'外观与图标',
  'v36a5_winui_sub':'WinUI 2.0 控件、材质与字体示例。','v36a5_tab_controls':'控件','v36a5_tab_materials':'材质','v36a5_tab_typography':'字体',
  'v36a5_buttons':'按钮','v36a5_primary':'主要','v36a5_secondary':'次要','v36a5_subtle':'轻量','v36a5_inputs':'输入控件','v36a5_input_ph':'输入文本','v36a5_switch':'开关','v36a5_progress':'进度条',
  'v36a5_infobar':'信息栏','v36a5_infobar_d':'WinUI 信息栏使用低对比背景与强调色边框，用于呈现非阻断提示。',
  'v36a5_mica_d':'从桌面壁纸取色的不透明材质。','v36a5_acrylic_d':'半透明背景与模糊材质。','v36a5_card_d':'带边框和阴影的容器表面。','v36a5_demo':'演示',
  'v36a5_gallery_sub':'搜索、预览并复制统一风格的矢量图标。','v36a5_icon_search':'搜索图标名称','v36a5_size':'尺寸','v36a5_copied':'已复制 SVG',
  'v36a5_set_winui':'WinUI 重写','v36a5_set_winui_d':'使用新的圆角、亚克力材质与控件样式。','v36a5_set_icons':'图标包 2.0','v36a5_set_icons_d':'统一使用新版矢量图标。',
  'v36a5_link_showcase_d':'打开 WinUI 控件画廊。','v36a5_link_gallery_d':'打开图标包 2.0 画廊。','v36a5_c_winui':'WinUI 画廊','v36a5_c_icons':'图标包 2.0'
 },
 'zh-TW': {
  'version_v36a5':'36.0 α5','wn36a5_title':'36.0 Alpha 5 有什麼新功能','wn_desc36a5':'WinUI 視覺系統重寫與圖示包 2.0：更統一的圓角、材質、控制項和完整向量圖示。',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 視覺系統','wn36a5_ui_d':'視窗、工作列、開始功能表、通知中心採用統一圓角、壓克力材質與新的互動回饋。',
  'wn36a5_icons':'圖示包 2.0','wn36a5_icons_d':'統一網格的向量圖示涵蓋 50+ 應用程式，可在圖示畫廊搜尋、調整大小並複製 SVG。',
  'wn36a5_gallery':'WinUI 畫廊','wn36a5_gallery_d':'控制項、材質與字型範例集中展示；Fluent 設定新增外觀頁與診斷檢查。',
  'welcome_body_v36a5':'安裝已完成。36.0 Alpha 5：WinUI 重寫與圖示包 2.0。',
  'app_winui':'WinUI 畫廊','app_icongallery':'圖示包 2.0','set_winui':'外觀與圖示',
  'v36a5_winui_sub':'WinUI 2.0 控制項、材質與字型範例。','v36a5_tab_controls':'控制項','v36a5_tab_materials':'材質','v36a5_tab_typography':'字型',
  'v36a5_buttons':'按鈕','v36a5_primary':'主要','v36a5_secondary':'次要','v36a5_subtle':'輕量','v36a5_inputs':'輸入控制項','v36a5_input_ph':'輸入文字','v36a5_switch':'開關','v36a5_progress':'進度列',
  'v36a5_infobar':'資訊列','v36a5_infobar_d':'WinUI 資訊列使用低對比背景與強調色框線，呈現非阻斷提示。',
  'v36a5_mica_d':'從桌面桌布取色的不透明材質。','v36a5_acrylic_d':'半透明背景與模糊材質。','v36a5_card_d':'具備框線與陰影的容器表面。','v36a5_demo':'示範',
  'v36a5_gallery_sub':'搜尋、預覽並複製統一風格的向量圖示。','v36a5_icon_search':'搜尋圖示名稱','v36a5_size':'尺寸','v36a5_copied':'已複製 SVG',
  'v36a5_set_winui':'WinUI 重寫','v36a5_set_winui_d':'使用新的圓角、壓克力材質與控制項樣式。','v36a5_set_icons':'圖示包 2.0','v36a5_set_icons_d':'統一使用新版向量圖示。',
  'v36a5_link_showcase_d':'開啟 WinUI 控制項畫廊。','v36a5_link_gallery_d':'開啟圖示包 2.0 畫廊。','v36a5_c_winui':'WinUI 畫廊','v36a5_c_icons':'圖示包 2.0'
 },
 'en-US': {
  'version_v36a5':'36.0 α5','wn36a5_title':"What's new in 36.0 Alpha 5",'wn_desc36a5':'WinUI visual rewrite and Icon Pack 2.0: consistent corners, materials, controls and a full vector icon set.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 visual system','wn36a5_ui_d':'Windows, taskbar, Start and Notification Center use unified rounding, acrylic materials and new interaction feedback.',
  'wn36a5_icons':'Icon Pack 2.0','wn36a5_icons_d':'A unified grid of vector icons covers 50+ apps; search, resize and copy SVG from the gallery.',
  'wn36a5_gallery':'WinUI Gallery','wn36a5_gallery_d':'Controls, materials and typography in one place; Fluent Settings gains an appearance page and diagnostics checks.',
  'welcome_body_v36a5':'Setup is complete. 36.0 Alpha 5: WinUI rewrite and Icon Pack 2.0.',
  'app_winui':'WinUI Gallery','app_icongallery':'Icon Pack 2.0','set_winui':'Appearance & icons',
  'v36a5_winui_sub':'WinUI 2.0 controls, materials and typography samples.','v36a5_tab_controls':'Controls','v36a5_tab_materials':'Materials','v36a5_tab_typography':'Typography',
  'v36a5_buttons':'Buttons','v36a5_primary':'Primary','v36a5_secondary':'Secondary','v36a5_subtle':'Subtle','v36a5_inputs':'Inputs','v36a5_input_ph':'Type something','v36a5_switch':'Toggle','v36a5_progress':'Progress',
  'v36a5_infobar':'Info bar','v36a5_infobar_d':'A WinUI info bar uses a low-contrast background and accent border for non-blocking messages.',
  'v36a5_mica_d':'Opaque material tinted from the desktop wallpaper.','v36a5_acrylic_d':'Translucent background with blur material.','v36a5_card_d':'Container surface with border and shadow.','v36a5_demo':'Demo',
  'v36a5_gallery_sub':'Search, preview and copy consistently styled vector icons.','v36a5_icon_search':'Search icon name','v36a5_size':'Size','v36a5_copied':'SVG copied',
  'v36a5_set_winui':'WinUI rewrite','v36a5_set_winui_d':'Use new corners, acrylic materials and control styles.','v36a5_set_icons':'Icon Pack 2.0','v36a5_set_icons_d':'Use the new unified vector icon set everywhere.',
  'v36a5_link_showcase_d':'Open the WinUI controls gallery.','v36a5_link_gallery_d':'Open the Icon Pack 2.0 gallery.','v36a5_c_winui':'WinUI Gallery','v36a5_c_icons':'Icon Pack 2.0'
 },
 'ja-JP': {
  'version_v36a5':'36.0 α5','wn36a5_title':'36.0 Alpha 5 の新機能','wn_desc36a5':'WinUI ビジュアル書き換えとアイコン パック 2.0：統一された角丸、マテリアル、コントロール、フルベクター アイコン。',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 ビジュアル システム','wn36a5_ui_d':'ウィンドウ、タスクバー、スタート、通知センターに統一された角丸とアクリル材質を適用。',
  'wn36a5_icons':'アイコン パック 2.0','wn36a5_icons_d':'50 以上のアプリをカバーするベクター アイコン。ギャラリーで検索、サイズ変更、SVG コピーが可能。',
  'wn36a5_gallery':'WinUI ギャラリー','wn36a5_gallery_d':'コントロール、マテリアル、書体のサンプルを集約。Fluent 設定に外観ページと診断チェックを追加。',
  'welcome_body_v36a5':'インストールが完了しました。36.0 Alpha 5：WinUI 書き換えとアイコン パック 2.0。',
  'app_winui':'WinUI ギャラリー','app_icongallery':'アイコン パック 2.0','set_winui':'外観とアイコン',
  'v36a5_winui_sub':'WinUI 2.0 のコントロール、マテリアル、書体サンプル。','v36a5_tab_controls':'コントロール','v36a5_tab_materials':'マテリアル','v36a5_tab_typography':'書体',
  'v36a5_buttons':'ボタン','v36a5_primary':'プライマリ','v36a5_secondary':'セカンダリ','v36a5_subtle':'ライト','v36a5_inputs':'入力','v36a5_input_ph':'テキストを入力','v36a5_switch':'トグル','v36a5_progress':'進行状況',
  'v36a5_infobar':'情報バー','v36a5_infobar_d':'WinUI 情報バーは低コントラスト背景とアクセント枠で非ブロック通知を表示します。',
  'v36a5_mica_d':'デスクトップの壁紙から色を取る不透明マテリアル。','v36a5_acrylic_d':'ぼかし付きの半透明背景。','v36a5_card_d':'枠線と影付きのコンテナー。','v36a5_demo':'デモ',
  'v36a5_gallery_sub':'統一されたベクター アイコンを検索、プレビュー、コピーします。','v36a5_icon_search':'アイコン名を検索','v36a5_size':'サイズ','v36a5_copied':'SVG をコピーしました',
  'v36a5_set_winui':'WinUI 書き換え','v36a5_set_winui_d':'新しい角丸、アクリル、コントロールスタイルを使用。','v36a5_set_icons':'アイコン パック 2.0','v36a5_set_icons_d':'新しい統一ベクター アイコンを全面的に使用。',
  'v36a5_link_showcase_d':'WinUI コントロール ギャラリーを開きます。','v36a5_link_gallery_d':'アイコン パック 2.0 ギャラリーを開きます。','v36a5_c_winui':'WinUI ギャラリー','v36a5_c_icons':'アイコン パック 2.0'
 },
 'ko-KR': {
  'version_v36a5':'36.0 α5','wn36a5_title':'36.0 Alpha 5의 새로운 기능','wn_desc36a5':'WinUI 시각 재작성과 아이콘 팩 2.0: 일관된 모서리, 머티리얼, 컨트롤, 전체 벡터 아이콘.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 시각 시스템','wn36a5_ui_d':'창, 작업 표시줄, 시작, 알림 센터에 통일된 둥근 모서리와 아크릴 머티리얼 적용.',
  'wn36a5_icons':'아이콘 팩 2.0','wn36a5_icons_d':'50개 이상 앱을 포괄하는 벡터 아이콘. 갤러리에서 검색, 크기 조절, SVG 복사 가능.',
  'wn36a5_gallery':'WinUI 갤러리','wn36a5_gallery_d':'컨트롤, 머티리얼, 글꼴 예제를 한곳에. Fluent 설정에 외관 페이지와 진단 검사 추가.',
  'welcome_body_v36a5':'설치가 완료되었습니다. 36.0 Alpha 5: WinUI 재작성과 아이콘 팩 2.0.',
  'app_winui':'WinUI 갤러리','app_icongallery':'아이콘 팩 2.0','set_winui':'외관 및 아이콘',
  'v36a5_winui_sub':'WinUI 2.0 컨트롤, 머티리얼, 글꼴 예제.','v36a5_tab_controls':'컨트롤','v36a5_tab_materials':'머티리얼','v36a5_tab_typography':'글꼴',
  'v36a5_buttons':'버튼','v36a5_primary':'기본','v36a5_secondary':'보조','v36a5_subtle':'약함','v36a5_inputs':'입력','v36a5_input_ph':'텍스트 입력','v36a5_switch':'토글','v36a5_progress':'진행률',
  'v36a5_infobar':'정보 표시줄','v36a5_infobar_d':'WinUI 정보 표시줄은 낮은 대비 배경과 강조 테두리로 비차단 알림을 표시합니다.',
  'v36a5_mica_d':'데스크톱 배경에서 색을 가져온 불투명 머티리얼.','v36a5_acrylic_d':'흐림 효과가 있는 반투명 배경.','v36a5_card_d':'테두리와 그림자가 있는 컨테이너.','v36a5_demo':'데모',
  'v36a5_gallery_sub':'일관된 벡터 아이콘을 검색, 미리보기, 복사합니다.','v36a5_icon_search':'아이콘 이름 검색','v36a5_size':'크기','v36a5_copied':'SVG 복사됨',
  'v36a5_set_winui':'WinUI 재작성','v36a5_set_winui_d':'새로운 모서리, 아크릴, 컨트롤 스타일 사용.','v36a5_set_icons':'아이콘 팩 2.0','v36a5_set_icons_d':'새 통일 벡터 아이콘을 전역적으로 사용.',
  'v36a5_link_showcase_d':'WinUI 컨트롤 갤러리를 엽니다.','v36a5_link_gallery_d':'아이콘 팩 2.0 갤러리를 엽니다.','v36a5_c_winui':'WinUI 갤러리','v36a5_c_icons':'아이콘 팩 2.0'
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
