# -*- coding: utf-8 -*-
"""v33.0 二阶段本地化：六种新语言的真实右键菜单词条。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

LOCAL = {
    'fr-FR': {
        'version_v33': '33.0', 'wn33_title': 'Nouveautés de 33.0', 'wn_desc33': '33.0 rend l’interface plus proche du vrai Windows 11 : menus contextuels et comportement réel de la barre des tâches et de la fenêtre.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Menus contextuels Windows 11', 'wn33_menus_d': 'Le bureau prend en charge Affichage, Trier, Nouveau, Actualiser et Personnaliser ; la barre des tâches prend en charge Paramètres, Gestionnaire des tâches, verrouillage et Afficher le bureau.',
        'wn33_snap': 'Vrai comportement de maximisation', 'wn33_snap_d': 'Survoler le bouton Agrandir affiche les dispositions d’aimantation ; un clic maximise réellement la fenêtre.',
        'welcome_body_v33': 'Installation terminée. 33.0 ajoute les menus contextuels Windows 11 et le vrai comportement d’agrandissement/aimantation.',
        'v33_desktop': 'Bureau', 'v33_view': 'Affichage', 'v33_sort': 'Trier par', 'v33_new': 'Nouveau', 'v33_large': 'Grandes icônes', 'v33_medium': 'Icônes moyennes', 'v33_small': 'Petites icônes',
        'v33_name': 'Nom', 'v33_type': 'Type', 'v33_size': 'Taille', 'v33_folder': 'Dossier', 'v33_text': 'Document texte', 'v33_refresh': 'Actualiser',
        'v33_display_settings': 'Paramètres d’affichage', 'v33_taskbar': 'Barre des tâches', 'v33_taskbar_settings': 'Paramètres de la barre des tâches',
        'v33_lock': 'Verrouiller la barre des tâches', 'v33_unlock': 'Déverrouiller la barre des tâches', 'v33_show_desktop': 'Afficher le bureau', 'v33_refreshed': 'Bureau actualisé',
        'act_desktop_menu': 'Ouvrir le menu du bureau', 'act_taskbar_menu': 'Ouvrir le menu de la barre des tâches',
    },
    'de-DE': {
        'version_v33': '33.0', 'wn33_title': 'Neuigkeiten in 33.0', 'wn_desc33': '33.0 macht die Oberfläche echter: Kontextmenüs und authentisches Maximieren and Snap-Verhalten.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11-Kontextmenüs', 'wn33_menus_d': 'Desktop unterstützt Ansicht, Sortieren, Neu, Aktualisieren und Personalisieren; Taskleiste unterstützt Einstellungen, Task-Manager, Sperren und Desktop anzeigen.',
        'wn33_snap': 'Echtes Maximierungsverhalten', 'wn33_snap_d': 'Beim Überfahren der Maximieren-Schaltfläche erscheinen Snap-Layouts; ein Klick maximiert das Fenster wirklich.',
        'welcome_body_v33': 'Installation abgeschlossen. 33.0 bringt Windows 11-Kontextmenüs und echtes Maximieren/Snap.',
        'v33_desktop': 'Desktop', 'v33_view': 'Ansicht', 'v33_sort': 'Sortieren nach', 'v33_new': 'Neu', 'v33_large': 'Große Symbole', 'v33_medium': 'Mittlere Symbole', 'v33_small': 'Kleine Symbole',
        'v33_name': 'Name', 'v33_type': 'Typ', 'v33_size': 'Größe', 'v33_folder': 'Ordner', 'v33_text': 'Textdokument', 'v33_refresh': 'Aktualisieren',
        'v33_display_settings': 'Anzeigeeinstellungen', 'v33_taskbar': 'Taskleiste', 'v33_taskbar_settings': 'Taskleisteneinstellungen',
        'v33_lock': 'Taskleiste sperren', 'v33_unlock': 'Taskleiste entsperren', 'v33_show_desktop': 'Desktop anzeigen', 'v33_refreshed': 'Desktop aktualisiert',
        'act_desktop_menu': 'Desktop-Kontextmenü öffnen', 'act_taskbar_menu': 'Taskleisten-Kontextmenü öffnen',
    },
    'es-ES': {
        'version_v33': '33.0', 'wn33_title': 'Novedades de 33.0', 'wn_desc33': '33.0 hace que la interfaz se comporte como el verdadero Windows 11: menús contextuales y maximación real.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Menús contextuales de Windows 11', 'wn33_menus_d': 'El escritorio admite Ver, Ordenar por, Nuevo, Actualizar y Personalizar; la barra admite Ajustes, Administrador de tareas, bloqueo y Mostrar escritorio.',
        'wn33_snap': 'Maximización real', 'wn33_snap_d': 'Al pasar por el botón Maximizar se muestran los diseños de ajuste; al hacer clic se maximiza de verdad la ventana.',
        'welcome_body_v33': 'Instalación completada. 33.0 añade menús contextuales de Windows 11 y maximización/ajuste reales.',
        'v33_desktop': 'Escritorio', 'v33_view': 'Ver', 'v33_sort': 'Ordenar por', 'v33_new': 'Nuevo', 'v33_large': 'Iconos grandes', 'v33_medium': 'Iconos medianos', 'v33_small': 'Iconos pequeños',
        'v33_name': 'Nombre', 'v33_type': 'Tipo', 'v33_size': 'Tamaño', 'v33_folder': 'Carpeta', 'v33_text': 'Documento de texto', 'v33_refresh': 'Actualizar',
        'v33_display_settings': 'Ajustes de pantalla', 'v33_taskbar': 'Barra de tareas', 'v33_taskbar_settings': 'Ajustes de la barra de tareas',
        'v33_lock': 'Bloquear la barra de tareas', 'v33_unlock': 'Desbloquear la barra de tareas', 'v33_show_desktop': 'Mostrar escritorio', 'v33_refreshed': 'Escritorio actualizado',
        'act_desktop_menu': 'Abrir menú del escritorio', 'act_taskbar_menu': 'Abrir menú de la barra de tareas',
    },
    'pt-BR': {
        'version_v33': '33.0', 'wn33_title': 'Novidades do 33.0', 'wn_desc33': '33.0 deixa a interface mais parecida com o Windows 11 real: menus de contexto e maximização real.',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Menus de contexto do Windows 11', 'wn33_menus_d': 'A área de trabalho aceita Exibir, Classificar, Novo, Atualizar e Personalizar; a barra aceita Configurações, Gerenciador de Tarefas, bloqueio e Mostrar área de trabalho.',
        'wn33_snap': 'Maximização real', 'wn33_snap_d': 'Passar o mouse pelo botão Maximizar mostra os layouts de encaixe; clicar maximiza de verdade a janela.',
        'welcome_body_v33': 'Instalação concluída. 33.0 adiciona menus de contexto do Windows 11 e maximização/encaixe reais.',
        'v33_desktop': 'Área de trabalho', 'v33_view': 'Exibir', 'v33_sort': 'Classificar por', 'v33_new': 'Novo', 'v33_large': 'Ícones grandes', 'v33_medium': 'Ícones médios', 'v33_small': 'Ícones pequenos',
        'v33_name': 'Nome', 'v33_type': 'Tipo', 'v33_size': 'Tamanho', 'v33_folder': 'Pasta', 'v33_text': 'Documento de texto', 'v33_refresh': 'Atualizar',
        'v33_display_settings': 'Configurações de exibição', 'v33_taskbar': 'Barra de tarefas', 'v33_taskbar_settings': 'Configurações da barra de tarefas',
        'v33_lock': 'Bloquear a barra de tarefas', 'v33_unlock': 'Desbloquear a barra de tarefas', 'v33_show_desktop': 'Mostrar área de trabalho', 'v33_refreshed': 'Área de trabalho atualizada',
        'act_desktop_menu': 'Abrir menu da área de trabalho', 'act_taskbar_menu': 'Abrir menu da barra de tarefas',
    },
    'zh-HK': {
        'version_v33': '33.0', 'wn33_title': '33.0 有咩新功能', 'wn_desc33': '33.0 令外殼更似真實 Windows 11：桌面同工作列右鍵選單，同最大化按鈕嘅真實貼靠行為。',
        'wn_v33': 'ACT LIKE REAL', 'wn33_menus': 'Windows 11 右鍵選單', 'wn33_menus_d': '桌面支援檢視、排序、新增、重新整理同個人化；工作列支援工作列設定、工作管理員、鎖定同顯示桌面。',
        'wn33_snap': '真實嘅最大化行為', 'wn33_snap_d': '游標移到最大化按鈕會顯示貼靠配置，按下就真正最大化視窗，同 Windows 11 一致。',
        'welcome_body_v33': '安裝已完成。33.0 帶來 Windows 11 右鍵選單同真實嘅最大化／貼靠行為。',
        'v33_desktop': '桌面', 'v33_view': '檢視', 'v33_sort': '排序方式', 'v33_new': '新增', 'v33_large': '大型圖示', 'v33_medium': '中型圖示', 'v33_small': '小型圖示',
        'v33_name': '名稱', 'v33_type': '類型', 'v33_size': '大小', 'v33_folder': '資料夾', 'v33_text': '文字文件', 'v33_refresh': '重新整理',
        'v33_display_settings': '顯示設定', 'v33_taskbar': '工作列', 'v33_taskbar_settings': '工作列設定',
        'v33_lock': '鎖定工作列', 'v33_unlock': '解除鎖定工作列', 'v33_show_desktop': '顯示桌面', 'v33_refreshed': '桌面已重新整理',
        'act_desktop_menu': '開啟桌面右鍵選單', 'act_taskbar_menu': '開啟工作列右鍵選單',
    },
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v33_locales import V33
    cur = read('en-GB')
    cur.update({k: v for k, v in V33['en-US'].items() if k in cur})
    cur.update({'v33_large': 'Large icons', 'v33_taskbar_settings': 'Taskbar settings'})
    write('en-GB', cur)
    for code in ['fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        cur = read(code)
        cur.update({k: v for k, v in LOCAL[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
