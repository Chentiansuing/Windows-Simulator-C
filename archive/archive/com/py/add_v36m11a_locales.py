# -*- coding: utf-8 -*-
"""36.0 Build 35a Milestone 1.1a 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'36.0 Build 35a Milestone 1.1a 有什么新功能','wn_desc36m11a':'增量里程碑 1.1a：自动化门禁运行、通过率汇总、里程碑历史与增量签核。',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'自动化门禁','wn36m11a_qa_d':'一键运行诊断检查，查看每项通过与失败状态及通过率汇总。',
  'wn36m11a_hist':'里程碑历史','wn36m11a_hist_d':'串联 23a、32a、35a 三个构建的里程碑记录与评审备注。',
  'wn36m11a_settings':'设置与诊断','wn36m11a_settings_d':'Fluent 设置新增“自动化门禁”页；诊断中心加入两项检查。',
  'welcome_body_v36m11a':'安装已完成。36.0 Build 35a Milestone 1.1a。',
  'app_autoqa':'自动化门禁','app_gatehistory':'里程碑历史','set_autoqa':'自动化门禁',
  'v36m11a_autoqa_sub':'运行诊断检查并汇总门禁结果。','v36m11a_tab_checks':'检查项','v36m11a_tab_summary':'汇总',
  'v36m11a_run':'运行全部检查','v36m11a_running':'检查中…','v36m11a_last':'上次运行','v36m11a_never':'从未运行',
  'v36m11a_no_run':'还没有检查结果，点击“运行全部检查”。','v36m11a_pass':'通过','v36m11a_fail':'失败',
  'v36m11a_score':'通过率','v36m11a_passed':'通过项','v36m11a_signed':'签核状态','v36m11a_yes':'已签核','v36m11a_no':'未签核',
  'v36m11a_sign':'签核','v36m11a_sign_d':'允许在设置中切换增量签核。','v36m11a_undo':'撤销签核',
  'v36m11a_chk_engine':'应用引擎','v36m11a_chk_locale':'语言包','v36m11a_chk_build':'构建标识',
  'v36m11a_history_sub':'23a → 32a → 35a 的里程碑演进。',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'建立预发布通道与稳定性中心。',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'完成里程碑中心与七项发布门禁。',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'加入自动化门禁与里程碑历史，待最终复核。',
  'v36m11a_review':'复核','v36m11a_notes':'评审备注',
  'v36m11a_link_qa_d':'打开自动化门禁。','v36m11a_link_history_d':'打开里程碑历史。','v36m11a_c_autoqa':'自动化门禁','v36m11a_c_history':'里程碑历史'
 },
 'zh-TW': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'36.0 Build 35a Milestone 1.1a 有什麼新功能','wn_desc36m11a':'增量里程碑 1.1a：自動化門禁執行、通過率彙總、里程碑歷史與增量簽核。',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'自動化門禁','wn36m11a_qa_d':'一鍵執行診斷檢查，查看每項通過與失敗狀態及通過率彙總。',
  'wn36m11a_hist':'里程碑歷史','wn36m11a_hist_d':'串聯 23a、32a、35a 三個組建的里程碑記錄與評審備註。',
  'wn36m11a_settings':'設定與診斷','wn36m11a_settings_d':'Fluent 設定新增「自動化門禁」頁；診斷中心加入兩項檢查。',
  'welcome_body_v36m11a':'安裝已完成。36.0 Build 35a Milestone 1.1a。',
  'app_autoqa':'自動化門禁','app_gatehistory':'里程碑歷史','set_autoqa':'自動化門禁',
  'v36m11a_autoqa_sub':'執行診斷檢查並彙總門禁結果。','v36m11a_tab_checks':'檢查項','v36m11a_tab_summary':'彙總',
  'v36m11a_run':'執行全部檢查','v36m11a_running':'檢查中…','v36m11a_last':'上次執行','v36m11a_never':'從未執行',
  'v36m11a_no_run':'還沒有檢查結果，點擊「執行全部檢查」。','v36m11a_pass':'通過','v36m11a_fail':'失敗',
  'v36m11a_score':'通過率','v36m11a_passed':'通過項','v36m11a_signed':'簽核狀態','v36m11a_yes':'已簽核','v36m11a_no':'未簽核',
  'v36m11a_sign':'簽核','v36m11a_sign_d':'允許在設定中切換增量簽核。','v36m11a_undo':'撤銷簽核',
  'v36m11a_chk_engine':'應用程式引擎','v36m11a_chk_locale':'語言包','v36m11a_chk_build':'組建標識',
  'v36m11a_history_sub':'23a → 32a → 35a 的里程碑演進。',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'建立預發布通道與穩定性中心。',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'完成里程碑中心與七項發布門禁。',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'加入自動化門禁與里程碑歷史，待最終複核。',
  'v36m11a_review':'複核','v36m11a_notes':'評審備註',
  'v36m11a_link_qa_d':'開啟自動化門禁。','v36m11a_link_history_d':'開啟里程碑歷史。','v36m11a_c_autoqa':'自動化門禁','v36m11a_c_history':'里程碑歷史'
 },
 'en-US': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':"What's new in 36.0 Build 35a Milestone 1.1a",'wn_desc36m11a':'Incremental milestone 1.1a: automated gate runs, pass-rate summary, milestone history and incremental sign-off.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'Automated gates','wn36m11a_qa_d':'Run all diagnostics in one click and see pass/fail states plus a pass-rate summary.',
  'wn36m11a_hist':'Milestone history','wn36m11a_hist_d':'A timeline across 23a, 32a and 35a with review notes.',
  'wn36m11a_settings':'Settings & diagnostics','wn36m11a_settings_d':'An Automated Gates page in Fluent Settings and two Diagnostics checks.',
  'welcome_body_v36m11a':'Setup is complete. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'Automated Gates','app_gatehistory':'Milestone History','set_autoqa':'Automated gates',
  'v36m11a_autoqa_sub':'Run diagnostics and summarize gate results.','v36m11a_tab_checks':'Checks','v36m11a_tab_summary':'Summary',
  'v36m11a_run':'Run all checks','v36m11a_running':'Running…','v36m11a_last':'Last run','v36m11a_never':'Never',
  'v36m11a_no_run':'No results yet — run all checks.','v36m11a_pass':'Pass','v36m11a_fail':'Fail',
  'v36m11a_score':'Pass rate','v36m11a_passed':'Passed','v36m11a_signed':'Sign-off','v36m11a_yes':'Signed','v36m11a_no':'Not signed',
  'v36m11a_sign':'Sign off','v36m11a_sign_d':'Allow toggling incremental sign-off in Settings.','v36m11a_undo':'Undo sign-off',
  'v36m11a_chk_engine':'Application engine','v36m11a_chk_locale':'Language packs','v36m11a_chk_build':'Build identity',
  'v36m11a_history_sub':'Milestone evolution from 23a → 32a → 35a.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'Established the pre-beta channel and Stability Center.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'Completed the Milestone Center and seven release gates.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'Added automated gates and milestone history; final review pending.',
  'v36m11a_review':'Review','v36m11a_notes':'Review notes',
  'v36m11a_link_qa_d':'Open Automated Gates.','v36m11a_link_history_d':'Open Milestone History.','v36m11a_c_autoqa':'Automated Gates','v36m11a_c_history':'Milestone History'
 },
 'ja-JP': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'36.0 Build 35a Milestone 1.1a の新機能','wn_desc36m11a':'増分マイルストーン 1.1a：自動ゲート、合格率、マイルストーン履歴、増分署名。',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'自動ゲート','wn36m11a_qa_d':'ワンクリックで診断を実行し、合否と合格率を表示します。',
  'wn36m11a_hist':'マイルストーン履歴','wn36m11a_hist_d':'23a、32a、35a のマイルストーンとレビューメモを時系列で表示。',
  'wn36m11a_settings':'設定と診断','wn36m11a_settings_d':'Fluent 設定に「自動ゲート」ページ、診断に 2 件のチェック。',
  'welcome_body_v36m11a':'インストールが完了しました。36.0 Build 35a Milestone 1.1a。',
  'app_autoqa':'自動ゲート','app_gatehistory':'マイルストーン履歴','set_autoqa':'自動ゲート',
  'v36m11a_autoqa_sub':'診断を実行しゲート結果を集約します。','v36m11a_tab_checks':'チェック','v36m11a_tab_summary':'サマリー',
  'v36m11a_run':'すべて実行','v36m11a_running':'実行中…','v36m11a_last':'最終実行','v36m11a_never':'未実行',
  'v36m11a_no_run':'結果がありません。「すべて実行」をクリックしてください。','v36m11a_pass':'合格','v36m11a_fail':'失敗',
  'v36m11a_score':'合格率','v36m11a_passed':'合格数','v36m11a_signed':'署名状態','v36m11a_yes':'署名済み','v36m11a_no':'未署名',
  'v36m11a_sign':'署名','v36m11a_sign_d':'設定で増分署名を切り替えます。','v36m11a_undo':'署名を取り消す',
  'v36m11a_chk_engine':'アプリケーション エンジン','v36m11a_chk_locale':'言語パック','v36m11a_chk_build':'ビルド識別',
  'v36m11a_history_sub':'23a → 32a → 35a のマイルストーン推移。',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'プレベータ チャネルと安定性センターを確立。',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'マイルストーン センターと 7 つのゲートを完了。',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'自動ゲートと履歴を追加、最終レビュー待ち。',
  'v36m11a_review':'レビュー','v36m11a_notes':'レビューメモ',
  'v36m11a_link_qa_d':'自動ゲートを開きます。','v36m11a_link_history_d':'マイルストーン履歴を開きます。','v36m11a_c_autoqa':'自動ゲート','v36m11a_c_history':'マイルストーン履歴'
 },
 'ko-KR': {
  'version_v36m11a':'36.0 35a·M1.1a','wn36m11a_title':'36.0 Build 35a Milestone 1.1a의 새로운 기능','wn_desc36m11a':'증분 마일스톤 1.1a: 자동 게이트, 통과율, 마일스톤 기록, 증분 서명.',
  'wn_v36m11a':'BUILD 35a · MILESTONE 1.1a','wn36m11a_qa':'자동 게이트','wn36m11a_qa_d':'한 번의 클릭으로 진단을 실행하고 합격/실패와 통과율을 확인합니다.',
  'wn36m11a_hist':'마일스톤 기록','wn36m11a_hist_d':'23a, 32a, 35a의 마일스톤과 검토 메모를 시간순으로 표시합니다.',
  'wn36m11a_settings':'설정 및 진단','wn36m11a_settings_d':'Fluent 설정에 자동 게이트 페이지, 진단에 2개 검사를 추가했습니다.',
  'welcome_body_v36m11a':'설치가 완료되었습니다. 36.0 Build 35a Milestone 1.1a.',
  'app_autoqa':'자동 게이트','app_gatehistory':'마일스톤 기록','set_autoqa':'자동 게이트',
  'v36m11a_autoqa_sub':'진단을 실행하고 게이트 결과를 집계합니다.','v36m11a_tab_checks':'검사','v36m11a_tab_summary':'요약',
  'v36m11a_run':'모두 실행','v36m11a_running':'실행 중…','v36m11a_last':'마지막 실행','v36m11a_never':'실행 안 함',
  'v36m11a_no_run':'결과가 없습니다. 모두 실행을 누르세요.','v36m11a_pass':'통과','v36m11a_fail':'실패',
  'v36m11a_score':'통과율','v36m11a_passed':'통과 수','v36m11a_signed':'서명 상태','v36m11a_yes':'서명됨','v36m11a_no':'미서명',
  'v36m11a_sign':'서명','v36m11a_sign_d':'설정에서 증분 서명을 전환합니다.','v36m11a_undo':'서명 취소',
  'v36m11a_chk_engine':'애플리케이션 엔진','v36m11a_chk_locale':'언어 팩','v36m11a_chk_build':'빌드 식별자',
  'v36m11a_history_sub':'23a → 32a → 35a 마일스톤 변화.',
  'v36m11a_h23':'Pre-Beta 23a','v36m11a_h23_d':'사전 베타 채널과 안정성 센터를 설정했습니다.',
  'v36m11a_h32':'Build 32a · Milestone 1a','v36m11a_h32_d':'마일스톤 센터와 7개 게이트를 완료했습니다.',
  'v36m11a_h35':'Build 35a · Milestone 1.1a','v36m11a_h35_d':'자동 게이트와 기록을 추가했습니다. 최종 검토 대기.',
  'v36m11a_review':'검토','v36m11a_notes':'검토 메모',
  'v36m11a_link_qa_d':'자동 게이트를 엽니다.','v36m11a_link_history_d':'마일스톤 기록을 엽니다.','v36m11a_c_autoqa':'자동 게이트','v36m11a_c_history':'마일스톤 기록'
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
