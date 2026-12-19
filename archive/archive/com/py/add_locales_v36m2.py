# -*- coding: utf-8 -*-
"""36.0 Build 60a Milestone 2 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'Nouveautés de 36.0 Build 60a Milestone 2','wn_desc36m2':'Outil de capture, Paint, organisation du bureau, hub vidéo, trim, enregistrement du Bloc-notes et plein écran F11.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'Capture et dessin','wn36m2_capture_d':'Capture d’écran ou image de démo en PNG ; Paint avec pinceau, gomme, couleurs, taille et export.',
  'wn36m2_video':'Hub vidéo et trim','wn36m2_video_d':'Importez une vidéo locale pour générer miniatures, infos et tâches ; exportez un clip WEBM.',
  'wn36m2_np':'Bloc-notes et plein écran','wn36m2_np_d':'Le Bloc-notes peut enregistrer ailleurs et ouvrir un fichier texte local ; F11 bascule le plein écran.',
  'welcome_body_v36m2':'Installation terminée. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'Outil de capture','app_paint2':'Paint','app_deskorganizer':'Organisation du bureau','app_videohub':'Hub vidéo','app_videocut':'Trim vidéo','set_m2tools':'Outils créatifs',
  'v36m2_snip_sub':'Capturer l’écran ou générer une démo.','v36m2_capture':'Démarrer la capture','v36m2_demo':'Générer une démo','v36m2_save_png':'Enregistrer PNG','v36m2_snip_hint':'Capturez puis enregistrez en PNG.','v36m2_snip_placeholder':'Aucune capture','v36m2_snip_unsupported':'Capture indisponible dans ce navigateur.','v36m2_snip_cancel':'Capture annulée','v36m2_snip_done':'Capture prête','v36m2_snip_first':'Capturez d’abord','v36m2_snip_demo':'Démo Winexplore',
  'v36m2_paint_sub':'Pinceau, gomme, couleurs et export.','v36m2_pen':'Crayon','v36m2_erase':'Gomme','v36m2_clear':'Effacer',
  'v36m2_org_sub':'Organiser les icônes par nom ou type.','v36m2_by_name':'Par nom','v36m2_by_type':'Par type','v36m2_sort':'Organiser','v36m2_reset':'Réinitialiser','v36m2_org_done':'Bureau organisé','v36m2_org_reset':'Restauration effectuée',
  'v36m2_video_sub':'Importer une vidéo et générer des tâches.','v36m2_upload_video':'Importer une vidéo','v36m2_tasks':'Tâches vidéo','v36m2_make_thumb':'Créer une miniature','v36m2_make_info':'Lire les infos','v36m2_make_notes':'Ajouter une note','v36m2_task_loaded':'Vidéo chargée','v36m2_task_thumb':'Miniature créée','v36m2_task_info':'Infos vidéo','v36m2_task_notes':'Note vidéo','v36m2_video_loaded':'Vidéo chargée','v36m2_video_first':'Importez d’abord une vidéo','v36m2_no_tasks':'Aucune tâche.',
  'v36m2_cut_sub':'Définir les points et exporter un clip.','v36m2_start':'Début','v36m2_end':'Fin','v36m2_preview_clip':'Prévisualiser','v36m2_export_clip':'Exporter le clip','v36m2_cut_unsupported':'Trim indisponible dans ce navigateur.','v36m2_cut_range':'La fin doit être après le début.','v36m2_cut_done':'Clip exporté','v36m2_cutting':'Export…',
  'v36m2_save_as':'Enregistrer sous','v36m2_open_local':'Ouvrir un fichier local','v36m2_save_as_done':'Enregistré localement','v36m2_open_local_done':'Fichier local ouvert','v36m2_saveas_d':'Afficher Enregistrer sous et Ouvrir dans le Bloc-notes.','v36m2_f11':'Plein écran F11','v36m2_f11_d':'F11 bascule le plein écran.',
  'v36m2_link_snip_d':'Ouvrir l’outil de capture.','v36m2_link_paint_d':'Ouvrir Paint.','v36m2_link_org_d':'Ouvrir l’organisation du bureau.','v36m2_link_video_d':'Ouvrir le hub vidéo.','v36m2_link_cut_d':'Ouvrir le trim vidéo.',
  'v36m2_c_snip':'Outil de capture','v36m2_c_paint':'Paint','v36m2_c_video':'Outils vidéo'},
 'de-DE': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'Neuigkeiten in 36.0 Build 60a Milestone 2','wn_desc36m2':'Snipping, Paint, Desktop-Organizer, Video-Hub, Trim, Notepad-Speichern unter und F11-Vollbild.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'Aufnehmen und zeichnen','wn36m2_capture_d':'Screen capture oder Demo-Bild als PNG; Paint mit Pinsel, Radierer, Farben, Größe und Export.',
  'wn36m2_video':'Video-Hub und Trim','wn36m2_video_d':'Lokales Video importieren, Thumbnails, Infos und Aufgaben erzeugen; WEBM-Clip exportieren.',
  'wn36m2_np':'Notepad und Vollbild','wn36m2_np_d':'Notepad kann anderswo speichern und lokale Textdateien öffnen; F11 schaltet Vollbild um.',
  'welcome_body_v36m2':'Installation abgeschlossen. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'Snipping Tool','app_paint2':'Paint','app_deskorganizer':'Desktop-Organizer','app_videohub':'Video-Hub','app_videocut':'Video-Trim','set_m2tools':'Kreative Tools',
  'v36m2_snip_sub':'Bildschirm oder Demo aufnehmen.','v36m2_capture':'Aufnahme starten','v36m2_demo':'Demo erzeugen','v36m2_save_png':'PNG speichern','v36m2_snip_hint':'Danach als PNG speichern.','v36m2_snip_placeholder':'Keine Aufnahme','v36m2_snip_unsupported':'Bildschirmaufnahme nicht verfügbar.','v36m2_snip_cancel':'Aufnahme abgebrochen','v36m2_snip_done':'Aufnahme bereit','v36m2_snip_first':'Zuerst aufnehmen','v36m2_snip_demo':'Winexplore-Demo',
  'v36m2_paint_sub':'Pinsel, Radierer, Farben, Export.','v36m2_pen':'Stift','v36m2_erase':'Radierer','v36m2_clear':'Leeren',
  'v36m2_org_sub':'Symbole nach Name oder Typ ordnen.','v36m2_by_name':'Nach Name','v36m2_by_type':'Nach Typ','v36m2_sort':'Automatisch ordnen','v36m2_reset':'Zurücksetzen','v36m2_org_done':'Desktop geordnet','v36m2_org_reset':'Wiederhergestellt',
  'v36m2_video_sub':'Lokales Video importieren und Aufgaben erzeugen.','v36m2_upload_video':'Video importieren','v36m2_tasks':'Videoaufgaben','v36m2_make_thumb':'Thumbnail erstellen','v36m2_make_info':'Infos lesen','v36m2_make_notes':'Notiz hinzufügen','v36m2_task_loaded':'Video geladen','v36m2_task_thumb':'Thumbnail erstellt','v36m2_task_info':'Videoinfos','v36m2_task_notes':'Videonotiz','v36m2_video_loaded':'Video geladen','v36m2_video_first':'Zuerst Video importieren','v36m2_no_tasks':'Noch keine Aufgaben.',
  'v36m2_cut_sub':'Start und Ende setzen, Clip exportieren.','v36m2_start':'Start','v36m2_end':'Ende','v36m2_preview_clip':'Clip ansehen','v36m2_export_clip':'Clip exportieren','v36m2_cut_unsupported':'Trim nicht verfügbar.','v36m2_cut_range':'Ende muss nach Start liegen.','v36m2_cut_done':'Clip exportiert','v36m2_cutting':'Export läuft…',
  'v36m2_save_as':'Speichern unter','v36m2_open_local':'Lokale Datei öffnen','v36m2_save_as_done':'Lokal gespeichert','v36m2_open_local_done':'Lokale Datei geöffnet','v36m2_saveas_d':'Speichern unter und Öffnen in Notepad anzeigen.','v36m2_f11':'F11 Vollbild','v36m2_f11_d':'F11 schaltet Vollbild um.',
  'v36m2_link_snip_d':'Snipping Tool öffnen.','v36m2_link_paint_d':'Paint öffnen.','v36m2_link_org_d':'Desktop-Organizer öffnen.','v36m2_link_video_d':'Video-Hub öffnen.','v36m2_link_cut_d':'Video-Trim öffnen.',
  'v36m2_c_snip':'Snipping Tool','v36m2_c_paint':'Paint','v36m2_c_video':'Videotools'},
 'es-ES': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'Novedades de 36.0 Build 60a Milestone 2','wn_desc36m2':'Capturas, Paint, organización del escritorio, hub de vídeo, recorte, guardarNotepad y pantalla completa F11.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'Captura y dibujo','wn36m2_capture_d':'Captura de pantalla o demo en PNG; Paint con pincel, borrador, colores, tamaño y exportación.',
  'wn36m2_video':'Hub de vídeo y recorte','wn36m2_video_d':'Sube un vídeo local para generar miniaturas, info y tareas; exporta clips WEBM.',
  'wn36m2_np':'Notepad y pantalla completa','wn36m2_np_d':'Notepad puede guardar en otra ubicación y abrir archivos locales; F11 alterna pantalla completa.',
  'welcome_body_v36m2':'Instalación completada. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'Herramienta de captura','app_paint2':'Paint','app_deskorganizer':'Organizar escritorio','app_videohub':'Hub de vídeo','app_videocut':'Recorte de vídeo','set_m2tools':'Herramientas creativas',
  'v36m2_snip_sub':'Capturar pantalla o generar demo.','v36m2_capture':'Iniciar captura','v36m2_demo':'Generar demo','v36m2_save_png':'Guardar PNG','v36m2_snip_hint':'Captura y guarda en PNG.','v36m2_snip_placeholder':'Sin captura','v36m2_snip_unsupported':'Captura no disponible.','v36m2_snip_cancel':'Captura cancelada','v36m2_snip_done':'Captura lista','v36m2_snip_first':'Captura primero','v36m2_snip_demo':'Demo de Winexplore',
  'v36m2_paint_sub':'Pincel, borrador, colores y exportación.','v36m2_pen':'Lápiz','v36m2_erase':'Borrador','v36m2_clear':'Limpiar',
  'v36m2_org_sub':'Organizar iconos por nombre o tipo.','v36m2_by_name':'Por nombre','v36m2_by_type':'Por tipo','v36m2_sort':'Organizar','v36m2_reset':'Restablecer','v36m2_org_done':'Escritorio organizado','v36m2_org_reset':'Restablecido',
  'v36m2_video_sub':'Sube un vídeo y genera tareas.','v36m2_upload_video':'Subir vídeo','v36m2_tasks':'Tareas de vídeo','v36m2_make_thumb':'Crear miniatura','v36m2_make_info':'Leer info','v36m2_make_notes':'Añadir nota','v36m2_task_loaded':'Vídeo cargado','v36m2_task_thumb':'Miniatura creada','v36m2_task_info':'Info del vídeo','v36m2_task_notes':'Nota de vídeo','v36m2_video_loaded':'Vídeo cargado','v36m2_video_first':'Sube un vídeo primero','v36m2_no_tasks':'Sin tareas.',
  'v36m2_cut_sub':'Ajusta inicio y fin y exporta.','v36m2_start':'Inicio','v36m2_end':'Fin','v36m2_preview_clip':'Ver clip','v36m2_export_clip':'Exportar clip','v36m2_cut_unsupported':'Recorte no disponible.','v36m2_cut_range':'El fin debe ser posterior al inicio.','v36m2_cut_done':'Clip exportado','v36m2_cutting':'Exportando…',
  'v36m2_save_as':'Guardar como','v36m2_open_local':'Abrir archivo local','v36m2_save_as_done':'Guardado localmente','v36m2_open_local_done':'Archivo local abierto','v36m2_saveas_d':'Mostrar Guardar como y Abrir en Notepad.','v36m2_f11':'Pantalla completa F11','v36m2_f11_d':'F11 alterna pantalla completa.',
  'v36m2_link_snip_d':'Abrir herramienta de captura.','v36m2_link_paint_d':'Abrir Paint.','v36m2_link_org_d':'Abrir organizador.','v36m2_link_video_d':'Abrir hub de vídeo.','v36m2_link_cut_d':'Abrir recorte de vídeo.',
  'v36m2_c_snip':'Captura','v36m2_c_paint':'Paint','v36m2_c_video':'Herramientas de vídeo'},
 'pt-BR': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'Novidades do 36.0 Build 60a Milestone 2','wn_desc36m2':'Captura, Paint, organização da área de trabalho, hub de vídeo, corte, Salvar Como no Bloco de Notas e tela cheia F11.',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'Captura e desenho','wn36m2_capture_d':'Capture a tela ou gere demo em PNG; Paint com pincel, borracha, cores, tamanho e exportação.',
  'wn36m2_video':'Hub de vídeo e corte','wn36m2_video_d':'Envie um vídeo local para gerar miniaturas, info e tarefas; exporte clipes WEBM.',
  'wn36m2_np':'Bloco de Notas e tela cheia','wn36m2_np_d':'O Bloco de Notas pode salvar em outro local e abrir arquivos locais; F11 alterna tela cheia.',
  'welcome_body_v36m2':'Instalação concluída. 36.0 Build 60a Milestone 2.',
  'app_sniptool':'Ferramenta de captura','app_paint2':'Paint','app_deskorganizer':'Organizar área de trabalho','app_videohub':'Hub de vídeo','app_videocut':'Corte de vídeo','set_m2tools':'Ferramentas criativas',
  'v36m2_snip_sub':'Capturar tela ou gerar demo.','v36m2_capture':'Iniciar captura','v36m2_demo':'Gerar demo','v36m2_save_png':'Salvar PNG','v36m2_snip_hint':'Capture e salve em PNG.','v36m2_snip_placeholder':'Sem captura','v36m2_snip_unsupported':'Captura indisponível.','v36m2_snip_cancel':'Captura cancelada','v36m2_snip_done':'Captura pronta','v36m2_snip_first':'Capture primeiro','v36m2_snip_demo':'Demo Winexplore',
  'v36m2_paint_sub':'Pincel, borracha, cores e exportação.','v36m2_pen':'Caneta','v36m2_erase':'Borracha','v36m2_clear':'Limpar',
  'v36m2_org_sub':'Organizar ícones por nome ou tipo.','v36m2_by_name':'Por nome','v36m2_by_type':'Por tipo','v36m2_sort':'Organizar','v36m2_reset':'Redefinir','v36m2_org_done':'Área organizada','v36m2_org_reset':'Restaurado',
  'v36m2_video_sub':'Envie um vídeo e gere tarefas.','v36m2_upload_video':'Enviar vídeo','v36m2_tasks':'Tarefas de vídeo','v36m2_make_thumb':'Criar miniatura','v36m2_make_info':'Ler info','v36m2_make_notes':'Adicionar nota','v36m2_task_loaded':'Vídeo carregado','v36m2_task_thumb':'Miniatura criada','v36m2_task_info':'Info do vídeo','v36m2_task_notes':'Nota do vídeo','v36m2_video_loaded':'Vídeo carregado','v36m2_video_first':'Envie um vídeo primeiro','v36m2_no_tasks':'Sem tarefas.',
  'v36m2_cut_sub':'Defina início e fim e exporte.','v36m2_start':'Início','v36m2_end':'Fim','v36m2_preview_clip':'Ver clipe','v36m2_export_clip':'Exportar clipe','v36m2_cut_unsupported':'Corte indisponível.','v36m2_cut_range':'O fim deve ser depois do início.','v36m2_cut_done':'Clipe exportado','v36m2_cutting':'Exportando…',
  'v36m2_save_as':'Salvar como','v36m2_open_local':'Abrir arquivo local','v36m2_save_as_done':'Salvo localmente','v36m2_open_local_done':'Arquivo local aberto','v36m2_saveas_d':'Mostrar Salvar como e Abrir no Bloco de Notas.','v36m2_f11':'Tela cheia F11','v36m2_f11_d':'F11 alterna tela cheia.',
  'v36m2_link_snip_d':'Abrir ferramenta de captura.','v36m2_link_paint_d':'Abrir Paint.','v36m2_link_org_d':'Abrir organizador.','v36m2_link_video_d':'Abrir hub de vídeo.','v36m2_link_cut_d':'Abrir corte de vídeo.',
  'v36m2_c_snip':'Captura','v36m2_c_paint':'Paint','v36m2_c_video':'Ferramentas de vídeo'},
 'zh-HK': {
  'version_v36m2':'36.0 60a·M2','wn36m2_title':'36.0 Build 60a Milestone 2 有咩新功能','wn_desc36m2':'截圖工具、畫圖、桌面自動整理、影片工作台、影片簡單剪輯、記事本另存位置同 F11 全螢幕。',
  'wn_v36m2':'CREATIVE & PRODUCTIVITY','wn36m2_capture':'截圖與畫圖','wn36m2_capture_d':'截圖工具可擷取螢幕或產生示範圖並儲存 PNG；畫圖支援畫筆、橡皮、顏色、粗細同匯出。',
  'wn36m2_video':'影片工作台與剪輯','wn36m2_video_d':'上傳本機影片，產生縮圖、資訊、任務記錄；剪輯支援設定起止點並匯出 WEBM 片段。',
  'wn36m2_np':'記事本與全螢幕','wn36m2_np_d':'記事本可另存到本機任意位置並開啟本機文字檔；F11 切換全螢幕。',
  'welcome_body_v36m2':'安裝已完成。36.0 Build 60a Milestone 2。',
  'app_sniptool':'截圖工具','app_paint2':'畫圖','app_deskorganizer':'桌面整理','app_videohub':'影片工作台','app_videocut':'影片剪輯','set_m2tools':'創作工具',
  'v36m2_snip_sub':'擷取螢幕或產生示範截圖。','v36m2_capture':'開始截圖','v36m2_demo':'產生示範圖','v36m2_save_png':'儲存 PNG','v36m2_snip_hint':'截圖後可儲存為 PNG。','v36m2_snip_placeholder':'尚無截圖','v36m2_snip_unsupported':'目前瀏覽器不支援螢幕擷取。','v36m2_snip_cancel':'已取消截圖','v36m2_snip_done':'截圖已就緒','v36m2_snip_first':'請先截圖','v36m2_snip_demo':'Winexplore 示範截圖',
  'v36m2_paint_sub':'畫筆、橡皮、顏色同匯出。','v36m2_pen':'畫筆','v36m2_erase':'橡皮','v36m2_clear':'清空',
  'v36m2_org_sub':'按名稱或類型整理桌面圖示。','v36m2_by_name':'按名稱','v36m2_by_type':'按類型','v36m2_sort':'自動整理','v36m2_reset':'恢復原狀','v36m2_org_done':'桌面已整理','v36m2_org_reset':'已恢復原狀',
  'v36m2_video_sub':'上傳本機影片並產生任務。','v36m2_upload_video':'上傳影片','v36m2_tasks':'影片任務','v36m2_make_thumb':'產生縮圖','v36m2_make_info':'讀取資訊','v36m2_make_notes':'新增記錄','v36m2_task_loaded':'影片已載入','v36m2_task_thumb':'已產生縮圖','v36m2_task_info':'影片資訊','v36m2_task_notes':'影片備註','v36m2_video_loaded':'影片已載入','v36m2_video_first':'請先上傳影片','v36m2_no_tasks':'還沒有任務。',
  'v36m2_cut_sub':'設定起止點並匯出片段。','v36m2_start':'起點','v36m2_end':'終點','v36m2_preview_clip':'預覽片段','v36m2_export_clip':'匯出片段','v36m2_cut_unsupported':'目前瀏覽器不支援本機剪輯。','v36m2_cut_range':'終點必須大於起點。','v36m2_cut_done':'片段已匯出','v36m2_cutting':'正在匯出…',
  'v36m2_save_as':'另存為本機','v36m2_open_local':'開啟本機檔案','v36m2_save_as_done':'已另存為本機檔案','v36m2_open_local_done':'已開啟本機檔案','v36m2_saveas_d':'在記事本中顯示另存為同開啟本機檔案按鈕。','v36m2_f11':'F11 全螢幕','v36m2_f11_d':'按 F11 切換全螢幕。',
  'v36m2_link_snip_d':'開啟截圖工具。','v36m2_link_paint_d':'開啟畫圖。','v36m2_link_org_d':'開啟桌面整理。','v36m2_link_video_d':'開啟影片工作台。','v36m2_link_cut_d':'開啟影片剪輯。',
  'v36m2_c_snip':'截圖工具','v36m2_c_paint':'畫圖','v36m2_c_video':'影片工具'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36m2_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
