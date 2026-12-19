# -*- coding: utf-8 -*-
"""36.0 Build 60a Milestone 2 语言包"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
 'zh-CN': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'36.0 Build 60a Milestone 2 有什么新功能','wn_desc36m2':'截屏工具、画图、桌面自动整理、视频工作台、视频简单剪辑、记事本另存位置与 F11 全屏。',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'截屏与画图','wn36m2_capture_d':'截屏工具可捕获屏幕或生成演示图并保存 PNG；画图支持画笔、橡皮、颜色、粗细和导出。',
  'wn36m2_video':'视频工作台与剪辑','wn36m2_video_d':'上传本地视频，生成缩略图、信息、任务记录；剪辑支持设置起止点并导出 WEBM 片段。',
  'wn36m2_np':'记事本与全屏','wn36m2_np_d':'记事本可另存到本机任意位置并打开本地文本文件；F11 切换全屏。',
  'welcome_body_v36m2':'安装已完成。36.0 Build 60a Milestone 2。',
  'app_sniptool':'截屏工具','app_paint2':'画图','app_deskorganizer':'桌面整理','app_videohub':'视频工作台','app_videocut':'视频剪辑','set_m2tools':'创作工具',
  'v36m2_snip_sub':'捕获屏幕或生成演示截图。','v36m2_capture':'开始截屏','v36m2_demo':'生成演示图','v36m2_save_png':'保存 PNG','v36m2_snip_hint':'截屏后可保存为 PNG。','v36m2_snip_placeholder':'尚无截图','v36m2_snip_unsupported':'当前浏览器不支持屏幕捕获。','v36m2_snip_cancel':'已取消截屏','v36m2_snip_done':'截图已就绪','v36m2_snip_first':'请先截屏','v36m2_snip_demo':'Winexplore 演示截图',
  'v36m2_paint_sub':'画笔、橡皮、颜色与导出。','v36m2_pen':'画笔','v36m2_erase':'橡皮','v36m2_clear':'清空',
  'v36m2_org_sub':'按名称或类型整理桌面图标。','v36m2_by_name':'按名称','v36m2_by_type':'按类型','v36m2_sort':'自动整理','v36m2_reset':'恢复原状','v36m2_org_done':'桌面已整理','v36m2_org_reset':'已恢复原状',
  'v36m2_video_sub':'上传本地视频并生成任务。','v36m2_upload_video':'上传视频','v36m2_tasks':'视频任务','v36m2_make_thumb':'生成缩略图','v36m2_make_info':'读取信息','v36m2_make_notes':'添加记录','v36m2_task_loaded':'视频已载入','v36m2_task_thumb':'已生成缩略图','v36m2_task_info':'视频信息','v36m2_task_notes':'视频备注','v36m2_video_loaded':'视频已载入','v36m2_video_first':'请先上传视频','v36m2_no_tasks':'还没有任务。',
  'v36m2_cut_sub':'设置起止点并导出片段。','v36m2_start':'起点','v36m2_end':'终点','v36m2_preview_clip':'预览片段','v36m2_export_clip':'导出片段','v36m2_cut_unsupported':'当前浏览器不支持本地剪辑。','v36m2_cut_range':'终点必须大于起点。','v36m2_cut_done':'片段已导出','v36m2_cutting':'正在导出…',
  'v36m2_save_as':'另存为本机','v36m2_open_local':'打开本机文件','v36m2_save_as_done':'已另存为本机文件','v36m2_open_local_done':'已打开本地文件','v36m2_saveas_d':'在记事本中显示另存为与打开本机文件按钮。','v36m2_f11':'F11 全屏','v36m2_f11_d':'按 F11 切换全屏。',
  'v36m2_link_snip_d':'打开截屏工具。','v36m2_link_paint_d':'打开画图。','v36m2_link_org_d':'打开桌面整理。','v36m2_link_video_d':'打开视频工作台。','v36m2_link_cut_d':'打开视频剪辑。',
  'v36m2_c_snip':'截屏工具','v36m2_c_paint':'画图','v36m2_c_video':'视频工具'
 },
 'zh-TW': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'36.0 Build 60a Milestone 2 有什麼新功能','wn_desc36m2':'截圖工具、畫圖、桌面自動整理、影片工作台、影片簡單剪輯、記事本另存位置與 F11 全螢幕。',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'截圖與畫圖','wn36m2_capture_d':'截圖工具可擷取螢幕或產生示範圖並儲存 PNG；畫圖支援畫筆、橡皮、顏色、粗細和匯出。',
  'wn36m2_video':'影片工作台與剪輯','wn36m2_video_d':'上傳本機影片，產生縮圖、資訊、任務記錄；剪輯支援設定起止點並匯出 WEBM 片段。',
  'wn36m2_np':'記事本與全螢幕','wn36m2_np_d':'記事本可另存到本機任意位置並開啟本機文字檔；F11 切換全螢幕。',
  'welcome_body_v36m2':'安裝已完成。36.0 Build 60a Milestone 2。',
  'app_sniptool':'截圖工具','app_paint2':'畫圖','app_deskorganizer':'桌面整理','app_videohub':'影片工作台','app_videocut':'影片剪輯','set_m2tools':'創作工具',
  'v36m2_snip_sub':'擷取螢幕或產生示範截圖。','v36m2_capture':'開始截圖','v36m2_demo':'產生示範圖','v36m2_save_png':'儲存 PNG','v36m2_snip_hint':'截圖後可儲存為 PNG。','v36m2_snip_placeholder':'尚無截圖','v36m2_snip_unsupported':'目前瀏覽器不支援螢幕擷取。','v36m2_snip_cancel':'已取消截圖','v36m2_snip_done':'截圖已就緒','v36m2_snip_first':'請先截圖','v36m2_snip_demo':'Winexplore 示範截圖',
  'v36m2_paint_sub':'畫筆、橡皮、顏色與匯出。','v36m2_pen':'畫筆','v36m2_erase':'橡皮','v36m2_clear':'清空',
  'v36m2_org_sub':'按名稱或類型整理桌面圖示。','v36m2_by_name':'按名稱','v36m2_by_type':'按類型','v36m2_sort':'自動整理','v36m2_reset':'恢復原狀','v36m2_org_done':'桌面已整理','v36m2_org_reset':'已恢復原狀',
  'v36m2_video_sub':'上傳本機影片並產生任務。','v36m2_upload_video':'上傳影片','v36m2_tasks':'影片任務','v36m2_make_thumb':'產生縮圖','v36m2_make_info':'讀取資訊','v36m2_make_notes':'新增記錄','v36m2_task_loaded':'影片已載入','v36m2_task_thumb':'已產生縮圖','v36m2_task_info':'影片資訊','v36m2_task_notes':'影片備註','v36m2_video_loaded':'影片已載入','v36m2_video_first':'請先上傳影片','v36m2_no_tasks':'還沒有任務。',
  'v36m2_cut_sub':'設定起止點並匯出片段。','v36m2_start':'起點','v36m2_end':'終點','v36m2_preview_clip':'預覽片段','v36m2_export_clip':'匯出片段','v36m2_cut_unsupported':'目前瀏覽器不支援本機剪輯。','v36m2_cut_range':'終點必須大於起點。','v36m2_cut_done':'片段已匯出','v36m2_cutting':'正在匯出…',
  'v36m2_save_as':'另存為本機','v36m2_open_local':'開啟本機檔案','v36m2_save_as_done':'已另存為本機檔案','v36m2_open_local_done':'已開啟本機檔案','v36m2_saveas_d':'在記事本中顯示另存為與開啟本機檔案按鈕。','v36m2_f11':'F11 全螢幕','v36m2_f11_d':'按 F11 切換全螢幕。',
  'v36m2_link_snip_d':'開啟截圖工具。','v36m2_link_paint_d':'開啟畫圖。','v36m2_link_org_d':'開啟桌面整理。','v36m2_link_video_d':'開啟影片工作台。','v36m2_link_cut_d':'開啟影片剪輯。',
  'v36m2_c_snip':'截圖工具','v36m2_c_paint':'畫圖','v36m2_c_video':'影片工具'
 },
 'en-US': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':"What's new in 36.0 Build 60a Milestone 2",'wn_desc36m2':'Snipping Tool, Paint, desktop auto-organizer, video hub, simple video trim, Notepad Save-As and F11 fullscreen.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'Capture & paint','wn36m2_capture_d':'Snipping Tool captures the screen or generates a demo image and saves PNG; Paint adds brush, eraser, color, size and export.',
  'wn36m2_video':'Video hub & trim','wn36m2_video_d':'Upload local video to generate thumbnails, info and task notes; trim clips with in/out points and export WEBM.',
  'wn36m2_np':'Notepad & fullscreen','wn36m2_np_d':'Notepad can save a copy anywhere on your device and open local text files; F11 toggles fullscreen.',
  'welcome_body_v36m2':'Setup is complete. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'Snipping Tool','app_paint2':'Paint','app_deskorganizer':'Desktop Organizer','app_videohub':'Video Hub','app_videocut':'Video Trim','set_m2tools':'Creative tools',
  'v36m2_snip_sub':'Capture the screen or generate a demo screenshot.','v36m2_capture':'Start capture','v36m2_demo':'Generate demo','v36m2_save_png':'Save PNG','v36m2_snip_hint':'Capture then save as PNG.','v36m2_snip_placeholder':'No capture yet','v36m2_snip_unsupported':'Screen capture is unavailable in this browser.','v36m2_snip_cancel':'Capture cancelled','v36m2_snip_done':'Capture ready','v36m2_snip_first':'Capture first','v36m2_snip_demo':'Winexplore demo capture',
  'v36m2_paint_sub':'Brush, eraser, colors and export.','v36m2_pen':'Pen','v36m2_erase':'Eraser','v36m2_clear':'Clear',
  'v36m2_org_sub':'Organize desktop icons by name or type.','v36m2_by_name':'By name','v36m2_by_type':'By type','v36m2_sort':'Auto organize','v36m2_reset':'Reset','v36m2_org_done':'Desktop organized','v36m2_org_reset':'Restored',
  'v36m2_video_sub':'Upload local video and generate tasks.','v36m2_upload_video':'Upload video','v36m2_tasks':'Video tasks','v36m2_make_thumb':'Make thumbnail','v36m2_make_info':'Read info','v36m2_make_notes':'Add note','v36m2_task_loaded':'Video loaded','v36m2_task_thumb':'Thumbnail generated','v36m2_task_info':'Video info','v36m2_task_notes':'Video note','v36m2_video_loaded':'Video loaded','v36m2_video_first':'Upload a video first','v36m2_no_tasks':'No tasks yet.',
  'v36m2_cut_sub':'Set in/out points and export a clip.','v36m2_start':'Start','v36m2_end':'End','v36m2_preview_clip':'Preview clip','v36m2_export_clip':'Export clip','v36m2_cut_unsupported':'Local trimming is unavailable in this browser.','v36m2_cut_range':'End must be after start.','v36m2_cut_done':'Clip exported','v36m2_cutting':'Exporting…',
  'v36m2_save_as':'Save As','v36m2_open_local':'Open local file','v36m2_save_as_done':'Saved as a local file','v36m2_open_local_done':'Local file opened','v36m2_saveas_d':'Show Save As and Open local file in Notepad.','v36m2_f11':'F11 fullscreen','v36m2_f11_d':'Press F11 to toggle fullscreen.',
  'v36m2_link_snip_d':'Open Snipping Tool.','v36m2_link_paint_d':'Open Paint.','v36m2_link_org_d':'Open Desktop Organizer.','v36m2_link_video_d':'Open Video Hub.','v36m2_link_cut_d':'Open Video Trim.',
  'v36m2_c_snip':'Snipping Tool','v36m2_c_paint':'Paint','v36m2_c_video':'Video tools'
 },
 'ja-JP': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'36.0 Build 60a Milestone 2 の新機能','wn_desc36m2':'スニッピング、ペイント、デスクトップ整理、動画ハブ、動画トリム、メモ帳の別名保存、F11 全画面。',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'キャプチャとペイント','wn36m2_capture_d':'スニッピングは画面またはデモ画像を PNG 保存。ペイントはブラシ、消しゴム、色、サイズ、書き出しに対応。',
  'wn36m2_video':'動画ハブとトリム','wn36m2_video_d':'ローカル動画をアップロードしてサムネイル、情報、タスクを作成。トリムは範囲指定で WEBM を書き出し。',
  'wn36m2_np':'メモ帳と全画面','wn36m2_np_d':'メモ帳は別名保存とローカル文本文件の開啟に対応。F11 で全画面切替。',
  'welcome_body_v36m2':'インストールが完了しました。36.0 Build 60a Milestone 2。',
  'app_sniptool':'スニッピング','app_paint2':'ペイント','app_deskorganizer':'デスクトップ整理','app_videohub':'動画ハブ','app_videocut':'動画トリム','set_m2tools':'クリエイティブ',
  'v36m2_snip_sub':'画面またはデモ画像をキャプチャ。','v36m2_capture':'キャプチャ開始','v36m2_demo':'デモ生成','v36m2_save_png':'PNG 保存','v36m2_snip_hint':'キャプチャ後に PNG 保存できます。','v36m2_snip_placeholder':'キャプチャなし','v36m2_snip_unsupported':'このブラウザでは画面キャプチャを利用できません。','v36m2_snip_cancel':'キャプチャをキャンセル','v36m2_snip_done':'キャプチャ準備完了','v36m2_snip_first':'先にキャプチャしてください','v36m2_snip_demo':'Winexplore デモ',
  'v36m2_paint_sub':'ブラシ、消しゴム、色、書き出し。','v36m2_pen':'ペン','v36m2_erase':'消しゴム','v36m2_clear':'クリア',
  'v36m2_org_sub':'名前または種類でアイコンを整理。','v36m2_by_name':'名前順','v36m2_by_type':'種類順','v36m2_sort':'自動整理','v36m2_reset':'元に戻す','v36m2_org_done':'整理しました','v36m2_org_reset':'元に戻しました',
  'v36m2_video_sub':'ローカル動画をアップロードしてタスク作成。','v36m2_upload_video':'動画をアップロード','v36m2_tasks':'動画タスク','v36m2_make_thumb':'サムネイル作成','v36m2_make_info':'情報は取得','v36m2_make_notes':'メモ追加','v36m2_task_loaded':'動画を読み込みました','v36m2_task_thumb':'サムネイルを作成しました','v36m2_task_info':'動画情報','v36m2_task_notes':'動画メモ','v36m2_video_loaded':'動画を読み込みました','v36m2_video_first':'先に動画をアップロード','v36m2_no_tasks':'タスクはまだありません。',
  'v36m2_cut_sub':'範囲を指定してクリップを書き出し。','v36m2_start':'開始','v36m2_end':'終了','v36m2_preview_clip':'クリップをプレビュー','v36m2_export_clip':'クリップを書き出し','v36m2_cut_unsupported':'このブラウザでは編集を利用できません。','v36m2_cut_range':'終了は開始より後にしてください。','v36m2_cut_done':'クリップを書き出しました','v36m2_cutting':'書き出し中…',
  'v36m2_save_as':'別名保存','v36m2_open_local':'ローカルファイルを開く','v36m2_save_as_done':'ローカルファイルに保存しました','v36m2_open_local_done':'ローカルファイルを開きました','v36m2_saveas_d':'メモ帳に別名保存とファイルを開くを表示。','v36m2_f11':'F11 全画面','v36m2_f11_d':'F11 で全画面を切り替えます。',
  'v36m2_link_snip_d':'スニッピングを開きます。','v36m2_link_paint_d':'ペイントを開きます。','v36m2_link_org_d':'デスクトップ整理を開きます。','v36m2_link_video_d':'動画ハブを開きます。','v36m2_link_cut_d':'動画トリムを開きます。',
  'v36m2_c_snip':'スニッピング','v36m2_c_paint':'ペイント','v36m2_c_video':'動画ツール'
 },
 'ko-KR': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'36.0 Build 60a Milestone 2의 새로운 기능','wn_desc36m2':'캡처, 그리기, 데스크톱 정리, 비디오 허브, 간단한 편집, 메모장 다른 이름으로 저장, F11 전체 화면.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'캡처와 그리기','wn36m2_capture_d':'캡처 도구는 화면 또는 데모 이미지를 PNG로 저장하고, 그리기는 브러시, 지우개, 색상, 크기, 내보내기를 지원합니다.',
  'wn36m2_video':'비디오 허브와 편집','wn36m2_video_d':'로컬 비디오를 업로드해 썸네일, 정보, 작업을 만들고 구간을 지정해 WEBM 클립을 내보냅니다.',
  'wn36m2_np':'메모장과 전체 화면','wn36m2_np_d':'메모장은 다른 이름으로 저장과 로컬 텍스트 파일 열기를 지원합니다. F11로 전체 화면을 전환합니다.',
  'welcome_body_v36m2':'설치가 완료되었습니다. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'캡처 도구','app_paint2':'그리기','app_deskorganizer':'데스크톱 정리','app_videohub':'비디오 허브','app_videocut':'비디오 편집','set_m2tools':'창의 도구',
  'v36m2_snip_sub':'화면 또는 데모 이미지를 캡처합니다.','v36m2_capture':'캡처 시작','v36m2_demo':'데모 생성','v36m2_save_png':'PNG 저장','v36m2_snip_hint':'캡처 후 PNG로 저장할 수 있습니다.','v36m2_snip_placeholder':'캡처 없음','v36m2_snip_unsupported':'이 브라우저에서는 화면 캡처를 사용할 수 없습니다.','v36m2_snip_cancel':'캡처 취소','v36m2_snip_done':'캡처 준비 완료','v36m2_snip_first':'먼저 캡처하세요','v36m2_snip_demo':'Winexplore 데모',
  'v36m2_paint_sub':'브러시, 지우개, 색상, 내보내기.','v36m2_pen':'펜','v36m2_erase':'지우개','v36m2_clear':'지우기',
  'v36m2_org_sub':'이름 또는 종류로 아이콘을 정리합니다.','v36m2_by_name':'이름순','v36m2_by_type':'종류순','v36m2_sort':'자동 정리','v36m2_reset':'원래대로','v36m2_org_done':'데스크톱을 정리했습니다','v36m2_org_reset':'원래대로 돌렸습니다',
  'v36m2_video_sub':'로컬 비디오를 업로드하고 작업을 만듭니다.','v36m2_upload_video':'비디오 업로드','v36m2_tasks':'비디오 작업','v36m2_make_thumb':'썸네일 만들기','v36m2_make_info':'정보 읽기','v36m2_make_notes':'메모 추가','v36m2_task_loaded':'비디오를 불러왔습니다','v36m2_task_thumb':'썸네일을 만들었습니다','v36m2_task_info':'비디오 정보','v36m2_task_notes':'비디오 메모','v36m2_video_loaded':'비디오를 불러왔습니다','v36m2_video_first':'먼저 비디오를 업로드하세요','v36m2_no_tasks':'아직 작업이 없습니다.',
  'v36m2_cut_sub':'시작/종료 지점을 지정하고 클립을 내보냅니다.','v36m2_start':'시작','v36m2_end':'종료','v36m2_preview_clip':'클립 미리보기','v36m2_export_clip':'클립 내보내기','v36m2_cut_unsupported':'이 브라우저에서는 편집을 사용할 수 없습니다.','v36m2_cut_range':'종료는 시작보다 뒤여야 합니다.','v36m2_cut_done':'클립을 내보냈습니다','v36m2_cutting':'내보내는 중…',
  'v36m2_save_as':'다른 이름으로 저장','v36m2_open_local':'로컬 파일 열기','v36m2_save_as_done':'로컬 파일로 저장했습니다','v36m2_open_local_done':'로컬 파일을 열었습니다','v36m2_saveas_d':'메모장에 다른 이름으로 저장과 로컬 파일 열기를 표시합니다.','v36m2_f11':'F11 전체 화면','v36m2_f11_d':'F11로 전체 화면을 전환합니다.',
  'v36m2_link_snip_d':'캡처 도구를 엽니다.','v36m2_link_paint_d':'그리기를 엽니다.','v36m2_link_org_d':'데스크톱 정리를 엽니다.','v36m2_link_video_d':'비디오 허브를 엽니다.','v36m2_link_cut_d':'비디오 편집을 엽니다.',
  'v36m2_c_snip':'캡처 도구','v36m2_c_paint':'그리기','v36m2_c_video':'비디오 도구'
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
