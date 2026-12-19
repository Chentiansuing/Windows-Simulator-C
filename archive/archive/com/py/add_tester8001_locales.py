# -*- coding: utf-8 -*-
"""Tester 26330.8001 - 11-language patch (Font Studio + Unified Settings Hub)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (english, simplified chinese) - one table guarantees identical key sets.
PAIRS = {
    'wn8001_title': ('Tester 26330.8001 - Settings Unified Edition', 'Tester 26330.8001 — 设置统一版'),
    'wn_desc8001': ('A full Font Studio with live typography controls and saved CSS variables, plus a Unified Settings Hub that gathers the scattered standalone settings apps into one categorized, searchable place with favorites and direct launch.', '完整的字体工坊：实时排版控件与保存的 CSS 变量；统一设置中心把分散的独立设置应用收拢到一个可搜索、可收藏、可直接启动的分类中心。'),
    'wn_v8001': ('FONT STUDIO · UNIFIED SETTINGS HUB · LIVE PREVIEW · APP MERGE', '字体工坊 · 统一设置中心 · 实时预览 · 应用合并'),
    'wn8001_font': ('Font Studio', '字体工坊'),
    'wn8001_font_d': ('Switch font family, size, weight, line height and letter spacing with instant preview; six one-click presets and persisted CSS variables apply your choice across the whole simulator.', '切换字体族、字号、字重、行距与字距并即时预览；六款一键预设与持久化的 CSS 变量把你的选择应用到整个模拟器。'),
    'wn8001_hub': ('Unified Settings Hub', '统一设置中心'),
    'wn8001_hub_d': ('23 standalone settings apps are grouped into Appearance, System, Productivity and Advanced, with search, favorites and one-click launch from a single hub.', '23 个独立设置应用归入外观、系统、效率与高级四组，在一个中心里即可搜索、收藏并一键启动。'),
    'wn8001_pages': ('Fonts in Settings', '设置中的字体页'),
    'wn8001_pages_d': ('A new Fonts page joins the Settings navigation, plus a 2.0 toolbar linking Fonts, the hub and the studio from any settings screen.', '全新的字体页加入设置导航；2.0 工具栏可从任意设置界面直达字体、设置中心与字体工坊。'),
    'wn8001_flags': ('18 feature flags', '18 项功能标识'),
    'wn8001_flags_d': ('Font, hub and settings groups are all on by default and individually switchable.', '字体、中心与设置三组标识默认全部开启，可逐项开关。'),
    'wn8001_api': ('Debugging API', '调试 API'),
    'wn8001_api_d': ('Keeps all 97 existing parameters and adds 8 new 8001 commands for font control, hub launch and merge audit.', '保留全部 97 个原参数，新增 8 条 8001 命令用于字体控制、中心启动与合并审计。'),
    'welcome_body_8001': ('Setup is complete. Windows Simulator Tester 26330.8001 adds the Font Studio and a Unified Settings Hub that merges the standalone settings apps.', '安装已完成。Windows Simulator Tester 26330.8001 加入字体工坊与合并独立设置应用的统一设置中心。'),
    'c4_g_super8001': ('8001 font, settings hub and merge audit commands', '8001 字体、设置中心与合并审计命令'),

    'app_fontlab': ('Font Studio', '字体工坊'),
    'app_settingshub': ('Unified Settings Hub', '统一设置中心'),
    'app_superhub8001': ('8001 Settings Hub', '8001 设置中心'),

    'v8001_apply': ('Apply', '应用'),
    'v8001_reset': ('Reset', '重置'),
    'v8001_open': ('Open', '打开'),
    'v8001_export': ('Export audit', '导出审计'),
    'v8001_export_done': ('Audit exported to the debug log.', '审计已导出到调试日志。'),
    'v8001_fav_added': ('Added to favorites', '已加入收藏'),
    'v8001_fav_removed': ('Removed from favorites', '已取消收藏'),
    'v8001_audit_title': ('Live audit', '实时审计'),
    'v8001_audit_flags': ('Feature flags on', '已开启标识'),
    'v8001_audit_apps': ('Unified apps', '统一应用'),
    'v8001_audit_font': ('Active font', '当前字体'),
    'v8001_audit_changes': ('Settings changes', '设置更改'),

    'v8001_fontlab_d': ('Type your way - every change is live.', '按你的方式排版 —— 每次更改即时生效。'),
    'v8001_font_preview': ('Live preview', '实时预览'),
    'v8001_preview_line': ('The quick brown fox jumps over the lazy dog.', '敏捷的棕色狐狸跳过懒惰的狗。'),
    'v8001_font_family': ('Font family', '字体族'),
    'v8001_font_size': ('Font size', '字号'),
    'v8001_font_weight': ('Font weight', '字重'),
    'v8001_font_spacing': ('Spacing', '间距'),
    'v8001_line_height': ('Line height', '行距'),
    'v8001_letter_spacing': ('Letter spacing', '字距'),
    'v8001_font_presets': ('Presets', '预设'),
    'v8001_font_actions': ('Actions', '操作'),
    'v8001_font_meta': ('Active: {n} · applied {c} times', '当前：{n} · 已应用 {c} 次'),
    'v8001_font_applied': ('Preset applied: {n}', '已应用预设：{n}'),
    'v8001_font_applied_global': ('Font applied across the simulator.', '字体已应用到整个模拟器。'),
    'v8001_font_reset': ('Font reset to default.', '字体已恢复默认。'),

    'v8001_hub_d': ('All your settings, one place.', '所有设置，一处可达。'),
    'v8001_hub_search': ('Search settings apps...', '搜索设置应用…'),
    'v8001_hub_favorites': ('Favorites', '收藏'),
    'v8001_hub_no_fav': ('Star an app to pin it here for quick access.', '点击星标可将应用固定到这里以便快速访问。'),
    'v8001_hub_meta': ('{n} apps merged · visited {c} times', '已合并 {n} 个应用 · 访问 {c} 次'),
    'v8001_hub_home_d': ('Your gateway to every Tester setting.', '通往所有 Tester 设置的入口。'),
    'v8001_hub_home_cards': ('Quick launch', '快速启动'),
    'v8001_hub_home_actions': ('Tools', '工具'),
    'v8001_hub_home_meta': ('Windows Simulator Tester {v} — Settings Unified Edition', 'Windows Simulator Tester {v} — 设置统一版'),
    'v8001_group_appearance': ('Appearance', '外观'),
    'v8001_group_system': ('System', '系统'),
    'v8001_group_productivity': ('Productivity', '效率'),
    'v8001_group_advanced': ('Advanced', '高级'),
    'v8001_hub_appearance': ('Look, theme, colors and icons', '外观、主题、颜色与图标'),
    'v8001_hub_system': ('Boot, layout, power and security', '启动、布局、电源与安全'),
    'v8001_hub_productivity': ('Shortcuts, run and awards', '快捷键、运行与勋章'),
    'v8001_hub_advanced': ('Migration, bridge and debugging', '迁移、桥接与调试'),

    'v8001_page_fonts': ('Fonts', '字体'),
    'v8001_open_font_settings': ('Font settings', '字体设置'),
    'v8001_open_settings': ('Open Settings', '打开设置'),
    'v8001_open_font_studio': ('Open Font Studio', '打开字体工坊'),
    'v8001_open_font_studio_desc': ('Full controls, live preview and presets', '完整控件、实时预览与预设'),
    'v8001_settings_font_group': ('Typography', '排版'),
    'v8001_settings_hub_group': ('Unified Settings', '统一设置'),
    'v8001_settings_preset_desc': ('Start from a ready-made look', '从现成方案开始'),
    'v8001_settings_family_desc': ('Choose a font family', '选择字体族'),
    'v8001_settings_size_desc': ('Text size in pixels', '文字大小（像素）'),
    'v8001_settings_weight_desc': ('Thickness of the text', '文字粗细'),
    'v8001_settings_hub_desc': ('Open the hub of all settings apps', '打开所有设置应用的中心'),

    'v8001_diag_flags': ('18 flags on by default', '18 项标识默认开启'),
    'v8001_diag_apps': ('Three 8001 apps registered', '三个 8001 应用已注册'),
    'v8001_diag_font': ('Font CSS variables live', '字体 CSS 变量已生效'),
    'v8001_diag_hub': ('23 apps in four groups', '23 个应用分为四组'),
    'v8001_diag_settings': ('Fonts page in Settings', '字体页已加入设置'),
    'v8001_link_fontlab': ('Open Font Studio', '打开字体工坊'),
    'v8001_link_settingshub': ('Open the unified Settings Hub', '打开统一设置中心'),
    'v8001_link_superhub8001': ('Open the 8001 hub', '打开 8001 中心'),
}

# Localized app names for the three new apps (other locales fall back to English).
APP_NAMES = {
    'fontlab': ('Font Studio', '字体工坊'),
    'settingshub': ('Unified Settings Hub', '统一设置中心'),
    'superhub8001': ('8001 Settings Hub', '8001 设置中心'),
}
LOCAL = {
    'ja-JP': {'fontlab': 'フォント工房', 'settingshub': '統合設定ハブ', 'superhub8001': '8001 設定ハブ'},
    'ko-KR': {'fontlab': '글꼴 스튜디오', 'settingshub': '통합 설정 허브', 'superhub8001': '8001 설정 허브'},
    'fr-FR': {'fontlab': 'Studio de polices', 'settingshub': 'Hub des paramètres', 'superhub8001': 'Hub 8001'},
    'de-DE': {'fontlab': 'Schrift-Studio', 'settingshub': 'Einstellungs-Hub', 'superhub8001': '8001-Hub'},
    'es-ES': {'fontlab': 'Estudio de fuentes', 'settingshub': 'Centro de ajustes', 'superhub8001': 'Centro 8001'},
    'pt-BR': {'fontlab': 'Estúdio de fontes', 'settingshub': 'Hub de configurações', 'superhub8001': 'Hub 8001'},
}

EN = {}
ZH = {}
for k, pair in PAIRS.items():
    EN[k] = pair[0]
    ZH[k] = pair[1]

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    extra = LOCAL.get(code, {})
    for k, name in extra.items():
        base['app_' + k] = name
        base['v8001_link_' + k] = ('Open ' + name) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + name)
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '8001 locale key sets differ'
assert len(KEY_LIST) == 82, 'unexpected 8001 key count: %d' % len(KEY_LIST)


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
