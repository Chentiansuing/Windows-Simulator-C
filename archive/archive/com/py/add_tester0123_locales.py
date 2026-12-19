# -*- coding: utf-8 -*-
"""Tester 26311.0123 — 11-language locale patch (Second Developer Release)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn0123_title': 'Tester 26311.0123 — Second Developer Release | December, 2026',
    'wn_desc0123': 'Icon Pack 3.0 unifies 37 glyphs in four styles; Lucent Fluent UI adds acrylic, mica, frosted and clear materials with live radius, blur and shadow; plus ripple, focus rings and skeleton detail.',
    'wn_v0123': 'ICON PACK 3.0 · LUCENT FLUENT UI · MICRO INTERACTIONS · 12 FLAGS · DEVELOPER RELEASE',
    'wn0123_icons': 'Icon Pack 3.0',
    'wn0123_icons_d': '37 coherent line glyphs cover every Start tile, with Fluent, outline, soft and mono styles that apply instantly.',
    'wn0123_fluent': 'Lucent Fluent UI',
    'wn0123_fluent_d': 'Windows, Start, quick panel and notification center share acrylic, mica, frosted and clear materials with live radius, blur and shadow controls.',
    'wn0123_details': 'Delightful details',
    'wn0123_details_d': 'Button ripples, keyboard focus rings, skeletons, smooth scrolling and a reduced-motion switch add fine feedback to every interaction.',
    'wn0123_flags': '12 new feature flags',
    'wn0123_flags_d': 'Icons, materials, ripple, focus, skeleton, scrolling and reduced motion are all on by default and join the existing flag registry.',
    'wn0123_panel': 'Design & Icon center',
    'wn0123_panel_d': 'A new Design & Icons app with Icon, Material and Detail tabs, full JSON report export, Settings page, Command Palette entry and diagnostics.',
    'wn0123_compat': 'Backward compatible',
    'wn0123_compat_d': 'The 9001 apps, 7130 SimEngine and 6438 feedback, sound and BSOD features remain intact; the visual layer changes no logic.',
    'welcome_body_0123': 'Setup is complete. Windows Simulator Tester 26311.0123 Second Developer Release, December 2026.',
    'app_fluent3': 'Design & Icons',
    'set_fluent3': 'Design & Icons',
    'v0123_link_d': 'Open icon library, materials and detail options',
    'v0123_tab_icons': 'Icons',
    'v0123_tab_materials': 'Materials',
    'v0123_tab_details': 'Details',
    'v0123_icon_count': 'unified glyphs',
    'v0123_style': 'Icon style',
    'v0123_style_fluent': 'Fluent',
    'v0123_style_outline': 'Outline',
    'v0123_style_soft': 'Soft',
    'v0123_style_mono': 'Mono',
    'v0123_export': 'Export JSON',
    'v0123_exported': 'Design report exported',
    'v0123_glyph': 'Glyph: {n}',
    'v0123_icons_note': 'Click a glyph to copy its use reference. The same set is applied to Start tiles.',
    'v0123_material': 'Material',
    'v0123_mat_acrylic': 'Acrylic',
    'v0123_mat_mica': 'Mica',
    'v0123_mat_frosted': 'Frosted',
    'v0123_mat_clear': 'Clear',
    'v0123_radius': 'Corner radius',
    'v0123_blur': 'Blur',
    'v0123_shadow': 'Shadow',
    'v0123_sample_title': 'Lucent surface sample',
    'v0123_sample_d': 'The values above are applied to windows and panels immediately.',
    'v0123_material_note': 'Materials adapt to light and dark themes automatically.',
    'v0123_detail_i3Enabled': 'Icon Pack 3.0',
    'v0123_detail_i3Tiles': 'Unified Start tiles',
    'v0123_detail_i3Fluent': 'Lucent Fluent surfaces',
    'v0123_detail_i3Acrylic': 'Acrylic material',
    'v0123_detail_i3Shadow': 'Elevated shadows',
    'v0123_detail_i3Radius': 'Adaptive corner radius',
    'v0123_detail_i3Ripple': 'Button ripples',
    'v0123_detail_i3Focus': 'Keyboard focus rings',
    'v0123_detail_i3Skeleton': 'Skeleton loading',
    'v0123_detail_i3Smooth': 'Smooth scrolling',
    'v0123_detail_i3Reduced': 'Reduced motion',
    'v0123_skeleton_demo': 'Skeleton preview',
    'v0123_details_note': 'Reduced motion overrides animations for accessibility.',
    'v0123_diag_flags': '0123 default-on flags active',
    'v0123_diag_icons': '0123 icon pack loaded',
    'v0123_diag_sprite': '0123 SVG sprite present',
    'v0123_diag_style': '0123 design app registered',
}

ZH = {
    'wn0123_title': 'Tester 26311.0123 第二个开发者版本 | 2026 年 12 月',
    'wn_desc0123': '图标包 3.0 统一了 37 枚图标与四种风格；透彻 Fluent UI 带来亚克力、云母、磨砂与清透材质，以及圆角、模糊、阴影实时调节；另加涟漪、焦点环、骨架屏等惊艳细节。',
    'wn_v0123': '图标包 3.0 · 透彻 Fluent UI · 微交互 · 12 项标识 · 开发者版本',
    'wn0123_icons': '图标包 3.0',
    'wn0123_icons_d': '37 枚统一线性图标覆盖全部应用磁贴，支持 Fluent、线性、柔和、单色四种风格，一键切换即时生效。',
    'wn0123_fluent': '透彻 Fluent UI',
    'wn0123_fluent_d': '窗口、开始菜单、快速面板与通知中心统一采用亚克力、云母、磨砂、清透材质，圆角、模糊与阴影均可实时调节。',
    'wn0123_details': '惊艳细节',
    'wn0123_details_d': '按钮涟漪、键盘焦点环、骨架屏、平滑滚动与减少动态开关，让每次交互都有细腻反馈。',
    'wn0123_flags': '12 项新标识',
    'wn0123_flags_d': '图标、材质、涟漪、焦点、骨架、滚动、减少动效等开关全部默认开启，并接入既有功能标识体系。',
    'wn0123_panel': '设计与图标中心',
    'wn0123_panel_d': '新增“设计与图标”应用，含图标库、材质与细节三个页签，支持完整 JSON 报告导出、设置页、命令面板与诊断。',
    'wn0123_compat': '兼容旧版',
    'wn0123_compat_d': '9001 的九大应用、7130 的 SimEngine 与 6438 的反馈/音效/蓝屏全部保持可用，视觉层不改变任何功能逻辑。',
    'welcome_body_0123': '安装已完成。Windows Simulator Tester 26311.0123 第二个开发者版本，2026 年 12 月。',
    'app_fluent3': '设计与图标', 'set_fluent3': '设计与图标',
    'v0123_link_d': '打开图标库、材质与细节选项',
    'v0123_tab_icons': '图标', 'v0123_tab_materials': '材质', 'v0123_tab_details': '细节',
    'v0123_icon_count': '枚统一图标', 'v0123_style': '图标风格',
    'v0123_style_fluent': '流畅', 'v0123_style_outline': '线性',
    'v0123_style_soft': '柔和', 'v0123_style_mono': '单色',
    'v0123_export': '导出 JSON', 'v0123_exported': '设计报告已导出',
    'v0123_glyph': '图标：{n}',
    'v0123_icons_note': '点击图标可复制其引用代码。同一套图标也应用在开始菜单磁贴上。',
    'v0123_material': '材质', 'v0123_mat_acrylic': '亚克力', 'v0123_mat_mica': '云母',
    'v0123_mat_frosted': '磨砂', 'v0123_mat_clear': '清透',
    'v0123_radius': '圆角', 'v0123_blur': '模糊', 'v0123_shadow': '阴影',
    'v0123_sample_title': '透彻表面示例',
    'v0123_sample_d': '上述数值会立即应用到窗口与面板。',
    'v0123_material_note': '材质会自动适配浅色与深色主题。',
    'v0123_detail_i3Enabled': '图标包 3.0', 'v0123_detail_i3Tiles': '统一开始磁贴',
    'v0123_detail_i3Fluent': '透彻 Fluent 表面', 'v0123_detail_i3Acrylic': '亚克力材质',
    'v0123_detail_i3Shadow': '悬浮阴影', 'v0123_detail_i3Radius': '自适应圆角',
    'v0123_detail_i3Ripple': '按钮涟漪', 'v0123_detail_i3Focus': '键盘焦点环',
    'v0123_detail_i3Skeleton': '骨架屏', 'v0123_detail_i3Smooth': '平滑滚动',
    'v0123_detail_i3Reduced': '减少动态',
    'v0123_skeleton_demo': '骨架屏预览',
    'v0123_details_note': '减少动态会覆盖动画，以满足无障碍需求。',
    'v0123_diag_flags': '0123 默认开启标识已生效',
    'v0123_diag_icons': '0123 图标包已加载',
    'v0123_diag_sprite': '0123 SVG 图标集已就位',
    'v0123_diag_style': '0123 设计应用已注册',
}

LOCAL = {
    'ja-JP': {'app_fluent3': 'デザインとアイコン', 'v0123_export': 'JSON を書き出す', 'v0123_style': 'アイコンスタイル'},
    'ko-KR': {'app_fluent3': '디자인 및 아이콘', 'v0123_export': 'JSON 내보내기', 'v0123_style': '아이콘 스타일'},
    'fr-FR': {'app_fluent3': 'Design et icônes', 'v0123_export': 'Exporter JSON', 'v0123_style': 'Style d’icônes'},
    'de-DE': {'app_fluent3': 'Design & Symbole', 'v0123_export': 'JSON exportieren', 'v0123_style': 'Symbolstil'},
    'es-ES': {'app_fluent3': 'Diseño e iconos', 'v0123_export': 'Exportar JSON', 'v0123_style': 'Estilo de iconos'},
    'pt-BR': {'app_fluent3': 'Design e ícones', 'v0123_export': 'Exportar JSON', 'v0123_style': 'Estilo de ícones'},
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    base = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)
    base.update(LOCAL.get(code, {}))
    KEYS[code] = base

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch: %s' % sorted(set(EN) ^ set(ZH))
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '0123 locale key sets differ'
assert len(KEY_LIST) == 60, 'unexpected 0123 key count: %d' % len(KEY_LIST)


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
