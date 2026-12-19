# -*- coding: utf-8 -*-
"""36.0 Alpha 3 mainline 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36a3':'36.0 α3','wn36a3_title':'36.0 Alpha 3 有什么新功能','wn_desc36a3':'36.0 Alpha 3 主线版本：邮件中心 2.0 与通知中心 2.0，补上 11 种语言。',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'邮件中心 2.0','wn36a3_mail_d':'文件夹、搜索、未读筛选、星标、标签、草稿、附件、回复、转发与快速回复。',
  'wn36a3_notify':'通知中心 2.0','wn36a3_notify_d':'按应用分组、勿扰模式、按应用开关、稍后提醒、通知历史与测试通知。',
  'wn36a3_alpha2':'关于 Alpha 2','wn36a3_alpha2_d':'Alpha 2 按计划作为独立项目 Winexplore 发布，因此 main 主线直接从 Alpha 1 跳到 Alpha 3；README 有完整说明。',
  'welcome_body_v36a3':'安装已完成。36.0 Alpha 3：邮件中心 2.0 与通知中心 2.0。',
  'app_mailhub':'邮件中心','app_notifyhub':'通知中心 2.0','set_mailnotify':'邮件与通知',
  'v36a3_compose':'新建邮件','v36a3_search':'搜索邮件','v36a3_all':'全部','v36a3_unread':'未读','v36a3_no_mail':'这里还没有邮件。',
  'v36a3_f_inbox':'收件箱','v36a3_f_starred':'已加星标','v36a3_f_drafts':'草稿','v36a3_f_sent':'已发送','v36a3_f_archive':'存档','v36a3_f_trash':'已删除',
  'v36a3_read':'标为已读','v36a3_reply':'回复','v36a3_forward':'转发','v36a3_delete':'删除','v36a3_attach':'附件','v36a3_quick':'快速回复','v36a3_send':'发送',
  'v36a3_sig':'邮件签名','v36a3_to':'收件人','v36a3_subject':'主题','v36a3_body':'正文','v36a3_draft':'存草稿','v36a3_mark_read':'标为已读',
  'v36a3_nc_sub':'按应用分组的通知历史','v36a3_nc_all':'全部','v36a3_nc_unread':'未读','v36a3_nc_settings':'设置','v36a3_test':'测试通知','v36a3_no_notice':'没有通知。',
  'v36a3_app_mail':'邮件','v36a3_app_system':'系统','v36a3_app_security':'安全','v36a3_snooze':'稍后提醒','v36a3_view':'查看','v36a3_mark_all':'全部已读','v36a3_clear':'全部清除','v36a3_history':'通知历史','v36a3_dnd':'勿扰模式',
  'v36a3_new_mail':'新邮件','v36a3_new_mail_d':'你有一封新邮件，点击可查看。','v36a3_ready':'系统就绪','v36a3_ready_d':'36.0 Alpha 3 已准备就绪。',
  'v36a3_ok':'安全检查完成','v36a3_ok_d':'本地数据与偏好设置保存在此设备上。','v36a3_sent':'邮件已发送','v36a3_sent_d':'邮件已放入“已发送”文件夹。','v36a3_test_d':'这是一条测试通知。',
  'v36a3_link_mail_d':'打开增强的邮件中心。','v36a3_link_notify_d':'打开增强的通知中心。','v36a3_c_mail':'邮件中心','v36a3_c_notify':'通知中心'
 },
 'zh-TW': {
  'version_v36a3':'36.0 α3','wn36a3_title':'36.0 Alpha 3 有什麼新功能','wn_desc36a3':'36.0 Alpha 3 主線版本：郵件中心 2.0 與通知中心 2.0，補上 11 種語言。',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'郵件中心 2.0','wn36a3_mail_d':'資料夾、搜尋、未讀篩選、星標、標籤、草稿、附件、回覆、轉寄與快速回覆。',
  'wn36a3_notify':'通知中心 2.0','wn36a3_notify_d':'按應用程式分組、勿擾模式、應用程式開關、稍後提醒、通知記錄與測試通知。',
  'wn36a3_alpha2':'關於 Alpha 2','wn36a3_alpha2_d':'Alpha 2 依計劃作為獨立專案 Winexplore 發布，因此 main 主線從 Alpha 1 直接跳到 Alpha 3；README 有完整說明。',
  'welcome_body_v36a3':'安裝已完成。36.0 Alpha 3：郵件中心 2.0 與通知中心 2.0。',
  'app_mailhub':'郵件中心','app_notifyhub':'通知中心 2.0','set_mailnotify':'郵件與通知',
  'v36a3_compose':'新郵件','v36a3_search':'搜尋郵件','v36a3_all':'全部','v36a3_unread':'未讀','v36a3_no_mail':'這裡還沒有郵件。',
  'v36a3_f_inbox':'收件匣','v36a3_f_starred':'已加星標','v36a3_f_drafts':'草稿','v36a3_f_sent':'已寄出','v36a3_f_archive':'封存','v36a3_f_trash':'已刪除',
  'v36a3_read':'標為已讀','v36a3_reply':'回覆','v36a3_forward':'轉寄','v36a3_delete':'刪除','v36a3_attach':'附件','v36a3_quick':'快速回覆','v36a3_send':'傳送',
  'v36a3_sig':'郵件簽名','v36a3_to':'收件人','v36a3_subject':'主題','v36a3_body':'內文','v36a3_draft':'存草稿','v36a3_mark_read':'標為已讀',
  'v36a3_nc_sub':'按應用程式分組的通知記錄','v36a3_nc_all':'全部','v36a3_nc_unread':'未讀','v36a3_nc_settings':'設定','v36a3_test':'測試通知','v36a3_no_notice':'沒有通知。',
  'v36a3_app_mail':'郵件','v36a3_app_system':'系統','v36a3_app_security':'安全性','v36a3_snooze':'稍後提醒','v36a3_view':'檢視','v36a3_mark_all':'全部已讀','v36a3_clear':'全部清除','v36a3_history':'通知記錄','v36a3_dnd':'勿擾模式',
  'v36a3_new_mail':'新郵件','v36a3_new_mail_d':'你有一封新郵件，點擊可查看。','v36a3_ready':'系統就緒','v36a3_ready_d':'36.0 Alpha 3 已準備就緒。',
  'v36a3_ok':'安全檢查完成','v36a3_ok_d':'本機資料與偏好設定保存在此裝置上。','v36a3_sent':'郵件已傳送','v36a3_sent_d':'郵件已放入「已寄出」資料夾。','v36a3_test_d':'這是一則測試通知。',
  'v36a3_link_mail_d':'開啟增強的郵件中心。','v36a3_link_notify_d':'開啟增強的通知中心。','v36a3_c_mail':'郵件中心','v36a3_c_notify':'通知中心'
 },
 'en-US': {
  'version_v36a3':'36.0 α3','wn36a3_title':"What's new in 36.0 Alpha 3",'wn_desc36a3':'36.0 Alpha 3 mainline: Mail Hub 2.0 and Notification Center 2.0, with all 11 languages.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'Mail Hub 2.0','wn36a3_mail_d':'Folders, search, unread filter, star, labels, drafts, attachments, reply, forward and quick reply.',
  'wn36a3_notify':'Notification Center 2.0','wn36a3_notify_d':'Grouped by app, Do Not Disturb, per-app switches, snooze, history and test notifications.',
  'wn36a3_alpha2':'About Alpha 2','wn36a3_alpha2_d':'Alpha 2 was released as the separate Winexplore project, so main skips from Alpha 1 to Alpha 3. README explains the full reason.',
  'welcome_body_v36a3':'Setup is complete. 36.0 Alpha 3: Mail Hub 2.0 and Notification Center 2.0.',
  'app_mailhub':'Mail Hub','app_notifyhub':'Notification Center 2.0','set_mailnotify':'Mail & notifications',
  'v36a3_compose':'New mail','v36a3_search':'Search mail','v36a3_all':'All','v36a3_unread':'Unread','v36a3_no_mail':'No mail here yet.',
  'v36a3_f_inbox':'Inbox','v36a3_f_starred':'Starred','v36a3_f_drafts':'Drafts','v36a3_f_sent':'Sent','v36a3_f_archive':'Archive','v36a3_f_trash':'Trash',
  'v36a3_read':'Mark read','v36a3_reply':'Reply','v36a3_forward':'Forward','v36a3_delete':'Delete','v36a3_attach':'Attachment','v36a3_quick':'Quick reply','v36a3_send':'Send',
  'v36a3_sig':'Mail signature','v36a3_to':'To','v36a3_subject':'Subject','v36a3_body':'Message','v36a3_draft':'Save draft','v36a3_mark_read':'Mark read',
  'v36a3_nc_sub':'Grouped notification history','v36a3_nc_all':'All','v36a3_nc_unread':'Unread','v36a3_nc_settings':'Settings','v36a3_test':'Test notification','v36a3_no_notice':'No notifications.',
  'v36a3_app_mail':'Mail','v36a3_app_system':'System','v36a3_app_security':'Security','v36a3_snooze':'Snooze','v36a3_view':'View','v36a3_mark_all':'Mark all read','v36a3_clear':'Clear all','v36a3_history':'Notification history','v36a3_dnd':'Do not disturb',
  'v36a3_new_mail':'New mail','v36a3_new_mail_d':'You have a new message. Open Mail Hub to read it.','v36a3_ready':'System ready','v36a3_ready_d':'36.0 Alpha 3 is ready.',
  'v36a3_ok':'Security check complete','v36a3_ok_d':'Local data and preferences are stored on this device.','v36a3_sent':'Mail sent','v36a3_sent_d':'The message was moved to Sent.','v36a3_test_d':'This is a test notification.',
  'v36a3_link_mail_d':'Open the enhanced Mail Hub.','v36a3_link_notify_d':'Open the enhanced Notification Center.','v36a3_c_mail':'Mail Hub','v36a3_c_notify':'Notification Center'
 },
 'ja-JP': {
  'version_v36a3':'36.0 α3','wn36a3_title':'36.0 Alpha 3 の新機能','wn_desc36a3':'36.0 Alpha 3 メインライン：メール ハブ 2.0 と通知センター 2.0、11 言語対応。',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'メール ハブ 2.0','wn36a3_mail_d':'フォルダー、検索、未読フィルター、スター、ラベル、下書き、添付、返信、転送、クイック返信。',
  'wn36a3_notify':'通知センター 2.0','wn36a3_notify_d':'アプリ別グループ、通知オフ、アプリ別スイッチ、スヌーズ、履歴、テスト通知。',
  'wn36a3_alpha2':'Alpha 2 について','wn36a3_alpha2_d':'Alpha 2 は独立プロジェクト Winexplore として公開されたため、main は Alpha 1 から Alpha 3 へ直接進みます。詳細は README。',
  'welcome_body_v36a3':'インストールが完了しました。36.0 Alpha 3：メール ハブ 2.0 と通知センター 2.0。',
  'app_mailhub':'メール ハブ','app_notifyhub':'通知センター 2.0','set_mailnotify':'メールと通知',
  'v36a3_compose':'新しいメール','v36a3_search':'メールを検索','v36a3_all':'すべて','v36a3_unread':'未読','v36a3_no_mail':'メールはありません。',
  'v36a3_f_inbox':'受信トレイ','v36a3_f_starred':'スター付き','v36a3_f_drafts':'下書き','v36a3_f_sent':'送信済み','v36a3_f_archive':'アーカイブ','v36a3_f_trash':'ごみ箱',
  'v36a3_read':'既読にする','v36a3_reply':'返信','v36a3_forward':'転送','v36a3_delete':'削除','v36a3_attach':'添付','v36a3_quick':'クイック返信','v36a3_send':'送信',
  'v36a3_sig':'メール署名','v36a3_to':'宛先','v36a3_subject':'件名','v36a3_body':'本文','v36a3_draft':'下書きを保存','v36a3_mark_read':'既読にする',
  'v36a3_nc_sub':'アプリ別グループ通知履歴','v36a3_nc_all':'すべて','v36a3_nc_unread':'未読','v36a3_nc_settings':'設定','v36a3_test':'テスト通知','v36a3_no_notice':'通知はありません。',
  'v36a3_app_mail':'メール','v36a3_app_system':'システム','v36a3_app_security':'セキュリティ','v36a3_snooze':'後で通知','v36a3_view':'表示','v36a3_mark_all':'すべて既読','v36a3_clear':'すべて削除','v36a3_history':'通知履歴','v36a3_dnd':'通知オフ',
  'v36a3_new_mail':'新しいメール','v36a3_new_mail_d':'新しいメールがあります。','v36a3_ready':'システム準備完了','v36a3_ready_d':'36.0 Alpha 3 の準備が完了しました。',
  'v36a3_ok':'セキュリティ検査完了','v36a3_ok_d':'ローカルデータはこのデバイスに保存されます。','v36a3_sent':'メールを送信しました','v36a3_sent_d':'送信済みに移動しました。','v36a3_test_d':'これはテスト通知です。',
  'v36a3_link_mail_d':'拡張されたメール ハブを開きます。','v36a3_link_notify_d':'拡張された通知センターを開きます。','v36a3_c_mail':'メール ハブ','v36a3_c_notify':'通知センター'
 },
 'ko-KR': {
  'version_v36a3':'36.0 α3','wn36a3_title':'36.0 Alpha 3의 새로운 기능','wn_desc36a3':'36.0 Alpha 3 메인라인: 메일 허브 2.0과 알림 센터 2.0, 11개 언어 지원.',
  'wn_v36a3':'MAIL & NOTIFICATIONS 2.0','wn36a3_mail':'메일 허브 2.0','wn36a3_mail_d':'폴더, 검색, 읽지 않음 필터, 별표, 라벨, 초안, 첨부, 답장, 전달, 빠른 답장.',
  'wn36a3_notify':'알림 센터 2.0','wn36a3_notify_d':'앱별 그룹, 방해 금지, 앱별 스위치, 나중에 알림, 기록, 테스트 알림.',
  'wn36a3_alpha2':'Alpha 2 정보','wn36a3_alpha2_d':'Alpha 2는 독립 프로젝트 Winexplore로 공개되어 main은 Alpha 1에서 Alpha 3로 건너뜁니다. 자세한 내용은 README.',
  'welcome_body_v36a3':'설치가 완료되었습니다. 36.0 Alpha 3: 메일 허브 2.0과 알림 센터 2.0.',
  'app_mailhub':'메일 허브','app_notifyhub':'알림 센터 2.0','set_mailnotify':'메일 및 알림',
  'v36a3_compose':'새 메일','v36a3_search':'메일 검색','v36a3_all':'모두','v36a3_unread':'읽지 않음','v36a3_no_mail':'메일이 없습니다.',
  'v36a3_f_inbox':'받은 편지함','v36a3_f_starred':'별표','v36a3_f_drafts':'임시 보관함','v36a3_f_sent':'보낸 편지함','v36a3_f_archive':'보관함','v36a3_f_trash':'휴지통',
  'v36a3_read':'읽음 표시','v36a3_reply':'답장','v36a3_forward':'전달','v36a3_delete':'삭제','v36a3_attach':'첨부','v36a3_quick':'빠른 답장','v36a3_send':'보내기',
  'v36a3_sig':'메일 서명','v36a3_to':'받는 사람','v36a3_subject':'제목','v36a3_body':'본문','v36a3_draft':'임시 저장','v36a3_mark_read':'읽음 표시',
  'v36a3_nc_sub':'앱별 그룹 알림 기록','v36a3_nc_all':'모두','v36a3_nc_unread':'읽지 않음','v36a3_nc_settings':'설정','v36a3_test':'테스트 알림','v36a3_no_notice':'알림이 없습니다.',
  'v36a3_app_mail':'메일','v36a3_app_system':'시스템','v36a3_app_security':'보안','v36a3_snooze':'나중에','v36a3_view':'보기','v36a3_mark_all':'모두 읽음','v36a3_clear':'모두 지우기','v36a3_history':'알림 기록','v36a3_dnd':'방해 금지',
  'v36a3_new_mail':'새 메일','v36a3_new_mail_d':'새 메일이 있습니다.','v36a3_ready':'시스템 준비 완료','v36a3_ready_d':'36.0 Alpha 3이 준비되었습니다.',
  'v36a3_ok':'보안 검사 완료','v36a3_ok_d':'로컬 데이터와 설정은 이 장치에 저장됩니다.','v36a3_sent':'메일을 보냈습니다','v36a3_sent_d':'보낸 편지함으로 이동했습니다.','v36a3_test_d':'테스트 알림입니다.',
  'v36a3_link_mail_d':'향상된 메일 허브를 엽니다.','v36a3_link_notify_d':'향상된 알림 센터를 엽니다.','v36a3_c_mail':'메일 허브','v36a3_c_notify':'알림 센터'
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
