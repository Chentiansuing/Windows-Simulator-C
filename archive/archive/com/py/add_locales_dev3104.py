# -*- coding: utf-8 -*-
"""Dev 3104 Feature Update 二阶段本地化（六种语言）。"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
'fr-FR': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Hub de mise à jour fonctionnelle, état des capacités réelles, infos de déploiement et bascule d’aperçu.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Hub de mise à jour','wn3104_hub_d':'Voir en un lieu l’état des fichiers réels, USB/CD, capture, Base64 et web.',
 'wn3104_rollout':'Déploiement','wn3104_rollout_d':'Affiche le canal Dev, la version complète et un interrupteur d’aperçu.',
 'welcome_body_3104':'Installation terminée. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Hub de mise à jour','set_featurehub':'Mise à jour fonctionnelle',
 'f3104_sub':'Mise à jour 26320.3104 et état des capacités réelles.','f3104_tab_overview':'Aperçu','f3104_tab_features':'Fonctions','f3104_tab_rollout':'Déploiement',
 'f3104_hero_d':'Les capacités réelles entrent dans la phase Feature Update.',
 'f3104_files':'Fichiers réels','f3104_files_d':'Ouvrir, glisser et enregistrer des fichiers.','f3104_removable':'USB / CD','f3104_removable_d':'Volumes montés et appareils WebUSB.',
 'f3104_snip':'Capture réelle','f3104_snip_d':'Capture d’écran, sélection et copie.','f3104_b64':'Base64','f3104_b64_d':'Conversion texte et fichiers.',
 'f3104_web':'Navigateur simulé','f3104_web_d':'Pages autorisées dans un iframe.','f3104_pass':'Livré','f3104_review':'En revue','f3104_open':'Ouvrir',
 'f3104_channel':'Canal','f3104_build':'Build','f3104_status':'État','f3104_rolling':'Déploiement','f3104_preview':'Aperçu des fonctions','f3104_link_d':'Ouvrir le hub.','f3104_c_hub':'Hub de mise à jour'},
'de-DE': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Feature-Update-Hub, Status echter Funktionen, Rollout-Info und Vorschau-Schalter.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Feature-Update-Hub','wn3104_hub_d':'Freigabestatus von echten Dateien, USB/CD, Aufnahme, Base64 und Web an einem Ort.',
 'wn3104_rollout':'Rollout','wn3104_rollout_d':'Zeigt Dev-Kanal, vollständige Build-Version und einen Vorschau-Schalter.',
 'welcome_body_3104':'Installation abgeschlossen. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Feature-Update-Hub','set_featurehub':'Feature-Update',
 'f3104_sub':'Feature-Update 26320.3104 und Status echter Funktionen.','f3104_tab_overview':'Überblick','f3104_tab_features':'Funktionen','f3104_tab_rollout':'Rollout',
 'f3104_hero_d':'Echte Funktionen erreichen die Feature-Update-Phase.',
 'f3104_files':'Echte Dateien','f3104_files_d':'Lokale Dateien öffnen, ziehen und speichern.','f3104_removable':'USB / CD','f3104_removable_d':'Eingehängte Laufwerke und WebUSB.',
 'f3104_snip':'Echte Aufnahme','f3104_snip_d':'Bildschirmaufnahme, Bereich und Kopie.','f3104_b64':'Base64','f3104_b64_d':'Text- und Dateiumwandlung.',
 'f3104_web':'Simulierter Browser','f3104_web_d':'Erlaubte Seiten im iframe.','f3104_pass':'Ausgeliefert','f3104_review':'In Prüfung','f3104_open':'Öffnen',
 'f3104_channel':'Kanal','f3104_build':'Build','f3104_status':'Status','f3104_rolling':'Rollout läuft','f3104_preview':'Funktionsvorschau','f3104_link_d':'Hub öffnen.','f3104_c_hub':'Feature-Update-Hub'},
'es-ES': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Centro de actualización, estado de funciones reales, info de despliegue y interruptor de vista previa.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Centro de actualización','wn3104_hub_d':'Estado de archivos reales, USB/CD, captura, Base64 y web en un lugar.',
 'wn3104_rollout':'Despliegue','wn3104_rollout_d':'Muestra el canal Dev, la versión completa y un interruptor de vista previa.',
 'welcome_body_3104':'Instalación completada. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Centro de actualización','set_featurehub':'Actualización de funciones',
 'f3104_sub':'Actualización 26320.3104 y estado de funciones reales.','f3104_tab_overview':'Resumen','f3104_tab_features':'Funciones','f3104_tab_rollout':'Despliegue',
 'f3104_hero_d':'Las funciones reales entran en la fase Feature Update.',
 'f3104_files':'Archivos reales','f3104_files_d':'Abrir, arrastrar y guardar archivos.','f3104_removable':'USB / CD','f3104_removable_d':'Volúmenes montados y WebUSB.',
 'f3104_snip':'Captura real','f3104_snip_d':'Captura, selección y copia.','f3104_b64':'Base64','f3104_b64_d':'Conversión de texto y archivos.',
 'f3104_web':'Navegador simulado','f3104_web_d':'Páginas permitidas en un iframe.','f3104_pass':'Publicado','f3104_review':'En revisión','f3104_open':'Abrir',
 'f3104_channel':'Canal','f3104_build':'Build','f3104_status':'Estado','f3104_rolling':'Desplegando','f3104_preview':'Vista previa','f3104_link_d':'Abrir el centro.','f3104_c_hub':'Centro de actualización'},
'pt-BR': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Hub de atualização, status dos recursos reais, info de rollout e alternador de prévia.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Hub de atualização','wn3104_hub_d':'Status de arquivos reais, USB/CD, captura, Base64 e web em um só lugar.',
 'wn3104_rollout':'Rollout','wn3104_rollout_d':'Mostra o canal Dev, a versão completa e um alternador de prévia.',
 'welcome_body_3104':'Instalação concluída. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Hub de atualização','set_featurehub':'Atualização de recursos',
 'f3104_sub':'Atualização 26320.3104 e status dos recursos reais.','f3104_tab_overview':'Visão geral','f3104_tab_features':'Recursos','f3104_tab_rollout':'Rollout',
 'f3104_hero_d':'Os recursos reais entram na fase Feature Update.',
 'f3104_files':'Arquivos reais','f3104_files_d':'Abrir, arrastar e salvar arquivos.','f3104_removable':'USB / CD','f3104_removable_d':'Volumes montados e WebUSB.',
 'f3104_snip':'Captura real','f3104_snip_d':'Captura, seleção e cópia.','f3104_b64':'Base64','f3104_b64_d':'Conversão de texto e arquivos.',
 'f3104_web':'Navegador simulado','f3104_web_d':'Páginas permitidas em um iframe.','f3104_pass':'Publicado','f3104_review':'Em revisão','f3104_open':'Abrir',
 'f3104_channel':'Canal','f3104_build':'Build','f3104_status':'Status','f3104_rolling':'Publicando','f3104_preview':'Prévia de recursos','f3104_link_d':'Abrir o hub.','f3104_c_hub':'Hub de atualização'},
'zh-HK': {
 'wn3104_title':'Dev 26320.3104 Feature Update 有咩新功能','wn_desc3104':'功能更新中心、真實能力狀態總覽、推送資訊同預覽開關。','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'功能更新中心','wn3104_hub_d':'集中查看真實檔案、USB/CD、截圖、Base64 同網頁能力的發布狀態。',
 'wn3104_rollout':'推送資訊','wn3104_rollout_d':'展示 Dev 通道、完整版本號同功能預覽開關。',
 'welcome_body_3104':'安裝已完成。Windows Simulator Dev 26320.3104 Feature Update。',
 'app_featurehub':'功能更新中心','set_featurehub':'功能更新',
 'f3104_sub':'Dev 26320.3104 功能更新同真實能力狀態。','f3104_tab_overview':'概覽','f3104_tab_features':'功能','f3104_tab_rollout':'推送',
 'f3104_hero_d':'真實能力進入 Feature Update 階段。',
 'f3104_files':'真實檔案','f3104_files_d':'本機檔案開啟、拖曳同儲存。','f3104_removable':'USB / CD','f3104_removable_d':'掛載卷讀取同 WebUSB 裝置。',
 'f3104_snip':'真實截圖','f3104_snip_d':'螢幕擷取、區域選擇同複製。','f3104_b64':'Base64','f3104_b64_d':'文字同檔案互轉。',
 'f3104_web':'模擬瀏覽器','f3104_web_d':'白名單網頁在 iframe 中開啟。','f3104_pass':'已發布','f3104_review':'複核中','f3104_open':'開啟',
 'f3104_channel':'通道','f3104_build':'組建','f3104_status':'狀態','f3104_rolling':'推送中','f3104_preview':'功能預覽','f3104_link_d':'開啟功能更新中心。','f3104_c_hub':'功能更新中心'},
'en-GB': {
 'wn3104_title':'Dev 26320.3104 Feature Update','wn_desc3104':'Feature Update hub, real-capability status, rollout info and preview toggle.','wn_v3104':'FEATURE UPDATE',
 'wn3104_hub':'Feature Update hub','wn3104_hub_d':'See release status for real files, USB/CD, snipping, Base64 and web capabilities in one place.',
 'wn3104_rollout':'Rollout info','wn3104_rollout_d':'Shows Dev channel, full build version and a feature preview toggle.',
 'welcome_body_3104':'Setup is complete. Windows Simulator Dev 26320.3104 Feature Update.',
 'app_featurehub':'Feature Update Hub','set_featurehub':'Feature Update',
 'f3104_sub':'Dev 26320.3104 feature update and real-capability status.','f3104_tab_overview':'Overview','f3104_tab_features':'Features','f3104_tab_rollout':'Rollout',
 'f3104_hero_d':'Real capabilities enter the Feature Update stage.',
 'f3104_files':'Real files','f3104_files_d':'Open, drag and save local files.','f3104_removable':'USB / CD','f3104_removable_d':'Mounted volumes and WebUSB devices.',
 'f3104_snip':'Real snipping','f3104_snip_d':'Screen capture, region selection and copy.','f3104_b64':'Base64','f3104_b64_d':'Text and file conversion.',
 'f3104_web':'Simulated browser','f3104_web_d':'Allowlisted pages in an iframe.','f3104_pass':'Shipped','f3104_review':'In review','f3104_open':'Open',
 'f3104_channel':'Channel','f3104_build':'Build','f3104_status':'Status','f3104_rolling':'Rolling out','f3104_preview':'Feature preview','f3104_link_d':'Open Feature Update Hub.','f3104_c_hub':'Feature Update Hub'}
}


def apply():
    for code, data in L.items():
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path): continue
        with io.open(path, 'r', encoding='utf-8') as f: cur = json.load(f)
        cur.update(data)
        with io.open(path, 'w', encoding='utf-8') as f: f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))

if __name__ == '__main__': apply()
