# -*- coding: utf-8 -*-
"""v28.1：生成六种新语言的完整语言包。

在 build_multi.py 所有语言补丁之后运行：
- 从最终 en-US / zh-TW 复制，保证 100% 键覆盖；
- 对核心界面、版本说明与新应用名称写入本地化词条；
- 长尾条目沿用基线，避免缺键回退。
"""
import json, io, os, re
from add_v281_locales import V281

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

LABELS = [
    ("zh-CN", "简体中文"), ("zh-TW", "繁體中文"), ("en-US", "English"),
    ("ja-JP", "日本語"), ("ko-KR", "한국어"), ("en-GB", "English (UK)"),
    ("fr-FR", "Français"), ("de-DE", "Deutsch"), ("es-ES", "Español"),
    ("pt-BR", "Português (BR)"), ("zh-HK", "繁體中文 (香港)"),
]

BASE_OF = {
    'en-GB': 'en-US', 'fr-FR': 'en-US', 'de-DE': 'en-US',
    'es-ES': 'en-US', 'pt-BR': 'en-US', 'zh-HK': 'zh-TW',
}

# 核心界面词条。只覆盖存在的键，不新增键，保证各语言键数一致。
OVERRIDES = {
    'fr-FR': {
        'setup_title': 'Programme d’installation de Windows 11',
        'btn_next': 'Suivant', 'btn_back': 'Précédent', 'btn_repair': 'Réparer l’ordinateur',
        'title_lang': 'Programme d’installation de Windows 11',
        'sub_lang': 'Choisissez la langue d’installation et d’autres préférences.',
        'lbl_lang': 'Langue à installer', 'lbl_time': 'Format de l’heure et de la devise',
        'lbl_kb': 'Clavier ou méthode de saisie', 'title_key': 'Activer Windows',
        'sub_key': 'Saisissez une clé de produit pour activer Windows. Sinon, choisissez « Je n’ai pas de clé de produit » pour continuer et activer plus tard.',
        'lbl_key': 'Clé de produit', 'btn_no_key': 'Je n’ai pas de clé de produit',
        'title_edition': 'Choisissez le système d’exploitation à installer',
        'sub_edition': 'Vous pouvez installer l’une des éditions ci-dessous. Vous pourrez la modifier plus tard dans les Paramètres.',
        'ed_pro': 'Windows 11 Pro', 'ed_home': 'Windows 11 Famille',
        'ed_ent': 'Windows 11 Entreprise', 'ed_edu': 'Windows 11 Éducation',
        'title_license': 'Avis et conditions de licence',
        'sub_license': 'Veuillez lire les conditions. Vous devez les accepter pour continuer.',
        'chk_license': 'J’accepte les conditions de licence Microsoft et les avis applicables.',
        'title_type': 'Quel type d’installation souhaitez-vous effectuer ?',
        'sub_type': 'La mise à niveau conserve les fichiers, les paramètres et les applications ; l’installation personnalisée réinstalle Windows.',
        'type_upgrade': 'Mise à niveau : installer Windows en conservant les fichiers, les paramètres et les applications',
        'type_custom': 'Personnalisé : installer uniquement Windows (avancé)',
        'title_disk': 'Où souhaitez-vous installer Windows ?',
        'sub_disk': 'Choisissez une partition existante ou créez-en une nouvelle. Sauvegardez vos données importantes avant de continuer.',
        'disk_col1': 'Nom', 'disk_col2': 'Taille totale', 'disk_col3': 'Espace libre', 'disk_col4': 'Type',
        'disk_link1': 'Actualiser', 'disk_link2': 'Supprimer', 'disk_link3': 'Formater',
        'disk_link4': 'Nouveau', 'disk_link5': 'Charger un pilote',
        'disk_tip': 'Conseil : sélectionnez « Partition principale », puis cliquez sur Suivant.',
        'inst_brand': 'Windows 11',
        'inst_hint': 'Installation sur <span id="instTarget">partition principale</span> · Veuillez ne pas éteindre l’ordinateur.',
        'welcome_install': 'Installer maintenant',
        'welcome_sub': 'Bienvenue dans le programme d’installation de Windows 11. Vous pouvez démarrer l’installation ou réparer cet ordinateur.',
        'help_title': 'Raccourcis clavier', 'help_desc': 'Appuyez sur F1 pour ouvrir ou fermer cette aide.', 'help_close': 'Fermer',
        'app_settings': 'Paramètres', 'app_explorer': 'Explorateur de fichiers', 'app_edge': 'Microsoft Edge',
        'app_calc': 'Calculatrice', 'app_notepad': 'Bloc-notes', 'app_photos': 'Photos',
        'app_store': 'Microsoft Store', 'app_taskmgr': 'Gestionnaire des tâches',
        'app_weather': 'Météo', 'app_mail': 'Courrier',
        'set_personal': 'Personnalisation', 'set_theme': 'Thème', 'set_theme_light': 'Clair',
        'set_theme_dark': 'Sombre', 'set_accent': 'Couleur d’accentuation',
        'set_wallpaper': 'Fond d’écran', 'set_anim': 'Animations',
        'set_density': 'Densité de l’interface', 'set_density_comfortable': 'Confortable',
        'set_density_compact': 'Compact', 'set_aero': 'Verre Aero',
        'set_aero_on': 'Activé', 'set_aero_off': 'Désactivé',
        'app_printers': 'Imprimantes et scanners', 'app_bluetooth': 'Bluetooth et autres appareils',
        'app_scheduler': 'Planificateur de tâches', 'app_eventviewer': 'Observateur d’événements',
        'app_sandbox': 'Bac à sable Windows', 'app_devmgr': 'Gestionnaire de périphériques',
        'app_diskmgmt': 'Gestion des disques', 'app_regedit': 'Éditeur du Registre',
        'app_wt': 'Terminal Windows', 'app_services': 'Services',
        'app_palette': 'Palette de commandes', 'app_lighting': 'Éclairage dynamique',
        'app_energy': 'Économie d’énergie', 'app_studio': 'Effets Studio',
        'app_passkeys': 'Clés d’accès', 'app_realfiles': 'Fichiers réels',
        'app_analyzer': 'Analyseur de fichiers', 'app_texttools': 'Outils de texte',
        'app_colorstudio': 'Studio de couleurs', 'app_serverfiles': 'Fichiers du serveur',
        'wn28_title': 'Nouveautés de 28.0',
        'wn_desc28': '28.0 est la Super Full Update : plus d’applications, plus de commandes et un accès en lecture seule à vos fichiers réels.',
        'wn27_title': 'Nouveautés de 27.0',
        'wn_desc27': '27.0 apporte cinq fonctionnalités interactives : palette de commandes, éclairage dynamique, économie d’énergie, effets Studio et clés d’accès.',
        'wn26_title': 'Nouveautés de 26.0',
        'wn_desc26': '26.0 est une mise à jour de l’interface : hiérarchie, matériaux et retours d’interaction repensés.',
        'v28_palette_ph': 'Rechercher une application ou une action…',
        'v28_files_note': 'Lecture seule · Aucun envoi ; seuls les éléments sélectionnés sont affichés.',
    },
    'de-DE': {
        'setup_title': 'Windows 11-Setup', 'btn_next': 'Weiter', 'btn_back': 'Zurück',
        'btn_repair': 'Computer reparieren', 'title_lang': 'Windows 11-Setup',
        'sub_lang': 'Wählen Sie die Sprache für die Installation und weitere Einstellungen.',
        'lbl_lang': 'Zu installierende Sprache', 'lbl_time': 'Zeit- und Währungsformat',
        'lbl_kb': 'Tastatur oder Eingabemethode', 'title_key': 'Windows aktivieren',
        'sub_key': 'Geben Sie einen Produktschlüssel ein, um Windows zu aktivieren. Ohne Schlüssel können Sie „Ich habe keinen Produktschlüssel“ wählen und später aktivieren.',
        'lbl_key': 'Produktschlüssel', 'btn_no_key': 'Ich habe keinen Produktschlüssel',
        'title_edition': 'Wählen Sie das zu installierende Betriebssystem',
        'sub_edition': 'Sie können eine der folgenden Editionen installieren. Die Edition lässt sich später in den Einstellungen ändern.',
        'ed_pro': 'Windows 11 Pro', 'ed_home': 'Windows 11 Home',
        'ed_ent': 'Windows 11 Enterprise', 'ed_edu': 'Windows 11 Education',
        'title_license': 'Hinweise und Lizenzbedingungen',
        'sub_license': 'Bitte lesen Sie die Bedingungen. Sie müssen sie akzeptieren, um fortzufahren.',
        'chk_license': 'Ich akzeptiere die Microsoft-Lizenzbedingungen und die geltenden Hinweise.',
        'title_type': 'Welche Installationsart möchten Sie ausführen?',
        'sub_type': 'Bei der Aktualisierung bleiben Dateien, Einstellungen und Apps erhalten; die benutzerdefinierte Installation installiert Windows neu.',
        'type_upgrade': 'Aktualisierung: Windows installieren und Dateien, Einstellungen und Apps behalten',
        'type_custom': 'Benutzerdefiniert: nur Windows installieren (erweitert)',
        'title_disk': 'Wohin möchten Sie Windows installieren?',
        'sub_disk': 'Wählen Sie eine vorhandene Partition oder erstellen Sie eine neue. Sichern Sie wichtige Daten vor dem Fortfahren.',
        'disk_col1': 'Name', 'disk_col2': 'Gesamtgröße', 'disk_col3': 'Freier Speicher', 'disk_col4': 'Typ',
        'disk_link1': 'Aktualisieren', 'disk_link2': 'Löschen', 'disk_link3': 'Formatieren',
        'disk_link4': 'Neu', 'disk_link5': 'Treiber laden',
        'disk_tip': 'Tipp: Wählen Sie „Primäre Partition“ und klicken Sie auf Weiter.',
        'inst_brand': 'Windows 11',
        'inst_hint': 'Installation auf <span id="instTarget">primäre Partition</span> · Bitte schalten Sie den Computer nicht aus.',
        'welcome_install': 'Jetzt installieren',
        'welcome_sub': 'Willkommen beim Windows 11-Setup. Sie können die Installation starten oder diesen Computer reparieren.',
        'help_title': 'Tastenkürzel', 'help_desc': 'Drücken Sie F1, um diese Hilfe zu öffnen oder zu schließen.', 'help_close': 'Schließen',
        'app_settings': 'Einstellungen', 'app_explorer': 'Datei-Explorer', 'app_edge': 'Microsoft Edge',
        'app_calc': 'Rechner', 'app_notepad': 'Editor', 'app_photos': 'Fotos',
        'app_store': 'Microsoft Store', 'app_taskmgr': 'Task-Manager', 'app_weather': 'Wetter', 'app_mail': 'Mail',
        'set_personal': 'Personalisierung', 'set_theme': 'Design', 'set_theme_light': 'Hell',
        'set_theme_dark': 'Dunkel', 'set_accent': 'Akzentfarbe', 'set_wallpaper': 'Hintergrundbild',
        'set_anim': 'Animationen', 'set_density': 'Oberflächendichte',
        'set_density_comfortable': 'Komfortabel', 'set_density_compact': 'Kompakt',
        'set_aero': 'Aero-Glas', 'set_aero_on': 'Ein', 'set_aero_off': 'Aus',
        'app_printers': 'Drucker und Scanner', 'app_bluetooth': 'Bluetooth und andere Geräte',
        'app_scheduler': 'Aufgabenplanung', 'app_eventviewer': 'Ereignisanzeige',
        'app_sandbox': 'Windows-Sandbox', 'app_devmgr': 'Geräte-Manager',
        'app_diskmgmt': 'Datenträgerverwaltung', 'app_regedit': 'Registrierungs-Editor',
        'app_wt': 'Windows-Terminal', 'app_services': 'Dienste',
        'app_palette': 'Befehlspalette', 'app_lighting': 'Dynamische Beleuchtung',
        'app_energy': 'Energiesparen', 'app_studio': 'Studio-Effekte', 'app_passkeys': 'Passkeys',
        'app_realfiles': 'Echte Dateien', 'app_analyzer': 'Dateianalyse',
        'app_texttools': 'Textwerkzeuge', 'app_colorstudio': 'Farbstudio', 'app_serverfiles': 'Serverdateien',
        'wn28_title': 'Neuigkeiten in 28.0',
        'wn_desc28': '28.0 ist das Super Full Update: mehr Apps, mehr Befehle und schreibgeschützter Zugriff auf Ihre eigenen Dateien.',
        'wn27_title': 'Neuigkeiten in 27.0',
        'wn_desc27': '27.0 bringt fünf interaktive Funktionen: Befehlspalette, dynamische Beleuchtung, Energiesparen, Studio-Effekte und Passkeys.',
        'wn26_title': 'Neuigkeiten in 26.0',
        'wn_desc26': '26.0 ist ein UI-Update mit überarbeiteter Hierarchie, Materialien und Interaktionsfeedback.',
        'v28_palette_ph': 'App oder Aktion suchen…',
        'v28_files_note': 'Schreibgeschützt · Nichts wird hochgeladen; nur Ausgewähltes wird angezeigt.',
    },
    'es-ES': {
        'setup_title': 'Instalador de Windows 11', 'btn_next': 'Siguiente', 'btn_back': 'Atrás',
        'btn_repair': 'Reparar el equipo', 'title_lang': 'Instalador de Windows 11',
        'sub_lang': 'Elige el idioma de instalación y otras preferencias.',
        'lbl_lang': 'Idioma que se va a instalar', 'lbl_time': 'Formato de hora y moneda',
        'lbl_kb': 'Teclado o método de entrada', 'title_key': 'Activar Windows',
        'sub_key': 'Escribe una clave de producto para activar Windows. Si no tienes una, elige «No tengo una clave de producto» para continuar y activar más tarde.',
        'lbl_key': 'Clave de producto', 'btn_no_key': 'No tengo una clave de producto',
        'title_edition': 'Elige el sistema operativo que quieres instalar',
        'sub_edition': 'Puedes instalar una de las ediciones siguientes. Podrás cambiarla más adelante en Ajustes.',
        'ed_pro': 'Windows 11 Pro', 'ed_home': 'Windows 11 Home',
        'ed_ent': 'Windows 11 Enterprise', 'ed_edu': 'Windows 11 Education',
        'title_license': 'Avisos y condiciones de licencia',
        'sub_license': 'Lee las condiciones. Debes aceptarlas para continuar.',
        'chk_license': 'Acepto las condiciones de licencia de Microsoft y los avisos aplicables.',
        'title_type': '¿Qué tipo de instalación quieres realizar?',
        'sub_type': 'La actualización conserva archivos, ajustes y aplicaciones; la instalación personalizada reinstala Windows.',
        'type_upgrade': 'Actualización: instalar Windows y conservar archivos, ajustes y aplicaciones',
        'type_custom': 'Personalizada: instalar solo Windows (avanzado)',
        'title_disk': '¿Dónde quieres instalar Windows?',
        'sub_disk': 'Elige una partición existente o crea una nueva. Haz una copia de seguridad de tus datos importantes antes de continuar.',
        'disk_col1': 'Nombre', 'disk_col2': 'Tamaño total', 'disk_col3': 'Espacio libre', 'disk_col4': 'Tipo',
        'disk_link1': 'Actualizar', 'disk_link2': 'Eliminar', 'disk_link3': 'Formatear',
        'disk_link4': 'Nuevo', 'disk_link5': 'Cargar controlador',
        'disk_tip': 'Consejo: selecciona «Partición principal» y haz clic en Siguiente.',
        'inst_brand': 'Windows 11',
        'inst_hint': 'Instalando en <span id="instTarget">partición principal</span> · No apagues el equipo.',
        'welcome_install': 'Instalar ahora',
        'welcome_sub': 'Bienvenido al instalador de Windows 11. Puedes iniciar la instalación o reparar este equipo.',
        'help_title': 'Atajos de teclado', 'help_desc': 'Pulsa F1 para abrir o cerrar esta ayuda.', 'help_close': 'Cerrar',
        'app_settings': 'Ajustes', 'app_explorer': 'Explorador de archivos', 'app_edge': 'Microsoft Edge',
        'app_calc': 'Calculadora', 'app_notepad': 'Bloc de notas', 'app_photos': 'Fotos',
        'app_store': 'Microsoft Store', 'app_taskmgr': 'Administrador de tareas',
        'app_weather': 'Tiempo', 'app_mail': 'Correo',
        'set_personal': 'Personalización', 'set_theme': 'Tema', 'set_theme_light': 'Claro',
        'set_theme_dark': 'Oscuro', 'set_accent': 'Color de acento', 'set_wallpaper': 'Fondo de pantalla',
        'set_anim': 'Animaciones', 'set_density': 'Densidad de la interfaz',
        'set_density_comfortable': 'Cómoda', 'set_density_compact': 'Compacta',
        'set_aero': 'Cristal Aero', 'set_aero_on': 'Activado', 'set_aero_off': 'Desactivado',
        'app_printers': 'Impresoras y escáneres', 'app_bluetooth': 'Bluetooth y otros dispositivos',
        'app_scheduler': 'Programador de tareas', 'app_eventviewer': 'Visor de eventos',
        'app_sandbox': 'Espacio aislado de Windows', 'app_devmgr': 'Administrador de dispositivos',
        'app_diskmgmt': 'Administración de discos', 'app_regedit': 'Editor del Registro',
        'app_wt': 'Terminal de Windows', 'app_services': 'Servicios',
        'app_palette': 'Paleta de comandos', 'app_lighting': 'Iluminación dinámica',
        'app_energy': 'Ahorro de energía', 'app_studio': 'Efectos Studio', 'app_passkeys': 'Claves de acceso',
        'app_realfiles': 'Archivos reales', 'app_analyzer': 'Analizador de archivos',
        'app_texttools': 'Herramientas de texto', 'app_colorstudio': 'Estudio de color',
        'app_serverfiles': 'Archivos del servidor',
        'wn28_title': 'Novedades de 28.0',
        'wn_desc28': '28.0 es la Super Full Update: más aplicaciones, más comandos y acceso de solo lectura a tus archivos reales.',
        'wn27_title': 'Novedades de 27.0',
        'wn_desc27': '27.0 añade cinco funciones interactivas: paleta de comandos, iluminación dinámica, ahorro de energía, efectos Studio y claves de acceso.',
        'wn26_title': 'Novedades de 26.0',
        'wn_desc26': '26.0 es una actualización de interfaz con jerarquía, materiales y comentarios de interacción renovados.',
        'v28_palette_ph': 'Buscar una app o una acción…',
        'v28_files_note': 'Solo lectura · Nada se sube; solo se muestra lo que seleccionas.',
    },
    'pt-BR': {
        'setup_title': 'Instalador do Windows 11', 'btn_next': 'Avançar', 'btn_back': 'Voltar',
        'btn_repair': 'Reparar o computador', 'title_lang': 'Instalador do Windows 11',
        'sub_lang': 'Escolha o idioma de instalação e outras preferências.',
        'lbl_lang': 'Idioma a instalar', 'lbl_time': 'Formato de hora e moeda',
        'lbl_kb': 'Teclado ou método de entrada', 'title_key': 'Ativar o Windows',
        'sub_key': 'Digite uma chave de produto para ativar o Windows. Se não tiver uma, escolha “Não tenho uma chave de produto” para continuar e ativar depois.',
        'lbl_key': 'Chave de produto', 'btn_no_key': 'Não tenho uma chave de produto',
        'title_edition': 'Escolha o sistema operacional a instalar',
        'sub_edition': 'Você pode instalar uma das edições abaixo. Depois é possível alterá-la em Configurações.',
        'ed_pro': 'Windows 11 Pro', 'ed_home': 'Windows 11 Home',
        'ed_ent': 'Windows 11 Enterprise', 'ed_edu': 'Windows 11 Education',
        'title_license': 'Avisos e termos de licença',
        'sub_license': 'Leia os termos. Você precisa aceitá-los para continuar.',
        'chk_license': 'Aceito os termos de licença da Microsoft e os avisos aplicáveis.',
        'title_type': 'Que tipo de instalação você deseja fazer?',
        'sub_type': 'A atualização preserva arquivos, configurações e aplicativos; a instalação personalizada reinstala o Windows.',
        'type_upgrade': 'Atualização: instalar o Windows e manter arquivos, configurações e aplicativos',
        'type_custom': 'Personalizada: instalar apenas o Windows (avançado)',
        'title_disk': 'Onde você deseja instalar o Windows?',
        'sub_disk': 'Escolha uma partição existente ou crie uma nova. Faça backup dos dados importantes antes de continuar.',
        'disk_col1': 'Nome', 'disk_col2': 'Tamanho total', 'disk_col3': 'Espaço livre', 'disk_col4': 'Tipo',
        'disk_link1': 'Atualizar', 'disk_link2': 'Excluir', 'disk_link3': 'Formatar',
        'disk_link4': 'Novo', 'disk_link5': 'Carregar driver',
        'disk_tip': 'Dica: selecione “Partição primária” e clique em Avançar.',
        'inst_brand': 'Windows 11',
        'inst_hint': 'Instalando em <span id="instTarget">partição primária</span> · Não desligue o computador.',
        'welcome_install': 'Instalar agora',
        'welcome_sub': 'Bem-vindo ao instalador do Windows 11. Você pode iniciar a instalação ou reparar este computador.',
        'help_title': 'Atalhos de teclado', 'help_desc': 'Pressione F1 para abrir ou fechar esta ajuda.', 'help_close': 'Fechar',
        'app_settings': 'Configurações', 'app_explorer': 'Explorador de Arquivos', 'app_edge': 'Microsoft Edge',
        'app_calc': 'Calculadora', 'app_notepad': 'Bloco de Notas', 'app_photos': 'Fotos',
        'app_store': 'Microsoft Store', 'app_taskmgr': 'Gerenciador de Tarefas',
        'app_weather': 'Previsão do tempo', 'app_mail': 'Email',
        'set_personal': 'Personalização', 'set_theme': 'Tema', 'set_theme_light': 'Claro',
        'set_theme_dark': 'Escuro', 'set_accent': 'Cor de destaque', 'set_wallpaper': 'Papel de parede',
        'set_anim': 'Animações', 'set_density': 'Densidade da interface',
        'set_density_comfortable': 'Confortável', 'set_density_compact': 'Compacta',
        'set_aero': 'Vidro Aero', 'set_aero_on': 'Ativado', 'set_aero_off': 'Desativado',
        'app_printers': 'Impressoras e scanners', 'app_bluetooth': 'Bluetooth e outros dispositivos',
        'app_scheduler': 'Agendador de Tarefas', 'app_eventviewer': 'Visualizador de Eventos',
        'app_sandbox': 'Área de Trabalho Protegida', 'app_devmgr': 'Gerenciador de Dispositivos',
        'app_diskmgmt': 'Gerenciamento de Discos', 'app_regedit': 'Editor do Registro',
        'app_wt': 'Terminal do Windows', 'app_services': 'Serviços',
        'app_palette': 'Paleta de Comandos', 'app_lighting': 'Iluminação Dinâmica',
        'app_energy': 'Economia de Energia', 'app_studio': 'Efeitos do Studio', 'app_passkeys': 'Chaves de acesso',
        'app_realfiles': 'Arquivos reais', 'app_analyzer': 'Analisador de arquivos',
        'app_texttools': 'Ferramentas de texto', 'app_colorstudio': 'Estúdio de Cores',
        'app_serverfiles': 'Arquivos do servidor',
        'wn28_title': 'Novidades do 28.0',
        'wn_desc28': '28.0 é a Super Full Update: mais aplicativos, mais comandos e acesso somente leitura aos seus arquivos reais.',
        'wn27_title': 'Novidades do 27.0',
        'wn_desc27': '27.0 traz cinco recursos interativos: paleta de comandos, iluminação dinâmica, economia de energia, efeitos do Studio e chaves de acesso.',
        'wn26_title': 'Novidades do 26.0',
        'wn_desc26': '26.0 é uma atualização de interface com hierarquia, materiais e feedback de interação aprimorados.',
        'v28_palette_ph': 'Pesquisar aplicativo ou ação…',
        'v28_files_note': 'Somente leitura · Nada é enviado; apenas o que você seleciona é exibido.',
    },
    'zh-HK': {
        'setup_title': 'Windows 11 安裝程式',
        'btn_next': '下一步', 'btn_back': '上一步', 'btn_repair': '修復電腦',
        'title_lang': 'Windows 11 安裝程式',
        'sub_lang': '選擇要安裝的語言同其他偏好設定。',
        'lbl_lang': '要安裝的語言', 'lbl_time': '時間同貨幣格式', 'lbl_kb': '鍵盤或輸入法',
        'title_key': '啟用 Windows', 'btn_no_key': '我沒有產品金鑰',
        'title_edition': '選擇要安裝的作業系統',
        'ed_pro': 'Windows 11 專業版', 'ed_home': 'Windows 11 家用版',
        'ed_ent': 'Windows 11 企業版', 'ed_edu': 'Windows 11 教育版',
        'help_title': '鍵盤快速鍵', 'help_close': '關閉',
        'app_settings': '設定', 'app_explorer': '檔案總管', 'app_edge': 'Microsoft Edge',
        'app_calc': '計算機', 'app_notepad': '記事本', 'app_photos': '相片',
        'app_store': 'Microsoft Store', 'app_taskmgr': '工作管理員',
        'app_weather': '天氣', 'app_mail': '郵件',
        'set_personal': '個人化', 'set_theme': '主題', 'set_theme_light': '淺色',
        'set_theme_dark': '深色', 'set_accent': '強調色', 'set_wallpaper': '桌布',
        'set_anim': '動畫', 'set_density': '介面密度',
        'set_density_comfortable': '舒適', 'set_density_compact': '緊湊',
        'set_aero': 'Aero 玻璃', 'set_aero_on': '開啟', 'set_aero_off': '關閉',
        'app_printers': '印表機同掃描器', 'app_bluetooth': '藍牙同其他裝置',
        'app_scheduler': '工作排程器', 'app_eventviewer': '事件檢視器',
        'app_sandbox': 'Windows 沙盒', 'app_devmgr': '裝置管理員',
        'app_diskmgmt': '磁碟管理', 'app_regedit': '登錄編輯程式',
        'app_wt': 'Windows 終端機', 'app_services': '服務',
        'app_palette': '命令選擇區', 'app_lighting': '動態照明',
        'app_energy': '節能模式', 'app_studio': '工作室效果', 'app_passkeys': '通行金鑰',
        'app_realfiles': '真實檔案', 'app_analyzer': '檔案分析',
        'app_texttools': '文字工具', 'app_colorstudio': '色彩工作室',
        'app_serverfiles': '伺服器檔案',
        'wn28_title': '28.0 有咩新功能',
        'wn_desc28': '28.0 係 Super Full Update：更多應用程式、更多命令，同埋可以唯讀查看你自己揀嘅真實檔案。',
        'wn27_title': '27.0 有咩新功能',
        'wn_desc27': '27.0 加入五個互動功能：命令選擇區、動態照明、節能模式、工作室效果同通行金鑰。',
        'wn26_title': '26.0 有咩新功能',
        'wn_desc26': '26.0 係 UI Update，重新整理層級、材質同互動回饋。',
        'v28_palette_ph': '搜尋應用程式或動作…',
        'v28_files_note': '唯讀 · 檔案唔會上傳，只顯示你揀嘅內容。',
    },
}

# en-GB：从 en-US 自动转换常见拼写，再叠加少量显式词条。
EN_GB_REPLACEMENTS = [
    ('Color', 'Colour'), ('color', 'colour'), ('Analyzer', 'Analyser'),
    ('analyzer', 'analyser'), ('Analyze', 'Analyse'), ('analyze', 'analyse'),
    ('Center', 'Centre'), ('center', 'centre'), ('Optimizer', 'Optimiser'),
    ('optimizer', 'optimiser'), ('Optimize', 'Optimise'), ('optimize', 'optimise'),
    ('Customize', 'Customise'), ('customize', 'customise'), ('Customized', 'Customised'),
    ('customized', 'customised'), ('Initialize', 'Initialise'), ('initialize', 'initialise'),
    ('Initializing', 'Initialising'), ('initializing', 'initialising'),
]


def apply_en_gb(cur):
    for k, v in list(cur.items()):
        if isinstance(v, str):
            for a, b in EN_GB_REPLACEMENTS:
                v = v.replace(a, b)
            cur[k] = v
    cur.update({
        'setup_title': 'Windows 11 Setup',
        'help_title': 'Keyboard shortcuts',
        'app_settings': 'Settings',
        'set_accent': 'Accent colour',
    })


def read(code):
    path = os.path.join(BASE, code + '.json')
    with io.open(path, 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    path = os.path.join(BASE, code + '.json')
    with io.open(path, 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    for code, base_code in BASE_OF.items():
        cur = dict(read(base_code))
        if code == 'en-GB':
            apply_en_gb(cur)
        ov = OVERRIDES.get(code, {})
        cur.update({k: v for k, v in ov.items() if k in cur})
        # 28.1 发布说明键需要跟随新语言，而不是被 en-US / zh-TW 基线覆盖。
        cur.update({k: v for k, v in V281.get(code, {}).items() if k in cur})
        write(code, cur)

    manifest = [{'code': c, 'label': label} for c, label in LABELS]
    path = os.path.join(BASE, 'index.json')
    with io.open(path, 'w', encoding='utf-8') as f:
        f.write(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    print('index.json', len(manifest))


if __name__ == '__main__':
    apply()
