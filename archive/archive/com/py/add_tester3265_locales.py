# -*- coding: utf-8 -*-
"""Tester 26330.3265 — 11-language locale patch (8 apps, 30 flags, 9 diagnostics)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (english, simplified chinese) — one table guarantees identical key sets.
PAIRS = {
    'wn3265_title': ('Tester 26330.3265 — Super Hub Edition', 'Tester 26330.3265 — 超级中心版'),
    'wn_desc3265': ('Bridge Lab, Run Queue and Search Lab extend the localhost toolchain; AI Companion 4, Privacy Shield, Sync Center and Game Vault upgrade all four pillars.', '桥接实验室、运行队列与搜索实验室扩展本机工具链；AI 管家 4、隐私护盾、同步中心与游戏金库全面升级四大支柱。'),
    'wn_v3265': ('BRIDGE LAB · RUN QUEUE · AI 4 · PRIVACY · SYNC · GAME VAULT · 30 FLAGS', '桥接实验室 · 运行队列 · AI 4 · 隐私 · 同步 · 游戏金库 · 30 项标识'),
    'wn3265_bridge': ('Bridge Lab', '桥接实验室'),
    'wn3265_bridge_d': ('Request history, one-click retry, host failover and latency probes on top of the real localhost bridge.', '在真实本机桥接之上加入请求历史、一键重试、主机故障转移与延迟探测。'),
    'wn3265_run': ('Run Queue & Search Lab', '运行队列与搜索实验室'),
    'wn3265_run_d': ('Sequential whitelisted command queue with streamed output, plus cached disk search with filters and recent queries.', '白名单命令顺序执行队列与流式输出，加上带过滤和最近查询的磁盘搜索缓存。'),
    'wn3265_ai': ('AI Companion 4', 'AI 管家 4'),
    'wn3265_ai_d': ('Offline intent routing, prompt templates, conversation memory and context tracking — all evaluated locally.', '离线意图路由、提示词模板、对话记忆与上下文跟踪——全部在本地计算。'),
    'wn3265_sec': ('Privacy Shield', '隐私护盾'),
    'wn3265_sec_d': ('Storage and JSON integrity audit, sensitive key detection and a privacy score with a live shield switch.', '存储与 JSON 完整性审计、敏感键检测、隐私评分与实时护盾开关。'),
    'wn3265_cloud': ('Sync Center', '同步中心'),
    'wn3265_cloud_d': ('Sync board, offline queue, local profile and device roster — no account data leaves this machine.', '同步看板、离线队列、本地资料与设备清单——账号数据绝不离开本机。'),
    'wn3265_game': ('Game Vault', '游戏金库'),
    'wn3265_game_d': ('Four-game library with filters, achievement wall, launch counters and per-game statistics.', '四款游戏的资料库，带筛选、成就墙、启动计数与单项统计。'),
    'wn3265_flags': ('30 feature flags', '30 项功能标识'),
    'wn3265_flags_d': ('Eight groups, all ON by default. Debugging API.bat keeps all 61 original parameters and adds the 3265 command family.', '八组标识全部默认开启。Debugging API.bat 保留全部 61 个原参数，并加入 3265 命令族。'),
    'welcome_body_3265': ('Setup is complete. Windows Simulator Tester 26330.3265 adds Bridge Lab, AI Companion 4, Privacy Shield and Game Vault.', '安装已完成。Windows Simulator Tester 26330.3265 加入桥接实验室、AI 管家 4、隐私护盾与游戏金库。'),
    'v3265_note_link': ('Retry requests, fail over between hosts and measure latency through the same localhost bridge.', '通过同一个本机桥接重试请求、在主机间故障转移并测量延迟。'),
    'v3265_note_run': ('Queue whitelisted commands and run them one by one; browser input never becomes a shell string.', '把白名单命令排成队列逐条执行；浏览器输入永远不会变成 shell 字符串。'),
    'v3265_note_seek': ('Real local file search with a result cache, extension filter and recent query list.', '真实本地文件搜索，带结果缓存、扩展名过滤与最近查询列表。'),
    'v3265_note_ai': ('Local intent routing with templates, memory and context. Nothing is sent to a remote model.', '本地意图路由，带模板、记忆与上下文。没有任何内容发往远端模型。'),
    'v3265_note_sec': ('Check storage integrity, flag suspicious keys and keep the privacy shield on.', '检查存储完整性、标记可疑键名，并保持隐私护盾开启。'),
    'v3265_note_cloud': ('A purely local sync board — profile, queue and devices stay on this machine.', '纯本机同步看板——资料、队列与设备都留在这台机器上。'),
    'v3265_note_game': ('Filter the library, launch a title and collect achievements as you play.', '筛选资料库、启动游戏并在游玩中收集成就。'),
    'v3265_note_hub': ('Every 3265 module, flag group and audit number in one place.', '所有 3265 模块、标识组与审计数字集中在一页。'),
    'v3265_empty': ('Nothing here yet.', '这里还什么都没有～'),
    'v3265_loading': ('Working…', '正在处理…'),
    'v3265_failed': ('Failed', '失败'),
    'v3265_off': ('Feature disabled', '功能已关闭'),
    'v3265_idle': ('Waiting for input…', '等待输入…'),
    'v3265_exported': ('JSON exported.', 'JSON 已导出。'),
    'v3265_go': ('Send', '发送'),
    'v3265_done': ('Done', '完成'),
    'v3265_clear': ('Clear', '清空'),
    'v3265_add': ('Add', '添加'),
    'v3265_save': ('Save', '保存'),
    'v3265_send': ('Send', '发送'),
    'v3265_last': ('Last sync: {t}', '上次同步：{t}'),
    'v3265_masked': ('hidden', '已隐藏'),
    'v3265_synced': ('Sync snapshot saved locally.', '同步快照已保存在本机。'),
    'v3265_export': ('Export JSON', '导出 JSON'),
    'v3265_all_on': ('Enable all', '全部开启'),
    'v3265_audit': ('Run audit', '执行审计'),
    'v3265_audit_title': ('Live audit', '实时审计'),
    'v3265_build': ('Build', '版本'),
    'v3265_registered': ('Registered', '已注册'),
    'v3265_local_note': ('Everything runs on this machine only. No data is uploaded anywhere.', '一切只在本机运行，数据不会上传到任何地方。'),
    'v3265_history': ('History', '历史记录'),
    'v3265_retry': ('Retry / probe', '重试 / 探测'),
    'v3265_failover': ('Failover', '故障转移'),
    'v3265_latency': ('Latency', '延迟'),
    'v3265_result': ('{count} hits out of {scanned} scanned · {ms} ms', '扫描 {scanned} 个文件，命中 {count} 条 · {ms} 毫秒'),
    'v3265_results': ('Results', '搜索结果'),
    'v3265_cache': ('Cache', '缓存'),
    'v3265_filter': ('Filter', '过滤'),
    'v3265_recent': ('Recent', '最近查询'),
    'v3265_search': ('Search files', '搜索文件'),
    'v3265_root': ('Search root', '搜索根目录'),
    'v3265_query': ('Keyword', '关键词'),
    'v3265_mode': ('Mode', '方式'),
    'v3265_by_name': ('File name', '文件名'),
    'v3265_by_content': ('File content', '文本内容'),
    'v3265_queue': ('Queue', '队列'),
    'v3265_run_all': ('Run all', '全部执行'),
    'v3265_preset': ('Presets', '预设命令'),
    'v3265_safety_note': ('Only fixed whitelisted commands are accepted; no arbitrary arguments reach the shell.', '只接受固定的白名单命令；任意参数都不会进入 shell。'),
    'v3265_memory': ('Memory', '记忆'),
    'v3265_context': ('Context', '上下文'),
    'v3265_offline': ('Offline mode', '离线模式'),
    'v3265_ai_opened': ('Opened {n}', '已打开 {n}'),
    'v3265_ai_noapp': ('No matching app was found.', '没有找到匹配的应用。'),
    'v3265_ai_dark': ('Dark theme enabled.', '已切换到深色主题。'),
    'v3265_ai_light': ('Light theme enabled.', '已切换到浅色主题。'),
    'v3265_ai_bridge': ('Bridge requests recorded', '已记录的桥接请求'),
    'v3265_ai_help': ('I can open apps, switch theme, tell the time, check bridge stats and share a quote.', '我可以打开应用、切换主题、报时、查看桥接统计或分享一句名言。'),
    'v3265_ai_unknown': ('I did not understand that. Try “open bridgelab” or “help”.', '我没有理解这句话。可以试试“打开桥接实验室”或“帮助”。'),
    'v3265_score': ('Privacy score', '隐私评分'),
    'v3265_sec_issues': ('Issues', '问题'),
    'v3265_sec_storage': ('localStorage is unavailable', 'localStorage 不可用'),
    'v3265_sec_json': ('Corrupt JSON keys found', '发现损坏的 JSON 键'),
    'v3265_sec_flags': ('Not all flags are enabled', '并非所有标识都已开启'),
    'v3265_shield_on': ('Shield: ON', '护盾：开启'),
    'v3265_shield_off': ('Shield: OFF', '护盾：关闭'),
    'v3265_sensitive': ('Sensitive keys', '敏感键名'),
    'v3265_board': ('Sync board', '同步看板'),
    'v3265_offline_queue': ('Offline queue', '离线队列'),
    'v3265_devices': ('Devices', '设备'),
    'v3265_anonymous': ('Anonymous', '匿名'),
    'v3265_achievements': ('Achievements', '成就'),
    'v3265_unlocked': ('unlocked', '已解锁'),
    'v3265_stats': ('Stats', '统计'),
    'v3265_launch': ('Launches', '启动次数'),
    'v3265_flags': ('Feature flags', '功能标识'),
    'c4_g_super3265': ('3265 Super Hub commands', '3265 超级中心命令'),
}

APP_PAIRS = {
    'bridgelab': ('Bridge Lab', '桥接实验室'),
    'runqueue': ('Run Queue', '运行队列'),
    'searchlab': ('Search Lab', '搜索实验室'),
    'aicompanion': ('AI Companion 4', 'AI 管家 4'),
    'privacyshield': ('Privacy Shield', '隐私护盾'),
    'synccenter': ('Sync Center', '同步中心'),
    'gamevault': ('Game Vault', '游戏金库'),
    'superhub3265': ('Super Hub', '超级中心'),
}
FLAG_PAIRS = {
    'linkHistory': ('Bridge history', '桥接历史'), 'linkRetry': ('Request retry', '请求重试'),
    'linkFailover': ('Host failover', '主机故障转移'), 'linkLatency': ('Latency probe', '延迟探测'),
    'runQueue': ('Command queue', '命令队列'), 'runPreset': ('Command presets', '命令预设'),
    'runStream': ('Streamed output', '流式输出'), 'runGuard': ('Safety guard', '安全护栏'),
    'seekCache': ('Result cache', '结果缓存'), 'seekFilter': ('Result filter', '结果过滤'),
    'seekRecent': ('Recent queries', '最近查询'), 'seekExport': ('Search export', '搜索导出'),
    'aiTemplates': ('Prompt templates', '提示词模板'), 'aiMemory': ('Conversation memory', '对话记忆'),
    'aiContext': ('Context tracking', '上下文跟踪'), 'aiOffline': ('Offline mode', '离线模式'),
    'secAudit': ('Integrity audit', '完整性审计'), 'secShield': ('Privacy shield', '隐私护盾'),
    'secSensitive': ('Sensitive keys', '敏感键名'), 'secReport': ('Audit report', '审计报告'),
    'cloudBoard': ('Sync board', '同步看板'), 'cloudOffline': ('Offline queue', '离线队列'),
    'cloudProfile': ('Local profile', '本地资料'), 'cloudDevice': ('Device roster', '设备清单'),
    'gameFilter': ('Library filter', '资料库筛选'), 'gameAchieve': ('Achievement wall', '成就墙'),
    'gameLaunch': ('Game launcher', '游戏启动器'), 'gameStats': ('Game statistics', '游戏统计'),
    'hubAudit': ('Live audit', '实时审计'), 'hubFlags': ('Flag controls', '标识控件'),
}
GROUP_PAIRS = {
    'link': ('Bridge link', '桥接链路'), 'run': ('Local runtime', '本地运行'),
    'seek': ('Disk search', '磁盘搜索'), 'ai': ('AI companion', 'AI 管家'),
    'sec': ('Privacy', '隐私'), 'cloud': ('Cloud & sync', '云与同步'),
    'game': ('Games', '游戏'), 'hub': ('Hub', '中心'),
}
CARD_PAIRS = {
    'link': ('Bridge Lab', 'Retry, failover and latency probes.'),
    'run': ('Run Queue', 'Sequential whitelisted commands with streamed output.'),
    'seek': ('Search Lab', 'Cached disk search with filters and recent queries.'),
    'ai': ('AI Companion', 'Offline intents, templates, memory and context.'),
    'sec': ('Privacy Shield', 'Integrity audit, sensitive keys and a privacy score.'),
    'cloud': ('Sync Center', 'Local sync board, offline queue and devices.'),
    'game': ('Game Vault', 'Library filters, achievements and launch stats.'),
    'hub': ('Super Hub', 'All modules, flags and audit numbers in one place.'),
}
CARD_ZH = {
    'link': ('桥接实验室', '重试、故障转移与延迟探测。'),
    'run': ('运行队列', '白名单命令顺序执行并流式输出。'),
    'seek': ('搜索实验室', '带过滤与最近查询的磁盘搜索缓存。'),
    'ai': ('AI 管家', '离线意图、模板、记忆与上下文。'),
    'sec': ('隐私护盾', '完整性审计、敏感键与隐私评分。'),
    'cloud': ('同步中心', '本地同步看板、离线队列与设备。'),
    'game': ('游戏金库', '资料库筛选、成就与启动统计。'),
    'hub': ('超级中心', '所有模块、标识与审计数字集中一页。'),
}
DIAG_PAIRS = {
    'flags': ('30 flags registered', '30 项标识已注册'),
    'apps': ('All apps registered', '所有应用已注册'),
    'link': ('Bridge lab hooks attached', '桥接实验室探针已接入'),
    'run': ('Run queue hooks attached', '运行队列探针已接入'),
    'seek': ('Search lab hooks attached', '搜索实验室探针已接入'),
    'ai': ('AI intents attached', 'AI 意图已接入'),
    'sec': ('Privacy audit attached', '隐私审计已接入'),
    'cloud': ('Sync center attached', '同步中心已接入'),
    'game': ('Game vault attached', '游戏金库已接入'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
for k, (en, zh) in APP_PAIRS.items():
    for prefix in ('app_', 'set_', 'v3265_link_'):
        key = prefix + k
        EN[key] = ('Open ' + en) if prefix == 'v3265_link_' else en
        ZH[key] = ('打开' + zh) if prefix == 'v3265_link_' else zh
for k, (en, zh) in FLAG_PAIRS.items():
    EN['v3265_flag_' + k] = en
    ZH['v3265_flag_' + k] = zh
for k, (en, zh) in GROUP_PAIRS.items():
    EN['v3265_group_' + k] = en
    ZH['v3265_group_' + k] = zh
for k, (en, zh) in CARD_PAIRS.items():
    EN['v3265_card_' + k] = en
    EN['v3265_card_' + k + '_d'] = zh  # english description, overwritten below
    ZH['v3265_card_' + k] = CARD_ZH[k][0]
    ZH['v3265_card_' + k + '_d'] = CARD_ZH[k][1]
for k, en in CARD_PAIRS.items():
    EN['v3265_card_' + k + '_d'] = en[1]
for k, (en, zh) in DIAG_PAIRS.items():
    EN['v3265_diag_' + k] = en
    ZH['v3265_diag_' + k] = zh

LOCAL = {
    'ja-JP': {k: v[0] for k, v in APP_PAIRS.items()},
    'ko-KR': {k: v[0] for k, v in APP_PAIRS.items()},
    'fr-FR': {k: v[0] for k, v in APP_PAIRS.items()},
    'de-DE': {k: v[0] for k, v in APP_PAIRS.items()},
    'es-ES': {k: v[0] for k, v in APP_PAIRS.items()},
    'pt-BR': {k: v[0] for k, v in APP_PAIRS.items()},
}
LOCAL['ja-JP'].update({'bridgelab': 'ブリッジラボ', 'runqueue': '実行キュー', 'searchlab': '検索ラボ', 'aicompanion': 'AI コンパニオン 4', 'privacyshield': 'プライバシーシールド', 'synccenter': '同期センター', 'gamevault': 'ゲームボルト', 'superhub3265': 'スーパーハブ'})
LOCAL['ko-KR'].update({'bridgelab': '브리지 랩', 'runqueue': '실행 큐', 'searchlab': '검색 랩', 'aicompanion': 'AI 동반자 4', 'privacyshield': '개인정보 보호막', 'synccenter': '동기화 센터', 'gamevault': '게임 볼트', 'superhub3265': '슈퍼 허브'})
LOCAL['fr-FR'].update({'bridgelab': 'Labo de pont', 'runqueue': 'File d’exécution', 'searchlab': 'Labo de recherche', 'aicompanion': 'Compagnon IA 4', 'privacyshield': 'Bouclier confidentialité', 'synccenter': 'Centre de synchronisation', 'gamevault': 'Coffre de jeux', 'superhub3265': 'Super hub'})
LOCAL['de-DE'].update({'bridgelab': 'Brückenlabor', 'runqueue': 'Ausführungswarteschlange', 'searchlab': 'Suchlabor', 'aicompanion': 'KI-Begleiter 4', 'privacyshield': 'Datenschutzschild', 'synccenter': 'Synchronisierungszentrum', 'gamevault': 'Spieltresor', 'superhub3265': 'Super-Hub'})
LOCAL['es-ES'].update({'bridgelab': 'Laboratorio de puente', 'runqueue': 'Cola de ejecución', 'searchlab': 'Laboratorio de búsqueda', 'aicompanion': 'Asistente IA 4', 'privacyshield': 'Escudo de privacidad', 'synccenter': 'Centro de sincronización', 'gamevault': 'Bóveda de juegos', 'superhub3265': 'Supercentro'})
LOCAL['pt-BR'].update({'bridgelab': 'Laboratório de ponte', 'runqueue': 'Fila de execução', 'searchlab': 'Laboratório de busca', 'aicompanion': 'Companheiro IA 4', 'privacyshield': 'Escudo de privacidade', 'synccenter': 'Central de sincronização', 'gamevault': 'Cofre de jogos', 'superhub3265': 'Superhub'})

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    extra = LOCAL.get(code, {})
    for k, v in extra.items():
        for prefix in ('app_', 'set_'):
            base[prefix + k] = v
        base['v3265_link_' + k] = ('Open ' + v) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + v)
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '3265 locale key sets differ'
assert len(KEY_LIST) == 182, 'unexpected 3265 key count: %d' % len(KEY_LIST)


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
