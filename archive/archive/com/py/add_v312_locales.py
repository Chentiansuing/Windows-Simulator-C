# -*- coding: utf-8 -*-
"""v31.2 语言包：设置生效修复说明（直接覆盖 11 种语言）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V312 = {
    'zh-CN': {'set_preview': '实时预览', 'version_v312': '31.2', 'wn312_title': '31.2 有什么新功能', 'wn_desc312': '修复设置只弹提示、看不到变化的问题。', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': '设置实时预览', 'wn312_preview_d': '个性化页面顶部增加当前壁纸、主题、任务栏、密度、Aero 与预设摘要，每次修改立即更新。', 'wn312_aero': 'Aero 反馈', 'wn312_aero_d': '任务栏样式现在明确响应 Aero 开关；壁纸改为内联数据，不再依赖外部路径。', 'welcome_body_v312': '安装已完成。31.2 修复了设置生效反馈：实时预览与 Aero 开关。'},
    'zh-TW': {'set_preview': '即時預覽', 'version_v312': '31.2', 'wn312_title': '31.2 有什麼新功能', 'wn_desc312': '修復設定只彈提示、看不到變化的問題。', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': '設定即時預覽', 'wn312_preview_d': '個人化頁面頂部增加目前桌布、主題、工作列、密度、Aero 與預設摘要，每次修改立即更新。', 'wn312_aero': 'Aero 回饋', 'wn312_aero_d': '工作列樣式現在明確回應 Aero 開關；桌布改為內嵌資料，不再依賴外部路徑。', 'welcome_body_v312': '安裝已完成。31.2 修復了設定生效回饋：即時預覽與 Aero 開關。'},
    'en-US': {'set_preview': 'Live preview', 'version_v312': '31.2', 'wn312_title': "What's new in 31.2", 'wn_desc312': 'Fixes settings that only showed a toast with no visible change.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Settings live preview', 'wn312_preview_d': 'Personalization now shows a live summary of wallpaper, theme, taskbar, density, Aero and preset at the top; every change updates instantly.', 'wn312_aero': 'Aero feedback', 'wn312_aero_d': 'The taskbar now visibly responds to the Aero switch, and wallpapers use inline data instead of external paths.', 'welcome_body_v312': 'Setup is complete. 31.2 fixes settings feedback with a live preview and visible Aero changes.'},
    'ja-JP': {'set_preview': 'ライブ プレビュー', 'version_v312': '31.2', 'wn312_title': '31.2 の新機能', 'wn_desc312': '設定が通知だけ表示され、変化が見えない問題を修正しました。', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': '設定ライブ プレビュー', 'wn312_preview_d': '個人用設定の上部に壁紙、テーマ、タスクバー、密度、Aero、プリセットの現在値を表示し、変更がすぐ反映されます。', 'wn312_aero': 'Aero の反映', 'wn312_aero_d': 'タスクバーが Aero スイッチに明確に反応し、壁紙は外部パスではなく埋め込みデータを使用します。', 'welcome_body_v312': 'インストールが完了しました。31.2 で設定の反映フィードバックを修正しました。'},
    'ko-KR': {'set_preview': '실시간 미리보기', 'version_v312': '31.2', 'wn312_title': '31.2의 새로운 기능', 'wn_desc312': '설정이 알림만 표시하고 변화가 보이지 않던 문제를 수정했습니다.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': '설정 실시간 미리보기', 'wn312_preview_d': '개인 설정 상단에 배경화면, 테마, 작업 표시줄, 밀도, Aero, 프리셋 현재 값을 표시해 변경이 즉시 반영됩니다.', 'wn312_aero': 'Aero 반영', 'wn312_aero_d': '작업 표시줄이 Aero 스위치에 명확히 반응하며 배경화면은 외부 경로 대신 인라인 데이터를 사용합니다.', 'welcome_body_v312': '설치가 완료되었습니다. 31.2에서 설정 반영 피드백을 수정했습니다.'},
    'en-GB': {'set_preview': 'Live preview', 'version_v312': '31.2', 'wn312_title': "What's new in 31.2", 'wn_desc312': 'Fixes settings that only showed a toast with no visible change.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Settings live preview', 'wn312_preview_d': 'Personalisation now shows a live summary of wallpaper, theme, taskbar, density, Aero and preset at the top; every change updates instantly.', 'wn312_aero': 'Aero feedback', 'wn312_aero_d': 'The taskbar now visibly responds to the Aero switch, and wallpapers use inline data instead of external paths.', 'welcome_body_v312': 'Setup is complete. 31.2 fixes settings feedback with a live preview and visible Aero changes.'},
    'fr-FR': {'set_preview': 'Aperçu en direct', 'version_v312': '31.2', 'wn312_title': 'Nouveautés de 31.2', 'wn_desc312': 'Corrige les paramètres qui n’affichaient qu’une notification sans changement visible.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Aperçu des paramètres', 'wn312_preview_d': 'La personnalisation affiche désormais en haut un résumé du fond, du thème, de la barre, de la densité, d’Aero et du thème prédéfini ; chaque modification est immédiate.', 'wn312_aero': 'Retour Aero', 'wn312_aero_d': 'La barre des tâches réagit maintenant visiblement à l’interrupteur Aero et les fonds utilisent des données intégrées.', 'welcome_body_v312': 'Installation terminée. 31.2 corrige le retour visuel des paramètres.'},
    'de-DE': {'set_preview': 'Live-Vorschau', 'version_v312': '31.2', 'wn312_title': 'Neuigkeiten in 31.2', 'wn_desc312': 'Behebt Einstellungen, die nur eine Meldung ohne sichtbare Änderung zeigten.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Einstellungs-Vorschau', 'wn312_preview_d': 'Personalisierung zeigt jetzt oben eine Live-Zusammenfassung von Hintergrund, Design, Taskleiste, Dichte, Aero und Preset; jede Änderung wird sofort sichtbar.', 'wn312_aero': 'Aero-Rückmeldung', 'wn312_aero_d': 'Die Taskleiste reagiert jetzt sichtbar auf den Aero-Schalter; Hintergründe nutzen eingebettete Daten statt externer Pfade.', 'welcome_body_v312': 'Installation abgeschlossen. 31.2 korrigiert die sichtbare Rückmeldung der Einstellungen.'},
    'es-ES': {'set_preview': 'Vista previa', 'version_v312': '31.2', 'wn312_title': 'Novedades de 31.2', 'wn_desc312': 'Corrige los ajustes que solo mostraban un aviso sin cambio visible.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Vista previa de ajustes', 'wn312_preview_d': 'Personalización muestra ahora arriba un resumen en vivo del fondo, tema, barra, densidad, Aero y preajuste; cada cambio se ve al instante.', 'wn312_aero': 'Respuesta de Aero', 'wn312_aero_d': 'La barra de tareas responde ahora visiblemente al interruptor Aero y los fondos usan datos integrados.', 'welcome_body_v312': 'Instalación completada. 31.2 corrige la respuesta visual de los ajustes.'},
    'pt-BR': {'set_preview': 'Visualização ao vivo', 'version_v312': '31.2', 'wn312_title': 'Novidades do 31.2', 'wn_desc312': 'Corrige configurações que só mostravam um aviso sem mudança visível.', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': 'Visualização das configurações', 'wn312_preview_d': 'Personalização agora mostra no topo um resumo ao vivo de papel de parede, tema, barra, densidade, Aero e predefinição; cada mudança aparece na hora.', 'wn312_aero': 'Resposta do Aero', 'wn312_aero_d': 'A barra de tarefas agora responde visivelmente ao botão Aero e os papéis usam dados incorporados.', 'welcome_body_v312': 'Instalação concluída. 31.2 corrige a resposta visual das configurações.'},
    'zh-HK': {'set_preview': '即時預覽', 'version_v312': '31.2', 'wn312_title': '31.2 有咩新功能', 'wn_desc312': '修復設定只彈提示、睇唔到變化嘅問題。', 'wn_v312': 'SETTINGS APPLY FIX', 'wn312_preview': '設定即時預覽', 'wn312_preview_d': '個人化頁面頂部加入目前桌布、主題、工作列、密度、Aero 同預設摘要，每次修改即時更新。', 'wn312_aero': 'Aero 回饋', 'wn312_aero_d': '工作列而家明確回應 Aero 開關；桌布改用內嵌資料，不再依賴外部路徑。', 'welcome_body_v312': '安裝已完成。31.2 修復咗設定生效回饋：即時預覽同 Aero 開關。'},
}


def apply():
    for code, data in V312.items():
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
