# -*- coding: utf-8 -*-
"""34.0 Beta 2 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v34b2':'34.0 β2','wn34b2_title':'Nouveautés de 34.0 Beta 2','wn_desc34b2':'34.0 Beta 2 : Paramètres entièrement reconstruits avec Fluent UI 3.0 pour une meilleure ergonomie.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'Paramètres entièrement reconstruits','wn34b2_rebuild_d':'Ancienne navigation, cartes et gestion d’événements supprimées. Nouvelle barre de commandes, recherche, volet de navigation et cartes Fluent créés de zéro.',
  'wn34b2_usability':'Plus facile à utiliser','wn34b2_usability_d':'Recherche, segments, interrupteurs, curseurs et palettes partagent la même interaction. Chaque modification s’applique sur place, sans changement de page.',
  'welcome_body_v34b2':'Installation terminée. 34.0 Beta 2 : Paramètres entièrement réécrits avec Fluent UI 3.0.',
  'v34b2_search_ph':'Rechercher un paramètre','v34b2_general':'Général','v34b2_appearance':'Apparence','v34b2_colors':'Couleurs','v34b2_privacy_group':'Confidentialité et sécurité','v34b2_updates_group':'Mises à jour','v34b2_about_group':'À propos',
  'v34b2_applied':'Appliqué','v34b2_no_results':'Aucun paramètre correspondant','v34b2_open':'Ouvrir',
  'v34b2_theme_mode':'Mode thème','v34b2_theme_desc':'Choisissez une apparence claire ou sombre.','v34b2_shell':'Style du shell','v34b2_shell_desc':'Basculez entre le shell Windows 11 et flottant.',
  'v34b2_density':'Densité de l’interface','v34b2_density_desc':'Ajustez la compacité des éléments.','v34b2_transparency':'Effets de transparence','v34b2_transparency_d':'Activer les matériaux translucides pour les fenêtres et la barre des tâches.',
  'v34b2_effects_row':'Effets d’animation','v34b2_effects_d':'Désactivez pour réduire les animations et dégradés.','v34b2_material':'Matériau Aero','v34b2_material_d':'Choisissez le matériau des fenêtres et du shell.',
  'v34b2_depth':'Profondeur des fenêtres','v34b2_depth_d':'Ajustez l’ombre et la surélévation.','v34b2_tint':'Teinte d’accent','v34b2_tint_d':'Ajustez l’intensité de l’accent dans les matériaux Aero.',
  'v34b2_accent':'Couleur d’accent','v34b2_accent_d':'Choisissez la couleur d’accent du système.','v34b2_wallpaper':'Fond d’écran','v34b2_wallpaper_d':'Choisissez un fond Bloom.',
  'v34b2_aero_link':'Centre Aero','v34b2_aero_link_d':'Ouvrir le panneau complet Aero 3.0.','v34b2_snap':'Aide à l’aimantation','v34b2_snap_d':'Afficher les dispositions au survol du bouton d’agrandissement.',
  'v34b2_tabs_row':'Onglets de l’Explorateur','v34b2_tabs_d':'Ouvrir l’Explorateur pour essayer les onglets.','v34b2_history_row':'Historique des commandes','v34b2_history_d':'Ouvrir la palette pour voir les commandes récentes.',
  'v34b2_diag_row':'Données de diagnostic','v34b2_diag_d':'Autoriser le Centre de diagnostic à vérifier les fonctions.','v34b2_time':'Heure actuelle','v34b2_time_d':'Heure locale affichée par l’horloge système.',
  'v34b2_update_row':'Rechercher des mises à jour','v34b2_update_d':'Voir les informations de build actuelles.','v34b2_build':'Build','v34b2_device':'Nom de l’appareil',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Activer ou désactiver la radio Bluetooth.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'Activer ou désactiver la connexion sans fil.',
  'v34b2_start_apps':'Afficher les applications récentes','v34b2_start_apps_d':'Afficher les applications récemment ajoutées dans le menu Démarrer.','v34b2_sync':'Synchronisation du compte','v34b2_sync_d':'Synchroniser le thème et les préférences avec le compte actuel.'},
 'de-DE': {
  'version_v34b2':'34.0 β2','wn34b2_title':'Neuigkeiten in 34.0 Beta 2','wn_desc34b2':'34.0 Beta 2: Einstellungen mit Fluent UI 3.0 komplett neu geschrieben und deutlich benutzerfreundlicher.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'Vollständig neu gebaute Einstellungen','wn34b2_rebuild_d':'Alte Navigation, Karten und Ereignisbehandlung sind entfernt. Neue Befehlsleiste, Suche, Navigationsbereich und Fluent-Karten von Grund auf.',
  'wn34b2_usability':'Einfacher zu bedienen','wn34b2_usability_d':'Suche, Segmente, Schalter, Regler und Farbfelder nutzen ein einheitliches Modell. Änderungen wirken sofort ohne Seitenwechsel.',
  'welcome_body_v34b2':'Installation abgeschlossen. 34.0 Beta 2: Einstellungen mit Fluent UI 3.0 komplett neu geschrieben.',
  'v34b2_search_ph':'Einstellungen suchen','v34b2_general':'Allgemein','v34b2_appearance':'Darstellung','v34b2_colors':'Farben','v34b2_privacy_group':'Datenschutz und Sicherheit','v34b2_updates_group':'Updates','v34b2_about_group':'Info',
  'v34b2_applied':'Angewendet','v34b2_no_results':'Keine passenden Einstellungen','v34b2_open':'Öffnen',
  'v34b2_theme_mode':'Themenmodus','v34b2_theme_desc':'Helles oder dunkles Design wählen.','v34b2_shell':'Shell-Stil','v34b2_shell_desc':'Zwischen Windows 11 und Floating-Shell wechseln.',
  'v34b2_density':'UI-Dichte','v34b2_density_desc':'Kompaktheit der Oberflächenelemente anpassen.','v34b2_transparency':'Transparenzeffekte','v34b2_transparency_d':'Translucente Materialien für Fenster und Taskleiste aktivieren.',
  'v34b2_effects_row':'Animationseffekte','v34b2_effects_d':'Deaktivieren, um Bewegung und Verläufe zu reduzieren.','v34b2_material':'Aero-Material','v34b2_material_d':'Material für Fenster und Shell wählen.',
  'v34b2_depth':'Fenstertiefe','v34b2_depth_d':'Schatten und Erhebung anpassen.','v34b2_tint':'Akzentfärbung','v34b2_tint_d':'Akzentstärke in Aero-Materialien anpassen.',
  'v34b2_accent':'Akzentfarbe','v34b2_accent_d':'Systemakzentfarbe wählen.','v34b2_wallpaper':'Hintergrundbild','v34b2_wallpaper_d':'Bloom-Hintergrund wählen.',
  'v34b2_aero_link':'Aero-Center','v34b2_aero_link_d':'Vollständiges Aero 3.0-Panel öffnen.','v34b2_snap':'Snap-Hilfe','v34b2_snap_d':'Snap-Layouts beim Hover über Maximieren anzeigen.',
  'v34b2_tabs_row':'Explorer-Tabs','v34b2_tabs_d':'Datei-Explorer öffnen und Tabs ausprobieren.','v34b2_history_row':'Befehlsverlauf','v34b2_history_d':'Befehlspalette mit letzten Befehlen öffnen.',
  'v34b2_diag_row':'Diagnosedaten','v34b2_diag_d':'Diagnose-Center das Prüfen von Funktionen erlauben.','v34b2_time':'Aktuelle Zeit','v34b2_time_d':'Lokale Zeit der Systemuhr.',
  'v34b2_update_row':'Nach Updates suchen','v34b2_update_d':'Aktuelle Build-Informationen anzeigen.','v34b2_build':'Build','v34b2_device':'Gerätename',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Bluetooth-Funkgerät ein- oder ausschalten.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'Drahtlose Verbindung ein- oder ausschalten.',
  'v34b2_start_apps':'Kürzlich hinzugefügte Apps anzeigen','v34b2_start_apps_d':'Kürzlich hinzugefügte Apps im Startmenü anzeigen.','v34b2_sync':'Kontosynchronisierung','v34b2_sync_d':'Design und Einstellungen mit dem aktuellen Konto synchronisieren.'},
 'es-ES': {
  'version_v34b2':'34.0 β2','wn34b2_title':'Novedades de 34.0 Beta 2','wn_desc34b2':'34.0 Beta 2: Ajustes reescritos por completo con Fluent UI 3.0 para mejorar mucho la usabilidad.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'Ajustes completamente reconstruidos','wn34b2_rebuild_d':'La antigua navegación, tarjetas y eventos ya no se usan. Nueva barra de comandos, búsqueda, panel de navegación y tarjetas Fluent desde cero.',
  'wn34b2_usability':'Más fácil de usar','wn34b2_usability_d':'Búsqueda, segmentos, interruptores, deslizadores y muestras comparten una interacción. Los cambios se aplican en el lugar sin saltos de página.',
  'welcome_body_v34b2':'Instalación completada. 34.0 Beta 2: Ajustes reescritos con Fluent UI 3.0.',
  'v34b2_search_ph':'Buscar ajustes','v34b2_general':'General','v34b2_appearance':'Apariencia','v34b2_colors':'Colores','v34b2_privacy_group':'Privacidad y seguridad','v34b2_updates_group':'Actualizaciones','v34b2_about_group':'Acerca de',
  'v34b2_applied':'Aplicado','v34b2_no_results':'No se encontraron ajustes','v34b2_open':'Abrir',
  'v34b2_theme_mode':'Modo de tema','v34b2_theme_desc':'Elige una apariencia clara u oscura.','v34b2_shell':'Estilo de shell','v34b2_shell_desc':'Cambia entre shell Windows 11 y flotante.',
  'v34b2_density':'Densidad de la interfaz','v34b2_density_desc':'Ajusta la compacidad de los elementos.','v34b2_transparency':'Efectos de transparencia','v34b2_transparency_d':'Activar materiales translúcidos para ventanas y barra de tareas.',
  'v34b2_effects_row':'Efectos de animación','v34b2_effects_d':'Desactívalos para reducir movimiento y degradados.','v34b2_material':'Material Aero','v34b2_material_d':'Elige el material de ventanas y shell.',
  'v34b2_depth':'Profundidad de ventana','v34b2_depth_d':'Ajusta sombra y elevación.','v34b2_tint':'Tinte de acento','v34b2_tint_d':'Ajusta la intensidad del acento en materiales Aero.',
  'v34b2_accent':'Color de acento','v34b2_accent_d':'Elige el color de acento del sistema.','v34b2_wallpaper':'Fondo','v34b2_wallpaper_d':'Elige un fondo Bloom.',
  'v34b2_aero_link':'Centro Aero','v34b2_aero_link_d':'Abrir el panel completo de Aero 3.0.','v34b2_snap':'Asistente de ajuste','v34b2_snap_d':'Mostrar diseños al pasar el cursor por maximizar.',
  'v34b2_tabs_row':'Pestañas del Explorador','v34b2_tabs_d':'Abrir el Explorador para probar pestañas.','v34b2_history_row':'Historial de comandos','v34b2_history_d':'Abrir la paleta para ver comandos recientes.',
  'v34b2_diag_row':'Datos de diagnóstico','v34b2_diag_d':'Permitir que Diagnóstico compruebe las funciones.','v34b2_time':'Hora actual','v34b2_time_d':'Hora local que muestra el reloj del sistema.',
  'v34b2_update_row':'Buscar actualizaciones','v34b2_update_d':'Ver la información de compilación actual.','v34b2_build':'Compilación','v34b2_device':'Nombre del dispositivo',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Activar o desactivar la radio Bluetooth.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'Activar o desactivar la conexión inalámbrica.',
  'v34b2_start_apps':'Mostrar aplicaciones recientes','v34b2_start_apps_d':'Mostrar aplicaciones añadidas recientemente en Inicio.','v34b2_sync':'Sincronización de cuenta','v34b2_sync_d':'Sincronizar tema y preferencias con la cuenta actual.'},
 'pt-BR': {
  'version_v34b2':'34.0 β2','wn34b2_title':'Novidades do 34.0 Beta 2','wn_desc34b2':'34.0 Beta 2: Configurações reescritas do zero com Fluent UI 3.0 e usabilidade muito maior.',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'Configurações totalmente reconstruídas','wn34b2_rebuild_d':'Navegação, cartões e eventos antigos não são usados. Nova barra de comandos, busca, painel de navegação e cartões Fluent criados do zero.',
  'wn34b2_usability':'Mais fácil de usar','wn34b2_usability_d':'Busca, segmentos, interruptores, sliders e amostras usam uma interação unificada. Mudanças aplicam-se no lugar, sem trocar de página.',
  'welcome_body_v34b2':'Instalação concluída. 34.0 Beta 2: Configurações reescritas com Fluent UI 3.0.',
  'v34b2_search_ph':'Pesquisar configurações','v34b2_general':'Geral','v34b2_appearance':'Aparência','v34b2_colors':'Cores','v34b2_privacy_group':'Privacidade e segurança','v34b2_updates_group':'Atualizações','v34b2_about_group':'Sobre',
  'v34b2_applied':'Aplicado','v34b2_no_results':'Nenhuma configuração encontrada','v34b2_open':'Abrir',
  'v34b2_theme_mode':'Modo do tema','v34b2_theme_desc':'Escolha aparência clara ou escura.','v34b2_shell':'Estilo do shell','v34b2_shell_desc':'Alterne entre shell Windows 11 e flutuante.',
  'v34b2_density':'Densidade da interface','v34b2_density_desc':'Ajuste a compactação dos elementos.','v34b2_transparency':'Efeitos de transparência','v34b2_transparency_d':'Ativar materiais translúcidos em janelas e barra de tarefas.',
  'v34b2_effects_row':'Efeitos de animação','v34b2_effects_d':'Desative para reduzir movimento e gradientes.','v34b2_material':'Material Aero','v34b2_material_d':'Escolha o material de janelas e shell.',
  'v34b2_depth':'Profundidade da janela','v34b2_depth_d':'Ajuste sombra e elevação.','v34b2_tint':'Tinta de destaque','v34b2_tint_d':'Ajuste a intensidade do destaque nos materiais Aero.',
  'v34b2_accent':'Cor de destaque','v34b2_accent_d':'Escolha a cor de destaque do sistema.','v34b2_wallpaper':'Papel de parede','v34b2_wallpaper_d':'Escolha um papel Bloom.',
  'v34b2_aero_link':'Centro Aero','v34b2_aero_link_d':'Abrir o painel completo do Aero 3.0.','v34b2_snap':'Assistente de encaixe','v34b2_snap_d':'Mostrar layouts ao passar o mouse em maximizar.',
  'v34b2_tabs_row':'Abas do Explorador','v34b2_tabs_d':'Abrir o Explorador para testar abas.','v34b2_history_row':'Histórico de comandos','v34b2_history_d':'Abrir a paleta para ver comandos recentes.',
  'v34b2_diag_row':'Dados de diagnóstico','v34b2_diag_d':'Permitir que o Diagnóstico verifique os recursos.','v34b2_time':'Hora atual','v34b2_time_d':'Hora local mostrada pelo relógio do sistema.',
  'v34b2_update_row':'Verificar atualizações','v34b2_update_d':'Ver as informações de build atuais.','v34b2_build':'Build','v34b2_device':'Nome do dispositivo',
  'v34b2_bt':'Bluetooth','v34b2_bt_d':'Ativar ou desativar o rádio Bluetooth.','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'Ativar ou desativar a conexão sem fio.',
  'v34b2_start_apps':'Mostrar aplicativos recentes','v34b2_start_apps_d':'Mostrar aplicativos adicionados recentemente no Início.','v34b2_sync':'Sincronização da conta','v34b2_sync_d':'Sincronizar tema e preferências com a conta atual.'},
 'zh-HK': {
  'version_v34b2':'34.0 β2','wn34b2_title':'34.0 Beta 2 有咩新功能','wn_desc34b2':'34.0 Beta 2：設定頁徹底推倒重來，使用 Fluent UI 3.0 重寫，易用度大幅提升。',
  'wn_v34b2':'FLUENT UI 3.0 SETTINGS','wn34b2_rebuild':'完全重寫的設定','wn34b2_rebuild_d':'舊導覽、舊卡片、舊事件全部不再使用。新的命令列、搜尋、導覽窗格同 Fluent 卡片式設定全部重建。',
  'wn34b2_usability':'更好用','wn34b2_usability_d':'設定搜尋、區段控制、開關、滑桿同色板統一互動；所有修改原位即時生效，不再跳轉頁面。',
  'welcome_body_v34b2':'安裝已完成。34.0 Beta 2：設定已用 Fluent UI 3.0 完全重寫。',
  'v34b2_search_ph':'搜尋設定','v34b2_general':'一般','v34b2_appearance':'外觀','v34b2_colors':'色彩','v34b2_privacy_group':'私隱與安全性','v34b2_updates_group':'更新','v34b2_about_group':'關於',
  'v34b2_applied':'已套用','v34b2_no_results':'找不到符合嘅設定','v34b2_open':'開啟',
  'v34b2_theme_mode':'主題模式','v34b2_theme_desc':'選擇淺色或深色外觀。','v34b2_shell':'外殼樣式','v34b2_shell_desc':'切換 Windows 11 或浮動外殼。',
  'v34b2_density':'介面密度','v34b2_density_desc':'調整介面元素嘅緊湊程度。','v34b2_transparency':'透明效果','v34b2_transparency_d':'開啟視窗同工作列嘅半透明材質。',
  'v34b2_effects_row':'動畫效果','v34b2_effects_d':'關閉後可減少動畫同漸層流動。','v34b2_material':'Aero 材質','v34b2_material_d':'選擇視窗同外殼嘅材質。',
  'v34b2_depth':'視窗深度','v34b2_depth_d':'調整視窗陰影同浮動層次。','v34b2_tint':'強調色染色','v34b2_tint_d':'調整 Aero 材質中嘅強調色強度。',
  'v34b2_accent':'強調色','v34b2_accent_d':'選擇系統強調色。','v34b2_wallpaper':'桌布','v34b2_wallpaper_d':'選擇 Bloom 桌布。',
  'v34b2_aero_link':'Aero 中心','v34b2_aero_link_d':'開啟完整 Aero 3.0 調整面板。','v34b2_snap':'貼靠輔助','v34b2_snap_d':'游標移到最大化按鈕時顯示貼靠配置。',
  'v34b2_tabs_row':'檔案總管標籤頁','v34b2_tabs_d':'開啟檔案總管體驗標籤頁。','v34b2_history_row':'命令記錄','v34b2_history_d':'開啟命令選擇區查看最近使用嘅命令。',
  'v34b2_diag_row':'診斷資料','v34b2_diag_d':'允許診斷中心檢查系統功能。','v34b2_time':'目前時間','v34b2_time_d':'系統時鐘顯示嘅當地時間。',
  'v34b2_update_row':'檢查更新','v34b2_update_d':'查看目前組建版本資訊。','v34b2_build':'組建版本','v34b2_device':'裝置名稱',
  'v34b2_bt':'藍牙','v34b2_bt_d':'開啟或關閉本機藍牙無線電。','v34b2_wifi':'Wi-Fi','v34b2_wifi_d':'開啟或關閉無線網路連線。',
  'v34b2_start_apps':'顯示最近新增嘅應用程式','v34b2_start_apps_d':'在開始功能表顯示最近新增嘅應用程式。','v34b2_sync':'帳戶同步','v34b2_sync_d':'同步主題與偏好設定到目前帳戶。'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v34b2_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
