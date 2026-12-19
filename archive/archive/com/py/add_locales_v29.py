# -*- coding: utf-8 -*-
"""v29.0 二阶段本地化：为六种新语言补充 29.0 词条与更多界面文案。"""
import json, io, os
from add_v29_locales import V29

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN_GB_REPL = [
    ('Color', 'Colour'), ('color', 'colour'), ('Analyzer', 'Analyser'),
    ('analyzer', 'analyser'), ('Center', 'Centre'), ('center', 'centre'),
    ('Optimize', 'Optimise'), ('optimize', 'optimise'), ('Customize', 'Customise'),
    ('customize', 'customise'), ('Initialize', 'Initialise'), ('initialize', 'initialise'),
]

V29_LOCAL = {
    'fr-FR': {
        'version_v29': '29.0', 'wn29_title': 'Nouveautés de 29.0',
        'wn_desc29': '29.0 est l’Ultra Update : performances, applications, interface, localisation et outils de fichiers réunis.',
        'wn_v29': 'ULTRA UPDATE', 'wn29_perf': 'Performances et stabilité',
        'wn29_perf_d': 'Les animations non essentielles se mettent en pause lorsque la page est masquée ; les minuteurs des nouvelles applications sont suivis et libérés à la fermeture des fenêtres.',
        'wn29_apps': 'Quatre nouvelles applications',
        'wn29_apps_d': 'Moniteur système, Coffre de presse-papiers, Minuteur de concentration et Recherche de fichiers, tous dans la palette de commandes.',
        'wn29_theme': 'Thèmes prédéfinis',
        'wn29_theme_d': 'Appliquez en un clic les thèmes Fluent, Aurora, Sunset, Emerald ou Mono depuis Personnalisation.',
        'wn29_locales': 'Localisation et fichiers',
        'wn29_locales_d': 'Six langues reçoivent davantage de chaînes d’interface ; la recherche de fichiers filtre les fichiers réels sélectionnés par nom, extension, taille et date.',
        'welcome_body_v29': 'Installation terminée. 29.0 est l’Ultra Update : performances, quatre applications, thèmes prédéfinis, localisation et recherche de fichiers.',
        'set_preset': 'Thème prédéfini', 'set_preset_desc': 'Appliquer ensemble couleur, fond d’écran, densité et effet de verre.',
        'v29_preset_fluent': 'Bleu Fluent', 'v29_preset_aurora': 'Violet aurore', 'v29_preset_sunset': 'Orange coucher de soleil',
        'v29_preset_emerald': 'Vert émeraude', 'v29_preset_mono': 'Gris monochrome',
        'app_sysmon': 'Moniteur système', 'app_clipvault': 'Coffre de presse-papiers',
        'app_focustimer': 'Minuteur de concentration', 'app_filesearch': 'Recherche de fichiers',
        'v29_sysmon_sub': 'Échantillonnage en direct, mis en pause lorsque la page est masquée.',
        'v29_sysmon_cpu': 'Processeur', 'v29_sysmon_mem': 'Mémoire', 'v29_sysmon_net': 'Réseau',
        'v29_clip_sub': 'Enregistrez des extraits de texte localement.', 'v29_clip_ph': 'Saisissez le texte à enregistrer…',
        'v29_clip_add': 'Enregistrer l’extrait', 'v29_clip_empty': 'Le coffre est vide',
        'v29_clip_copy': 'Copier', 'v29_clip_del': 'Supprimer', 'v29_clip_copied': 'Copié dans le presse-papiers',
        'v29_focus_sub': 'Minuteur de concentration et de courte pause ; s’arrête à la fermeture de la fenêtre.',
        'v29_focus_start': 'Démarrer', 'v29_focus_pause': 'Pause', 'v29_focus_reset': 'Réinitialiser', 'v29_focus_done': 'Minuteur terminé',
        'v29_fs_sub': 'Recherchez parmi les fichiers réels sélectionnés par nom ou extension.',
        'v29_fs_ph': 'Rechercher un nom ou une extension…', 'v29_fs_name': 'Nom', 'v29_fs_size': 'Taille',
        'v29_fs_date': 'Date', 'v29_fs_open': 'Sélectionner des fichiers', 'v29_fs_empty': 'Aucun fichier correspondant',
        'v29_act_pause': 'Mettre en pause ou reprendre les animations', 'v29_act_fluent': 'Appliquer le thème Fluent',
        'v29_pause_done': 'État des animations modifié',
    },
    'de-DE': {
        'version_v29': '29.0', 'wn29_title': 'Neuigkeiten in 29.0',
        'wn_desc29': '29.0 ist das Ultra Update: Leistung, Apps, Oberfläche, Lokalisierung und Dateifunktionen gemeinsam verbessert.',
        'wn_v29': 'ULTRA UPDATE', 'wn29_perf': 'Leistung und Stabilität',
        'wn29_perf_d': 'Nicht notwendige Animationen pausieren bei ausgeblendeter Seite; neue App-Timer werden zentral verwaltet und beim Schließen freigegeben.',
        'wn29_apps': 'Vier neue Apps',
        'wn29_apps_d': 'Systemmonitor, Clipboard Vault, Fokus-Timer und Dateisuche – alle in der Befehlspalette.',
        'wn29_theme': 'Design-Presets',
        'wn29_theme_d': 'Fluent, Aurora, Sunset, Emerald oder Mono mit einem Klick unter Personalisierung anwenden.',
        'wn29_locales': 'Lokalisierung und Dateien',
        'wn29_locales_d': 'Sechs Sprachen erhalten weitere Oberflächentexte; die Dateisuche filtert ausgewählte echte Dateien nach Name, Erweiterung, Größe und Datum.',
        'welcome_body_v29': 'Installation abgeschlossen. 29.0 ist das Ultra Update: Leistung, vier neue Apps, Design-Presets, Lokalisierung und Dateisuche.',
        'set_preset': 'Design-Preset', 'set_preset_desc': 'Farbe, Hintergrund, Dichte und Glaseffekt gemeinsam anwenden.',
        'v29_preset_fluent': 'Fluent-Blau', 'v29_preset_aurora': 'Aurora-Violett', 'v29_preset_sunset': 'Sunset-Orange',
        'v29_preset_emerald': 'Emerald-Grün', 'v29_preset_mono': 'Mono-Grau',
        'app_sysmon': 'Systemmonitor', 'app_clipvault': 'Clipboard Vault',
        'app_focustimer': 'Fokus-Timer', 'app_filesearch': 'Dateisuche',
        'v29_sysmon_sub': 'Live-Sampling, das bei ausgeblendeter Seite automatisch pausiert.',
        'v29_sysmon_cpu': 'Prozessor', 'v29_sysmon_mem': 'Arbeitsspeicher', 'v29_sysmon_net': 'Netzwerk',
        'v29_clip_sub': 'Häufige Textausschnitte lokal speichern.', 'v29_clip_ph': 'Text zum Speichern eingeben…',
        'v29_clip_add': 'Ausschnitt speichern', 'v29_clip_empty': 'Clipboard Vault ist leer',
        'v29_clip_copy': 'Kopieren', 'v29_clip_del': 'Löschen', 'v29_clip_copied': 'In die Zwischenablage kopiert',
        'v29_focus_sub': 'Fokus- und Kurzpausen-Timer; stoppt beim Schließen des Fensters.',
        'v29_focus_start': 'Start', 'v29_focus_pause': 'Pause', 'v29_focus_reset': 'Zurücksetzen', 'v29_focus_done': 'Timer abgeschlossen',
        'v29_fs_sub': 'Ausgewählte echte Dateien nach Name oder Erweiterung durchsuchen.',
        'v29_fs_ph': 'Dateiname oder Erweiterung suchen…', 'v29_fs_name': 'Name', 'v29_fs_size': 'Größe',
        'v29_fs_date': 'Datum', 'v29_fs_open': 'Dateien auswählen', 'v29_fs_empty': 'Keine passenden Dateien',
        'v29_act_pause': 'UI-Animationen pausieren oder fortsetzen', 'v29_act_fluent': 'Fluent-Design anwenden',
        'v29_pause_done': 'Animationsstatus geändert',
    },
    'es-ES': {
        'version_v29': '29.0', 'wn29_title': 'Novedades de 29.0',
        'wn_desc29': '29.0 es la Ultra Update: rendimiento, aplicaciones, interfaz, localización y archivos mejorados a la vez.',
        'wn_v29': 'ULTRA UPDATE', 'wn29_perf': 'Rendimiento y estabilidad',
        'wn29_perf_d': 'Las animaciones no esenciales se pausan al ocultar la página; los temporizadores se liberan al cerrar la ventana.',
        'wn29_apps': 'Cuatro aplicaciones nuevas',
        'wn29_apps_d': 'Monitor del sistema, Almacén de portapapeles, Temporizador de enfoque y Búsqueda de archivos en la paleta de comandos.',
        'wn29_theme': 'Preajustes de tema',
        'wn29_theme_d': 'Aplica Fluent, Aurora, Sunset, Emerald o Mono desde Personalización con un clic.',
        'wn29_locales': 'Localización y archivos',
        'wn29_locales_d': 'Seis idiomas reciben más textos; Búsqueda de archivos filtra los archivos reales seleccionados por nombre, extensión, tamaño y fecha.',
        'welcome_body_v29': 'Instalación completada. 29.0 es la Ultra Update: rendimiento, cuatro aplicaciones, preajustes, localización y búsqueda de archivos.',
        'set_preset': 'Preajuste de tema', 'set_preset_desc': 'Aplicar color, fondo, densidad y efecto de cristal a la vez.',
        'v29_preset_fluent': 'Azul Fluent', 'v29_preset_aurora': 'Violeta aurora', 'v29_preset_sunset': 'Naranja atardecer',
        'v29_preset_emerald': 'Verde esmeralda', 'v29_preset_mono': 'Gris mono',
        'app_sysmon': 'Monitor del sistema', 'app_clipvault': 'Almacén de portapapeles',
        'app_focustimer': 'Temporizador de enfoque', 'app_filesearch': 'Búsqueda de archivos',
        'v29_sysmon_sub': 'Muestreo en directo que se pausa al ocultar la página.',
        'v29_sysmon_cpu': 'Procesador', 'v29_sysmon_mem': 'Memoria', 'v29_sysmon_net': 'Red',
        'v29_clip_sub': 'Guarda fragmentos de texto localmente.', 'v29_clip_ph': 'Escribe el texto a guardar…',
        'v29_clip_add': 'Guardar fragmento', 'v29_clip_empty': 'El almacén está vacío',
        'v29_clip_copy': 'Copiar', 'v29_clip_del': 'Eliminar', 'v29_clip_copied': 'Copiado al portapapeles',
        'v29_focus_sub': 'Temporizador de enfoque y descanso corto; se detiene al cerrar la ventana.',
        'v29_focus_start': 'Iniciar', 'v29_focus_pause': 'Pausar', 'v29_focus_reset': 'Reiniciar', 'v29_focus_done': 'Temporizador completado',
        'v29_fs_sub': 'Busca entre los archivos reales seleccionados por nombre o extensión.',
        'v29_fs_ph': 'Buscar nombre o extensión…', 'v29_fs_name': 'Nombre', 'v29_fs_size': 'Tamaño',
        'v29_fs_date': 'Fecha', 'v29_fs_open': 'Seleccionar archivos', 'v29_fs_empty': 'No hay archivos coincidentes',
        'v29_act_pause': 'Pausar o reanudar animaciones', 'v29_act_fluent': 'Aplicar tema Fluent',
        'v29_pause_done': 'Estado de animación cambiado',
    },
    'pt-BR': {
        'version_v29': '29.0', 'wn29_title': 'Novidades do 29.0',
        'wn_desc29': '29.0 é a Ultra Update: desempenho, aplicativos, interface, localização e arquivos atualizados juntos.',
        'wn_v29': 'ULTRA UPDATE', 'wn29_perf': 'Desempenho e estabilidade',
        'wn29_perf_d': 'Animações não essenciais pausam quando a página é ocultada; timers são liberados ao fechar a janela.',
        'wn29_apps': 'Quatro novos aplicativos',
        'wn29_apps_d': 'Monitor do sistema, Cofre de Área de Transferência, Timer de Foco e Pesquisa de Arquivos na paleta de comandos.',
        'wn29_theme': 'Predefinições de tema',
        'wn29_theme_d': 'Aplique Fluent, Aurora, Sunset, Emerald ou Mono em Personalização com um clique.',
        'wn29_locales': 'Localização e arquivos',
        'wn29_locales_d': 'Seis idiomas recebem mais textos; a Pesquisa de Arquivos filtra arquivos reais selecionados por nome, extensão, tamanho e data.',
        'welcome_body_v29': 'Instalação concluída. 29.0 é a Ultra Update: desempenho, quatro aplicativos, predefinições, localização e pesquisa de arquivos.',
        'set_preset': 'Predefinição de tema', 'set_preset_desc': 'Aplicar cor, papel de parede, densidade e vidro juntos.',
        'v29_preset_fluent': 'Azul Fluent', 'v29_preset_aurora': 'Violeta Aurora', 'v29_preset_sunset': 'Laranja Pôr do Sol',
        'v29_preset_emerald': 'Verde Esmeralda', 'v29_preset_mono': 'Cinza Mono',
        'app_sysmon': 'Monitor do sistema', 'app_clipvault': 'Cofre de Área de Transferência',
        'app_focustimer': 'Timer de Foco', 'app_filesearch': 'Pesquisa de Arquivos',
        'v29_sysmon_sub': 'Amostragem em tempo real que pausa quando a página é ocultada.',
        'v29_sysmon_cpu': 'Processador', 'v29_sysmon_mem': 'Memória', 'v29_sysmon_net': 'Rede',
        'v29_clip_sub': 'Salve trechos de texto localmente.', 'v29_clip_ph': 'Digite o texto para salvar…',
        'v29_clip_add': 'Salvar trecho', 'v29_clip_empty': 'O cofre está vazio',
        'v29_clip_copy': 'Copiar', 'v29_clip_del': 'Excluir', 'v29_clip_copied': 'Copiado para a área de transferência',
        'v29_focus_sub': 'Timer de foco e pausa curta; para ao fechar a janela.',
        'v29_focus_start': 'Iniciar', 'v29_focus_pause': 'Pausar', 'v29_focus_reset': 'Redefinir', 'v29_focus_done': 'Timer concluído',
        'v29_fs_sub': 'Pesquise entre os arquivos reais selecionados por nome ou extensão.',
        'v29_fs_ph': 'Pesquisar nome ou extensão…', 'v29_fs_name': 'Nome', 'v29_fs_size': 'Tamanho',
        'v29_fs_date': 'Data', 'v29_fs_open': 'Selecionar arquivos', 'v29_fs_empty': 'Nenhum arquivo correspondente',
        'v29_act_pause': 'Pausar ou retomar animações', 'v29_act_fluent': 'Aplicar tema Fluent',
        'v29_pause_done': 'Estado das animações alterado',
    },
    'zh-HK': {
        'version_v29': '29.0', 'wn29_title': '29.0 有咩新功能',
        'wn_desc29': '29.0 係 Ultra Update：效能、應用程式、介面、在地化同檔案功能一齊升級。',
        'wn_v29': 'ULTRA UPDATE', 'wn29_perf': '效能同穩定性',
        'wn29_perf_d': '頁面隱藏時暫停非必要動畫；新應用程式計時器統一管理，關閉視窗即時清理。',
        'wn29_apps': '四個新應用程式',
        'wn29_apps_d': '系統監視器、剪貼簿庫、專注計時器同檔案搜尋，全部加入命令選擇區。',
        'wn29_theme': '主題預設',
        'wn29_theme_d': '喺個人化一鍵切換 Fluent、Aurora、Sunset、Emerald、Mono 配色同材質。',
        'wn29_locales': '在地化同檔案',
        'wn29_locales_d': '六種新語言補充更多介面詞條；檔案搜尋可按名稱、副檔名、大小同日期篩選已選真實檔案。',
        'welcome_body_v29': '安裝已完成。29.0 係 Ultra Update：效能、四個新應用程式、主題預設、在地化同檔案搜尋一齊升級。',
        'set_preset': '主題預設', 'set_preset_desc': '一次套用配色、桌布、密度同玻璃效果。',
        'v29_preset_fluent': 'Fluent 藍', 'v29_preset_aurora': '極光紫', 'v29_preset_sunset': '日落橙',
        'v29_preset_emerald': '翡翠綠', 'v29_preset_mono': '單色灰',
        'app_sysmon': '系統監視器', 'app_clipvault': '剪貼簿庫',
        'app_focustimer': '專注計時器', 'app_filesearch': '檔案搜尋',
        'v29_sysmon_sub': '即時取樣，頁面隱藏時自動暫停。',
        'v29_sysmon_cpu': '處理器', 'v29_sysmon_mem': '記憶體', 'v29_sysmon_net': '網路',
        'v29_clip_sub': '將常用文字片段儲存在本機。', 'v29_clip_ph': '輸入要儲存的文字…',
        'v29_clip_add': '儲存片段', 'v29_clip_empty': '剪貼簿庫仲係空的',
        'v29_clip_copy': '複製', 'v29_clip_del': '刪除', 'v29_clip_copied': '已複製到剪貼簿',
        'v29_focus_sub': '專注同短休息計時，關閉視窗即停止。',
        'v29_focus_start': '開始', 'v29_focus_pause': '暫停', 'v29_focus_reset': '重設', 'v29_focus_done': '計時完成',
        'v29_fs_sub': '喺已選擇嘅真實檔案中按名稱或副檔名搜尋。',
        'v29_fs_ph': '搜尋檔案名稱或副檔名…', 'v29_fs_name': '名稱', 'v29_fs_size': '大小',
        'v29_fs_date': '日期', 'v29_fs_open': '選擇檔案', 'v29_fs_empty': '冇符合嘅檔案',
        'v29_act_pause': '暫停或恢復介面動畫', 'v29_act_fluent': '套用 Fluent 主題預設',
        'v29_pause_done': '動畫狀態已切換',
    },
}

MORE = {
    'fr-FR': {
        'help_palette': 'Ctrl+Shift+K — Ouvrir la palette de commandes',
        'set_theme_desc': 'Choisissez le mode, la couleur et les effets de l’interface.',
        'set_accent_desc': 'Couleur utilisée pour les boutons et les accents.',
        'set_anim_desc': 'Réduisez les animations si vous le souhaitez.',
        'v27_palette_hint': 'Tapez pour filtrer, Entrée pour lancer le premier résultat',
        'v27_palette_empty': 'Aucune application ou action correspondante',
        'v28_act_real': 'Afficher les fichiers réels',
        'v28_act_analyze': 'Analyser les fichiers sélectionnés',
    },
    'de-DE': {
        'help_palette': 'Ctrl+Shift+K — Befehlspalette öffnen',
        'set_theme_desc': 'Modus, Farbe und Effekte der Oberfläche wählen.',
        'set_accent_desc': 'Farbe für Schaltflächen und Akzente.',
        'set_anim_desc': 'Animationen bei Bedarf reduzieren.',
        'v27_palette_hint': 'Tippen zum Filtern, Eingabe startet das erste Ergebnis',
        'v27_palette_empty': 'Keine passende App oder Aktion',
        'v28_act_real': 'Echte Dateien anzeigen',
        'v28_act_analyze': 'Ausgewählte Dateien analysieren',
    },
    'es-ES': {
        'help_palette': 'Ctrl+Shift+K — Abrir la paleta de comandos',
        'set_theme_desc': 'Elige el modo, el color y los efectos de la interfaz.',
        'set_accent_desc': 'Color usado en botones y acentos.',
        'set_anim_desc': 'Reduce las animaciones si lo deseas.',
        'v27_palette_hint': 'Escribe para filtrar; Intro ejecuta el primer resultado',
        'v27_palette_empty': 'No hay aplicaciones ni acciones coincidentes',
        'v28_act_real': 'Ver archivos reales',
        'v28_act_analyze': 'Analizar archivos seleccionados',
    },
    'pt-BR': {
        'help_palette': 'Ctrl+Shift+K — Abrir a Paleta de Comandos',
        'set_theme_desc': 'Escolha o modo, a cor e os efeitos da interface.',
        'set_accent_desc': 'Cor usada em botões e destaques.',
        'set_anim_desc': 'Reduza as animações se quiser.',
        'v27_palette_hint': 'Digite para filtrar; Enter executa o primeiro resultado',
        'v27_palette_empty': 'Nenhum aplicativo ou ação correspondente',
        'v28_act_real': 'Ver arquivos reais',
        'v28_act_analyze': 'Analisar arquivos selecionados',
    },
    'zh-HK': {
        'help_palette': 'Ctrl+Shift+K — 開啟命令選擇區',
        'set_theme_desc': '選擇介面模式、顏色同效果。',
        'set_accent_desc': '按鈕同強調項目使用嘅顏色。',
        'set_anim_desc': '如需要可減少動畫。',
        'v27_palette_hint': '輸入篩選，按 Enter 執行第一項',
        'v27_palette_empty': '冇符合嘅應用程式或動作',
        'v28_act_real': '查看真實檔案',
        'v28_act_analyze': '分析已選檔案',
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
    # en-GB 继承 en-US 的 29.0 词条并转换拼写
    cur = read('en-GB')
    cur.update({k: v for k, v in V29['en-US'].items() if k in cur})
    for k, v in list(cur.items()):
        if isinstance(v, str):
            for a, b in EN_GB_REPL:
                v = v.replace(a, b)
            cur[k] = v
    cur.update({
        'set_preset': 'Theme preset',
        'set_preset_desc': 'Apply colour, wallpaper, density and glass effects together.',
        'v29_preset_mono': 'Mono Grey',
    })
    write('en-GB', cur)

    for code in ['fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        cur = read(code)
        cur.update({k: v for k, v in V29_LOCAL[code].items() if k in cur})
        cur.update({k: v for k, v in MORE.get(code, {}).items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
