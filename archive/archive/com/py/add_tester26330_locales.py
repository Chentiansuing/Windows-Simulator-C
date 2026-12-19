# -*- coding: utf-8 -*-
"""Tester 26330.0123 — 11-language locale patch (AI, security, cloud, games)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn26330_title': 'Tester 26330.0123 — AI, Security, Cloud & Games',
    'wn_desc26330': 'Four major subsystems: AI Butler 3.0, Security & Privacy Center, Cloud & Account and Game & Entertainment Hub.',
    'wn_v26330': 'AI BUTLER 3.0 · SECURITY · CLOUD · GAMES · 22 FLAGS',
    'wn26330_ai': 'AI Butler 3.0', 'wn26330_ai_d': 'Local intent routing, real app actions, theme/time commands, memory and suggestions.',
    'wn26330_sec': 'Security & Privacy Center', 'wn26330_sec_d': 'Health score, local storage scan, permission states, firewall rules and a privacy vault.',
    'wn26330_cloud': 'Cloud & Account', 'wn26330_cloud_d': 'Local account profile, device roster, sync queue and JSON backup, all kept on this device.',
    'wn26330_game': 'Game & Entertainment Hub', 'wn26330_game_d': 'Game library, achievements, a reaction game, leaderboard and a lantern toy.',
    'wn26330_flags': '22 feature flags', 'wn26330_flags_d': 'Five groups, all ON by default; older 26312/26311/6438 features remain compatible.',
    'welcome_body_0123': 'Setup is complete. Windows Simulator Tester 26330.0123 AI, security, cloud and games update.',
    'app_aibutler3': 'AI Butler 3.0', 'app_securityhub': 'Security & Privacy', 'app_cloudaccount': 'Cloud & Account',
    'app_gamehub': 'Game Hub', 'app_nextgenhub': 'Next-Gen Overview',
    'set_aibutler3': 'AI Butler 3.0', 'set_securityhub': 'Security & Privacy', 'set_cloudaccount': 'Cloud & Account',
    'set_gamehub': 'Game Hub', 'set_nextgenhub': 'Next-Gen Overview',
    'v26330_link_aibutler3': 'Open AI Butler 3.0', 'v26330_link_securityhub': 'Open Security & Privacy',
    'v26330_link_cloudaccount': 'Open Cloud & Account', 'v26330_link_gamehub': 'Open Game Hub',
    'v26330_link_nextgenhub': 'Open the next-gen overview',
    'v26330_ai_sub': 'Local intents, real actions, local memory', 'v26330_sec_sub': 'Scan, permissions, firewall and vault',
    'v26330_cloud_sub': 'Profile, devices and sync queue', 'v26330_game_sub': 'Games, achievements and scores',
    'v26330_hub_sub': 'AI, security, cloud and games in one place',
    'v26330_export': 'Export JSON', 'v26330_exported': 'JSON exported', 'v26330_delete': 'Delete',
    'v26330_clear': 'Clear', 'v26330_add': 'Add', 'v26330_on': 'On', 'v26330_flag_off': 'This feature is off',
    'v26330_ok': 'OK', 'v26330_fail': 'FAIL', 'v26330_empty': 'Nothing here yet.',
    'v26330_privacy_note': 'Everything stays in this browser. No account, device or chat data is uploaded.',
    'v26330_on_count': 'flags enabled', 'v26330_all_on': 'Enable all',
    'v26330_a_build': 'Build', 'v26330_a_prev': 'Previous build', 'v26330_a_registered': 'All apps registered',
    'v26330_a_ai': 'AI runs / hits', 'v26330_a_sec': 'Security score', 'v26330_a_cloud': 'Cloud syncs',
    'v26330_a_game': 'Games played', 'v26330_loading': 'Querying permissions...', 'v26330_unsupported': 'Not available',
    'v26330_unlocked': 'Unlocked', 'v26330_locked': 'Locked', 'v26330_send': 'Send',
    'v26330_group_ai': 'AI Butler', 'v26330_group_security': 'Security & Privacy',
    'v26330_group_cloud': 'Cloud & Account', 'v26330_group_game': 'Games',
    'v26330_group_hub': 'Overview',
    'v26330_card_ai': 'AI Butler 3.0', 'v26330_card_ai_d': 'Intent routing and real actions.',
    'v26330_card_sec': 'Security & Privacy', 'v26330_card_sec_d': 'Health score, scan and vault.',
    'v26330_card_cloud': 'Cloud & Account', 'v26330_card_cloud_d': 'Profile, devices and sync.',
    'v26330_card_game': 'Game Hub', 'v26330_card_game_d': 'Achievements, reaction and scores.',
    'v26330_card_hub': 'Next-Gen Overview', 'v26330_card_hub_d': 'Flags, audit and full JSON export.',
    'v26330_diag_flags': '26330 default-on flags are active', 'v26330_diag_apps': '26330 apps are registered',
    'v26330_diag_ai': '26330 AI engine is active', 'v26330_diag_sec': '26330 security engine is active',
    'v26330_diag_cloud': '26330 cloud engine is active', 'v26330_diag_game': '26330 game engine is active',
    'v26330_runs': 'Runs', 'v26330_hits': 'Hits', 'v26330_memory': 'Memory',
    'v26330_ai_ph': 'Ask me to open an app, switch theme, tell the time...',
    'v26330_ai_opened': 'Opened {n}', 'v26330_ai_noapp': 'I could not find that app. Try "open gamehub".',
    'v26330_ai_dark': 'Dark theme applied.', 'v26330_ai_light': 'Light theme applied.',
    'v26330_ai_time': 'Local time: {t}', 'v26330_ai_help': 'I can open apps, switch themes, tell the time, search and share quotes.',
    'v26330_ai_search': 'Opening Bang search.', 'v26330_ai_empty': 'Type something first.',
    'v26330_ai_unknown': 'I did not understand that. Try "help".',
    'v26330_ai_note': 'Intent routing runs locally; no text leaves this browser.',
    'v26330_sg_open': 'Open Game Hub', 'v26330_sg_theme': 'Dark mode', 'v26330_sg_time': 'What time is it',
    'v26330_sg_quote': 'Give me a quote', 'v26330_sg_help': 'What can you do',
    'v26330_sec_score': 'Security score', 'v26330_sec_scan': 'Run scan', 'v26330_sec_fix': 'Fix issues',
    'v26330_sec_fixed': 'Fixed {n} issue(s)', 'v26330_sec_issues': 'Issues found', 'v26330_sec_clean': 'No issues found',
    'v26330_sec_fw': 'Firewall rules', 'v26330_sec_perm': 'Permission states',
    'v26330_sec_vault': 'Privacy vault', 'v26330_block': 'Block', 'v26330_allow': 'Allow',
    'v26330_sec_issue_storage': 'Local storage is unavailable', 'v26330_sec_issue_perm': 'Permissions API is unavailable',
    'v26330_sec_issue_json': 'Corrupt JSON in local storage', 'v26330_sec_issue_frame': 'Frames without a sandbox attribute',
    'v26330_sec_issue_flags': 'Some 26330 flags are off',
    'v26330_vault_mask': 'hidden', 'v26330_vault_note': 'Vault entries are stored locally in plain text. Do not put real secrets here.',
    'v26330_cloud_anonymous': 'Not signed in', 'v26330_cloud_no_account': 'Create a local profile to start syncing',
    'v26330_cloud_name': 'Display name', 'v26330_cloud_email': 'Email',
    'v26330_cloud_signin': 'Create profile', 'v26330_cloud_signout': 'Sign out',
    'v26330_cloud_signin_first': 'Create a local profile first', 'v26330_cloud_sync': 'Sync now',
    'v26330_cloud_synced': 'Sync recorded locally', 'v26330_cloud_last': 'Last sync: {t}',
    'v26330_cloud_device': 'Add a paired device', 'v26330_cloud_devices': 'Devices',
    'v26330_cloud_queue': 'Sync queue', 'v26330_cloud_welcome': 'Welcome, {n}',
    'v26330_plays': 'Plays', 'v26330_best': 'Best (ms)', 'v26330_achievements': 'Achievements',
    'v26330_game_lib': 'Game library', 'v26330_game_idle': 'Tap start, then tap as fast as you can when it turns green',
    'v26330_game_wait': 'Wait for green...', 'v26330_game_now': 'TAP NOW!',
    'v26330_game_tooearly': 'Too early! Wait for green.', 'v26330_game_result': '{n} ms!',
    'v26330_game_start': 'Start', 'v26330_game_hit': 'Tap', 'v26330_game_note': 'Scores and achievements are kept locally in this browser.',
    'v26330_game_reaction': 'Reaction Test', 'v26330_game_reaction_d': 'Wait for green and tap fast.',
    'v26330_game_lantern': 'Lantern Toy', 'v26330_game_lantern_d': 'A small glowing light show.',
    'v26330_ach_first': 'First Play', 'v26330_ach_fast': 'Lightning Reflexes', 'v26330_ach_ten': 'Ten Rounds',
    'v26330_leaderboard': 'Leaderboard', 'v26330_lantern_on': 'Lantern: On',
    'v26330_flag_aiChat': 'AI Chat', 'v26330_flag_aiIntent': 'Intent Routing', 'v26330_flag_aiActions': 'App Actions',
    'v26330_flag_aiMemory': 'Chat Memory', 'v26330_flag_aiSuggest': 'Suggestions',
    'v26330_flag_secFirewall': 'Firewall', 'v26330_flag_secPrivacy': 'Privacy Scan', 'v26330_flag_secPermissions': 'Permissions',
    'v26330_flag_secScan': 'Health Scan', 'v26330_flag_secVault': 'Privacy Vault',
    'v26330_flag_cloudAccount': 'Local Account', 'v26330_flag_cloudSync': 'Sync Queue', 'v26330_flag_cloudProfile': 'Profile Card',
    'v26330_flag_cloudBackup': 'JSON Backup', 'v26330_flag_cloudDevices': 'Device Roster',
    'v26330_flag_gameLibrary': 'Game Library', 'v26330_flag_gameAchievements': 'Achievements', 'v26330_flag_gameReaction': 'Reaction Game',
    'v26330_flag_gameScores': 'Score History', 'v26330_flag_gameLantern': 'Lantern Toy',
    'v26330_flag_hubAudit': 'Overview Audit', 'v26330_flag_hubFlags': 'Flag Controls',
}

ZH = {
    'wn26330_title': 'Tester 26330.0123 — AI、安全、云与游戏',
    'wn_desc26330': '四大子系统：AI 管家 3.0、安全与隐私中心、云与账户、游戏娱乐中心。',
    'wn_v26330': 'AI 管家 3.0 · 安全隐私 · 云与账户 · 游戏娱乐 · 22 项标识',
    'wn26330_ai': 'AI 管家 3.0', 'wn26330_ai_d': '本地意图路由、真实应用动作、主题/时间命令、记忆与建议。',
    'wn26330_sec': '安全与隐私中心', 'wn26330_sec_d': '健康评分、本地存储扫描、权限状态、防火墙规则与隐私保险箱。',
    'wn26330_cloud': '云与账户', 'wn26330_cloud_d': '本地账户资料、设备清单、同步队列与 JSON 备份，全部留在本机。',
    'wn26330_game': '游戏娱乐中心', 'wn26330_game_d': '游戏库、成就、反应测试小游戏、排行榜与灯笼玩具。',
    'wn26330_flags': '22 项功能标识', 'wn26330_flags_d': '五组标识全部默认开启；26312/26311/6438 老功能完全兼容。',
    'welcome_body_0123': '安装已完成。Windows Simulator Tester 26330.0123 AI、安全、云与游戏更新。',
    'app_aibutler3': 'AI 管家 3.0', 'app_securityhub': '安全与隐私', 'app_cloudaccount': '云与账户',
    'app_gamehub': '游戏中心', 'app_nextgenhub': '新一代总览',
    'set_aibutler3': 'AI 管家 3.0', 'set_securityhub': '安全与隐私', 'set_cloudaccount': '云与账户',
    'set_gamehub': '游戏中心', 'set_nextgenhub': '新一代总览',
    'v26330_link_aibutler3': '打开 AI 管家 3.0', 'v26330_link_securityhub': '打开安全与隐私',
    'v26330_link_cloudaccount': '打开云与账户', 'v26330_link_gamehub': '打开游戏中心',
    'v26330_link_nextgenhub': '打开新一代总览',
    'v26330_ai_sub': '本地意图、真实动作、本地记忆', 'v26330_sec_sub': '扫描、权限、防火墙与保险箱',
    'v26330_cloud_sub': '资料、设备与同步队列', 'v26330_game_sub': '游戏、成就与分数',
    'v26330_hub_sub': 'AI、安全、云与游戏一页看全',
    'v26330_export': '导出 JSON', 'v26330_exported': 'JSON 已导出', 'v26330_delete': '删除',
    'v26330_clear': '清空', 'v26330_add': '添加', 'v26330_on': '开', 'v26330_flag_off': '该功能已关闭',
    'v26330_ok': '正常', 'v26330_fail': '异常', 'v26330_empty': '这里还空空的。',
    'v26330_privacy_note': '所有内容都留在本浏览器，账户、设备与聊天数据都不会上传。',
    'v26330_on_count': '项标识已开启', 'v26330_all_on': '全部开启',
    'v26330_a_build': '当前版本', 'v26330_a_prev': '上一版本', 'v26330_a_registered': '应用全部注册',
    'v26330_a_ai': 'AI 运行 / 命中', 'v26330_a_sec': '安全评分', 'v26330_a_cloud': '云同步次数',
    'v26330_a_game': '游戏次数', 'v26330_loading': '正在查询权限...', 'v26330_unsupported': '不可用',
    'v26330_unlocked': '已解锁', 'v26330_locked': '未解锁', 'v26330_send': '发送',
    'v26330_group_ai': 'AI 管家', 'v26330_group_security': '安全与隐私',
    'v26330_group_cloud': '云与账户', 'v26330_group_game': '游戏娱乐',
    'v26330_group_hub': '总览',
    'v26330_card_ai': 'AI 管家 3.0', 'v26330_card_ai_d': '意图路由与真实动作。',
    'v26330_card_sec': '安全与隐私', 'v26330_card_sec_d': '健康评分、扫描与保险箱。',
    'v26330_card_cloud': '云与账户', 'v26330_card_cloud_d': '资料、设备与同步。',
    'v26330_card_game': '游戏中心', 'v26330_card_game_d': '成就、反应测试与分数。',
    'v26330_card_hub': '新一代总览', 'v26330_card_hub_d': '标识、审计与完整 JSON 导出。',
    'v26330_diag_flags': '26330 默认开启标识已生效', 'v26330_diag_apps': '26330 应用已注册',
    'v26330_diag_ai': '26330 AI 引擎已生效', 'v26330_diag_sec': '26330 安全引擎已生效',
    'v26330_diag_cloud': '26330 云引擎已生效', 'v26330_diag_game': '26330 游戏引擎已生效',
    'v26330_runs': '运行数', 'v26330_hits': '命中数', 'v26330_memory': '记忆条数',
    'v26330_ai_ph': '让我打开应用、切换主题、报时间试试～',
    'v26330_ai_opened': '已打开 {n}', 'v26330_ai_noapp': '没找到那个应用哦，试试「打开 gamehub」。',
    'v26330_ai_dark': '已切换到深色主题。', 'v26330_ai_light': '已切换到浅色主题。',
    'v26330_ai_time': '本地时间：{t}', 'v26330_ai_help': '我可以打开应用、切换主题、报时间、搜索，还能给你一句名言。',
    'v26330_ai_search': '正在打开 Bang 搜索。', 'v26330_ai_empty': '先说点什么吧。',
    'v26330_ai_unknown': '人家没听懂呢……试试「帮助」。',
    'v26330_ai_note': '意图路由全部在本地运行，文字不会离开这个浏览器。',
    'v26330_sg_open': '打开游戏中心', 'v26330_sg_theme': '深色模式', 'v26330_sg_time': '现在几点',
    'v26330_sg_quote': '来句名言', 'v26330_sg_help': '你能做什么',
    'v26330_sec_score': '安全评分', 'v26330_sec_scan': '运行扫描', 'v26330_sec_fix': '修复问题',
    'v26330_sec_fixed': '已修复 {n} 项', 'v26330_sec_issues': '发现的问题', 'v26330_sec_clean': '没有发现问题',
    'v26330_sec_fw': '防火墙规则', 'v26330_sec_perm': '权限状态',
    'v26330_sec_vault': '隐私保险箱', 'v26330_block': '阻止', 'v26330_allow': '允许',
    'v26330_sec_issue_storage': '本地存储不可用', 'v26330_sec_issue_perm': '权限 API 不可用',
    'v26330_sec_issue_json': '本地存储中有损坏的 JSON', 'v26330_sec_issue_frame': '存在没有 sandbox 属性的框架',
    'v26330_sec_issue_flags': '部分 26330 标识处于关闭状态',
    'v26330_vault_mask': '已隐藏', 'v26330_vault_note': '保险箱内容以明文存在本地，别放真正的秘密哦。',
    'v26330_cloud_anonymous': '尚未登录', 'v26330_cloud_no_account': '创建本地资料后即可开始同步',
    'v26330_cloud_name': '显示名称', 'v26330_cloud_email': '邮箱',
    'v26330_cloud_signin': '创建资料', 'v26330_cloud_signout': '退出登录',
    'v26330_cloud_signin_first': '请先创建本地资料', 'v26330_cloud_sync': '立即同步',
    'v26330_cloud_synced': '同步记录已保存在本地', 'v26330_cloud_last': '上次同步：{t}',
    'v26330_cloud_device': '添加配对设备', 'v26330_cloud_devices': '设备',
    'v26330_cloud_queue': '同步队列', 'v26330_cloud_welcome': '欢迎，{n}',
    'v26330_plays': '游戏次数', 'v26330_best': '最佳（毫秒）', 'v26330_achievements': '成就',
    'v26330_game_lib': '游戏库', 'v26330_game_idle': '点开始，变绿时尽快点击',
    'v26330_game_wait': '等绿色出现...', 'v26330_game_now': '快点击！',
    'v26330_game_tooearly': '太早啦！等变绿再点。', 'v26330_game_result': '{n} 毫秒！',
    'v26330_game_start': '开始', 'v26330_game_hit': '点击', 'v26330_game_note': '分数与成就都保存在本浏览器。',
    'v26330_game_reaction': '反应测试', 'v26330_game_reaction_d': '等变绿，快速点击。',
    'v26330_game_lantern': '灯笼玩具', 'v26330_game_lantern_d': '一小段发光小表演。',
    'v26330_ach_first': '初次游玩', 'v26330_ach_fast': '闪电反应', 'v26330_ach_ten': '十轮达人',
    'v26330_leaderboard': '排行榜', 'v26330_lantern_on': '灯笼：开',
    'v26330_flag_aiChat': 'AI 对话', 'v26330_flag_aiIntent': '意图路由', 'v26330_flag_aiActions': '应用动作',
    'v26330_flag_aiMemory': '对话记忆', 'v26330_flag_aiSuggest': '建议提示',
    'v26330_flag_secFirewall': '防火墙', 'v26330_flag_secPrivacy': '隐私扫描', 'v26330_flag_secPermissions': '权限查询',
    'v26330_flag_secScan': '健康扫描', 'v26330_flag_secVault': '隐私保险箱',
    'v26330_flag_cloudAccount': '本地账户', 'v26330_flag_cloudSync': '同步队列', 'v26330_flag_cloudProfile': '资料卡',
    'v26330_flag_cloudBackup': 'JSON 备份', 'v26330_flag_cloudDevices': '设备清单',
    'v26330_flag_gameLibrary': '游戏库', 'v26330_flag_gameAchievements': '成就系统', 'v26330_flag_gameReaction': '反应游戏',
    'v26330_flag_gameScores': '分数记录', 'v26330_flag_gameLantern': '灯笼玩具',
    'v26330_flag_hubAudit': '总览审计', 'v26330_flag_hubFlags': '标识控制',
}

FLAG_DESC_EN = {
    'aiChat': 'Enable the local AI conversation panel.', 'aiIntent': 'Route text to local intents.',
    'aiActions': 'Allow the AI to open apps and change themes.', 'aiMemory': 'Keep a local chat history.',
    'aiSuggest': 'Show suggested prompt chips.',
    'secFirewall': 'Enable the simulated firewall rules.', 'secPrivacy': 'Show privacy scan results.',
    'secPermissions': 'Query real browser permission states.', 'secScan': 'Allow local storage health scans.',
    'secVault': 'Enable the local privacy vault.',
    'cloudAccount': 'Enable a local account profile.', 'cloudSync': 'Enable the sync queue.',
    'cloudProfile': 'Show the profile card.', 'cloudBackup': 'Allow JSON backup export.',
    'cloudDevices': 'Show the local device roster.',
    'gameLibrary': 'Show the game library.', 'gameAchievements': 'Track game achievements.',
    'gameReaction': 'Enable the reaction game.', 'gameScores': 'Keep local score history.',
    'gameLantern': 'Enable the lantern toy.',
    'hubAudit': 'Show overview audit details.', 'hubFlags': 'Show the flag toggle controls.'
}
FLAG_DESC_ZH = {
    'aiChat': '启用本地 AI 对话面板。', 'aiIntent': '把文字路由到本地意图。',
    'aiActions': '允许 AI 打开应用和切换主题。', 'aiMemory': '保留本地对话记录。',
    'aiSuggest': '显示建议提示按钮。',
    'secFirewall': '启用模拟防火墙规则。', 'secPrivacy': '显示隐私扫描结果。',
    'secPermissions': '查询真实浏览器权限状态。', 'secScan': '允许本地存储健康扫描。',
    'secVault': '启用本地隐私保险箱。',
    'cloudAccount': '启用本地账户资料。', 'cloudSync': '启用同步队列。',
    'cloudProfile': '显示资料卡。', 'cloudBackup': '允许导出 JSON 备份。',
    'cloudDevices': '显示本地设备清单。',
    'gameLibrary': '显示游戏库。', 'gameAchievements': '记录游戏成就。',
    'gameReaction': '启用反应测试小游戏。', 'gameScores': '保留本地分数记录。',
    'gameLantern': '启用灯笼玩具。',
    'hubAudit': '显示总览审计信息。', 'hubFlags': '显示标识切换控件。'
}
for _k, _d in FLAG_DESC_EN.items():
    EN['v26330_flag_' + _k + '_d'] = _d
for _k, _d in FLAG_DESC_ZH.items():
    ZH['v26330_flag_' + _k + '_d'] = _d

LOCAL = {
    'ja-JP': {'app_aibutler3': 'AI バトラー 3.0', 'app_securityhub': 'セキュリティとプライバシー', 'app_gamehub': 'ゲーム ハブ', 'v26330_export': 'JSON を書き出す'},
    'ko-KR': {'app_aibutler3': 'AI 버틀러 3.0', 'app_securityhub': '보안 및 개인 정보', 'app_gamehub': '게임 허브', 'v26330_export': 'JSON 내보내기'},
    'fr-FR': {'app_aibutler3': 'Assistant IA 3.0', 'app_securityhub': 'Sécurité et confidentialité', 'app_gamehub': 'Centre de jeux', 'v26330_export': 'Exporter JSON'},
    'de-DE': {'app_aibutler3': 'KI-Assistent 3.0', 'app_securityhub': 'Sicherheit & Datenschutz', 'app_gamehub': 'Spielhub', 'v26330_export': 'JSON exportieren'},
    'es-ES': {'app_aibutler3': 'Asistente IA 3.0', 'app_securityhub': 'Seguridad y privacidad', 'app_gamehub': 'Centro de juegos', 'v26330_export': 'Exportar JSON'},
    'pt-BR': {'app_aibutler3': 'Assistente IA 3.0', 'app_securityhub': 'Segurança e privacidade', 'app_gamehub': 'Central de jogos', 'v26330_export': 'Exportar JSON'},
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    base.update(LOCAL.get(code, {}))
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '26330 locale key sets differ'
assert len(KEY_LIST) == 196, 'unexpected 26330 key count: %d' % len(KEY_LIST)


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
