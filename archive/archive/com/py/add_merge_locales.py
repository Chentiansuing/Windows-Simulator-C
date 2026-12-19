# -*- coding: utf-8 -*-
"""Merged Tester 语言包（5 语言）"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')
KEYS = {
'zh-CN': {
 'wn_merge_title':'Tester 合并版有什么新功能','wn_desc_merge':'Beta Stable、Dev Feature Update 与 Tester 已合并为公开的 Windows Simulator Tester。','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'三通道合并','wn_merge_channels_d':'保留 Beta 26300.1234、Dev 26320.3104 与 Tester 26310.1203 的版本记录。',
 'wn_merge_features':'能力完整继承','wn_merge_features_d':'真实文件、USB/CD、真实截屏、Base64、模拟浏览器与功能更新中心全部并入 Tester。',
 'wn_merge_public':'公开仓库','wn_merge_public_d':'Windows-Simulator-Tester 已设为公开仓库。',
 'welcome_body_merge':'安装已完成。Beta、Dev、Tester 已合并为 Windows Simulator Tester 26310.1203。',
 'app_mergehub':'合并中心','set_mergehub':'合并版本','merge_sub':'Beta、Dev、Tester 三通道合并记录与能力入口。','merge_hero_d':'三条产品线合并为一个公开的 Tester 构建。',
 'merge_channels':'来源通道','merge_features':'已合并能力','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'构建信息','merge_open_feature':'功能更新','merge_open_files':'真实文件','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'真实截屏','merge_open_web':'模拟浏览器',
 'merge_link_d':'打开合并中心。','merge_c_hub':'合并中心'},
'zh-TW': {
 'wn_merge_title':'Tester 合併版有什麼新功能','wn_desc_merge':'Beta Stable、Dev Feature Update 與 Tester 已合併為公開的 Windows Simulator Tester。','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'三通道合併','wn_merge_channels_d':'保留 Beta 26300.1234、Dev 26320.3104 與 Tester 26310.1203 的版本記錄。',
 'wn_merge_features':'能力完整繼承','wn_merge_features_d':'真實檔案、USB/CD、真實截圖、Base64、模擬瀏覽器與功能更新中心全部併入 Tester。',
 'wn_merge_public':'公開存放庫','wn_merge_public_d':'Windows-Simulator-Tester 已設為公開存放庫。',
 'welcome_body_merge':'安裝已完成。Beta、Dev、Tester 已合併為 Windows Simulator Tester 26310.1203。',
 'app_mergehub':'合併中心','set_mergehub':'合併版本','merge_sub':'Beta、Dev、Tester 三通道合併記錄與能力入口。','merge_hero_d':'三條產品線合併為一個公開的 Tester 組建。',
 'merge_channels':'來源通道','merge_features':'已合併能力','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'組建資訊','merge_open_feature':'功能更新','merge_open_files':'真實檔案','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'真實截圖','merge_open_web':'模擬瀏覽器',
 'merge_link_d':'開啟合併中心。','merge_c_hub':'合併中心'},
'en-US': {
 'wn_merge_title':'Merged Tester','wn_desc_merge':'Beta Stable, Dev Feature Update and Tester are merged into a public Windows Simulator Tester.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Three channels merged','wn_merge_channels_d':'Keeps version records for Beta 26300.1234, Dev 26320.3104 and Tester 26310.1203.',
 'wn_merge_features':'All capabilities inherited','wn_merge_features_d':'Real files, USB/CD, real snipping, Base64, simulated browser and Feature Update Hub are all in Tester.',
 'wn_merge_public':'Public repository','wn_merge_public_d':'Windows-Simulator-Tester is public.',
 'welcome_body_merge':'Setup is complete. Beta, Dev and Tester are merged into Windows Simulator Tester 26310.1203.',
 'app_mergehub':'Merge Hub','set_mergehub':'Merged build','merge_sub':'Merge records and capability shortcuts for Beta, Dev and Tester.','merge_hero_d':'Three product lines merged into one public Tester build.',
 'merge_channels':'Source channels','merge_features':'Merged capabilities','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build info','merge_open_feature':'Feature Update','merge_open_files':'Real files','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Real snip','merge_open_web':'Simulated browser',
 'merge_link_d':'Open Merge Hub.','merge_c_hub':'Merge Hub'},
'ja-JP': {
 'wn_merge_title':'Tester 統合版の新機能','wn_desc_merge':'Beta Stable、Dev Feature Update、Tester が公開の Windows Simulator Tester に統合されました。','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'3 チャネル統合','wn_merge_channels_d':'Beta 26300.1234、Dev 26320.3104、Tester 26310.1203 の記録を保持します。',
 'wn_merge_features':'機能をすべて継承','wn_merge_features_d':'実ファイル、USB/CD、実キャプチャ、Base64、シミュレート ブラウザ、機能更新ハブを統合しました。',
 'wn_merge_public':'公開リポジトリ','wn_merge_public_d':'Windows-Simulator-Tester は公開されています。',
 'welcome_body_merge':'インストールが完了しました。Beta、Dev、Tester は Windows Simulator Tester 26310.1203 に統合されました。',
 'app_mergehub':'統合ハブ','set_mergehub':'統合ビルド','merge_sub':'Beta、Dev、Tester の統合記録と機能へのショートカット。','merge_hero_d':'3 つの製品ラインが 1 つの公開 Tester ビルドになりました。',
 'merge_channels':'元チャネル','merge_features':'統合機能','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'ビルド情報','merge_open_feature':'機能更新','merge_open_files':'実ファイル','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'実キャプチャ','merge_open_web':'シミュレート ブラウザ',
 'merge_link_d':'統合ハブを開きます。','merge_c_hub':'統合ハブ'},
'ko-KR': {
 'wn_merge_title':'Tester 통합판의 새로운 기능','wn_desc_merge':'Beta Stable, Dev Feature Update, Tester가 공개 Windows Simulator Tester로 통합되었습니다.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'3개 채널 통합','wn_merge_channels_d':'Beta 26300.1234, Dev 26320.3104, Tester 26310.1203 기록을 유지합니다.',
 'wn_merge_features':'모든 기능 계승','wn_merge_features_d':'실제 파일, USB/CD, 실제 캡처, Base64, 시뮬레이션 브라우저, 기능 업데이트 허브를 통합했습니다.',
 'wn_merge_public':'공개 저장소','wn_merge_public_d':'Windows-Simulator-Tester가 공개 저장소입니다.',
 'welcome_body_merge':'설치가 완료되었습니다. Beta, Dev, Tester가 Windows Simulator Tester 26310.1203로 통합되었습니다.',
 'app_mergehub':'통합 허브','set_mergehub':'통합 빌드','merge_sub':'Beta, Dev, Tester 통합 기록과 기능 바로가기.','merge_hero_d':'세 제품 라인이 하나의 공개 Tester 빌드로 통합되었습니다.',
 'merge_channels':'원본 채널','merge_features':'통합 기능','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'빌드 정보','merge_open_feature':'기능 업데이트','merge_open_files':'실제 파일','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'실제 캡처','merge_open_web':'시뮬레이션 브라우저',
 'merge_link_d':'통합 허브를 엽니다.','merge_c_hub':'통합 허브'}
}
def apply():
    for code, data in KEYS.items():
        path=os.path.join(BASE,code+'.json')
        if not os.path.isfile(path): continue
        with io.open(path,'r',encoding='utf-8') as f: cur=json.load(f)
        cur.update(data)
        with io.open(path,'w',encoding='utf-8') as f: f.write(json.dumps(cur,ensure_ascii=False,indent=2))
        print(code,len(cur))
if __name__=='__main__': apply()
