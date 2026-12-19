# -*- coding: utf-8 -*-
"""Tester 2102 二阶段本地化（六种语言）。"""
import json, io, os
BASE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','outputs','web','locales')
BASE_DESC={
 'fr-FR':('Gestion de fichiers, lancement paramétré de Debugging API.bat, 15 paramètres de débogage et console d’outils développeur.','Ouvrez des fichiers et dossiers locaux, recherchez, affichez, créez, renommez, supprimez et enregistrez des fichiers.','Debugging API.bat lance les outils développeur avec des paramètres comme changeUI, clickON, newFile, merge, ver, openGithub et base64.','Les paramètres sont journalisés, y compris testbuild, mergeNewestFile et buildmulti.'),
 'de-DE':('Dateiverwaltung, parametrierter Start von Debugging API.bat, 15 Debug-Parameter und Entwicklertools-Konsole.','Lokale Dateien und Ordner öffnen, suchen, anzeigen, erstellen, umbenennen, löschen und speichern.','Debugging API.bat startet Entwicklertools mit Parametern wie changeUI, clickON, newFile, merge, ver, openGithub und base64.','Parameter werden protokolliert, einschließlich testbuild, mergeNewestFile und buildmulti.'),
 'es-ES':('Gestión de archivos, inicio parametrizado de Debugging API.bat, 15 parámetros de depuración y consola de herramientas de desarrollo.','Abre archivos y carpetas locales; busca, ve, crea, renombra, elimina y guarda archivos.','Debugging API.bat inicia herramientas de desarrollo con parámetros como changeUI, clickON, newFile, merge, ver, openGithub y base64.','La ejecución se registra, incluidos testbuild, mergeNewestFile y buildmulti.'),
 'pt-BR':('Gerenciamento de arquivos, inicialização parametrizada do Debugging API.bat, 15 parâmetros de depuração e console de ferramentas de desenvolvedor.','Abra arquivos e pastas locais; pesquise, veja, crie, renomeie, exclua e salve arquivos.','Debugging API.bat inicia ferramentas com parâmetros como changeUI, clickON, newFile, merge, ver, openGithub e base64.','A execução é registrada, incluindo testbuild, mergeNewestFile e buildmulti.'),
 'zh-HK':('檔案管理、Debugging API.bat 參數啟動、15 個除錯參數同開發人員工具主控台。','開啟本機檔案與目錄，搜尋、預覽、新增、重新命名、刪除同儲存檔案。','Debugging API.bat 可帶參數啟動開發人員工具，支援 changeUI、clickON、newFile、merge、ver、openGithub、base64 等參數。','參數執行會寫入除錯記錄，支援 testbuild、mergeNewestFile、buildmulti 等除錯參數。'),
 'en-GB':('File management, Debugging API.bat parameter launch, 15 debug parameters and a developer tools console.','Open local files and folders, search, preview, create, rename, delete and save files.','Debugging API.bat launches developer tools with parameters such as changeUI, clickON, newFile, merge, ver, openGithub and base64.','Parameter execution is logged, including testbuild, mergeNewestFile and buildmulti.')
}
NAMES={
 'fr-FR':('Gestionnaire de fichiers','Outils de débogage','Débogage Tester'),
 'de-DE':('Dateimanager','Debug-Werkzeuge','Tester-Debug'),
 'es-ES':('Administrador de archivos','Herramientas de depuración','Depuración Tester'),
 'pt-BR':('Gerenciador de arquivos','Ferramentas de depuração','Depuração Tester'),
 'zh-HK':('檔案管理','除錯工具','Tester 除錯'),
 'en-GB':('File Manager','Debug Tools','Tester debugging')
}
D={}
for code,(desc,fd,api,console) in BASE_DESC.items():
    appfm,appdbg,setname=NAMES[code]
    D[code]={
      'wn2102_title':'Tester 26310.2102','wn_desc2102':desc,'wn_v2102':'FILE MANAGEMENT & DEBUGGING',
      'wn2102_files':'File management','wn2102_files_d':fd,'wn2102_api':'Debugging API','wn2102_api_d':api,'wn2102_console':'Debug console','wn2102_console_d':console,
      'welcome_body_2102':'Windows Simulator Tester 26310.2102 — setup is complete.',
      'app_filemanager':appfm,'app_debugtools':appdbg,'set_tester2102':setname,
      'fm_sub':'Open, manage and save local files.','fm_open_files':'Open files','fm_open_folder':'Open folder','fm_system_dir':'System folder','fm_new':'New file','fm_search':'Search files','fm_view':'View','fm_rename':'Rename','fm_delete':'Delete','fm_empty':'No files.','fm_content':'File content','fm_save':'Save file','fm_saved':'Saved','fm_file':'File','fm_new_name':'New file name','fm_delete_confirm':'Delete this file?','fm_save_name':'Save file name','fm_link_d':'Open File Manager.',
      'dbg_sub':'Developer tools console launched with parameters.','dbg_run_all':'Run all parameters','dbg_merge_file':'Merge newest file','dbg_port':'Localhost port','dbg_edition':'Edition name','dbg_link_d':'Open Debug Tools.'
    }
def apply():
    for code,data in D.items():
        p=os.path.join(BASE,code+'.json')
        if not os.path.isfile(p): continue
        with io.open(p,'r',encoding='utf-8') as f: cur=json.load(f)
        cur.update(data)
        with io.open(p,'w',encoding='utf-8') as f: f.write(json.dumps(cur,ensure_ascii=False,indent=2))
        print(code,len(cur))
if __name__=='__main__': apply()
