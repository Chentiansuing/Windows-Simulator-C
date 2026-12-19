# -*- coding: utf-8 -*-
"""36.0 Beta 1 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36b1':'36.0 B1','wn36b1_title':'Nouveautés de 36.0 Beta 1','wn_desc36b1':'Bêta publique : centre bêta, commentaires, problèmes connus, canaux de mise à jour et validation bêta.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Centre bêta','wn36b1_center_d':'Infos de build, commentaires, problèmes connus, canaux et validation.',
  'wn36b1_feedback':'Centre de commentaires','wn36b1_feedback_d':'Envoyez des bugs, fonctionnalités, UI et autres commentaires avec vote.',
  'wn36b1_settings':'Paramètres et diagnostic','wn36b1_settings_d':'Page Bêta dans les Paramètres Fluent et trois contrôles de diagnostic.',
  'welcome_body_v36b1':'Installation terminée. 36.0 Beta 1 — bêta publique.',
  'app_betacenter':'Centre bêta','app_feedback':'Centre de commentaires','app_knownissues':'Problèmes connus','app_channels':'Canaux de mise à jour','set_beta':'Bêta',
  'v36b1_center_sub':'Entrée de la bêta publique 36.0.','v36b1_channel':'Canal actuel','v36b1_hero_d':'Première bêta publique après Build 70a — collecter les avis et préparer la version finale.','v36b1_send_feedback':'Envoyer un commentaire',
  'v36b1_signoff':'Validation bêta','v36b1_signoff_d':'Autoriser la validation bêta dans les Paramètres.','v36b1_signed_d':'Validé — Beta 1 réussi.','v36b1_unsigned_d':'Non validé — consultez les commentaires et problèmes.','v36b1_sign':'Valider','v36b1_undo':'Annuler la validation','v36b1_build':'Build',
  'v36b1_feedback_sub':'Envoyer, consulter et voter.','v36b1_cat_bug':'Bug','v36b1_cat_feature':'Fonctionnalité','v36b1_cat_ui':'Interface','v36b1_cat_other':'Autre','v36b1_new':'Nouveau','v36b1_triaged':'Trié',
  'v36b1_fb_title':'Titre','v36b1_fb_body':'Détails','v36b1_submit':'Envoyer','v36b1_submitted':'Commentaire envoyé',
  'v36b1_issues_sub':'Problèmes connus actuels.','v36b1_i1':'Trim vidéo : WEBM uniquement','v36b1_i1_d':'L’enregistrement navigateur exporte en WEBM ; autres formats à venir.','v36b1_i2':'Capture d’écran : autorisation requise','v36b1_i2_d':'Le navigateur demande le partage d’écran à la première utilisation.','v36b1_i3':'Import : clés locales uniquement','v36b1_i3_d':'Restaure les clés commençant par win11_ / winexplore_.','v36b1_i4':'Animations selon le système','v36b1_i4_d':'La réduction des animations du système raccourcit les transitions.','v36b1_high':'Élevé','v36b1_medium':'Moyen','v36b1_low':'Faible',
  'v36b1_channels_sub':'Choisir un canal de mise à jour.','v36b1_ch_releasepreview':'Aperçu de version','v36b1_ch_releasepreview_d':'Canal d’aperçu plus stable.','v36b1_ch_beta':'Bêta','v36b1_ch_beta_d':'Canal bêta public actuel.','v36b1_ch_dev':'Développement','v36b1_ch_dev_d':'Dernières fonctions, stabilité réduite.','v36b1_diag':'Inclure les diagnostics','v36b1_channel_saved':'Canal enregistré',
  'v36b1_link_center_d':'Ouvrir le centre bêta.','v36b1_link_feedback_d':'Ouvrir les commentaires.','v36b1_link_issues_d':'Ouvrir les problèmes connus.','v36b1_link_channels_d':'Ouvrir les canaux.',
  'v36b1_c_center':'Centre bêta','v36b1_c_feedback':'Commentaires','v36b1_c_channels':'Canaux'},
 'de-DE': {
  'version_v36b1':'36.0 B1','wn36b1_title':'Neuigkeiten in 36.0 Beta 1','wn_desc36b1':'Öffentliche Beta: Beta-Center, Feedback, bekannte Probleme, Update-Kanäle und Beta-Freigabe.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta-Center','wn36b1_center_d':'Build-Info, Feedback, bekannte Probleme, Kanäle und Freigabe.',
  'wn36b1_feedback':'Feedback-Hub','wn36b1_feedback_d':'Bugs, Features, UI und anderes Feedback mit Abstimmung senden.',
  'wn36b1_settings':'Einstellungen & Diagnose','wn36b1_settings_d':'Seite Beta in den Fluent-Einstellungen und drei Diagnoseprüfungen.',
  'welcome_body_v36b1':'Installation abgeschlossen. 36.0 Beta 1 — öffentliche Beta.',
  'app_betacenter':'Beta-Center','app_feedback':'Feedback-Hub','app_knownissues':'Bekannte Probleme','app_channels':'Update-Kanäle','set_beta':'Beta',
  'v36b1_center_sub':'Einstieg in die öffentliche 36.0-Beta.','v36b1_channel':'Aktueller Kanal','v36b1_hero_d':'Erste öffentliche Beta nach Build 70a — Feedback sammeln und Release vorbereiten.','v36b1_send_feedback':'Feedback senden',
  'v36b1_signoff':'Beta-Freigabe','v36b1_signoff_d':'Beta-Freigabe in den Einstellungen umschalten.','v36b1_signed_d':'Freigegeben — Beta 1 bestanden.','v36b1_unsigned_d':'Nicht freigegeben — Feedback und Probleme prüfen.','v36b1_sign':'Freigeben','v36b1_undo':'Freigabe widerrufen','v36b1_build':'Build',
  'v36b1_feedback_sub':'Senden, ansehen und abstimmen.','v36b1_cat_bug':'Fehler','v36b1_cat_feature':'Funktion','v36b1_cat_ui':'Oberfläche','v36b1_cat_other':'Sonstiges','v36b1_new':'Neu','v36b1_triaged':'Sortiert',
  'v36b1_fb_title':'Titel','v36b1_fb_body':'Details','v36b1_submit':'Senden','v36b1_submitted':'Feedback gesendet',
  'v36b1_issues_sub':'Aktuelle bekannte Probleme.','v36b1_i1':'Video-Trim nur WEBM','v36b1_i1_d':'Browser-Aufnahme exportiert derzeit WEBM; weitere Formate folgen.','v36b1_i2':'Bildschirmaufnahme braucht Erlaubnis','v36b1_i2_d':'Beim ersten Start wird Bildschirmfreigabe angefragt.','v36b1_i3':'Import nur lokale Schlüssel','v36b1_i3_d':'Schlüssel mit win11_ / winexplore_ werden wiederhergestellt.','v36b1_i4':'Animationen folgen System','v36b1_i4_d':'Reduzierte Bewegung im OS verkürzt Übergänge.','v36b1_high':'Hoch','v36b1_medium':'Mittel','v36b1_low':'Niedrig',
  'v36b1_channels_sub':'Update-Kanal wählen.','v36b1_ch_releasepreview':'Release Preview','v36b1_ch_releasepreview_d':'Stabilerer Vorschau-Kanal.','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'Aktueller öffentlicher Beta-Kanal.','v36b1_ch_dev':'Entwicklung','v36b1_ch_dev_d':'Neueste Funktionen, geringere Stabilität.','v36b1_diag':'Diagnose einschließen','v36b1_channel_saved':'Kanal gespeichert',
  'v36b1_link_center_d':'Beta-Center öffnen.','v36b1_link_feedback_d':'Feedback-Hub öffnen.','v36b1_link_issues_d':'Bekannte Probleme öffnen.','v36b1_link_channels_d':'Update-Kanäle öffnen.',
  'v36b1_c_center':'Beta-Center','v36b1_c_feedback':'Feedback-Hub','v36b1_c_channels':'Update-Kanäle'},
 'es-ES': {
  'version_v36b1':'36.0 B1','wn36b1_title':'Novedades de 36.0 Beta 1','wn_desc36b1':'Beta pública: centro beta, comentarios, problemas conocidos, canales y firma beta.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Centro beta','wn36b1_center_d':'Info de build, comentarios, problemas, canales y firma.',
  'wn36b1_feedback':'Centro de comentarios','wn36b1_feedback_d':'Envía errores, funciones, UI y otros comentarios con votos.',
  'wn36b1_settings':'Ajustes y diagnóstico','wn36b1_settings_d':'Página Beta en Ajustes Fluent y tres comprobaciones.',
  'welcome_body_v36b1':'Instalación completada. 36.0 Beta 1 — beta pública.',
  'app_betacenter':'Centro beta','app_feedback':'Centro de comentarios','app_knownissues':'Problemas conocidos','app_channels':'Canales de actualización','set_beta':'Beta',
  'v36b1_center_sub':'Entrada a la beta pública 36.0.','v36b1_channel':'Canal actual','v36b1_hero_d':'Primera beta pública tras Build 70a: recoger comentarios y preparar la versión final.','v36b1_send_feedback':'Enviar comentario',
  'v36b1_signoff':'Firma beta','v36b1_signoff_d':'Permitir alternar la firma beta en Ajustes.','v36b1_signed_d':'Firmado — Beta 1 superada.','v36b1_unsigned_d':'Sin firmar — revisa comentarios y problemas.','v36b1_sign':'Firmar','v36b1_undo':'Deshacer firma','v36b1_build':'Build',
  'v36b1_feedback_sub':'Enviar, revisar y votar.','v36b1_cat_bug':'Error','v36b1_cat_feature':'Función','v36b1_cat_ui':'Interfaz','v36b1_cat_other':'Otro','v36b1_new':'Nuevo','v36b1_triaged':'Clasificado',
  'v36b1_fb_title':'Título','v36b1_fb_body':'Detalles','v36b1_submit':'Enviar','v36b1_submitted':'Comentario enviado',
  'v36b1_issues_sub':'Problemas conocidos actuales.','v36b1_i1':'Recorte solo WEBM','v36b1_i1_d':'La grabación del navegador exporta WEBM; otros formatos vendrán.','v36b1_i2':'Captura necesita permiso','v36b1_i2_d':'El navegador pide compartir pantalla al primer uso.','v36b1_i3':'Importación solo claves locales','v36b1_i3_d':'Restaura claves que empiezan por win11_ / winexplore_.','v36b1_i4':'Animaciones según el sistema','v36b1_i4_d':'Reducir movimiento en el OS acorta las transiciones.','v36b1_high':'Alto','v36b1_medium':'Medio','v36b1_low':'Bajo',
  'v36b1_channels_sub':'Elegir canal de actualización.','v36b1_ch_releasepreview':'Vista previa','v36b1_ch_releasepreview_d':'Canal de vista previa más estable.','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'Canal beta público actual.','v36b1_ch_dev':'Desarrollo','v36b1_ch_dev_d':'Últimas funciones, menor estabilidad.','v36b1_diag':'Incluir diagnóstico','v36b1_channel_saved':'Canal guardado',
  'v36b1_link_center_d':'Abrir centro beta.','v36b1_link_feedback_d':'Abrir comentarios.','v36b1_link_issues_d':'Abrir problemas conocidos.','v36b1_link_channels_d':'Abrir canales.',
  'v36b1_c_center':'Centro beta','v36b1_c_feedback':'Comentarios','v36b1_c_channels':'Canales'},
 'pt-BR': {
  'version_v36b1':'36.0 B1','wn36b1_title':'Novidades do 36.0 Beta 1','wn_desc36b1':'Beta pública: centro beta, feedback, problemas conhecidos, canais e assinatura beta.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Centro beta','wn36b1_center_d':'Info do build, feedback, problemas, canais e assinatura.',
  'wn36b1_feedback':'Central de feedback','wn36b1_feedback_d':'Envie bugs, funções, UI e outros feedbacks com votação.',
  'wn36b1_settings':'Configurações e diagnóstico','wn36b1_settings_d':'Página Beta nas Configurações Fluent e três verificações.',
  'welcome_body_v36b1':'Instalação concluída. 36.0 Beta 1 — beta pública.',
  'app_betacenter':'Centro beta','app_feedback':'Central de feedback','app_knownissues':'Problemas conhecidos','app_channels':'Canais de atualização','set_beta':'Beta',
  'v36b1_center_sub':'Entrada da beta pública 36.0.','v36b1_channel':'Canal atual','v36b1_hero_d':'Primeira beta pública após o Build 70a — coletar feedback e preparar a versão final.','v36b1_send_feedback':'Enviar feedback',
  'v36b1_signoff':'Assinatura beta','v36b1_signoff_d':'Permitir alternar assinatura beta nas Configurações.','v36b1_signed_d':'Assinado — Beta 1 aprovado.','v36b1_unsigned_d':'Não assinado — revise feedback e problemas.','v36b1_sign':'Assinar','v36b1_undo':'Desfazer assinatura','v36b1_build':'Build',
  'v36b1_feedback_sub':'Enviar, revisar e votar.','v36b1_cat_bug':'Bug','v36b1_cat_feature':'Função','v36b1_cat_ui':'Interface','v36b1_cat_other':'Outro','v36b1_new':'Novo','v36b1_triaged':'Triado',
  'v36b1_fb_title':'Título','v36b1_fb_body':'Detalhes','v36b1_submit':'Enviar','v36b1_submitted':'Feedback enviado',
  'v36b1_issues_sub':'Problemas conhecidos atuais.','v36b1_i1':'Corte de vídeo só WEBM','v36b1_i1_d':'A gravação do navegador exporta WEBM; outros formatos virão.','v36b1_i2':'Captura precisa de permissão','v36b1_i2_d':'O navegador pede compartilhamento de tela no primeiro uso.','v36b1_i3':'Importação só chaves locais','v36b1_i3_d':'Restaura chaves que começam com win11_ / winexplore_.','v36b1_i4':'Animações seguem o sistema','v36b1_i4_d':'Reduzir movimento no SO encurta transições.','v36b1_high':'Alto','v36b1_medium':'Médio','v36b1_low':'Baixo',
  'v36b1_channels_sub':'Escolher canal de atualização.','v36b1_ch_releasepreview':'Prévia de versão','v36b1_ch_releasepreview_d':'Canal de prévia mais estável.','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'Canal beta público atual.','v36b1_ch_dev':'Desenvolvimento','v36b1_ch_dev_d':'Recursos mais recentes, menor estabilidade.','v36b1_diag':'Incluir diagnóstico','v36b1_channel_saved':'Canal salvo',
  'v36b1_link_center_d':'Abrir centro beta.','v36b1_link_feedback_d':'Abrir central de feedback.','v36b1_link_issues_d':'Abrir problemas conhecidos.','v36b1_link_channels_d':'Abrir canais.',
  'v36b1_c_center':'Centro beta','v36b1_c_feedback':'Feedback','v36b1_c_channels':'Canais'},
 'zh-HK': {
  'version_v36b1':'36.0 B1','wn36b1_title':'36.0 Beta 1 有咩新功能','wn_desc36b1':'公開測試版：Beta 中心、意見反應、已知問題、更新通道同 Beta 簽核。',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta 中心','wn36b1_center_d':'組建資訊、意見反應入口、已知問題、更新通道同簽核。',
  'wn36b1_feedback':'意見反應中心','wn36b1_feedback_d':'提交錯誤、功能、介面同其他反應，並支援投票。',
  'wn36b1_settings':'設定與診斷','wn36b1_settings_d':'Fluent 設定新增「Beta」頁；診斷中心加入三項檢查。',
  'welcome_body_v36b1':'安裝已完成。36.0 Beta 1 公開測試版。',
  'app_betacenter':'Beta 中心','app_feedback':'意見反應中心','app_knownissues':'已知問題','app_channels':'更新通道','set_beta':'Beta',
  'v36b1_center_sub':'36.0 公開測試版入口。','v36b1_channel':'目前通道','v36b1_hero_d':'Build 70a 後首個公開 Beta，收集反應並準備正式版。','v36b1_send_feedback':'提交反應',
  'v36b1_signoff':'Beta 簽核','v36b1_signoff_d':'允許在設定中切換 Beta 簽核狀態。','v36b1_signed_d':'已簽核，Beta 1 通過。','v36b1_unsigned_d':'尚未簽核，請查看反應同問題。','v36b1_sign':'簽核','v36b1_undo':'撤銷簽核','v36b1_build':'組建',
  'v36b1_feedback_sub':'提交、檢視並投票反應。','v36b1_cat_bug':'錯誤','v36b1_cat_feature':'功能','v36b1_cat_ui':'介面','v36b1_cat_other':'其他','v36b1_new':'新','v36b1_triaged':'已分類',
  'v36b1_fb_title':'反應標題','v36b1_fb_body':'詳細描述','v36b1_submit':'提交反應','v36b1_submitted':'反應已提交',
  'v36b1_issues_sub':'目前已知問題。','v36b1_i1':'影片剪輯僅支援 WEBM','v36b1_i1_d':'目前瀏覽器錄製匯出格式為 WEBM，其他格式將在後續版本加入。','v36b1_i2':'螢幕擷取需要授權','v36b1_i2_d':'首次使用截圖工具時瀏覽器會要求螢幕共用權限。','v36b1_i3':'設定匯入僅覆蓋本機索引鍵','v36b1_i3_d':'匯入僅還原 win11_ / winexplore_ 開頭的本機設定。','v36b1_i4':'部分動效受系統設定影響','v36b1_i4_d':'若系統啟用減少動態效果，過渡動畫會自動縮短。','v36b1_high':'高','v36b1_medium':'中','v36b1_low':'低',
  'v36b1_channels_sub':'選擇更新通道。','v36b1_ch_releasepreview':'發行預覽','v36b1_ch_releasepreview_d':'更穩定的預覽通道。','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'目前公開測試通道。','v36b1_ch_dev':'開發','v36b1_ch_dev_d':'最新功能，穩定性較低。','v36b1_diag':'附帶診斷資訊','v36b1_channel_saved':'更新通道已儲存',
  'v36b1_link_center_d':'開啟 Beta 中心。','v36b1_link_feedback_d':'開啟意見反應中心。','v36b1_link_issues_d':'開啟已知問題。','v36b1_link_channels_d':'開啟更新通道。',
  'v36b1_c_center':'Beta 中心','v36b1_c_feedback':'意見反應中心','v36b1_c_channels':'更新通道'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36b1_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
