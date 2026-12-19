# -*- coding: utf-8 -*-
"""v30.0 二阶段本地化：六种新语言的原版外壳与系统应用词条。"""
import json, io, os
from add_v30_locales import V30

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN_GB_REPL = [
    ('Color', 'Colour'), ('color', 'colour'), ('Center', 'Centre'), ('center', 'centre'),
    ('Customize', 'Customise'), ('customize', 'customise'), ('Analyzer', 'Analyser'),
    ('Initialize', 'Initialise'), ('optimize', 'optimise'), ('Optimize', 'Optimise'),
]

LOCAL = {
    'fr-FR': {
        'version_v30': '30.0', 'wn30_title': 'Nouveautés de 30.0',
        'wn_desc30': '30.0, nom de code « A plan to become original Windows 11 », rapproche l’interface et les applications du Windows 11 familier.',
        'wn_v30': 'ORIGINAL WINDOWS 11', 'wn30_shell': 'Barre des tâches authentique',
        'wn30_shell_d': 'La barre des tâches pleine largeur avec icônes centrées est désormais le mode par défaut ; l’ancienne barre flottante reste disponible.',
        'wn30_apps': 'Applications système emblématiques',
        'wn30_apps_d': 'Ajout de Xbox, Game Bar, Assistance rapide et Outils Windows, tous dans la palette de commandes.',
        'wn30_locales': '11 langues synchronisées',
        'wn30_locales_d': 'La nouvelle option d’interface et les textes des applications sont localisés dans les 11 langues.',
        'welcome_body_v30': 'Installation terminée. 30.0, nom de code « A plan to become original Windows 11 », ajoute la barre authentique et quatre applications système.',
        'set_shell': 'Style de la barre des tâches', 'set_shell_desc': 'Choisir la barre Windows 11 pleine largeur ou l’ancienne barre flottante.',
        'set_shell_win11': 'Windows 11', 'set_shell_floating': 'Flottante',
        'app_xbox': 'Xbox', 'app_gamebar': 'Game Bar', 'app_quickassist': 'Assistance rapide', 'app_wintools': 'Outils Windows',
        'v30_xbox_sub': 'Parcourez votre bibliothèque et reprenez votre dernier jeu.', 'v30_xbox_play': 'Jouer maintenant',
        'v30_xbox_home': 'Accueil', 'v30_xbox_home_d': 'Reprenez la partie ou découvrez la suite de votre bibliothèque.',
        'v30_xbox_library': 'Bibliothèque', 'v30_xbox_open': 'Ouvrir', 'v30_xbox_playing': 'En cours', 'v30_xbox_stop': 'Arrêter',
        'v30_gb_sub': 'Overlay de jeu avec performances en direct et contrôles de capture.',
        'v30_gb_fps': 'Fréquence', 'v30_gb_cpu': 'CPU', 'v30_gb_gpu': 'GPU', 'v30_gb_ram': 'Mémoire',
        'v30_gb_capture': 'Capture', 'v30_gb_shot': 'Capture d’écran', 'v30_gb_record': 'Enregistrer', 'v30_gb_mic': 'Microphone',
        'v30_gb_shot_done': 'Capture d’écran enregistrée', 'v30_gb_record_done': 'Enregistrement lancé', 'v30_gb_mic_done': 'Microphone basculé',
        'v30_qa_sub': 'Simulation d’une connexion d’assistance à distance.', 'v30_qa_get': 'Obtenir de l’aide', 'v30_qa_give': 'Fournir de l’aide',
        'v30_qa_get_d': 'Communiquez le code ci-dessous à la personne qui vous aide.', 'v30_qa_give_d': 'Saisissez le code de sécurité fourni par l’autre personne.',
        'v30_qa_ph': 'Code à 6 chiffres', 'v30_qa_request': 'Demander de l’aide', 'v30_qa_connect': 'Se connecter',
        'v30_qa_requested': 'Demande envoyée', 'v30_qa_connecting': 'Connexion…', 'v30_wt_sub': 'Ouvrez les outils d’administration courants.',
        'v30_act_tools': 'Ouvrir les outils Windows',
    },
    'de-DE': {
        'version_v30': '30.0', 'wn30_title': 'Neuigkeiten in 30.0',
        'wn_desc30': '30.0, Codename „A plan to become original Windows 11“: Oberfläche und System-Apps näher an das vertraute Windows 11.',
        'wn_v30': 'ORIGINAL WINDOWS 11', 'wn30_shell': 'Authentische Taskleiste',
        'wn30_shell_d': 'Die Taskleiste über die gesamte Breite mit zentrierten Symbolen ist jetzt Standard; die frühere schwebende Taskleiste bleibt verfügbar.',
        'wn30_apps': 'Typische System-Apps',
        'wn30_apps_d': 'Xbox, Game Bar, Schnellhilfe und Windows-Tools hinzugefügt – alle in der Befehlspalette.',
        'wn30_locales': '11 Sprachen synchron', 'wn30_locales_d': 'Neue Shell-Option und App-Texte sind in allen 11 Sprachen lokalisiert.',
        'welcome_body_v30': 'Installation abgeschlossen. 30.0, Codename „A plan to become original Windows 11“, bringt die authentische Taskleiste und vier System-Apps.',
        'set_shell': 'Taskleistenstil', 'set_shell_desc': 'Authentische Windows 11-Taskleiste oder frühere schwebende Taskleiste wählen.',
        'set_shell_win11': 'Windows 11', 'set_shell_floating': 'Schwebend',
        'app_xbox': 'Xbox', 'app_gamebar': 'Game Bar', 'app_quickassist': 'Schnellhilfe', 'app_wintools': 'Windows-Tools',
        'v30_xbox_sub': 'Bibliothek ansehen und zum letzten Spiel zurückkehren.', 'v30_xbox_play': 'Jetzt spielen',
        'v30_xbox_home': 'Start', 'v30_xbox_home_d': 'Weiterspielen oder den nächsten Titel entdecken.',
        'v30_xbox_library': 'Bibliothek', 'v30_xbox_open': 'Öffnen', 'v30_xbox_playing': 'Wird ausgeführt', 'v30_xbox_stop': 'Stopp',
        'v30_gb_sub': 'Game-Overlay mit Live-Leistung und Aufnahme-Steuerung.',
        'v30_gb_fps': 'Bildrate', 'v30_gb_cpu': 'CPU', 'v30_gb_gpu': 'GPU', 'v30_gb_ram': 'Arbeitsspeicher',
        'v30_gb_capture': 'Aufnahme', 'v30_gb_shot': 'Screenshot', 'v30_gb_record': 'Aufzeichnen', 'v30_gb_mic': 'Mikrofon',
        'v30_gb_shot_done': 'Screenshot gespeichert', 'v30_gb_record_done': 'Aufzeichnung gestartet', 'v30_gb_mic_done': 'Mikrofon umgeschaltet',
        'v30_qa_sub': 'Simulierter Ablauf einer Remotesupport-Verbindung.', 'v30_qa_get': 'Hilfe erhalten', 'v30_qa_give': 'Hilfe leisten',
        'v30_qa_get_d': 'Teilen Sie den untenstehenden Code mit der helfenden Person.', 'v30_qa_give_d': 'Geben Sie den von der anderen Person genannten Sicherheitscode ein.',
        'v30_qa_ph': '6-stelligen Code eingeben', 'v30_qa_request': 'Hilfe anfordern', 'v30_qa_connect': 'Verbinden',
        'v30_qa_requested': 'Hilfeanforderung gesendet', 'v30_qa_connecting': 'Verbindung wird hergestellt…', 'v30_wt_sub': 'Gängige Verwaltungstools an einem Ort öffnen.',
        'v30_act_tools': 'Windows-Tools öffnen',
    },
    'es-ES': {
        'version_v30': '30.0', 'wn30_title': 'Novedades de 30.0',
        'wn_desc30': '30.0, nombre en clave «A plan to become original Windows 11», acerca la interfaz y las aplicaciones al Windows 11 conocido.',
        'wn_v30': 'ORIGINAL WINDOWS 11', 'wn30_shell': 'Barra de tareas auténtica',
        'wn30_shell_d': 'La barra de tareas inferior a todo el ancho con iconos centrados es ahora el modo predeterminado; la anterior barra flotante sigue disponible.',
        'wn30_apps': 'Aplicaciones del sistema emblemáticas',
        'wn30_apps_d': 'Añade Xbox, Barra de juegos, Asistencia rápida y Herramientas de Windows, todas en la paleta de comandos.',
        'wn30_locales': '11 idiomas sincronizados', 'wn30_locales_d': 'La nueva opción de interfaz y los textos de las apps están localizados en los 11 idiomas.',
        'welcome_body_v30': 'Instalación completada. 30.0, nombre en clave «A plan to become original Windows 11», añade la barra auténtica y cuatro aplicaciones del sistema.',
        'set_shell': 'Estilo de la barra de tareas', 'set_shell_desc': 'Elegir la barra de Windows 11 a todo el ancho o la anterior barra flotante.',
        'set_shell_win11': 'Windows 11', 'set_shell_floating': 'Flotante',
        'app_xbox': 'Xbox', 'app_gamebar': 'Barra de juegos', 'app_quickassist': 'Asistencia rápida', 'app_wintools': 'Herramientas de Windows',
        'v30_xbox_sub': 'Explora tu biblioteca y vuelve a tu último juego.', 'v30_xbox_play': 'Jugar ahora',
        'v30_xbox_home': 'Inicio', 'v30_xbox_home_d': 'Continúa donde lo dejaste o descubre el siguiente título.',
        'v30_xbox_library': 'Biblioteca', 'v30_xbox_open': 'Abrir', 'v30_xbox_playing': 'En ejecución', 'v30_xbox_stop': 'Detener',
        'v30_gb_sub': 'Superposición de juego con rendimiento en directo y controles de captura.',
        'v30_gb_fps': 'Frecuencia', 'v30_gb_cpu': 'CPU', 'v30_gb_gpu': 'GPU', 'v30_gb_ram': 'Memoria',
        'v30_gb_capture': 'Captura', 'v30_gb_shot': 'Captura de pantalla', 'v30_gb_record': 'Grabar', 'v30_gb_mic': 'Micrófono',
        'v30_gb_shot_done': 'Captura guardada', 'v30_gb_record_done': 'Grabación iniciada', 'v30_gb_mic_done': 'Micrófono alternado',
        'v30_qa_sub': 'Flujo simulado de conexión de asistencia remota.', 'v30_qa_get': 'Recibir ayuda', 'v30_qa_give': 'Ofrecer ayuda',
        'v30_qa_get_d': 'Comparte el código siguiente con la persona que te ayuda.', 'v30_qa_give_d': 'Escribe el código de seguridad que te dio la otra persona.',
        'v30_qa_ph': 'Código de 6 dígitos', 'v30_qa_request': 'Solicitar ayuda', 'v30_qa_connect': 'Conectar',
        'v30_qa_requested': 'Solicitud enviada', 'v30_qa_connecting': 'Conectando…', 'v30_wt_sub': 'Abre las herramientas administrativas habituales.',
        'v30_act_tools': 'Abrir Herramientas de Windows',
    },
    'pt-BR': {
        'version_v30': '30.0', 'wn30_title': 'Novidades do 30.0',
        'wn_desc30': '30.0, codinome “A plan to become original Windows 11”, aproxima a interface e os aplicativos do Windows 11 familiar.',
        'wn_v30': 'ORIGINAL WINDOWS 11', 'wn30_shell': 'Barra de tarefas autêntica',
        'wn30_shell_d': 'A barra de tarefas inferior em toda a largura com ícones centralizados agora é o padrão; a barra flutuante anterior continua disponível.',
        'wn30_apps': 'Aplicativos emblemáticos',
        'wn30_apps_d': 'Adiciona Xbox, Game Bar, Assistência Rápida e Ferramentas do Windows, todos na paleta de comandos.',
        'wn30_locales': '11 idiomas sincronizados', 'wn30_locales_d': 'A nova opção de interface e os textos dos apps estão localizados nos 11 idiomas.',
        'welcome_body_v30': 'Instalação concluída. 30.0, codinome “A plan to become original Windows 11”, adiciona a barra autêntica e quatro aplicativos do sistema.',
        'set_shell': 'Estilo da barra de tarefas', 'set_shell_desc': 'Escolher a barra do Windows 11 em toda a largura ou a barra flutuante anterior.',
        'set_shell_win11': 'Windows 11', 'set_shell_floating': 'Flutuante',
        'app_xbox': 'Xbox', 'app_gamebar': 'Game Bar', 'app_quickassist': 'Assistência Rápida', 'app_wintools': 'Ferramentas do Windows',
        'v30_xbox_sub': 'Navegue pela biblioteca e volte ao último jogo.', 'v30_xbox_play': 'Jogar agora',
        'v30_xbox_home': 'Início', 'v30_xbox_home_d': 'Continue de onde parou ou explore o próximo título.',
        'v30_xbox_library': 'Biblioteca', 'v30_xbox_open': 'Abrir', 'v30_xbox_playing': 'Em execução', 'v30_xbox_stop': 'Parar',
        'v30_gb_sub': 'Sobreposição de jogo com desempenho ao vivo e controles de captura.',
        'v30_gb_fps': 'Taxa de quadros', 'v30_gb_cpu': 'CPU', 'v30_gb_gpu': 'GPU', 'v30_gb_ram': 'Memória',
        'v30_gb_capture': 'Captura', 'v30_gb_shot': 'Captura de tela', 'v30_gb_record': 'Gravar', 'v30_gb_mic': 'Microfone',
        'v30_gb_shot_done': 'Captura salva', 'v30_gb_record_done': 'Gravação iniciada', 'v30_gb_mic_done': 'Microfone alternado',
        'v30_qa_sub': 'Fluxo simulado de conexão de assistência remota.', 'v30_qa_get': 'Receber ajuda', 'v30_qa_give': 'Oferecer ajuda',
        'v30_qa_get_d': 'Compartilhe o código abaixo com quem está ajudando.', 'v30_qa_give_d': 'Digite o código de segurança fornecido pela outra pessoa.',
        'v30_qa_ph': 'Código de 6 dígitos', 'v30_qa_request': 'Solicitar ajuda', 'v30_qa_connect': 'Conectar',
        'v30_qa_requested': 'Solicitação enviada', 'v30_qa_connecting': 'Conectando…', 'v30_wt_sub': 'Abra as ferramentas administrativas comuns.',
        'v30_act_tools': 'Abrir Ferramentas do Windows',
    },
    'zh-HK': {
        'version_v30': '30.0', 'wn30_title': '30.0 有咩新功能',
        'wn_desc30': '30.0 代號「A plan to become original Windows 11」：將外殼同系統應用程式更貼近熟悉嘅 Windows 11。',
        'wn_v30': 'ORIGINAL WINDOWS 11', 'wn30_shell': '原版工作列',
        'wn30_shell_d': '預設使用全寬底部工作列同置中圖示；仍可喺個人化切返之前嘅懸浮工作列。',
        'wn30_apps': '代表性系統應用程式',
        'wn30_apps_d': '新增 Xbox、遊戲列、快速助理同 Windows 工具，全部加入命令選擇區。',
        'wn30_locales': '11 種語言同步', 'wn30_locales_d': '新外殼選項同新應用程式文案已覆蓋全部 11 種語言。',
        'welcome_body_v30': '安裝已完成。30.0 代號「A plan to become original Windows 11」：原版工作列同四個系統應用程式。',
        'set_shell': '工作列樣式', 'set_shell_desc': '選擇原版 Windows 11 全寬工作列或之前嘅懸浮工作列。',
        'set_shell_win11': 'Windows 11', 'set_shell_floating': '懸浮',
        'app_xbox': 'Xbox', 'app_gamebar': '遊戲列', 'app_quickassist': '快速助理', 'app_wintools': 'Windows 工具',
        'v30_xbox_sub': '瀏覽遊戲庫，快速返回上次玩嘅遊戲。', 'v30_xbox_play': '即刻玩',
        'v30_xbox_home': '首頁', 'v30_xbox_home_d': '繼續遊戲進度，或瀏覽遊戲庫下一部分。',
        'v30_xbox_library': '遊戲庫', 'v30_xbox_open': '開啟', 'v30_xbox_playing': '執行中', 'v30_xbox_stop': '停止',
        'v30_gb_sub': '遊戲疊加層，顯示即時效能同擷取控制項。',
        'v30_gb_fps': '幀率', 'v30_gb_cpu': 'CPU', 'v30_gb_gpu': 'GPU', 'v30_gb_ram': '記憶體',
        'v30_gb_capture': '擷取', 'v30_gb_shot': '截圖', 'v30_gb_record': '錄製', 'v30_gb_mic': '麥克風',
        'v30_gb_shot_done': '已儲存截圖', 'v30_gb_record_done': '錄製已開始', 'v30_gb_mic_done': '麥克風狀態已切換',
        'v30_qa_sub': '模擬遠端助理嘅連線流程。', 'v30_qa_get': '取得協助', 'v30_qa_give': '提供協助',
        'v30_qa_get_d': '將下面代碼提供畀幫你嘅人。', 'v30_qa_give_d': '輸入對方提供嘅安全代碼以連線。',
        'v30_qa_ph': '輸入 6 位代碼', 'v30_qa_request': '要求協助', 'v30_qa_connect': '連線',
        'v30_qa_requested': '已傳送協助要求', 'v30_qa_connecting': '連線中…', 'v30_wt_sub': '集中開啟常用管理工具。',
        'v30_act_tools': '開啟 Windows 工具',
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
    cur.update({k: v for k, v in V30['en-US'].items() if k in cur})
    for k, v in list(cur.items()):
        if isinstance(v, str):
            for a, b in EN_GB_REPL:
                v = v.replace(a, b)
            cur[k] = v
    write('en-GB', cur)

    for code in ['fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        cur = read(code)
        cur.update({k: v for k, v in LOCAL[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
