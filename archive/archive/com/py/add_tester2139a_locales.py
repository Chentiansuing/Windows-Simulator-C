# -*- coding: utf-8 -*-
"""Tester 26330.2139a — 11-language locale patch (bridge, local run, disk search)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn2139a_title': 'Tester 26330.2139a — Bridge, Local Runtime & Search',
    'wn_desc2139a': 'A real localhost bridge to the internet, a local command runtime, real disk search, and repairs to damaged syntax in core files.',
    'wn_v2139a': 'NETWORK BRIDGE · LOCAL RUN · DISK SEARCH · SYNTAX REPAIR · 14 FLAGS',
    'wn2139a_bridge': 'Bridge Network Center',
    'wn2139a_bridge_d': 'Real DNS and proxy status, whitelisted HTTP requests through the localhost bridge, no browser CORS blocking.',
    'wn2139a_run': 'Local Runtime',
    'wn2139a_run_d': 'Whitelisted read-only commands executed by the local server: ver, systeminfo, ipconfig, python, node, git and more.',
    'wn2139a_search': 'Local Search',
    'wn2139a_search_d': 'Real filesystem search by filename or text content inside allowed directories — this is not the Bang index.',
    'wn2139a_repair': 'Syntax repairs',
    'wn2139a_repair_d': 'Restored missing imports in serve.py, fixed project.json key typos, rebuilt the debugger batch control flow and recovered damaged strings.',
    'wn2139a_flags': '14 feature flags',
    'wn2139a_flags_d': 'Four groups, all ON by default; bridge, runtime, search and hub. Older builds remain compatible.',
    'welcome_body_2139a': 'Setup is complete. Windows Simulator Tester 26330.2139a adds the network bridge, local runtime and disk search.',
    'app_bridgehub': 'Bridge Network', 'app_localrun': 'Local Runtime',
    'app_localsearch': 'Local Search', 'app_bridgeoverview': 'Bridge Overview',
    'set_bridgehub': 'Bridge Network', 'set_localrun': 'Local Runtime',
    'set_localsearch': 'Local Search', 'set_bridgeoverview': 'Bridge Overview',
    'v2139a_link_bridgehub': 'Open Bridge Network', 'v2139a_link_localrun': 'Open Local Runtime',
    'v2139a_link_localsearch': 'Open Local Search', 'v2139a_link_bridgeoverview': 'Open the bridge overview',
    'v2139a_bridge_note': 'All requests go through the local server at 127.0.0.1 with a host whitelist and timeouts.',
    'v2139a_status': 'Connection status', 'v2139a_host': 'Host name', 'v2139a_ip': 'Local IP',
    'v2139a_proxy': 'Proxy', 'v2139a_none': 'none', 'v2139a_refresh': 'Refresh status',
    'v2139a_request': 'Bridge a request', 'v2139a_go': 'Send request',
    'v2139a_history': 'History', 'v2139a_empty': 'Nothing here yet.',
    'v2139a_run_note': 'Only read-only commands in the server whitelist can run. No arbitrary arguments are accepted.',
    'v2139a_commands': 'Allowed commands', 'v2139a_safety_note': 'Commands are mapped to fixed argument lists by the local server; browser input never becomes a shell string.',
    'v2139a_search_note': 'This searches real local files in allowed directories, not the built-in Bang index.',
    'v2139a_root': 'Search root', 'v2139a_query': 'Keyword', 'v2139a_mode': 'Search mode',
    'v2139a_by_name': 'File name', 'v2139a_by_content': 'File content',
    'v2139a_search': 'Search files', 'v2139a_roots': 'Show allowed roots',
    'v2139a_browse': 'Browse directory', 'v2139a_results': 'Results',
    'v2139a_result_summary': '{count} hits out of {scanned} scanned files · {ms} ms',
    'v2139a_hub_note': 'Every bridge, runtime and search module in one place, with a live audit and JSON export.',
    'v2139a_card_bridge': 'Bridge Network', 'v2139a_card_bridge_d': 'Real DNS, proxy and whitelisted HTTP requests.',
    'v2139a_card_run': 'Local Runtime', 'v2139a_card_run_d': 'Whitelisted read-only commands with captured output.',
    'v2139a_card_search': 'Local Search', 'v2139a_card_search_d': 'Search real files by name or text content.',
    'v2139a_card_hub': 'Overview', 'v2139a_card_hub_d': 'Audit, flags and a full JSON report.',
    'v2139a_audit': 'Live audit', 'v2139a_flags': 'Feature flags',
    'v2139a_requests': 'Bridge requests', 'v2139a_runs': 'Commands run',
    'v2139a_queries': 'Searches', 'v2139a_export': 'Export JSON',
    'v2139a_all_on': 'Enable all', 'v2139a_local_note': 'Everything runs on this machine only. No data is uploaded anywhere.',
    'v2139a_idle': 'Waiting for input…', 'v2139a_loading': 'Working…',
    'v2139a_failed': 'Failed', 'v2139a_diag_flags': '14 flags registered',
    'v2139a_diag_apps': 'All apps registered', 'v2139a_diag_bridge': 'Bridge probe attached',
    'v2139a_diag_run': 'Runtime probe attached', 'v2139a_diag_search': 'Search probe attached',
    'v2139a_flag_bridgeStatus': 'Bridge status', 'v2139a_flag_bridgeFetch': 'Bridge HTTP requests',
    'v2139a_flag_bridgeWhitelist': 'Host whitelist', 'v2139a_flag_bridgeProxy': 'Proxy detection',
    'v2139a_flag_runCommands': 'Command palette', 'v2139a_flag_runHistory': 'Command history',
    'v2139a_flag_runOutput': 'Captured output', 'v2139a_flag_runSafety': 'Safety restrictions',
    'v2139a_flag_searchByName': 'Search by file name', 'v2139a_flag_searchByContent': 'Search by text content',
    'v2139a_flag_searchPreview': 'Result previews', 'v2139a_flag_searchHistory': 'Search history',
    'v2139a_flag_hubAudit': 'Live audit', 'v2139a_flag_hubFlags': 'Flag controls'
}

ZH = {
    'wn2139a_title': 'Tester 26330.2139a — 桥接、本地运行与搜索',
    'wn_desc2139a': '真正经本机桥接联网、白名单本地命令运行、真实磁盘搜索，并修复核心文件里被破坏的语法。',
    'wn_v2139a': '网络桥接 · 本地运行 · 磁盘搜索 · 语法修复 · 14 项标识',
    'wn2139a_bridge': '桥接网络中心',
    'wn2139a_bridge_d': '真实 DNS 与代理状态、经本机桥接的白名单 HTTP 请求，不再被浏览器跨域拦住。',
    'wn2139a_run': '本地运行中心',
    'wn2139a_run_d': '由本机服务器执行白名单只读命令：ver、systeminfo、ipconfig、python、node、git 等。',
    'wn2139a_search': '本地搜索',
    'wn2139a_search_d': '在允许的目录里按文件名或文本内容搜索真实文件——不是内置的 Bang 索引。',
    'wn2139a_repair': '语法修复',
    'wn2139a_repair_d': '补回 serve.py 丢失的 import、修正 project.json 拼错的键名、重建调试批处理控制流、恢复被改坏的文案。',
    'wn2139a_flags': '14 项功能标识',
    'wn2139a_flags_d': '四组，全部默认开启；桥接、运行、搜索与总览，旧版本功能保持兼容。',
    'welcome_body_2139a': '安装已完成。Windows Simulator Tester 26330.2139a 加入网络桥接、本地运行与磁盘搜索。',
    'app_bridgehub': '桥接网络', 'app_localrun': '本地运行',
    'app_localsearch': '本地搜索', 'app_bridgeoverview': '桥接总览',
    'set_bridgehub': '桥接网络', 'set_localrun': '本地运行',
    'set_localsearch': '本地搜索', 'set_bridgeoverview': '桥接总览',
    'v2139a_link_bridgehub': '打开桥接网络', 'v2139a_link_localrun': '打开本地运行',
    'v2139a_link_localsearch': '打开本地搜索', 'v2139a_link_bridgeoverview': '打开桥接总览',
    'v2139a_bridge_note': '所有请求都经 127.0.0.1 的本机服务器转发，带主机白名单和超时限制。',
    'v2139a_status': '连接状态', 'v2139a_host': '主机名', 'v2139a_ip': '本机 IP',
    'v2139a_proxy': '代理', 'v2139a_none': '无', 'v2139a_refresh': '刷新状态',
    'v2139a_request': '桥接请求', 'v2139a_go': '发送请求',
    'v2139a_history': '历史记录', 'v2139a_empty': '这里还什么都没有～',
    'v2139a_run_note': '只有服务器白名单中的只读命令可以执行，不接受任意参数。',
    'v2139a_commands': '允许的命令', 'v2139a_safety_note': '命令由本机服务器映射到固定参数表，浏览器输入永远不会变成 shell 字符串。',
    'v2139a_search_note': '这里搜索的是允许目录中的真实文件，不是内置 Bang 索引。',
    'v2139a_root': '搜索根目录', 'v2139a_query': '关键词', 'v2139a_mode': '搜索方式',
    'v2139a_by_name': '文件名', 'v2139a_by_content': '文本内容',
    'v2139a_search': '搜索文件', 'v2139a_roots': '显示允许的目录',
    'v2139a_browse': '浏览目录', 'v2139a_results': '搜索结果',
    'v2139a_result_summary': '扫描 {scanned} 个文件，命中 {count} 条 · {ms} 毫秒',
    'v2139a_hub_note': '桥接、运行、搜索全都集中在一页，带实时审计与 JSON 导出。',
    'v2139a_card_bridge': '桥接网络', 'v2139a_card_bridge_d': '真实 DNS、代理与白名单 HTTP 请求。',
    'v2139a_card_run': '本地运行', 'v2139a_card_run_d': '白名单只读命令，捕获完整输出。',
    'v2139a_card_search': '本地搜索', 'v2139a_card_search_d': '按文件名或文本内容搜索真实文件。',
    'v2139a_card_hub': '总览', 'v2139a_card_hub_d': '审计、标识与完整 JSON 报告。',
    'v2139a_audit': '实时审计', 'v2139a_flags': '功能标识',
    'v2139a_requests': '桥接请求', 'v2139a_runs': '已执行命令',
    'v2139a_queries': '搜索次数', 'v2139a_export': '导出 JSON',
    'v2139a_all_on': '全部开启', 'v2139a_local_note': '一切只在本机运行，数据不会上传到任何地方。',
    'v2139a_idle': '等待输入…', 'v2139a_loading': '正在处理…',
    'v2139a_failed': '失败', 'v2139a_diag_flags': '14 项标识已注册',
    'v2139a_diag_apps': '所有应用已注册', 'v2139a_diag_bridge': '桥接探针已接入',
    'v2139a_diag_run': '运行探针已接入', 'v2139a_diag_search': '搜索探针已接入',
    'v2139a_flag_bridgeStatus': '桥接状态', 'v2139a_flag_bridgeFetch': '桥接 HTTP 请求',
    'v2139a_flag_bridgeWhitelist': '主机白名单', 'v2139a_flag_bridgeProxy': '代理检测',
    'v2139a_flag_runCommands': '命令面板', 'v2139a_flag_runHistory': '命令历史',
    'v2139a_flag_runOutput': '捕获输出', 'v2139a_flag_runSafety': '安全限制',
    'v2139a_flag_searchByName': '按文件名搜索', 'v2139a_flag_searchByContent': '按文本内容搜索',
    'v2139a_flag_searchPreview': '结果预览', 'v2139a_flag_searchHistory': '搜索历史',
    'v2139a_flag_hubAudit': '实时审计', 'v2139a_flag_hubFlags': '标识控件'
}

LOCAL = {
    'ja-JP': {'app_bridgehub': 'ブリッジネットワーク', 'app_localrun': 'ローカル実行', 'app_localsearch': 'ローカル検索', 'app_bridgeoverview': 'ブリッジ概要', 'v2139a_search': 'ファイルを検索'},
    'ko-KR': {'app_bridgehub': '브리지 네트워크', 'app_localrun': '로컬 실행', 'app_localsearch': '로컬 검색', 'app_bridgeoverview': '브리지 개요', 'v2139a_search': '파일 검색'},
    'fr-FR': {'app_bridgehub': 'Réseau ponté', 'app_localrun': 'Exécution locale', 'app_localsearch': 'Recherche locale', 'app_bridgeoverview': 'Vue d’ensemble', 'v2139a_search': 'Rechercher des fichiers'},
    'de-DE': {'app_bridgehub': 'Brückennetzwerk', 'app_localrun': 'Lokale Ausführung', 'app_localsearch': 'Lokale Suche', 'app_bridgeoverview': 'Brückenübersicht', 'v2139a_search': 'Dateien suchen'},
    'es-ES': {'app_bridgehub': 'Red puente', 'app_localrun': 'Ejecución local', 'app_localsearch': 'Búsqueda local', 'app_bridgeoverview': 'Resumen del puente', 'v2139a_search': 'Buscar archivos'},
    'pt-BR': {'app_bridgehub': 'Rede de ponte', 'app_localrun': 'Execução local', 'app_localsearch': 'Busca local', 'app_bridgeoverview': 'Visão da ponte', 'v2139a_search': 'Buscar arquivos'},
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    base.update(LOCAL.get(code, {}))
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '2139a locale key sets differ'
assert len(KEY_LIST) == 90, 'unexpected 2139a key count: %d' % len(KEY_LIST)


def apply():
    for code, data in KEYS.items():
        p = os.path.join(BASE, code + '.json')
        if not os.path.isfile(p):
            continue
        with io.open(p, 'r', encoding='utf-8') as f:
            cur = json.load(f)
        cur.update(data)
        with io.open(p, 'w', encoding='utf-8') as f:
            f.write(json.dumps(cur, ensure_ascii=False, indent=2))
        print(code, len(cur))


if __name__ == '__main__':
    apply()
