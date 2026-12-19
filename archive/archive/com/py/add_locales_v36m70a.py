# -*- coding: utf-8 -*-
"""36.0 Build 70a 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36m70a':'36.0 70a','wn70a_title':'Nouveautés de 36.0 Build 70a','wn_desc70a':'Mise à jour complète : rafraîchissement visuel, plan des raccourcis, export/import/réinitialisation des paramètres et diagnostics complets.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'Rafraîchissement système','wn70a_refresh_d':'Coins, contrôles, animations, anneaux de focus et disposition compacte unifiés — application en un clic.',
  'wn70a_keys':'Expérience et paramètres','wn70a_keys_d':'Plan des raccourcis, Ctrl+K pour la recherche, Échap pour fermer les panneaux ; paramètres exportables, importables et réinitialisables.',
  'wn70a_diag':'Diagnostics complets','wn70a_diag_d':'Trois contrôles de diagnostic et une page Mise à jour système dans les Paramètres Fluent.',
  'welcome_body_v36m70a':'Installation terminée. 36.0 Build 70a — mise à jour complète.',
  'app_sysrefresh':'Rafraîchissement système','app_shortcutmap':'Plan des raccourcis','app_settingsport':'Migration des paramètres','set_systemupdate':'Mise à jour système',
  'v70a_refresh_sub':'Unifier la couche visuelle et interactive.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'Appliquez un rafraîchissement complet des visuels, animations, focus et densité.','v70a_apply_all':'Tout appliquer','v70a_last':'Dernier rafraîchissement','v70a_never':'Jamais','v70a_applied':'Rafraîchissement appliqué',
  'v70a_r_visual':'Rafraîchissement visuel','v70a_r_visual_d':'Coins, bordures et surfaces unifiés.','v70a_r_motion':'Animations','v70a_r_motion_d':'Survol, fondu et transitions plus fluides.',
  'v70a_r_focus':'Anneaux de focus','v70a_r_focus_d':'Focus clair pour la navigation clavier.','v70a_r_compact':'Disposition compacte','v70a_r_compact_d':'Moins de marges, plus de contenu.',
  'v70a_shortcuts_sub':'Raccourcis clavier courants.','v70a_k_fullscreen':'Basculer le plein écran','v70a_k_search':'Focus sur la recherche Démarrer','v70a_k_escape':'Fermer les panneaux','v70a_k_start':'Ouvrir Démarrer','v70a_k_save':'Enregistrer le contenu actuel',
  'v70a_port_sub':'Exporter, importer ou réinitialiser les paramètres.','v70a_export':'Exporter','v70a_import':'Importer','v70a_reset':'Réinitialiser','v70a_no_keys':'Aucun paramètre à migrer.',
  'v70a_export_done':'Paramètres exportés','v70a_import_done':'Paramètres importés','v70a_import_fail':'Fichier invalide','v70a_reset_confirm':'Réinitialiser tous les paramètres locaux ?','v70a_reset_done':'Paramètres réinitialisés','v70a_build':'Build',
  'v70a_link_refresh_d':'Ouvrir le rafraîchissement système.','v70a_link_keys_d':'Ouvrir le plan des raccourcis.','v70a_link_port_d':'Ouvrir la migration des paramètres.',
  'v70a_c_refresh':'Rafraîchissement','v70a_c_keys':'Raccourcis','v70a_c_port':'Paramètres'},
 'de-DE': {
  'version_v36m70a':'36.0 70a','wn70a_title':'Neuigkeiten in 36.0 Build 70a','wn_desc70a':'Gründliche Aktualisierung: visuelles Refresh, Tastenkürzelübersicht, Einstellungen export/import/reset und vollständige Diagnose.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'System-Refresh','wn70a_refresh_d':'Einheitliche Ecken, Steuerelemente, Animationen, Fokusringe und kompaktes Layout — mit einem Klick anwenden.',
  'wn70a_keys':'Erlebnis & Einstellungen','wn70a_keys_d':'Tastenkürzel, Ctrl+K-Suche, Esc schließt Bereiche; Einstellungen exportierbar, importierbar und zurücksetzbar.',
  'wn70a_diag':'Vollständige Diagnose','wn70a_diag_d':'Drei neue Diagnoseprüfungen und eine Seite „Systemaktualisierung“ in den Fluent-Einstellungen.',
  'welcome_body_v36m70a':'Installation abgeschlossen. 36.0 Build 70a — gründliche Aktualisierung.',
  'app_sysrefresh':'System-Refresh','app_shortcutmap':'Tastenkürzel','app_settingsport':'Einstellungs-Migration','set_systemupdate':'Systemaktualisierung',
  'v70a_refresh_sub':'Visuelle und Interaktionsebene vereinheitlichen.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'Visuals, Bewegung, Fokus und Dichte vollständig auffrischen.','v70a_apply_all':'Alle anwenden','v70a_last':'Letztes Refresh','v70a_never':'Nie','v70a_applied':'System-Refresh angewendet',
  'v70a_r_visual':'Visuelles Refresh','v70a_r_visual_d':'Ecken, Rahmen und Steuerelemente vereinheitlichen.','v70a_r_motion':'Bewegung','v70a_r_motion_d':'Sanftere Hover-, Fade- und Übergänge.',
  'v70a_r_focus':'Fokusringe','v70a_r_focus_d':'Klarer Fokus für Tastaturnavigation.','v70a_r_compact':'Kompaktes Layout','v70a_r_compact_d':'Weniger Abstände, mehr Inhalt.',
  'v70a_shortcuts_sub':'Häufige Tastenkürzel im Überblick.','v70a_k_fullscreen':'Vollbild umschalten','v70a_k_search':'Start-Suche fokussieren','v70a_k_escape':'Bereiche schließen','v70a_k_start':'Start öffnen','v70a_k_save':'Aktuellen Inhalt speichern',
  'v70a_port_sub':'Lokale Einstellungen exportieren, importieren oder zurücksetzen.','v70a_export':'Exportieren','v70a_import':'Importieren','v70a_reset':'Zurücksetzen','v70a_no_keys':'Keine migrierbaren Einstellungen.',
  'v70a_export_done':'Einstellungen exportiert','v70a_import_done':'Einstellungen importiert','v70a_import_fail':'Ungültige Datei','v70a_reset_confirm':'Alle lokalen Einstellungen zurücksetzen?','v70a_reset_done':'Einstellungen zurückgesetzt','v70a_build':'Build',
  'v70a_link_refresh_d':'System-Refresh öffnen.','v70a_link_keys_d':'Tastenkürzel öffnen.','v70a_link_port_d':'Einstellungs-Migration öffnen.',
  'v70a_c_refresh':'System-Refresh','v70a_c_keys':'Tastenkürzel','v70a_c_port':'Einstellungen'},
 'es-ES': {
  'version_v36m70a':'36.0 70a','wn70a_title':'Novedades de 36.0 Build 70a','wn_desc70a':'Actualización completa: refresco visual, mapa de atajos, exportar/importar/restablecer ajustes y diagnóstico completo.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'Refresco del sistema','wn70a_refresh_d':'Esquinas, controles, animaciones, anillos de foco y diseño compacto unificados — aplicar con un clic.',
  'wn70a_keys':'Experiencia y ajustes','wn70a_keys_d':'Mapa de atajos, Ctrl+K para buscar, Esc para cerrar paneles; ajustes exportables, importables y restaurables.',
  'wn70a_diag':'Diagnóstico completo','wn70a_diag_d':'Tres comprobaciones nuevas y una página Actualización del sistema en Ajustes Fluent.',
  'welcome_body_v36m70a':'Instalación completada. 36.0 Build 70a — actualización completa.',
  'app_sysrefresh':'Refresco del sistema','app_shortcutmap':'Mapa de atajos','app_settingsport':'Migración de ajustes','set_systemupdate':'Actualización del sistema',
  'v70a_refresh_sub':'Unificar la capa visual e interactiva.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'Aplica un refresco completo de visuales, movimiento, foco y densidad.','v70a_apply_all':'Aplicar todo','v70a_last':'Último refresco','v70a_never':'Nunca','v70a_applied':'Refresco aplicado',
  'v70a_r_visual':'Refresco visual','v70a_r_visual_d':'Esquinas, bordes y superficies unificados.','v70a_r_motion':'Movimiento','v70a_r_motion_d':'Hover, fundidos y transiciones más suaves.',
  'v70a_r_focus':'Anillos de foco','v70a_r_focus_d':'Foco claro para navegación con teclado.','v70a_r_compact':'Diseño compacto','v70a_r_compact_d':'Menos margen, más contenido.',
  'v70a_shortcuts_sub':'Atajos de teclado habituales.','v70a_k_fullscreen':'Alternar pantalla completa','v70a_k_search':'Enfocar búsqueda de Inicio','v70a_k_escape':'Cerrar paneles','v70a_k_start':'Abrir Inicio','v70a_k_save':'Guardar contenido actual',
  'v70a_port_sub':'Exportar, importar o restaurar ajustes locales.','v70a_export':'Exportar','v70a_import':'Importar','v70a_reset':'Restablecer','v70a_no_keys':'No hay ajustes migrables.',
  'v70a_export_done':'Ajustes exportados','v70a_import_done':'Ajustes importados','v70a_import_fail':'Archivo no válido','v70a_reset_confirm':'¿Restablecer todos los ajustes locales?','v70a_reset_done':'Ajustes restablecidos','v70a_build':'Build',
  'v70a_link_refresh_d':'Abrir refresco del sistema.','v70a_link_keys_d':'Abrir mapa de atajos.','v70a_link_port_d':'Abrir migración de ajustes.',
  'v70a_c_refresh':'Refresco','v70a_c_keys':'Atajos','v70a_c_port':'Ajustes'},
 'pt-BR': {
  'version_v36m70a':'36.0 70a','wn70a_title':'Novidades do 36.0 Build 70a','wn_desc70a':'Atualização completa: refresh visual, mapa de atalhos, exportar/importar/redefinir configurações e diagnóstico completo.',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'Refresh do sistema','wn70a_refresh_d':'Cantos, controles, animações, anéis de foco e layout compacto unificados — aplicar com um clique.',
  'wn70a_keys':'Experiência e configurações','wn70a_keys_d':'Mapa de atalhos, Ctrl+K para buscar, Esc para fechar painéis; configurações exportáveis, importáveis e redefiníveis.',
  'wn70a_diag':'Diagnóstico completo','wn70a_diag_d':'Três novas verificações e uma página Atualização do sistema nas Configurações Fluent.',
  'welcome_body_v36m70a':'Instalação concluída. 36.0 Build 70a — atualização completa.',
  'app_sysrefresh':'Refresh do sistema','app_shortcutmap':'Mapa de atalhos','app_settingsport':'Migração de configurações','set_systemupdate':'Atualização do sistema',
  'v70a_refresh_sub':'Unificar a camada visual e interativa.','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'Aplique um refresh completo de visuais, movimento, foco e densidade.','v70a_apply_all':'Aplicar tudo','v70a_last':'Último refresh','v70a_never':'Nunca','v70a_applied':'Refresh aplicado',
  'v70a_r_visual':'Refresh visual','v70a_r_visual_d':'Cantos, bordas e superfícies unificados.','v70a_r_motion':'Movimento','v70a_r_motion_d':'Hover, fade e transições mais suaves.',
  'v70a_r_focus':'Anéis de foco','v70a_r_focus_d':'Foco claro para navegação por teclado.','v70a_r_compact':'Layout compacto','v70a_r_compact_d':'Menos margem, mais conteúdo.',
  'v70a_shortcuts_sub':'Atalhos de teclado comuns.','v70a_k_fullscreen':'Alternar tela cheia','v70a_k_search':'Focar busca do Início','v70a_k_escape':'Fechar painéis','v70a_k_start':'Abrir Início','v70a_k_save':'Salvar conteúdo atual',
  'v70a_port_sub':'Exportar, importar ou redefinir configurações locais.','v70a_export':'Exportar','v70a_import':'Importar','v70a_reset':'Redefinir','v70a_no_keys':'Nenhuma configuração para migrar.',
  'v70a_export_done':'Configurações exportadas','v70a_import_done':'Configurações importadas','v70a_import_fail':'Arquivo inválido','v70a_reset_confirm':'Redefinir todas as configurações locais?','v70a_reset_done':'Configurações redefinidas','v70a_build':'Build',
  'v70a_link_refresh_d':'Abrir refresh do sistema.','v70a_link_keys_d':'Abrir mapa de atalhos.','v70a_link_port_d':'Abrir migração de configurações.',
  'v70a_c_refresh':'Refresh','v70a_c_keys':'Atalhos','v70a_c_port':'Configurações'},
 'zh-HK': {
  'version_v36m70a':'36.0 70a','wn70a_title':'36.0 Build 70a 有咩新功能','wn_desc70a':'徹底更新：系統級視覺重新整理、快捷鍵總覽、設定匯出匯入同重設、全量診斷。',
  'wn_v70a':'THOROUGH UPDATE','wn70a_refresh':'系統重新整理','wn70a_refresh_d':'統一圓角、控制項、動效、焦點環同緊湊版面，可一鍵套用。',
  'wn70a_keys':'體驗與設定','wn70a_keys_d':'快捷鍵總覽、Ctrl+K 搜尋、Esc 關閉面板；設定可匯出、匯入同重設。',
  'wn70a_diag':'全量診斷','wn70a_diag_d':'診斷中心新增三項檢查；Fluent 設定新增「系統更新」頁。',
  'welcome_body_v36m70a':'安裝已完成。36.0 Build 70a 徹底更新。',
  'app_sysrefresh':'系統重新整理','app_shortcutmap':'快捷鍵總覽','app_settingsport':'設定遷移','set_systemupdate':'系統更新',
  'v70a_refresh_sub':'統一系統視覺同互動層。','v70a_thorough':'THOROUGH UPDATE','v70a_hero_d':'一次套用視覺、動效、焦點同密度的完整重新整理。','v70a_apply_all':'一鍵重新整理','v70a_last':'上次重新整理','v70a_never':'從未','v70a_applied':'系統重新整理已套用',
  'v70a_r_visual':'視覺重新整理','v70a_r_visual_d':'統一圓角、框線同控制項表面。','v70a_r_motion':'動效重新整理','v70a_r_motion_d':'更平滑的懸停、淡入同過渡。',
  'v70a_r_focus':'焦點環','v70a_r_focus_d':'鍵盤導覽時顯示清晰焦點。','v70a_r_compact':'緊湊版面','v70a_r_compact_d':'減少視窗內邊距，顯示更多內容。',
  'v70a_shortcuts_sub':'常用鍵盤快捷鍵一覽。','v70a_k_fullscreen':'切換全螢幕','v70a_k_search':'聚焦開始功能表搜尋','v70a_k_escape':'關閉面板','v70a_k_start':'開啟開始功能表','v70a_k_save':'儲存目前內容',
  'v70a_port_sub':'匯出、匯入或重設本機設定。','v70a_export':'匯出設定','v70a_import':'匯入設定','v70a_reset':'重設設定','v70a_no_keys':'沒有可遷移的設定。',
  'v70a_export_done':'設定已匯出','v70a_import_done':'設定已匯入','v70a_import_fail':'設定檔無效','v70a_reset_confirm':'確定要重設所有本機設定嗎？','v70a_reset_done':'設定已重設','v70a_build':'組建',
  'v70a_link_refresh_d':'開啟系統重新整理。','v70a_link_keys_d':'開啟快捷鍵總覽。','v70a_link_port_d':'開啟設定遷移。',
  'v70a_c_refresh':'系統重新整理','v70a_c_keys':'快捷鍵總覽','v70a_c_port':'設定遷移'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36m70a_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
