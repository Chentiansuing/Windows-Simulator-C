# -*- coding: utf-8 -*-
"""Dev 26320.2410 二阶段本地化（六种语言）。"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
'fr-FR': {
 'wn_dev_title':'Dev 26320.2410','wn_desc_dev':'Fichiers réels, lecture de volumes USB/CD, capture réelle, décodage Base64 et pages sélectionnées dans le navigateur simulé.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'Fichiers et volumes réels','wn_dev_files_d':'Ouvrez des fichiers locaux, glissez-déposez, enregistrez une copie ; sélectionnez un dossier monté USB/CD pour lire ses fichiers, avec énumération WebUSB.',
 'wn_dev_tools':'Capture et Base64','wn_dev_tools_d':'L’outil de capture utilise la vraie capture d’écran du navigateur avec sélection de zone et copie ; Base64 convertit texte et fichiers.',
 'wn_dev_web':'Navigateur simulé','wn_dev_web_d':'Le navigateur Edge simulé ouvre certaines pages réelles d’une liste blanche ; les sites bloqués proposent un lien externe.',
 'welcome_body_dev':'Installation terminée. Windows Simulator Dev 26320.2410.',
 'app_realfile':'Fichiers réels','app_removable':'Volumes USB / CD','app_base64':'Outils Base64','app_realbrowser':'Navigateur simulé','set_dev2410':'Capacités réelles Dev',
 'dev_files_sub':'Ouvrir, afficher et enregistrer des fichiers locaux.','dev_open_file':'Ouvrir un fichier','dev_native_open':'Sélecteur système','dev_save_text':'Enregistrer le texte','dev_drop':'Déposez les fichiers ici','dev_no_files':'Aucun fichier ouvert.','dev_file_text':'Contenu du fichier','dev_view':'Voir','dev_files_added':'Fichiers chargés','dev_saved':'Enregistré',
 'dev_removable_sub':'Lire les dossiers USB/CD et les appareils WebUSB.','dev_pick_volume':'Choisir un volume','dev_usb_scan':'Scanner USB','dev_no_volume':'Aucun volume sélectionné.','dev_no_usb':'Aucun appareil USB.','dev_volume_read':'Fichiers du volume lus','dev_usb_unsupported':'WebUSB indisponible dans ce navigateur.',
 'dev_b64_sub':'Encodage/décodage Base64 pour texte et fichiers.','dev_b64_text':'Texte','dev_b64_file':'Fichier','dev_b64_in':'Texte ou Base64','dev_b64_out':'Résultat','dev_encode':'Encoder','dev_decode':'Décoder','dev_pick_file':'Choisir un fichier','dev_b64_to_file':'Décoder en fichier','dev_b64_fail':'Base64 invalide.',
 'dev_snip_sub':'Capture réelle et sélection de zone.','dev_snip_capture':'Capturer l’écran','dev_snip_full':'Enregistrer tout','dev_snip_crop':'Enregistrer la zone','dev_snip_copy':'Copier la zone','dev_snip_hint':'Capturez puis glissez pour sélectionner une zone.','dev_snip_placeholder':'Aucune capture','dev_snip_unsupported':'Capture indisponible.','dev_snip_cancel':'Capture annulée','dev_snip_done':'Capture prête','dev_snip_no_crop':'Sélectionnez d’abord une zone.','dev_copy_unsupported':'Copie d’image indisponible.','dev_copied':'Copié dans le presse-papiers',
 'dev_browser_sub':'Les pages autorisées s’ouvrent dans le navigateur simulé.','dev_back':'Retour','dev_go':'Ouvrir','dev_external':'Ouvrir à l’extérieur','dev_blocked':'Site non autorisé. Ouvrez-le dans un navigateur externe.','dev_frame_note':'Page vide : le site bloque l’intégration. Utilisez Ouvrir à l’extérieur.',
 'dev_link_files_d':'Ouvrir les fichiers réels.','dev_link_removable_d':'Ouvrir la lecture USB/CD.','dev_link_base64_d':'Ouvrir les outils Base64.','dev_link_snip_d':'Ouvrir la capture réelle.','dev_link_browser_d':'Ouvrir le navigateur simulé.',
 'dev_c_files':'Fichiers réels','dev_c_b64':'Outils Base64','dev_c_web':'Navigateur simulé'},
'de-DE': {
 'wn_dev_title':'Dev 26320.2410','wn_desc_dev':'Echte Dateien, USB/CD-Laufwerke, echte Bildschirmaufnahme, Base64-Dekodierung und ausgewählte Seiten im simulierten Browser.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'Echte Dateien und Laufwerke','wn_dev_files_d':'Lokale Dateien öffnen, per Drag & Drop hinzufügen, Kopie speichern; USB/CD-Einhängepfad auswählen und WebUSB-Geräte auflisten.',
 'wn_dev_tools':'Aufnahme und Base64','wn_dev_tools_d':'Snipping nutzt echte Browser-Bildschirmaufnahme mit Bereichsauswahl und Kopie; Base64 wandelt Text und Dateien um.',
 'wn_dev_web':'Simulierter Browser','wn_dev_web_d':'Der simulierte Edge öffnet ausgewählte echte Seiten aus einer Positivliste; blockierte Sites bieten einen externen Link.',
 'welcome_body_dev':'Installation abgeschlossen. Windows Simulator Dev 26320.2410.',
 'app_realfile':'Echte Dateien','app_removable':'USB / CD-Laufwerke','app_base64':'Base64-Werkzeuge','app_realbrowser':'Simulierter Browser','set_dev2410':'Dev-Echtfunktionen',
 'dev_files_sub':'Lokale Dateien öffnen, anzeigen und speichern.','dev_open_file':'Datei öffnen','dev_native_open':'Systemauswahl','dev_save_text':'Text speichern','dev_drop':'Dateien hier ablegen','dev_no_files':'Keine Dateien geöffnet.','dev_file_text':'Dateiinhalt','dev_view':'Ansehen','dev_files_added':'Dateien geladen','dev_saved':'Gespeichert',
 'dev_removable_sub':'USB/CD-Ordner und WebUSB-Geräte lesen.','dev_pick_volume':'Laufwerk wählen','dev_usb_scan':'USB scannen','dev_no_volume':'Kein Laufwerk gewählt.','dev_no_usb':'Keine USB-Geräte.','dev_volume_read':'Laufwerksdateien gelesen','dev_usb_unsupported':'WebUSB nicht verfügbar.',
 'dev_b64_sub':'Base64 für Text und Dateien.','dev_b64_text':'Text','dev_b64_file':'Datei','dev_b64_in':'Text oder Base64','dev_b64_out':'Ergebnis','dev_encode':'Kodieren','dev_decode':'Dekodieren','dev_pick_file':'Datei wählen','dev_b64_to_file':'In Datei dekodieren','dev_b64_fail':'Ungültiges Base64.',
 'dev_snip_sub':'Echte Aufnahme und Bereichsauswahl.','dev_snip_capture':'Bildschirm aufnehmen','dev_snip_full':'Ganzes speichern','dev_snip_crop':'Bereich speichern','dev_snip_copy':'Bereich kopieren','dev_snip_hint':'Aufnehmen, dann Bereich ziehen.','dev_snip_placeholder':'Keine Aufnahme','dev_snip_unsupported':'Aufnahme nicht verfügbar.','dev_snip_cancel':'Aufnahme abgebrochen','dev_snip_done':'Aufnahme bereit','dev_snip_no_crop':'Zuerst Bereich auswählen.','dev_copy_unsupported':'Bildkopie nicht verfügbar.','dev_copied':'In Zwischenablage kopiert',
 'dev_browser_sub':'Erlaubte Seiten im simulierten Browser öffnen.','dev_back':'Zurück','dev_go':'Öffnen','dev_external':'Extern öffnen','dev_blocked':'Site nicht erlaubt. Extern öffnen.','dev_frame_note':'Leere Seite: Site blockiert Einbettung. Extern öffnen.',
 'dev_link_files_d':'Echte Dateien öffnen.','dev_link_removable_d':'USB/CD-Lesen öffnen.','dev_link_base64_d':'Base64-Werkzeuge öffnen.','dev_link_snip_d':'Echte Aufnahme öffnen.','dev_link_browser_d':'Simulierten Browser öffnen.',
 'dev_c_files':'Echte Dateien','dev_c_b64':'Base64-Werkzeuge','dev_c_web':'Simulierter Browser'},
'es-ES': {
 'wn_dev_title':'Dev 26320.2410','wn_desc_dev':'Archivos reales, lectura de volúmenes USB/CD, captura real, decodificación Base64 y páginas seleccionadas en el navegador simulado.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'Archivos y volúmenes reales','wn_dev_files_d':'Abre archivos locales, arrastra y suelta, guarda copias; selecciona una carpeta montada de USB/CD y enumera dispositivos WebUSB.',
 'wn_dev_tools':'Captura y Base64','wn_dev_tools_d':'Capturas usa la captura de pantalla real del navegador con selección y copia; Base64 convierte texto y archivos.',
 'wn_dev_web':'Navegador simulado','wn_dev_web_d':'El Edge simulado abre páginas reales de una lista permitida; los sitios bloqueados ofrecen enlace externo.',
 'welcome_body_dev':'Instalación completada. Windows Simulator Dev 26320.2410.',
 'app_realfile':'Archivos reales','app_removable':'Volúmenes USB / CD','app_base64':'Herramientas Base64','app_realbrowser':'Navegador simulado','set_dev2410':'Capacidades reales Dev',
 'dev_files_sub':'Abrir, ver y guardar archivos locales.','dev_open_file':'Abrir archivo','dev_native_open':'Selector del sistema','dev_save_text':'Guardar texto','dev_drop':'Suelta archivos aquí','dev_no_files':'No hay archivos abiertos.','dev_file_text':'Contenido del archivo','dev_view':'Ver','dev_files_added':'Archivos cargados','dev_saved':'Guardado',
 'dev_removable_sub':'Leer carpetas USB/CD y dispositivos WebUSB.','dev_pick_volume':'Elegir volumen','dev_usb_scan':'Escanear USB','dev_no_volume':'Sin volumen seleccionado.','dev_no_usb':'Sin dispositivos USB.','dev_volume_read':'Archivos del volumen leídos','dev_usb_unsupported':'WebUSB no disponible.',
 'dev_b64_sub':'Codificación/decodificación Base64 de texto y archivos.','dev_b64_text':'Texto','dev_b64_file':'Archivo','dev_b64_in':'Texto o Base64','dev_b64_out':'Resultado','dev_encode':'Codificar','dev_decode':'Decodificar','dev_pick_file':'Elegir archivo','dev_b64_to_file':'Decodificar a archivo','dev_b64_fail':'Base64 no válido.',
 'dev_snip_sub':'Captura real y selección de área.','dev_snip_capture':'Capturar pantalla','dev_snip_full':'Guardar completa','dev_snip_crop':'Guardar área','dev_snip_copy':'Copiar área','dev_snip_hint':'Captura y arrastra para seleccionar un área.','dev_snip_placeholder':'Sin captura','dev_snip_unsupported':'Captura no disponible.','dev_snip_cancel':'Captura cancelada','dev_snip_done':'Captura lista','dev_snip_no_crop':'Selecciona un área primero.','dev_copy_unsupported':'Copia de imagen no disponible.','dev_copied':'Copiado al portapapeles',
 'dev_browser_sub':'Las páginas permitidas se abren en el navegador simulado.','dev_back':'Atrás','dev_go':'Abrir','dev_external':'Abrir fuera','dev_blocked':'Sitio no permitido. Ábrelo en un navegador externo.','dev_frame_note':'Página en blanco: el sitio bloquea la inserción. Usa Abrir fuera.',
 'dev_link_files_d':'Abrir archivos reales.','dev_link_removable_d':'Abrir lectura USB/CD.','dev_link_base64_d':'Abrir herramientas Base64.','dev_link_snip_d':'Abrir captura real.','dev_link_browser_d':'Abrir navegador simulado.',
 'dev_c_files':'Archivos reales','dev_c_b64':'Herramientas Base64','dev_c_web':'Navegador simulado'},
'pt-BR': {
 'wn_dev_title':'Dev 26320.2410','wn_desc_dev':'Arquivos reais, leitura de volumes USB/CD, captura real, decodificação Base64 e páginas selecionadas no navegador simulado.','wn_v_dev':'REAL CAPABILITIES',
 'wn_dev_files':'Arquivos e volumes reais','wn_dev_files_d':'Abra arquivos locais, arraste e solte, salve cópias; selecione uma pasta montada de USB/CD e enumere dispositivos WebUSB.',
 'wn_dev_tools':'Captura e Base64','wn_dev_tools_d':'A captura usa a captura de tela real do navegador com seleção e cópia; Base64 converte texto e arquivos.',
 'wn_dev_web':'Navegador simulado','wn_dev_web_d':'O Edge simulado abre páginas reais de uma lista permitida; sites bloqueados oferecem link externo.',
 'welcome_body_dev':'Instalação concluída. Windows Simulator Dev 26320.2410.',
 'app_realfile':'Arquivos reais','app_removable':'Volumes USB / CD','app_base64':'Ferramentas Base64','app_realbrowser':'Navegador simulado','set_dev2410':'Recursos reais Dev',
 'dev_files_sub':'Abrir, ver e salvar arquivos locais.','dev_open_file':'Abrir arquivo','dev_native_open':'Seletor do sistema','dev_save_text':'Salvar texto','dev_drop':'Solte arquivos aqui','dev_no_files':'Nenhum arquivo aberto.','dev_file_text':'Conteúdo do arquivo','dev_view':'Ver','dev_files_added':'Arquivos carregados','dev_saved':'Salvo',
 'dev_removable_sub':'Ler pastas USB/CD e dispositivos WebUSB.','dev_pick_volume':'Escolher volume','dev_usb_scan':'Escanear USB','dev_no_volume':'Nenhum volume selecionado.','dev_no_usb':'Nenhum dispositivo USB.','dev_volume_read':'Arquivos do volume lidos','dev_usb_unsupported':'WebUSB indisponível.',
 'dev_b64_sub':'Codificação/decodificação Base64 para texto e arquivos.','dev_b64_text':'Texto','dev_b64_file':'Arquivo','dev_b64_in':'Texto ou Base64','dev_b64_out':'Resultado','dev_encode':'Codificar','dev_decode':'Decodificar','dev_pick_file':'Escolher arquivo','dev_b64_to_file':'Decodificar para arquivo','dev_b64_fail':'Base64 inválido.',
 'dev_snip_sub':'Captura real e seleção de área.','dev_snip_capture':'Capturar tela','dev_snip_full':'Salvar completa','dev_snip_crop':'Salvar área','dev_snip_copy':'Copiar área','dev_snip_hint':'Capture e arraste para selecionar uma área.','dev_snip_placeholder':'Sem captura','dev_snip_unsupported':'Captura indisponível.','dev_snip_cancel':'Captura cancelada','dev_snip_done':'Captura pronta','dev_snip_no_crop':'Selecione uma área primeiro.','dev_copy_unsupported':'Cópia de imagem indisponível.','dev_copied':'Copiado para a área de transferência',
 'dev_browser_sub':'Páginas permitidas abrem no navegador simulado.','dev_back':'Voltar','dev_go':'Abrir','dev_external':'Abrir fora','dev_blocked':'Site não permitido. Abra em um navegador externo.','dev_frame_note':'Página em branco: o site bloqueia incorporação. Use Abrir fora.',
 'dev_link_files_d':'Abrir arquivos reais.','dev_link_removable_d':'Abrir leitura USB/CD.','dev_link_base64_d':'Abrir ferramentas Base64.','dev_link_snip_d':'Abrir captura real.','dev_link_browser_d':'Abrir navegador simulado.',
 'dev_c_files':'Arquivos reais','dev_c_b64':'Ferramentas Base64','dev_c_web':'Navegador simulado'},
'zh-HK': {
 'wn_dev_title':'Dev 26320.2410 有咩新功能','wn_desc_dev':'真實檔案、USB/CD 卷讀取、真實截圖、Base64 解碼，以及模擬瀏覽器中開啟部分網頁。','wn_v_dev':'REAL CAPABILITIES',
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
'en-GB': {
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
 'dev_c_files':'Real Files','dev_c_b64':'Base64 Tools','dev_c_web':'Simulated Browser'}
}


def apply():
    for code, data in L.items():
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
