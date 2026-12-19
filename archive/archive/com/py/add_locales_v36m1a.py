# -*- coding: utf-8 -*-
"""36.0 Build 32a Milestone 1a 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'Nouveautés de 36.0 Build 32a Milestone 1a','wn_desc36m1a':'Jalon 1a : centre de jalon, revue des portes de publication, signature et journal des changements.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'Centre de jalon','wn36m1a_center_d':'Aperçu du build, progression des portes, signature et changements de 23a à 32a.',
  'wn36m1a_gates':'Portes de publication','wn36m1a_gates_d':'Sept portes avec états réussi / revue / bloqué et notes de revue.',
  'wn36m1a_settings':'Paramètres et diagnostic','wn36m1a_settings_d':'Page « Jalon » dans les Paramètres Fluent et deux contrôles au diagnostic.',
  'welcome_body_v36m1a':'Installation terminée. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'Centre de jalon','app_gates':'Portes de publication','set_milestone':'Jalon',
  'v36m1a_sub':'Build 32a · validation Milestone 1a.','v36m1a_tab_overview':'Aperçu','v36m1a_tab_gateslist':'Portes','v36m1a_tab_changes':'Changements',
  'v36m1a_build':'Build','v36m1a_hero_d':'De Pre-Beta 23a à Build 32a, validation du jalon 1a.','v36m1a_open_gates':'Ouvrir les portes',
  'v36m1a_gate_progress':'Progression des portes','v36m1a_signoff':'Signature du jalon','v36m1a_signoff_d':'Autoriser la signature dans les Paramètres.',
  'v36m1a_signed_d':'Signé — jalon 1a réussi.','v36m1a_unsigned_d':'Non signé — terminez la revue des portes.','v36m1a_sign':'Signer','v36m1a_undo':'Annuler la signature',
  'v36m1a_pass':'Réussi','v36m1a_review':'Revue','v36m1a_block':'Bloqué','v36m1a_gates_sub':'Définissez chaque porte et enregistrez les notes.','v36m1a_notes':'Notes de revue',
  'v36m1a_gate_build':'Intégrité du build','v36m1a_gate_build_d':'Identité, ressources et packs de langues complets.','v36m1a_gate_ui':'Acceptation UI','v36m1a_gate_ui_d':'WinUI 2.0 et Icon Pack 2.0 acceptés.',
  'v36m1a_gate_locale':'Cohérence des langues','v36m1a_gate_locale_d':'Jeux de clés alignés sur 11 langues.','v36m1a_gate_mail':'Mail Hub','v36m1a_gate_mail_d':'Mail Hub 2.0 complet.',
  'v36m1a_gate_notify':'Notifications','v36m1a_gate_notify_d':'Centre de notifications 2.0 complet.','v36m1a_gate_perf':'Revue des performances','v36m1a_gate_perf_d':'Les performances des fenêtres nécessitent une revue finale.',
  'v36m1a_gate_docs':'Revue de la doc','v36m1a_gate_docs_d':'README et notes de version à revoir.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'Passage de Pre-Beta 23a à Build 32a.','v36m1a_c2':'Centre de jalon','v36m1a_c2_d':'Aperçu, progression et signature ajoutés.',
  'v36m1a_c3':'Portes de publication','v36m1a_c3_d':'Sept portes avec états et notes.','v36m1a_c4':'Diagnostic étendu','v36m1a_c4_d':'Contrôles du jalon et des portes ajoutés.',
  'v36m1a_link_milestone_d':'Ouvrir le centre de jalon.','v36m1a_link_gates_d':'Ouvrir les portes de publication.','v36m1a_c_milestone':'Centre de jalon','v36m1a_c_gates':'Portes de publication'},
 'de-DE': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'Neuigkeiten in 36.0 Build 32a Milestone 1a','wn_desc36m1a':'Meilenstein 1a: Meilenstein-Center, Freigabe-Gates, Freigabe und Build-Änderungen.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'Meilenstein-Center','wn36m1a_center_d':'Build-Überblick, Gate-Fortschritt, Freigabe und Änderungen von 23a bis 32a.',
  'wn36m1a_gates':'Freigabe-Gates','wn36m1a_gates_d':'Sieben Gates mit Bestanden / Prüfung / Blockiert und Prüfnotizen.',
  'wn36m1a_settings':'Einstellungen & Diagnose','wn36m1a_settings_d':'Seite „Meilenstein“ in den Fluent-Einstellungen und zwei Diagnoseprüfungen.',
  'welcome_body_v36m1a':'Installation abgeschlossen. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'Meilenstein-Center','app_gates':'Freigabe-Gates','set_milestone':'Meilenstein',
  'v36m1a_sub':'Build 32a · Milestone 1a Abnahme.','v36m1a_tab_overview':'Überblick','v36m1a_tab_gateslist':'Gates','v36m1a_tab_changes':'Änderungen',
  'v36m1a_build':'Build','v36m1a_hero_d':'Von Pre-Beta 23a zu Build 32a — Abnahme des Meilensteins 1a.','v36m1a_open_gates':'Gates öffnen',
  'v36m1a_gate_progress':'Gate-Fortschritt','v36m1a_signoff':'Meilenstein-Freigabe','v36m1a_signoff_d':'Freigabe in den Einstellungen umschalten.',
  'v36m1a_signed_d':'Freigegeben — Meilenstein 1a bestanden.','v36m1a_unsigned_d':'Nicht freigegeben — zuerst Gate-Prüfung abschließen.','v36m1a_sign':'Freigeben','v36m1a_undo':'Freigabe widerrufen',
  'v36m1a_pass':'Bestanden','v36m1a_review':'Prüfung','v36m1a_block':'Blockiert','v36m1a_gates_sub':'Gate-Status setzen und Prüfnotizen erfassen.','v36m1a_notes':'Prüfnotizen',
  'v36m1a_gate_build':'Build-Integrität','v36m1a_gate_build_d':'Version, Ressourcen und Sprachpakete vollständig.','v36m1a_gate_ui':'UI-Abnahme','v36m1a_gate_ui_d':'WinUI 2.0 und Icon Pack 2.0 abgenommen.',
  'v36m1a_gate_locale':'Sprachkonsistenz','v36m1a_gate_locale_d':'Schlüsselsätze in 11 Sprachen abgeglichen.','v36m1a_gate_mail':'Mail Hub','v36m1a_gate_mail_d':'Mail Hub 2.0 vollständig.',
  'v36m1a_gate_notify':'Benachrichtigungen','v36m1a_gate_notify_d':'Benachrichtigungscenter 2.0 vollständig.','v36m1a_gate_perf':'Leistungsprüfung','v36m1a_gate_perf_d':'Fenster- und Panel-Performance benötigt Endprüfung.',
  'v36m1a_gate_docs':'Dokumentation','v36m1a_gate_docs_d':'README und Release Notes benötigen Endprüfung.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'Weiter von Pre-Beta 23a zu Build 32a.','v36m1a_c2':'Meilenstein-Center','v36m1a_c2_d':'Überblick, Fortschritt und Freigabe hinzugefügt.',
  'v36m1a_c3':'Freigabe-Gates','v36m1a_c3_d':'Sieben Gates mit Status und Notizen.','v36m1a_c4':'Diagnose erweitert','v36m1a_c4_d':'Meilenstein- und Gate-Prüfungen hinzugefügt.',
  'v36m1a_link_milestone_d':'Meilenstein-Center öffnen.','v36m1a_link_gates_d':'Freigabe-Gates öffnen.','v36m1a_c_milestone':'Meilenstein-Center','v36m1a_c_gates':'Freigabe-Gates'},
 'es-ES': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'Novedades de 36.0 Build 32a Milestone 1a','wn_desc36m1a':'Hito 1a: centro de hito, compuertas de lanzamiento, firma y registro de cambios.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'Centro de hito','wn36m1a_center_d':'Resumen del build, progreso, firma y cambios de 23a a 32a.',
  'wn36m1a_gates':'Compuertas de lanzamiento','wn36m1a_gates_d':'Siete compuertas con estados Superado / Revisión / Bloqueado y notas.',
  'wn36m1a_settings':'Ajustes y diagnóstico','wn36m1a_settings_d':'Página Hito en Ajustes Fluent y dos comprobaciones nuevas.',
  'welcome_body_v36m1a':'Instalación completada. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'Centro de hito','app_gates':'Compuertas de lanzamiento','set_milestone':'Hito',
  'v36m1a_sub':'Build 32a · validación del hito 1a.','v36m1a_tab_overview':'Resumen','v36m1a_tab_gateslist':'Compuertas','v36m1a_tab_changes':'Cambios',
  'v36m1a_build':'Build','v36m1a_hero_d':'De Pre-Beta 23a a Build 32a, validando el hito 1a.','v36m1a_open_gates':'Abrir compuertas',
  'v36m1a_gate_progress':'Progreso de compuertas','v36m1a_signoff':'Firma del hito','v36m1a_signoff_d':'Permitir alternar la firma en Ajustes.',
  'v36m1a_signed_d':'Firmado — hito 1a superado.','v36m1a_unsigned_d':'Sin firmar — complete primero la revisión.','v36m1a_sign':'Firmar','v36m1a_undo':'Deshacer firma',
  'v36m1a_pass':'Superado','v36m1a_review':'Revisión','v36m1a_block':'Bloqueado','v36m1a_gates_sub':'Ajuste cada compuerta y registre notas.','v36m1a_notes':'Notas de revisión',
  'v36m1a_gate_build':'Integridad del build','v36m1a_gate_build_d':'Versión, recursos y paquetes de idioma completos.','v36m1a_gate_ui':'Aceptación UI','v36m1a_gate_ui_d':'WinUI 2.0 e Icon Pack 2.0 aceptados.',
  'v36m1a_gate_locale':'Coherencia de idiomas','v36m1a_gate_locale_d':'Conjuntos de claves alineados en 11 idiomas.','v36m1a_gate_mail':'Mail Hub','v36m1a_gate_mail_d':'Mail Hub 2.0 completo.',
  'v36m1a_gate_notify':'Notificaciones','v36m1a_gate_notify_d':'Centro de notificaciones 2.0 completo.','v36m1a_gate_perf':'Revisión de rendimiento','v36m1a_gate_perf_d':'El rendimiento de ventanas necesita revisión final.',
  'v36m1a_gate_docs':'Revisión de documentos','v36m1a_gate_docs_d':'README y notas de versión pendientes.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'De Pre-Beta 23a a Build 32a.','v36m1a_c2':'Centro de hito','v36m1a_c2_d':'Resumen, progreso y firma añadidos.',
  'v36m1a_c3':'Compuertas de lanzamiento','v36m1a_c3_d':'Siete compuertas con estados y notas.','v36m1a_c4':'Diagnóstico ampliado','v36m1a_c4_d':'Comprobaciones de hito y compuertas añadidas.',
  'v36m1a_link_milestone_d':'Abrir el centro de hito.','v36m1a_link_gates_d':'Abrir las compuertas.','v36m1a_c_milestone':'Centro de hito','v36m1a_c_gates':'Compuertas de lanzamiento'},
 'pt-BR': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'Novidades do 36.0 Build 32a Milestone 1a','wn_desc36m1a':'Marco 1a: centro do marco, gates de lançamento, assinatura e registro de mudanças.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'Centro do marco','wn36m1a_center_d':'Visão do build, progresso, assinatura e mudanças de 23a a 32a.',
  'wn36m1a_gates':'Gates de lançamento','wn36m1a_gates_d':'Sete gates com estados Aprovado / Revisão / Bloqueado e notas.',
  'wn36m1a_settings':'Configurações e diagnóstico','wn36m1a_settings_d':'Página Marco nas Configurações Fluent e duas verificações.',
  'welcome_body_v36m1a':'Instalação concluída. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'Centro do marco','app_gates':'Gates de lançamento','set_milestone':'Marco',
  'v36m1a_sub':'Build 32a · validação do marco 1a.','v36m1a_tab_overview':'Visão geral','v36m1a_tab_gateslist':'Gates','v36m1a_tab_changes':'Mudanças',
  'v36m1a_build':'Build','v36m1a_hero_d':'De Pre-Beta 23a a Build 32a, concluindo o marco 1a.','v36m1a_open_gates':'Abrir gates',
  'v36m1a_gate_progress':'Progresso dos gates','v36m1a_signoff':'Assinatura do marco','v36m1a_signoff_d':'Permitir alternar assinatura nas Configurações.',
  'v36m1a_signed_d':'Assinado — marco 1a aprovado.','v36m1a_unsigned_d':'Não assinado — conclua a revisão dos gates.','v36m1a_sign':'Assinar','v36m1a_undo':'Desfazer assinatura',
  'v36m1a_pass':'Aprovado','v36m1a_review':'Revisão','v36m1a_block':'Bloqueado','v36m1a_gates_sub':'Defina cada gate e registre notas.','v36m1a_notes':'Notas de revisão',
  'v36m1a_gate_build':'Integridade do build','v36m1a_gate_build_d':'Versão, recursos e pacotes de idioma completos.','v36m1a_gate_ui':'Aceitação de UI','v36m1a_gate_ui_d':'WinUI 2.0 e Icon Pack 2.0 aceitos.',
  'v36m1a_gate_locale':'Consistência de idiomas','v36m1a_gate_locale_d':'Conjuntos de chaves alinhados em 11 idiomas.','v36m1a_gate_mail':'Mail Hub','v36m1a_gate_mail_d':'Mail Hub 2.0 completo.',
  'v36m1a_gate_notify':'Notificações','v36m1a_gate_notify_d':'Central de Notificações 2.0 completa.','v36m1a_gate_perf':'Revisão de desempenho','v36m1a_gate_perf_d':'O desempenho de janelas precisa de revisão final.',
  'v36m1a_gate_docs':'Revisão de documentos','v36m1a_gate_docs_d':'README e notas de versão pendentes.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'De Pre-Beta 23a a Build 32a.','v36m1a_c2':'Centro do marco','v36m1a_c2_d':'Visão, progresso e assinatura adicionados.',
  'v36m1a_c3':'Gates de lançamento','v36m1a_c3_d':'Sete gates com estados e notas.','v36m1a_c4':'Diagnóstico ampliado','v36m1a_c4_d':'Verificações de marco e gates adicionadas.',
  'v36m1a_link_milestone_d':'Abrir o centro do marco.','v36m1a_link_gates_d':'Abrir os gates.','v36m1a_c_milestone':'Centro do marco','v36m1a_c_gates':'Gates de lançamento'},
 'zh-HK': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'36.0 Build 32a Milestone 1a 有咩新功能','wn_desc36m1a':'里程碑 1a：里程碑中心、發布門禁評審、簽核流程同組建變更記錄。',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'里程碑中心','wn36m1a_center_d':'組建概覽、門禁進度、簽核同從 23a 到 32a 嘅變更清單。',
  'wn36m1a_gates':'發布門禁','wn36m1a_gates_d':'七項門禁支援通過 / 複核 / 阻塞狀態切換同評審備註。',
  'wn36m1a_settings':'設定與診斷','wn36m1a_settings_d':'Fluent 設定新增「里程碑」頁；診斷中心加入兩項檢查。',
  'welcome_body_v36m1a':'安裝已完成。36.0 Build 32a Milestone 1a。',
  'app_milestone':'里程碑中心','app_gates':'發布門禁','set_milestone':'里程碑',
  'v36m1a_sub':'Build 32a · Milestone 1a 驗收。','v36m1a_tab_overview':'概覽','v36m1a_tab_gateslist':'門禁','v36m1a_tab_changes':'變更',
  'v36m1a_build':'組建','v36m1a_hero_d':'從 Pre-Beta 23a 推進到 Build 32a，完成 Milestone 1a 驗收。','v36m1a_open_gates':'開啟發布門禁',
  'v36m1a_gate_progress':'門禁完成度','v36m1a_signoff':'里程碑簽核','v36m1a_signoff_d':'允許在設定中切換簽核狀態。',
  'v36m1a_signed_d':'已簽核，里程碑 1a 通過。','v36m1a_unsigned_d':'尚未簽核，請先完成門禁評審。','v36m1a_sign':'簽核','v36m1a_undo':'撤銷簽核',
  'v36m1a_pass':'通過','v36m1a_review':'複核','v36m1a_block':'阻塞','v36m1a_gates_sub':'逐項設定門禁狀態並記錄評審備註。','v36m1a_notes':'評審備註',
  'v36m1a_gate_build':'組建完整性','v36m1a_gate_build_d':'版本標識、資源與語言包完整。','v36m1a_gate_ui':'介面驗收','v36m1a_gate_ui_d':'WinUI 2.0 視覺與圖示包 2.0 驗收通過。',
  'v36m1a_gate_locale':'語言一致性','v36m1a_gate_locale_d':'11 種語言鍵集合一致。','v36m1a_gate_mail':'郵件中心','v36m1a_gate_mail_d':'郵件中心 2.0 功能完整。',
  'v36m1a_gate_notify':'通知中心','v36m1a_gate_notify_d':'通知中心 2.0 功能完整。','v36m1a_gate_perf':'效能複核','v36m1a_gate_perf_d':'視窗與面板互動效能需要最終複核。',
  'v36m1a_gate_docs':'文件複核','v36m1a_gate_docs_d':'README 與版本說明需要最終複核。',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'從 Pre-Beta 23a 推進到 Build 32a。','v36m1a_c2':'里程碑中心','v36m1a_c2_d':'新增概覽、門禁進度與簽核。',
  'v36m1a_c3':'發布門禁','v36m1a_c3_d':'七項門禁支援狀態切換與備註。','v36m1a_c4':'診斷擴充','v36m1a_c4_d':'診斷中心加入里程碑與門禁檢查。',
  'v36m1a_link_milestone_d':'開啟里程碑中心。','v36m1a_link_gates_d':'開啟發布門禁。','v36m1a_c_milestone':'里程碑中心','v36m1a_c_gates':'發布門禁'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36m1a_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
