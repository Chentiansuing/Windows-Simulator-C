# -*- coding: utf-8 -*-
"""Tester 26330.7001 - 11-language patch (BIOS, layouts, shortcuts, awards, Run/Settings 2.0)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (english, simplified chinese) - one table guarantees identical key sets.
PAIRS = {
    'wn7001_title': ('Tester 26330.7001 - BIOS & Desktop Edition', 'Tester 26330.7001 — BIOS 与桌面版'),
    'wn_desc7001': ('A simulated pre-boot BIOS with real POST steps and setup, four fullscreen layouts, twelve new shortcuts, a system-process BSOD guard, W11SIM-Award, and completely upgraded Run and Settings.', '启动前模拟 BIOS：真实 POST 步骤与设置界面；四套全屏布局、十二条新快捷键、结束系统进程蓝屏保护、W11SIM-Award，以及全面升级的运行与设置。'),
    'wn_v7001': ('SIMULATED BIOS · FULLSCREEN LAYOUTS · W11SIM-AWARD · RUN / SETTINGS 2.0', '模拟 BIOS · 全屏布局 · W11SIM-AWARD · 运行/设置 2.0'),
    'wn7001_bios': ('Pre-boot BIOS', '启动前 BIOS'),
    'wn7001_bios_d': ('An eight-step POST sequence runs before the boot animation, with F2/Del setup, boot order, Secure Boot, TPM, fast boot and skip keys.', '启动动画前执行八步 POST 自检；支持 F2/Del 设置、启动顺序、安全启动、TPM、快速启动与跳过按键。'),
    'wn7001_layout': ('Fullscreen layouts', '全屏布局'),
    'wn7001_layout_d': ('Standard, Focus, Cinema and Canvas layouts reshape the desktop, taskbar and window chrome; Alt+Shift+1...4 switches instantly.', '标准、专注、影院与画布四种布局重塑桌面、任务栏与窗口外观；Alt+Shift+1…4 即时切换。'),
    'wn7001_keys': ('More shortcuts', '更多快捷键'),
    'wn7001_keys_d': ('Twelve new combinations cover BIOS replay, setup, layout cycling, Run 2.0, Settings 2.0, W11SIM-Award and the audit hub, with usage tracking.', '十二条新组合键覆盖 BIOS 重播、设置、布局循环、运行 2.0、设置 2.0、W11SIM-Award 与审计中心，并记录使用次数。'),
    'wn7001_proc': ('System process BSOD', '结束系统进程蓝屏'),
    'wn7001_proc_d': ('Ending a protected system process in Task Manager now shows a real stop code and a simulated blue screen, followed by automatic recovery.', '在任务管理器中结束受保护的系统进程会显示真实停止代码与模拟蓝屏，随后自动恢复。'),
    'wn7001_award': ('W11SIM-Award', 'W11SIM-Award'),
    'wn7001_award_d': ('Ten collectable awards track POST, setup, layouts, hotkeys, BSOD recovery, Run 2.0, settings and audit exports.', '十枚可收集勋章记录 POST、设置、布局、快捷键、蓝屏恢复、运行 2.0、设置与审计导出。'),
    'wn7001_apps': ('Run & Settings 2.0', '运行与设置 2.0'),
    'wn7001_apps_d': ('Run gains fuzzy search, categories, history and keyboard navigation; Settings gains a 2.0 toolbar with live 7001 controls. Debugging API.bat keeps all 89 parameters and adds 8 new commands.', '运行支持模糊搜索、分类、历史与键盘导航；设置加入 2.0 工具栏与实时 7001 控件。Debugging API.bat 保留全部 89 个原参数并新增 8 条命令。'),
    'welcome_body_7001': ('Setup is complete. Windows Simulator Tester 26330.7001 adds the pre-boot BIOS, fullscreen layouts, W11SIM-Award, and Run / Settings 2.0.', '安装已完成。Windows Simulator Tester 26330.7001 加入启动前 BIOS、全屏布局、W11SIM-Award 与运行/设置 2.0。'),
    'c4_g_super7001': ('7001 BIOS, layout, shortcut and award commands', '7001 BIOS、布局、快捷键与勋章命令'),

    'v7001_audit_title': ('Live audit', '实时审计'),
    'v7001_award_d': ('Collect awards by using the simulator features.', '使用模拟器功能来收集勋章。'),
    'v7001_award_list': ('Award cabinet', '勋章柜'),
    'v7001_award_progress': ('Your collection', '你的收藏'),
    'v7001_award_on': ('Unlocked', '已解锁'),
    'v7001_award_off': ('Locked', '未解锁'),
    'v7001_award_recent': ('Latest', '最近获得'),
    'v7001_award_toast': ('Award unlocked: {n}', '勋章解锁：{n}'),
    'v7001_awards': ('Awards', '勋章'),
    'v7001_bios_d': ('Simulated POST, boot configuration and setup keys.', '模拟 POST 自检、启动配置与设置按键。'),
    'v7001_bios_hint': ('F2 / Del: Setup    Esc / Enter: Skip POST    Alt+Shift+1…4: Layout', 'F2 / Del：设置    Esc / Enter：跳过自检    Alt+Shift+1…4：切换布局'),
    'v7001_bios_line_1': ('W11SIM BIOS (C) 2026 Simulator Edition', 'W11SIM BIOS (C) 2026 模拟器版'),
    'v7001_bios_line_2': ('CPU: W11SIM Virtual Processor - checking microcode... OK', 'CPU：W11SIM 虚拟处理器 - 正在检查微码... 正常'),
    'v7001_bios_line_3': ('Memory test: 16384 MB OK', '内存检测：16384 MB 正常'),
    'v7001_bios_line_4': ('Detecting storage controller... NVMe controller found', '正在检测存储控制器... 已找到 NVMe 控制器'),
    'v7001_bios_line_5': ('TPM 2.0: ready    Secure Boot: enabled', 'TPM 2.0：就绪    安全启动：已启用'),
    'v7001_bios_line_6': ('Loading boot configuration from simulated NVRAM... OK', '正在从模拟 NVRAM 加载启动配置... 正常'),
    'v7001_bios_line_7': ('Initialising Windows Simulator Tester 26330.7001...', '正在初始化 Windows Simulator Tester 26330.7001...'),
    'v7001_bios_line_8': ('Handing off to boot manager.', '正在移交启动管理器。'),
    'v7001_bios_log': ('POST log', '自检日志'),
    'v7001_bios_meta': ('Boot: {o}    Secure Boot: {s}    TPM: {t}', '启动：{o}    安全启动：{s}    TPM：{t}'),
    'v7001_bios_state': ('Firmware state', '固件状态'),
    'v7001_bios_actions': ('BIOS actions', 'BIOS 操作'),
    'v7001_boot_order': ('Boot order', '启动顺序'),
    'v7001_bsod_proc': ('A protected system process was ended: {n}', '一个受保护的系统进程被结束：{n}'),
    'v7001_bsod_recovered': ('Recovered after ending {n}.', '结束 {n} 后已恢复。'),
    'v7001_bsod_title': ('Your device encountered a problem and needs to restart.', '你的设备遇到问题，需要重新启动。'),
    'v7001_cancel': ('Cancel', '取消'),
    'v7001_diag_apps': ('Seven 7001 apps registered', '七个 7001 应用已注册'),
    'v7001_diag_award': ('Ten awards available', '十枚勋章可用'),
    'v7001_diag_bios': ('BIOS hooks and configuration live', 'BIOS 钩子与配置生效'),
    'v7001_diag_flags': ('Twelve flags on by default', '十二项标识默认开启'),
    'v7001_diag_keys': ('Twelve shortcuts hooked', '十二条快捷键已挂钩'),
    'v7001_diag_layout': ('Four layouts available', '四套布局可用'),
    'v7001_diag_proc': ('Task manager guard and five stop codes', '任务管理器保护与五种停止代码'),
    'v7001_diag_run': ('Run 2.0 upgrade and command index', '运行 2.0 升级与命令索引'),
    'v7001_diag_settings': ('Settings 2.0 toolbar active', '设置 2.0 工具栏生效'),
    'v7001_empty': ('Nothing recorded yet.', '暂时没有记录。'),
    'v7001_export': ('Export audit', '导出审计'),
    'v7001_export_failed': ('Export failed in this browser.', '此浏览器中导出失败。'),
    'v7001_exported': ('Audit exported.', '审计已导出。'),
    'v7001_fast_boot': ('Fast boot', '快速启动'),
    'v7001_flags': ('Feature flags', '功能标识'),
    'v7001_group_bios': ('BIOS', 'BIOS'),
    'v7001_group_layout': ('Fullscreen layouts', '全屏布局'),
    'v7001_group_keys': ('Shortcuts', '快捷键'),
    'v7001_group_system': ('System protection', '系统保护'),
    'v7001_hub_actions': ('Quick actions', '快捷操作'),
    'v7001_hub_d': ('Every 7001 module, flag and audit number in one place.', '所有 7001 模块、标识与审计数字集中在一页。'),
    'v7001_key_award': ('Open W11SIM-Award', '打开 W11SIM-Award'),
    'v7001_key_bios': ('Replay BIOS POST', '重播 BIOS 自检'),
    'v7001_key_cycle': ('Cycle layout', '循环切换布局'),
    'v7001_key_distinct': ('Distinct keys', '不同按键'),
    'v7001_key_hub': ('Open audit hub', '打开审计中心'),
    'v7001_key_keys': ('Open shortcut sheet', '打开快捷键大全'),
    'v7001_key_layout1': ('Standard layout', '标准布局'),
    'v7001_key_layout2': ('Focus layout', '专注布局'),
    'v7001_key_layout3': ('Cinema layout', '影院布局'),
    'v7001_key_layout4': ('Canvas layout', '画布布局'),
    'v7001_key_list': ('Shortcut list', '快捷键列表'),
    'v7001_key_presses': ('Key presses', '按键次数'),
    'v7001_key_run2': ('Open Run 2.0', '打开运行 2.0'),
    'v7001_key_settings2': ('Open Settings 2.0', '打开设置 2.0'),
    'v7001_key_setup': ('Open BIOS setup', '打开 BIOS 设置'),
    'v7001_key_stats': ('Shortcut stats', '快捷键统计'),
    'v7001_keys': ('Shortcuts', '快捷键'),
    'v7001_keys_d': ('Twelve new combinations with live usage counters.', '十二条新组合键，带实时使用计数。'),
    'v7001_layout_applied': ('Layout applied: {n}', '布局已应用：{n}'),
    'v7001_layout_d': ('Four desktop layouts with a live art preview.', '四种桌面布局，带实时预览图。'),
    'v7001_layout_gallery': ('Layout gallery', '布局库'),
    'v7001_layout_keys': ('Layout hotkeys', '布局热键'),
    'v7001_layouts': ('Layouts', '布局'),
    'v7001_off': ('Feature disabled', '功能已关闭'),
    'v7001_on': ('On', '开启'),
    'v7001_open_setup': ('Open BIOS setup', '打开 BIOS 设置'),
    'v7001_post_count': ('POST runs', '自检次数'),
    'v7001_post_speed': ('POST speed', '自检速度'),
    'v7001_replay_post': ('Replay POST', '重播自检'),
    'v7001_run2_emptyhist': ('No recent commands', '暂无最近命令'),
    'v7001_run2_go': ('Run', '运行'),
    'v7001_run2_hint': ('Enter to run the highlighted command. History is saved locally.', '按 Enter 运行高亮命令。历史记录只保存在本机。'),
    'v7001_run2_none': ('No matching command.', '没有匹配的命令。'),
    'v7001_run2_ph': ('Type a command, app or award...', '输入命令、应用或勋章...'),
    'v7001_run2_sub': ('Search apps, commands and your history.', '搜索应用、命令与历史记录。'),
    'v7001_run2_title': ('Run 2.0', '运行 2.0'),
    'v7001_save_exit': ('Save & exit', '保存并退出'),
    'v7001_secure_boot': ('Secure Boot', '安全启动'),
    'v7001_set_about': ('About', '关于'),
    'v7001_set_accounts': ('Accounts', '账户'),
    'v7001_set_apps': ('Apps', '应用'),
    'v7001_set_award': ('Award', '勋章'),
    'v7001_set_keys': ('Shortcuts', '快捷键'),
    'v7001_set_layout': ('Layout', '布局'),
    'v7001_set_personal': ('Personalisation', '个性化'),
    'v7001_set_proc': ('Process guard', '进程保护'),
    'v7001_set_system': ('System', '系统'),
    'v7001_set_time': ('Time & language', '时间和语言'),
    'v7001_settings2_fallback': ('Settings 2.0 toolbar loaded; the built-in settings page is unavailable in this context.', '设置 2.0 工具栏已加载；此环境下内置设置页不可用。'),
    'v7001_settings2_sub': ('Classic pages plus live 7001 controls.', '经典页面加上实时 7001 控件。'),
    'v7001_settings2_title': ('Settings 2.0', '设置 2.0'),
    'v7001_setup_saved': ('BIOS settings saved locally.', 'BIOS 设置已保存在本机。'),
    'v7001_setup_title': ('W11SIM BIOS Setup 7001', 'W11SIM BIOS 设置 7001'),
    'v7001_skip_post': ('Skip POST', '跳过自检'),
    'v7001_tpm': ('TPM 2.0', 'TPM 2.0'),
    'v7001_visits': ('visits', '次使用'),

    'v7001_flag_postScreen': ('Simulated POST screen', '模拟自检画面'),
    'v7001_flag_biosSetup': ('BIOS setup utility', 'BIOS 设置程序'),
    'v7001_flag_bootLog': ('POST log', '自检日志'),
    'v7001_flag_focusLayout': ('Focus layout', '专注布局'),
    'v7001_flag_cinemaLayout': ('Cinema layout', '影院布局'),
    'v7001_flag_canvasLayout': ('Canvas layout', '画布布局'),
    'v7001_flag_keyHints': ('Shortcut sheet', '快捷键大全'),
    'v7001_flag_keySound': ('Shortcut sound', '快捷键音效'),
    'v7001_flag_keyAudit': ('Shortcut audit', '快捷键审计'),
    'v7001_flag_procGuard': ('System process guard', '系统进程保护'),
    'v7001_flag_awardCenter': ('W11SIM-Award centre', 'W11SIM-Award 中心'),
    'v7001_flag_run2Settings2': ('Run / Settings 2.0', '运行/设置 2.0'),

    'v7001_boot_nvme': ('NVMe SSD', 'NVMe 固态硬盘'),
    'v7001_boot_ssd': ('SATA SSD', 'SATA 固态硬盘'),
    'v7001_boot_usb': ('USB drive', 'U 盘'),
    'v7001_boot_network': ('Network boot', '网络启动'),
    'v7001_speed_normal': ('Normal', '正常'),
    'v7001_speed_fast': ('Fast', '快速'),

    'v7001_layout_standard': ('Standard', '标准'),
    'v7001_layout_standard_d': ('The familiar Windows 11 desktop with all chrome visible.', '熟悉的 Windows 11 桌面，保留全部界面元素。'),
    'v7001_layout_focus': ('Focus', '专注'),
    'v7001_layout_focus_d': ('Dim the taskbar and desktop icons, keep windows in the spotlight.', '淡化任务栏与桌面图标，让窗口成为焦点。'),
    'v7001_layout_cinema': ('Cinema', '影院'),
    'v7001_layout_cinema_d': ('Letterboxed wallpaper and centred windows for a presentation feel.', '壁纸加入宽银幕效果，窗口居中，适合演示。'),
    'v7001_layout_canvas': ('Canvas', '画布'),
    'v7001_layout_canvas_d': ('Soft blurred wallpaper with translucent window surfaces.', '柔和模糊壁纸，窗口表面呈半透明质感。'),

    'v7001_award_post': ('First POST', '首次自检'),
    'v7001_award_post_d': ('Complete a simulated BIOS power-on self test.', '完成一次模拟 BIOS 加电自检。'),
    'v7001_award_setup': ('Firmware Tinkerer', '固件玩家'),
    'v7001_award_setup_d': ('Open the BIOS setup utility.', '打开 BIOS 设置程序。'),
    'v7001_award_boot': ('Handoff', '顺利移交'),
    'v7001_award_boot_d': ('Let the BIOS hand over to the boot manager.', '让 BIOS 顺利移交启动管理器。'),
    'v7001_award_layout': ('Four Corners', '四通八达'),
    'v7001_award_layout_d': ('Try all four fullscreen layouts.', '体验全部四套全屏布局。'),
    'v7001_award_hotkey': ('Keyboard Pilot', '快捷键飞行员'),
    'v7001_award_hotkey_d': ('Use five different new shortcuts.', '使用五种不同的新快捷键。'),
    'v7001_award_bsod': ('Blue Screen Survivor', '蓝屏幸存者'),
    'v7001_award_bsod_d': ('End a protected system process and recover.', '结束受保护的系统进程并成功恢复。'),
    'v7001_award_award': ('Collector', '收藏家'),
    'v7001_award_award_d': ('Open the W11SIM-Award cabinet.', '打开 W11SIM-Award 勋章柜。'),
    'v7001_award_run2': ('Power Runner', '运行高手'),
    'v7001_award_run2_d': ('Execute a command in Run 2.0.', '在运行 2.0 中执行命令。'),
    'v7001_award_settings2': ('Control Room', '控制室'),
    'v7001_award_settings2_d': ('Change something from the Settings 2.0 toolbar.', '通过设置 2.0 工具栏更改选项。'),
    'v7001_award_audit': ('Auditor', '审计员'),
    'v7001_award_audit_d': ('Export the 7001 audit JSON.', '导出 7001 审计 JSON。'),
}

APP_NAMES = {
    'bioslab': ('BIOS Lab', '模拟 BIOS'),
    'layoutlab': ('Layout Lab', '全屏布局'),
    'keymap': ('Shortcut Sheet', '快捷键大全'),
    'award': ('W11SIM-Award', 'W11SIM-Award'),
    'run2': ('Run 2.0', '运行 2.0'),
    'settings2': ('Settings 2.0', '设置 2.0'),
    'superhub7001': ('7001 Super Hub', '701 超级中心'),
}
LOCAL = {
    'ja-JP': {'bioslab': 'BIOS ラボ', 'layoutlab': 'レイアウト ラボ', 'keymap': 'ショートカット一覧',
              'award': 'W11SIM-Award', 'run2': '実行 2.0', 'settings2': '設定 2.0', 'superhub7001': 'スーパーハブ 7001'},
    'ko-KR': {'bioslab': 'BIOS 랩', 'layoutlab': '레이아웃 랩', 'keymap': '단축키 목록',
              'award': 'W11SIM-Award', 'run2': '실행 2.0', 'settings2': '설정 2.0', 'superhub7001': '슈퍼 허브 7001'},
    'fr-FR': {'bioslab': 'Labo BIOS', 'layoutlab': 'Labo de mise en page', 'keymap': 'Raccourcis',
              'award': 'W11SIM-Award', 'run2': 'Exécuter 2.0', 'settings2': 'Paramètres 2.0', 'superhub7001': 'Super hub 7001'},
    'de-DE': {'bioslab': 'BIOS-Labor', 'layoutlab': 'Layout-Labor', 'keymap': 'Tastenkürzel',
              'award': 'W11SIM-Award', 'run2': 'Ausführen 2.0', 'settings2': 'Einstellungen 2.0', 'superhub7001': 'Super-Hub 7001'},
    'es-ES': {'bioslab': 'Laboratorio BIOS', 'layoutlab': 'Laboratorio de diseño', 'keymap': 'Atajos',
              'award': 'W11SIM-Award', 'run2': 'Ejecutar 2.0', 'settings2': 'Configuración 2.0', 'superhub7001': 'Supercentro 7001'},
    'pt-BR': {'bioslab': 'Laboratório BIOS', 'layoutlab': 'Laboratório de layout', 'keymap': 'Atalhos',
              'award': 'W11SIM-Award', 'run2': 'Executar 2.0', 'settings2': 'Configurações 2.0', 'superhub7001': 'Superhub 7001'},
}

EN = {}
ZH = {}
for k, pair in PAIRS.items():
    EN[k] = pair[0]
    ZH[k] = pair[1]
for t, pair in APP_NAMES.items():
    EN['app_' + t] = pair[0]
    ZH['app_' + t] = pair[1]
    EN['v7001_link_' + t] = 'Open ' + pair[0]
    ZH['v7001_link_' + t] = '打开' + pair[1]

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    extra = LOCAL.get(code, {})
    for k, v in extra.items():
        base['app_' + k] = v
        base['v7001_link_' + k] = ('Open ' + v) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + v)
    for k, pair in APP_NAMES.items():
        base.setdefault('v7001_link_' + k, ('Open ' + pair[0]) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + pair[1]))
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '7001 locale key sets differ'
assert len(KEY_LIST) == 182, 'unexpected 7001 key count: %d' % len(KEY_LIST)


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
