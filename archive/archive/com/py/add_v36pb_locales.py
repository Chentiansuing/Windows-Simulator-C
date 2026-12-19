# -*- coding: utf-8 -*-
"""36.0 Pre-Beta Build 23a 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'36.0 Pre-Beta Build 23a 有什么新功能','wn_desc36pb':'预发布构建 23a：预发布面板、功能开关、稳定性中心与发布就绪检查。',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'预发布面板','wn36pb_dash_d':'构建信息、就绪检查、功能开关和本构建变更清单。',
  'wn36pb_stab':'稳定性中心','wn36pb_stab_d':'窗口数、通知数、运行时间与预发布日志。',
  'wn36pb_settings':'设置与诊断','wn36pb_settings_d':'Fluent 设置新增“预发布”页；诊断中心加入两项检查。',
  'welcome_body_v36pb':'安装已完成。36.0 Pre-Beta Build 23a。',
  'app_prebeta':'预发布面板','app_stability':'稳定性中心','set_prebeta':'预发布',
  'v36pb_sub':'Build 23a · 发布就绪检查与功能开关。','v36pb_tab_overview':'概览','v36pb_tab_flags':'功能开关','v36pb_tab_changes':'变更',
  'v36pb_channel':'发布通道','v36pb_ready':'发布就绪','v36pb_open_stability':'打开稳定性中心',
  'v36pb_r1':'WinUI 2.0 视觉系统','v36pb_r1_d':'窗口、任务栏与开始菜单已应用统一 WinUI 样式。',
  'v36pb_r2':'图标包 2.0','v36pb_r2_d':'51 个统一风格矢量图标已覆盖主要应用。',
  'v36pb_r3':'邮件与通知 2.0','v36pb_r3_d':'邮件中心与通知中心功能完整。',
  'v36pb_r4':'11 种语言','v36pb_r4_d':'所有新增字符串已对齐到 11 种语言。',
  'v36pb_flag_winui':'WinUI 重写','v36pb_flag_winui_d':'预发布版本中的 WinUI 视觉层。',
  'v36pb_flag_icons':'图标包 2.0','v36pb_flag_icons_d':'预发布版本中的新版矢量图标。',
  'v36pb_flag_mailhub':'邮件中心 2.0','v36pb_flag_mailhub_d':'预发布版本中的增强邮件体验。',
  'v36pb_flag_notifyhub':'通知中心 2.0','v36pb_flag_notifyhub_d':'预发布版本中的增强通知体验。',
  'v36pb_flag_anniversary':'16 天纪念版','v36pb_flag_anniversary_d':'预发布版本中的周年纪念内容。',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'建立 Pre-Tester 通道与构建标识。',
  'v36pb_ch2':'预发布面板','v36pb_ch2_d':'新增构建概览、就绪检查与功能开关。',
  'v36pb_ch3':'稳定性中心','v36pb_ch3_d':'新增运行指标与预发布日志。',
  'v36pb_ch4':'诊断扩展','v36pb_ch4_d':'诊断中心加入预发布面板与稳定性中心检查。',
  'v36pb_stab_sub':'窗口、通知、运行时间与构建日志。','v36pb_windows':'窗口数','v36pb_notices':'未读通知','v36pb_uptime':'运行时间','v36pb_build':'构建','v36pb_log':'构建日志',
  'v36pb_feedback':'预发布反馈','v36pb_feedback_d':'允许记录预发布反馈。',
  'v36pb_link_dash_d':'打开预发布面板。','v36pb_link_stability_d':'打开稳定性中心。',
  'v36pb_c_dash':'预发布面板','v36pb_c_stab':'稳定性中心'
 },
 'zh-TW': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'36.0 Pre-Beta Build 23a 有什麼新功能','wn_desc36pb':'預發布組建 23a：預發布面板、功能開關、穩定性中心與發布就緒檢查。',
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
  'v36pb_c_dash':'預發布面板','v36pb_c_stab':'穩定性中心'
 },
 'en-US': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':"What's new in 36.0 Pre-Beta Build 23a",'wn_desc36pb':'Pre-Beta build 23a: pre-beta dashboard, feature flags, stability center and release readiness checks.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'Pre-beta dashboard','wn36pb_dash_d':'Build info, readiness checks, feature flags and the change list for this build.',
  'wn36pb_stab':'Stability center','wn36pb_stab_d':'Window count, notification count, uptime and pre-beta logs.',
  'wn36pb_settings':'Settings & diagnostics','wn36pb_settings_d':'A Pre-beta page in Fluent Settings and two new Diagnostics checks.',
  'welcome_body_v36pb':'Setup is complete. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'Pre-beta Dashboard','app_stability':'Stability Center','set_prebeta':'Pre-beta',
  'v36pb_sub':'Build 23a · release readiness and feature flags.','v36pb_tab_overview':'Overview','v36pb_tab_flags':'Flags','v36pb_tab_changes':'Changes',
  'v36pb_channel':'Release channel','v36pb_ready':'Release ready','v36pb_open_stability':'Open Stability Center',
  'v36pb_r1':'WinUI 2.0 visual system','v36pb_r1_d':'Windows, taskbar and Start use the unified WinUI styling.',
  'v36pb_r2':'Icon Pack 2.0','v36pb_r2_d':'51 unified vector icons cover the main apps.',
  'v36pb_r3':'Mail & Notifications 2.0','v36pb_r3_d':'Mail Hub and Notification Center are complete.',
  'v36pb_r4':'11 languages','v36pb_r4_d':'All new strings are aligned across 11 languages.',
  'v36pb_flag_winui':'WinUI rewrite','v36pb_flag_winui_d':'WinUI visual layer in the pre-beta build.',
  'v36pb_flag_icons':'Icon Pack 2.0','v36pb_flag_icons_d':'New vector icon set in the pre-beta build.',
  'v36pb_flag_mailhub':'Mail Hub 2.0','v36pb_flag_mailhub_d':'Enhanced mail experience in the pre-beta build.',
  'v36pb_flag_notifyhub':'Notification Center 2.0','v36pb_flag_notifyhub_d':'Enhanced notifications in the pre-beta build.',
  'v36pb_flag_anniversary':'16-day anniversary','v36pb_flag_anniversary_d':'Anniversary content in the pre-beta build.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Established the Pre-Beta channel and build identity.',
  'v36pb_ch2':'Pre-beta dashboard','v36pb_ch2_d':'Added build overview, readiness checks and feature flags.',
  'v36pb_ch3':'Stability center','v36pb_ch3_d':'Added runtime metrics and pre-beta logs.',
  'v36pb_ch4':'Diagnostics','v36pb_ch4_d':'Added dashboard and stability diagnostics checks.',
  'v36pb_stab_sub':'Windows, notifications, uptime and build log.','v36pb_windows':'Windows','v36pb_notices':'Unread','v36pb_uptime':'Uptime','v36pb_build':'Build','v36pb_log':'Build log',
  'v36pb_feedback':'Pre-beta feedback','v36pb_feedback_d':'Allow pre-beta feedback to be recorded.',
  'v36pb_link_dash_d':'Open the pre-beta dashboard.','v36pb_link_stability_d':'Open the stability center.',
  'v36pb_c_dash':'Pre-beta dashboard','v36pb_c_stab':'Stability center'
 },
 'ja-JP': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'36.0 Pre-Beta Build 23a の新機能','wn_desc36pb':'Pre-Beta 23a：プレベータ ダッシュボード、機能フラグ、安定性センター、リリース準備チェック。',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'プレベータ ダッシュボード','wn36pb_dash_d':'ビルド情報、準備チェック、機能フラグ、変更一覧。',
  'wn36pb_stab':'安定性センター','wn36pb_stab_d':'ウィンドウ数、通知数、稼働時間、プレベータ ログ。',
  'wn36pb_settings':'設定と診断','wn36pb_settings_d':'Fluent 設定に「プレベータ」ページ、診断に2件のチェックを追加。',
  'welcome_body_v36pb':'インストールが完了しました。36.0 Pre-Beta Build 23a。',
  'app_prebeta':'プレベータ ダッシュボード','app_stability':'安定性センター','set_prebeta':'プレベータ',
  'v36pb_sub':'Build 23a · リリース準備と機能フラグ。','v36pb_tab_overview':'概要','v36pb_tab_flags':'フラグ','v36pb_tab_changes':'変更',
  'v36pb_channel':'リリース チャネル','v36pb_ready':'リリース準備完了','v36pb_open_stability':'安定性センターを開く',
  'v36pb_r1':'WinUI 2.0 ビジュアル システム','v36pb_r1_d':'ウィンドウ、タスクバー、スタートに統一 WinUI スタイルを適用。',
  'v36pb_r2':'アイコン パック 2.0','v36pb_r2_d':'51 個の統一ベクター アイコンが主要アプリをカバー。',
  'v36pb_r3':'メールと通知 2.0','v36pb_r3_d':'メール ハブと通知センターは完成しています。',
  'v36pb_r4':'11 言語','v36pb_r4_d':'新しい文字列は 11 言語すべてに揃っています。',
  'v36pb_flag_winui':'WinUI 書き換え','v36pb_flag_winui_d':'プレベータ ビルドの WinUI ビジュアル層。',
  'v36pb_flag_icons':'アイコン パック 2.0','v36pb_flag_icons_d':'プレベータ ビルドの新しいベクター アイコン。',
  'v36pb_flag_mailhub':'メール ハブ 2.0','v36pb_flag_mailhub_d':'プレベータ ビルドの強化されたメール体験。',
  'v36pb_flag_notifyhub':'通知センター 2.0','v36pb_flag_notifyhub_d':'プレベータ ビルドの強化通知。',
  'v36pb_flag_anniversary':'16 日記念','v36pb_flag_anniversary_d':'プレベータ ビルドの記念コンテンツ。',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Pre-Beta チャネルとビルド識別を確立。',
  'v36pb_ch2':'プレベータ ダッシュボード','v36pb_ch2_d':'概要、準備チェック、機能フラグを追加。',
  'v36pb_ch3':'安定性センター','v36pb_ch3_d':'稼働指標とプレベータ ログを追加。',
  'v36pb_ch4':'診断拡張','v36pb_ch4_d':'診断にダッシュボードと安定性チェックを追加。',
  'v36pb_stab_sub':'ウィンドウ、通知、稼働時間、ビルド ログ。','v36pb_windows':'ウィンドウ','v36pb_notices':'未読','v36pb_uptime':'稼働時間','v36pb_build':'ビルド','v36pb_log':'ビルド ログ',
  'v36pb_feedback':'プレベータ フィードバック','v36pb_feedback_d':'プレベータ フィードバックの記録を許可。',
  'v36pb_link_dash_d':'プレベータ ダッシュボードを開きます。','v36pb_link_stability_d':'安定性センターを開きます。',
  'v36pb_c_dash':'プレベータ ダッシュボード','v36pb_c_stab':'安定性センター'
 },
 'ko-KR': {
  'version_v36pb':'36.0 PB23a','wn36pb_title':'36.0 Pre-Beta Build 23a의 새로운 기능','wn_desc36pb':'Pre-Beta 23a: 사전 베타 대시보드, 기능 플래그, 안정성 센터, 릴리스 준비 검사.',
  'wn_v36pb':'PRE-BETA BUILD 23a','wn36pb_dash':'사전 베타 대시보드','wn36pb_dash_d':'빌드 정보, 준비 검사, 기능 플래그, 변경 목록.',
  'wn36pb_stab':'안정성 센터','wn36pb_stab_d':'창 수, 알림 수, 가동 시간, 사전 베타 로그.',
  'wn36pb_settings':'설정 및 진단','wn36pb_settings_d':'Fluent 설정에 사전 베타 페이지, 진단에 2개 검사를 추가했습니다.',
  'welcome_body_v36pb':'설치가 완료되었습니다. 36.0 Pre-Beta Build 23a.',
  'app_prebeta':'사전 베타 대시보드','app_stability':'안정성 센터','set_prebeta':'사전 베타',
  'v36pb_sub':'Build 23a · 릴리스 준비 및 기능 플래그.','v36pb_tab_overview':'개요','v36pb_tab_flags':'플래그','v36pb_tab_changes':'변경',
  'v36pb_channel':'릴리스 채널','v36pb_ready':'릴리스 준비 완료','v36pb_open_stability':'안정성 센터 열기',
  'v36pb_r1':'WinUI 2.0 시각 시스템','v36pb_r1_d':'창, 작업 표시줄, 시작에 통일된 WinUI 스타일을 적용했습니다.',
  'v36pb_r2':'아이콘 팩 2.0','v36pb_r2_d':'51개 통일 벡터 아이콘이 주요 앱을 포괄합니다.',
  'v36pb_r3':'메일 및 알림 2.0','v36pb_r3_d':'메일 허브와 알림 센터가 완성되었습니다.',
  'v36pb_r4':'11개 언어','v36pb_r4_d':'모든 새 문자열이 11개 언어에 정렬되었습니다.',
  'v36pb_flag_winui':'WinUI 재작성','v36pb_flag_winui_d':'사전 베타 빌드의 WinUI 시각 계층.',
  'v36pb_flag_icons':'아이콘 팩 2.0','v36pb_flag_icons_d':'사전 베타 빌드의 새 벡터 아이콘.',
  'v36pb_flag_mailhub':'메일 허브 2.0','v36pb_flag_mailhub_d':'사전 베타 빌드의 강화된 메일 경험.',
  'v36pb_flag_notifyhub':'알림 센터 2.0','v36pb_flag_notifyhub_d':'사전 베타 빌드의 강화된 알림.',
  'v36pb_flag_anniversary':'16일 기념','v36pb_flag_anniversary_d':'사전 베타 빌드의 기념 콘텐츠.',
  'v36pb_ch1':'Build 23a','v36pb_ch1_d':'Pre-Beta 채널과 빌드 식별자를 설정했습니다.',
  'v36pb_ch2':'사전 베타 대시보드','v36pb_ch2_d':'빌드 개요, 준비 검사, 기능 플래그를 추가했습니다.',
  'v36pb_ch3':'안정성 센터','v36pb_ch3_d':'런타임 지표와 사전 베타 로그를 추가했습니다.',
  'v36pb_ch4':'진단 확장','v36pb_ch4_d':'진단에 대시보드와 안정성 검사를 추가했습니다.',
  'v36pb_stab_sub':'창, 알림, 가동 시간, 빌드 로그.','v36pb_windows':'창 수','v36pb_notices':'읽지 않음','v36pb_uptime':'가동 시간','v36pb_build':'빌드','v36pb_log':'빌드 로그',
  'v36pb_feedback':'사전 베타 피드백','v36pb_feedback_d':'사전 베타 피드백 기록을 허용합니다.',
  'v36pb_link_dash_d':'사전 베타 대시보드를 엽니다.','v36pb_link_stability_d':'안정성 센터를 엽니다.',
  'v36pb_c_dash':'사전 베타 대시보드','v36pb_c_stab':'안정성 센터'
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
