# -*- coding: utf-8 -*-
"""v31.0 二阶段本地化：六种新语言的原版收尾词条。"""
import json, io, os
from add_v31_locales import V31

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

LOCAL = {
    'fr-FR': {
        'version_v31': '31.0', 'wn31_title': 'Nouveautés de 31.0',
        'wn_desc31': '31.0 achève la restoration du Windows 11 d’origine : fonds d’écran, interface, raccourcis et boîte Exécuter.',
        'wn_v31': 'RESTORATION COMPLETE', 'wn31_wallpapers': 'Fonds d’écran authentiques',
        'wn31_wallpapers_d': 'Sept fonds de style Bloom remplacent les anciens dégradés ; les aperçus des Paramètres sont mis à jour.',
        'wn31_shortcuts': 'Touches Windows', 'wn31_shortcuts_d': 'Win+E, I, R, A, N, W, V, G et D fonctionnent désormais et figurent dans l’aide.',
        'wn31_run': 'Boîte Exécuter', 'wn31_run_d': 'Saisissez un nom d’application ou une commande système ; également accessible depuis la palette de commandes.',
        'welcome_body_v31': 'Installation terminée. 31.0 achève la restauration du Windows 11 d’origine : fonds Bloom, touches Windows et boîte Exécuter.',
        'app_run': 'Exécuter', 'v31_run_sub': 'Saisissez un nom d’application ou une commande, puis appuyez sur Entrée.',
        'v31_run_ph': 'Par exemple notepad, calc, settings…', 'v31_run_go': 'OK', 'v31_run_empty': 'Aucune commande correspondante',
        'v31_run_not_found': 'Commande introuvable', 'v31_act_run': 'Ouvrir la boîte Exécuter',
        'v31_help_win': 'Win+E Explorateur · Win+I Paramètres · Win+R Exécuter · Win+A Paramètres rapides · Win+N Notifications · Win+W Widgets · Win+V Presse-papiers · Win+G Game Bar · Win+D Bureau',
    },
    'de-DE': {
        'version_v31': '31.0', 'wn31_title': 'Neuigkeiten in 31.0',
        'wn_desc31': '31.0 schließt die Wiederherstellung des ursprünglichen Windows 11 ab: Hintergründe, Oberfläche, Tastenkürzel und Ausführen.',
        'wn_v31': 'RESTORATION COMPLETE', 'wn31_wallpapers': 'Authentische Hintergründe',
        'wn31_wallpapers_d': 'Sieben Bloom-Hintergründe ersetzen die alten Verläufe; auch die Vorschau in den Einstellungen wurde aktualisiert.',
        'wn31_shortcuts': 'Windows-Tasten', 'wn31_shortcuts_d': 'Win+E, I, R, A, N, W, V, G und D funktionieren jetzt und stehen in der Hilfe.',
        'wn31_run': 'Dialog „Ausführen“', 'wn31_run_d': 'App-Namen oder Systembefehl eingeben und starten; auch über die Befehlspalette verfügbar.',
        'welcome_body_v31': 'Installation abgeschlossen. 31.0 schließt die Windows 11-Wiederherstellung ab: Bloom-Hintergründe, Windows-Tasten und Ausführen.',
        'app_run': 'Ausführen', 'v31_run_sub': 'App-Namen oder Systembefehl eingeben und Eingabe drücken.',
        'v31_run_ph': 'Z. B. notepad, calc, settings…', 'v31_run_go': 'OK', 'v31_run_empty': 'Keine passenden Befehle',
        'v31_run_not_found': 'Befehl nicht gefunden', 'v31_act_run': 'Dialog „Ausführen“ öffnen',
        'v31_help_win': 'Win+E Explorer · Win+I Einstellungen · Win+R Ausführen · Win+A Schnelleinstellungen · Win+N Benachrichtigungen · Win+W Widgets · Win+V Zwischenablage · Win+G Game Bar · Win+D Desktop',
    },
    'es-ES': {
        'version_v31': '31.0', 'wn31_title': 'Novedades de 31.0',
        'wn_desc31': '31.0 completa la restauración del Windows 11 original: fondos, interfaz, atajos y cuadro Ejecutar.',
        'wn_v31': 'RESTORATION COMPLETE', 'wn31_wallpapers': 'Fondos auténticos',
        'wn31_wallpapers_d': 'Siete fondos estilo Bloom sustituyen los antiguos degradados; las vistas previas de Ajustes también se actualizan.',
        'wn31_shortcuts': 'Teclas Windows', 'wn31_shortcuts_d': 'Win+E, I, R, A, N, W, V, G y D funcionan ya y aparecen en la ayuda.',
        'wn31_run': 'Cuadro Ejecutar', 'wn31_run_d': 'Escribe un nombre de app o comando del sistema para iniciarlo; también está en la paleta de comandos.',
        'welcome_body_v31': 'Instalación completada. 31.0 completa la restauración del Windows 11 original: fondos Bloom, teclas Windows y Ejecutar.',
        'app_run': 'Ejecutar', 'v31_run_sub': 'Escribe un nombre de app o comando y pulsa Intro.',
        'v31_run_ph': 'Por ejemplo notepad, calc, settings…', 'v31_run_go': 'Aceptar', 'v31_run_empty': 'No hay comandos coincidentes',
        'v31_run_not_found': 'Comando no encontrado', 'v31_act_run': 'Abrir cuadro Ejecutar',
        'v31_help_win': 'Win+E Explorador · Win+I Ajustes · Win+R Ejecutar · Win+A Ajustes rápidos · Win+N Notificaciones · Win+W Widgets · Win+V Portapapeles · Win+G Barra de juegos · Win+D Escritorio',
    },
    'pt-BR': {
        'version_v31': '31.0', 'wn31_title': 'Novidades do 31.0',
        'wn_desc31': '31.0 conclui a restauração do Windows 11 original: papéis de parede, interface, atalhos e caixa Executar.',
        'wn_v31': 'RESTORATION COMPLETE', 'wn31_wallpapers': 'Papéis de parede autênticos',
        'wn31_wallpapers_d': 'Sete papéis de parede estilo Bloom substituem os antigos gradientes; as prévias em Configurações também foram atualizadas.',
        'wn31_shortcuts': 'Teclas Windows', 'wn31_shortcuts_d': 'Win+E, I, R, A, N, W, V, G e D agora funcionam e aparecem na ajuda.',
        'wn31_run': 'Caixa Executar', 'wn31_run_d': 'Digite um nome de aplicativo ou comando do sistema para iniciar; também disponível na paleta de comandos.',
        'welcome_body_v31': 'Instalação concluída. 31.0 conclui a restauração do Windows 11 original: papéis Bloom, teclas Windows e Executar.',
        'app_run': 'Executar', 'v31_run_sub': 'Digite um nome de aplicativo ou comando e pressione Enter.',
        'v31_run_ph': 'Por exemplo notepad, calc, settings…', 'v31_run_go': 'OK', 'v31_run_empty': 'Nenhum comando correspondente',
        'v31_run_not_found': 'Comando não encontrado', 'v31_act_run': 'Abrir caixa Executar',
        'v31_help_win': 'Win+E Explorador · Win+I Configurações · Win+R Executar · Win+A Configurações rápidas · Win+N Notificações · Win+W Widgets · Win+V Área de transferência · Win+G Game Bar · Win+D Área de trabalho',
    },
    'zh-HK': {
        'version_v31': '31.0', 'wn31_title': '31.0 有咩新功能',
        'wn_desc31': '31.0 係原版 Windows 11 收尾版：桌布、外殼、快速鍵同執行入口全部補齊。',
        'wn_v31': 'RESTORATION COMPLETE', 'wn31_wallpapers': '原版風格桌布',
        'wn31_wallpapers_d': '七張 Bloom 風格桌布取代原有漸層背景，設定中嘅桌布預覽同步更新。',
        'wn31_shortcuts': 'Win 鍵操作', 'wn31_shortcuts_d': 'Win+E、I、R、A、N、W、V、G、D 等常用組合而家生效，鍵盤說明同步列出。',
        'wn31_run': '執行對話框', 'wn31_run_d': '輸入應用程式名稱或系統命令即可啟動，命令選擇區亦能開啟。',
        'welcome_body_v31': '安裝已完成。31.0 原版 Windows 11 收尾版：Bloom 桌布、Win 鍵操作同執行對話框。',
        'app_run': '執行', 'v31_run_sub': '輸入應用程式名稱或系統命令，按 Enter 啟動。',
        'v31_run_ph': '例如 notepad、calc、settings…', 'v31_run_go': '確定', 'v31_run_empty': '冇符合嘅命令',
        'v31_run_not_found': '搵唔到該命令', 'v31_act_run': '開啟執行對話框',
        'v31_help_win': 'Win+E 檔案總管 · Win+I 設定 · Win+R 執行 · Win+A 快速設定 · Win+N 通知 · Win+W 小工具 · Win+V 剪貼簿 · Win+G 遊戲列 · Win+D 桌面',
    },
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    cur = read('en-GB')
    cur.update({k: v for k, v in V31['en-US'].items() if k in cur})
    cur.update({
        'wn31_wallpapers': 'Authentic-style wallpapers',
        'v31_run_go': 'OK',
        'v31_help_win': 'Win+E Explorer · Win+I Settings · Win+R Run · Win+A Quick settings · Win+N Notifications · Win+W Widgets · Win+V Clipboard · Win+G Game Bar · Win+D Desktop',
    })
    write('en-GB', cur)
    for code in ['fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        cur = read(code)
        cur.update({k: v for k, v in LOCAL[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
