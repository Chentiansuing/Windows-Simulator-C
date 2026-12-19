# -*- coding: utf-8 -*-
"""36.0 Alpha 1 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36':'36.0 α1','wn36_title':'Nouveautés de 36.0 Alpha 1','wn_desc36':'36.0 Alpha 1 : base multitâche — gestion des espaces de travail, Snap Lab et groupes de fenêtres.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'Gestion des espaces de travail','wn36_work_d':'Renommer les bureaux virtuels, voir le nombre de fenêtres, changer de bureau et déplacer des fenêtres.',
  'wn36_snap':'Snap Lab','wn36_snap_d':'Six modèles pour ancrer la fenêtre à gauche, à droite ou dans un quadrant.',
  'wn36_groups':'Groupes de fenêtres','wn36_groups_d':'Coder les fenêtres par couleur, afficher la couleur dans la barre de titre et réduire/restaurer par groupe.',
  'welcome_body_v36':'Installation terminée. 36.0 Alpha 1 : espaces de travail, Snap Lab et groupes de fenêtres.',
  'app_workspaces':'Espaces de travail','app_snaplab':'Snap Lab','app_windowgroups':'Groupes de fenêtres','set_workspace':'Espaces de travail et multitâche',
  'v36_work_sub':'Gérer les bureaux virtuels et les fenêtres du bureau actuel.','v36_desk':'Bureau {n}','v36_windows':'fenêtres','v36_add_desk':'Nouveau bureau','v36_switch':'Changer','v36_close':'Fermer','v36_rename':'Renommer le bureau',
  'v36_move_windows':'Déplacer les fenêtres du bureau actuel','v36_focus':'Focus','v36_no_windows':'Aucune fenêtre sur le bureau actuel.',
  'v36_snap_sub':'Ancrer la fenêtre actuelle selon les modèles courants.','v36_left':'Moitié gauche','v36_right':'Moitié droite','v36_tl':'Haut gauche','v36_tr':'Haut droite','v36_bl':'Bas gauche','v36_br':'Bas droite','v36_snap_hint':'Choisissez un modèle : la fenêtre active est ancrée immédiatement.',
  'v36_group_sub':'Grouper les fenêtres par couleur et agir en lot.','v36_none':'Aucun','v36_blue':'Bleu','v36_green':'Vert','v36_purple':'Violet','v36_orange':'Orange','v36_hide':'Réduire le groupe','v36_show_all':'Tout afficher',
  'v36_link_work_d':'Gérer les espaces de travail et les bureaux virtuels.','v36_link_snap_d':'Ouvrir le sélecteur de modèles d’ancrage.','v36_link_groups_d':'Ouvrir la gestion des groupes de fenêtres.',
  'v36_c_work':'Gestion des espaces','v36_c_snap':'Snap Lab','v36_c_groups':'Groupes de fenêtres'},
 'de-DE': {
  'version_v36':'36.0 α1','wn36_title':'Neuigkeiten in 36.0 Alpha 1','wn_desc36':'36.0 Alpha 1: Multitasking-Basis — Arbeitsbereich-Verwaltung, Snap Lab und Fenstergruppen.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'Arbeitsbereich-Verwaltung','wn36_work_d':'Virtuelle Desktops umbenennen, Fensteranzahl anzeigen, Desktops wechseln und Fenster verschieben.',
  'wn36_snap':'Snap Lab','wn36_snap_d':'Sechs Layouts zum Anordnen des aktuellen Fensters links, rechts oder in einer Ecke.',
  'wn36_groups':'Fenstergruppen','wn36_groups_d':'Fenster farblich gruppieren, Farbe in der Titelleiste anzeigen und gruppenweise minimieren oder wiederherstellen.',
  'welcome_body_v36':'Installation abgeschlossen. 36.0 Alpha 1: Arbeitsbereiche, Snap Lab und Fenstergruppen.',
  'app_workspaces':'Arbeitsbereiche','app_snaplab':'Snap Lab','app_windowgroups':'Fenstergruppen','set_workspace':'Arbeitsbereiche und Multitasking',
  'v36_work_sub':'Virtuelle Desktops und Fenster des aktuellen Desktops verwalten.','v36_desk':'Desktop {n}','v36_windows':'Fenster','v36_add_desk':'Neuer Desktop','v36_switch':'Wechseln','v36_close':'Schließen','v36_rename':'Desktop umbenennen',
  'v36_move_windows':'Fenster des aktuellen Desktops verschieben','v36_focus':'Fokus','v36_no_windows':'Keine Fenster auf dem aktuellen Desktop.',
  'v36_snap_sub':'Aktuelles Fenster an gängigen Layouts ausrichten.','v36_left':'Linke Hälfte','v36_right':'Rechte Hälfte','v36_tl':'Oben links','v36_tr':'Oben rechts','v36_bl':'Unten links','v36_br':'Unten rechts','v36_snap_hint':'Layout wählen — das fokussierte Fenster wird sofort angepasst.',
  'v36_group_sub':'Fenster farblich gruppieren und gemeinsam bearbeiten.','v36_none':'Keine','v36_blue':'Blau','v36_green':'Grün','v36_purple':'Violett','v36_orange':'Orange','v36_hide':'Gruppe minimieren','v36_show_all':'Alle anzeigen',
  'v36_link_work_d':'Arbeitsbereiche und virtuelle Desktops verwalten.','v36_link_snap_d':'Snap-Layout-Auswahl öffnen.','v36_link_groups_d':'Fenstergruppen-Verwaltung öffnen.',
  'v36_c_work':'Arbeitsbereich-Verwaltung','v36_c_snap':'Snap Lab','v36_c_groups':'Fenstergruppen'},
 'es-ES': {
  'version_v36':'36.0 α1','wn36_title':'Novedades de 36.0 Alpha 1','wn_desc36':'36.0 Alpha 1: base de multitarea — gestión de espacios de trabajo, Snap Lab y grupos de ventanas.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'Gestión de espacios de trabajo','wn36_work_d':'Renombrar escritorios virtuales, ver el número de ventanas, cambiar de escritorio y mover ventanas.',
  'wn36_snap':'Snap Lab','wn36_snap_d':'Seis diseños para ajustar la ventana a la izquierda, derecha o una esquina.',
  'wn36_groups':'Grupos de ventanas','wn36_groups_d':'Agrupar ventanas por color, mostrar el color en la barra de título y minimizar o restaurar por grupo.',
  'welcome_body_v36':'Instalación completada. 36.0 Alpha 1: espacios de trabajo, Snap Lab y grupos de ventanas.',
  'app_workspaces':'Espacios de trabajo','app_snaplab':'Snap Lab','app_windowgroups':'Grupos de ventanas','set_workspace':'Espacios de trabajo y multitarea',
  'v36_work_sub':'Gestionar escritorios virtuales y ventanas del escritorio actual.','v36_desk':'Escritorio {n}','v36_windows':'ventanas','v36_add_desk':'Nuevo escritorio','v36_switch':'Cambiar','v36_close':'Cerrar','v36_rename':'Renombrar escritorio',
  'v36_move_windows':'Mover ventanas del escritorio actual','v36_focus':'Enfocar','v36_no_windows':'No hay ventanas en el escritorio actual.',
  'v36_snap_sub':'Ajustar la ventana actual a diseños comunes.','v36_left':'Mitad izquierda','v36_right':'Mitad derecha','v36_tl':'Superior izquierda','v36_tr':'Superior derecha','v36_bl':'Inferior izquierda','v36_br':'Inferior derecha','v36_snap_hint':'Elige un diseño y la ventana enfocada se ajusta al instante.',
  'v36_group_sub':'Agrupar ventanas por color y actuar en conjunto.','v36_none':'Ninguno','v36_blue':'Azul','v36_green':'Verde','v36_purple':'Morado','v36_orange':'Naranja','v36_hide':'Minimizar grupo','v36_show_all':'Mostrar todo',
  'v36_link_work_d':'Gestionar espacios y escritorios virtuales.','v36_link_snap_d':'Abrir el selector de diseños de ajuste.','v36_link_groups_d':'Abrir la gestión de grupos de ventanas.',
  'v36_c_work':'Gestión de espacios','v36_c_snap':'Snap Lab','v36_c_groups':'Grupos de ventanas'},
 'pt-BR': {
  'version_v36':'36.0 α1','wn36_title':'Novidades do 36.0 Alpha 1','wn_desc36':'36.0 Alpha 1: base de multitarefa — gerenciamento de workspaces, Snap Lab e grupos de janelas.',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'Gerenciamento de workspaces','wn36_work_d':'Renomear desktops virtuais, ver contagem de janelas, trocar de desktop e mover janelas.',
  'wn36_snap':'Snap Lab','wn36_snap_d':'Seis layouts para encaixar a janela atual à esquerda, direita ou em um quadrante.',
  'wn36_groups':'Grupos de janelas','wn36_groups_d':'Agrupar janelas por cor, mostrar a cor na barra de título e minimizar ou restaurar por grupo.',
  'welcome_body_v36':'Instalação concluída. 36.0 Alpha 1: workspaces, Snap Lab e grupos de janelas.',
  'app_workspaces':'Workspaces','app_snaplab':'Snap Lab','app_windowgroups':'Grupos de janelas','set_workspace':'Workspaces e multitarefa',
  'v36_work_sub':'Gerenciar desktops virtuais e janelas do desktop atual.','v36_desk':'Desktop {n}','v36_windows':'janelas','v36_add_desk':'Novo desktop','v36_switch':'Trocar','v36_close':'Fechar','v36_rename':'Renomear desktop',
  'v36_move_windows':'Mover janelas do desktop atual','v36_focus':'Focar','v36_no_windows':'Nenhuma janela no desktop atual.',
  'v36_snap_sub':'Encaixar a janela atual em layouts comuns.','v36_left':'Metade esquerda','v36_right':'Metade direita','v36_tl':'Superior esquerdo','v36_tr':'Superior direito','v36_bl':'Inferior esquerdo','v36_br':'Inferior direito','v36_snap_hint':'Escolha um layout e a janela em foco é encaixada imediatamente.',
  'v36_group_sub':'Agrupar janelas por cor e agir em conjunto.','v36_none':'Nenhum','v36_blue':'Azul','v36_green':'Verde','v36_purple':'Roxo','v36_orange':'Laranja','v36_hide':'Minimizar grupo','v36_show_all':'Mostrar tudo',
  'v36_link_work_d':'Gerenciar workspaces e desktops virtuais.','v36_link_snap_d':'Abrir o seletor de layouts de encaixe.','v36_link_groups_d':'Abrir o gerenciamento de grupos de janelas.',
  'v36_c_work':'Gerenciamento de workspaces','v36_c_snap':'Snap Lab','v36_c_groups':'Grupos de janelas'},
 'zh-HK': {
  'version_v36':'36.0 α1','wn36_title':'36.0 Alpha 1 有咩新功能','wn_desc36':'36.0 Alpha 1 多工基礎版：工作區管理、貼靠實驗室與視窗分組。',
  'wn_v36':'MULTITASKING FOUNDATION','wn36_work':'工作區管理','wn36_work_d':'重新命名虛擬桌面、檢視視窗數量、切換桌面並把視窗移動到其他桌面。',
  'wn36_snap':'貼靠實驗室','wn36_snap_d':'用六種配置卡片把目前視窗貼靠到左、右或四個象限。',
  'wn36_groups':'視窗分組','wn36_groups_d':'為視窗設定色彩分組，標題列顯示分組色彩，並依分組最小化或還原。',
  'welcome_body_v36':'安裝已完成。36.0 Alpha 1 多工基礎版：工作區、貼靠實驗室與視窗分組。',
  'app_workspaces':'工作區','app_snaplab':'貼靠實驗室','app_windowgroups':'視窗分組','set_workspace':'工作區與多工',
  'v36_work_sub':'管理虛擬桌面與目前桌面上的視窗。','v36_desk':'桌面 {n}','v36_windows':'個視窗','v36_add_desk':'新增桌面','v36_switch':'切換','v36_close':'關閉','v36_rename':'重新命名桌面',
  'v36_move_windows':'移動目前桌面的視窗','v36_focus':'聚焦','v36_no_windows':'目前桌面沒有視窗。',
  'v36_snap_sub':'把目前視窗貼靠到常用配置。','v36_left':'左半螢幕','v36_right':'右半螢幕','v36_tl':'左上','v36_tr':'右上','v36_bl':'左下','v36_br':'右下','v36_snap_hint':'選擇配置後，目前聚焦嘅視窗會即時貼靠。',
  'v36_group_sub':'依色彩分組視窗並批次操作。','v36_none':'無','v36_blue':'藍色','v36_green':'綠色','v36_purple':'紫色','v36_orange':'橙色','v36_hide':'依分組最小化','v36_show_all':'顯示全部',
  'v36_link_work_d':'管理工作區與虛擬桌面。','v36_link_snap_d':'開啟貼靠配置實驗室。','v36_link_groups_d':'開啟視窗分組管理。',
  'v36_c_work':'工作區管理','v36_c_snap':'貼靠實驗室','v36_c_groups':'視窗分組'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
