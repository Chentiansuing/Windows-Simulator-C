# -*- coding: utf-8 -*-
"""Tester 26350.0123 — Alpha Labs Edition, 11-language patch (26350 series opener)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'app_alphalab26350': ('Alpha Lab', 'Alpha 实验室'),
    'app_channelhub26350': ('Release Channels', '发布频道'),
    'app_telemetry26350': ('Diagnostics', '诊断遥测'),
    'v26350_alpha_badge': ('ALPHA · UNSTABLE', 'ALPHA · UNSTABLE'),
    'v26350_alpha_note': ('Alpha channel: features may change or be unstable. For exploration and feedback only.', 'Alpha 实验频道：功能可能变化或不稳定，仅供体验与反馈。'),
    'v26350_lab_title': ('Experiment switches', '实验功能开关'),
    'v26350_lab_hint': ('Enabled experiments change the live UI. State is kept only on this device.', '开启的实验会实时改变界面样式，状态只保存在本机。'),
    'v26350_lab_apply': ('Apply', '应用实验'),
    'v26350_lab_reset': ('Turn all off', '全部关闭'),
    'v26350_lab_on': ('on', '已开启'),
    'v26350_lab_off': ('off', '未开启'),
    'v26350_exp_fluent': ('Fluent Next visuals', 'Fluent Next 视觉'),
    'v26350_exp_dense': ('Compact Start menu', '紧凑开始菜单'),
    'v26350_exp_glow': ('Taskbar glow', '任务栏辉光'),
    'v26350_exp_ai': ('AI sidebar preview', 'AI 侧边栏预览'),
    'v26350_exp_motion': ('Enhanced motion', '增强动效'),
    'v26350_exp_contrast': ('High contrast preview', '高对比度预览'),
    'v26350_ch_title': ('Release channel overview', '发布频道概览'),
    'v26350_ch_hint': ('Shows every channel with honest build IDs; switching is a local simulation only, nothing is downloaded or installed.', '展示各频道与真实版本号；切换频道仅为本地模拟，不会下载或安装任何内容。'),
    'v26350_ch_current': ('Current build', '当前构建'),
    'v26350_ch_switch': ('Simulate switch', '模拟切换到此频道'),
    'v26350_ch_switched': ('Switched (local state only)', '已模拟切换（仅本地状态）'),
    'v26350_ch_stable': ('Stable', 'Stable 稳定版'),
    'v26350_ch_beta': ('Beta', 'Beta 测试版'),
    'v26350_ch_dev': ('Dev', 'Dev 开发版'),
    'v26350_ch_tester': ('Tester', 'Tester 体验版'),
    'v26350_ch_alpha': ('Alpha', 'Alpha 实验版'),
    'v26350_risk_low': ('Low risk', '低风险'),
    'v26350_risk_med': ('Medium risk', '中风险'),
    'v26350_risk_high': ('Higher risk', '较高风险'),
    'v26350_risk_exp': ('Experimental', '实验性'),
    'v26350_tm_title': ('Diagnostics & telemetry', '诊断与遥测'),
    'v26350_tm_hint': ('Reads public browser hardware info and local system stats. All data stays on this device and is never uploaded.', '读取浏览器公开硬件信息与本机系统统计；所有数据只在此设备显示，不上传。'),
    'v26350_tm_probe': ('Run diagnostics', '运行诊断'),
    'v26350_tm_export': ('Export report', '导出报告'),
    'v26350_tm_exported': ('Report generated', '报告已生成'),
    'v26350_tm_cores': ('CPU logical cores', 'CPU 逻辑核心'),
    'v26350_tm_mem': ('Device memory', '设备内存'),
    'v26350_tm_screen': ('Screen', '屏幕'),
    'v26350_tm_platform': ('Platform', '平台'),
    'v26350_tm_lang': ('Language', '语言'),
    'v26350_tm_online': ('Online', '在线状态'),
    'v26350_tm_sys': ('Local system stats', '本机系统统计'),
    'v26350_tm_sys_wait': ('Run diagnostics to read the local bridge', '点击运行诊断以通过本机桥接读取'),
    'v26350_tm_local': ('Browser info (local)', '浏览器信息（本地读取）'),
    'v26350_audit': ('Activity log', '操作记录'),
    'v26350_export': ('Export JSON', '导出 JSON'),
    'wn26350_title': ('Tester 26350.0123 — Alpha Labs Edition', 'Tester 26350.0123 — Alpha Labs Edition'),
    'wn_desc26350': ("First build of the 26350 series on the Alpha channel, marked Unstable: experiment switches, a channel board and a diagnostics panel.", '26350 系列首发，Alpha 频道不稳定版：实验开关中心、发布频道管理器与诊断遥测面板。'),
    'wn_v26350': ('ALPHA · UNSTABLE · 26350 SERIES OPENER', 'ALPHA · UNSTABLE · 26350 系列首发'),
    'wn26350_lab': ('Alpha Lab', 'Alpha 实验室'),
    'wn26350_lab_d': ('Real experiment switches that change the live UI, persisted locally.', '真实实验开关，实时改变界面样式，状态本地保存。'),
    'wn26350_channel': ('Release channel board', '发布频道管理器'),
    'wn26350_channel_d': ('Stable / Beta / Dev / Tester / Alpha overview with honest build identities.', 'Stable / Beta / Dev / Tester / Alpha 五频道概览与诚实的版本标识。'),
    'wn26350_telemetry': ('Diagnostics', '诊断遥测'),
    'wn26350_telemetry_d': ('Browser hardware info and local system stats, exportable as JSON.', '浏览器硬件信息与本机系统统计，一键导出 JSON 报告。'),
    'wn26350_honest': ('Honest identity', '诚实标注'),
    'wn26350_honest_d': ('Badges, BUILD_INFO, What\'s New and the local server all report the real 26350.0123 Alpha build.', '徽标、BUILD_INFO、更新说明与本地服务器均显示真实的 26350.0123 Alpha 构建。'),
    'welcome_body_26350': ('Setup complete. Windows Simulator Tester 26350.0123 Alpha Labs Edition — the unstable Alpha opener of the 26350 series.', '安装已完成。Windows Simulator Tester 26350.0123 Alpha Labs Edition——26350 系列首发的不稳定实验版。'),
    'c4_g_super26350': ('26350: Alpha Labs', '26350：Alpha 实验室'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '26350 locale key sets differ'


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
