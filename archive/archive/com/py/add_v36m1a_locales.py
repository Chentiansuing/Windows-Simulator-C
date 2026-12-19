# -*- coding: utf-8 -*-
"""36.0 Build 32a Milestone 1a 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'36.0 Build 32a Milestone 1a 有什么新功能','wn_desc36m1a':'里程碑 1a：里程碑中心、发布门禁评审、签核流程与构建变更记录。',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'里程碑中心','wn36m1a_center_d':'构建概览、门禁进度、签核与从 23a 到 32a 的变更清单。',
  'wn36m1a_gates':'发布门禁','wn36m1a_gates_d':'七项门禁支持通过 / 复核 / 阻塞状态切换与评审备注。',
  'wn36m1a_settings':'设置与诊断','wn36m1a_settings_d':'Fluent 设置新增“里程碑”页；诊断中心加入两项检查。',
  'welcome_body_v36m1a':'安装已完成。36.0 Build 32a Milestone 1a。',
  'app_milestone':'里程碑中心','app_gates':'发布门禁','set_milestone':'里程碑',
  'v36m1a_sub':'Build 32a · Milestone 1a 验收。','v36m1a_tab_overview':'概览','v36m1a_tab_gateslist':'门禁','v36m1a_tab_changes':'变更',
  'v36m1a_build':'构建','v36m1a_hero_d':'从 Pre-Beta 23a 推进到 Build 32a，完成 Milestone 1a 验收。','v36m1a_open_gates':'打开发布门禁',
  'v36m1a_gate_progress':'门禁完成度','v36m1a_signoff':'里程碑签核','v36m1a_signoff_d':'允许在设置中切换签核状态。',
  'v36m1a_signed_d':'已签核，里程碑 1a 通过。','v36m1a_unsigned_d':'尚未签核，请先完成门禁评审。','v36m1a_sign':'签核','v36m1a_undo':'撤销签核',
  'v36m1a_pass':'通过','v36m1a_review':'复核','v36m1a_block':'阻塞','v36m1a_gates_sub':'逐项设置门禁状态并记录评审备注。','v36m1a_notes':'评审备注',
  'v36m1a_gate_build':'构建完整性','v36m1a_gate_build_d':'版本标识、资源与语言包完整。','v36m1a_gate_ui':'界面验收','v36m1a_gate_ui_d':'WinUI 2.0 视觉与图标包 2.0 验收通过。',
  'v36m1a_gate_locale':'语言一致性','v36m1a_gate_locale_d':'11 种语言键集合一致。','v36m1a_gate_mail':'邮件中心','v36m1a_gate_mail_d':'邮件中心 2.0 功能完整。',
  'v36m1a_gate_notify':'通知中心','v36m1a_gate_notify_d':'通知中心 2.0 功能完整。','v36m1a_gate_perf':'性能复核','v36m1a_gate_perf_d':'窗口与面板交互性能需要最终复核。',
  'v36m1a_gate_docs':'文档复核','v36m1a_gate_docs_d':'README 与版本说明需要最终复核。',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'从 Pre-Beta 23a 推进到 Build 32a。','v36m1a_c2':'里程碑中心','v36m1a_c2_d':'新增概览、门禁进度与签核。',
  'v36m1a_c3':'发布门禁','v36m1a_c3_d':'七项门禁支持状态切换与备注。','v36m1a_c4':'诊断扩展','v36m1a_c4_d':'诊断中心加入里程碑与门禁检查。',
  'v36m1a_link_milestone_d':'打开里程碑中心。','v36m1a_link_gates_d':'打开发布门禁。','v36m1a_c_milestone':'里程碑中心','v36m1a_c_gates':'发布门禁'
 },
 'zh-TW': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'36.0 Build 32a Milestone 1a 有什麼新功能','wn_desc36m1a':'里程碑 1a：里程碑中心、發布門禁評審、簽核流程與組建變更記錄。',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'里程碑中心','wn36m1a_center_d':'組建概覽、門禁進度、簽核與從 23a 到 32a 的變更清單。',
  'wn36m1a_gates':'發布門禁','wn36m1a_gates_d':'七項門禁支援通過 / 複核 / 阻塞狀態切換與評審備註。',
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
  'v36m1a_link_milestone_d':'開啟里程碑中心。','v36m1a_link_gates_d':'開啟發布門禁。','v36m1a_c_milestone':'里程碑中心','v36m1a_c_gates':'發布門禁'
 },
 'en-US': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':"What's new in 36.0 Build 32a Milestone 1a",'wn_desc36m1a':'Milestone 1a: milestone center, release gate review, sign-off and build change log.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'Milestone Center','wn36m1a_center_d':'Build overview, gate progress, sign-off and the change list from 23a to 32a.',
  'wn36m1a_gates':'Release Gates','wn36m1a_gates_d':'Seven gates with pass / review / blocked states and review notes.',
  'wn36m1a_settings':'Settings & diagnostics','wn36m1a_settings_d':'A Milestone page in Fluent Settings and two Diagnostics checks.',
  'welcome_body_v36m1a':'Setup is complete. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'Milestone Center','app_gates':'Release Gates','set_milestone':'Milestone',
  'v36m1a_sub':'Build 32a · Milestone 1a sign-off.','v36m1a_tab_overview':'Overview','v36m1a_tab_gateslist':'Gates','v36m1a_tab_changes':'Changes',
  'v36m1a_build':'Build','v36m1a_hero_d':'From Pre-Beta 23a to Build 32a, completing Milestone 1a sign-off.','v36m1a_open_gates':'Open Release Gates',
  'v36m1a_gate_progress':'Gate progress','v36m1a_signoff':'Milestone sign-off','v36m1a_signoff_d':'Allow toggling sign-off in Settings.',
  'v36m1a_signed_d':'Signed off — Milestone 1a passed.','v36m1a_unsigned_d':'Not signed off — complete gate review first.','v36m1a_sign':'Sign off','v36m1a_undo':'Undo sign-off',
  'v36m1a_pass':'Pass','v36m1a_review':'Review','v36m1a_block':'Blocked','v36m1a_gates_sub':'Set each gate state and record review notes.','v36m1a_notes':'Review notes',
  'v36m1a_gate_build':'Build integrity','v36m1a_gate_build_d':'Version identity, resources and language packs complete.','v36m1a_gate_ui':'UI acceptance','v36m1a_gate_ui_d':'WinUI 2.0 visuals and Icon Pack 2.0 accepted.',
  'v36m1a_gate_locale':'Locale consistency','v36m1a_gate_locale_d':'Key sets align across 11 languages.','v36m1a_gate_mail':'Mail Hub','v36m1a_gate_mail_d':'Mail Hub 2.0 is complete.',
  'v36m1a_gate_notify':'Notifications','v36m1a_gate_notify_d':'Notification Center 2.0 is complete.','v36m1a_gate_perf':'Performance review','v36m1a_gate_perf_d':'Window and panel interaction performance needs final review.',
  'v36m1a_gate_docs':'Docs review','v36m1a_gate_docs_d':'README and release notes need final review.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'Moved from Pre-Beta 23a to Build 32a.','v36m1a_c2':'Milestone Center','v36m1a_c2_d':'Added overview, gate progress and sign-off.',
  'v36m1a_c3':'Release Gates','v36m1a_c3_d':'Seven gates support state changes and notes.','v36m1a_c4':'Diagnostics','v36m1a_c4_d':'Added milestone and gate checks.',
  'v36m1a_link_milestone_d':'Open the Milestone Center.','v36m1a_link_gates_d':'Open Release Gates.','v36m1a_c_milestone':'Milestone Center','v36m1a_c_gates':'Release Gates'
 },
 'ja-JP': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'36.0 Build 32a Milestone 1a の新機能','wn_desc36m1a':'マイルストーン 1a：センター、リリースゲート、署名、ビルド変更記録。',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'マイルストーン センター','wn36m1a_center_d':'ビルド概要、ゲート進捗、署名、23a から 32a への変更一覧。',
  'wn36m1a_gates':'リリース ゲート','wn36m1a_gates_d':'7 つのゲートで合格 / レビュー / ブロックを切り替え、メモを記録。',
  'wn36m1a_settings':'設定と診断','wn36m1a_settings_d':'Fluent 設定に「マイルストーン」ページ、診断に 2 件のチェック。',
  'welcome_body_v36m1a':'インストールが完了しました。36.0 Build 32a Milestone 1a。',
  'app_milestone':'マイルストーン センター','app_gates':'リリース ゲート','set_milestone':'マイルストーン',
  'v36m1a_sub':'Build 32a · Milestone 1a 検収。','v36m1a_tab_overview':'概要','v36m1a_tab_gateslist':'ゲート','v36m1a_tab_changes':'変更',
  'v36m1a_build':'ビルド','v36m1a_hero_d':'Pre-Beta 23a から Build 32a へ進み、Milestone 1a を検収します。','v36m1a_open_gates':'リリース ゲートを開く',
  'v36m1a_gate_progress':'ゲート進捗','v36m1a_signoff':'マイルストーン署名','v36m1a_signoff_d':'設定で署名状態を切り替えます。',
  'v36m1a_signed_d':'署名済み — Milestone 1a 合格。','v36m1a_unsigned_d':'未署名 — 先にゲートレビューを完了してください。','v36m1a_sign':'署名','v36m1a_undo':'署名を取り消す',
  'v36m1a_pass':'合格','v36m1a_review':'レビュー','v36m1a_block':'ブロック','v36m1a_gates_sub':'各ゲートの状態を設定し、レビューメモを記録します。','v36m1a_notes':'レビューメモ',
  'v36m1a_gate_build':'ビルド完全性','v36m1a_gate_build_d':'バージョン識別、リソース、言語パックは完全です。','v36m1a_gate_ui':'UI 検収','v36m1a_gate_ui_d':'WinUI 2.0 とアイコン パック 2.0 を検収。',
  'v36m1a_gate_locale':'言語整合性','v36m1a_gate_locale_d':'11 言語でキーセットが一致。','v36m1a_gate_mail':'メール ハブ','v36m1a_gate_mail_d':'メール ハブ 2.0 は完成。',
  'v36m1a_gate_notify':'通知センター','v36m1a_gate_notify_d':'通知センター 2.0 は完成。','v36m1a_gate_perf':'パフォーマンスレビュー','v36m1a_gate_perf_d':'ウィンドウ操作の性能は最終レビューが必要。',
  'v36m1a_gate_docs':'ドキュメントレビュー','v36m1a_gate_docs_d':'README とリリースノートは最終レビューが必要。',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'Pre-Beta 23a から Build 32a へ。','v36m1a_c2':'マイルストーン センター','v36m1a_c2_d':'概要、ゲート進捗、署名を追加。',
  'v36m1a_c3':'リリース ゲート','v36m1a_c3_d':'7 ゲートの状態変更とメモに対応。','v36m1a_c4':'診断拡張','v36m1a_c4_d':'診断にマイルストーンとゲートのチェックを追加。',
  'v36m1a_link_milestone_d':'マイルストーン センターを開きます。','v36m1a_link_gates_d':'リリース ゲートを開きます。','v36m1a_c_milestone':'マイルストーン センター','v36m1a_c_gates':'リリース ゲート'
 },
 'ko-KR': {
  'version_v36m1a':'36.0 32a·M1a','wn36m1a_title':'36.0 Build 32a Milestone 1a의 새로운 기능','wn_desc36m1a':'마일스톤 1a: 센터, 릴리스 게이트, 서명, 빌드 변경 기록.',
  'wn_v36m1a':'BUILD 32a · MILESTONE 1a','wn36m1a_center':'마일스톤 센터','wn36m1a_center_d':'빌드 개요, 게이트 진행률, 서명, 23a→32a 변경 목록.',
  'wn36m1a_gates':'릴리스 게이트','wn36m1a_gates_d':'7개 게이트에서 통과 / 검토 / 차단 상태와 메모를 관리합니다.',
  'wn36m1a_settings':'설정 및 진단','wn36m1a_settings_d':'Fluent 설정에 마일스톤 페이지, 진단에 2개 검사를 추가했습니다.',
  'welcome_body_v36m1a':'설치가 완료되었습니다. 36.0 Build 32a Milestone 1a.',
  'app_milestone':'마일스톤 센터','app_gates':'릴리스 게이트','set_milestone':'마일스톤',
  'v36m1a_sub':'Build 32a · Milestone 1a 검수.','v36m1a_tab_overview':'개요','v36m1a_tab_gateslist':'게이트','v36m1a_tab_changes':'변경',
  'v36m1a_build':'빌드','v36m1a_hero_d':'Pre-Beta 23a에서 Build 32a로 진행하여 Milestone 1a를 검수합니다.','v36m1a_open_gates':'릴리스 게이트 열기',
  'v36m1a_gate_progress':'게이트 진행률','v36m1a_signoff':'마일스톤 서명','v36m1a_signoff_d':'설정에서 서명 상태를 전환합니다.',
  'v36m1a_signed_d':'서명 완료 — Milestone 1a 통과.','v36m1a_unsigned_d':'미서명 — 먼저 게이트 검토를 완료하세요.','v36m1a_sign':'서명','v36m1a_undo':'서명 취소',
  'v36m1a_pass':'통과','v36m1a_review':'검토','v36m1a_block':'차단','v36m1a_gates_sub':'각 게이트 상태를 설정하고 검토 메모를 기록합니다.','v36m1a_notes':'검토 메모',
  'v36m1a_gate_build':'빌드 무결성','v36m1a_gate_build_d':'버전 식별자, 리소스, 언어 팩이 완전합니다.','v36m1a_gate_ui':'UI 검수','v36m1a_gate_ui_d':'WinUI 2.0과 아이콘 팩 2.0을 검수했습니다.',
  'v36m1a_gate_locale':'언어 일관성','v36m1a_gate_locale_d':'11개 언어의 키 집합이 일치합니다.','v36m1a_gate_mail':'메일 허브','v36m1a_gate_mail_d':'메일 허브 2.0이 완성되었습니다.',
  'v36m1a_gate_notify':'알림 센터','v36m1a_gate_notify_d':'알림 센터 2.0이 완성되었습니다.','v36m1a_gate_perf':'성능 검토','v36m1a_gate_perf_d':'창 및 패널 상호작용 성능은 최종 검토가 필요합니다.',
  'v36m1a_gate_docs':'문서 검토','v36m1a_gate_docs_d':'README와 릴리스 노트는 최종 검토가 필요합니다.',
  'v36m1a_c1':'Build 32a','v36m1a_c1_d':'Pre-Beta 23a에서 Build 32a로 진행.','v36m1a_c2':'마일스톤 센터','v36m1a_c2_d':'개요, 게이트 진행률, 서명을 추가했습니다.',
  'v36m1a_c3':'릴리스 게이트','v36m1a_c3_d':'7개 게이트 상태 변경과 메모를 지원합니다.','v36m1a_c4':'진단 확장','v36m1a_c4_d':'진단에 마일스톤과 게이트 검사를 추가했습니다.',
  'v36m1a_link_milestone_d':'마일스톤 센터를 엽니다.','v36m1a_link_gates_d':'릴리스 게이트를 엽니다.','v36m1a_c_milestone':'마일스톤 센터','v36m1a_c_gates':'릴리스 게이트'
 }
}


def apply():
    for code, data in KEYS.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
