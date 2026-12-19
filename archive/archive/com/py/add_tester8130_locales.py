# -*- coding: utf-8 -*-
"""Tester 26330.8130 - 11-language patch (Games + Devices + Real Wi-Fi + Network)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn8130_title': ('Tester 26330.8130 - Games, Devices & Network Edition', 'Tester 26330.8130 — 游戏、设备与网络版'),
    'wn_desc8130': ('Four playable games, real device readout, real Wi-Fi connection with your own password, Wi-Fi inside the browser and four switchable network modes.', '四款可玩的游戏、真实设备读取、用你自己的密码连接真实 Wi-Fi、浏览器内查看 Wi-Fi，以及四种可切换的联网方式。'),
    'wn_v8130': ('ARCADE · DEVICE READER · REAL WI-FI · NETWORK MODES', '街机 · 设备读取 · 真实 Wi-Fi · 联网方式'),
    'wn8130_games': ('Arcade', '街机游戏'),
    'wn8130_games_d': ('Snake, Tetris, 2048 and Minesweeper run fully offline with keyboard controls, saved best scores and play counters.', '贪吃蛇、俄罗斯方块、2048 和扫雷完全离线运行，支持键盘操作、最高分与游玩次数记录。'),
    'wn8130_device': ('Device Reader', '设备读取'),
    'wn8130_device_d': ('Browser hardware APIs plus a real systeminfo readout through the local bridge - CPU, memory, OS, IP and adapters.', '浏览器硬件 API 加上本地桥接的真实 systeminfo 读取 —— CPU、内存、系统、IP 与网卡。'),
    'wn8130_wifi': ('Real Wi-Fi', '真实 Wi-Fi'),
    'wn8130_wifi_d': ('Scan and join a real network with a password you type yourself. The password lives only in a temporary profile that is deleted immediately; never saved or logged.', '扫描并用你亲自输入的密码加入真实网络。密码只存在于临时配置文件中，用完立即删除，绝不保存或写日志。'),
    'wn8130_browser': ('Browser Wi-Fi', '浏览器 Wi-Fi'),
    'wn8130_browser_d': ('A Wi-Fi status strip is injected into the browser window and links straight to the Wi-Fi lab.', '浏览器窗口内注入 Wi-Fi 状态条，可直接跳转到 Wi-Fi 实验室。'),
    'wn8130_net': ('Network modes', '联网方式'),
    'wn8130_net_d': ('Switch between bridge, direct, system proxy and offline simulation with a live status probe.', '可在桥接、直连、系统代理与离线模拟之间切换，并实时探测状态。'),
    'wn8130_api': ('Debugging API', '调试 API'),
    'wn8130_api_d': ('Keeps all 105 existing parameters and adds 8 new 8130 commands for games, devices, Wi-Fi and network modes.', '保留全部 105 个原参数，新增 8 条 8130 命令用于游戏、设备、Wi-Fi 与联网方式。'),
    'welcome_body_8130': ('Setup is complete. Windows Simulator Tester 26330.8130 adds games, device readout, real Wi-Fi and switchable network modes.', '安装已完成。Windows Simulator Tester 26330.8130 加入游戏、设备读取、真实 Wi-Fi 与可切换的联网方式。'),
    'c4_g_super8130': ('8130 games, device, Wi-Fi and network commands', '8130 游戏、设备、Wi-Fi 与网络命令'),

    'app_arcade8130': ('Arcade', '街机游戏'),
    'app_device8130': ('Device Reader', '设备读取'),
    'app_wifi8130': ('Wi-Fi Lab', 'Wi-Fi 实验室'),
    'app_netmode8130': ('Network Modes', '联网方式'),
    'app_superhub8130': ('8130 Hub', '8130 中心'),

    'v8130_arcade_d': ('Four games, all playable offline.', '四款游戏，全部可离线游玩。'),
    'v8130_game_snake_d': ('Snake', '贪吃蛇'),
    'v8130_game_tetris_d': ('Tetris', '俄罗斯方块'),
    'v8130_game_2048_d': ('2048', '2048'),
    'v8130_game_mines_d': ('Minesweeper', '扫雷'),
    'v8130_game_area': ('Game area', '游戏区域'),
    'v8130_arcade_stats': ('Arcade stats', '游戏统计'),
    'v8130_score': ('Score', '分数'),
    'v8130_new_game': ('New game', '新游戏'),
    'v8130_best': ('Best {n}', '最高 {n}'),
    'v8130_game_hint': ('Arrow keys to play.', '用方向键游玩。'),
    'v8130_game_over': ('Boom! Game over.', '砰！游戏结束。'),
    'v8130_plays': ('Games played', '游玩次数'),
    'v8130_last': ('Last played', '最近游玩'),
    'v8130_export': ('Export audit', '导出审计'),
    'v8130_export_done': ('Audit exported to the debug log.', '审计已导出到调试日志。'),
    'v8130_flags_on': ('Flags on', '已开启标识'),
    'v8130_open': ('Open', '打开'),
    'v8130_audit': ('Live audit', '实时审计'),

    'v8130_device_d': ('Real browser and bridge data.', '真实浏览器与桥接数据。'),
    'v8130_dev_browser': ('Browser APIs', '浏览器 API'),
    'v8130_dev_cores': ('CPU cores', 'CPU 核心'),
    'v8130_dev_mem': ('Device memory', '设备内存'),
    'v8130_dev_screen': ('Screen', '屏幕'),
    'v8130_dev_ratio': ('Pixel ratio', '像素比'),
    'v8130_dev_lang': ('Language', '语言'),
    'v8130_dev_platform': ('Platform', '平台'),
    'v8130_dev_cpu': ('Processor', '处理器'),
    'v8130_dev_physical_mem': ('Physical memory', '物理内存'),
    'v8130_dev_os': ('Operating system', '操作系统'),
    'v8130_dev_ip': ('IP address', 'IP 地址'),
    'v8130_dev_adapters': ('Adapters', '适配器'),
    'v8130_dev_read': ('Read system info', '读取系统信息'),
    'v8130_dev_note': ('System info is read through the local bridge only.', '系统信息仅通过本地桥接读取。'),
    'v8130_dev_ok': ('Read {n} lines.', '已读取 {n} 行。'),
    'v8130_dev_fail': ('Bridge unavailable; browser data only.', '桥接不可用；仅显示浏览器数据。'),

    'v8130_wifi_d': ('Real Wi-Fi through the local bridge.', '通过本地桥接连接真实 Wi-Fi。'),
    'v8130_wifi_status': ('Connection', '连接状态'),
    'v8130_wifi_ssid': ('SSID', '网络名称'),
    'v8130_wifi_state': ('State', '状态'),
    'v8130_wifi_on': ('Connected', '已连接'),
    'v8130_wifi_off': ('Disconnected', '未连接'),
    'v8130_wifi_error': ('Last error', '上次错误'),
    'v8130_wifi_connect': ('Connect to a network', '连接网络'),
    'v8130_password': ('Password', '密码'),
    'v8130_scan': ('Scan', '扫描'),
    'v8130_join': ('Connect', '连接'),
    'v8130_disconnect': ('Disconnect', '断开'),
    'v8130_wifi_privacy': ('Password is used once, never saved or logged.', '密码仅使用一次，绝不保存或记录。'),
    'v8130_wifi_none': ('No networks found (bridge may be unavailable).', '未发现网络（桥接可能不可用）。'),
    'v8130_wifi_joined': ('Connected.', '连接成功。'),
    'v8130_wifi_failed': ('Connection failed.', '连接失败。'),
    'v8130_wifi_connects': ('Wi-Fi connects', 'Wi-Fi 连接次数'),
    'v8130_bwifi': ('Wi-Fi', 'Wi-Fi'),

    'v8130_net_d': ('Choose how the bridge reaches the network.', '选择桥接访问网络的方式。'),
    'v8130_mode_bridge_d': ('Localhost bridge only, safest.', '仅本机桥接，最安全。'),
    'v8130_mode_direct_d': ('Direct requests without a proxy.', '不使用代理，直接请求。'),
    'v8130_mode_system_d': ('Use the Windows system proxy.', '使用 Windows 系统代理。'),
    'v8130_mode_offline_d': ('Simulated results, no network.', '模拟结果，不访问网络。'),
    'v8130_modes': ('Available modes', '可用方式'),
    'v8130_probe': ('Probe', '探测'),
    'v8130_net_current': ('Current: {m}', '当前：{m}'),
    'v8130_net_ok': ('Online - {ip} - {mode}', '在线 — {ip} — {mode}'),
    'v8130_net_fail': ('Bridge offline.', '桥接离线。'),
    'v8130_net_mode': ('Network mode', '联网方式'),
    'v8130_hub_d': ('Everything added in this build.', '本版本新增的全部内容。'),
}

ZH = dict(PAIRS)
EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

# Chinese variants share the simplified strings; other locales use English.
KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '8130 locale key sets differ'
assert len(KEY_LIST) == 88, 'unexpected 8130 key count: %d' % len(KEY_LIST)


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
