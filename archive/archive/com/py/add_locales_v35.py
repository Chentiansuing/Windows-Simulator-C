# -*- coding: utf-8 -*-
"""35.0 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v35':'35.0','wn35_title':'Nouveautés de 35.0','wn_desc35':'35.0 AI & Productivity : assistant local, historique du presse-papiers, notifications, sessions de concentration et notes autocollantes.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'Cinq applications de productivité','wn35_apps_d':'Assistant, historique du presse-papiers, notifications, concentration et notes disponibles depuis le Démarrer et la palette.',
  'wn35_settings':'Paramètres et diagnostic étendus','wn35_settings_d':'Page « IA et productivité » dans les Paramètres Fluent et cinq contrôles ajoutés au diagnostic.',
  'welcome_body_v35':'Installation terminée. 35.0 AI & Productivity : assistant, presse-papiers, notifications, concentration et notes.',
  'app_assistant':'Assistant','app_clipboard':'Historique du presse-papiers','app_notifications':'Notifications','app_focus':'Sessions de concentration','app_stickies':'Notes autocollantes','set_smart':'IA et productivité',
  'v35_hello':'Bonjour, je suis votre assistant local. Demandez-moi de changer le thème, d’ouvrir la gestion des disques ou de démarrer une session de concentration.',
  'v35_note_sample':'Cliquez ici pour modifier cette note.','v35_notice_welcome':'Bienvenue dans 35.0 AI & Productivity.','v35_notice_release':'Cinq nouvelles applications de productivité sont prêtes.','v35_notice_new':'Une nouvelle notification système.',
  'v35_assistant_sub':'Assistant local basé sur des règles, sans connexion.','v35_ask_ph':'Tapez une commande, ex. « passer en sombre »','v35_send':'Envoyer',
  'v35_done_dark':'Thème sombre activé.','v35_done_light':'Thème clair activé.','v35_done_accent':'Couleur d’accent mise à jour.','v35_done_disk':'Ouverture de la gestion des disques.','v35_done_settings':'Ouverture des Paramètres.','v35_done_focus':'Ouverture des sessions de concentration.','v35_done_clear':'Conversation effacée.',
  'v35_help':'Je peux changer le thème, la couleur d’accent, ouvrir la gestion des disques/Paramètres/concentration ou effacer la conversation.',
  'v35_clip_sub':'Enregistrez des textes utiles et copiez-les à tout moment.','v35_clip_ph':'Texte à enregistrer','v35_add':'Ajouter','v35_copy':'Copier','v35_delete':'Supprimer','v35_empty':'Historique vide.',
  'v35_notice_sub':'Afficher et gérer les notifications système.','v35_read_all':'Tout lire','v35_read':'Lu','v35_mark_read':'Marquer comme lu',
  'v35_focus_sub':'Choisissez une durée et commencez.','v35_start':'Démarrer','v35_stop':'Arrêter',
  'v35_sticky_sub':'Notez vos idées et changez la couleur.','v35_color':'Couleur','v35_note_new':'Nouvelle note',
  'v35_set_assistant':'Assistant local','v35_set_assistant_d':'Autoriser les actions de thème et d’application via l’assistant.','v35_set_notify':'Notifications système','v35_set_notify_d':'Autoriser le centre de notifications à recevoir de nouveaux éléments.',
  'v35_link_assistant_d':'Ouvrir l’assistant local.','v35_link_clip_d':'Ouvrir l’historique du presse-papiers.','v35_link_focus_d':'Ouvrir les sessions de concentration.',
  'v35_c_assistant':'Assistant','v35_c_clip':'Presse-papiers','v35_c_notice':'Notifications','v35_c_focus':'Concentration','v35_c_notes':'Notes'},
 'de-DE': {
  'version_v35':'35.0','wn35_title':'Neuigkeiten in 35.0','wn_desc35':'35.0 AI & Productivity: lokaler Assistent, Zwischenablage-Verlauf, Benachrichtigungen, Fokus-Sitzungen und Notizen.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'Fünf Produktivitäts-Apps','wn35_apps_d':'Assistent, Zwischenablage, Benachrichtigungen, Fokus und Notizen über Start und Befehlspalette verfügbar.',
  'wn35_settings':'Einstellungen und Diagnose erweitert','wn35_settings_d':'Neue Seite „KI und Produktivität“ in den Fluent-Einstellungen und fünf Diagnose-Prüfungen.',
  'welcome_body_v35':'Installation abgeschlossen. 35.0 AI & Productivity: Assistent, Zwischenablage, Benachrichtigungen, Fokus und Notizen.',
  'app_assistant':'Assistent','app_clipboard':'Zwischenablage-Verlauf','app_notifications':'Benachrichtigungen','app_focus':'Fokus-Sitzungen','app_stickies':'Notizen','set_smart':'KI und Produktivität',
  'v35_hello':'Hallo, ich bin dein lokaler Assistent. Ich kann das Design wechseln, die Datenträgerverwaltung öffnen oder eine Fokus-Sitzung starten.',
  'v35_note_sample':'Hier klicken, um die Notiz zu bearbeiten.','v35_notice_welcome':'Willkommen bei 35.0 AI & Productivity.','v35_notice_release':'Fünf neue Produktivitäts-Apps sind bereit.','v35_notice_new':'Eine neue Systembenachrichtigung.',
  'v35_assistant_sub':'Lokaler regelbasierter Assistent, offline nutzbar.','v35_ask_ph':'Befehl eingeben, z. B. „dunkel“','v35_send':'Senden',
  'v35_done_dark':'Dunkles Design aktiviert.','v35_done_light':'Helles Design aktiviert.','v35_done_accent':'Akzentfarbe aktualisiert.','v35_done_disk':'Datenträgerverwaltung wird geöffnet.','v35_done_settings':'Einstellungen werden geöffnet.','v35_done_focus':'Fokus-Sitzungen werden geöffnet.','v35_done_clear':'Unterhaltung gelöscht.',
  'v35_help':'Ich kann Design und Akzentfarbe ändern, Datenträgerverwaltung/Einstellungen/Fokus öffnen oder die Unterhaltung löschen.',
  'v35_clip_sub':'Text speichern und jederzeit kopieren.','v35_clip_ph':'Text zum Speichern','v35_add':'Hinzufügen','v35_copy':'Kopieren','v35_delete':'Löschen','v35_empty':'Zwischenablage-Verlauf ist leer.',
  'v35_notice_sub':'Systembenachrichtigungen anzeigen und verwalten.','v35_read_all':'Alle gelesen','v35_read':'Gelesen','v35_mark_read':'Als gelesen markieren',
  'v35_focus_sub':'Dauer wählen und Fokus starten.','v35_start':'Start','v35_stop':'Stopp',
  'v35_sticky_sub':'Ideen festhalten und Farbe wechseln.','v35_color':'Farbe','v35_note_new':'Neue Notiz',
  'v35_set_assistant':'Lokaler Assistent','v35_set_assistant_d':'Design- und App-Aktionen über den Assistenten erlauben.','v35_set_notify':'Systembenachrichtigungen','v35_set_notify_d':'Neue Benachrichtigungen im Zentrum erlauben.',
  'v35_link_assistant_d':'Lokalen Assistenten öffnen.','v35_link_clip_d':'Zwischenablage-Verlauf öffnen.','v35_link_focus_d':'Fokus-Sitzungen öffnen.',
  'v35_c_assistant':'Assistent','v35_c_clip':'Zwischenablage','v35_c_notice':'Benachrichtigungen','v35_c_focus':'Fokus','v35_c_notes':'Notizen'},
 'es-ES': {
  'version_v35':'35.0','wn35_title':'Novedades de 35.0','wn_desc35':'35.0 AI & Productivity: asistente local, historial del portapapeles, notificaciones, sesiones de enfoque y notas.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'Cinco aplicaciones de productividad','wn35_apps_d':'Asistente, portapapeles, notificaciones, enfoque y notas disponibles desde Inicio y la paleta.',
  'wn35_settings':'Ajustes y diagnóstico ampliados','wn35_settings_d':'Nueva página IA y productividad en Ajustes Fluent y cinco comprobaciones nuevas en diagnóstico.',
  'welcome_body_v35':'Instalación completada. 35.0 AI & Productivity: asistente, portapapeles, notificaciones, enfoque y notas.',
  'app_assistant':'Asistente','app_clipboard':'Historial del portapapeles','app_notifications':'Notificaciones','app_focus':'Sesiones de enfoque','app_stickies':'Notas','set_smart':'IA y productividad',
  'v35_hello':'Hola, soy tu asistente local. Puedo cambiar el tema, abrir Administración de discos o iniciar una sesión de enfoque.',
  'v35_note_sample':'Haz clic aquí para editar la nota.','v35_notice_welcome':'Bienvenido a 35.0 AI & Productivity.','v35_notice_release':'Cinco nuevas aplicaciones de productividad están listas.','v35_notice_new':'Una nueva notificación del sistema.',
  'v35_assistant_sub':'Asistente local basado en reglas; funciona sin conexión.','v35_ask_ph':'Escribe un comando, p. ej. «modo oscuro»','v35_send':'Enviar',
  'v35_done_dark':'Tema oscuro activado.','v35_done_light':'Tema claro activado.','v35_done_accent':'Color de acento actualizado.','v35_done_disk':'Abriendo Administración de discos.','v35_done_settings':'Abriendo Ajustes.','v35_done_focus':'Abriendo sesiones de enfoque.','v35_done_clear':'Conversación borrada.',
  'v35_help':'Puedo cambiar tema y color de acento, abrir discos/ajustes/enfoque o borrar la conversación.',
  'v35_clip_sub':'Guarda texto útil y cópialo cuando quieras.','v35_clip_ph':'Texto a guardar','v35_add':'Añadir','v35_copy':'Copiar','v35_delete':'Eliminar','v35_empty':'El historial está vacío.',
  'v35_notice_sub':'Ver y gestionar notificaciones del sistema.','v35_read_all':'Todo leído','v35_read':'Leído','v35_mark_read':'Marcar como leído',
  'v35_focus_sub':'Elige la duración y empieza.','v35_start':'Iniciar','v35_stop':'Detener',
  'v35_sticky_sub':'Anota ideas y cambia el color.','v35_color':'Color','v35_note_new':'Nueva nota',
  'v35_set_assistant':'Asistente local','v35_set_assistant_d':'Permitir acciones de tema y apps mediante el asistente.','v35_set_notify':'Notificaciones del sistema','v35_set_notify_d':'Permitir nuevas notificaciones en el centro.',
  'v35_link_assistant_d':'Abrir el asistente local.','v35_link_clip_d':'Abrir el historial del portapapeles.','v35_link_focus_d':'Abrir sesiones de enfoque.',
  'v35_c_assistant':'Asistente','v35_c_clip':'Portapapeles','v35_c_notice':'Notificaciones','v35_c_focus':'Enfoque','v35_c_notes':'Notas'},
 'pt-BR': {
  'version_v35':'35.0','wn35_title':'Novidades do 35.0','wn_desc35':'35.0 AI & Productivity: assistente local, histórico da área de transferência, notificações, sessões de foco e notas adesivas.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'Cinco apps de produtividade','wn35_apps_d':'Assistente, área de transferência, notificações, foco e notas disponíveis no Início e na paleta de comandos.',
  'wn35_settings':'Configurações e diagnóstico ampliados','wn35_settings_d':'Nova página IA e produtividade nas Configurações Fluent e cinco checagens no diagnóstico.',
  'welcome_body_v35':'Instalação concluída. 35.0 AI & Productivity: assistente, área de transferência, notificações, foco e notas.',
  'app_assistant':'Assistente','app_clipboard':'Histórico da área de transferência','app_notifications':'Notificações','app_focus':'Sessões de foco','app_stickies':'Notas adesivas','set_smart':'IA e produtividade',
  'v35_hello':'Olá, sou seu assistente local. Posso mudar o tema, abrir o Gerenciamento de Disco ou iniciar uma sessão de foco.',
  'v35_note_sample':'Clique aqui para editar esta nota.','v35_notice_welcome':'Bem-vindo ao 35.0 AI & Productivity.','v35_notice_release':'Cinco novos apps de produtividade estão prontos.','v35_notice_new':'Uma nova notificação do sistema.',
  'v35_assistant_sub':'Assistente local baseado em regras; funciona offline.','v35_ask_ph':'Digite um comando, ex.: "modo escuro"','v35_send':'Enviar',
  'v35_done_dark':'Tema escuro ativado.','v35_done_light':'Tema claro ativado.','v35_done_accent':'Cor de destaque atualizada.','v35_done_disk':'Abrindo Gerenciamento de Disco.','v35_done_settings':'Abrindo Configurações.','v35_done_focus':'Abrindo sessões de foco.','v35_done_clear':'Conversa apagada.',
  'v35_help':'Posso mudar tema e cor de destaque, abrir disco/configurações/foco ou apagar a conversa.',
  'v35_clip_sub':'Salve textos úteis e copie quando quiser.','v35_clip_ph':'Texto para salvar','v35_add':'Adicionar','v35_copy':'Copiar','v35_delete':'Excluir','v35_empty':'Histórico vazio.',
  'v35_notice_sub':'Ver e gerenciar notificações do sistema.','v35_read_all':'Tudo lido','v35_read':'Lido','v35_mark_read':'Marcar como lido',
  'v35_focus_sub':'Escolha a duração e comece.','v35_start':'Iniciar','v35_stop':'Parar',
  'v35_sticky_sub':'Anote ideias e mude a cor.','v35_color':'Cor','v35_note_new':'Nova nota',
  'v35_set_assistant':'Assistente local','v35_set_assistant_d':'Permitir ações de tema e apps pelo assistente.','v35_set_notify':'Notificações do sistema','v35_set_notify_d':'Permitir novas notificações no centro.',
  'v35_link_assistant_d':'Abrir o assistente local.','v35_link_clip_d':'Abrir o histórico da área de transferência.','v35_link_focus_d':'Abrir sessões de foco.',
  'v35_c_assistant':'Assistente','v35_c_clip':'Área de transferência','v35_c_notice':'Notificações','v35_c_focus':'Foco','v35_c_notes':'Notas'},
 'zh-HK': {
  'version_v35':'35.0','wn35_title':'35.0 有咩新功能','wn_desc35':'35.0 智慧與效率版本：本機智慧助理、剪貼簿記錄、通知中心、專注時段與便箋。',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'五個效率應用程式','wn35_apps_d':'智慧助理、剪貼簿記錄、通知中心、專注時段同便箋，全部可從開始功能表同命令選擇區開啟。',
  'wn35_settings':'設定與診斷同步擴充','wn35_settings_d':'Fluent 設定新增「智慧與效率」頁，診斷中心加入五個新應用程式檢查。',
  'welcome_body_v35':'安裝已完成。35.0 智慧與效率版本：助理、剪貼簿、通知、專注同便箋。',
  'app_assistant':'智慧助理','app_clipboard':'剪貼簿記錄','app_notifications':'通知中心','app_focus':'專注時段','app_stickies':'便箋','set_smart':'智慧與效率',
  'v35_hello':'你好，我是本機智慧助理。可以讓我切換主題、開啟磁碟管理或專注時段。',
  'v35_note_sample':'點這裡編輯便箋。','v35_notice_welcome':'歡迎使用 35.0 智慧與效率版本。','v35_notice_release':'五個新效率應用程式已就緒。','v35_notice_new':'新的系統通知。',
  'v35_assistant_sub':'本機規則助理，不需網路也能使用。','v35_ask_ph':'輸入指令，例如「切換到深色」','v35_send':'傳送',
  'v35_done_dark':'已切換到深色主題。','v35_done_light':'已切換到淺色主題。','v35_done_accent':'強調色已更新。','v35_done_disk':'正在開啟磁碟管理。','v35_done_settings':'正在開啟設定。','v35_done_focus':'正在開啟專注時段。','v35_done_clear':'對話已清空。',
  'v35_help':'我可以切換深色/淺色主題、變更強調色、開啟磁碟管理/設定/專注時段，或清空對話。',
  'v35_clip_sub':'儲存常用文字，隨時複製。','v35_clip_ph':'輸入要儲存的文字','v35_add':'新增','v35_copy':'複製','v35_delete':'刪除','v35_empty':'剪貼簿記錄為空。',
  'v35_notice_sub':'檢視與管理系統通知。','v35_read_all':'全部已讀','v35_read':'已讀','v35_mark_read':'標為已讀',
  'v35_focus_sub':'選擇時長並開始專注時段。','v35_start':'開始','v35_stop':'停止',
  'v35_sticky_sub':'記錄想法，顏色可切換。','v35_color':'換色','v35_note_new':'新便箋',
  'v35_set_assistant':'本機智慧助理','v35_set_assistant_d':'允許透過助理執行主題與應用程式操作。','v35_set_notify':'系統通知','v35_set_notify_d':'允許通知中心接收新通知。',
  'v35_link_assistant_d':'開啟本機智慧助理。','v35_link_clip_d':'開啟剪貼簿記錄。','v35_link_focus_d':'開啟專注時段。',
  'v35_c_assistant':'智慧助理','v35_c_clip':'剪貼簿記錄','v35_c_notice':'通知中心','v35_c_focus':'專注時段','v35_c_notes':'便箋'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v35_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
