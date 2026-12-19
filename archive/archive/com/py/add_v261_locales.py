# -*- coding: utf-8 -*-
"""v26.1 语言包：Aero Glass 透明玻璃开关"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V261 = {
    "zh-CN": {
        "version_v261": "26.1",
        "wn261_title": "26.1 有什么新功能",
        "wn_desc261": "26.1 补上 Aero Glass：在「设置 → 个性化」里直接开关透明玻璃效果。",
        "wn_v261": "AERO GLASS",
        "wn261_toggle": "透明玻璃开关",
        "wn261_toggle_d": "新增 Aero 玻璃选项，任务栏、开始菜单、应用窗口与通知中心会随开关切换材质。",
        "wn261_on_off": "通透或纯净",
        "wn261_on_off_d": "开启时增强模糊、玻璃高光与强调色描边；关闭后改用不透明背景，文字更稳定。",
        "wn261_saved": "偏好保留",
        "wn261_saved_d": "开关状态与主题、界面密度一起保存在本地偏好中，下次打开仍然生效。",
        "welcome_body_v261": "安装已完成。26.1 加入 Aero Glass：在个性化设置中一键切换透明玻璃与不透明界面。",
        "set_aero": "Aero 玻璃",
        "set_aero_desc": "让任务栏、开始菜单、窗口与通知使用半透明玻璃材质。",
        "set_aero_on": "开启",
        "set_aero_off": "关闭"
    },
    "zh-TW": {
        "version_v261": "26.1",
        "wn261_title": "26.1 有什麼新功能",
        "wn_desc261": "26.1 補上 Aero Glass：在「設定 → 個人化」裡直接開關透明玻璃效果。",
        "wn_v261": "AERO GLASS",
        "wn261_toggle": "透明玻璃開關",
        "wn261_toggle_d": "新增 Aero 玻璃選項，工作列、開始功能表、應用程式視窗與通知中心會隨開關切換材質。",
        "wn261_on_off": "通透或純淨",
        "wn261_on_off_d": "開啟時增強模糊、玻璃高光與強調色描邊；關閉後改用不透明背景，文字更穩定。",
        "wn261_saved": "偏好保留",
        "wn261_saved_d": "開關狀態與主題、介面密度一起儲存在本機偏好中，下次開啟仍然生效。",
        "welcome_body_v261": "安裝已完成。26.1 加入 Aero Glass：在個人化設定中一鍵切換透明玻璃與不透明介面。",
        "set_aero": "Aero 玻璃",
        "set_aero_desc": "讓工作列、開始功能表、視窗與通知使用半透明玻璃材質。",
        "set_aero_on": "開啟",
        "set_aero_off": "關閉"
    },
    "en-US": {
        "version_v261": "26.1",
        "wn261_title": "What's new in 26.1",
        "wn_desc261": "26.1 adds Aero Glass: turn translucent glass effects on or off under Settings → Personalization.",
        "wn_v261": "AERO GLASS",
        "wn261_toggle": "Glass toggle",
        "wn261_toggle_d": "A new Aero Glass option switches the taskbar, Start, app windows and notification center between glass and opaque surfaces.",
        "wn261_on_off": "Translucent or clean",
        "wn261_on_off_d": "On adds stronger blur, glass highlights and an accent outline; off uses opaque backgrounds for more stable text.",
        "wn261_saved": "Preference saved",
        "wn261_saved_d": "The switch is stored locally with your theme and density settings, so it is still active next time.",
        "welcome_body_v261": "Setup is complete. 26.1 adds Aero Glass: switch between translucent glass and an opaque interface from Personalization.",
        "set_aero": "Aero Glass",
        "set_aero_desc": "Use translucent glass for the taskbar, Start, windows and notifications.",
        "set_aero_on": "On",
        "set_aero_off": "Off"
    },
    "ja-JP": {
        "version_v261": "26.1",
        "wn261_title": "26.1 の新機能",
        "wn_desc261": "26.1 では Aero Glass を追加しました。[設定 → 個人用設定] で透明ガラス効果をオン/オフできます。",
        "wn_v261": "AERO GLASS",
        "wn261_toggle": "ガラス効果の切り替え",
        "wn261_toggle_d": "Aero グラス オプションで、タスクバー、スタート、アプリ ウィンドウ、通知センターの材質を切り替えます。",
        "wn261_on_off": "透過またはクリア",
        "wn261_on_off_d": "オンではぼかし、ガラス光沢、アクセント輪郭を強化します。オフでは不透明背景になり文字が安定します。",
        "wn261_saved": "設定を保持",
        "wn261_saved_d": "切り替え状態はテーマや密度と共にローカルに保存され、次回起動時も有効です。",
        "welcome_body_v261": "インストールが完了しました。26.1 では Aero Glass を追加しました。個人用設定で透明ガラスと不透明表示を切り替えられます。",
        "set_aero": "Aero グラス",
        "set_aero_desc": "タスクバー、スタート、ウィンドウ、通知に半透明のガラス材質を使用します。",
        "set_aero_on": "オン",
        "set_aero_off": "オフ"
    },
    "ko-KR": {
        "version_v261": "26.1",
        "wn261_title": "26.1의 새로운 기능",
        "wn_desc261": "26.1에서 Aero Glass를 추가했습니다. 설정 → 개인 설정에서 반투명 글래스 효과를 켜거나 끌 수 있습니다.",
        "wn_v261": "AERO GLASS",
        "wn261_toggle": "글래스 전환",
        "wn261_toggle_d": "새 Aero Glass 옵션으로 작업 표시줄, 시작 메뉴, 앱 창, 알림 센터의 소재를 전환합니다.",
        "wn261_on_off": "반투명 또는 선명함",
        "wn261_on_off_d": "켜면 흐림, 글래스 하이라이트, 강조색 테두리가 강화됩니다. 끄면 불투명 배경으로 글자가 더 안정적입니다.",
        "wn261_saved": "기본 설정 유지",
        "wn261_saved_d": "전환 상태는 테마 및 밀도 설정과 함께 로컬에 저장되어 다음 실행에도 유지됩니다.",
        "welcome_body_v261": "설치가 완료되었습니다. 26.1에서 Aero Glass를 추가했습니다. 개인 설정에서 반투명 글래스와 불투명 화면을 전환할 수 있습니다.",
        "set_aero": "Aero 글래스",
        "set_aero_desc": "작업 표시줄, 시작 메뉴, 창, 알림에 반투명 글래스 소재를 사용합니다.",
        "set_aero_on": "켬",
        "set_aero_off": "끔"
    }
}


def apply():
    for code, data in V261.items():
        path = os.path.join(BASE, code + '.json')
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
