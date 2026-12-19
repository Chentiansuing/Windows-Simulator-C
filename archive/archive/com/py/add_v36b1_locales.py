# -*- coding: utf-8 -*-
"""36.0 Beta 1 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36b1':'36.0 B1','wn36b1_title':'36.0 Beta 1 有什么新功能','wn_desc36b1':'公开测试版：Beta 中心、反馈中心、已知问题、更新通道与 Beta 签核。',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta 中心','wn36b1_center_d':'构建信息、反馈入口、已知问题、更新通道与签核。',
  'wn36b1_feedback':'反馈中心','wn36b1_feedback_d':'提交 Bug、功能、界面与其他反馈，并支持投票。',
  'wn36b1_settings':'设置与诊断','wn36b1_settings_d':'Fluent 设置新增“Beta”页；诊断中心加入三项检查。',
  'welcome_body_v36b1':'安装已完成。36.0 Beta 1 公开测试版。',
  'app_betacenter':'Beta 中心','app_feedback':'反馈中心','app_knownissues':'已知问题','app_channels':'更新通道','set_beta':'Beta',
  'v36b1_center_sub':'36.0 公共测试版入口。','v36b1_channel':'当前通道','v36b1_hero_d':'Build 70a 之后的首个公开 Beta，收集反馈并准备正式版。','v36b1_send_feedback':'提交反馈',
  'v36b1_signoff':'Beta 签核','v36b1_signoff_d':'允许在设置中切换 Beta 签核状态。','v36b1_signed_d':'已签核，Beta 1 通过。','v36b1_unsigned_d':'尚未签核，请查看反馈与问题。','v36b1_sign':'签核','v36b1_undo':'撤销签核','v36b1_build':'构建',
  'v36b1_feedback_sub':'提交、查看并投票反馈。','v36b1_cat_bug':'问题','v36b1_cat_feature':'功能','v36b1_cat_ui':'界面','v36b1_cat_other':'其他','v36b1_new':'新','v36b1_triaged':'已分类',
  'v36b1_fb_title':'反馈标题','v36b1_fb_body':'详细描述','v36b1_submit':'提交反馈','v36b1_submitted':'反馈已提交',
  'v36b1_issues_sub':'当前已知问题。','v36b1_i1':'视频剪辑仅支持 WEBM','v36b1_i1_d':'当前浏览器录制导出格式为 WEBM，其他格式将在后续版本加入。','v36b1_i2':'屏幕捕获需要授权','v36b1_i2_d':'首次使用截屏工具时浏览器会请求屏幕共享权限。','v36b1_i3':'设置导入仅覆盖本地键','v36b1_i3_d':'导入仅恢复 win11_ / winexplore_ 开头的本地设置。','v36b1_i4':'部分动效受系统设置影响','v36b1_i4_d':'若系统启用减少动态效果，过渡动画会被自动缩短。','v36b1_high':'高','v36b1_medium':'中','v36b1_low':'低',
  'v36b1_channels_sub':'选择更新通道。','v36b1_ch_releasepreview':'发布预览','v36b1_ch_releasepreview_d':'更稳定的预览通道。','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'当前公共测试通道。','v36b1_ch_dev':'开发','v36b1_ch_dev_d':'最新功能，稳定性较低。','v36b1_diag':'附带诊断信息','v36b1_channel_saved':'更新通道已保存',
  'v36b1_link_center_d':'打开 Beta 中心。','v36b1_link_feedback_d':'打开反馈中心。','v36b1_link_issues_d':'打开已知问题。','v36b1_link_channels_d':'打开更新通道。',
  'v36b1_c_center':'Beta 中心','v36b1_c_feedback':'反馈中心','v36b1_c_channels':'更新通道'
 },
 'zh-TW': {
  'version_v36b1':'36.0 B1','wn36b1_title':'36.0 Beta 1 有什麼新功能','wn_desc36b1':'公開測試版：Beta 中心、意見反應中心、已知問題、更新通道與 Beta 簽核。',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta 中心','wn36b1_center_d':'組建資訊、意見反應入口、已知問題、更新通道與簽核。',
  'wn36b1_feedback':'意見反應中心','wn36b1_feedback_d':'提交錯誤、功能、介面與其他意見反應，並支援投票。',
  'wn36b1_settings':'設定與診斷','wn36b1_settings_d':'Fluent 設定新增「Beta」頁；診斷中心加入三項檢查。',
  'welcome_body_v36b1':'安裝已完成。36.0 Beta 1 公開測試版。',
  'app_betacenter':'Beta 中心','app_feedback':'意見反應中心','app_knownissues':'已知問題','app_channels':'更新通道','set_beta':'Beta',
  'v36b1_center_sub':'36.0 公開測試版入口。','v36b1_channel':'目前通道','v36b1_hero_d':'Build 70a 後的首個公開 Beta，收集反應並準備正式版。','v36b1_send_feedback':'提交反應',
  'v36b1_signoff':'Beta 簽核','v36b1_signoff_d':'允許在設定中切換 Beta 簽核狀態。','v36b1_signed_d':'已簽核，Beta 1 通過。','v36b1_unsigned_d':'尚未簽核，請查看反應與問題。','v36b1_sign':'簽核','v36b1_undo':'撤銷簽核','v36b1_build':'組建',
  'v36b1_feedback_sub':'提交、檢視並投票反應。','v36b1_cat_bug':'問題','v36b1_cat_feature':'功能','v36b1_cat_ui':'介面','v36b1_cat_other':'其他','v36b1_new':'新','v36b1_triaged':'已分類',
  'v36b1_fb_title':'反應標題','v36b1_fb_body':'詳細描述','v36b1_submit':'提交反應','v36b1_submitted':'反應已提交',
  'v36b1_issues_sub':'目前已知問題。','v36b1_i1':'影片剪輯僅支援 WEBM','v36b1_i1_d':'目前瀏覽器錄製匯出格式為 WEBM，其他格式將在後續版本加入。','v36b1_i2':'螢幕擷取需要授權','v36b1_i2_d':'首次使用截圖工具時瀏覽器會要求螢幕共用權限。','v36b1_i3':'設定匯入僅覆蓋本機索引鍵','v36b1_i3_d':'匯入僅還原 win11_ / winexplore_ 開頭的本機設定。','v36b1_i4':'部分動效受系統設定影響','v36b1_i4_d':'若系統啟用減少動態效果，過渡動畫會自動縮短。','v36b1_high':'高','v36b1_medium':'中','v36b1_low':'低',
  'v36b1_channels_sub':'選擇更新通道。','v36b1_ch_releasepreview':'發行預覽','v36b1_ch_releasepreview_d':'更穩定的預覽通道。','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'目前公開測試通道。','v36b1_ch_dev':'開發','v36b1_ch_dev_d':'最新功能，穩定性較低。','v36b1_diag':'附帶診斷資訊','v36b1_channel_saved':'更新通道已儲存',
  'v36b1_link_center_d':'開啟 Beta 中心。','v36b1_link_feedback_d':'開啟意見反應中心。','v36b1_link_issues_d':'開啟已知問題。','v36b1_link_channels_d':'開啟更新通道。',
  'v36b1_c_center':'Beta 中心','v36b1_c_feedback':'意見反應中心','v36b1_c_channels':'更新通道'
 },
 'en-US': {
  'version_v36b1':'36.0 B1','wn36b1_title':"What's new in 36.0 Beta 1",'wn_desc36b1':'Public beta: Beta Center, Feedback Hub, known issues, update channels and Beta sign-off.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta Center','wn36b1_center_d':'Build info, feedback entry, known issues, channels and sign-off.',
  'wn36b1_feedback':'Feedback Hub','wn36b1_feedback_d':'Submit bug, feature, UI and other feedback with voting.',
  'wn36b1_settings':'Settings & diagnostics','wn36b1_settings_d':'A Beta page in Fluent Settings and three Diagnostics checks.',
  'welcome_body_v36b1':'Setup is complete. 36.0 Beta 1 public beta.',
  'app_betacenter':'Beta Center','app_feedback':'Feedback Hub','app_knownissues':'Known Issues','app_channels':'Update Channels','set_beta':'Beta',
  'v36b1_center_sub':'36.0 public beta entry point.','v36b1_channel':'Current channel','v36b1_hero_d':'The first public Beta after Build 70a — collect feedback and prepare for release.','v36b1_send_feedback':'Send feedback',
  'v36b1_signoff':'Beta sign-off','v36b1_signoff_d':'Allow toggling Beta sign-off in Settings.','v36b1_signed_d':'Signed off — Beta 1 passed.','v36b1_unsigned_d':'Not signed off — review feedback and issues.','v36b1_sign':'Sign off','v36b1_undo':'Undo sign-off','v36b1_build':'Build',
  'v36b1_feedback_sub':'Submit, review and vote on feedback.','v36b1_cat_bug':'Bug','v36b1_cat_feature':'Feature','v36b1_cat_ui':'UI','v36b1_cat_other':'Other','v36b1_new':'New','v36b1_triaged':'Triaged',
  'v36b1_fb_title':'Feedback title','v36b1_fb_body':'Details','v36b1_submit':'Submit feedback','v36b1_submitted':'Feedback submitted',
  'v36b1_issues_sub':'Current known issues.','v36b1_i1':'Video trim exports WEBM only','v36b1_i1_d':'Browser recording currently exports WEBM; other formats are planned.','v36b1_i2':'Screen capture needs permission','v36b1_i2_d':'The browser asks for screen sharing on first use of Snipping Tool.','v36b1_i3':'Settings import covers local keys only','v36b1_i3_d':'Import restores keys starting with win11_ / winexplore_.','v36b1_i4':'Some motion follows system settings','v36b1_i4_d':'Reduced motion in the OS shortens transitions automatically.','v36b1_high':'High','v36b1_medium':'Medium','v36b1_low':'Low',
  'v36b1_channels_sub':'Choose an update channel.','v36b1_ch_releasepreview':'Release Preview','v36b1_ch_releasepreview_d':'More stable preview channel.','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'Current public beta channel.','v36b1_ch_dev':'Dev','v36b1_ch_dev_d':'Latest features, lower stability.','v36b1_diag':'Include diagnostics','v36b1_channel_saved':'Update channel saved',
  'v36b1_link_center_d':'Open Beta Center.','v36b1_link_feedback_d':'Open Feedback Hub.','v36b1_link_issues_d':'Open Known Issues.','v36b1_link_channels_d':'Open Update Channels.',
  'v36b1_c_center':'Beta Center','v36b1_c_feedback':'Feedback Hub','v36b1_c_channels':'Update Channels'
 },
 'ja-JP': {
  'version_v36b1':'36.0 B1','wn36b1_title':'36.0 Beta 1 の新機能','wn_desc36b1':'公開ベータ：Beta センター、フィードバック、既知の問題、更新チャネル、Beta 署名。',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'Beta センター','wn36b1_center_d':'ビルド情報、フィードバック、既知の問題、更新チャネル、署名。',
  'wn36b1_feedback':'フィードバック ハブ','wn36b1_feedback_d':'バグ、機能、UI、その他を投票付きで送信できます。',
  'wn36b1_settings':'設定と診断','wn36b1_settings_d':'Fluent 設定に「Beta」ページ、診断に 3 件のチェック。',
  'welcome_body_v36b1':'インストールが完了しました。36.0 Beta 1 公開ベータ。',
  'app_betacenter':'Beta センター','app_feedback':'フィードバック ハブ','app_knownissues':'既知の問題','app_channels':'更新チャネル','set_beta':'Beta',
  'v36b1_center_sub':'36.0 公開ベータの入口。','v36b1_channel':'現在のチャネル','v36b1_hero_d':'Build 70a 後の最初の公開 Beta。フィードバックを集めて正式版へ。','v36b1_send_feedback':'フィードバックを送る',
  'v36b1_signoff':'Beta 署名','v36b1_signoff_d':'設定で Beta 署名状態を切り替えます。','v36b1_signed_d':'署名済み — Beta 1 合格。','v36b1_unsigned_d':'未署名 — フィードバックと問題を確認してください。','v36b1_sign':'署名','v36b1_undo':'署名を取り消す','v36b1_build':'ビルド',
  'v36b1_feedback_sub':'送信、確認、投票。','v36b1_cat_bug':'バグ','v36b1_cat_feature':'機能','v36b1_cat_ui':'UI','v36b1_cat_other':'その他','v36b1_new':'新規','v36b1_triaged':'分類済み',
  'v36b1_fb_title':'タイトル','v36b1_fb_body':'詳細','v36b1_submit':'送信','v36b1_submitted':'フィードバックを送信しました',
  'v36b1_issues_sub':'現在の既知の問題。','v36b1_i1':'動画トリムは WEBM のみ','v36b1_i1_d':'現在のブラウザ録画は WEBM 形式です。他の形式は今後対応。','v36b1_i2':'画面キャプチャには権限が必要','v36b1_i2_d':'初回使用時に画面共有の許可を求めます。','v36b1_i3':'設定の読み込みはローカル キーのみ','v36b1_i3_d':'win11_ / winexplore_ で始まるキーを復元します。','v36b1_i4':'一部の動きはシステム設定に従う','v36b1_i4_d':'OS で動きを減らすと遷移が短縮されます。','v36b1_high':'高','v36b1_medium':'中','v36b1_low':'低',
  'v36b1_channels_sub':'更新チャネルを選択。','v36b1_ch_releasepreview':'リリース プレビュー','v36b1_ch_releasepreview_d':'安定したプレビュー チャネル。','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'現在の公開ベータ チャネル。','v36b1_ch_dev':'開発','v36b1_ch_dev_d':'最新機能、安定性は低め。','v36b1_diag':'診断情報を含める','v36b1_channel_saved':'更新チャネルを保存しました',
  'v36b1_link_center_d':'Beta センターを開きます。','v36b1_link_feedback_d':'フィードバック ハブを開きます。','v36b1_link_issues_d':'既知の問題を開きます。','v36b1_link_channels_d':'更新チャネルを開きます。',
  'v36b1_c_center':'Beta センター','v36b1_c_feedback':'フィードバック ハブ','v36b1_c_channels':'更新チャネル'
 },
 'ko-KR': {
  'version_v36b1':'36.0 B1','wn36b1_title':'36.0 Beta 1의 새로운 기능','wn_desc36b1':'공개 베타: 베타 센터, 피드백, 알려진 문제, 업데이트 채널, 베타 서명.',
  'wn_v36b1':'PUBLIC BETA','wn36b1_center':'베타 센터','wn36b1_center_d':'빌드 정보, 피드백, 알려진 문제, 채널, 서명.',
  'wn36b1_feedback':'피드백 허브','wn36b1_feedback_d':'버그, 기능, UI, 기타 의견을 투표와 함께 제출합니다.',
  'wn36b1_settings':'설정 및 진단','wn36b1_settings_d':'Fluent 설정에 Beta 페이지, 진단에 3개 검사를 추가했습니다.',
  'welcome_body_v36b1':'설치가 완료되었습니다. 36.0 Beta 1 공개 베타.',
  'app_betacenter':'베타 센터','app_feedback':'피드백 허브','app_knownissues':'알려진 문제','app_channels':'업데이트 채널','set_beta':'Beta',
  'v36b1_center_sub':'36.0 공개 베타 진입점.','v36b1_channel':'현재 채널','v36b1_hero_d':'Build 70a 이후 첫 공개 Beta. 의견을 모아 정식 버전을 준비합니다.','v36b1_send_feedback':'피드백 보내기',
  'v36b1_signoff':'베타 서명','v36b1_signoff_d':'설정에서 베타 서명 상태를 전환합니다.','v36b1_signed_d':'서명 완료 — Beta 1 통과.','v36b1_unsigned_d':'미서명 — 피드백과 문제를 확인하세요.','v36b1_sign':'서명','v36b1_undo':'서명 취소','v36b1_build':'빌드',
  'v36b1_feedback_sub':'제출, 확인, 투표.','v36b1_cat_bug':'버그','v36b1_cat_feature':'기능','v36b1_cat_ui':'UI','v36b1_cat_other':'기타','v36b1_new':'새 항목','v36b1_triaged':'분류됨',
  'v36b1_fb_title':'제목','v36b1_fb_body':'상세 내용','v36b1_submit':'제출','v36b1_submitted':'피드백을 제출했습니다',
  'v36b1_issues_sub':'현재 알려진 문제.','v36b1_i1':'비디오 편집은 WEBM만 지원','v36b1_i1_d':'현재 브라우저 녹화는 WEBM 형식입니다. 다른 형식은 향후 지원.','v36b1_i2':'화면 캡처에 권한 필요','v36b1_i2_d':'캡처 도구 첫 사용 시 화면 공유 권한을 요청합니다.','v36b1_i3':'설정 가져오기는 로컬 키만','v36b1_i3_d':'win11_ / winexplore_로 시작하는 키를 복원합니다.','v36b1_i4':'일부 모션은 시스템 설정을 따름','v36b1_i4_d':'OS에서 동작 줄이기를 켜면 전환이 짧아집니다.','v36b1_high':'높음','v36b1_medium':'중간','v36b1_low':'낮음',
  'v36b1_channels_sub':'업데이트 채널 선택.','v36b1_ch_releasepreview':'릴리스 미리보기','v36b1_ch_releasepreview_d':'안정적인 미리보기 채널.','v36b1_ch_beta':'Beta','v36b1_ch_beta_d':'현재 공개 베타 채널.','v36b1_ch_dev':'개발','v36b1_ch_dev_d':'최신 기능, 안정성 낮음.','v36b1_diag':'진단 정보 포함','v36b1_channel_saved':'업데이트 채널을 저장했습니다',
  'v36b1_link_center_d':'베타 센터를 엽니다.','v36b1_link_feedback_d':'피드백 허브를 엽니다.','v36b1_link_issues_d':'알려진 문제를 엽니다.','v36b1_link_channels_d':'업데이트 채널을 엽니다.',
  'v36b1_c_center':'베타 센터','v36b1_c_feedback':'피드백 허브','v36b1_c_channels':'업데이트 채널'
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
