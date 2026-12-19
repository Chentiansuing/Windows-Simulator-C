# -*- coding: utf-8 -*-
"""Tester 26340.2901 - 11-language patch (Stability Edition)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn2901_title': ('Tester 26340.2901 - Stability Edition', 'Tester 26340.2901 — 稳定版'),
    'wn_desc2901': ('A maintenance release that fixes two stubborn issues: the hidden dark theme no longer sticks after Ctrl+R, and pre-boot BIOS screens always show real text instead of raw translation keys. The real-Python launcher and honest version badges are carried forward too.', '维护版本，修复两个顽固问题：暗黑模式按 Ctrl+R 后不再粘滞，开机前 BIOS 画面始终显示真实文案而非原始翻译键。真实 Python 启动器与诚实的版本号徽标也一并保留。'),
    'wn_v2901': ('STABILITY · DARK FIX · I18N FALLBACK', '稳定 · 暗黑修复 · 文案兜底'),
    'wn2901_dark': ('Dark theme fixed', '暗黑模式修复'),
    'wn2901_dark_d': ('The horror mode is armed once by --dark and ends permanently with Ctrl+R; reloads and later normal launches stay bright.', '阴森模式只由 --dark 授权一次，按 Ctrl+R 后永久解除；刷新与之后的普通启动都保持明亮。'),
    'wn2901_bios': ('No more raw keys', '不再出现裸键'),
    'wn2901_bios_d': ('BIOS screens now carry a built-in text fallback, so they never show v7001_* keys when the language pack is still loading.', 'BIOS 画面内置文案兜底，语言包仍在加载时也不会显示 v7001_* 原始键。'),
    'wn2901_launcher': ('Reliable launcher', '可靠启动器'),
    'wn2901_launcher_d': ('The startup script finds the real Python instead of the Microsoft Store stub and verifies the server before opening the browser.', '启动脚本会寻找真正的 Python 而非微软商店假壳子，并在打开浏览器前验证服务是否就绪。'),
    'wn2901_badge': ('Honest version', '真实版本号'),
    'wn2901_badge_d': ('Every badge now displays the actual build number instead of a stale hardcoded one.', '所有徽标现在显示真实版本号，不再是写死的旧数字。'),
    'wn2901_carry': ('Everything kept', '全部保留'),
    'wn2901_carry_d': ('Smart pen, secure link, phone link, games, Wi-Fi, screenshots, AI vision and all earlier releases remain available.', '智能笔、安全连接、手机连接、游戏、Wi-Fi、截屏、AI 视觉以及全部旧版本功能均保留。'),
    'welcome_body_2901': ('Setup is complete. Windows Simulator Tester 26340.2901 is a stability release that fixes the sticky dark theme and BIOS raw-key text.', '安装已完成。Windows Simulator Tester 26340.2901 是稳定版本，修复了暗黑模式粘滞与 BIOS 裸键文案问题。'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '2901 locale key sets differ'
assert len(KEY_LIST) == 14, 'unexpected 2901 key count: %d' % len(KEY_LIST)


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
