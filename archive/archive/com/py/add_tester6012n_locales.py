# -*- coding: utf-8 -*-
"""Tester 26330.6012 — 11-language locale patch (wallpaper plus, widget lab, 12 flags)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

# (english, simplified chinese) — one table guarantees identical key sets.
PAIRS = {
    'wn6012n_title': ('Tester 26330.6012 — Wallpaper & Widget Edition', 'Tester 26330.6012 — 壁纸与小组件版'),
    'wn_desc6012n': ('A stronger wallpaper engine with twelve presets, live filters, overlays, slideshow and local imports — plus a Widget Lab with eight widget types, drag-and-drop ordering and direct injection into the Windows 11 widgets panel.', '更强大的壁纸引擎：12 款预设、实时滤镜、叠层、轮播与本地导入；还有小组件实验室，8 种组件、拖拽排序，并直接注入 Windows 11 小组件面板。'),
    'wn_v6012n': ('WALLPAPER PLUS · WIDGET LAB · 12 FLAGS', '壁纸加强 · 小组件实验室 · 12 项标识'),
    'wn6012n_wall': ('Wallpaper Plus', '壁纸加强'),
    'wn6012n_wall_d': ('Seven Bloom wallpapers plus five gradient presets; blur, brightness, saturation, hue, four fit modes and three overlays applied live to the desktop, with slideshow, local image import and CSS export.', '七张 Bloom 壁纸加五款渐变预设；模糊、亮度、饱和度、色相、四种填充方式与三种叠层实时作用于桌面，并支持轮播、本地图片导入与 CSS 导出。'),
    'wn6012n_widget': ('Widget Lab', '小组件实验室'),
    'wn6012n_widget_d': ('Clock, weather, notes, system, calendar, countdown, quick launch and daily tips; add, drag, resize, edit and export your own widget board.', '时钟、天气、便签、系统、日历、倒计时、快捷启动与每日提示；添加、拖拽、缩放、编辑并导出属于你的小组件画板。'),
    'wn6012n_panel': ('Widgets panel injection', '小组件面板注入'),
    'wn6012n_panel_d': ('Your widgets appear inside the existing Windows 11 widgets panel alongside the built-in cards, with live clock updates and local bridge telemetry.', '你的小组件会出现在现有 Windows 11 小组件面板中，与内置卡片并排显示，并带实时时钟与本机桥接状态。'),
    'wn6012n_flags': ('12 feature flags', '12 项功能标识'),
    'wn6012n_flags_d': ('Three groups, all ON by default. Debugging API.bat keeps all 81 existing parameters and adds 8 new 6012 commands (89 total).', '三组标识全部默认开启。Debugging API.bat 保留全部 81 个原参数，并加入 8 条 6012 命令（共 89 条）。'),
    'welcome_body_6012n': ('Setup is complete. Windows Simulator Tester 26330.6012 adds Wallpaper Plus and the Widget Lab.', '安装已完成。Windows Simulator Tester 26330.6012 加入壁纸加强与小组件实验室。'),
    'v6012n_note_wall': ('Apply a wallpaper, tune the effects and export the result as reusable CSS.', '选择壁纸、调节效果，并把结果导出为可复用的 CSS。'),
    'v6012n_note_widget': ('Build your own widget board and push it into the Windows 11 widgets panel.', '搭建自己的小组件画板，并送入 Windows 11 小组件面板。'),
    'v6012n_note_hub': ('Every 6012 module, flag group and audit number in one place.', '所有 6012 模块、标识组与审计数字集中在一页。'),
    'v6012n_empty': ('Nothing here yet.', '这里还什么都没有～'),
    'v6012n_loading': ('Working…', '正在处理…'),
    'v6012n_idle': ('Waiting for input…', '等待输入…'),
    'v6012n_exported': ('File exported.', '文件已导出。'),
    'v6012n_export': ('Export JSON', '导出 JSON'),
    'v6012n_all_on': ('Enable all', '全部开启'),
    'v6012n_audit_title': ('Live audit', '实时审计'),
    'v6012n_build': ('Build', '版本'),
    'v6012n_registered': ('Registered', '已注册'),
    'v6012n_local_note': ('Everything runs on this machine only. No data is uploaded anywhere.', '一切只在本机运行，数据不会上传到任何地方。'),
    'v6012n_history': ('History', '历史记录'),
    'v6012n_flags': ('Feature flags', '功能标识'),
    'v6012n_apply': ('Apply now', '立即应用'),
    'v6012n_off': ('Feature disabled', '功能已关闭'),
    'v6012n_wall_count': ('Presets', '预设数'),
    'v6012n_wall_current': ('Current', '当前壁纸'),
    'v6012n_wall_slideshow': ('Slideshow', '轮播'),
    'v6012n_wall_gallery': ('Wallpaper gallery', '壁纸库'),
    'v6012n_slide_on': ('Start slideshow', '开启轮播'),
    'v6012n_slide_off': ('Stop slideshow', '停止轮播'),
    'v6012n_wall_export_css': ('Export CSS', '导出 CSS'),
    'v6012n_wall_import': ('Import image', '导入图片'),
    'v6012n_wall_import_note': ('Imported images stay in this browser only; files larger than 1.8 MB are skipped.', '导入的图片只留在这个浏览器里；超过 1.8 MB 的文件会被跳过。'),
    'v6012n_wall_too_big': ('Image is too large (max 1.8 MB).', '图片太大（上限 1.8 MB）。'),
    'v6012n_wall_imported': ('Wallpaper imported.', '壁纸已导入。'),
    'v6012n_wall_applied': ('Wallpaper applied to the desktop.', '壁纸已应用到桌面。'),
    'v6012n_wall_effects': ('Effects & fit', '效果与填充'),
    'v6012n_wall_fit': ('Fit mode', '填充方式'),
    'v6012n_wall_blur': ('Blur (px)', '模糊（像素）'),
    'v6012n_wall_bright': ('Brightness (%)', '亮度（%）'),
    'v6012n_wall_saturate': ('Saturation (%)', '饱和度（%）'),
    'v6012n_wall_hue': ('Hue rotate (°)', '色相旋转（度）'),
    'v6012n_wall_overlay': ('Overlay', '叠层'),
    'v6012n_wall_tint': ('Tint colour', '染色颜色'),
    'v6012n_wall_interval': ('Slide interval (s)', '轮播间隔（秒）'),
    'v6012n_wall_overlay_none': ('None', '无'),
    'v6012n_wall_overlay_tint': ('Colour tint', '色彩染色'),
    'v6012n_wall_overlay_vignette': ('Vignette', '暗角'),
    'v6012n_wall_overlay_aurora': ('Aurora', '极光'),
    'v6012n_wall_custom': ('Imported wallpaper', '导入的壁纸'),
    'v6012n_wg_count': ('Widgets', '组件数'),
    'v6012n_wg_types': ('Types', '种类'),
    'v6012n_wg_panel': ('Panel', '面板'),
    'v6012n_wg_catalog': ('Widget catalog', '组件目录'),
    'v6012n_wg_probe': ('Probe bridge', '探测桥接'),
    'v6012n_wg_refresh_panel': ('Refresh panel', '刷新面板'),
    'v6012n_wg_last': ('Last probe: {t}', '上次探测：{t}'),
    'v6012n_wg_board': ('Your widget board', '你的小组件画板'),
    'v6012n_wg_added': ('Widget added.', '小组件已添加。'),
    'v6012n_wg_moved': ('Widget order saved.', '小组件顺序已保存。'),
    'v6012n_wg_up': ('Move up', '上移'),
    'v6012n_wg_down': ('Move down', '下移'),
    'v6012n_wg_remove': ('Remove', '移除'),
    'v6012n_wg_size': ('Toggle width', '切换宽度'),
    'v6012n_wg_edit': ('Edit widget', '编辑小组件'),
    'v6012n_wg_panel_note': ('Widgets panel refreshed.', '小组件面板已刷新。'),
    'v6012n_wg_city_default': ('Local', '本地'),
    'v6012n_wg_city': ('City name', '城市名称'),
    'v6012n_wg_apps': ('App IDs, comma separated', '应用标识，用逗号分隔'),
    'v6012n_wg_weather_sunny': ('Sunny', '晴'),
    'v6012n_wg_weather_cloudy': ('Cloudy', '多云'),
    'v6012n_wg_weather_rain': ('Rain', '雨'),
    'v6012n_wg_weather_windy': ('Windy', '风'),
    'v6012n_wg_note_default': ('Write the most important thing of today here.', '把今天最重要的事写在这里。'),
    'v6012n_wg_sys_sim': ('Simulated system state — connect the local bridge for telemetry.', '模拟系统状态——连接本机桥接后显示遥测。'),
    'v6012n_wg_cd_set': ('Set a target date', '设置目标日期'),
    'v6012n_wg_cd_days': ('{n} days to go', '还有 {n} 天'),
    'v6012n_wg_cd_past': ('{n} days ago', '已过去 {n} 天'),
}

WALL_PAIRS = {
    '1': ('Bloom 1 · Dawn', '绽放 1 · 黎明'),
    '2': ('Bloom 2 · Tide', '绽放 2 · 潮汐'),
    '3': ('Bloom 3 · Forest', '绽放 3 · 森林'),
    '4': ('Bloom 4 · Ember', '绽放 4 · 余烬'),
    '5': ('Bloom 5 · Orbit', '绽放 5 · 轨道'),
    '6': ('Bloom 6 · Violet', '绽放 6 · 紫罗兰'),
    '7': ('Bloom 7 · Glass', '绽放 7 · 玻璃'),
    '8': ('Gradient · Deep Blue', '渐变 · 深蓝'),
    '9': ('Gradient · Neon Dusk', '渐变 · 霓虹黄昏'),
    '10': ('Gradient · Aurora Green', '渐变 · 极光绿'),
    '11': ('Gradient · Amber Fire', '渐变 · 琥珀火焰'),
    '12': ('Gradient · Ocean Night', '渐变 · 深海之夜'),
}
WIDGET_PAIRS = {
    'clock': ('Clock', '时钟'),
    'weather': ('Weather', '天气'),
    'notes': ('Notes', '便签'),
    'system': ('System', '系统'),
    'calendar': ('Calendar', '日历'),
    'countdown': ('Countdown', '倒计时'),
    'launcher': ('Quick launch', '快捷启动'),
    'tip': ('Daily tip', '每日提示'),
}
TIP_PAIRS = {
    '1': ('Drag a widget by its card to reorder your board.', '按住小组件卡片拖拽即可调整顺序。'),
    '2': ('Wallpaper effects are local. Nothing is uploaded.', '壁纸效果全部在本机计算，不会上传。'),
    '3': ('Use the debugging API to export your widget board as JSON.', '可以通过调试 API 把小组件画板导出为 JSON。'),
    '4': ('Imported wallpapers stay inside this browser profile.', '导入的壁纸只保存在当前浏览器配置中。'),
    '5': ('Feature flags can turn any 6012 module off instantly.', '功能标识可以一键关闭任何 6012 模块。'),
}
APP_PAIRS = {
    'wallpaperlab': ('Wallpaper Lab', '壁纸工坊'),
    'widgetlab': ('Widget Lab', '小组件实验室'),
    'superhub6012': ('Super Hub 6012', '超级中心 6012'),
}
FLAG_PAIRS = {
    'wallLibrary': ('Wallpaper library', '壁纸库'),
    'wallEffects': ('Live effects', '实时效果'),
    'wallSlideshow': ('Slideshow', '轮播'),
    'wallImport': ('Local image import', '本地图片导入'),
    'wallExport': ('CSS export', 'CSS 导出'),
    'wgCatalog': ('Widget catalog', '组件目录'),
    'wgBoard': ('Drag board', '拖拽画板'),
    'wgPanel': ('Widgets panel', '小组件面板'),
    'wgLive': ('Live clock', '实时时钟'),
    'wgExport': ('JSON export', 'JSON 导出'),
    'hubAudit': ('Live audit', '实时审计'),
    'hubFlags': ('Flag controls', '标识控件'),
}
GROUP_PAIRS = {
    'wall': ('Wallpaper', '壁纸'), 'widget': ('Widgets', '小组件'), 'hub': ('Hub', '中心'),
}
CARD_EN = {
    'wall': ('Wallpaper Lab', 'Twelve presets, live filters, slideshow and local import.'),
    'widget': ('Widget Lab', 'Eight widget types with drag, resize, edit and export.'),
    'hub': ('Super Hub', 'All modules, flags and audit numbers in one place.'),
}
CARD_ZH = {
    'wall': ('壁纸工坊', '12 款预设、实时滤镜、轮播与本地导入。'),
    'widget': ('小组件实验室', '8 种组件，支持拖拽、缩放、编辑与导出。'),
    'hub': ('超级中心', '所有模块、标识与审计数字集中一页。'),
}
DIAG_PAIRS = {
    'flags': ('12 flags registered', '12 项标识已注册'),
    'apps': ('All apps registered', '所有应用已注册'),
    'wall': ('Wallpaper hooks attached', '壁纸钩子已接入'),
    'effects': ('Live effects enabled', '实时效果已开启'),
    'widgets': ('Widget board ready', '小组件画板就绪'),
    'panel': ('Panel & live tick attached', '面板与实时刷新已接入'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
for k, (en, zh) in WALL_PAIRS.items():
    EN['v6012n_wall_' + k] = en
    ZH['v6012n_wall_' + k] = zh
for k, (en, zh) in WIDGET_PAIRS.items():
    EN['v6012n_wg_t_' + k] = en
    ZH['v6012n_wg_t_' + k] = zh
for k, (en, zh) in TIP_PAIRS.items():
    EN['v6012n_tip_' + k] = en
    ZH['v6012n_tip_' + k] = zh
for k, (en, zh) in APP_PAIRS.items():
    for prefix in ('app_', 'set_', 'v6012n_link_'):
        key = prefix + k
        EN[key] = ('Open ' + en) if prefix == 'v6012n_link_' else en
        ZH[key] = ('打开' + zh) if prefix == 'v6012n_link_' else zh
for k, (en, zh) in FLAG_PAIRS.items():
    EN['v6012n_flag_' + k] = en
    ZH['v6012n_flag_' + k] = zh
for k, (en, zh) in GROUP_PAIRS.items():
    EN['v6012n_group_' + k] = en
    ZH['v6012n_group_' + k] = zh
for k in CARD_EN:
    EN['v6012n_card_' + k] = CARD_EN[k][0]
    EN['v6012n_card_' + k + '_d'] = CARD_EN[k][1]
    ZH['v6012n_card_' + k] = CARD_ZH[k][0]
    ZH['v6012n_card_' + k + '_d'] = CARD_ZH[k][1]
for k, (en, zh) in DIAG_PAIRS.items():
    EN['v6012n_diag_' + k] = en
    ZH['v6012n_diag_' + k] = zh
EN['c4_g_super6012'] = '6012 wallpaper & widget commands'
ZH['c4_g_super6012'] = '6012 壁纸与小组件命令'

LOCAL = {
    'ja-JP': {'wallpaperlab': '壁纸工房', 'widgetlab': 'ウィジェットラボ', 'superhub6012': 'スーパーハブ 6012'},
    'ko-KR': {'wallpaperlab': '배경화면 공방', 'widgetlab': '위젯 랩', 'superhub6012': '슈퍼 허브 6012'},
    'fr-FR': {'wallpaperlab': 'Atelier de fonds d’écran', 'widgetlab': 'Labo de widgets', 'superhub6012': 'Super hub 6012'},
    'de-DE': {'wallpaperlab': 'Hintergrund-Studio', 'widgetlab': 'Widget-Labor', 'superhub6012': 'Super-Hub 6012'},
    'es-ES': {'wallpaperlab': 'Taller de fondos', 'widgetlab': 'Laboratorio de widgets', 'superhub6012': 'Supercentro 6012'},
    'pt-BR': {'wallpaperlab': 'Estúdio de papéis de parede', 'widgetlab': 'Laboratório de widgets', 'superhub6012': 'Superhub 6012'},
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    extra = LOCAL.get(code, {})
    for k, v in extra.items():
        for prefix in ('app_', 'set_'):
            base[prefix + k] = v
        base['v6012n_link_' + k] = ('Open ' + v) if code not in ('zh-CN', 'zh-TW', 'zh-HK') else ('打开' + v)
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '6012n locale key sets differ'
assert len(KEY_LIST) == 145, 'unexpected 6012n key count: %d' % len(KEY_LIST)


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
