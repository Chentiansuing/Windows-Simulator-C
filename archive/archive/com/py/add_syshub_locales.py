# -*- coding: utf-8 -*-
"""System Center locale patch for 26350.0124 Danger Update — 11 languages."""
import json, io, os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

KEYS = {
    "zh-CN": {
        "app_systemhub": "系统中心",
        "vsh_group_mail": "邮件与通知", "vsh_group_control": "控制与安全",
        "vsh_group_system": "系统与诊断", "vsh_group_connect": "连接与设备",
        "vsh_group_studio": "工作室与频道",
        "vsh_hint": "所有中心汇聚于此。点击任意项目打开对应应用，原有功能完整保留。",
        "vsh_count": "{n} 个应用", "vsh_open": "打开", "vsh_danger": "危险更新 · 合并入口",
        "vsh_empty": "没有可用的中心应用", "vsh_back": "返回系统中心",
        "wn_syshub": "系统中心", "wn_syshub_d": "把散落在各版本的邮件、通知、控制、版本、诊断与设备中心汇入统一入口，点击直达原应用，功能完整保留。"
    },
    "en-US": {
        "app_systemhub": "System Center",
        "vsh_group_mail": "Mail & Notifications", "vsh_group_control": "Control & Security",
        "vsh_group_system": "System & Diagnostics", "vsh_group_connect": "Connectivity & Devices",
        "vsh_group_studio": "Studio & Channels",
        "vsh_hint": "Every center in one place. Click any entry to open the original app; all features are preserved.",
        "vsh_count": "{n} apps", "vsh_open": "Open", "vsh_danger": "Danger Update · Unified entry",
        "vsh_empty": "No center apps available", "vsh_back": "Back to System Center",
        "wn_syshub": "System Center", "wn_syshub_d": "All mail, notification, control, release, diagnostics and device centers from every release are gathered into one entry point."
    },
    "zh-TW": {
        "app_systemhub": "系統中心",
        "vsh_group_mail": "郵件與通知", "vsh_group_control": "控制與安全",
        "vsh_group_system": "系統與診斷", "vsh_group_connect": "連線與裝置",
        "vsh_group_studio": "工作室與頻道",
        "vsh_hint": "所有中心合集於此。點擊任一項目開啟對應應用程式，原有功能完整保留。",
        "vsh_count": "{n} 個應用程式", "vsh_open": "開啟", "vsh_danger": "危險更新 · 合併入口",
        "vsh_empty": "沒有可用的中心應用程式", "vsh_back": "返回系統中心",
        "wn_syshub": "系統中心", "wn_syshub_d": "將各版本的郵件、通知、控制、版本、診斷與裝置中心彙整為統一入口。"
    },
    "ja-JP": {
        "app_systemhub": "システム センター",
        "vsh_group_mail": "メールと通知", "vsh_group_control": "制御とセキュリティ",
        "vsh_group_system": "システムと診断", "vsh_group_connect": "接続とデバイス",
        "vsh_group_studio": "スタジオとチャンネル",
        "vsh_hint": "すべてのセンターをここに集約しました。項目をクリックすると元のアプリが開きます。",
        "vsh_count": "{n} 個のアプリ", "vsh_open": "開く", "vsh_danger": "危険な更新 · 統合エントリ",
        "vsh_empty": "利用可能なセンター アプリがありません", "vsh_back": "システム センターに戻る",
        "wn_syshub": "システム センター", "wn_syshub_d": "各バージョンのメール、通知、制御、リリース、診断、デバイス センターを 1 つの入口に統合しました。"
    },
    "ko-KR": {
        "app_systemhub": "시스템 센터",
        "vsh_group_mail": "메일 및 알림", "vsh_group_control": "제어 및 보안",
        "vsh_group_system": "시스템 및 진단", "vsh_group_connect": "연결 및 장치",
        "vsh_group_studio": "스튜디오 및 채널",
        "vsh_hint": "모든 센터가 여기에 모였습니다. 항목을 클릭하면 원래 앱이 열립니다.",
        "vsh_count": "{n}개 앱", "vsh_open": "열기", "vsh_danger": "위험 업데이트 · 통합 진입점",
        "vsh_empty": "사용 가능한 센터 앱이 없습니다", "vsh_back": "시스템 센터로 돌아가기",
        "wn_syshub": "시스템 센터", "wn_syshub_d": "모든 버전의 메일, 알림, 제어, 릴리스, 진단, 장치 센터를 하나의 진입점으로 통합했습니다."
    },
    "de-DE": {
        "app_systemhub": "Systemcenter",
        "vsh_group_mail": "Mail & Benachrichtigungen", "vsh_group_control": "Steuerung & Sicherheit",
        "vsh_group_system": "System & Diagnose", "vsh_group_connect": "Verbindung & Geräte",
        "vsh_group_studio": "Studio & Kanäle",
        "vsh_hint": "Alle Center an einem Ort. Klicken öffnet die ursprüngliche App.",
        "vsh_count": "{n} Apps", "vsh_open": "Öffnen", "vsh_danger": "Gefährliches Update · Vereinheitlichter Einstieg",
        "vsh_empty": "Keine Center-Apps verfügbar", "vsh_back": "Zurück zum Systemcenter",
        "wn_syshub": "Systemcenter", "wn_syshub_d": "Alle Mail-, Benachrichtigungs-, Steuerungs-, Release-, Diagnose- und Gerätecenter aus allen Versionen sind an einem Ort."
    },
    "fr-FR": {
        "app_systemhub": "Centre système",
        "vsh_group_mail": "Mail et notifications", "vsh_group_control": "Contrôle et sécurité",
        "vsh_group_system": "Système et diagnostics", "vsh_group_connect": "Connexions et appareils",
        "vsh_group_studio": "Studio et canaux",
        "vsh_hint": "Tous les centres réunis ici. Cliquez pour ouvrir l'application d'origine.",
        "vsh_count": "{n} applications", "vsh_open": "Ouvrir", "vsh_danger": "Mise à jour dangereuse · Entrée unifiée",
        "vsh_empty": "Aucune application centre disponible", "vsh_back": "Retour au centre système",
        "wn_syshub": "Centre système", "wn_syshub_d": "Tous les centres mail, notification, contrôle, version, diagnostic et appareil sont réunis en une seule entrée."
    },
    "es-ES": {
        "app_systemhub": "Centro del sistema",
        "vsh_group_mail": "Correo y notificaciones", "vsh_group_control": "Control y seguridad",
        "vsh_group_system": "Sistema y diagnóstico", "vsh_group_connect": "Conexiones y dispositivos",
        "vsh_group_studio": "Estudio y canales",
        "vsh_hint": "Todos los centros en un lugar. Haz clic para abrir la aplicación original.",
        "vsh_count": "{n} aplicaciones", "vsh_open": "Abrir", "vsh_danger": "Actualización peligrosa · Entrada unificada",
        "vsh_empty": "No hay aplicaciones de centro disponibles", "vsh_back": "Volver al centro del sistema",
        "wn_syshub": "Centro del sistema", "wn_syshub_d": "Todos los centros de correo, notificación, control, versión, diagnóstico y dispositivo se reunieron en una sola entrada."
    },
    "pt-BR": {
        "app_systemhub": "Centro do sistema",
        "vsh_group_mail": "E-mail e notificações", "vsh_group_control": "Controle e segurança",
        "vsh_group_system": "Sistema e diagnóstico", "vsh_group_connect": "Conexões e dispositivos",
        "vsh_group_studio": "Estúdio e canais",
        "vsh_hint": "Todos os centros em um só lugar. Clique para abrir o aplicativo original.",
        "vsh_count": "{n} aplicativos", "vsh_open": "Abrir", "vsh_danger": "Atualização perigosa · Entrada unificada",
        "vsh_empty": "Nenhum aplicativo de centro disponível", "vsh_back": "Voltar ao centro do sistema",
        "wn_syshub": "Centro do sistema", "wn_syshub_d": "Todos os centros de e-mail, notificação, controle, versão, diagnóstico e dispositivo foram reunidos em uma única entrada."
    },
    "en-GB": {
        "app_systemhub": "System Centre",
        "vsh_group_mail": "Mail & Notifications", "vsh_group_control": "Control & Security",
        "vsh_group_system": "System & Diagnostics", "vsh_group_connect": "Connectivity & Devices",
        "vsh_group_studio": "Studio & Channels",
        "vsh_hint": "Every centre in one place. Click an entry to open the original app; all features are preserved.",
        "vsh_count": "{n} apps", "vsh_open": "Open", "vsh_danger": "Dangerous Update · Unified entry",
        "vsh_empty": "No centre apps available", "vsh_back": "Back to System Centre",
        "wn_syshub": "System Centre", "wn_syshub_d": "All mail, notification, control, release, diagnostics and device centres from every release are gathered into one entry point."
    },
    "zh-HK": {
        "app_systemhub": "系統中心",
        "vsh_group_mail": "郵件與通知", "vsh_group_control": "控制與安全",
        "vsh_group_system": "系統與診斷", "vsh_group_connect": "連線與裝置",
        "vsh_group_studio": "工作室與頻道",
        "vsh_hint": "所有中心匯聚於此。點擊任何項目開啟對應應用程式，原有功能完整保留。",
        "vsh_count": "{n} 個應用程式", "vsh_open": "開啟", "vsh_danger": "危險更新 · 合併入口",
        "vsh_empty": "沒有可用的中心應用程式", "vsh_back": "返回系統中心",
        "wn_syshub": "系統中心", "wn_syshub_d": "把各版本的郵件、通知、控制、版本、診斷與裝置中心匯入統一入口。"
    }
}

LANGS = ["zh-CN", "zh-TW", "en-US", "en-GB", "ja-JP", "ko-KR", "de-DE", "fr-FR", "es-ES", "pt-BR", "zh-HK"]

def apply():
    for code in LANGS:
        path = os.path.join(BASE, code + '.json')
        if not os.path.isfile(path):
            continue
        with io.open(path, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(KEYS.get(code, KEYS['en-US']))
        with io.open(path, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))

if __name__ == '__main__':
    apply()
