# -*- coding: utf-8 -*-
"""36.0 Pre-Beta Build 23a 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'Nouveautés de 36.0 Pre-Beta Build 23a','wn_desc36pb':'Build 23a : tableau pré-bêta, indicateurs de fonctionnalités, centre de stabilité et contrôles de préparation.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'Tableau pré-bêta','wn36pb_dash_d':'Informations de build, contrôles de préparation, indicateurs et liste des changements.',
  'wn36pb_stab':'Centre de stabilité','wn36pb_stab_d':'Nombre de fenêtres, notifications, durée d’exécution et journaux pré-bêta.',
  'wn36pb_settings':'Paramètres et diagnostic','wn36pb_settings_d':'Page « Pré-bêta » dans les Paramètres Fluent et deux contrôles au diagnostic.',
  'welcome_body_v36pb':'Installation terminée. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'Tableau pré-bêta','app_stability':'Centre de stabilité','set_prebeta':'Pré-bêta',
  'v36pb_sub':'Build 23a · préparation à la publication et indicateurs.','v36pb_tab_overview':'Aperçu','v36pb_tab_flags':'Indicateurs','v36pb_tab_changes':'Changements',
  'v36pb_channel':'Canal de publication','v36pb_ready':'Prêt à publier','v36pb_open_stability':'Ouvrir le centre de stabilité',
  'v36pb_r1':'Système visuel WinUI 2.0','v36pb_r1_d':'Fenêtres, barre des tâches et Démarrer utilisent le style WinUI unifié.',
  'v36pb_r2':'Icon Pack 2.0','v36pb_r2_d':'51 icônes vectorielles couvrent les applications principales.',
  'v36pb_r3':'Courrier et notifications 2.0','v36pb_r3_d':'Le Mail Hub et le Centre de notifications sont complets.',
  'v36pb_r4':'11 langues','v36pb_r4_d':'Toutes les nouvelles chaînes sont alignées sur 11 langues.',
  'v36pb_flag_winui':'Réécriture WinUI','v36pb_flag_winui_d':'Couche visuelle WinUI dans le build pré-bêta.',
  'v36pb_flag_icons':'Icon Pack 2.0','v36pb_flag_icons_d':'Nouveau jeu d’icônes vectorielles dans le build pré-bêta.',
  'v36pb_flag_mailhub':'Mail Hub 2.0','v36pb_flag_mailhub_d':'Expérience mail améliorée dans le build pré-bêta.',
  'v36pb_flag_notifyhub':'Notifications 2.0','v36pb_flag_notifyhub_d':'Notifications améliorées dans le build pré-bêta.',
  'v36pb_flag_anniversary':'Anniversaire 16 jours','v36pb_flag_anniversary_d':'Contenu anniversaire dans le build pré-bêta.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Canal et identité Pre-Beta établis.',
  'v36pb_ch2':'Tableau pré-bêta','v36pb_ch2_d':'Aperçu, contrôles et indicateurs ajoutés.',
  'v36pb_ch3':'Centre de stabilité','v36pb_ch3_d':'Métriques d’exécution et journaux ajoutés.',
  'v36pb_ch4':'Diagnostic étendu','v36pb_ch4_d':'Contrôles du tableau et de la stabilité ajoutés.',
  'v36pb_stab_sub':'Fenêtres, notifications, durée et journal de build.','v36pb_windows':'Fenêtres','v36pb_notices':'Non lues','v36pb_uptime':'Durée','v36pb_build':'Build','v36pb_log':'Journal de build',
  'v36pb_feedback':'Retour pré-bêta','v36pb_feedback_d':'Autoriser l’enregistrement des retours pré-bêta.',
  'v36pb_link_dash_d':'Ouvrir le tableau pré-bêta.','v36pb_link_stability_d':'Ouvrir le centre de stabilité.',
  'v36pb_c_dash':'Tableau pré-bêta','v36pb_c_stab':'Centre de stabilité'},
 'de-DE': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'Neuigkeiten in 36.0 Pre-Beta Build 23a','wn_desc36pb':'Build 23a: Pre-Beta-Dashboard, Feature-Flags, Stabilitätscenter und Freigabeprüfungen.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'Pre-Beta-Dashboard','wn36pb_dash_d':'Build-Info, Freigabeprüfungen, Feature-Flags und Änderungsliste.',
  'wn36pb_stab':'Stabilitätscenter','wn36pb_stab_d':'Fensteranzahl, Benachrichtigungen, Laufzeit und Pre-Beta-Protokoll.',
  'wn36pb_settings':'Einstellungen & Diagnose','wn36pb_settings_d':'Seite „Pre-Beta“ in den Fluent-Einstellungen und zwei Diagnoseprüfungen.',
  'welcome_body_v36pb':'Installation abgeschlossen. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'Pre-Beta-Dashboard','app_stability':'Stabilitätscenter','set_prebeta':'Pre-Beta',
  'v36pb_sub':'Build 23a · Freigabebereitschaft und Feature-Flags.','v36pb_tab_overview':'Überblick','v36pb_tab_flags':'Flags','v36pb_tab_changes':'Änderungen',
  'v36pb_channel':'Veröffentlichungskanal','v36pb_ready':'Freigabebereit','v36pb_open_stability':'Stabilitätscenter öffnen',
  'v36pb_r1':'WinUI 2.0 visuelles System','v36pb_r1_d':'Fenster, Taskleiste und Start nutzen einheitliches WinUI-Styling.',
  'v36pb_r2':'Icon Pack 2.0','v36pb_r2_d':'51 einheitliche Vektor-Icons decken die wichtigsten Apps ab.',
  'v36pb_r3':'Mail und Benachrichtigungen 2.0','v36pb_r3_d':'Mail Hub und Benachrichtigungscenter sind vollständig.',
  'v36pb_r4':'11 Sprachen','v36pb_r4_d':'Alle neuen Zeichenfolgen sind auf 11 Sprachen abgestimmt.',
  'v36pb_flag_winui':'WinUI-Neugestaltung','v36pb_flag_winui_d':'WinUI-visuelle Ebene im Pre-Beta-Build.',
  'v36pb_flag_icons':'Icon Pack 2.0','v36pb_flag_icons_d':'Neues Vektor-Icon-Set im Pre-Beta-Build.',
  'v36pb_flag_mailhub':'Mail Hub 2.0','v36pb_flag_mailhub_d':'Verbessertes Mail-Erlebnis im Pre-Beta-Build.',
  'v36pb_flag_notifyhub':'Benachrichtigungen 2.0','v36pb_flag_notifyhub_d':'Verbesserte Benachrichtigungen im Pre-Beta-Build.',
  'v36pb_flag_anniversary':'16-Tage-Jubiläum','v36pb_flag_anniversary_d':'Jubiläumsinhalte im Pre-Beta-Build.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Pre-Beta-Kanal und Build-Identität festgelegt.',
  'v36pb_ch2':'Pre-Beta-Dashboard','v36pb_ch2_d':'Überblick, Prüfungen und Flags hinzugefügt.',
  'v36pb_ch3':'Stabilitätscenter','v36pb_ch3_d':'Laufzeitmetriken und Protokoll hinzugefügt.',
  'v36pb_ch4':'Diagnose erweitert','v36pb_ch4_d':'Dashboard- und Stabilitätsprüfungen hinzugefügt.',
  'v36pb_stab_sub':'Fenster, Benachrichtigungen, Laufzeit und Build-Protokoll.','v36pb_windows':'Fenster','v36pb_notices':'Ungelesen','v36pb_uptime':'Laufzeit','v36pb_build':'Build','v36pb_log':'Build-Protokoll',
  'v36pb_feedback':'Pre-Beta-Feedback','v36pb_feedback_d':'Pre-Beta-Feedback aufzeichnen erlauben.',
  'v36pb_link_dash_d':'Pre-Beta-Dashboard öffnen.','v36pb_link_stability_d':'Stabilitätscenter öffnen.',
  'v36pb_c_dash':'Pre-Beta-Dashboard','v36pb_c_stab':'Stabilitätscenter'},
 'es-ES': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'Novedades de 36.0 Pre-Beta Build 23a','wn_desc36pb':'Build 23a: panel de prebeta, indicadores, centro de estabilidad y comprobaciones de lanzamiento.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'Panel de prebeta','wn36pb_dash_d':'Info de build, comprobaciones, indicadores y lista de cambios.',
  'wn36pb_stab':'Centro de estabilidad','wn36pb_stab_d':'Ventanas, notificaciones, tiempo de ejecución y registros.',
  'wn36pb_settings':'Ajustes y diagnóstico','wn36pb_settings_d':'Página Prebeta en Ajustes Fluent y dos comprobaciones nuevas.',
  'welcome_body_v36pb':'Instalación completada. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'Panel de prebeta','app_stability':'Centro de estabilidad','set_prebeta':'Prebeta',
  'v36pb_sub':'Build 23a · preparación y indicadores.','v36pb_tab_overview':'Resumen','v36pb_tab_flags':'Indicadores','v36pb_tab_changes':'Cambios',
  'v36pb_channel':'Canal de lanzamiento','v36pb_ready':'Listo para publicar','v36pb_open_stability':'Abrir centro de estabilidad',
  'v36pb_r1':'Sistema visual WinUI 2.0','v36pb_r1_d':'Ventanas, barra de tareas e Inicio usan el estilo WinUI unificado.',
  'v36pb_r2':'Icon Pack 2.0','v36pb_r2_d':'51 iconos vectoriales cubren las apps principales.',
  'v36pb_r3':'Correo y notificaciones 2.0','v36pb_r3_d':'Mail Hub y Notificaciones están completos.',
  'v36pb_r4':'11 idiomas','v36pb_r4_d':'Todas las cadenas nuevas están alineadas en 11 idiomas.',
  'v36pb_flag_winui':'Reescritura WinUI','v36pb_flag_winui_d':'Capa visual WinUI en el build prebeta.',
  'v36pb_flag_icons':'Icon Pack 2.0','v36pb_flag_icons_d':'Nuevo conjunto vectorial en el build prebeta.',
  'v36pb_flag_mailhub':'Mail Hub 2.0','v36pb_flag_mailhub_d':'Experiencia de correo mejorada en el build prebeta.',
  'v36pb_flag_notifyhub':'Notificaciones 2.0','v36pb_flag_notifyhub_d':'Notificaciones mejoradas en el build prebeta.',
  'v36pb_flag_anniversary':'Aniversario de 16 días','v36pb_flag_anniversary_d':'Contenido conmemorativo en el build prebeta.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Canal e identidad Pre-Beta establecidos.',
  'v36pb_ch2':'Panel de prebeta','v36pb_ch2_d':'Resumen, comprobaciones e indicadores añadidos.',
  'v36pb_ch3':'Centro de estabilidad','v36pb_ch3_d':'Métricas y registros añadidos.',
  'v36pb_ch4':'Diagnóstico ampliado','v36pb_ch4_d':'Comprobaciones de panel y estabilidad añadidas.',
  'v36pb_stab_sub':'Ventanas, notificaciones, tiempo y registro.','v36pb_windows':'Ventanas','v36pb_notices':'No leídos','v36pb_uptime':'Tiempo','v36pb_build':'Build','v36pb_log':'Registro',
  'v36pb_feedback':'Comentarios prebeta','v36pb_feedback_d':'Permitir registrar comentarios prebeta.',
  'v36pb_link_dash_d':'Abrir el panel de prebeta.','v36pb_link_stability_d':'Abrir el centro de estabilidad.',
  'v36pb_c_dash':'Panel de prebeta','v36pb_c_stab':'Centro de estabilidad'},
 'pt-BR': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'Novidades do 36.0 Pre-Beta Build 23a','wn_desc36pb':'Build 23a: painel pré-beta, flags, central de estabilidade e verificações de lançamento.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'Painel pré-beta','wn36pb_dash_d':'Info do build, verificações, flags e lista de mudanças.',
  'wn36pb_stab':'Central de estabilidade','wn36pb_stab_d':'Janelas, notificações, tempo de execução e logs pré-beta.',
  'wn36pb_settings':'Configurações e diagnóstico','wn36pb_settings_d':'Página Pré-beta nas Configurações Fluent e duas verificações.',
  'welcome_body_v36pb':'Instalação concluída. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'Painel pré-beta','app_stability':'Central de estabilidade','set_prebeta':'Pré-beta',
  'v36pb_sub':'Build 23a · preparação e flags.','v36pb_tab_overview':'Visão geral','v36pb_tab_flags':'Flags','v36pb_tab_changes':'Mudanças',
  'v36pb_channel':'Canal de lançamento','v36pb_ready':'Pronto para publicar','v36pb_open_stability':'Abrir central de estabilidade',
  'v36pb_r1':'Sistema visual WinUI 2.0','v36pb_r1_d':'Janelas, barra de tarefas e Início usam estilo WinUI unificado.',
  'v36pb_r2':'Icon Pack 2.0','v36pb_r2_d':'51 ícones vetoriais cobrem os apps principais.',
  'v36pb_r3':'Email e notificações 2.0','v36pb_r3_d':'Mail Hub e Notificações estão completos.',
  'v36pb_r4':'11 idiomas','v36pb_r4_d':'Todas as novas strings estão alinhadas em 11 idiomas.',
  'v36pb_flag_winui':'Reescrita WinUI','v36pb_flag_winui_d':'Camada visual WinUI no build pré-beta.',
  'v36pb_flag_icons':'Icon Pack 2.0','v36pb_flag_icons_d':'Novo conjunto vetorial no build pré-beta.',
  'v36pb_flag_mailhub':'Mail Hub 2.0','v36pb_flag_mailhub_d':'Experiência de email aprimorada no build pré-beta.',
  'v36pb_flag_notifyhub':'Notificações 2.0','v36pb_flag_notifyhub_d':'Notificações aprimoradas no build pré-beta.',
  'v36pb_flag_anniversary':'Aniversário de 16 dias','v36pb_flag_anniversary_d':'Conteúdo comemorativo no build pré-beta.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Canal e identidade Pre-Beta estabelecidos.',
  'v36pb_ch2':'Painel pré-beta','v36pb_ch2_d':'Visão geral, verificações e flags adicionados.',
  'v36pb_ch3':'Central de estabilidade','v36pb_ch3_d':'Métricas e logs adicionados.',
  'v36pb_ch4':'Diagnóstico ampliado','v36pb_ch4_d':'Verificações de painel e estabilidade adicionadas.',
  'v36pb_stab_sub':'Janelas, notificações, tempo e log.','v36pb_windows':'Janelas','v36pb_notices':'Não lidos','v36pb_uptime':'Tempo','v36pb_build':'Build','v36pb_log':'Log do build',
  'v36pb_feedback':'Feedback pré-beta','v36pb_feedback_d':'Permitir registrar feedback pré-beta.',
  'v36pb_link_dash_d':'Abrir o painel pré-beta.','v36pb_link_stability_d':'Abrir a central de estabilidade.',
  'v36pb_c_dash':'Painel pré-beta','v36pb_c_stab':'Central de estabilidade'},
 'zh-HK': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'36.0 Pre-Beta Build 23a 有咩新功能','wn_desc36pb':'預發布組建 23a：預發布面板、功能開關、穩定性中心同發布就緒檢查。',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'預發布面板','wn36pb_dash_d':'組建資訊、就緒檢查、功能開關同本組建變更清單。',
  'wn36pb_stab':'穩定性中心','wn36pb_stab_d':'視窗數、通知數、執行時間同預發布日誌。',
  'wn36pb_settings':'設定與診斷','wn36pb_settings_d':'Fluent 設定新增「預發布」頁；診斷中心加入兩項檢查。',
  'welcome_body_v36pb':'安裝已完成。36.0 Pre-Beta Build 23a。',
  'app_prebeta':'預發布面板','app_stability':'穩定性中心','set_prebeta':'預發布',
  'v36pb_sub':'Build 23a · 發布就緒檢查與功能開關。','v36pb_tab_overview':'概覽','v36pb_tab_flags':'功能開關','v36pb_tab_changes':'變更',
  'v36pb_channel':'發布通道','v36pb_ready':'發布就緒','v36pb_open_stability':'開啟穩定性中心',
  'v36pb_r1':'WinUI 2.0 視覺系統','v36pb_r1_d':'視窗、工作列與開始功能表已套用統一 WinUI 樣式。',
  'v36pb_r2':'圖示包 2.0','v36pb_r2_d':'51 個統一風格向量圖示已涵蓋主要應用程式。',
  'v36pb_r3':'郵件與通知 2.0','v36pb_r3_d':'郵件中心與通知中心功能完整。',
  'v36pb_r4':'11 種語言','v36pb_r4_d':'所有新增字串已對齊到 11 種語言。',
  'v36pb_flag_winui':'WinUI 重寫','v36pb_flag_winui_d':'預發布版本中的 WinUI 視覺層。',
  'v36pb_flag_icons':'圖示包 2.0','v36pb_flag_icons_d':'預發布版本中的新版向量圖示。',
  'v36pb_flag_mailhub':'郵件中心 2.0','v36pb_flag_mailhub_d':'預發布版本中的增強郵件體驗。',
  'v36pb_flag_notifyhub':'通知中心 2.0','v36pb_flag_notifyhub_d':'預發布版本中的增強通知體驗。',
  'v36pb_flag_anniversary':'16 天紀念版','v36pb_flag_anniversary_d':'預發布版本中的週年紀念內容。',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'建立 Pre-Tester 通道與組建標識。',
  'v36pb_ch2':'預發布面板','v36pb_ch2_d':'新增組建概覽、就緒檢查與功能開關。',
  'v36pb_ch3':'穩定性中心','v36pb_ch3_d':'新增執行指標與預發布日誌。',
  'v36pb_ch4':'診斷擴充','v36pb_ch4_d':'診斷中心加入預發布面板與穩定性中心檢查。',
  'v36pb_stab_sub':'視窗、通知、執行時間與組建日誌。','v36pb_windows':'視窗數','v36pb_notices':'未讀通知','v36pb_uptime':'執行時間','v36pb_build':'組建','v36pb_log':'組建日誌',
  'v36pb_feedback':'預發布回饋','v36pb_feedback_d':'允許記錄預發布回饋。',
  'v36pb_link_dash_d':'開啟預發布面板。','v36pb_link_stability_d':'開啟穩定性中心。',
  'v36pb_c_dash':'預發布面板','v36pb_c_stab':'穩定性中心'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36pb_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
