# -*- coding: utf-8 -*-
"""36.0 Alpha 4 二阶段本地化：六种新语言。"""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

L = {
 'fr-FR': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 JOURS ANNIVERSAIRE','wn_desc36a4':'Édition anniversaire 16 jours : centre anniversaire, thème commémoratif, frise et badges.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'Centre anniversaire','wn36a4_center_d':'Vue d’ensemble, étapes clés, badges et carte à partager.',
  'wn36a4_theme':'Thème anniversaire','wn36a4_theme_d':'Dégradé or et violet sur le bureau, bannière dans le menu Démarrer et confettis au premier lancement.',
  'wn36a4_settings':'Paramètres et diagnostic','wn36a4_settings_d':'Page « Célébration » dans les Paramètres Fluent et contrôle anniversaire au diagnostic.',
  'welcome_body_v36a4':'Installation terminée. 36.0 Alpha 4 : 16 DAYS ANNIVERSARY.',
  'app_anniversary':'Anniversaire 16 jours','set_celebration':'Célébration',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'jours','v36a4_hero_sub':'De la première ligne de code à la version majeure 36 — chaque étape compte.',
  'v36a4_versions':'versions majeures','v36a4_langs':'langues','v36a4_ideas':'idées',
  'v36a4_tab_overview':'Aperçu','v36a4_tab_timeline':'Frise','v36a4_tab_badges':'Badges','v36a4_tab_share':'Partager',
  'v36a4_hl1':'16 jours','v36a4_hl1_d':'Du démarrage du projet à Alpha 4, 16 jours d’itération continue.','v36a4_hl2':'36 versions majeures','v36a4_hl2_d':'De 22.0 à 36.0, la ligne de fonctionnalités a continué.',
  'v36a4_hl3':'11 langues','v36a4_hl3_d':'Des packs de langues couvrant les principaux usages.','v36a4_hl4':'Projet séparé','v36a4_hl4_d':'Winexplore existe comme code base indépendante.',
  'v36a4_m1':'Démarrage du projet','v36a4_m1_d':'Premier shell, flux d’installation et expérience bureau.','v36a4_m2':'Comportement réel du shell','v36a4_m2_d':'Menu contextuel, ancrage et interactions des fenêtres améliorés.',
  'v36a4_m3':'Réécriture des Paramètres Fluent','v36a4_m3_d':'Paramètres entièrement réécrits avec thèmes clair/sombre et application immédiate.','v36a4_m4':'34.0 Release','v36a4_m4_d':'Gestion des disques renforcée, Centre de contrôle et Hub de version.',
  'v36a4_m5':'35.0 Productivité','v36a4_m5_d':'Assistant, presse-papiers, notifications, concentration et notes.','v36a4_m6':'36.0 Multitâche et anniversaire','v36a4_m6_d':'Espaces, Snap Lab, Courrier et Notifications 2.0, et les 16 jours.',
  'v36a4_b1':'16 jours','v36a4_b2':'36 versions','v36a4_b3':'11 langues','v36a4_b4':'Suite infinie',
  'v36a4_share_d':'Copiez la carte anniversaire ci-dessous et partagez ces 16 jours.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 jours / 36 versions majeures / 11 langues / suite infinie.\nMerci d’être là.',
  'v36a4_copy':'Copier la carte','v36a4_confetti':'Confettis','v36a4_copied':'Copié dans le presse-papiers',
  'v36a4_set_theme':'Thème anniversaire','v36a4_set_theme_d':'Afficher les visuels des 16 jours sur le bureau et le Démarrer.','v36a4_set_confetti':'Confettis au premier lancement','v36a4_set_confetti_d':'Afficher les confettis à la première entrée.',
  'v36a4_link_d':'Ouvrir le centre anniversaire 16 jours.','v36a4_banner_sub':'Ouvrir le centre pour voir les étapes','v36a4_c':'Centre anniversaire'},
 'de-DE': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 TAGE JUBILÄUM','wn_desc36a4':'Jubiläumsausgabe: Jubiläumscenter, Gedenkdesign, Timeline und Abzeichen.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'Jubiläumscenter','wn36a4_center_d':'Überblick, Meilensteine, Abzeichen und teilbare Karte.',
  'wn36a4_theme':'Jubiläumsdesign','wn36a4_theme_d':'Gold-violetter Desktop-Verlauf, Startmenü-Banner und Konfetti beim ersten Start.',
  'wn36a4_settings':'Einstellungen & Diagnose','wn36a4_settings_d':'Seite „Feiern“ in den Fluent-Einstellungen und Jubiläumsprüfung in der Diagnose.',
  'welcome_body_v36a4':'Installation abgeschlossen. 36.0 Alpha 4: 16 DAYS ANNIVERSARY.',
  'app_anniversary':'16-Tage-Jubiläum','set_celebration':'Feiern',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'Tage','v36a4_hero_sub':'Von der ersten Codezeile bis Version 36 — jeder Schritt zählt.',
  'v36a4_versions':'Großversionen','v36a4_langs':'Sprachen','v36a4_ideas':'Ideen',
  'v36a4_tab_overview':'Überblick','v36a4_tab_timeline':'Zeitlinie','v36a4_tab_badges':'Abzeichen','v36a4_tab_share':'Teilen',
  'v36a4_hl1':'16 Tage','v36a4_hl1_d':'Vom Projektstart bis Alpha 4: 16 Tage kontinuierliche Iteration.','v36a4_hl2':'36 Großversionen','v36a4_hl2_d':'Von 22.0 bis 36.0 ging die Funktionslinie weiter.',
  'v36a4_hl3':'11 Sprachen','v36a4_hl3_d':'Sprachpakete für die wichtigsten Szenarien.','v36a4_hl4':'Eigenständiges Projekt','v36a4_hl4_d':'Winexplore existiert als eigene Codebasis.',
  'v36a4_m1':'Projektstart','v36a4_m1_d':'Erste Shell, Installationsablauf und Desktop-Erlebnis.','v36a4_m2':'Echtes Shell-Verhalten','v36a4_m2_d':'Kontextmenü, Snap-Layouts und Fensterinteraktionen verbessert.',
  'v36a4_m3':'Fluent-Einstellungen neu geschrieben','v36a4_m3_d':'Einstellungen komplett überarbeitet mit hell/dunkel und sofortiger Anwendung.','v36a4_m4':'34.0 Release','v36a4_m4_d':'Datenträgerverwaltung verbessert, Kontrollcenter und Release-Hub.',
  'v36a4_m5':'35.0 Produktivität','v36a4_m5_d':'Assistent, Zwischenablage, Benachrichtigungen, Fokus und Notizen.','v36a4_m6':'36.0 Multitasking & Jubiläum','v36a4_m6_d':'Arbeitsbereiche, Snap Lab, Mail/Benachrichtigungen 2.0 und 16 Tage.',
  'v36a4_b1':'16 Tage stark','v36a4_b2':'36 Großversionen','v36a4_b3':'11 Sprachen','v36a4_b4':'Unendlich weiter',
  'v36a4_share_d':'Kopieren Sie die Jubiläumskarte und teilen Sie diese 16 Tage.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 Tage / 36 Großversionen / 11 Sprachen / unendlich weiter.\nDanke fürs Dabei-Sein.',
  'v36a4_copy':'Karte kopieren','v36a4_confetti':'Konfetti','v36a4_copied':'In die Zwischenablage kopiert',
  'v36a4_set_theme':'Jubiläumsdesign','v36a4_set_theme_d':'16-Tage-Visuals auf Desktop und Startmenü anzeigen.','v36a4_set_confetti':'Konfetti beim ersten Start','v36a4_set_confetti_d':'Beim ersten Eintritt Konfetti anzeigen.',
  'v36a4_link_d':'Jubiläumscenter öffnen.','v36a4_banner_sub':'Meilensteine im Jubiläumscenter ansehen','v36a4_c':'Jubiläumscenter'},
 'es-ES': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DÍAS DE ANIVERSARIO','wn_desc36a4':'Edición conmemorativa: centro de aniversario, tema especial, cronología e insignias.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'Centro de aniversario','wn36a4_center_d':'Resumen, hitos, insignias y tarjeta para compartir.',
  'wn36a4_theme':'Tema conmemorativo','wn36a4_theme_d':'Degradado dorado y violeta, banner en Inicio y confeti en el primer arranque.',
  'wn36a4_settings':'Ajustes y diagnóstico','wn36a4_settings_d':'Página «Celebración» en Ajustes Fluent y comprobación en el diagnóstico.',
  'welcome_body_v36a4':'Instalación completada. 36.0 Alpha 4: 16 DAYS ANNIVERSARY.',
  'app_anniversary':'Aniversario de 16 días','set_celebration':'Celebración',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'días','v36a4_hero_sub':'Desde la primera línea de código hasta la versión 36 — cada paso cuenta.',
  'v36a4_versions':'versiones mayores','v36a4_langs':'idiomas','v36a4_ideas':'ideas',
  'v36a4_tab_overview':'Resumen','v36a4_tab_timeline':'Cronología','v36a4_tab_badges':'Insignias','v36a4_tab_share':'Compartir',
  'v36a4_hl1':'16 días','v36a4_hl1_d':'Del inicio del proyecto a Alpha 4: 16 días de iteración continua.','v36a4_hl2':'36 versiones mayores','v36a4_hl2_d':'De 22.0 a 36.0, la línea de funciones siguió avanzando.',
  'v36a4_hl3':'11 idiomas','v36a4_hl3_d':'Paquetes de idioma para los escenarios principales.','v36a4_hl4':'Proyecto independiente','v36a4_hl4_d':'Winexplore existe como base de código propia.',
  'v36a4_m1':'Inicio del proyecto','v36a4_m1_d':'Primer shell, flujo de instalación y experiencia de escritorio.','v36a4_m2':'Comportamiento real del shell','v36a4_m2_d':'Menú contextual, diseños de ajuste e interacción de ventanas mejorados.',
  'v36a4_m3':'Reescritura de Ajustes Fluent','v36a4_m3_d':'Ajustes reescritos por completo con temas claro/oscuro y aplicación inmediata.','v36a4_m4':'34.0 Release','v36a4_m4_d':'Administración de discos mejorada, Centro de control y Centro de versiones.',
  'v36a4_m5':'35.0 Productividad','v36a4_m5_d':'Asistente, portapapeles, notificaciones, concentración y notas.','v36a4_m6':'36.0 Multitarea y aniversario','v36a4_m6_d':'Espacios, Snap Lab, Correo y Notificaciones 2.0, y los 16 días.',
  'v36a4_b1':'16 días','v36a4_b2':'36 versiones','v36a4_b3':'11 idiomas','v36a4_b4':'Sigue adelante',
  'v36a4_share_d':'Copia la tarjeta conmemorativa y comparte estos 16 días.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 días / 36 versiones mayores / 11 idiomas / sigue adelante.\nGracias por acompañar.',
  'v36a4_copy':'Copiar tarjeta','v36a4_confetti':'Confeti','v36a4_copied':'Copiado al portapapeles',
  'v36a4_set_theme':'Tema conmemorativo','v36a4_set_theme_d':'Mostrar los visuals de los 16 días en escritorio e Inicio.','v36a4_set_confetti':'Confeti en el primer arranque','v36a4_set_confetti_d':'Mostrar confeti en la primera entrada.',
  'v36a4_link_d':'Abrir el centro de aniversario de 16 días.','v36a4_banner_sub':'Ver hitos en el centro de aniversario','v36a4_c':'Centro de aniversario'},
 'pt-BR': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DIAS DE ANIVERSÁRIO','wn_desc36a4':'Edição comemorativa: central de aniversário, tema especial, linha do tempo e medalhas.',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'Central de aniversário','wn36a4_center_d':'Visão geral, marcos, medalhas e cartão para compartilhar.',
  'wn36a4_theme':'Tema comemorativo','wn36a4_theme_d':'Gradiente dourado e violeta, banner no Início e confete no primeiro início.',
  'wn36a4_settings':'Configurações e diagnóstico','wn36a4_settings_d':'Página Celebração nas Configurações Fluent e checagem no diagnóstico.',
  'welcome_body_v36a4':'Instalação concluída. 36.0 Alpha 4: 16 DAYS ANNIVERSARY.',
  'app_anniversary':'Aniversário de 16 dias','set_celebration':'Celebração',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'dias','v36a4_hero_sub':'Da primeira linha de código à versão 36 — cada passo conta.',
  'v36a4_versions':'versões principais','v36a4_langs':'idiomas','v36a4_ideas':'ideias',
  'v36a4_tab_overview':'Visão geral','v36a4_tab_timeline':'Linha do tempo','v36a4_tab_badges':'Medalhas','v36a4_tab_share':'Compartilhar',
  'v36a4_hl1':'16 dias','v36a4_hl1_d':'Do início do projeto ao Alpha 4, 16 dias de iteração contínua.','v36a4_hl2':'36 versões principais','v36a4_hl2_d':'De 22.0 a 36.0, a linha de recursos continuou.',
  'v36a4_hl3':'11 idiomas','v36a4_hl3_d':'Pacotes de idioma para os principais cenários.','v36a4_hl4':'Projeto separado','v36a4_hl4_d':'Winexplore existe como base de código independente.',
  'v36a4_m1':'Início do projeto','v36a4_m1_d':'Primeiro shell, fluxo de instalação e experiência desktop.','v36a4_m2':'Comportamento real do shell','v36a4_m2_d':'Menu de contexto, layouts de encaixe e interação de janelas aprimorados.',
  'v36a4_m3':'Reescrita das Configurações Fluent','v36a4_m3_d':'Configurações reescritas por completo com temas claro/escuro e aplicação imediata.','v36a4_m4':'34.0 Release','v36a4_m4_d':'Gerenciamento de disco reforçado, Centro de Controle e Hub de Versão.',
  'v36a4_m5':'35.0 Produtividade','v36a4_m5_d':'Assistente, área de transferência, notificações, foco e notas.','v36a4_m6':'36.0 Multitarefa e aniversário','v36a4_m6_d':'Workspaces, Snap Lab, Email e Notificações 2.0, e os 16 dias.',
  'v36a4_b1':'16 dias','v36a4_b2':'36 versões','v36a4_b3':'11 idiomas','v36a4_b4':'Infinito adiante',
  'v36a4_share_d':'Copie o cartão comemorativo e compartilhe estes 16 dias.','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 dias / 36 versões principais / 11 idiomas / infinito adiante.\nObrigado por estar aqui.',
  'v36a4_copy':'Copiar cartão','v36a4_confetti':'Confete','v36a4_copied':'Copiado para a área de transferência',
  'v36a4_set_theme':'Tema comemorativo','v36a4_set_theme_d':'Mostrar os visuais dos 16 dias no desktop e no Início.','v36a4_set_confetti':'Confete no primeiro início','v36a4_set_confetti_d':'Mostrar confete na primeira entrada.',
  'v36a4_link_d':'Abrir a central de aniversário de 16 dias.','v36a4_banner_sub':'Ver marcos na central de aniversário','v36a4_c':'Central de aniversário'},
 'zh-HK': {
  'version_v36a4':'36.0 α4 · 16D','wn36a4_title':'36.0 Alpha 4 — 16 DAYS ANNIVERSARY','wn_desc36a4':'16 天紀念版：週年中心、紀念主題、里程碑時間線同成就勳章。',
  'wn_v36a4':'16 DAYS ANNIVERSARY','wn36a4_center':'週年中心','wn36a4_center_d':'概覽、里程碑、成就勳章同可複製嘅紀念卡片。',
  'wn36a4_theme':'紀念主題','wn36a4_theme_d':'桌面加入金色同紫色週年漸層，開始功能表顯示紀念橫幅，首次啟動有彩紙效果。',
  'wn36a4_settings':'設定與診斷','wn36a4_settings_d':'Fluent 設定新增「慶祝」頁；診斷中心加入週年中心檢查。',
  'welcome_body_v36a4':'安裝已完成。36.0 Alpha 4：16 天紀念版。',
  'app_anniversary':'16 天週年中心','set_celebration':'慶祝',
  'v36a4_kicker':'16 DAYS ANNIVERSARY','v36a4_days':'天','v36a4_hero_sub':'由第一行程式碼到第 36 個大版本，每一步都算數。',
  'v36a4_versions':'個大版本','v36a4_langs':'種語言','v36a4_ideas':'個想法',
  'v36a4_tab_overview':'概覽','v36a4_tab_timeline':'時間線','v36a4_tab_badges':'成就','v36a4_tab_share':'分享',
  'v36a4_hl1':'16 天','v36a4_hl1_d':'由專案啟動到 Alpha 4，連續迭代 16 天。','v36a4_hl2':'36 個大版本','v36a4_hl2_d':'由 22.0 到 36.0，功能線持續推進。',
  'v36a4_hl3':'11 種語言','v36a4_hl3_d':'介面語言包涵蓋主要使用場景。','v36a4_hl4':'獨立專案','v36a4_hl4_d':'Winexplore 作為全新程式碼庫獨立存在。',
  'v36a4_m1':'專案啟動','v36a4_m1_d':'第一版外殼、安裝流程同桌面體驗落地。','v36a4_m2':'真實外殼行為','v36a4_m2_d':'右鍵選單、貼靠配置同視窗互動增強。',
  'v36a4_m3':'Fluent 設定重寫','v36a4_m3_d':'設定頁完全重寫，加入明暗主題同即時生效。','v36a4_m4':'34.0 正式版','v36a4_m4_d':'磁碟管理加強，新增控制中心同版本中心。',
  'v36a4_m5':'35.0 智慧與效率','v36a4_m5_d':'助理、剪貼簿、通知、專注同便箋上線。','v36a4_m6':'36.0 多工紀念版','v36a4_m6_d':'工作區、貼靠實驗室、郵件與通知 2.0，以及 16 天紀念。',
  'v36a4_b1':'連續 16 天','v36a4_b2':'36 個大版本','v36a4_b3':'11 種語言','v36a4_b4':'無限後續',
  'v36a4_share_d':'複製下面嘅紀念卡片，分享這 16 天嘅成果。','v36a4_share_text':'Winexplore 36.0 Alpha 4 · 16 DAYS ANNIVERSARY\n16 天 / 36 個大版本 / 11 種語言 / 無限後續。\n多謝一路同行。',
  'v36a4_copy':'複製紀念卡片','v36a4_confetti':'放彩紙','v36a4_copied':'已複製到剪貼簿',
  'v36a4_set_theme':'週年紀念主題','v36a4_set_theme_d':'桌面同開始功能表顯示 16 天紀念視覺。','v36a4_set_confetti':'首次啟動彩紙','v36a4_set_confetti_d':'首次進入時顯示慶祝彩紙。',
  'v36a4_link_d':'開啟 16 天週年中心。','v36a4_banner_sub':'開啟週年中心查看里程碑','v36a4_c':'週年中心'}
}


def read(code):
    with io.open(os.path.join(BASE, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def write(code, data):
    with io.open(os.path.join(BASE, code + '.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=2))
    print(code, len(data))


def apply():
    from add_v36a4_locales import KEYS
    cur = read('en-GB')
    cur.update({k: v for k, v in KEYS['en-US'].items() if k in cur})
    write('en-GB', cur)
    for code in L:
        cur = read(code)
        cur.update({k: v for k, v in L[code].items() if k in cur})
        write(code, cur)


if __name__ == '__main__':
    apply()
