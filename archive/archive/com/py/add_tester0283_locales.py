# -*- coding: utf-8 -*-
"""Tester 26341.0283 - 11-language patch (26341 series opener)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn0283_title': ('Tester 26341.0283 - 26341 Series First Build', 'Tester 26341.0283 — 26341 系列首发版'),
    'wn_desc0283': ('The first build of the 26341 series. It carries the full 9513 feature set - app cleanup, local accounts and AI mail fill - and keeps every earlier release available.', '26341 系列的第一个版本。完整继承 9513 的功能：应用精简、本地账号与 AI 邮件填写，并保留所有更早的版本。'),
    'wn_v0283': ('26341 SERIES · FIRST BUILD · EVERYTHING KEPT', '26341 系列 · 首发版 · 全部保留'),
    'wn0283_opener': ('26341 series opens', '开启 26341 系列'),
    'wn0283_opener_d': ('A new build number steps forward while the whole 26340 feature set stays exactly where it was.', '版本号向前迈进一步，26340 的全部功能原样保留。'),
    'wn0283_carry': ('Everything kept', '全部保留'),
    'wn0283_carry_d': ('Account center, AI email fill, app cleanup, smart pen, secure link checks, phone link, games, Wi-Fi and all earlier releases remain available.', '账号中心、AI 邮件填写、应用精简、智能笔、安全连接检查、手机连接、游戏、Wi-Fi 以及所有旧版本功能均可使用。'),
    'wn0283_honest': ('Honest identity', '版本如实标注'),
    'wn0283_honest_d': ("Version badges, BUILD_INFO, What's New and the local server all report the real 26341.0283 build - no older build number is reused.", '版本徽标、BUILD_INFO、更新说明与本地服务器均显示真实的 26341.0283，不沿用任何旧版本号。'),
    'welcome_body_0283': ('Setup is complete. Windows Simulator Tester 26341.0283 is the first build of the 26341 series, carrying app cleanup, a local account, an AI email-fill assistant and every earlier release.', '安装已完成。Windows Simulator Tester 26341.0283 是 26341 系列首发版，包含应用精简、本地账号、AI 邮件填写助手以及全部旧版本功能。'),
    'c4_g_super0283': ('0283: 26341 series opener', '0283：26341 系列首发'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '0283 locale key sets differ'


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
