# -*- coding: utf-8 -*-
"""v26.0 语言包：UI Update（视觉刷新 / 界面密度 / 可读性）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V26 = {
    "zh-CN": {
        "version_v26": "26.0",
        "wn26_title": "26.0 有什么新功能",
        "wn_desc26": "26.0 是一次 UI Update：重新梳理层级、材质和交互反馈，让整套界面更轻盈、更易读。",
        "wn_v26": "UI UPDATE",
        "wn26_shell": "统一界面语言",
        "wn26_shell_d": "对话框、开始菜单、任务栏、应用窗口与通知中心换上一致的圆角、玻璃材质和柔和阴影。",
        "wn26_density": "界面密度",
        "wn26_density_d": "在「设置 → 个性化」中选择舒适或紧凑，紧凑模式会收紧间距与开始菜单磁贴，适合小屏幕。",
        "wn26_access": "更清晰的可读性",
        "wn26_access_d": "改进深色模式对比度与键盘焦点轮廓，精简动效设置下自动移除悬停位移。",
        "welcome_body_v26": "安装已完成。26.0 带来全新 UI Update：统一的视觉语言、可选界面密度与更清晰的焦点反馈。",
        "set_density": "界面密度",
        "set_density_desc": "调整间距与控件尺寸；紧凑模式更适合小屏幕。",
        "set_density_comfortable": "舒适",
        "set_density_compact": "紧凑"
    },
    "zh-TW": {
        "version_v26": "26.0",
        "wn26_title": "26.0 有什麼新功能",
        "wn_desc26": "26.0 是一次 UI Update：重新梳理層級、材質和互動回饋，讓整套介面更輕盈、更易讀。",
        "wn_v26": "UI UPDATE",
        "wn26_shell": "統一介面語言",
        "wn26_shell_d": "對話方塊、開始功能表、工作列、應用程式視窗與通知中心換上一致的圓角、玻璃材質和柔和陰影。",
        "wn26_density": "介面密度",
        "wn26_density_d": "在「設定 → 個人化」中選擇舒適或緊湊，緊湊模式會收緊間距與開始功能表磚塊，適合小螢幕。",
        "wn26_access": "更清晰的可讀性",
        "wn26_access_d": "改進深色模式對比度與鍵盤焦點輪廓，精簡動效設定下自動移除懸停位移。",
        "welcome_body_v26": "安裝已完成。26.0 帶來全新 UI Update：統一的視覺語言、可選介面密度與更清晰的焦點回饋。",
        "set_density": "介面密度",
        "set_density_desc": "調整間距與控制項大小；緊湊模式更適合小螢幕。",
        "set_density_comfortable": "舒適",
        "set_density_compact": "緊湊"
    },
    "en-US": {
        "version_v26": "26.0",
        "wn26_title": "What's new in 26.0",
        "wn_desc26": "26.0 is a UI Update: a cleaner hierarchy, refined materials and clearer interaction feedback across the whole experience.",
        "wn_v26": "UI UPDATE",
        "wn26_shell": "One visual language",
        "wn26_shell_d": "Dialogs, Start, the taskbar, app windows and the notification center now share consistent corners, glass surfaces and softer shadows.",
        "wn26_density": "Interface density",
        "wn26_density_d": "Choose Comfortable or Compact under Settings → Personalization. Compact tightens spacing and Start tiles for smaller screens.",
        "wn26_access": "Better readability",
        "wn26_access_d": "Dark-mode contrast and keyboard focus rings are clearer, and hover movement is removed when reduced motion is enabled.",
        "welcome_body_v26": "Setup is complete. 26.0 brings a UI Update with a unified visual language, optional interface density and clearer focus feedback.",
        "set_density": "Interface density",
        "set_density_desc": "Adjust spacing and control size; Compact works better on smaller screens.",
        "set_density_comfortable": "Comfortable",
        "set_density_compact": "Compact"
    },
    "ja-JP": {
        "version_v26": "26.0",
        "wn26_title": "26.0 の新機能",
        "wn_desc26": "26.0 は UI Update です。階層、マテリアル、操作フィードバックを整理し、全体を軽やかで読みやすくしました。",
        "wn_v26": "UI UPDATE",
        "wn26_shell": "統一されたビジュアル",
        "wn26_shell_d": "ダイアログ、スタート、タスクバー、アプリ ウィンドウ、通知センターに共通の角丸、ガラス調、やわらかな影を適用しました。",
        "wn26_density": "インターフェース密度",
        "wn26_density_d": "[設定 → 個人用設定] で [快適] または [コンパクト] を選択できます。コンパクトは小さな画面に適しています。",
        "wn26_access": "読みやすさの向上",
        "wn26_access_d": "ダーク モードのコントラストとキーボード フォーカスを改善し、動きを減らす設定ではホバー時の移動を無効化します。",
        "welcome_body_v26": "インストールが完了しました。26.0 では、統一されたビジュアル、選択できる密度、明確なフォーカス表示を備えた UI Update を提供します。",
        "set_density": "インターフェース密度",
        "set_density_desc": "間隔とコントロールのサイズを調整します。コンパクトは小さな画面に適しています。",
        "set_density_comfortable": "快適",
        "set_density_compact": "コンパクト"
    },
    "ko-KR": {
        "version_v26": "26.0",
        "wn26_title": "26.0의 새로운 기능",
        "wn_desc26": "26.0은 UI Update입니다. 계층, 소재, 상호작용 피드백을 정리해 전체 화면을 더 가볍고 읽기 쉽게 만들었습니다.",
        "wn_v26": "UI UPDATE",
        "wn26_shell": "통일된 비주얼",
        "wn26_shell_d": "대화상자, 시작 메뉴, 작업 표시줄, 앱 창, 알림 센터에 동일한 둥근 모서리, 글래스 표면, 부드러운 그림자를 적용했습니다.",
        "wn26_density": "인터페이스 밀도",
        "wn26_density_d": "설정 → 개인 설정에서 편안함 또는 간결함을 선택할 수 있습니다. 간결함은 작은 화면에 더 적합합니다.",
        "wn26_access": "더 선명한 가독성",
        "wn26_access_d": "다크 모드 대비와 키보드 초점 테두리를 개선했으며, 동작 줄이기 설정에서는 호버 이동을 제거합니다.",
        "welcome_body_v26": "설치가 완료되었습니다. 26.0은 통일된 비주얼, 선택 가능한 인터페이스 밀도, 선명한 초점 피드백을 제공하는 UI Update입니다.",
        "set_density": "인터페이스 밀도",
        "set_density_desc": "간격과 컨트롤 크기를 조정합니다. 간결함은 작은 화면에 더 적합합니다.",
        "set_density_comfortable": "편안함",
        "set_density_compact": "간결함"
    }
}


def apply():
    for code, data in V26.items():
        path = os.path.join(BASE, code + '.json')
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
