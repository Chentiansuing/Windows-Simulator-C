# -*- coding: utf-8 -*-
"""36.0 Alpha 5 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36a5':'36.0 α5','wn36a5_title':'Nouveautés de 36.0 Alpha 5','wn_desc36a5':'Réécriture visuelle WinUI et Icon Pack 2.0 : coins, matériaux et contrôles cohérents, plus une suite complète d’icônes vectorielles.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'Système visuel WinUI 2.0','wn36a5_ui_d':'Fenêtres, barre des tâches, Démarrer et notifications utilisent des coins arrondis et des matériaux acryliques cohérents.',
  'wn36a5_icons':'Icon Pack 2.0','wn36a5_icons_d':'Une grille unifiée d’icônes vectorielles couvre plus de 50 applications ; recherche, redimensionnement et copie SVG depuis la galerie.',
  'wn36a5_gallery':'Galerie WinUI','wn36a5_gallery_d':'Contrôles, matériaux et typographie réunis ; page Apparence et contrôles de diagnostic ajoutés aux Paramètres Fluent.',
  'welcome_body_v36a5':'Installation terminée. 36.0 Alpha 5 : réécriture WinUI et Icon Pack 2.0.',
  'app_winui':'Galerie WinUI','app_icongallery':'Icon Pack 2.0','set_winui':'Apparence et icônes',
  'v36a5_winui_sub':'Exemples de contrôles, matériaux et typographie WinUI 2.0.','v36a5_tab_controls':'Contrôles','v36a5_tab_materials':'Matériaux','v36a5_tab_typography':'Typographie',
  'v36a5_buttons':'Boutons','v36a5_primary':'Primaire','v36a5_secondary':'Secondaire','v36a5_subtle':'Léger','v36a5_inputs':'Champs','v36a5_input_ph':'Saisissez du texte','v36a5_switch':'Interrupteur','v36a5_progress':'Progression',
  'v36a5_infobar':'Barre d’information','v36a5_infobar_d':'Une barre d’information WinUI utilise un fond peu contrasté et une bordure d’accent pour les messages non bloquants.',
  'v36a5_mica_d':'Matériau opaque teinté depuis le fond d’écran.','v36a5_acrylic_d':'Fond translucide avec flou.','v36a5_card_d':'Conteneur avec bordure et ombre.','v36a5_demo':'Démo',
  'v36a5_gallery_sub':'Rechercher, prévisualiser et copier des icônes vectorielles cohérentes.','v36a5_icon_search':'Rechercher une icône','v36a5_size':'Taille','v36a5_copied':'SVG copié',
  'v36a5_set_winui':'Réécriture WinUI','v36a5_set_winui_d':'Utiliser les nouveaux coins, matériaux acryliques et styles de contrôles.','v36a5_set_icons':'Icon Pack 2.0','v36a5_set_icons_d':'Utiliser partout le nouveau jeu d’icônes vectorielles.',
  'v36a5_link_showcase_d':'Ouvrir la galerie de contrôles WinUI.','v36a5_link_gallery_d':'Ouvrir la galerie Icon Pack 2.0.','v36a5_c_winui':'Galerie WinUI','v36a5_c_icons':'Icon Pack 2.0'},
 'de-DE': {
  'version_v36a5':'36.0 α5','wn36a5_title':'Neuigkeiten in 36.0 Alpha 5','wn_desc36a5':'WinUI-Neugestaltung und Icon Pack 2.0: konsistente Ecken, Materialien, Steuerelemente und ein vollständiger Vektor-Icon-Satz.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0visuelles System','wn36a5_ui_d':'Fenster, Taskleiste, Start und Benachrichtigungen nutzen einheitliche Rundungen und Acryl-Materialien.',
  'wn36a5_icons':'Icon Pack 2.0','wn36a5_icons_d':'Ein einheitliches Raster aus VektorIcons für über 50 Apps; Suche, Größenänderung und SVG-Kopie in der Galerie.',
  'wn36a5_gallery':'WinUI-Galerie','wn36a5_gallery_d':'Steuerelemente, Materialien und Typografie an einem Ort; Fluent-Einstellungen erhalten eine Seite „Darstellung“ und Diagnoseprüfungen.',
  'welcome_body_v36a5':'Installation abgeschlossen. 36.0 Alpha 5: WinUI-Neugestaltung und Icon Pack 2.0.',
  'app_winui':'WinUI-Galerie','app_icongallery':'Icon Pack 2.0','set_winui':'Darstellung und Icons',
  'v36a5_winui_sub':'WinUI 2.0-Beispiele für Steuerelemente, Materialien und Typografie.','v36a5_tab_controls':'Steuerelemente','v36a5_tab_materials':'Materialien','v36a5_tab_typography':'Typografie',
  'v36a5_buttons':'Schaltflächen','v36a5_primary':'Primär','v36a5_secondary':'Sekundär','v36a5_subtle':'Leicht','v36a5_inputs':'Eingaben','v36a5_input_ph':'Text eingeben','v36a5_switch':'Schalter','v36a5_progress':'Fortschritt',
  'v36a5_infobar':'Infoleiste','v36a5_infobar_d':'Eine WinUI-Infoleiste nutzt einen kontrastarmen Hintergrund und Akzentrahmen für nicht blockierende Meldungen.',
  'v36a5_mica_d':'Deckendes Material, gefärbt vom Desktop-Hintergrund.','v36a5_acrylic_d':'Transluzenter Hintergrund mit Weichzeichnung.','v36a5_card_d':'Container Oberfläche mit Rahmen und Schatten.','v36a5_demo':'Demo',
  'v36a5_gallery_sub':'Einheitliche Vektor-Icons suchen, anzeigen und kopieren.','v36a5_icon_search':'Icon-Name suchen','v36a5_size':'Größe','v36a5_copied':'SVG kopiert',
  'v36a5_set_winui':'WinUI-Neugestaltung','v36a5_set_winui_d':'Neue Ecken, Acryl-Materialien und Steuerelementstile verwenden.','v36a5_set_icons':'Icon Pack 2.0','v36a5_set_icons_d':'Das neue einheitliche Vektor-Icon-Set überall verwenden.',
  'v36a5_link_showcase_d':'WinUI-Steuerelementgalerie öffnen.','v36a5_link_gallery_d':'Icon-Pack-2.0-Galerie öffnen.','v36a5_c_winui':'WinUI-Galerie','v36a5_c_icons':'Icon Pack 2.0'},
 'es-ES': {
  'version_v36a5':'36.0 α5','wn36a5_title':'Novedades de 36.0 Alpha 5','wn_desc36a5':'Reescritura visual WinUI e Icon Pack 2.0: esquinas, materiales y controles coherentes, además de un conjunto completo de iconos vectoriales.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'Sistema visual WinUI 2.0','wn36a5_ui_d':'Ventanas, barra de tareas, Inicio y notificaciones usan esquinas redondeadas y materiales acrílicos coherentes.',
  'wn36a5_icons':'Icon Pack 2.0','wn36a5_icons_d':'Una cuadrícula unificada de iconos vectoriales cubre más de 50 apps; busca, ajusta el tamaño y copia el SVG desde la galería.',
  'wn36a5_gallery':'Galería WinUI','wn36a5_gallery_d':'Controles, materiales y tipografía en un solo lugar; Ajustes Fluent incorpora una página de Apariencia y comprobaciones.',
  'welcome_body_v36a5':'Instalación completada. 36.0 Alpha 5: reescritura WinUI e Icon Pack 2.0.',
  'app_winui':'Galería WinUI','app_icongallery':'Icon Pack 2.0','set_winui':'Apariencia e iconos',
  'v36a5_winui_sub':'Ejemplos de controles, materiales y tipografía de WinUI 2.0.','v36a5_tab_controls':'Controles','v36a5_tab_materials':'Materiales','v36a5_tab_typography':'Tipografía',
  'v36a5_buttons':'Botones','v36a5_primary':'Primario','v36a5_secondary':'Secundario','v36a5_subtle':'Suave','v36a5_inputs':'Entradas','v36a5_input_ph':'Escribe algo','v36a5_switch':'Interruptor','v36a5_progress':'Progreso',
  'v36a5_infobar':'Barra de información','v36a5_infobar_d':'Una barra de información WinUI usa un fondo de bajo contraste y un borde de acento para mensajes no bloqueantes.',
  'v36a5_mica_d':'Material opaco teñido desde el fondo de escritorio.','v36a5_acrylic_d':'Fondo translúcido con desenfoque.','v36a5_card_d':'Contenedor con borde y sombra.','v36a5_demo':'Demo',
  'v36a5_gallery_sub':'Busca, previsualiza y copia iconos vectoriales con estilo coherente.','v36a5_icon_search':'Buscar icono','v36a5_size':'Tamaño','v36a5_copied':'SVG copiado',
  'v36a5_set_winui':'Reescritura WinUI','v36a5_set_winui_d':'Usar nuevas esquinas, materiales acrílicos y estilos de control.','v36a5_set_icons':'Icon Pack 2.0','v36a5_set_icons_d':'Usar el nuevo conjunto de iconos vectoriales en todas partes.',
  'v36a5_link_showcase_d':'Abrir la galería de controles WinUI.','v36a5_link_gallery_d':'Abrir la galería Icon Pack 2.0.','v36a5_c_winui':'Galería WinUI','v36a5_c_icons':'Icon Pack 2.0'},
 'pt-BR': {
  'version_v36a5':'36.0 α5','wn36a5_title':'Novidades do 36.0 Alpha 5','wn_desc36a5':'Reescrita visual WinUI e Icon Pack 2.0: cantos, materiais e controles consistentes, além de um conjunto completo de ícones vetoriais.',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'Sistema visual WinUI 2.0','wn36a5_ui_d':'Janelas, barra de tarefas, Início e notificações usam cantos arredondados e materiais acrílicos consistentes.',
  'wn36a5_icons':'Icon Pack 2.0','wn36a5_icons_d':'Uma grade unificada de ícones vetoriais cobre mais de 50 apps; pesquise, redimensione e copie o SVG na galeria.',
  'wn36a5_gallery':'Galeria WinUI','wn36a5_gallery_d':'Controles, materiais e tipografia em um só lugar; Configurações Fluent ganha página de Aparência e verificações.',
  'welcome_body_v36a5':'Instalação concluída. 36.0 Alpha 5: reescrita WinUI e Icon Pack 2.0.',
  'app_winui':'Galeria WinUI','app_icongallery':'Icon Pack 2.0','set_winui':'Aparência e ícones',
  'v36a5_winui_sub':'Exemplos de controles, materiais e tipografia do WinUI 2.0.','v36a5_tab_controls':'Controles','v36a5_tab_materials':'Materiais','v36a5_tab_typography':'Tipografia',
  'v36a5_buttons':'Botões','v36a5_primary':'Primário','v36a5_secondary':'Secundário','v36a5_subtle':'Leve','v36a5_inputs':'Entradas','v36a5_input_ph':'Digite algo','v36a5_switch':'Alternar','v36a5_progress':'Progresso',
  'v36a5_infobar':'Barra de informações','v36a5_infobar_d':'Uma barra de informações WinUI usa fundo de baixo contraste e borda de destaque para mensagens não bloqueantes.',
  'v36a5_mica_d':'Material opaco tingido pelo papel de parede.','v36a5_acrylic_d':'Fundo translúcido com desfoque.','v36a5_card_d':'Contêiner com borda e sombra.','v36a5_demo':'Demonstração',
  'v36a5_gallery_sub':'Pesquise, visualize e copie ícones vetoriais com estilo consistente.','v36a5_icon_search':'Pesquisar ícone','v36a5_size':'Tamanho','v36a5_copied':'SVG copiado',
  'v36a5_set_winui':'Reescrita WinUI','v36a5_set_winui_d':'Usar novos cantos, materiais acrílicos e estilos de controle.','v36a5_set_icons':'Icon Pack 2.0','v36a5_set_icons_d':'Usar o novo conjunto de ícones vetoriais em todo lugar.',
  'v36a5_link_showcase_d':'Abrir a galeria de controles WinUI.','v36a5_link_gallery_d':'Abrir a galeria Icon Pack 2.0.','v36a5_c_winui':'Galeria WinUI','v36a5_c_icons':'Icon Pack 2.0'},
 'zh-HK': {
  'version_v36a5':'36.0 α5','wn36a5_title':'36.0 Alpha 5 有咩新功能','wn_desc36a5':'WinUI 視覺重寫同圖示包 2.0：更統一嘅圓角、材質、控制項同全套向量圖示。',
  'wn_v36a5':'WINUI REWRITE','wn36a5_ui':'WinUI 2.0 視覺系統','wn36a5_ui_d':'視窗、工作列、開始功能表同通知中心採用統一圓角、壓克力材質同新互動回饋。',
  'wn36a5_icons':'圖示包 2.0','wn36a5_icons_d':'統一網格嘅向量圖示涵蓋 50+ 應用程式，可喺圖示畫廊搜尋、調整大小同複製 SVG。',
  'wn36a5_gallery':'WinUI 畫廊','wn36a5_gallery_d':'控制項、材質同字型範例集中展示；Fluent 設定新增外觀頁同診斷檢查。',
  'welcome_body_v36a5':'安裝已完成。36.0 Alpha 5：WinUI 重寫同圖示包 2.0。',
  'app_winui':'WinUI 畫廊','app_icongallery':'圖示包 2.0','set_winui':'外觀與圖示',
  'v36a5_winui_sub':'WinUI 2.0 控制項、材質同字型範例。','v36a5_tab_controls':'控制項','v36a5_tab_materials':'材質','v36a5_tab_typography':'字型',
  'v36a5_buttons':'按鈕','v36a5_primary':'主要','v36a5_secondary':'次要','v36a5_subtle':'輕量','v36a5_inputs':'輸入','v36a5_input_ph':'輸入文字','v36a5_switch':'開關','v36a5_progress':'進度',
  'v36a5_infobar':'資訊列','v36a5_infobar_d':'WinUI 資訊列用低對比背景同強調色框線顯示非阻斷提示。',
  'v36a5_mica_d':'由桌面桌布取色嘅不透明材質。','v36a5_acrylic_d':'半透明背景加模糊材質。','v36a5_card_d':'有框線同陰影嘅容器表面。','v36a5_demo':'示範',
  'v36a5_gallery_sub':'搜尋、預覽同複製統一風格嘅向量圖示。','v36a5_icon_search':'搜尋圖示名稱','v36a5_size':'尺寸','v36a5_copied':'已複製 SVG',
  'v36a5_set_winui':'WinUI 重寫','v36a5_set_winui_d':'使用新圓角、壓克力材質同控制項樣式。','v36a5_set_icons':'圖示包 2.0','v36a5_set_icons_d':'全面使用新版統一向量圖示。',
  'v36a5_link_showcase_d':'開啟 WinUI 控制項畫廊。','v36a5_link_gallery_d':'開啟圖示包 2.0 畫廊。','v36a5_c_winui':'WinUI 畫廊','v36a5_c_icons':'圖示包 2.0'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36a5_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
