# -*- coding: utf-8 -*-
"""Tester 26330.5032 — 11-language locale patch (4 apps, 14 flags, 6 diagnostics)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (english, simplified chinese) — one table guarantees identical key sets.
PAIRS = {
    'wn5032_title': ('Tester 26330.5032 — Sandbox & Focus Edition', 'Tester 26330.5032 — 沙盒与聚焦版'),
    'wn_desc5032': ('Windows Sandbox availability probe with a real .wsb configuration, a redesigned mouse focus experience and a brand new Icon Pack 4.0.', 'Windows 沙盒可用性探测与真实 .wsb 配置、重新设计的鼠标聚焦体验，以及全新的图标包 4.0。'),
    'wn_v5032': ('SANDBOX LAB · MOUSE FOCUS · ICON PACK 4.0 · 14 FLAGS', '沙盒实验室 · 鼠标聚焦 · 图标包 4.0 · 14 项标识'),
    'wn5032_sandbox': ('Windows Sandbox Lab', 'Windows 沙盒实验室'),
    'wn5032_sandbox_d': ('Probe the real host through the localhost bridge, detect build 18362+, tune memory/network/clipboard/audio and export a genuine .wsb file.', '通过本机桥接探测真实主机、识别 18362 以上版本、调整内存/网络/剪贴板/音频并导出真正的 .wsb 文件。'),
    'wn5032_focus': ('Mouse Focus', '鼠标聚焦'),
    'wn5032_focus_d': ('Four focus ring styles, a hover spotlight, keyboard tab tracking and an optional focus sound — all applied live through non-invasive hooks.', '四种聚焦环样式、悬停聚光、键盘 Tab 跟踪与可选的聚焦音效——全部通过非侵入式钩子实时生效。'),
    'wn5032_icon': ('Icon Pack 4.0', '图标包 4.0'),
    'wn5032_icon_d': ('Twelve redesigned SVG icons with fluent, outline and filled variants; apply an icon to any app and export the whole set as an SVG sprite.', '十二枚重新设计的 SVG 图标，含透彻、描边与填充三种风格；可把图标应用到任意应用并导出整包 SVG sprite。'),
    'wn5032_flags': ('14 feature flags', '14 项功能标识'),
    'wn5032_flags_d': ('Four groups, all ON by default. Debugging API.bat keeps all 73 existing parameters and adds 8 new 5032 commands.', '四组标识全部默认开启。Debugging API.bat 保留全部 73 个原参数，并加入 8 条 5032 命令。'),
    'welcome_body_5032': ('Setup is complete. Windows Simulator Tester 26330.5032 adds Windows Sandbox detection, mouse focus and Icon Pack 4.0.', '安装已完成。Windows Simulator Tester 26330.5032 加入 Windows 沙盒检测、鼠标聚焦与图标包 4.0。'),
    'v5032_note_sandbox': ('Probe the host, tune the .wsb configuration and keep a local session history.', '探测主机、调整 .wsb 配置并保留本机会话历史。'),
    'v5032_note_focus': ('Focus rings, hover spotlight and keyboard tracking — rendered entirely in this browser.', '聚焦环、悬停聚光与键盘跟踪——全部在这个浏览器里渲染。'),
    'v5032_note_icon': ('A redesigned icon set with three pack styles and a one-click SVG sprite export.', '重新设计的图标集，三种包风格，一键导出 SVG sprite。'),
    'v5032_note_hub': ('Every 5032 module, flag group and audit number in one place.', '所有 5032 模块、标识组与审计数字集中在一页。'),
    'v5032_empty': ('Nothing here yet.', '这里还什么都没有～'),
    'v5032_loading': ('Working…', '正在处理…'),
    'v5032_failed': ('Failed', '失败'),
    'v5032_off': ('Feature disabled', '功能已关闭'),
    'v5032_idle': ('Waiting for input…', '等待输入…'),
    'v5032_exported': ('File exported.', '文件已导出。'),
    'v5032_export': ('Export JSON', '导出 JSON'),
    'v5032_all_on': ('Enable all', '全部开启'),
    'v5032_audit_title': ('Live audit', '实时审计'),
    'v5032_build': ('Build', '版本'),
    'v5032_registered': ('Registered', '已注册'),
    'v5032_local_note': ('Everything runs on this machine only. No data is uploaded anywhere.', '一切只在本机运行，数据不会上传到任何地方。'),
    'v5032_history': ('History', '历史记录'),
    'v5032_flags': ('Feature flags', '功能标识'),
    'v5032_sb_state': ('Sandbox state', '沙盒状态'),
    'v5032_sb_unknown': ('Not probed', '未探测'),
    'v5032_sb_ready': ('Available', '可用'),
    'v5032_sb_unavailable': ('Not available', '不可用'),
    'v5032_sb_sessions': ('Sessions', '会话数'),
    'v5032_sb_memory': ('Memory', '内存'),
    'v5032_sb_probe': ('Probe host', '探测主机'),
    'v5032_sb_start': ('Start session', '启动会话'),
    'v5032_sb_stop': ('Stop session', '停止会话'),
    'v5032_sb_export': ('Export .wsb', '导出 .wsb'),
    'v5032_sb_config': ('Current .wsb configuration', '当前 .wsb 配置'),
    'v5032_sb_net': ('Network', '网络'),
    'v5032_sb_clip': ('Clipboard', '剪贴板'),
    'v5032_sb_audio': ('Audio', '音频'),
    'v5032_sb_probe_label': ('Probe Windows Sandbox support on this host through the localhost bridge.', '通过本机桥接探测这台主机是否支持 Windows 沙盒。'),
    'v5032_sb_noapi': ('Local bridge API unavailable — showing simulated state.', '本机桥接 API 不可用——显示模拟状态。'),
    'v5032_sb_build_ok': ('Build {n}: Windows Sandbox is supported.', '版本 {n}：支持 Windows 沙盒。'),
    'v5032_sb_build_old': ('Build {n}: older than 18362, sandbox may be unavailable.', '版本 {n}：低于 18362，沙盒可能不可用。'),
    'v5032_sb_build_unknown': ('Build number not reported; availability is indicative only.', '未报告内部版本号；可用性仅作参考。'),
    'v5032_sb_nt_ok': ('Browser reports Windows NT 10/11.', '浏览器报告 Windows NT 10/11。'),
    'v5032_sb_nt_sim': ('Browser does not report Windows — simulated environment.', '浏览器未报告 Windows——模拟环境。'),
    'v5032_sb_edition_note': ('Windows Sandbox requires Pro/Enterprise and the Windows Sandbox feature enabled.', 'Windows 沙盒需要专业版/企业版并启用「Windows 沙盒」功能。'),
    'v5032_sb_started': ('Session started', '会话已启动'),
    'v5032_sb_stopped': ('Session stopped', '会话已停止'),
    'v5032_sb_session_note': ('Session recorded locally — no VM was launched.', '会话已记录在本机——并未真正启动虚拟机。'),
    'v5032_sb_last': ('Last probe: {t}', '上次探测：{t}'),
    'v5032_sb_note': ('The exported .wsb opens a real Windows Sandbox on a supported host. This page records state only and never launches a VM itself.', '导出的 .wsb 可在受支持主机上打开真实 Windows 沙盒。本页只记录状态，绝不自行启动虚拟机。'),
    'v5032_focus_ring': ('Ring style', '聚焦环样式'),
    'v5032_focus_events': ('Focus events', '聚焦事件'),
    'v5032_focus_sound': ('Focus sound', '聚焦音效'),
    'v5032_focus_hover_on': ('Spotlight: ON', '聚光：开启'),
    'v5032_focus_hover_off': ('Spotlight: OFF', '聚光：关闭'),
    'v5032_focus_sound_on': ('Sound: ON', '音效：开启'),
    'v5032_focus_sound_off': ('Sound: OFF', '音效：关闭'),
    'v5032_focus_demo': ('Generate focus event', '触发聚焦事件'),
    'v5032_focus_demo_ph': ('Try focusing me', '试试聚焦这里'),
    'v5032_focus_note': ('Focus rings, keyboard tracking and the hover spotlight apply to the whole simulated desktop, not just this window.', '聚焦环、键盘跟踪与悬停聚光作用于整个模拟桌面，不只是这个窗口。'),
    'v5032_icon_count': ('Icons', '图标数'),
    'v5032_icon_pack': ('Pack style', '包风格'),
    'v5032_icon_applied': ('Applied', '已应用'),
    'v5032_icon_preview': ('Selected icon', '选中的图标'),
    'v5032_icon_apply': ('Apply to app', '应用到应用'),
    'v5032_icon_sprite': ('Export sprite', '导出 sprite'),
    'v5032_icon_applied_note': ('Icon override saved locally.', '图标覆盖已保存在本机。'),
    'c4_g_super5032': ('5032 Sandbox & Focus commands', '5032 沙盒与聚焦命令'),
}

APP_PAIRS = {
    'sandboxlab': ('Sandbox Lab', '沙盒实验室'),
    'focuslab': ('Focus Lab', '聚焦工作室'),
    'iconstudio': ('Icon Studio 4.0', '图标工坊 4.0'),
    'superhub5032': ('Super Hub 5032', '超级中心 5032'),
}
FLAG_PAIRS = {
    'sbDetect': ('Sandbox detection', '沙盒检测'), 'sbConfig': ('.wsb configuration', '.wsb 配置'),
    'sbSession': ('Session recorder', '会话记录'), 'sbExport': ('.wsb export', '.wsb 导出'),
    'focusRing': ('Focus ring', '聚焦环'), 'focusHover': ('Hover spotlight', '悬停聚光'),
    'focusKeys': ('Keyboard tracking', '键盘跟踪'), 'focusSound': ('Focus sound', '聚焦音效'),
    'iconPack4': ('Icon pack 4.0', '图标包 4.0'), 'iconTheme': ('Pack variants', '包风格'),
    'iconPreview': ('Icon preview', '图标预览'), 'iconExport': ('Sprite export', 'Sprite 导出'),
    'hubAudit': ('Live audit', '实时审计'), 'hubFlags': ('Flag controls', '标识控件'),
}
GROUP_PAIRS = {
    'sandbox': ('Sandbox', '沙盒'), 'focus': ('Mouse focus', '鼠标聚焦'),
    'icon': ('Icons', '图标'), 'hub': ('Hub', '中心'),
}
CARD_PAIRS = {
    'sandbox': ('Sandbox Lab', 'Probe, configure and export a real .wsb file.'),
    'focus': ('Focus Lab', 'Focus rings, spotlight and keyboard tracking.'),
    'icon': ('Icon Studio', 'Redesigned icons with three pack styles.'),
    'hub': ('Super Hub', 'All modules, flags and audit numbers in one place.'),
}
CARD_ZH = {
    'sandbox': ('沙盒实验室', '探测、配置并导出真实的 .wsb 文件。'),
    'focus': ('聚焦工作室', '聚焦环、聚光与键盘跟踪。'),
    'icon': ('图标工坊', '重新设计的图标，三种包风格。'),
    'hub': ('超级中心', '所有模块、标识与审计数字集中一页。'),
}
DIAG_PAIRS = {
    'flags': ('14 flags registered', '14 项标识已注册'),
    'apps': ('All apps registered', '所有应用已注册'),
    'sandbox': ('Sandbox hooks attached', '沙盒探针已接入'),
    'focus': ('Focus hooks attached', '聚焦探针已接入'),
    'icon': ('Icon pack 4.0 attached', '图标包 4.0 已接入'),
    'theme': ('Icon theme applied', '图标主题已应用'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
for k, (en, zh) in APP_PAIRS.items():
    for prefix in ('app_', 'set_', 'v5032_link_'):
        key = prefix + k
        EN[key] = ('Open ' + en) if prefix == 'v5032_link_' else en
        ZH[key] = ('打开' + zh) if prefix == 'v5032_link_' else zh
for k, (en, zh) in FLAG_PAIRS.items():
    EN['v5032_flag_' + k] = en
    ZH['v5032_flag_' + k] = zh
for k, (en, zh) in GROUP_PAIRS.items():
    EN['v5032_group_' + k] = en
    ZH['v5032_group_' + k] = zh
for k, en in CARD_PAIRS.items():
    EN['v5032_card_' + k] = en[0]
    EN['v5032_card_' + k + '_d'] = en[1]
    ZH['v5032_card_' + k] = CARD_ZH[k][0]
    ZH['v5032_card_' + k + '_d'] = CARD_ZH[k][1]
for k, (en, zh) in DIAG_PAIRS.items():
    EN['v5032_diag_' + k] = en
    ZH['v5032_diag_' + k] = zh

LOCAL = {
    'ja-JP': {k: v[0] for k, v in APP_PAIRS.items()},
    'ko-KR': {k: v[0] for k, v in APP_PAIRS.items()},
    'fr-FR': {k: v[0] for k, v in APP_PAIRS.items()},
    'de-DE': {k: v[0] for k, v in APP_PAIRS.items()},
    'es-ES': {k: v[0] for k, v in APP_PAIRS.items()},
    'pt-BR': {k: v[0] for k, v in APP_PAIRS.items()},
}
LOCAL['ja-JP'].update({'sandboxlab': 'サンドボックスラボ', 'focuslab': 'フォーカススタジオ', 'iconstudio': 'アイコン工房 4.0', 'superhub5032': 'スーパーハブ'})
LOCAL['ko-KR'].update({'sandboxlab': '샌드박스 랩', 'focuslab': '포커스 스튜디오', 'iconstudio': '아이콘 스튜디오 4.0', 'superhub5032': '슈퍼 허브'})
LOCAL['fr-FR'].update({'sandboxlab': 'Labo sandbox', 'focuslab': 'Studio de focus', 'iconstudio': 'Atelier d’icônes 4.0', 'superhub5032': 'Super hub'})
LOCAL['de-DE'].update({'sandboxlab': 'Sandbox-Labor', 'focuslab': 'Fokus-Studio', 'iconstudio': 'Icon-Werkstatt 4.0', 'superhub5032': 'Super-Hub'})
LOCAL['es-ES'].update({'sandboxlab': 'Laboratorio de sandbox', 'focuslab': 'Estudio de enfoque', 'iconstudio': 'Taller de iconos 4.0', 'superhub5032': 'Supercentro'})
LOCAL['pt-BR'].update({'sandboxlab': 'Laboratório de sandbox', 'focuslab': 'Estúdio de foco', 'iconstudio': 'Estúdio de ícones 4.0', 'superhub5032': 'Superhub'})

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    extra = LOCAL.get(code, {})
    for k, v in extra.items():
        for prefix in ('app_', 'set_'):
            base[prefix + k] = v
        base['v5032_link_' + k] = ('Open ' + v) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + v)
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '5032 locale key sets differ'
assert len(KEY_LIST) == 119, 'unexpected 5032 key count: %d' % len(KEY_LIST)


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
