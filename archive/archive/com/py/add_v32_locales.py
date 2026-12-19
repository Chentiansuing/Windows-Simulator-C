# -*- coding: utf-8 -*-
"""v32.0 语言包：Aero 2.0（材质系统 / Aero 工作室）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V32 = {
    'zh-CN': {
        'version_v32': '32.0', 'wn32_title': '32.0 有什么新功能',
        'wn_desc32': '32.0 带来 Aero 2.0：四种材质、强调色染色，以及更多可见的窗口与浮层细节。',
        'wn_v32': 'AERO 2.0', 'wn32_materials': '四种材质',
        'wn32_materials_d': '玻璃、亚克力、云母、纯色可在个性化中直接切换，任务栏、开始菜单、通知与窗口同步变化。',
        'wn32_studio': 'Aero 工作室',
        'wn32_studio_d': '实时预览材质，调节强调色染色强度与辉光，并查看按钮、胶囊和窗口样本。',
        'welcome_body_v32': '安装已完成。32.0 带来 Aero 2.0：四种材质与 Aero 工作室。',
        'set_aero_mode': 'Aero 材质', 'set_aero_mode_desc': '选择窗口与浮层的材质表现。',
        'v32_mode_glass': '玻璃', 'v32_mode_acrylic': '亚克力', 'v32_mode_mica': '云母', 'v32_mode_solid': '纯色',
        'v32_desc_glass': '高透玻璃与强模糊', 'v32_desc_acrylic': '柔和半透明与柔和模糊',
        'v32_desc_mica': '壁纸色调与轻模糊', 'v32_desc_solid': '不透明，无模糊',
        'app_aerostudio': 'Aero 工作室', 'v32_studio_sub': '实时查看和调节 Aero 2.0 材质。',
        'v32_materials': '材质预览', 'v32_tune': '调节', 'v32_tint': '染色强度', 'v32_glow': '强调色辉光',
        'v32_samples': '视觉元素样本', 'v32_sample_window': '材质窗口', 'v32_sample_window_d': '亚克力材质下的窗口卡片',
        'v32_sample_pill': '玻璃胶囊', 'v32_sample_button': '主按钮', 'v32_act_glass': '切换玻璃材质', 'v32_act_mica': '切换云母材质'
    },
    'zh-TW': {
        'version_v32': '32.0', 'wn32_title': '32.0 有什麼新功能',
        'wn_desc32': '32.0 帶來 Aero 2.0：四種材質、強調色染色，以及更多可見的視窗與浮層細節。',
        'wn_v32': 'AERO 2.0', 'wn32_materials': '四種材質',
        'wn32_materials_d': '玻璃、亞克力、雲母、純色可在個人化中直接切換，工作列、開始功能表、通知與視窗同步變化。',
        'wn32_studio': 'Aero 工作室',
        'wn32_studio_d': '即時預覽材質，調整強調色染色強度與發光，並查看按鈕、膠囊與視窗範本。',
        'welcome_body_v32': '安裝已完成。32.0 帶來 Aero 2.0：四種材質與 Aero 工作室。',
        'set_aero_mode': 'Aero 材質', 'set_aero_mode_desc': '選擇視窗與浮層的材質表現。',
        'v32_mode_glass': '玻璃', 'v32_mode_acrylic': '亞克力', 'v32_mode_mica': '雲母', 'v32_mode_solid': '純色',
        'v32_desc_glass': '高透玻璃與強模糊', 'v32_desc_acrylic': '柔和半透明與柔和模糊',
        'v32_desc_mica': '桌布色調與輕模糊', 'v32_desc_solid': '不透明，無模糊',
        'app_aerostudio': 'Aero 工作室', 'v32_studio_sub': '即時查看與調整 Aero 2.0 材質。',
        'v32_materials': '材質預覽', 'v32_tune': '調整', 'v32_tint': '染色強度', 'v32_glow': '強調色發光',
        'v32_samples': '視覺元素範本', 'v32_sample_window': '材質視窗', 'v32_sample_window_d': '亞克力材質下的視窗卡片',
        'v32_sample_pill': '玻璃膠囊', 'v32_sample_button': '主按鈕', 'v32_act_glass': '切換玻璃材質', 'v32_act_mica': '切換雲母材質'
    },
    'en-US': {
        'version_v32': '32.0', 'wn32_title': "What's new in 32.0",
        'wn_desc32': '32.0 brings Aero 2.0: four materials, accent tinting and more visible window and flyout details.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': 'Four materials',
        'wn32_materials_d': 'Glass, Acrylic, Mica and Solid can be switched in Personalization; taskbar, Start, notifications and windows update together.',
        'wn32_studio': 'Aero Studio',
        'wn32_studio_d': 'Preview materials live, tune accent tint and glow, and inspect button, pill and window samples.',
        'welcome_body_v32': 'Setup is complete. 32.0 brings Aero 2.0: four materials and Aero Studio.',
        'set_aero_mode': 'Aero material', 'set_aero_mode_desc': 'Choose how windows and flyouts look.',
        'v32_mode_glass': 'Glass', 'v32_mode_acrylic': 'Acrylic', 'v32_mode_mica': 'Mica', 'v32_mode_solid': 'Solid',
        'v32_desc_glass': 'Clear glass and strong blur', 'v32_desc_acrylic': 'Soft translucency and soft blur',
        'v32_desc_mica': 'Wallpaper tint and light blur', 'v32_desc_solid': 'Opaque, no blur',
        'app_aerostudio': 'Aero Studio', 'v32_studio_sub': 'See and tune Aero 2.0 materials live.',
        'v32_materials': 'Material preview', 'v32_tune': 'Tune', 'v32_tint': 'Accent tint', 'v32_glow': 'Accent glow',
        'v32_samples': 'Visual element samples', 'v32_sample_window': 'Material window', 'v32_sample_window_d': 'A window card with acrylic material',
        'v32_sample_pill': 'Glass pill', 'v32_sample_button': 'Primary button', 'v32_act_glass': 'Switch to Glass', 'v32_act_mica': 'Switch to Mica'
    },
    'ja-JP': {
        'version_v32': '32.0', 'wn32_title': '32.0 の新機能',
        'wn_desc32': '32.0 は Aero 2.0 です。4 種類のマテリアル、アクセント色の染み込み、より見えるウィンドウとフライアウトの詳細を追加しました。',
        'wn_v32': 'AERO 2.0', 'wn32_materials': '4 種類のマテリアル',
        'wn32_materials_d': 'ガラス、アクリル、マイカ、ソリッドを個人用設定で切り替えると、タスクバー、スタート、通知、ウィンドウが連動します。',
        'wn32_studio': 'Aero スタジオ',
        'wn32_studio_d': 'マテリアルをライブ preview し、アクセント色と発光を調整して、ボタンやピル、ウィンドウのサンプルを確認できます。',
        'welcome_body_v32': 'インストールが完了しました。32.0 は Aero 2.0 です。4 種類のマテリアルと Aero スタジオを追加しました。',
        'set_aero_mode': 'Aero マテリアル', 'set_aero_mode_desc': 'ウィンドウとフライアウトの外観を選びます。',
        'v32_mode_glass': 'ガラス', 'v32_mode_acrylic': 'アクリル', 'v32_mode_mica': 'マイカ', 'v32_mode_solid': 'ソリッド',
        'v32_desc_glass': '透明なガラスと強いぼかし', 'v32_desc_acrylic': '柔らかな半透明とぼかし',
        'v32_desc_mica': '壁紙の色合いと軽いぼかし', 'v32_desc_solid': '不透明、ぼかしなし',
        'app_aerostudio': 'Aero スタジオ', 'v32_studio_sub': 'Aero 2.0 マテリアルをライブで確認・調整します。',
        'v32_materials': 'マテリアル プレビュー', 'v32_tune': '調整', 'v32_tint': '染色の強さ', 'v32_glow': 'アクセント発光',
        'v32_samples': '視覚要素のサンプル', 'v32_sample_window': 'マテリアル ウィンドウ', 'v32_sample_window_d': 'アクリル素材のウィンドウ カード',
        'v32_sample_pill': 'ガラス ピル', 'v32_sample_button': 'プライマリ ボタン', 'v32_act_glass': 'ガラスに切り替え', 'v32_act_mica': 'マイカに切り替え'
    },
    'ko-KR': {
        'version_v32': '32.0', 'wn32_title': '32.0의 새로운 기능',
        'wn_desc32': '32.0은 Aero 2.0입니다. 네 가지 재질, 강조색 염색, 더 잘 보이는 창과 플라이아웃 세부 사항을 추가했습니다.',
        'wn_v32': 'AERO 2.0', 'wn32_materials': '네 가지 재질',
        'wn32_materials_d': '유리, 아크릴, 운모, 단색을 개인 설정에서 전환하면 작업 표시줄, 시작, 알림, 창이 함께 변경됩니다.',
        'wn32_studio': 'Aero 스튜디오',
        'wn32_studio_d': '재질을 실시간으로 보고 강조색과 발광을 조절하며 버튼, 알약, 창 샘플을 확인합니다.',
        'welcome_body_v32': '설치가 완료되었습니다. 32.0은 Aero 2.0입니다. 네 가지 재질과 Aero 스튜디오를 추가했습니다.',
        'set_aero_mode': 'Aero 재질', 'set_aero_mode_desc': '창과 플라이아웃의 모양을 선택합니다.',
        'v32_mode_glass': '유리', 'v32_mode_acrylic': '아크릴', 'v32_mode_mica': '운모', 'v32_mode_solid': '단색',
        'v32_desc_glass': '투명한 유리와 강한 흐림', 'v32_desc_acrylic': '부드러운 반투명과 흐림',
        'v32_desc_mica': '배경화면 색조와 약한 흐림', 'v32_desc_solid': '불투명, 흐림 없음',
        'app_aerostudio': 'Aero 스튜디오', 'v32_studio_sub': 'Aero 2.0 재질을 실시간으로 보고 조절합니다.',
        'v32_materials': '재질 미리보기', 'v32_tune': '조절', 'v32_tint': '염색 강도', 'v32_glow': '강조색 발광',
        'v32_samples': '시각 요소 샘플', 'v32_sample_window': '재질 창', 'v32_sample_window_d': '아크릴 재질의 창 카드',
        'v32_sample_pill': '유리 알약', 'v32_sample_button': '기본 단추', 'v32_act_glass': '유리로 전환', 'v32_act_mica': '운모로 전환'
    }
}


def apply():
    for code, data in V32.items():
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
