# -*- coding: utf-8 -*-
"""Dev 3104 Feature Update 语言包（5 语言）"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
'zh-CN': {
 'wn3104_title':'Dev 26320.3104 Feature Update 有什么新功能','wn_desc3104':'功能更新中心、真实能力状态总览、推送信息与预览开关。','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'功能更新中心','wn3104_hub_d':'集中查看真实文件、USB/CD、截屏、Base64 与网页能力的发布状态。',
 'wn3104_rollout':'推送信息','wn3104_rollout_d':'展示 Dev 通道、完整版本号与功能预览开关。',
 'welcome_body_3104':'安装已完成。Windows Simulator Dev 26320.3104 Feature Update。',
 'app_featurehub':'功能更新中心','set_featurehub':'功能更新',
 'f3104_sub':'Dev 26320.3104 功能更新与真实能力状态。','f3104_tab_overview':'概览','f3104_tab_features':'功能','f3104_tab_rollout':'推送',
 'f3104_hero_d':'真实能力进入 Feature Update 阶段，集中查看发布状态。',
 'f3104_files':'真实文件','f3104_files_d':'本机文件打开、拖拽与保存。','f3104_removable':'USB / CD','f3104_removable_d':'挂载卷读取与 WebUSB 设备。',
 'f3104_snip':'真实截屏','f3104_snip_d':'屏幕捕获、区域选择与复制。','f3104_b64':'Base64','f3104_b64_d':'文本与文件互转。',
 'f3104_web':'模拟浏览器','f3104_web_d':'白名单网页在 iframe 中打开。','f3104_pass':'已发布','f3104_review':'复核中','f3104_open':'打开',
 'f3104_channel':'通道','f3104_build':'构建','f3104_status':'状态','f3104_rolling':'推送中','f3104_preview':'功能预览','f3104_link_d':'打开功能更新中心。','f3104_c_hub':'功能更新中心'},
'zh-TW': {
 'wn3104_title':'Dev 26320.3104 Feature Update 有什麼新功能','wn_desc3104':'功能更新中心、真實能力狀態總覽、推送資訊與預覽開關。','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'功能更新中心','wn3104_hub_d':'集中查看真實檔案、USB/CD、截圖、Base64 與網頁能力的發布狀態。',
 'wn3104_rollout':'推送資訊','wn3104_rollout_d':'展示 Dev 通道、完整版本號與功能預覽開關。',
 'welcome_body_3104':'安裝已完成。Windows Simulator Dev 26320.3104 Feature Update。',
 'app_featurehub':'功能更新中心','set_featurehub':'功能更新',
 'f3104_sub':'Dev 26320.3104 功能更新與真實能力狀態。','f3104_tab_overview':'概覽','f3104_tab_features':'功能','f3104_tab_rollout':'推送',
 'f3104_hero_d':'真實能力進入 Feature Update 階段，集中查看發布狀態。',
 'f3104_files':'真實檔案','f3104_files_d':'本機檔案開啟、拖曳與儲存。','f3104_removable':'USB / CD','f3104_removable_d':'掛載卷讀取與 WebUSB 裝置。',
 'f3104_snip':'真實截圖','f3104_snip_d':'螢幕擷取、區域選擇與複製。','f3104_b64':'Base64','f3104_b64_d':'文字與檔案互轉。',
 'f3104_web':'模擬瀏覽器','f3104_web_d':'白名單網頁在 iframe 中開啟。','f3104_pass':'已發布','f3104_review':'複核中','f3104_open':'開啟',
 'f3104_channel':'通道','f3104_build':'組建','f3104_status':'狀態','f3104_rolling':'推送中','f3104_preview':'功能預覽','f3104_link_d':'開啟功能更新中心。','f3104_c_hub':'功能更新中心'},
'en-US': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Feature Update hub, real-capability status, rollout info and preview toggle.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Feature Update hub','wn3104_hub_d':'See release status for real files, USB/CD, snipping, Base64 and web capabilities in one place.',
 'wn3104_rollout':'Rollout info','wn3104_rollout_d':'Shows Dev channel, full build version and a feature preview toggle.',
 'welcome_body_3104':'Setup is complete. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Feature Update Hub','set_featurehub':'Feature Update',
 'f3104_sub':'Dev 26320.3104 feature update and real-capability status.','f3104_tab_overview':'Overview','f3104_tab_features':'Features','f3104_tab_rollout':'Rollout',
 'f3104_hero_d':'Real capabilities enter the Feature Update stage — review status in one place.',
 'f3104_files':'Real files','f3104_files_d':'Open, drag and save local files.','f3104_removable':'USB / CD','f3104_removable_d':'Mounted volume reading and WebUSB devices.',
 'f3104_snip':'Real snipping','f3104_snip_d':'Screen capture, region selection and copy.','f3104_b64':'Base64','f3104_b64_d':'Text and file conversion.',
 'f3104_web':'Simulated browser','f3104_web_d':'Allowlisted pages open in an iframe.','f3104_pass':'Shipped','f3104_review':'In review','f3104_open':'Open',
 'f3104_channel':'Channel','f3104_build':'Build','f3104_status':'Status','f3104_rolling':'Rolling out','f3104_preview':'Feature preview','f3104_link_d':'Open Feature Update Hub.','f3104_c_hub':'Feature Update Hub'},
'ja-JP': {
 'wn3104_title':'Dev 26320.3104 Feature Update の新機能','wn_desc3104':'機能更新ハブ、実能力の状態、ロールアウト情報、プレビュー切替。','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'機能更新ハブ','wn3104_hub_d':'実ファイル、USB/CD、キャプチャ、Base64、Web の公開状態を一覧表示。',
 'wn3104_rollout':'ロールアウト情報','wn3104_rollout_d':'Dev チャネル、完全なビルド番号、機能プレビュー切替を表示。',
 'welcome_body_3104':'インストールが完了しました。Windows Simulator Dev 26320.3104 Feature Update。',
 'app_featurehub':'機能更新ハブ','set_featurehub':'機能更新',
 'f3104_sub':'Dev 26320.3104 の機能更新と実能力の状態。','f3104_tab_overview':'概要','f3104_tab_features':'機能','f3104_tab_rollout':'ロールアウト',
 'f3104_hero_d':'実能力が Feature Update 段階に入りました。状態を確認できます。',
 'f3104_files':'実ファイル','f3104_files_d':'ローカルファイルの開き、ドラッグ、保存。','f3104_removable':'USB / CD','f3104_removable_d':'マウント先の読み取りと WebUSB 機器。',
 'f3104_snip':'実キャプチャ','f3104_snip_d':'画面キャプチャ、範囲選択、コピー。','f3104_b64':'Base64','f3104_b64_d':'テキストとファイルの相互変換。',
 'f3104_web':'シミュレート ブラウザ','f3104_web_d':'許可リストのページを iframe で開く。','f3104_pass':'公開済み','f3104_review':'レビュー中','f3104_open':'開く',
 'f3104_channel':'チャネル','f3104_build':'ビルド','f3104_status':'状態','f3104_rolling':'公開中','f3104_preview':'機能プレビュー','f3104_link_d':'機能更新ハブを開きます。','f3104_c_hub':'機能更新ハブ'},
'ko-KR': {
 'wn3104_title':'Dev 26320.3104 Feature Update의 새로운 기능','wn_desc3104':'기능 업데이트 허브, 실제 기능 상태, 롤아웃 정보, 미리보기 전환.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'기능 업데이트 허브','wn3104_hub_d':'실제 파일, USB/CD, 캡처, Base64, 웹 기능의 배포 상태를 한곳에서 확인.',
 'wn3104_rollout':'롤아웃 정보','wn3104_rollout_d':'Dev 채널, 전체 빌드 버전, 기능 미리보기 전환을 표시.',
 'welcome_body_3104':'설치가 완료되었습니다. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'기능 업데이트 허브','set_featurehub':'기능 업데이트',
 'f3104_sub':'Dev 26320.3104 기능 업데이트와 실제 기능 상태.','f3104_tab_overview':'개요','f3104_tab_features':'기능','f3104_tab_rollout':'롤아웃',
 'f3104_hero_d':'실제 기능이 Feature Update 단계에 진입했습니다. 상태를 확인하세요.',
 'f3104_files':'실제 파일','f3104_files_d':'로컬 파일 열기, 드래그, 저장.','f3104_removable':'USB / CD','f3104_removable_d':'마운트 볼륨 읽기와 WebUSB 장치.',
 'f3104_snip':'실제 캡처','f3104_snip_d':'화면 캡처, 영역 선택, 복사.','f3104_b64':'Base64','f3104_b64_d':'텍스트와 파일 상호 변환.',
 'f3104_web':'시뮬레이션 브라우저','f3104_web_d':'허용 목록 페이지를 iframe에서 엽니다.','f3104_pass':'배포됨','f3104_review':'검토 중','f3104_open':'열기',
 'f3104_channel':'채널','f3104_build':'빌드','f3104_status':'상태','f3104_rolling':'배포 중','f3104_preview':'기능 미리보기','f3104_link_d':'기능 업데이트 허브를 엽니다.','f3104_c_hub':'기능 업데이트 허브'}
}


def apply():
    for code, data in KEYS.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path): continue
        with io.open(path, 'r', encoding='utf-8') as f: cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f: f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))

if __name__ == '__main__': apply()
