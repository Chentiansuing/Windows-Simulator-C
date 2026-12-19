# -*- coding: utf-8 -*-
"""Tester 26340.5013 - 11-language patch (Developer Release, Beta 1)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn5013_title': ('Tester 26340.5013 - Developer Release (Beta 1)', 'Tester 26340.5013 — 开发者发布版（Beta 1）'),
    'wn_desc5013': ('A developer preview built on the 2901 stability baseline. Beta 1 carries every 8130 / 8709 / 9876 / 0564 / 2901 feature forward for testing and feedback.', '以 2901 稳定版为基线构建的开发者预览。Beta 1 携带 8130 / 8709 / 9876 / 0564 / 2901 全部特性，供测试与反馈。'),
    'wn_v5013': ('DEVELOPER · BETA 1 · DECEMBER 7', '开发者 · Beta 1 · 12 月 7 日'),
    'wn5013_beta': ('Beta 1', 'Beta 1'),
    'wn5013_beta_d': ('First developer preview of the 26340.5013 branch, dated December 7, 2026. This is a testing build, not a final release.', '26340.5013 分支的首个开发者预览，日期为 2026 年 12 月 7 日。这是测试构建，不是最终发布。'),
    'wn5013_baseline': ('Stable baseline', '稳定基线'),
    'wn5013_baseline_d': ('Built on 2901: the sticky dark theme and BIOS raw-key issues are already fixed and stay fixed.', '基于 2901：暗黑模式粘滞与 BIOS 裸键问题均已修复并保持修复状态。'),
    'wn5013_dev': ('Developer channel', '开发者通道'),
    'wn5013_dev_d': ("Version badges, BUILD_INFO and What's New all report the real 26340.5013 build so testers always know what they are running.", '版本徽标、BUILD_INFO 与“新增功能”都显示真实的 26340.5013 构建号，测试者始终知道自己运行的是哪个版本。'),
    'wn5013_carry': ('Everything kept', '全部保留'),
    'wn5013_carry_d': ('Smart pen, secure link, phone link, games, Wi-Fi, screenshots, AI vision and all earlier releases remain available.', '智能笔、安全连接、手机连接、游戏、Wi-Fi、截屏、AI 视觉以及全部旧版本功能均保留。'),
    'welcome_body_5013': ('Setup is complete. Windows Simulator Tester 26340.5013 is a Developer Release (Beta 1) built on the 2901 stability baseline.', '安装已完成。Windows Simulator Tester 26340.5013 是以 2901 稳定版为基线的开发者发布版（Beta 1）。'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '5013 locale key sets differ'
assert len(KEY_LIST) == 12, 'unexpected 5013 key count: %d' % len(KEY_LIST)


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
