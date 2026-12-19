# -*- coding: utf-8 -*-
"""Tester 26310.4123 二阶段本地化（6 语言）。

键集合直接复用一阶段脚本的 KEY_LIST / KEYS，保证 11 个语言包键数完全一致。
未单独翻译的短标签沿用英文基准（与既有 2102 / 3105 版本做法一致）。
"""
import io
import json
import os

from add_tester4123_locales import KEYS, KEY_LIST

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

LOCAL = {
    'en-GB': {
        'wn_desc4123': 'Connectivity and user interface upgrade, major performance update, and a huge Debugging API expansion.',
        'c4_optimize': 'Optimise',
        'c4_app_conn': 'Connectivity Hub', 'c4_app_perf': 'Performance Centre',
        'set_tester4123': '4123 mega update',
    },
    'fr-FR': {
        'wn4123_title': 'Tester 26310.4123 — Mise à jour majeure',
        'wn_desc4123': 'Connexion et interface utilisateur améliorées, mise à jour majeure des performances et énorme extension de l’API de débogage.',
        'wn_v4123': 'CONNEXIVITÉ · INTERFACE · PERFORMANCE · API DE DÉBOGAGE',
        'wn4123_conn': 'Centre de connexivité', 'wn4123_ui': 'Interface améliorée',
        'wn4123_perf': 'Mise à jour des performances', 'wn4123_api': 'Extension de l’API de débogage',
        'wn4123_stats': 'Envergure de la version', 'wn4123_note': 'Remarques',
        'welcome_body_4123': 'Installation terminée. Windows Simulator Tester 26310.4123 — mise à jour majeure.',
        'c4_app_conn': 'Centre de connexivité', 'c4_app_perf': 'Centre de performance',
        'c4_app_api': 'API de débogage', 'set_tester4123': 'Mise à jour majeure 4123',
        'c4_online': 'En ligne', 'c4_offline': 'Hors ligne', 'c4_refresh': 'Actualiser',
        'c4_diag': 'Diagnostiquer', 'c4_run': 'Exécuter', 'c4_clear': 'Effacer',
        'c4_report': 'Rapport', 'c4_benchmark': 'Repère',
        'c4_g_connection': 'Connexivité', 'c4_g_ui': 'Interface', 'c4_g_perf': 'Performance',
        'c4_g_debug': 'Débogage', 'c4_g_file': 'Fichier', 'c4_g_build': 'Génération',
    },
    'de-DE': {
        'wn4123_title': 'Tester 26310.4123 — Großes Update',
        'wn_desc4123': 'Verbindungs- und Oberflächen-Upgrade, großes Performance-Update und eine massive Erweiterung der Debugging-API.',
        'wn_v4123': 'VERBINDUNG · OBERFLÄCHE · LEISTUNG · DEBUGGING-API',
        'wn4123_conn': 'Verbindungszentrum', 'wn4123_ui': 'Oberflächen-Upgrade',
        'wn4123_perf': 'Großes Performance-Update', 'wn4123_api': 'Debugging-API-Erweiterung',
        'wn4123_stats': 'Umfang des Builds', 'wn4123_note': 'Hinweise',
        'welcome_body_4123': 'Installation abgeschlossen. Windows Simulator Tester 26310.4123 — großes Update.',
        'c4_app_conn': 'Verbindungszentrum', 'c4_app_perf': 'Leistungszentrum',
        'c4_app_api': 'Debugging-API', 'set_tester4123': 'Großes Update 4123',
        'c4_online': 'Online', 'c4_offline': 'Offline', 'c4_refresh': 'Aktualisieren',
        'c4_diag': 'Diagnose', 'c4_run': 'Ausführen', 'c4_clear': 'Löschen',
        'c4_report': 'Bericht', 'c4_benchmark': 'Benchmark',
        'c4_g_connection': 'Verbindung', 'c4_g_ui': 'Oberfläche', 'c4_g_perf': 'Leistung',
        'c4_g_debug': 'Debug', 'c4_g_file': 'Datei', 'c4_g_build': 'Build',
    },
    'es-ES': {
        'wn4123_title': 'Tester 26310.4123 — Actualización importante',
        'wn_desc4123': 'Mejora de conectividad e interfaz, gran actualización de rendimiento y una enorme ampliación de la API de depuración.',
        'wn_v4123': 'CONECTIVIDAD · INTERFAZ · RENDIMIENTO · API DE DEPURACIÓN',
        'wn4123_conn': 'Centro de conectividad', 'wn4123_ui': 'Mejora de interfaz',
        'wn4123_perf': 'Gran actualización de rendimiento', 'wn4123_api': 'Ampliación de la API de depuración',
        'wn4123_stats': 'Escala de la compilación', 'wn4123_note': 'Notas',
        'welcome_body_4123': 'Instalación completada. Windows Simulator Tester 26310.4123 — actualización importante.',
        'c4_app_conn': 'Centro de conectividad', 'c4_app_perf': 'Centro de rendimiento',
        'c4_app_api': 'API de depuración', 'set_tester4123': 'Actualización 4123',
        'c4_online': 'En línea', 'c4_offline': 'Sin conexión', 'c4_refresh': 'Actualizar',
        'c4_diag': 'Diagnosticar', 'c4_run': 'Ejecutar', 'c4_clear': 'Borrar',
        'c4_report': 'Informe', 'c4_benchmark': 'Prueba',
        'c4_g_connection': 'Conectividad', 'c4_g_ui': 'Interfaz', 'c4_g_perf': 'Rendimiento',
        'c4_g_debug': 'Depuración', 'c4_g_file': 'Archivo', 'c4_g_build': 'Compilación',
    },
    'pt-BR': {
        'wn4123_title': 'Tester 26310.4123 — Atualização importante',
        'wn_desc4123': 'Atualização de conectividade e interface, grande atualização de desempenho e uma enorme expansão da API de depuração.',
        'wn_v4123': 'CONECTIVIDADE · INTERFACE · DESEMPENHO · API DE DEPURAÇÃO',
        'wn4123_conn': 'Central de conectividade', 'wn4123_ui': 'Interface aprimorada',
        'wn4123_perf': 'Grande atualização de desempenho', 'wn4123_api': 'Expansão da API de depuração',
        'wn4123_stats': 'Escala da versão', 'wn4123_note': 'Observações',
        'welcome_body_4123': 'Instalação concluída. Windows Simulator Tester 26310.4123 — atualização importante.',
        'c4_app_conn': 'Central de conectividade', 'c4_app_perf': 'Central de desempenho',
        'c4_app_api': 'API de depuração', 'set_tester4123': 'Atualização 4123',
        'c4_online': 'Online', 'c4_offline': 'Offline', 'c4_refresh': 'Atualizar',
        'c4_diag': 'Diagnosticar', 'c4_run': 'Executar', 'c4_clear': 'Limpar',
        'c4_report': 'Relatório', 'c4_benchmark': 'Benchmark',
        'c4_g_connection': 'Conectividade', 'c4_g_ui': 'Interface', 'c4_g_perf': 'Desempenho',
        'c4_g_debug': 'Depuração', 'c4_g_file': 'Arquivo', 'c4_g_build': 'Compilação',
    },
    'zh-HK': {
        'wn4123_title': 'Tester 26310.4123 特大更新',
        'wn_desc4123': '連線與使用者介面大升級、效能大更新、Debugging API 特大更新。',
        'wn_v4123': '連線 · 介面 · 效能 · 偵錯 API',
        'c4_app_conn': '連線中心', 'c4_app_perf': '效能中心',
        'c4_app_api': 'Debugging API', 'set_tester4123': '4123 特大更新',
        'c4_online': '線上', 'c4_offline': '離線', 'c4_refresh': '重新整理',
        'c4_diag': '診斷', 'c4_run': '執行', 'c4_clear': '清除',
        'c4_g_connection': '連線', 'c4_g_ui': '介面', 'c4_g_perf': '效能',
        'c4_g_debug': '偵錯', 'c4_g_file': '檔案', 'c4_g_build': '組建',
    },
}


def build():
    data = {}
    for code in ['en-GB', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
        d = dict(KEYS['en-US'] if code != 'zh-HK' else KEYS['zh-TW'])
        d.update(LOCAL[code])
        assert set(d.keys()) == set(KEY_LIST), '二阶段语言包键集合不一致: ' + code
        data[code] = d
    return data


def apply():
    for code, pack in build().items():
        p = os.path.join(BASE, code + '.json')
        if not os.path.isfile(p):
            continue
        with io.open(p, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(pack)
        with io.open(p, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
