# -*- coding: utf-8 -*-
"""Tester 26340.0564 - 11-language patch (Smart Pen & Secure Link Edition)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn0564_title': ('Tester 26340.0564 - Smart Pen & Secure Link Edition', 'Tester 26340.0564 — 智能笔与安全连接版'),
    'wn_desc0564': ('Connect smart pens through the local bridge, probe TLS handshakes and HTTP 200 replies against a strict host whitelist, and tidy the start menu into a compact layout. Every earlier release stays on board.', '通过本地桥接连接智能笔，对严格白名单主机进行 TLS 握手与 HTTP 200 探测，并把开始菜单整理成精简布局。此前所有版本功能全部保留。'),
    'wn_v0564': ('SMART PEN · TLS · HTTP 200 · COMPACT START', '智能笔 · TLS · HTTP 200 · 精简开始菜单'),
    'wn0564_pen': ('Smart pen connection', '智能笔连接'),
    'wn0564_pen_d': ('Discovers present HID / Wacom styluses, masks identifiers and records a sample stroke; pairing and ink stay simulated.', '发现在线 HID / Wacom 触控笔，打码标识符并记录示例笔迹；配对与笔迹保持模拟。'),
    'wn0564_link': ('Secure link checks', '安全连接检查'),
    'wn0564_link_d': ('Performs a real TLS handshake and an HTTP 200 probe only for whitelisted hosts, with fixed ports, timeouts and a 4 KB read cap.', '仅对白名单主机执行真实 TLS 握手与 HTTP 200 探测，固定端口、超时并限制读取 4 KB。'),
    'wn0564_start': ('Compact start menu', '精简开始菜单'),
    'wn0564_start_d': ('A non-invasive class hides non-essential tiles and keeps the eight apps that matter.', '通过非侵入式 class 隐藏非必要磁贴，只保留八个常用应用。'),
    'wn0564_api': ('Debugging API', '调试 API'),
    'wn0564_api_d': ('Adds 8 new commands for pen scan, pairing, strokes, TLS, HTTP 200, compact start and audit (137 total).', '新增 8 条命令，覆盖笔扫描、配对、笔迹、TLS、HTTP 200、精简开始与审计（共 137 条）。'),
    'wn0564_carry': ('Everything kept', '全部保留'),
    'wn0564_carry_d': ('Phone link, games, Wi-Fi, screenshots, AI vision, PowerShell, shopping and document previews remain available.', '手机连接、游戏、Wi-Fi、截屏、AI 视觉、PowerShell、购物与文档预览全部保留。'),
    'welcome_body_0564': ('Setup is complete. Windows Simulator Tester 26340.0564 adds smart pen connection, TLS / HTTP 200 link checks and a compact start menu.', '安装已完成。Windows Simulator Tester 26340.0564 加入智能笔连接、TLS / HTTP 200 连接检查与精简开始菜单。'),
    'c4_g_super0564': ('0564 smart pen and secure link commands', '0564 智能笔与安全连接命令'),

    'app_penstudio0564': ('Smart Pen Studio', '智能笔工作室'),
    'app_netlab0564': ('Secure Link Lab', '安全连接实验室'),
    'app_startcompact0564': ('Compact Start', '精简开始菜单'),
    'app_hub0564': ('0564 Hub', '0564 中心'),

    'v0564_pen_d': ('Connect a stylus through the local bridge and capture a sample stroke.', '通过本地桥接连接触控笔并采集示例笔迹。'),
    'v0564_no_pens': ('No smart pen found.', '未发现智能笔。'),
    'v0564_pens': ('Detected pens', '检测到的笔'),
    'v0564_scan': ('Scan pens', '扫描智能笔'),
    'v0564_pair': ('Pair selected', '配对所选设备'),
    'v0564_ink': ('Capture stroke', '采集笔迹'),
    'v0564_stroke': ('Stroke preview', '笔迹预览'),
    'v0564_pen_note': ('Pairing and strokes are simulated; stylus identifiers are masked before reaching the browser.', '配对与笔迹为模拟；触控笔标识符在到达浏览器前已打码。'),
    'v0564_scan_ok': ('Pen scan complete.', '智能笔扫描完成。'),
    'v0564_scan_fail': ('Bridge unavailable.', '本地桥接不可用。'),
    'v0564_pair_ok': ('Pen paired.', '智能笔已配对。'),
    'v0564_pair_fail': ('Select a pen first.', '请先选择智能笔。'),

    'v0564_net_d': ('TLS handshake and HTTP 200 probes limited to a fixed host whitelist.', 'TLS 握手与 HTTP 200 探测仅限固定主机白名单。'),
    'v0564_tls': ('TLS handshake', 'TLS 握手'),
    'v0564_probe': ('Probe TLS', '探测 TLS'),
    'v0564_protocol': ('Protocol', '协议'),
    'v0564_cipher': ('Cipher', '加密套件'),
    'v0564_latency': ('Latency', '延迟'),
    'v0564_http': ('HTTP 200 check', 'HTTP 200 检查'),
    'v0564_check200': ('Check 200', '检查 200'),
    'v0564_status': ('Status', '状态'),
    'v0564_bytes': ('Bytes read', '读取字节'),
    'v0564_net_note': ('No arbitrary hosts or shell arguments are accepted; only the first 4 KB of a response is read.', '不接受任意主机或 shell 参数；仅读取响应前 4 KB。'),
    'v0564_tls_ok': ('Handshake OK.', '握手成功。'),
    'v0564_200_ok': ('HTTP 200 OK.', 'HTTP 200 正常。'),
    'v0564_probe_fail': ('Probe failed.', '探测失败。'),

    'v0564_start_d': ('Reduce the start menu to essential pinned apps.', '将开始菜单缩减为常用固定应用。'),
    'v0564_layout': ('Layout', '布局'),
    'v0564_essentials': ('Essential apps', '常用应用'),
    'v0564_compact_on': ('Enable compact', '启用精简'),
    'v0564_compact_off': ('Restore full', '恢复完整'),
    'v0564_start_note': ('The real start menu DOM is never rebuilt; a class simply hides non-essential tiles.', '真正的开始菜单 DOM 不会被重建；只是一个 class 隐藏非必要磁贴。'),
    'v0564_compact_done': ('Compact start enabled.', '精简开始菜单已启用。'),
    'v0564_restored': ('Full start restored.', '完整开始菜单已恢复。'),

    'v0564_hub_d': ('Smart Pen & Secure Link Edition at a glance.', '智能笔与安全连接版一览。'),
    'v0564_audit': ('Live audit', '实时审计'),
    'v0564_flags_on': ('Flags on', '已开启标识'),
    'v0564_ssl': ('TLS probes', 'TLS 探测'),
    'v0564_200': ('HTTP 200 checks', 'HTTP 200 检查'),
    'v0564_export': ('Export audit', '导出审计'),
    'v0564_export_done': ('Audit exported to the debug log.', '审计已导出到调试日志。'),
    'v0564_dark_off': ('The nightmare is over.', '噩梦结束了。'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '0564 locale key sets differ'
assert len(KEY_LIST) == 61, 'unexpected 0564 key count: %d' % len(KEY_LIST)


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
