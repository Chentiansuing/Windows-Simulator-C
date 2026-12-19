# -*- coding: utf-8 -*-
"""Merged Tester 二阶段本地化（六种语言）。"""
import json, io, os
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')
L = {
'fr-FR': {
 'wn_merge_title':'Tester fusionné','wn_desc_merge':'Beta Stable, Dev Feature Update et Tester fusionnés dans un Windows Simulator Tester public.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Trois canaux fusionnés','wn_merge_channels_d':'Conserve les versions Beta 26300.1234, Dev 26320.3104 et Tester 26310.1203.',
 'wn_merge_features':'Toutes les capacités héritées','wn_merge_features_d':'Fichiers réels, USB/CD, capture, Base64, navigateur simulé et hub de mise à jour sont dans Tester.',
 'wn_merge_public':'Dépôt public','wn_merge_public_d':'Windows-Simulator-Tester est public.',
 'welcome_body_merge':'Installation terminée. Beta, Dev et Tester sont fusionnés dans Windows Simulator Tester 26310.1203.',
 'app_mergehub':'Hub de fusion','set_mergehub':'Build fusionné','merge_sub':'Historique de fusion et accès aux capacités.','merge_hero_d':'Trois lignes de produit réunies dans un build Tester public.',
 'merge_channels':'Canaux sources','merge_features':'Capacités fusionnées','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build','merge_open_feature':'Mise à jour','merge_open_files':'Fichiers','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Capture','merge_open_web':'Navigateur',
 'merge_link_d':'Ouvrir le hub.','merge_c_hub':'Hub de fusion'},
'de-DE': {
 'wn_merge_title':'Zusammengeführter Tester','wn_desc_merge':'Beta Stable, Dev Feature Update und Tester sind zu einem öffentlichen Windows Simulator Tester zusammengeführt.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Drei Kanäle zusammengeführt','wn_merge_channels_d':'Behält Beta 26300.1234, Dev 26320.3104 und Tester 26310.1203.',
 'wn_merge_features':'Alle Funktionen übernommen','wn_merge_features_d':'Echte Dateien, USB/CD, Aufnahme, Base64, simulierter Browser und Feature-Update-Hub sind enthalten.',
 'wn_merge_public':'Öffentliches Repository','wn_merge_public_d':'Windows-Simulator-Tester ist öffentlich.',
 'welcome_body_merge':'Installation abgeschlossen. Beta, Dev und Tester sind zu Windows Simulator Tester 26310.1203 zusammengeführt.',
 'app_mergehub':'Merge-Hub','set_mergehub':'Zusammengeführter Build','merge_sub':'Merge-Verlauf und Funktionszugänge.','merge_hero_d':'Drei Produktlinien in einem öffentlichen Tester-Build.',
 'merge_channels':'Quellkanäle','merge_features':'Zusammengeführte Funktionen','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build','merge_open_feature':'Feature-Update','merge_open_files':'Dateien','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Aufnahme','merge_open_web':'Browser',
 'merge_link_d':'Merge-Hub öffnen.','merge_c_hub':'Merge-Hub'},
'es-ES': {
 'wn_merge_title':'Tester unificado','wn_desc_merge':'Beta Stable, Dev Feature Update y Tester se unieron en un Windows Simulator Tester público.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Tres canales unidos','wn_merge_channels_d':'Conserva Beta 26300.1234, Dev 26320.3104 y Tester 26310.1203.',
 'wn_merge_features':'Todas las funciones heredadas','wn_merge_features_d':'Archivos reales, USB/CD, captura, Base64, navegador simulado y centro de actualización están en Tester.',
 'wn_merge_public':'Repositorio público','wn_merge_public_d':'Windows-Simulator-Tester es público.',
 'welcome_body_merge':'Instalación completada. Beta, Dev y Tester se unieron en Windows Simulator Tester 26310.1203.',
 'app_mergehub':'Centro de fusión','set_mergehub':'Build unificado','merge_sub':'Registro de fusión y accesos a funciones.','merge_hero_d':'Tres líneas de producto en un build Tester público.',
 'merge_channels':'Canales de origen','merge_features':'Funciones unidas','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build','merge_open_feature':'Actualización','merge_open_files':'Archivos','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Captura','merge_open_web':'Navegador',
 'merge_link_d':'Abrir centro.','merge_c_hub':'Centro de fusión'},
'pt-BR': {
 'wn_merge_title':'Tester unificado','wn_desc_merge':'Beta Stable, Dev Feature Update e Tester foram unidos em um Windows Simulator Tester público.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Três canais unidos','wn_merge_channels_d':'Mantém Beta 26300.1234, Dev 26320.3104 e Tester 26310.1203.',
 'wn_merge_features':'Todos os recursos herdados','wn_merge_features_d':'Arquivos reais, USB/CD, captura, Base64, navegador simulado e hub de atualização estão no Tester.',
 'wn_merge_public':'Repositório público','wn_merge_public_d':'Windows-Simulator-Tester é público.',
 'welcome_body_merge':'Instalação concluída. Beta, Dev e Tester foram unidos no Windows Simulator Tester 26310.1203.',
 'app_mergehub':'Hub de fusão','set_mergehub':'Build unificado','merge_sub':'Histórico de fusão e atalhos de recursos.','merge_hero_d':'Três linhas de produto em um build Tester público.',
 'merge_channels':'Canais de origem','merge_features':'Recursos unidos','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build','merge_open_feature':'Atualização','merge_open_files':'Arquivos','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Captura','merge_open_web':'Navegador',
 'merge_link_d':'Abrir hub.','merge_c_hub':'Hub de fusão'},
'zh-HK': {
 'wn_merge_title':'Tester 合併版有咩新功能','wn_desc_merge':'Beta Stable、Dev Feature Update 與 Tester 已合併為公開的 Windows Simulator Tester。','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'三通道合併','wn_merge_channels_d':'保留 Beta 26300.1234、Dev 26320.3104 與 Tester 26310.1203 嘅版本記錄。',
 'wn_merge_features':'能力完整繼承','wn_merge_features_d':'真實檔案、USB/CD、真實截圖、Base64、模擬瀏覽器同功能更新中心全部併入 Tester。',
 'wn_merge_public':'公開存放庫','wn_merge_public_d':'Windows-Simulator-Tester 已設為公開存放庫。',
 'welcome_body_merge':'安裝已完成。Beta、Dev、Tester 已合併為 Windows Simulator Tester 26310.1203。',
 'app_mergehub':'合併中心','set_mergehub':'合併版本','merge_sub':'Beta、Dev、Tester 三通道合併記錄同能力入口。','merge_hero_d':'三條產品線合併為一個公開嘅 Tester 組建。',
 'merge_channels':'來源通道','merge_features':'已合併能力','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'組建資訊','merge_open_feature':'功能更新','merge_open_files':'真實檔案','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'真實截圖','merge_open_web':'模擬瀏覽器',
 'merge_link_d':'開啟合併中心。','merge_c_hub':'合併中心'},
'en-GB': {
 'wn_merge_title':'Merged Tester','wn_desc_merge':'Beta Stable, Dev Feature Update and Tester are merged into a public Windows Simulator Tester.','wn_v_merge':'MERGED TESTER',
 'wn_merge_channels':'Three channels merged','wn_merge_channels_d':'Keeps version records for Beta 26300.1234, Dev 26320.3104 and Tester 26310.1203.',
 'wn_merge_features':'All capabilities inherited','wn_merge_features_d':'Real files, USB/CD, real snipping, Base64, simulated browser and Feature Update Hub are all in Tester.',
 'wn_merge_public':'Public repository','wn_merge_public_d':'Windows-Simulator-Tester is public.',
 'welcome_body_merge':'Setup is complete. Beta, Dev and Tester are merged into Windows Simulator Tester 26310.1203.',
 'app_mergehub':'Merge Hub','set_mergehub':'Merged build','merge_sub':'Merge records and capability shortcuts for Beta, Dev and Tester.','merge_hero_d':'Three product lines merged into one public Tester build.',
 'merge_channels':'Source channels','merge_features':'Merged capabilities','merge_beta':'Beta Stable','merge_dev':'Dev Feature Update','merge_tester':'Tester',
 'merge_open_build':'Build info','merge_open_feature':'Feature Update','merge_open_files':'Real files','merge_open_usb':'USB / CD','merge_open_b64':'Base64','merge_open_snip':'Real snip','merge_open_web':'Simulated browser',
 'merge_link_d':'Open Merge Hub.','merge_c_hub':'Merge Hub'}
}
def apply():
    for code,data in L.items():
        path=os.path.join(BASE,code+'.json')
        if not os.path.isfile(path): continue
        with io.open(path,'r',encoding='utf-8') as f: cur=json.load(f)
        cur.update(data)
        with io.open(path,'w',encoding='utf-8') as f: f.write(json.dumps(cur,ensure_ascii=False,indent=2))
        print(code,len(cur))
if __name__=='__main__': apply()
