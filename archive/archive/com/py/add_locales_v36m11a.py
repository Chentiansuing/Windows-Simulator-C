# -*- coding: utf-8 -*-
"""36.0 Build 35a Milestone 1.1a 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'Nouveautés de 36.0 Build 35a Milestone 1.1a','wn_desc36m11a':'Jalon incrémental 1.1a : exécution des portes automatisées, taux de réussite, historique et signature incrémentale.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'Portes automatisées','wn36m11a_qa_d':'Exécutez tous les diagnostics en un clic et consultez les états et le taux de réussite.',
  'wn36m11a_hist':'Historique des jalons','wn36m11a_hist_d':'Chronologie des builds 23a, 32a et 35a avec notes de revue.',
  'wn36m11a_settings':'Paramètres et diagnostic','wn36m11a_settings_d':'Page Portes automatisées dans les Paramètres Fluent et deux contrôles au diagnostic.',
  'welcome_body_v36m11a':'Installation terminée. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'Portes automatisées','app_gatehistory':'Historique des jalons','set_autoqa':'Portes automatisées',
  'v36m11a_autoqa_sub':'Exécuter les diagnostics et résumer les résultats.','v36m11a_tab_checks':'Contrôles','v36m11a_tab_summary':'Résumé',
  'v36m11a_run':'Tout exécuter','v36m11a_running':'Exécution…','v36m11a_last':'Dernière exécution','v36m11a_never':'Jamais',
  'v36m11a_no_run':'Aucun résultat — lancez tous les contrôles.','v36m11a_pass':'Réussi','v36m11a_fail':'Échec',
  'v36m11a_score':'Taux de réussite','v36m11a_passed':'Réussis','v36m11a_signed':'Signature','v36m11a_yes':'Signé','v36m11a_no':'Non signé',
  'v36m11a_sign':'Signer','v36m11a_sign_d':'Autoriser la signature incrémentale dans les Paramètres.','v36m11a_undo':'Annuler la signature',
  'v36m11a_chk_engine':'Moteur de l’application','v36m11a_chk_locale':'Packs de langues','v36m11a_chk_build':'Identité du build',
  'v36m11a_history_sub':'Évolution des jalons 23a → 32a → 35a.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'Canal pré-bêta et Centre de stabilité établis.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'Centre de jalon et sept portes terminés.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'Portes automatisées et historique ajoutés ; revue finale en attente.',
  'v36m11a_review':'Revue','v36m11a_notes':'Notes de revue',
  'v36m11a_link_qa_d':'Ouvrir les portes automatisées.','v36m11a_link_history_d':'Ouvrir l’historique des jalons.','v36m11a_c_autoqa':'Portes automatisées','v36m11a_c_history':'Historique des jalons'},
 'de-DE': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'Neuigkeiten in 36.0 Build 35a Milestone 1.1a','wn_desc36m11a':'Inkrementeller Meilenstein 1.1a: automatisierte Gates, Erfolgsquote, Verlauf und inkrementelle Freigabe.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'Automatisierte Gates','wn36m11a_qa_d':'Alle Diagnosen mit einem Klick ausführen und Ergebnisse samt Erfolgsquote ansehen.',
  'wn36m11a_hist':'Meilenstein-Verlauf','wn36m11a_hist_d':'Zeitlinie der Builds 23a, 32a und 35a mit Prüfnotizen.',
  'wn36m11a_settings':'Einstellungen & Diagnose','wn36m11a_settings_d':'Seite „Automatisierte Gates“ in den Fluent-Einstellungen und zwei Diagnoseprüfungen.',
  'welcome_body_v36m11a':'Installation abgeschlossen. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'Automatisierte Gates','app_gatehistory':'Meilenstein-Verlauf','set_autoqa':'Automatisierte Gates',
  'v36m11a_autoqa_sub':'Diagnosen ausführen und Gate-Ergebnisse zusammenfassen.','v36m11a_tab_checks':'Prüfungen','v36m11a_tab_summary':'Zusammenfassung',
  'v36m11a_run':'Alle ausführen','v36m11a_running':'Läuft…','v36m11a_last':'Letzter Lauf','v36m11a_never':'Nie',
  'v36m11a_no_run':'Noch keine Ergebnisse —alle Prüfungen ausführen.','v36m11a_pass':'Bestanden','v36m11a_fail':'Fehlgeschlagen',
  'v36m11a_score':'Erfolgsquote','v36m11a_passed':'Bestanden','v36m11a_signed':'Freigabe','v36m11a_yes':'Freigegeben','v36m11a_no':'Nicht freigegeben',
  'v36m11a_sign':'Freigeben','v36m11a_sign_d':'Inkrementelle Freigabe in den Einstellungen umschalten.','v36m11a_undo':'Freigabe widerrufen',
  'v36m11a_chk_engine':'Anwendungs-Engine','v36m11a_chk_locale':'Sprachpakete','v36m11a_chk_build':'Build-Identität',
  'v36m11a_history_sub':'Meilenstein-Entwicklung 23a → 32a → 35a.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'Pre-Beta-Kanal und Stabilitätscenter eingerichtet.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'Meilenstein-Center und sieben Gates abgeschlossen.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'Automatisierte Gates und Verlauf hinzugefügt; Endprüfung offen.',
  'v36m11a_review':'Prüfung','v36m11a_notes':'Prüfnotizen',
  'v36m11a_link_qa_d':'Automatisierte Gates öffnen.','v36m11a_link_history_d':'Meilenstein-Verlauf öffnen.','v36m11a_c_autoqa':'Automatisierte Gates','v36m11a_c_history':'Meilenstein-Verlauf'},
 'es-ES': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'Novedades de 36.0 Build 35a Milestone 1.1a','wn_desc36m11a':'Hito incremental 1.1a: compuertas automáticas, tasa de aciertos, historial y firma incremental.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'Compuertas automáticas','wn36m11a_qa_d':'Ejecuta todos los diagnósticos con un clic y consulta estados y tasa de aciertos.',
  'wn36m11a_hist':'Historial de hitos','wn36m11a_hist_d':'Cronología de los builds 23a, 32a y 35a con notas de revisión.',
  'wn36m11a_settings':'Ajustes y diagnóstico','wn36m11a_settings_d':'Página Compuertas automáticas en Ajustes Fluent y dos comprobaciones.',
  'welcome_body_v36m11a':'Instalación completada. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'Compuertas automáticas','app_gatehistory':'Historial de hitos','set_autoqa':'Compuertas automáticas',
  'v36m11a_autoqa_sub':'Ejecutar diagnósticos y resumir resultados.','v36m11a_tab_checks':'Comprobaciones','v36m11a_tab_summary':'Resumen',
  'v36m11a_run':'Ejecutar todo','v36m11a_running':'Ejecutando…','v36m11a_last':'Última ejecución','v36m11a_never':'Nunca',
  'v36m11a_no_run':'Sin resultados — ejecuta todas las comprobaciones.','v36m11a_pass':'Superado','v36m11a_fail':'Fallido',
  'v36m11a_score':'Tasa de aciertos','v36m11a_passed':'Superados','v36m11a_signed':'Firma','v36m11a_yes':'Firmado','v36m11a_no':'Sin firmar',
  'v36m11a_sign':'Firmar','v36m11a_sign_d':'Permitir alternar la firma incremental en Ajustes.','v36m11a_undo':'Deshacer firma',
  'v36m11a_chk_engine':'Motor de la aplicación','v36m11a_chk_locale':'Paquetes de idioma','v36m11a_chk_build':'Identidad del build',
  'v36m11a_history_sub':'Evolución de hitos 23a → 32a → 35a.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'Canal prebeta y Centro de estabilidad establecidos.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'Centro de hito y siete compuertas completados.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'Compuertas automáticas e historial añadidos; revisión final pendiente.',
  'v36m11a_review':'Revisión','v36m11a_notes':'Notas de revisión',
  'v36m11a_link_qa_d':'Abrir compuertas automáticas.','v36m11a_link_history_d':'Abrir historial de hitos.','v36m11a_c_autoqa':'Compuertas automáticas','v36m11a_c_history':'Historial de hitos'},
 'pt-BR': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'Novidades do 36.0 Build 35a Milestone 1.1a','wn_desc36m11a':'Marco incremental 1.1a: gates automatizados, taxa de aprovação, histórico e assinatura incremental.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'Gates automatizados','wn36m11a_qa_d':'Execute todos os diagnósticos com um clique e veja estados e taxa de aprovação.',
  'wn36m11a_hist':'Histórico de marcos','wn36m11a_hist_d':'Linha do tempo dos builds 23a, 32a e 35a com notas de revisão.',
  'wn36m11a_settings':'Configurações e diagnóstico','wn36m11a_settings_d':'Página Gates automatizados nas Configurações Fluent e duas verificações.',
  'welcome_body_v36m11a':'Instalação concluída. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'Gates automatizados','app_gatehistory':'Histórico de marcos','set_autoqa':'Gates automatizados',
  'v36m11a_autoqa_sub':'Executar diagnósticos e resumir resultados.','v36m11a_tab_checks':'Verificações','v36m11a_tab_summary':'Resumo',
  'v36m11a_run':'Executar tudo','v36m11a_running':'Executando…','v36m11a_last':'Última execução','v36m11a_never':'Nunca',
  'v36m11a_no_run':'Sem resultados — execute as verificações.','v36m11a_pass':'Aprovado','v36m11a_fail':'Falhou',
  'v36m11a_score':'Taxa de aprovação','v36m11a_passed':'Aprovados','v36m11a_signed':'Assinatura','v36m11a_yes':'Assinado','v36m11a_no':'Não assinado',
  'v36m11a_sign':'Assinar','v36m11a_sign_d':'Permitir alternar assinatura incremental nas Configurações.','v36m11a_undo':'Desfazer assinatura',
  'v36m11a_chk_engine':'Motor da aplicação','v36m11a_chk_locale':'Pacotes de idioma','v36m11a_chk_build':'Identidade do build',
  'v36m11a_history_sub':'Evolução dos marcos 23a → 32a → 35a.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'Canal pré-beta e Central de estabilidade estabelecidos.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'Centro do marco e sete gates concluídos.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'Gates automatizados e histórico adicionados; revisão final pendente.',
  'v36m11a_review':'Revisão','v36m11a_notes':'Notas de revisão',
  'v36m11a_link_qa_d':'Abrir gates automatizados.','v36m11a_link_history_d':'Abrir histórico de marcos.','v36m11a_c_autoqa':'Gates automatizados','v36m11a_c_history':'Histórico de marcos'},
 'zh-HK': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'36.0 Build 35a Milestone 1.1a 有咩新功能','wn_desc36m11a':'增量里程碑 1.1a：自動化門禁執行、通過率彙總、里程碑歷史同增量簽核。',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'自動化門禁','wn36m11a_qa_d':'一鍵執行診斷檢查，查看每項通過與失敗狀態同通過率彙總。',
  'wn36m11a_hist':'里程碑歷史','wn36m11a_hist_d':'串聯 23a、32a、35a 三個組建嘅里程碑記錄同評審備註。',
  'wn36m11a_settings':'設定與診斷','wn36m11a_settings_d':'Fluent 設定新增「自動化門禁」頁；診斷中心加入兩項檢查。',
  'welcome_body_v36m11a':'安裝已完成。36.0 Build 35a Milestone 1.1a。',
  'app_autoqa':'自動化門禁','app_gatehistory':'里程碑歷史','set_autoqa':'自動化門禁',
  'v36m11a_autoqa_sub':'執行診斷檢查並彙總門禁結果。','v36m11a_tab_checks':'檢查項','v36m11a_tab_summary':'彙總',
  'v36m11a_run':'執行全部檢查','v36m11a_running':'檢查中…','v36m11a_last':'上次執行','v36m11a_never':'從未執行',
  'v36m11a_no_run':'還沒有檢查結果，點擊「執行全部檢查」。','v36m11a_pass':'通過','v36m11a_fail':'失敗',
  'v36m11a_score':'通過率','v36m11a_passed':'通過項','v36m11a_signed':'簽核狀態','v36m11a_yes':'已簽核','v36m11a_no':'未簽核',
  'v36m11a_sign':'簽核','v36m11a_sign_d':'允許在設定中切換增量簽核。','v36m11a_undo':'撤銷簽核',
  'v36m11a_chk_engine':'應用程式引擎','v36m11a_chk_locale':'語言包','v36m11a_chk_build':'組建標識',
  'v36m11a_history_sub':'23a → 32a → 35a 嘅里程碑演進。',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'建立預發布通道同穩定性中心。',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'完成里程碑中心同七項發布門禁。',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'加入自動化門禁同里程碑歷史，待最終複核。',
  'v36m11a_review':'複核','v36m11a_notes':'評審備註',
  'v36m11a_link_qa_d':'開啟自動化門禁。','v36m11a_link_history_d':'開啟里程碑歷史。','v36m11a_c_autoqa':'自動化門禁','v36m11a_c_history':'里程碑歷史'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36m11a_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
