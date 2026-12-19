# -*- coding: utf-8 -*-
"""Dev 26320.2410 语言包（5 语言）"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

BASE_DATA = {
'zh-CN': {
 'wn_dev_title':'Dev 26320.2410 有什么新功能','wn_desc_dev':'真实文件、USB/CD 卷读取、真实截屏、Base64 解码，以及模拟浏览器中打开部分网页。','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'真实文件与外部卷','wn_dev_files_d':'可打开本机文件、拖拽导入、另存文件；选择 USB/CD 挂载目录读取卷内文件，并支持 WebUSB 设备枚举。',
 'wn_dev_tools':'截图与 Base64','wn_dev_tools_d':'截屏工具使用浏览器屏幕捕获，支持区域选择与复制；Base64 支持文本、文件互转。',
 'wn_dev_web':'模拟浏览器','wn_dev_web_d':'Edge 模拟浏览器可在白名单中打开部分真实网页，被拦截的站点提供外部打开链接。',
 'welcome_body_dev':'安装已完成。Windows Simulator Dev 26320.2410。',
 'app_realfile':'真实文件','app_removable':'USB / CD 卷','app_base64':'Base64 工具','app_realbrowser':'模拟浏览器','set_dev2410':'Dev 真实能力',
 'dev_files_sub':'打开、查看并保存本机文件。','dev_open_file':'打开文件','dev_native_open':'系统文件选择器','dev_save_text':'保存文本','dev_drop':'把文件拖到这里','dev_no_files':'还没有打开文件。','dev_file_text':'文件内容','dev_view':'查看','dev_files_added':'文件已载入','dev_saved':'已保存',
 'dev_removable_sub':'读取 USB/CD 挂载目录与 WebUSB 设备。','dev_pick_volume':'选择卷目录','dev_usb_scan':'扫描 USB 设备','dev_no_volume':'尚未选择卷。','dev_no_usb':'没有 USB 设备。','dev_volume_read':'卷文件已读取','dev_usb_unsupported':'浏览器不支持 WebUSB。',
 'dev_b64_sub':'文本与文件的 Base64 编码/解码。','dev_b64_text':'文本','dev_b64_file':'文件','dev_b64_in':'输入文本或 Base64','dev_b64_out':'结果','dev_encode':'编码','dev_decode':'解码','dev_pick_file':'选择文件','dev_b64_to_file':'解码为文件','dev_b64_fail':'Base64 内容无效。',
 'dev_snip_sub':'真实屏幕捕获与区域截图。','dev_snip_capture':'捕获屏幕','dev_snip_full':'保存全屏','dev_snip_crop':'保存选区','dev_snip_copy':'复制选区','dev_snip_hint':'捕获屏幕后拖拽选择区域。','dev_snip_placeholder':'尚无截图','dev_snip_unsupported':'浏览器不支持屏幕捕获。','dev_snip_cancel':'已取消截屏','dev_snip_done':'截图已就绪','dev_snip_no_crop':'请先拖拽选择区域。','dev_copy_unsupported':'浏览器不支持图片复制。','dev_copied':'已复制到剪贴板',
 'dev_browser_sub':'白名单内网页可在模拟浏览器中打开。','dev_back':'后退','dev_go':'打开','dev_external':'外部打开','dev_blocked':'该站点不在白名单中，请在外部浏览器打开。','dev_frame_note':'若页面空白，说明该站点禁止被嵌入，请用外部打开。',
 'dev_link_files_d':'打开真实文件。','dev_link_removable_d':'打开 USB/CD 卷读取。','dev_link_base64_d':'打开 Base64 工具。','dev_link_snip_d':'打开真实截屏工具。','dev_link_browser_d':'打开模拟浏览器。',
 'dev_c_files':'真实文件','dev_c_b64':'Base64 工具','dev_c_web':'模拟浏览器'},
'zh-TW': {
 'wn_dev_title':'Dev 26320.2410 有什麼新功能','wn_desc_dev':'真實檔案、USB/CD 卷讀取、真實截圖、Base64 解碼，以及模擬瀏覽器中開啟部分網頁。','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'真實檔案與外部卷','wn_dev_files_d':'可開啟本機檔案、拖曳匯入、另存檔案；選擇 USB/CD 掛載目錄讀取卷內檔案，並支援 WebUSB 裝置列舉。',
 'wn_dev_tools':'截圖與 Base64','wn_dev_tools_d':'截圖工具使用瀏覽器螢幕擷取，支援區域選擇與複製；Base64 支援文字、檔案互轉。',
 'wn_dev_web':'模擬瀏覽器','wn_dev_web_d':'Edge 模擬瀏覽器可在白名單中開啟部分真實網頁，被封鎖的網站提供外部開啟連結。',
 'welcome_body_dev':'安裝已完成。Windows Simulator Dev 26320.2410。',
 'app_realfile':'真實檔案','app_removable':'USB / CD 卷','app_base64':'Base64 工具','app_realbrowser':'模擬瀏覽器','set_dev2410':'Dev 真實能力',
 'dev_files_sub':'開啟、檢視並儲存本機檔案。','dev_open_file':'開啟檔案','dev_native_open':'系統檔案選擇器','dev_save_text':'儲存文字','dev_drop':'把檔案拖到這裡','dev_no_files':'尚未開啟檔案。','dev_file_text':'檔案內容','dev_view':'檢視','dev_files_added':'檔案已載入','dev_saved':'已儲存',
 'dev_removable_sub':'讀取 USB/CD 掛載目錄與 WebUSB 裝置。','dev_pick_volume':'選擇卷目錄','dev_usb_scan':'掃描 USB 裝置','dev_no_volume':'尚未選擇卷。','dev_no_usb':'沒有 USB 裝置。','dev_volume_read':'卷檔案已讀取','dev_usb_unsupported':'瀏覽器不支援 WebUSB。',
 'dev_b64_sub':'文字與檔案的 Base64 編碼/解碼。','dev_b64_text':'文字','dev_b64_file':'檔案','dev_b64_in':'輸入文字或 Base64','dev_b64_out':'結果','dev_encode':'編碼','dev_decode':'解碼','dev_pick_file':'選擇檔案','dev_b64_to_file':'解碼為檔案','dev_b64_fail':'Base64 內容無效。',
 'dev_snip_sub':'真實螢幕擷取與區域截圖。','dev_snip_capture':'擷取螢幕','dev_snip_full':'儲存全螢幕','dev_snip_crop':'儲存選區','dev_snip_copy':'複製選區','dev_snip_hint':'擷取螢幕後拖曳選擇區域。','dev_snip_placeholder':'尚無截圖','dev_snip_unsupported':'瀏覽器不支援螢幕擷取。','dev_snip_cancel':'已取消截圖','dev_snip_done':'截圖已就緒','dev_snip_no_crop':'請先拖曳選擇區域。','dev_copy_unsupported':'瀏覽器不支援圖片複製。','dev_copied':'已複製到剪貼簿',
 'dev_browser_sub':'白名單內網頁可在模擬瀏覽器中開啟。','dev_back':'後退','dev_go':'開啟','dev_external':'外部開啟','dev_blocked':'該網站不在白名單中，請在外部瀏覽器開啟。','dev_frame_note':'若頁面空白，表示該網站禁止嵌入，請使用外部開啟。',
 'dev_link_files_d':'開啟真實檔案。','dev_link_removable_d':'開啟 USB/CD 卷讀取。','dev_link_base64_d':'開啟 Base64 工具。','dev_link_snip_d':'開啟真實截圖工具。','dev_link_browser_d':'開啟模擬瀏覽器。',
 'dev_c_files':'真實檔案','dev_c_b64':'Base64 工具','dev_c_web':'模擬瀏覽器'},
'en-US': {
 'wn_dev_title':'Dev 26320.2410','wn_desc_dev':'Real files, USB/CD volume reading, real snipping, Base64 decoding and selected pages in the simulated browser.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'Real files and volumes','wn_dev_files_d':'Open local files, drag and drop, save copies; select a mounted USB/CD folder to read its files, plus WebUSB device enumeration.',
 'wn_dev_tools':'Snipping and Base64','wn_dev_tools_d':'Snipping Tool uses real browser screen capture with region selection and copy; Base64 handles text and files.',
 'wn_dev_web':'Simulated browser','wn_dev_web_d':'The simulated Edge browser opens selected real pages from an allowlist; blocked sites offer an external open link.',
 'welcome_body_dev':'Setup is complete. Windows Simulator Dev 26320.2410.',
 'app_realfile':'Real Files','app_removable':'USB / CD Volumes','app_base64':'Base64 Tools','app_realbrowser':'Simulated Browser','set_dev2410':'Dev real capabilities',
 'dev_files_sub':'Open, view and save local files.','dev_open_file':'Open file','dev_native_open':'System picker','dev_save_text':'Save text','dev_drop':'Drop files here','dev_no_files':'No files opened.','dev_file_text':'File content','dev_view':'View','dev_files_added':'Files loaded','dev_saved':'Saved',
 'dev_removable_sub':'Read mounted USB/CD folders and WebUSB devices.','dev_pick_volume':'Pick volume folder','dev_usb_scan':'Scan USB devices','dev_no_volume':'No volume selected.','dev_no_usb':'No USB devices.','dev_volume_read':'Volume files read','dev_usb_unsupported':'WebUSB is unavailable in this browser.',
 'dev_b64_sub':'Base64 encode/decode for text and files.','dev_b64_text':'Text','dev_b64_file':'File','dev_b64_in':'Enter text or Base64','dev_b64_out':'Result','dev_encode':'Encode','dev_decode':'Decode','dev_pick_file':'Pick file','dev_b64_to_file':'Decode to file','dev_b64_fail':'Invalid Base64 content.',
 'dev_snip_sub':'Real screen capture and region snips.','dev_snip_capture':'Capture screen','dev_snip_full':'Save full','dev_snip_crop':'Save region','dev_snip_copy':'Copy region','dev_snip_hint':'Capture the screen, then drag to select a region.','dev_snip_placeholder':'No capture yet','dev_snip_unsupported':'Screen capture is unavailable.','dev_snip_cancel':'Capture cancelled','dev_snip_done':'Capture ready','dev_snip_no_crop':'Drag to select a region first.','dev_copy_unsupported':'Image copy is unavailable.','dev_copied':'Copied to clipboard',
 'dev_browser_sub':'Allowlisted pages can open in the simulated browser.','dev_back':'Back','dev_go':'Open','dev_external':'Open externally','dev_blocked':'This site is not allowlisted. Open it in an external browser.','dev_frame_note':'If the page is blank, the site blocks framing. Use Open externally.',
 'dev_link_files_d':'Open Real Files.','dev_link_removable_d':'Open USB/CD volume reader.','dev_link_base64_d':'Open Base64 Tools.','dev_link_snip_d':'Open the real snipping tool.','dev_link_browser_d':'Open the simulated browser.',
 'dev_c_files':'Real Files','dev_c_b64':'Base64 Tools','dev_c_web':'Simulated Browser'},
'ja-JP': {
 'wn_dev_title':'Dev 26320.2410 の新機能','wn_desc_dev':'実ファイル、USB/CD ボリューム、実スクリーンキャプチャ、Base64 デコード、シミュレートブラウザでの一部网页。','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'実ファイルと外部ボリューム','wn_dev_files_d':'ローカルファイルを開き、ドラッグ追加し、別名保存できます。USB/CD のマウント先フォルダを選択して読み取り、WebUSB 機器も列挙します。',
 'wn_dev_tools':'キャプチャと Base64','wn_dev_tools_d':'スニッピングはブラウザの画面キャプチャを使用し、範囲選択とコピーに対応。Base64 はテキストとファイルを相互変換します。',
 'wn_dev_web':'シミュレート ブラウザ','wn_dev_web_d':'Edge シミュレート ブラウザは許可リストのページを開けます。ブロックされたサイトは外部リンクを表示します。',
 'welcome_body_dev':'インストールが完了しました。Windows Simulator Dev 26320.2410。',
 'app_realfile':'実ファイル','app_removable':'USB / CD ボリューム','app_base64':'Base64 ツール','app_realbrowser':'シミュレート ブラウザ','set_dev2410':'Dev 実機能',
 'dev_files_sub':'ローカルファイルを開き、表示し、保存します。','dev_open_file':'ファイルを開く','dev_native_open':'システム選択','dev_save_text':'テキスト保存','dev_drop':'ここにファイルをドロップ','dev_no_files':'ファイルがありません。','dev_file_text':'ファイル内容','dev_view':'表示','dev_files_added':'ファイルを読み込みました','dev_saved':'保存しました',
 'dev_removable_sub':'USB/CD のフォルダと WebUSB 機器を読み取ります。','dev_pick_volume':'ボリュームを選択','dev_usb_scan':'USB をスキャン','dev_no_volume':'ボリューム未選択。','dev_no_usb':'USB 機器がありません。','dev_volume_read':'ボリュームを読み取りました','dev_usb_unsupported':'このブラウザは WebUSB に非対応です。',
 'dev_b64_sub':'テキストとファイルの Base64 変換。','dev_b64_text':'テキスト','dev_b64_file':'ファイル','dev_b64_in':'テキストまたは Base64','dev_b64_out':'結果','dev_encode':'エンコード','dev_decode':'デコード','dev_pick_file':'ファイルを選択','dev_b64_to_file':'ファイルにデコード','dev_b64_fail':'Base64 が無効です。',
 'dev_snip_sub':'実画面キャプチャと範囲指定。','dev_snip_capture':'画面をキャプチャ','dev_snip_full':'全体を保存','dev_snip_crop':'範囲を保存','dev_snip_copy':'範囲をコピー','dev_snip_hint':'キャプチャ後、ドラッグして範囲を選択。','dev_snip_placeholder':'キャプチャなし','dev_snip_unsupported':'画面キャプチャを利用できません。','dev_snip_cancel':'キャプチャをキャンセル','dev_snip_done':'キャプチャ準備完了','dev_snip_no_crop':'先に範囲を選択してください。','dev_copy_unsupported':'画像コピーを利用できません。','dev_copied':'クリップボードにコピーしました',
 'dev_browser_sub':'許可リストのページを開けます。','dev_back':'戻る','dev_go':'開く','dev_external':'外部で開く','dev_blocked':'許可リスト外です。外部ブラウザで開いてください。','dev_frame_note':'空白の場合はサイトが埋め込みを禁止しています。外部で開いてください。',
 'dev_link_files_d':'実ファイルを開きます。','dev_link_removable_d':'USB/CD 読み取りを開きます。','dev_link_base64_d':'Base64 ツールを開きます。','dev_link_snip_d':'実キャプチャを開きます。','dev_link_browser_d':'シミュレート ブラウザを開きます。',
 'dev_c_files':'実ファイル','dev_c_b64':'Base64 ツール','dev_c_web':'シミュレート ブラウザ'},
'ko-KR': {
 'wn_dev_title':'Dev 26320.2410의 새로운 기능','wn_desc_dev':'실제 파일, USB/CD 볼륨, 실제 캡처, Base64 디코딩, 시뮬레이션 브라우저의 일부 웹페이지.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'실제 파일과 외부 볼륨','wn_dev_files_d':'로컬 파일 열기, 드래그 추가, 다른 이름으로 저장; USB/CD 마운트 폴더를 선택해 파일을 읽고 WebUSB 장치도 열거합니다.',
 'wn_dev_tools':'캡처와 Base64','wn_dev_tools_d':'캡처 도구는 브라우저 화면 캡처를 사용하며 영역 선택과 복사를 지원합니다. Base64는 텍스트와 파일을 상호 변환합니다.',
 'wn_dev_web':'시뮬레이션 브라우저','wn_dev_web_d':'Edge 시뮬레이션 브라우저는 허용 목록의 실제 페이지를 엽니다. 차단된 사이트는 외부 열기 링크를 표시합니다.',
 'welcome_body_dev':'설치가 완료되었습니다. Windows Simulator Dev 26320.2410.',
 'app_realfile':'실제 파일','app_removable':'USB / CD 볼륨','app_base64':'Base64 도구','app_realbrowser':'시뮬레이션 브라우저','set_dev2410':'Dev 실제 기능',
 'dev_files_sub':'로컬 파일을 열고 보고 저장합니다.','dev_open_file':'파일 열기','dev_native_open':'시스템 선택기','dev_save_text':'텍스트 저장','dev_drop':'여기에 파일을 놓세요','dev_no_files':'열린 파일이 없습니다.','dev_file_text':'파일 내용','dev_view':'보기','dev_files_added':'파일을 불러왔습니다','dev_saved':'저장했습니다',
 'dev_removable_sub':'USB/CD 폴더와 WebUSB 장치를 읽습니다.','dev_pick_volume':'볼륨 폴더 선택','dev_usb_scan':'USB 스캔','dev_no_volume':'볼륨이 선택되지 않았습니다.','dev_no_usb':'USB 장치가 없습니다.','dev_volume_read':'볼륨 파일을 읽었습니다','dev_usb_unsupported':'이 브라우저는 WebUSB를 지원하지 않습니다.',
 'dev_b64_sub':'텍스트와 파일의 Base64 인코딩/디코딩.','dev_b64_text':'텍스트','dev_b64_file':'파일','dev_b64_in':'텍스트 또는 Base64 입력','dev_b64_out':'결과','dev_encode':'인코딩','dev_decode':'디코딩','dev_pick_file':'파일 선택','dev_b64_to_file':'파일로 디코딩','dev_b64_fail':'Base64가 유효하지 않습니다.',
 'dev_snip_sub':'실제 화면 캡처와 영역 캡처.','dev_snip_capture':'화면 캡처','dev_snip_full':'전체 저장','dev_snip_crop':'영역 저장','dev_snip_copy':'영역 복사','dev_snip_hint':'캡처 후 드래그해 영역을 선택하세요.','dev_snip_placeholder':'캡처 없음','dev_snip_unsupported':'화면 캡처를 사용할 수 없습니다.','dev_snip_cancel':'캡처 취소','dev_snip_done':'캡처 준비 완료','dev_snip_no_crop':'먼저 영역을 선택하세요.','dev_copy_unsupported':'이미지 복사를 사용할 수 없습니다.','dev_copied':'클립보드에 복사했습니다',
 'dev_browser_sub':'허용 목록 페이지를 열 수 있습니다.','dev_back':'뒤로','dev_go':'열기','dev_external':'외부에서 열기','dev_blocked':'허용 목록에 없습니다. 외부 브라우저에서 여세요.','dev_frame_note':'페이지가 비어 있으면 사이트가 삽입을 차단합니다. 외부에서 여세요.',
 'dev_link_files_d':'실제 파일을 엽니다.','dev_link_removable_d':'USB/CD 판독기를 엽니다.','dev_link_base64_d':'Base64 도구를 엽니다.','dev_link_snip_d':'실제 캡처 도구를 엽니다.','dev_link_browser_d':'시뮬레이션 브라우저를 엽니다.',
 'dev_c_files':'실제 파일','dev_c_b64':'Base64 도구','dev_c_web':'시뮬레이션 브라우저'}
}


def apply():
    for code, data in BASE_DATA.items():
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
