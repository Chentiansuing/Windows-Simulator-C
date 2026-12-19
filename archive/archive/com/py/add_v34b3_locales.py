# -*- coding: utf-8 -*-
"""34.0 Beta 3 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v34b3':'34.0 β3','wn34b3_title':'34.0 Beta 3 有什么新功能','wn_desc34b3':'34.0 Beta 3：设置全面补全，常用应用换成 Fluent 风格 Windows 11 矢量图标。',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 图标','wn34b3_icons_d':'资源管理器、Edge、设置、商店、邮件、照片、计算器等常用应用换成 Fluent 风格矢量图标；不引入微软二进制素材。',
  'wn34b3_settings':'设置全面补全','wn34b3_settings_d':'修复诊断入口与材质切换；蓝牙、网络、应用、账户页面现在都有可用的开关。',
  'welcome_body_v34b3':'安装已完成。34.0 Beta 3：设置全面补全，应用图标换成 Fluent 风格。'
 },
 'zh-TW': {
  'version_v34b3':'34.0 β3','wn34b3_title':'34.0 Beta 3 有什麼新功能','wn_desc34b3':'34.0 Beta 3：設定全面補全，常用應用程式換成 Fluent 風格 Windows 11 向量圖示。',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 圖示','wn34b3_icons_d':'檔案總管、Edge、設定、商店、郵件、相片、計算器等常用應用程式換成 Fluent 風格向量圖示；不引入微軟二進位素材。',
  'wn34b3_settings':'設定全面補全','wn34b3_settings_d':'修復診斷入口與材質切換；藍牙、網路、應用程式、帳戶頁面現在都有可用的開關。',
  'welcome_body_v34b3':'安裝已完成。34.0 Beta 3：設定全面補全，應用程式圖示換成 Fluent 風格。'
 },
 'en-US': {
  'version_v34b3':'34.0 β3','wn34b3_title':"What's new in 34.0 Beta 3",'wn_desc34b3':'34.0 Beta 3: Settings is fully completed and common apps use Fluent-style Windows 11 vector icons.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 icons','wn34b3_icons_d':'Explorer, Edge, Settings, Store, Mail, Photos, Calculator and more now use Fluent-style vector icons; no Microsoft binary assets are bundled.',
  'wn34b3_settings':'Settings completed','wn34b3_settings_d':'Fixed the Diagnostics entry and material switching; Bluetooth, Network, Apps and Account pages now have working switches.',
  'welcome_body_v34b3':'Setup is complete. 34.0 Beta 3: Settings completed and Fluent-style app icons.'
 },
 'ja-JP': {
  'version_v34b3':'34.0 β3','wn34b3_title':'34.0 Beta 3 の新機能','wn_desc34b3':'34.0 Beta 3：設定を全面補完し、よく使うアプリを Fluent 風 Windows 11 ベクター アイコンに変更しました。',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 アイコン','wn34b3_icons_d':'エクスプローラー、Edge、設定、ストア、メール、写真、電卓などを Fluent 風ベクターアイコンに変更。Microsoft のバイナリ素材は使用しません。',
  'wn34b3_settings':'設定の全面補完','wn34b3_settings_d':'診断への入口とマテリアル切替を修正。Bluetooth、ネットワーク、アプリ、アカウントの各ページに動作するスイッチを追加しました。',
  'welcome_body_v34b3':'インストールが完了しました。34.0 Beta 3：設定を補完し、Fluent 風アイコンを採用しました。'
 },
 'ko-KR': {
  'version_v34b3':'34.0 β3','wn34b3_title':'34.0 Beta 3의 새로운 기능','wn_desc34b3':'34.0 Beta 3: 설정을 완성하고 자주 쓰는 앱에 Fluent 스타일 Windows 11 벡터 아이콘을 적용했습니다.',
  'wn_v34b3':'FLUENT ICONS & SETTINGS','wn34b3_icons':'Fluent 11 아이콘','wn34b3_icons_d':'탐색기, Edge, 설정, 스토어, 메일, 사진, 계산기 등을 Fluent 스타일 벡터 아이콘으로 변경했습니다. Microsoft 바이너리 자산은 포함하지 않습니다.',
  'wn34b3_settings':'설정 완성','wn34b3_settings_d':'진단 진입점과 재질 전환을 수정했습니다. Bluetooth, 네트워크, 앱, 계정 페이지에 작동하는 스위치를 추가했습니다.',
  'welcome_body_v34b3':'설치가 완료되었습니다. 34.0 Beta 3: 설정을 완성하고 Fluent 스타일 아이콘을 적용했습니다.'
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
