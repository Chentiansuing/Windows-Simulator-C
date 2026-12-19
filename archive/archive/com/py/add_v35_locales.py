# -*- coding: utf-8 -*-
"""35.0 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v35':'35.0','wn35_title':'35.0 有什么新功能','wn_desc35':'35.0 智能与效率版本：本地智能助手、剪贴板历史、通知中心、专注时段与便签。',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'五个效率应用','wn35_apps_d':'智能助手、剪贴板历史、通知中心、专注时段和便签，全部可从开始菜单和命令面板打开。',
  'wn35_settings':'设置与诊断同步扩展','wn35_settings_d':'Fluent 设置新增“智能与效率”页，诊断中心加入五个新应用检查。',
  'welcome_body_v35':'安装已完成。35.0 智能与效率版本：助手、剪贴板、通知、专注与便签。',
  'app_assistant':'智能助手','app_clipboard':'剪贴板历史','app_notifications':'通知中心','app_focus':'专注时段','app_stickies':'便签','set_smart':'智能与效率',
  'v35_hello':'你好，我是本地智能助手。可以让我切换主题、打开磁盘管理或开启专注时段。',
  'v35_note_sample':'点击这里编辑便签。','v35_notice_welcome':'欢迎使用 35.0 智能与效率版本。','v35_notice_release':'五个新效率应用已就绪。','v35_notice_new':'新的系统通知。',
  'v35_assistant_sub':'本地规则助手，不联网也能使用。','v35_ask_ph':'输入指令，例如“切换到深色”','v35_send':'发送',
  'v35_done_dark':'已切换到深色主题。','v35_done_light':'已切换到浅色主题。','v35_done_accent':'强调色已更新。','v35_done_disk':'正在打开磁盘管理。','v35_done_settings':'正在打开设置。','v35_done_focus':'正在打开专注时段。','v35_done_clear':'对话已清空。',
  'v35_help':'我可以切换深色/浅色主题、更改强调色、打开磁盘管理/设置/专注时段，或清空对话。',
  'v35_clip_sub':'保存常用文本，随时复制。','v35_clip_ph':'输入要保存的文本','v35_add':'添加','v35_copy':'复制','v35_delete':'删除','v35_empty':'剪贴板历史为空。',
  'v35_notice_sub':'查看和管理系统通知。','v35_read_all':'全部已读','v35_read':'已读','v35_mark_read':'标为已读',
  'v35_focus_sub':'选择时长并开始专注时段。','v35_start':'开始','v35_stop':'停止',
  'v35_sticky_sub':'记录想法，颜色可切换。','v35_color':'换色','v35_note_new':'新便签',
  'v35_set_assistant':'本地智能助手','v35_set_assistant_d':'允许通过助手执行主题与应用操作。','v35_set_notify':'系统通知','v35_set_notify_d':'允许通知中心接收新通知。',
  'v35_link_assistant_d':'打开本地智能助手。','v35_link_clip_d':'打开剪贴板历史。','v35_link_focus_d':'打开专注时段。',
  'v35_c_assistant':'智能助手','v35_c_clip':'剪贴板历史','v35_c_notice':'通知中心','v35_c_focus':'专注时段','v35_c_notes':'便签'
 },
 'zh-TW': {
  'version_v35':'35.0','wn35_title':'35.0 有什麼新功能','wn_desc35':'35.0 智慧與效率版本：本機智慧助理、剪貼簿記錄、通知中心、專注時段與便箋。',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'五個效率應用程式','wn35_apps_d':'智慧助理、剪貼簿記錄、通知中心、專注時段和便箋，都可從開始功能表與命令選擇區開啟。',
  'wn35_settings':'設定與診斷同步擴充','wn35_settings_d':'Fluent 設定新增「智慧與效率」頁，診斷中心加入五個新應用程式檢查。',
  'welcome_body_v35':'安裝已完成。35.0 智慧與效率版本：助理、剪貼簿、通知、專注與便箋。',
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
  'v35_c_assistant':'智慧助理','v35_c_clip':'剪貼簿記錄','v35_c_notice':'通知中心','v35_c_focus':'專注時段','v35_c_notes':'便箋'
 },
 'en-US': {
  'version_v35':'35.0','wn35_title':"What's new in 35.0",'wn_desc35':'35.0 AI & Productivity: local assistant, clipboard history, notifications, focus sessions and sticky notes.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'Five productivity apps','wn35_apps_d':'Assistant, Clipboard History, Notifications, Focus Sessions and Sticky Notes are available from Start and the Command Palette.',
  'wn35_settings':'Settings and diagnostics extended','wn35_settings_d':'Fluent Settings gains an AI & Productivity page, and Diagnostics checks all five new apps.',
  'welcome_body_v35':'Setup is complete. 35.0 AI & Productivity: assistant, clipboard, notifications, focus and notes.',
  'app_assistant':'Assistant','app_clipboard':'Clipboard History','app_notifications':'Notifications','app_focus':'Focus Sessions','app_stickies':'Sticky Notes','set_smart':'AI & Productivity',
  'v35_hello':'Hello, I am your local assistant. Ask me to change the theme, open Disk Management or start a focus session.',
  'v35_note_sample':'Click here to edit this note.','v35_notice_welcome':'Welcome to 35.0 AI & Productivity.','v35_notice_release':'Five new productivity apps are ready.','v35_notice_new':'A new system notification.',
  'v35_assistant_sub':'A local rule-based assistant; works offline.','v35_ask_ph':'Type a command, e.g. "switch to dark"','v35_send':'Send',
  'v35_done_dark':'Switched to dark theme.','v35_done_light':'Switched to light theme.','v35_done_accent':'Accent color updated.','v35_done_disk':'Opening Disk Management.','v35_done_settings':'Opening Settings.','v35_done_focus':'Opening Focus Sessions.','v35_done_clear':'Conversation cleared.',
  'v35_help':'I can switch dark/light theme, change accent color, open Disk Management/Settings/Focus Sessions, or clear the chat.',
  'v35_clip_sub':'Save useful text and copy it anytime.','v35_clip_ph':'Type text to save','v35_add':'Add','v35_copy':'Copy','v35_delete':'Delete','v35_empty':'Clipboard history is empty.',
  'v35_notice_sub':'View and manage system notifications.','v35_read_all':'Read all','v35_read':'Read','v35_mark_read':'Mark read',
  'v35_focus_sub':'Choose a duration and start focusing.','v35_start':'Start','v35_stop':'Stop',
  'v35_sticky_sub':'Capture ideas and switch colors.','v35_color':'Color','v35_note_new':'New note',
  'v35_set_assistant':'Local assistant','v35_set_assistant_d':'Allow theme and app actions through the assistant.','v35_set_notify':'System notifications','v35_set_notify_d':'Allow Notifications to receive new items.',
  'v35_link_assistant_d':'Open the local assistant.','v35_link_clip_d':'Open Clipboard History.','v35_link_focus_d':'Open Focus Sessions.',
  'v35_c_assistant':'Assistant','v35_c_clip':'Clipboard History','v35_c_notice':'Notifications','v35_c_focus':'Focus Sessions','v35_c_notes':'Sticky Notes'
 },
 'ja-JP': {
  'version_v35':'35.0','wn35_title':'35.0 の新機能','wn_desc35':'35.0 AI & Productivity：ローカル アシスタント、クリップボード履歴、通知、フォーカス セッション、付箋。',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'5 つの生産性アプリ','wn35_apps_d':'アシスタント、クリップボード履歴、通知、フォーカス セッション、付箋をスタートとコマンド パレットから利用できます。',
  'wn35_settings':'設定と診断の拡張','wn35_settings_d':'Fluent 設定に「AI と生産性」ページを追加し、診断センターに 5 つのアプリ-check を追加しました。',
  'welcome_body_v35':'インストールが完了しました。35.0 AI & Productivity：アシスタント、クリップボード、通知、フォーカス、付箋。',
  'app_assistant':'アシスタント','app_clipboard':'クリップボード履歴','app_notifications':'通知','app_focus':'フォーカス セッション','app_stickies':'付箋','set_smart':'AI と生産性',
  'v35_hello':'こんにちは、ローカル アシスタントです。テーマ変更、ディスク管理、フォーカス開始などを指示できます。',
  'v35_note_sample':'ここをクリックして付箋を編集します。','v35_notice_welcome':'35.0 AI & Productivity へようこそ。','v35_notice_release':'5 つの生産性アプリが利用可能です。','v35_notice_new':'新しいシステム通知です。',
  'v35_assistant_sub':'オフラインでも使えるローカル ルール アシスタント。','v35_ask_ph':'「ダークにして」などと入力','v35_send':'送信',
  'v35_done_dark':'ダーク テーマに切り替えました。','v35_done_light':'ライト テーマに切り替えました。','v35_done_accent':'アクセント色を更新しました。','v35_done_disk':'ディスク管理を開きます。','v35_done_settings':'設定を開きます。','v35_done_focus':'フォーカス セッションを開きます。','v35_done_clear':'会話をクリアしました。',
  'v35_help':'テーマ切替、アクセント変更、ディスク管理/設定/フォーカス開始、会話クリアができます。',
  'v35_clip_sub':'よく使うテキストを保存していつでもコピー。','v35_clip_ph':'保存するテキスト','v35_add':'追加','v35_copy':'コピー','v35_delete':'削除','v35_empty':'クリップボード履歴は空です。',
  'v35_notice_sub':'システム通知を表示・管理します。','v35_read_all':'すべて既読','v35_read':'既読','v35_mark_read':'既読にする',
  'v35_focus_sub':'時間を選んでフォーカスを開始します。','v35_start':'開始','v35_stop':'停止',
  'v35_sticky_sub':'アイデアを記録し、色を切り替えられます。','v35_color':'色替え','v35_note_new':'新しい付箋',
  'v35_set_assistant':'ローカル アシスタント','v35_set_assistant_d':'アシスタントによるテーマとアプリ操作を許可します。','v35_set_notify':'システム通知','v35_set_notify_d':'通知センターが新しい通知を受け取れるようにします。',
  'v35_link_assistant_d':'ローカル アシスタントを開きます。','v35_link_clip_d':'クリップボード履歴を開きます。','v35_link_focus_d':'フォーカス セッションを開きます。',
  'v35_c_assistant':'アシスタント','v35_c_clip':'クリップボード履歴','v35_c_notice':'通知','v35_c_focus':'フォーカス','v35_c_notes':'付箋'
 },
 'ko-KR': {
  'version_v35':'35.0','wn35_title':'35.0의 새로운 기능','wn_desc35':'35.0 AI & Productivity: 로컬 어시스턴트, 클립보드 기록, 알림, 집중 세션, 스티커 메모.',
  'wn_v35':'AI & PRODUCTIVITY','wn35_apps':'다섯 가지 생산성 앱','wn35_apps_d':'어시스턴트, 클립보드 기록, 알림, 집중 세션, 스티커 메모를 시작 메뉴와 명령 팔레트에서 사용할 수 있습니다.',
  'wn35_settings':'설정 및 진단 확장','wn35_settings_d':'Fluent 설정에 AI 및 생산성 페이지를 추가하고 진단 센터에 새 앱 5개 검사를 추가했습니다.',
  'welcome_body_v35':'설치가 완료되었습니다. 35.0 AI & Productivity: 어시스턴트, 클립보드, 알림, 집중, 메모.',
  'app_assistant':'어시스턴트','app_clipboard':'클립보드 기록','app_notifications':'알림','app_focus':'집중 세션','app_stickies':'스티커 메모','set_smart':'AI 및 생산성',
  'v35_hello':'안녕하세요, 로컬 어시스턴트입니다. 테마 변경, 디스크 관리, 집중 세션 시작 등을 요청하세요.',
  'v35_note_sample':'여기를 눌러 메모를 편집하세요.','v35_notice_welcome':'35.0 AI & Productivity에 오신 것을 환영합니다.','v35_notice_release':'새 생산성 앱 5개가 준비되었습니다.','v35_notice_new':'새 시스템 알림입니다.',
  'v35_assistant_sub':'오프라인에서도 사용하는 로컬 규칙 어시스턴트입니다.','v35_ask_ph':'예: 어두운 테마로 변경','v35_send':'보내기',
  'v35_done_dark':'어두운 테마로 변경했습니다.','v35_done_light':'밝은 테마로 변경했습니다.','v35_done_accent':'강조색을 업데이트했습니다.','v35_done_disk':'디스크 관리를 엽니다.','v35_done_settings':'설정을 엽니다.','v35_done_focus':'집중 세션을 엽니다.','v35_done_clear':'대화를 지웠습니다.',
  'v35_help':'테마 전환, 강조색 변경, 디스크 관리/설정/집중 열기, 대화 지우기를 할 수 있습니다.',
  'v35_clip_sub':'자주 쓰는 텍스트를 저장하고 언제든 복사하세요.','v35_clip_ph':'저장할 텍스트','v35_add':'추가','v35_copy':'복사','v35_delete':'삭제','v35_empty':'클립보드 기록이 비어 있습니다.',
  'v35_notice_sub':'시스템 알림을 보고 관리합니다.','v35_read_all':'모두 읽음','v35_read':'읽음','v35_mark_read':'읽음 표시',
  'v35_focus_sub':'시간을 선택하고 집중을 시작하세요.','v35_start':'시작','v35_stop':'중지',
  'v35_sticky_sub':'아이디어를 기록하고 색을 바꾸세요.','v35_color':'색상','v35_note_new':'새 메모',
  'v35_set_assistant':'로컬 어시스턴트','v35_set_assistant_d':'어시스턴트를 통한 테마 및 앱 작업을 허용합니다.','v35_set_notify':'시스템 알림','v35_set_notify_d':'알림 센터가 새 알림을 받도록 허용합니다.',
  'v35_link_assistant_d':'로컬 어시스턴트를 엽니다.','v35_link_clip_d':'클립보드 기록을 엽니다.','v35_link_focus_d':'집중 세션을 엽니다.',
  'v35_c_assistant':'어시스턴트','v35_c_clip':'클립보드 기록','v35_c_notice':'알림','v35_c_focus':'집중 세션','v35_c_notes':'스티커 메모'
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
