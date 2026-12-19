# -*- coding: utf-8 -*-
"""v31.1 语言包：壁纸路径修复说明（直接覆盖全部 11 种语言）"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

V311 = {
    'zh-CN': {'version_v311': '31.1', 'wn311_title': '31.1 有什么新功能', 'wn_desc311': '修复 Bloom 壁纸与设置预览不显示的问题。', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': '壁纸路径修复', 'wn311_fix_d': '样式表中的壁纸路径改为相对上级目录，桌面背景与设置里的七张预览现在都能正常显示。', 'welcome_body_v311': '安装已完成。31.1 修复了 Bloom 壁纸与设置预览不显示的问题。'},
    'zh-TW': {'version_v311': '31.1', 'wn311_title': '31.1 有什麼新功能', 'wn_desc311': '修復 Bloom 桌布與設定預覽不顯示的問題。', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': '桌布路徑修復', 'wn311_fix_d': '樣式表中的桌布路徑改為相對上層目錄，桌面背景與設定中的七張預覽現在都能正常顯示。', 'welcome_body_v311': '安裝已完成。31.1 修復了 Bloom 桌布與設定預覽不顯示的問題。'},
    'en-US': {'version_v311': '31.1', 'wn311_title': "What's new in 31.1", 'wn_desc311': 'Fixes Bloom wallpapers and Settings previews not displaying.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Wallpaper path fix', 'wn311_fix_d': 'Wallpaper paths in the stylesheet now resolve to the parent assets folder, so the desktop and all seven Settings previews display correctly.', 'welcome_body_v311': 'Setup is complete. 31.1 fixes the Bloom wallpapers and Settings previews.'},
    'ja-JP': {'version_v311': '31.1', 'wn311_title': '31.1 の新機能', 'wn_desc311': 'Bloom 壁紙と設定プレビューが表示されない問題を修正しました。', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': '壁紙パスの修正', 'wn311_fix_d': 'スタイルシートの壁紙パスを親ディレクトリ基準に変更し、デスクトップと設定の 7 枚のプレビューが正しく表示されます。', 'welcome_body_v311': 'インストールが完了しました。31.1 で Bloom 壁紙と設定プレビューの表示を修正しました。'},
    'ko-KR': {'version_v311': '31.1', 'wn311_title': '31.1의 새로운 기능', 'wn_desc311': 'Bloom 배경화면과 설정 미리보기가 표시되지 않던 문제를 수정했습니다.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': '배경화면 경로 수정', 'wn311_fix_d': '스타일시트의 경로를 상위 assets 폴더로 변경해 바탕 화면과 설정의 7개 미리보기가 정상 표시됩니다.', 'welcome_body_v311': '설치가 완료되었습니다. 31.1에서 Bloom 배경화면과 설정 미리보기를 수정했습니다.'},
    'en-GB': {'version_v311': '31.1', 'wn311_title': "What's new in 31.1", 'wn_desc311': 'Fixes Bloom wallpapers and Settings previews not displaying.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Wallpaper path fix', 'wn311_fix_d': 'Wallpaper paths in the stylesheet now resolve to the parent assets folder, so the desktop and all seven Settings previews display correctly.', 'welcome_body_v311': 'Setup is complete. 31.1 fixes the Bloom wallpapers and Settings previews.'},
    'fr-FR': {'version_v311': '31.1', 'wn311_title': 'Nouveautés de 31.1', 'wn_desc311': 'Corrige l’affichage des fonds Bloom et des aperçus des Paramètres.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Correction du chemin', 'wn311_fix_d': 'Les chemins des fonds dans la feuille de style pointent désormais vers le dossier assets parent : le bureau et les sept aperçus s’affichent correctement.', 'welcome_body_v311': 'Installation terminée. 31.1 corrige l’affichage des fonds Bloom et des aperçus des Paramètres.'},
    'de-DE': {'version_v311': '31.1', 'wn311_title': 'Neuigkeiten in 31.1', 'wn_desc311': 'Behebt die Anzeige der Bloom-Hintergründe und Einstellungsvorschauen.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Hintergrundpfad korrigiert', 'wn311_fix_d': 'Die Pfade im Stylesheet zeigen jetzt auf den übergeordneten Assets-Ordner; Desktop und alle sieben Vorschauen werden korrekt angezeigt.', 'welcome_body_v311': 'Installation abgeschlossen. 31.1 behebt die Anzeige der Bloom-Hintergründe und Einstellungsvorschauen.'},
    'es-ES': {'version_v311': '31.1', 'wn311_title': 'Novedades de 31.1', 'wn_desc311': 'Corrige los fondos Bloom y las vistas previas de Ajustes.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Ruta del fondo corregida', 'wn311_fix_d': 'Las rutas de la hoja de estilos apuntan ahora a la carpeta assets superior; el escritorio y las siete vistas previas se muestran correctamente.', 'welcome_body_v311': 'Instalación completada. 31.1 corrige los fondos Bloom y las vistas previas de Ajustes.'},
    'pt-BR': {'version_v311': '31.1', 'wn311_title': 'Novidades do 31.1', 'wn_desc311': 'Corrige os papéis Bloom e as prévias de Configurações.', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': 'Caminho do papel corrigido', 'wn311_fix_d': 'Os caminhos na folha de estilo agora apontam para a pasta assets superior; a área de trabalho e as sete prévias aparecem corretamente.', 'welcome_body_v311': 'Instalação concluída. 31.1 corrige os papéis Bloom e as prévias de Configurações.'},
    'zh-HK': {'version_v311': '31.1', 'wn311_title': '31.1 有咩新功能', 'wn_desc311': '修復 Bloom 桌布同設定預覽唔顯示嘅問題。', 'wn_v311': 'WALLPAPER FIX', 'wn311_fix': '桌布路徑修復', 'wn311_fix_d': '樣式表嘅桌布路徑改為相對上層目錄，桌面背景同設定入面七張預覽而家都正常顯示。', 'welcome_body_v311': '安裝已完成。31.1 修復咗 Bloom 桌布同設定預覽唔顯示嘅問題。'},
}


def apply():
    for code, data in V311.items():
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
