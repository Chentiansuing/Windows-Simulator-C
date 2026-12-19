# -*- coding: utf-8 -*-
"""36.0 Alpha 3 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36a3':'36.0 α3','wn36a3_title':'Nouveautés de 36.0 Alpha 3','wn_desc36a3':'36.0 Alpha 3 sur main : Mail Hub 2.0 et Centre de notifications 2.0, avec 11 langues.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'Mail Hub 2.0','wn36a3_mail_d':'Dossiers, recherche, filtre non lus, étoiles, étiquettes, brouillons, pièces jointes, réponse, transfert et réponse rapide.',
  'wn36a3_notify':'Centre de notifications 2.0','wn36a3_notify_d':'Groupement par application, mode Ne pas déranger, interrupteurs par application, report, historique et notifications de test.',
  'wn36a3_alpha2':'À propos d’Alpha 2','wn36a3_alpha2_d':'Alpha 2 a été publié comme projet indépendant Winexplore ; main passe donc directement d’Alpha 1 à Alpha 3. Voir le README.',
  'welcome_body_v36a3':'Installation terminée. 36.0 Alpha 3 : Mail Hub 2.0 et Centre de notifications 2.0.',
  'app_mailhub':'Mail Hub','app_notifyhub':'Notifications 2.0','set_mailnotify':'Courrier et notifications',
  'v36a3_compose':'Nouveau message','v36a3_search':'Rechercher','v36a3_all':'Tout','v36a3_unread':'Non lus','v36a3_no_mail':'Aucun message.',
  'v36a3_f_inbox':'Boîte de réception','v36a3_f_starred':'Étoilés','v36a3_f_drafts':'Brouillons','v36a3_f_sent':'Envoyés','v36a3_f_archive':'Archives','v36a3_f_trash':'Corbeille',
  'v36a3_read':'Marquer lu','v36a3_reply':'Répondre','v36a3_forward':'Transférer','v36a3_delete':'Supprimer','v36a3_attach':'Pièce jointe','v36a3_quick':'Réponse rapide','v36a3_send':'Envoyer',
  'v36a3_sig':'Signature','v36a3_to':'À','v36a3_subject':'Objet','v36a3_body':'Message','v36a3_draft':'Enregistrer brouillon','v36a3_mark_read':'Marquer lu',
  'v36a3_nc_sub':'Historique groupé par application','v36a3_nc_all':'Tout','v36a3_nc_unread':'Non lus','v36a3_nc_settings':'Paramètres','v36a3_test':'Notification de test','v36a3_no_notice':'Aucune notification.',
  'v36a3_app_mail':'Courrier','v36a3_app_system':'Système','v36a3_app_security':'Sécurité','v36a3_snooze':'Reporter','v36a3_view':'Voir','v36a3_mark_all':'Tout lire','v36a3_clear':'Tout effacer','v36a3_history':'Historique','v36a3_dnd':'Ne pas déranger',
  'v36a3_new_mail':'Nouveau message','v36a3_new_mail_d':'Vous avez un nouveau message.','v36a3_ready':'Système prêt','v36a3_ready_d':'36.0 Alpha 3 est prêt.',
  'v36a3_ok':'Vérification de sécurité terminée','v36a3_ok_d':'Données locales stockées sur cet appareil.','v36a3_sent':'Message envoyé','v36a3_sent_d':'Le message a été déplacé vers Envoyés.','v36a3_test_d':'Ceci est une notification de test.',
  'v36a3_link_mail_d':'Ouvrir le Mail Hub amélioré.','v36a3_link_notify_d':'Ouvrir le Centre de notifications amélioré.','v36a3_c_mail':'Mail Hub','v36a3_c_notify':'Notifications'},
 'de-DE': {
  'version_v36a3':'36.0 α3','wn36a3_title':'Neuigkeiten in 36.0 Alpha 3','wn_desc36a3':'36.0 Alpha 3 im mainline: Mail Hub 2.0 und Benachrichtigungscenter 2.0, mit 11 Sprachen.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'Mail Hub 2.0','wn36a3_mail_d':'Ordner, Suche, Ungelesen-Filter, Sterne, Labels, Entwürfe, Anhänge, Antwort, Weiterleiten und Schnellantwort.',
  'wn36a3_notify':'Benachrichtigungscenter 2.0','wn36a3_notify_d':'App-Gruppierung, Nicht stören, App-Schalter, Später erinnern, Verlauf und Testbenachrichtigungen.',
  'wn36a3_alpha2':'Über Alpha 2','wn36a3_alpha2_d':'Alpha 2 wurde als separates Projekt Winexplore veröffentlicht; main springt daher von Alpha 1 direkt zu Alpha 3. Siehe README.',
  'welcome_body_v36a3':'Installation abgeschlossen. 36.0 Alpha 3: Mail Hub 2.0 und Benachrichtigungscenter 2.0.',
  'app_mailhub':'Mail Hub','app_notifyhub':'Benachrichtigungen 2.0','set_mailnotify':'Mail und Benachrichtigungen',
  'v36a3_compose':'Neue E-Mail','v36a3_search':'E-Mail suchen','v36a3_all':'Alle','v36a3_unread':'Ungelesen','v36a3_no_mail':'Keine E-Mails.',
  'v36a3_f_inbox':'Posteingang','v36a3_f_starred':'Markiert','v36a3_f_drafts':'Entwürfe','v36a3_f_sent':'Gesendet','v36a3_f_archive':'Archiv','v36a3_f_trash':'Papierkorb',
  'v36a3_read':'Als gelesen markieren','v36a3_reply':'Antworten','v36a3_forward':'Weiterleiten','v36a3_delete':'Löschen','v36a3_attach':'Anhang','v36a3_quick':'Schnellantwort','v36a3_send':'Senden',
  'v36a3_sig':'E-Mail-Signatur','v36a3_to':'An','v36a3_subject':'Betreff','v36a3_body':'Nachricht','v36a3_draft':'Entwurf speichern','v36a3_mark_read':'Als gelesen markieren',
  'v36a3_nc_sub':'Nach App gruppierter Verlauf','v36a3_nc_all':'Alle','v36a3_nc_unread':'Ungelesen','v36a3_nc_settings':'Einstellungen','v36a3_test':'Testbenachrichtigung','v36a3_no_notice':'Keine Benachrichtigungen.',
  'v36a3_app_mail':'Mail','v36a3_app_system':'System','v36a3_app_security':'Sicherheit','v36a3_snooze':'Später','v36a3_view':'Ansehen','v36a3_mark_all':'Alle gelesen','v36a3_clear':'Alle löschen','v36a3_history':'Verlauf','v36a3_dnd':'Nicht stören',
  'v36a3_new_mail':'Neue E-Mail','v36a3_new_mail_d':'Sie haben eine neue E-Mail.','v36a3_ready':'System bereit','v36a3_ready_d':'36.0 Alpha 3 ist bereit.',
  'v36a3_ok':'Sicherheitsprüfung abgeschlossen','v36a3_ok_d':'Lokale Daten auf diesem Gerät gespeichert.','v36a3_sent':'E-Mail gesendet','v36a3_sent_d':'Die Nachricht wurde nach Gesendet verschoben.','v36a3_test_d':'Dies ist eine Testbenachrichtigung.',
  'v36a3_link_mail_d':'Verbesserten Mail Hub öffnen.','v36a3_link_notify_d':'Verbessertes Benachrichtigungscenter öffnen.','v36a3_c_mail':'Mail Hub','v36a3_c_notify':'Benachrichtigungen'},
 'es-ES': {
  'version_v36a3':'36.0 α3','wn36a3_title':'Novedades de 36.0 Alpha 3','wn_desc36a3':'36.0 Alpha 3 en main: Mail Hub 2.0 y Centro de notificaciones 2.0, con 11 idiomas.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'Mail Hub 2.0','wn36a3_mail_d':'Carpetas, búsqueda, filtro de no leídos, estrellas, etiquetas, borradores, adjuntos, responder, reenviar y respuesta rápida.',
  'wn36a3_notify':'Centro de notificaciones 2.0','wn36a3_notify_d':'Agrupación por app, No molestar, interruptores por app, posponer, historial y notificaciones de prueba.',
  'wn36a3_alpha2':'Sobre Alpha 2','wn36a3_alpha2_d':'Alpha 2 se publicó como proyecto independiente Winexplore; main pasa directamente de Alpha 1 a Alpha 3. El README lo explica.',
  'welcome_body_v36a3':'Instalación completada. 36.0 Alpha 3: Mail Hub 2.0 y Centro de notificaciones 2.0.',
  'app_mailhub':'Mail Hub','app_notifyhub':'Notificaciones 2.0','set_mailnotify':'Correo y notificaciones',
  'v36a3_compose':'Nuevo correo','v36a3_search':'Buscar correo','v36a3_all':'Todo','v36a3_unread':'No leídos','v36a3_no_mail':'No hay correo.',
  'v36a3_f_inbox':'Bandeja de entrada','v36a3_f_starred':'Destacados','v36a3_f_drafts':'Borradores','v36a3_f_sent':'Enviados','v36a3_f_archive':'Archivo','v36a3_f_trash':'Papelera',
  'v36a3_read':'Marcar leído','v36a3_reply':'Responder','v36a3_forward':'Reenviar','v36a3_delete':'Eliminar','v36a3_attach':'Adjunto','v36a3_quick':'Respuesta rápida','v36a3_send':'Enviar',
  'v36a3_sig':'Firma','v36a3_to':'Para','v36a3_subject':'Asunto','v36a3_body':'Mensaje','v36a3_draft':'Guardar borrador','v36a3_mark_read':'Marcar leído',
  'v36a3_nc_sub':'Historial agrupado por app','v36a3_nc_all':'Todo','v36a3_nc_unread':'No leídos','v36a3_nc_settings':'Ajustes','v36a3_test':'Notificación de prueba','v36a3_no_notice':'Sin notificaciones.',
  'v36a3_app_mail':'Correo','v36a3_app_system':'Sistema','v36a3_app_security':'Seguridad','v36a3_snooze':'Posponer','v36a3_view':'Ver','v36a3_mark_all':'Todo leído','v36a3_clear':'Borrar todo','v36a3_history':'Historial','v36a3_dnd':'No molestar',
  'v36a3_new_mail':'Nuevo correo','v36a3_new_mail_d':'Tienes un correo nuevo.','v36a3_ready':'Sistema listo','v36a3_ready_d':'36.0 Alpha 3 está listo.',
  'v36a3_ok':'Comprobación de seguridad completada','v36a3_ok_d':'Datos locales guardados en este dispositivo.','v36a3_sent':'Correo enviado','v36a3_sent_d':'El mensaje se movió a Enviados.','v36a3_test_d':'Esta es una notificación de prueba.',
  'v36a3_link_mail_d':'Abrir el Mail Hub mejorado.','v36a3_link_notify_d':'Abrir el centro de notificaciones mejorado.','v36a3_c_mail':'Mail Hub','v36a3_c_notify':'Notificaciones'},
 'pt-BR': {
  'version_v36a3':'36.0 α3','wn36a3_title':'Novidades do 36.0 Alpha 3','wn_desc36a3':'36.0 Alpha 3 no main: Mail Hub 2.0 e Central de Notificações 2.0, com 11 idiomas.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'Mail Hub 2.0','wn36a3_mail_d':'Pastas, busca, filtro de não lidos, estrelas, rótulos, rascunhos, anexos, responder, encaminhar e resposta rápida.',
  'wn36a3_notify':'Central de Notificações 2.0','wn36a3_notify_d':'Agrupamento por app, Não perturbe, interruptores por app, lembrar depois, histórico e notificação de teste.',
  'wn36a3_alpha2':'Sobre o Alpha 2','wn36a3_alpha2_d':'O Alpha 2 foi lançado como projeto separado Winexplore; o main vai direto do Alpha 1 ao Alpha 3. O README explica.',
  'welcome_body_v36a3':'Instalação concluída. 36.0 Alpha 3: Mail Hub 2.0 e Central de Notificações 2.0.',
  'app_mailhub':'Mail Hub','app_notifyhub':'Notificações 2.0','set_mailnotify':'Email e notificações',
  'v36a3_compose':'Novo email','v36a3_search':'Buscar email','v36a3_all':'Tudo','v36a3_unread':'Não lidos','v36a3_no_mail':'Nenhum email.',
  'v36a3_f_inbox':'Caixa de entrada','v36a3_f_starred':'Starred','v36a3_f_drafts':'Rascunhos','v36a3_f_sent':'Enviados','v36a3_f_archive':'Arquivo','v36a3_f_trash':'Lixeira',
  'v36a3_read':'Marcar lido','v36a3_reply':'Responder','v36a3_forward':'Encaminhar','v36a3_delete':'Excluir','v36a3_attach':'Anexo','v36a3_quick':'Resposta rápida','v36a3_send':'Enviar',
  'v36a3_sig':'Assinatura','v36a3_to':'Para','v36a3_subject':'Assunto','v36a3_body':'Mensagem','v36a3_draft':'Salvar rascunho','v36a3_mark_read':'Marcar lido',
  'v36a3_nc_sub':'Histórico agrupado por app','v36a3_nc_all':'Tudo','v36a3_nc_unread':'Não lidos','v36a3_nc_settings':'Configurações','v36a3_test':'Notificação de teste','v36a3_no_notice':'Sem notificações.',
  'v36a3_app_mail':'Email','v36a3_app_system':'Sistema','v36a3_app_security':'Segurança','v36a3_snooze':'Lembrar depois','v36a3_view':'Ver','v36a3_mark_all':'Tudo lido','v36a3_clear':'Limpar tudo','v36a3_history':'Histórico','v36a3_dnd':'Não perturbe',
  'v36a3_new_mail':'Novo email','v36a3_new_mail_d':'Você tem um novo email.','v36a3_ready':'Sistema pronto','v36a3_ready_d':'36.0 Alpha 3 está pronto.',
  'v36a3_ok':'Verificação de segurança concluída','v36a3_ok_d':'Dados locais armazenados neste dispositivo.','v36a3_sent':'Email enviado','v36a3_sent_d':'A mensagem foi movida para Enviados.','v36a3_test_d':'Esta é uma notificação de teste.',
  'v36a3_link_mail_d':'Abrir o Mail Hub aprimorado.','v36a3_link_notify_d':'Abrir a Central de Notificações aprimorada.','v36a3_c_mail':'Mail Hub','v36a3_c_notify':'Notificações'},
 'zh-HK': {
  'version_v36a3':'36.0 α3','wn36a3_title':'36.0 Alpha 3 有咩新功能','wn_desc36a3':'36.0 Alpha 3 主線版本：郵件中心 2.0 與通知中心 2.0，補上 11 種語言。',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'郵件中心 2.0','wn36a3_mail_d':'資料夾、搜尋、未讀篩選、星標、標籤、草稿、附件、回覆、轉寄同快速回覆。',
  'wn36a3_notify':'通知中心 2.0','wn36a3_notify_d':'按應用程式分組、勿擾模式、應用程式開關、稍後提醒、通知記錄同測試通知。',
  'wn36a3_alpha2':'關於 Alpha 2','wn36a3_alpha2_d':'Alpha 2 按計劃作為獨立專案 Winexplore 發布，所以 main 主線由 Alpha 1 直接跳到 Alpha 3；README 有完整說明。',
  'welcome_body_v36a3':'安裝已完成。36.0 Alpha 3：郵件中心 2.0 與通知中心 2.0。',
  'app_mailhub':'郵件中心','app_notifyhub':'通知中心 2.0','set_mailnotify':'郵件與通知',
  'v36a3_compose':'新郵件','v36a3_search':'搜尋郵件','v36a3_all':'全部','v36a3_unread':'未讀','v36a3_no_mail':'這裡還沒有郵件。',
  'v36a3_f_inbox':'收件匣','v36a3_f_starred':'已加星標','v36a3_f_drafts':'草稿','v36a3_f_sent':'已寄出','v36a3_f_archive':'封存','v36a3_f_trash':'已刪除',
  'v36a3_read':'標為已讀','v36a3_reply':'回覆','v36a3_forward':'轉寄','v36a3_delete':'刪除','v36a3_attach':'附件','v36a3_quick':'快速回覆','v36a3_send':'傳送',
  'v36a3_sig':'郵件簽名','v36a3_to':'收件人','v36a3_subject':'主題','v36a3_body':'內文','v36a3_draft':'存草稿','v36a3_mark_read':'標為已讀',
  'v36a3_nc_sub':'按應用程式分組的通知記錄','v36a3_nc_all':'全部','v36a3_nc_unread':'未讀','v36a3_nc_settings':'設定','v36a3_test':'測試通知','v36a3_no_notice':'沒有通知。',
  'v36a3_app_mail':'郵件','v36a3_app_system':'系統','v36a3_app_security':'安全性','v36a3_snooze':'稍後提醒','v36a3_view':'檢視','v36a3_mark_all':'全部已讀','v36a3_clear':'全部清除','v36a3_history':'通知記錄','v36a3_dnd':'勿擾模式',
  'v36a3_new_mail':'新郵件','v36a3_new_mail_d':'你有一封新郵件，點擊可查看。','v36a3_ready':'系統就緒','v36a3_ready_d':'36.0 Alpha 3 已準備就緒。',
  'v36a3_ok':'安全檢查完成','v36a3_ok_d':'本機資料同偏好設定保存在此裝置上。','v36a3_sent':'郵件已傳送','v36a3_sent_d':'郵件已放入「已寄出」資料夾。','v36a3_test_d':'這是一則測試通知。',
  'v36a3_link_mail_d':'開啟增強的郵件中心。','v36a3_link_notify_d':'開啟增強的通知中心。','v36a3_c_mail':'郵件中心','v36a3_c_notify':'通知中心'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36a3_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
