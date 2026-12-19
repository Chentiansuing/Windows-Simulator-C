# -*- coding: utf-8 -*-
"""Tester 2102 语言包（5 语言）"""
import json, io, os
BASE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','outputs','web','locales')
KEYS={
'zh-CN':{
 'wn2102_title':'Tester 26310.2102 有什么新功能','wn_desc2102':'文件管理、Debugging API.bat 参数启动、15 个调试参数与开发人员工具控制台。','wn_v2102':'FILE MANAGEMENT & DEBUGGING',
 'wn2102_files':'文件管理','wn2102_files_d':'打开本机文件与目录，搜索、预览、新建、重命名、删除和保存文件。',
 'wn2102_api':'Debugging API','wn2102_api_d':'Debugging API.bat 可带参数启动开发人员工具，支持 changeUI、clickON、newFile、merge、ver、openGithub、base64 等参数。',
 'wn2102_console':'调试控制台','wn2102_console_d':'参数执行会写入调试日志，支持 testbuild、mergeNewestFile、buildmulti 等调试参数。',
 'welcome_body_2102':'安装已完成。Windows Simulator Tester 26310.2102。',
 'app_filemanager':'文件管理','app_debugtools':'调试工具','set_tester2102':'Tester 调试',
 'fm_sub':'打开、管理并保存本机文件。','fm_open_files':'打开文件','fm_open_folder':'打开目录','fm_system_dir':'系统目录','fm_new':'新建文件','fm_search':'搜索文件','fm_view':'查看','fm_rename':'重命名','fm_delete':'删除','fm_empty':'没有文件。','fm_content':'文件内容','fm_save':'保存文件','fm_saved':'已保存','fm_file':'文件','fm_new_name':'新文件名','fm_delete_confirm':'确定删除此文件吗？','fm_save_name':'保存文件名','fm_link_d':'打开文件管理。',
 'dbg_sub':'带参数启动的开发人员工具控制台。','dbg_run_all':'运行全部参数','dbg_merge_file':'合并最新文件','dbg_port':'本地端口','dbg_edition':'版本名称','dbg_link_d':'打开调试工具。'},
'zh-TW':{
 'wn2102_title':'Tester 26310.2102 有什麼新功能','wn_desc2102':'檔案管理、Debugging API.bat 參數啟動、15 個除錯參數與開發人員工具主控台。','wn_v2102':'FILE MANAGEMENT & DEBUGGING',
 'wn2102_files':'檔案管理','wn2102_files_d':'開啟本機檔案與目錄，搜尋、預覽、新增、重新命名、刪除與儲存檔案。',
 'wn2102_api':'Debugging API','wn2102_api_d':'Debugging API.bat 可帶參數啟動開發人員工具，支援 changeUI、clickON、newFile、merge、ver、openGithub、base64 等參數。',
 'wn2102_console':'除錯主控台','wn2102_console_d':'參數執行會寫入除錯記錄，支援 testbuild、mergeNewestFile、buildmulti 等除錯參數。',
 'welcome_body_2102':'安裝已完成。Windows Simulator Tester 26310.2102。',
 'app_filemanager':'檔案管理','app_debugtools':'除錯工具','set_tester2102':'Tester 除錯',
 'fm_sub':'開啟、管理並儲存本機檔案。','fm_open_files':'開啟檔案','fm_open_folder':'開啟目錄','fm_system_dir':'系統目錄','fm_new':'新增檔案','fm_search':'搜尋檔案','fm_view':'檢視','fm_rename':'重新命名','fm_delete':'刪除','fm_empty':'沒有檔案。','fm_content':'檔案內容','fm_save':'儲存檔案','fm_saved':'已儲存','fm_file':'檔案','fm_new_name':'新檔案名稱','fm_delete_confirm':'確定刪除此檔案嗎？','fm_save_name':'儲存檔案名稱','fm_link_d':'開啟檔案管理。',
 'dbg_sub':'帶參數啟動的開發人員工具主控台。','dbg_run_all':'執行全部參數','dbg_merge_file':'合併最新檔案','dbg_port':'本機連接埠','dbg_edition':'版本名稱','dbg_link_d':'開啟除錯工具。'},
'en-US':{
 'wn2102_title':'Tester 26310.2102','wn_desc2102':'File management, Debugging API.bat parameter launch, 15 debug parameters and a developer tools console.','wn_v2102':'FILE MANAGEMENT & DEBUGGING',
 'wn2102_files':'File management','wn2102_files_d':'Open local files and folders, search, preview, create, rename, delete and save files.',
 'wn2102_api':'Debugging API','wn2102_api_d':'Debugging API.bat launches developer tools with parameters such as changeUI, clickON, newFile, merge, ver, openGithub and base64.',
 'wn2102_console':'Debug console','wn2102_console_d':'Parameter execution is logged, including testbuild, mergeNewestFile and buildmulti.',
 'welcome_body_2102':'Setup is complete. Windows Simulator Tester 26310.2102.',
 'app_filemanager':'File Manager','app_debugtools':'Debug Tools','set_tester2102':'Tester debugging',
 'fm_sub':'Open, manage and save local files.','fm_open_files':'Open files','fm_open_folder':'Open folder','fm_system_dir':'System folder','fm_new':'New file','fm_search':'Search files','fm_view':'View','fm_rename':'Rename','fm_delete':'Delete','fm_empty':'No files.','fm_content':'File content','fm_save':'Save file','fm_saved':'Saved','fm_file':'File','fm_new_name':'New file name','fm_delete_confirm':'Delete this file?','fm_save_name':'Save file name','fm_link_d':'Open File Manager.',
 'dbg_sub':'Developer tools console launched with parameters.','dbg_run_all':'Run all parameters','dbg_merge_file':'Merge newest file','dbg_port':'Localhost port','dbg_edition':'Edition name','dbg_link_d':'Open Debug Tools.'},
'ja-JP':{
 'wn2102_title':'Tester 26310.2102 の新機能','wn_desc2102':'ファイル管理、Debugging API.bat のパラメータ起動、15 個のデバッグ参数、開発者ツール コンソール。','wn_v2102':'FILE MANAGEMENT & DEBUGGING',
 'wn2102_files':'ファイル管理','wn2102_files_d':'ローカルファイルとフォルダを開き、検索、表示、作成、名前変更、削除、保存できます。',
 'wn2102_api':'Debugging API','wn2102_api_d':'Debugging API.bat は changeUI、clickON、newFile、merge、ver、openGithub、base64 などの参数で開発者ツールを起動します。',
 'wn2102_console':'デバッグ コンソール','wn2102_console_d':'参数実行はログに記録されます。testbuild、mergeNewestFile、buildmulti に対応。',
 'welcome_body_2102':'インストールが完了しました。Windows Simulator Tester 26310.2102。',
 'app_filemanager':'ファイル管理','app_debugtools':'デバッグ ツール','set_tester2102':'Tester デバッグ',
 'fm_sub':'ローカルファイルを開き、管理し、保存します。','fm_open_files':'ファイルを開く','fm_open_folder':'フォルダを開く','fm_system_dir':'システム フォルダ','fm_new':'新規ファイル','fm_search':'ファイルを検索','fm_view':'表示','fm_rename':'名前変更','fm_delete':'削除','fm_empty':'ファイルがありません。','fm_content':'ファイル内容','fm_save':'ファイルを保存','fm_saved':'保存しました','fm_file':'ファイル','fm_new_name':'新しいファイル名','fm_delete_confirm':'このファイルを削除しますか？','fm_save_name':'保存ファイル名','fm_link_d':'ファイル管理を開きます。',
 'dbg_sub':'参数で起動する開発者ツール コンソール。','dbg_run_all':'すべて実行','dbg_merge_file':'最新ファイルを統合','dbg_port':'ローカル ポート','dbg_edition':'エディション名','dbg_link_d':'デバッグ ツールを開きます。'},
'ko-KR':{
 'wn2102_title':'Tester 26310.2102의 새로운 기능','wn_desc2102':'파일 관리, Debugging API.bat 매개변수 실행, 15개 디버그 매개변수, 개발자 도구 콘솔.','wn_v2102':'FILE MANAGEMENT & DEBUGGING',
 'wn2102_files':'파일 관리','wn2102_files_d':'로컬 파일과 폴더를 열고 검색, 보기, 만들기, 이름 바꾸기, 삭제, 저장을 지원합니다.',
 'wn2102_api':'Debugging API','wn2102_api_d':'Debugging API.bat는 changeUI, clickON, newFile, merge, ver, openGithub, base64 등의 매개변수로 개발자 도구를 실행합니다.',
 'wn2102_console':'디버그 콘솔','wn2102_console_d':'매개변수 실행이 로그에 기록되며 testbuild, mergeNewestFile, buildmulti를 지원합니다.',
 'welcome_body_2102':'설치가 완료되었습니다. Windows Simulator Tester 26310.2102.',
 'app_filemanager':'파일 관리','app_debugtools':'디버그 도구','set_tester2102':'Tester 디버깅',
 'fm_sub':'로컬 파일을 열고 관리하고 저장합니다.','fm_open_files':'파일 열기','fm_open_folder':'폴더 열기','fm_system_dir':'시스템 폴더','fm_new':'새 파일','fm_search':'파일 검색','fm_view':'보기','fm_rename':'이름 바꾸기','fm_delete':'삭제','fm_empty':'파일이 없습니다.','fm_content':'파일 내용','fm_save':'파일 저장','fm_saved':'저장했습니다','fm_file':'파일','fm_new_name':'새 파일 이름','fm_delete_confirm':'이 파일을 삭제할까요?','fm_save_name':'저장 파일 이름','fm_link_d':'파일 관리를 엽니다.',
 'dbg_sub':'매개변수로 실행하는 개발자 도구 콘솔.','dbg_run_all':'모두 실행','dbg_merge_file':'최신 파일 병합','dbg_port':'로컬 포트','dbg_edition':'에디션 이름','dbg_link_d':'디버그 도구를 엽니다.'}
}
def apply():
    for code,data in KEYS.items():
        p=os.path.join(BASE,code+'.json')
        if not os.path.isfile(p): continue
        with io.open(p,'r',encoding='utf-8') as f: cur=json.load(f)
        cur.update(data)
        with io.open(p,'w',encoding='utf-8') as f: f.write(json.dumps(cur,ensure_ascii=False,indent=2))
        print(code,len(cur))
if __name__=='__main__': apply()
