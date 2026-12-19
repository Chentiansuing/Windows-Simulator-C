# -*- coding: utf-8 -*-
"""34.0 Beta 1 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v34b1':'34.0 β1','wn34b1_title':'Nouveautés de 34.0 Beta 1','wn_desc34b1':'34.0 Beta 1, reconstruit depuis la base 33.0 : Aero 3.0, onglets Explorer, historique des commandes, diagnostic et plus.',
  'wn_v34b1':'A LARGE UPDATE','wn34b1_aero':'Aero 3.0','wn34b1_aero_d':'Cinq matériaux dont Aurora animé, trois profondeurs, teinte et lueur d’accent dans le Centre Aero.',
  'wn34b1_explorer':'Onglets de l’Explorateur','wn34b1_explorer_d':'Créez, basculez et fermez des onglets, ou appuyez sur Ctrl+T.',
  'wn34b1_cmds':'Historique de la palette','wn34b1_cmds_d':'Commandes récentes épinglées avec un marqueur violet ; nouvelles actions Centre Aero, Diagnostic et Aurora.',
  'wn34b1_diag':'Centre de diagnostic','wn34b1_diag_d':'Vérifiez en un clic shell, Démarrer, Paramètres, menus, aimantation, Aero, fonds, onglets, commandes et 11 langues.',
  'welcome_body_v34b1':'Installation terminée. 34.0 Beta 1 : Aero 3.0, onglets, historique et diagnostic.',
  'app_aerocenter':'Centre Aero','app_diag':'Diagnostic','v34b_sub':'Réglez les matériaux et la profondeur Aero 3.0 en direct.','v34b_build':'Build',
  'v34b_materials':'Matériaux','v34b_glass':'Verre','v34b_acrylic':'Acrylique','v34b_mica':'Mica','v34b_aurora':'Aurore','v34b_solid':'Uni',
  'v34b_depth_label':'Profondeur','v34b_depth_1':'Faible','v34b_depth_2':'Standard','v34b_depth_3':'Forte',
  'v34b_tune':'Réglage','v34b_tint':'Teinte','v34b_glow':'Lueur d’accent','v34b_new_tab':'Nouvel onglet','v34b_recent':'Récent',
  'v34b_diag_sub':'Vérifier que toutes les fonctions sont utilisables.','v34b_ok':'OK','v34b_fail':'ÉCHEC','v34b_act_aurora':'Passer en Aurore',
  'v34b_c_shell':'Barre et shell','v34b_c_start':'Menu Démarrer','v34b_c_settings':'Paramètres','v34b_c_context':'Menus contextuels','v34b_c_snap':'Aimantation','v34b_c_aero':'Matériaux Aero','v34b_c_wall':'Fond Bloom','v34b_c_tabs':'Onglets Explorer','v34b_c_cmd':'Palette de commandes','v34b_c_locales':'11 langues'},
 'de-DE': {
  'version_v34b1':'34.0 β1','wn34b1_title':'Neuigkeiten in 34.0 Beta 1','wn_desc34b1':'34.0 Beta 1, neu auf Basis 33.0: Aero 3.0, Explorer-Tabs, Befehlsverlauf, Diagnose und mehr.',
  'wn_v34b1':'A LARGE UPDATE','wn34b1_aero':'Aero 3.0','wn34b1_aero_d':'Fünf Materialien inklusive animiertem Aurora, drei Tiefen, Akzentfärbung und Glühen im Aero-Center.',
  'wn34b1_explorer':'Explorer-Tabs','wn34b1_explorer_d':'Tabs erstellen, wechseln und schließen oder Strg+T drücken.',
  'wn34b1_cmds':'Befehlspaletten-Verlauf','wn34b1_cmds_d':'Zuletzt genutzte Befehle mit violettem Marker oben; neue Aktionen für Aero-Center, Diagnose und Aurora.',
  'wn34b1_diag':'Diagnose-Center','wn34b1_diag_d':'Prüft Shell, Start, Einstellungen, Kontextmenüs, Snap, Aero, Hintergründe, Tabs, Befehle und 11 Sprachen.',
  'welcome_body_v34b1':'Installation abgeschlossen. 34.0 Beta 1: Aero 3.0, Tabs, Verlauf und Diagnose.',
  'app_aerocenter':'Aero-Center','app_diag':'Diagnose','v34b_sub':'Aero 3.0-Materialien und Tiefe live anpassen.','v34b_build':'Build',
  'v34b_materials':'Materialien','v34b_glass':'Glas','v34b_acrylic':'Acryl','v34b_mica':'Mica','v34b_aurora':'Aurora','v34b_solid':'Massiv',
  'v34b_depth_label':'Fenstertiefe','v34b_depth_1':'Flach','v34b_depth_2':'Standard','v34b_depth_3':'Tief',
  'v34b_tune':'Anpassen','v34b_tint':'Färbung','v34b_glow':'Akzentglühen','v34b_new_tab':'Neuer Tab','v34b_recent':'Zuletzt',
  'v34b_diag_sub':'Prüfen, ob alle Funktionen nutzbar sind.','v34b_ok':'OK','v34b_fail':'FEHLER','v34b_act_aurora':'Zu Aurora wechseln',
  'v34b_c_shell':'Taskleiste und Shell','v34b_c_start':'Startmenü','v34b_c_settings':'Einstellungen','v34b_c_context':'Kontextmenüs','v34b_c_snap':'Snap und Maximieren','v34b_c_aero':'Aero-Materialien','v34b_c_wall':'Bloom-Hintergrund','v34b_c_tabs':'Explorer-Tabs','v34b_c_cmd':'Befehlspalette','v34b_c_locales':'11 Sprachen'},
 'es-ES': {
  'version_v34b1':'34.0 β1','wn34b1_title':'Novedades de 34.0 Beta 1','wn_desc34b1':'34.0 Beta 1, reconstruido desde 33.0: Aero 3.0, pestañas del Explorador, historial, diagnóstico y más.',
  'wn_v34b1':'A LARGE UPDATE','wn34b1_aero':'Aero 3.0','wn34b1_aero_d':'Cinco materiales, incluido Aurora animado, tres niveles de profundidad, tinte y brillo en el Centro Aero.',
  'wn34b1_explorer':'Pestañas del Explorador','wn34b1_explorer_d':'Crea, cambia y cierra pestañas o pulsa Ctrl+T.',
  'wn34b1_cmds':'Historial de la paleta','wn34b1_cmds_d':'Comandos recientes arriba con marca violeta; nuevas acciones de Centro Aero, Diagnóstico y Aurora.',
  'wn34b1_diag':'Centro de diagnóstico','wn34b1_diag_d':'Comprueba shell, Inicio, Ajustes, menús, ajuste, Aero, fondos, pestañas, comandos y 11 idiomas.',
  'welcome_body_v34b1':'Instalación completada. 34.0 Beta 1: Aero 3.0, pestañas, historial y diagnóstico.',
  'app_aerocenter':'Centro Aero','app_diag':'Diagnóstico','v34b_sub':'Ajusta materiales y profundidad de Aero 3.0 en vivo.','v34b_build':'Compilación',
  'v34b_materials':'Materiales','v34b_glass':'Vidrio','v34b_acrylic':'Acrílico','v34b_mica':'Mica','v34b_aurora':'Aurora','v34b_solid':'Sólido',
  'v34b_depth_label':'Profundidad','v34b_depth_1':'Baja','v34b_depth_2':'Estándar','v34b_depth_3':'Alta',
  'v34b_tune':'Ajustar','v34b_tint':'Tinte','v34b_glow':'Brillo de acento','v34b_new_tab':'Nueva pestaña','v34b_recent':'Reciente',
  'v34b_diag_sub':'Comprobar que todas las funciones están disponibles.','v34b_ok':'OK','v34b_fail':'FALLO','v34b_act_aurora':'Cambiar a Aurora',
  'v34b_c_shell':'Barra y shell','v34b_c_start':'Menú Inicio','v34b_c_settings':'Ajustes','v34b_c_context':'Menús contextuales','v34b_c_snap':'Ajuste y maximizar','v34b_c_aero':'Materiales Aero','v34b_c_wall':'Fondo Bloom','v34b_c_tabs':'Pestañas del Explorador','v34b_c_cmd':'Paleta de comandos','v34b_c_locales':'11 idiomas'},
 'pt-BR': {
  'version_v34b1':'34.0 β1','wn34b1_title':'Novidades do 34.0 Beta 1','wn_desc34b1':'34.0 Beta 1, reconstruído a partir da base 33.0: Aero 3.0, abas do Explorador, histórico, diagnóstico e mais.',
  'wn_v34b1':'A LARGE UPDATE','wn34b1_aero':'Aero 3.0','wn34b1_aero_d':'Cinco materiais, incluindo Aurora animado, três níveis de profundidade, tinta e brilho no Centro Aero.',
  'wn34b1_explorer':'Abas do Explorador','wn34b1_explorer_d':'Crie, alterne e feche abas ou pressione Ctrl+T.',
  'wn34b1_cmds':'Histórico da paleta','wn34b1_cmds_d':'Comandos recentes no topo com marca roxa; novas ações de Centro Aero, Diagnóstico e Aurora.',
  'wn34b1_diag':'Central de Diagnóstico','wn34b1_diag_d':'Verifique shell, Início, Configurações, menus, encaixe, Aero, papéis, abas, comandos e 11 idiomas.',
  'welcome_body_v34b1':'Instalação concluída. 34.0 Beta 1: Aero 3.0, abas, histórico e diagnóstico.',
  'app_aerocenter':'Centro Aero','app_diag':'Diagnóstico','v34b_sub':'Ajuste materiais e profundidade do Aero 3.0 ao vivo.','v34b_build':'Build',
  'v34b_materials':'Materiais','v34b_glass':'Vidro','v34b_acrylic':'Acrílico','v34b_mica':'Mica','v34b_aurora':'Aurora','v34b_solid':'Sólido',
  'v34b_depth_label':'Profundidade','v34b_depth_1':'Baixa','v34b_depth_2':'Padrão','v34b_depth_3':'Alta',
  'v34b_tune':'Ajustar','v34b_tint':'Tinta','v34b_glow':'Brilho de destaque','v34b_new_tab':'Nova aba','v34b_recent':'Recente',
  'v34b_diag_sub':'Verificar se todos os recursos estão funcionais.','v34b_ok':'OK','v34b_fail':'FALHA','v34b_act_aurora':'Mudar para Aurora',
  'v34b_c_shell':'Barra e shell','v34b_c_start':'Menu Início','v34b_c_settings':'Configurações','v34b_c_context':'Menus de contexto','v34b_c_snap':'Encaixe e maximizar','v34b_c_aero':'Materiais Aero','v34b_c_wall':'Papel Bloom','v34b_c_tabs':'Abas do Explorador','v34b_c_cmd':'Paleta de comandos','v34b_c_locales':'11 idiomas'},
 'zh-HK': {
  'version_v34b1':'34.0 β1','wn34b1_title':'34.0 Beta 1 有咩新功能','wn_desc34b1':'34.0 Beta 1，從 33.0 基準重建嘅大型更新：Aero 3.0、Explorer 標籤頁、命令記錄、診斷中心同更多視覺細節。',
  'wn_v34b1':'A LARGE UPDATE','wn34b1_aero':'Aero 3.0','wn34b1_aero_d':'五種材質，包括動態 Aurora；三層視窗深度、強調色染色同發光，全部喺 Aero 中心調整。',
  'wn34b1_explorer':'檔案總管標籤頁','wn34b1_explorer_d':'新增、切換、關閉標籤頁，亦可用 Ctrl+T 快速新增。',
  'wn34b1_cmds':'命令選擇區記錄','wn34b1_cmds_d':'最近使用嘅命令置頂顯示並有紫色標記；新增 Aero 中心、診斷中心同 Aurora 動作。',
  'wn34b1_diag':'診斷中心','wn34b1_diag_d':'一鍵檢查外殼、開始、設定、右鍵選單、貼靠、Aero、桌布、標籤頁、命令同 11 語言。',
  'welcome_body_v34b1':'安裝已完成。34.0 Beta 1 大型更新：Aero 3.0、標籤頁、命令記錄同診斷中心。',
  'app_aerocenter':'Aero 中心','app_diag':'診斷中心','v34b_sub':'即時調整 Aero 3.0 材質同深度。','v34b_build':'組建',
  'v34b_materials':'材質','v34b_glass':'玻璃','v34b_acrylic':'亞克力','v34b_mica':'雲母','v34b_aurora':'極光','v34b_solid':'純色',
  'v34b_depth_label':'視窗深度','v34b_depth_1':'淺','v34b_depth_2':'標準','v34b_depth_3':'深',
  'v34b_tune':'調整','v34b_tint':'染色強度','v34b_glow':'強調色發光','v34b_new_tab':'新增標籤頁','v34b_recent':'最近使用',
  'v34b_diag_sub':'檢查系統功能係咪全部可用。','v34b_ok':'正常','v34b_fail':'異常','v34b_act_aurora':'切換 Aurora 材質',
  'v34b_c_shell':'工作列與外殼','v34b_c_start':'開始功能表','v34b_c_settings':'設定','v34b_c_context':'右鍵選單','v34b_c_snap':'貼靠與最大化','v34b_c_aero':'Aero 材質','v34b_c_wall':'Bloom 桌布','v34b_c_tabs':'檔案總管標籤頁','v34b_c_cmd':'命令選擇區','v34b_c_locales':'11 種語言'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v34b1_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
