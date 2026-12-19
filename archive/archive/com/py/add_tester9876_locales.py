# -*- coding: utf-8 -*-
"""Tester 26330.9876 - 11-language patch (Phone Link Final Release)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn9876_title': ('Tester 26330.9876 - Phone Link Final Release', 'Tester 26330.9876 — 手机连接最终版'),
    'wn_desc9876': ('Connect real phones over USB or ADB, read whitelisted text files from device storage, and manage a clearly simulated charging desk. Carries every 8130 and 8709 feature forward.', '通过 USB 或 ADB 连接真实手机，读取白名单内的文本文件，并使用明确标注为模拟的充电控制台。完整继承 8130 与 8709 的全部功能。'),
    'wn_v9876': ('FINAL · PHONE LINK · DEVICE READ · SIMULATED CHARGING', '最终版 · 手机连接 · 设备读取 · 模拟充电'),
    'wn9876_link': ('Phone connection', '手机连接'),
    'wn9876_link_d': ('Enumerates present USB / Android / MTP devices and ADB serials through the local bridge, with masked identifiers.', '通过本地桥接枚举在线的 USB / Android / MTP 设备与 ADB 序列号，标识符自动打码。'),
    'wn9876_data': ('Read phone data', '读取手机数据'),
    'wn9876_data_d': ('Lists DCIM, Download, Documents and Pictures through ADB; only small TXT/MD/CSV/JSON/LOG/XML files under /sdcard/ can be opened.', '通过 ADB 列出 DCIM、Download、Documents 和 Pictures；仅可打开 /sdcard/ 下的小型 TXT/MD/CSV/JSON/LOG/XML 文件。'),
    'wn9876_charge': ('Charging desk', '充电控制台'),
    'wn9876_charge_d': ('Reads real battery level when ADB is available and offers a switch that is explicitly labelled as simulation, never touching USB power delivery.', 'ADB 可用时读取真实电量，并提供明确标注为模拟的开关，绝不干预真实 USB 供电。'),
    'wn9876_api': ('Debugging API', '调试 API'),
    'wn9876_api_d': ('Keeps all 121 existing parameters and adds 8 final commands for device scan, status, files, read, charge and audit (129 total).', '保留全部 121 个原参数，新增 8 条最终命令用于设备扫描、状态、文件、读取、充电与审计（共 129 条）。'),
    'wn9876_carry': ('Everything kept', '全部保留'),
    'wn9876_carry_d': ('Games, device readouts, real Wi-Fi, screenshots, AI vision, PowerShell, amazcn.com and document previews remain available.', '游戏、设备读取、真实 Wi-Fi、截屏、AI 视觉、PowerShell、amazcn.com 与文档预览全部保留。'),
    'welcome_body_9876': ('Setup is complete. Windows Simulator Tester 26330.9876 Final Release adds real phone connection, whitelisted phone data reading and a simulated charging desk.', '安装已完成。Windows Simulator Tester 26330.9876 最终版加入真实手机连接、白名单手机数据读取与模拟充电控制台。'),
    'c4_g_super9876': ('9876 final phone-link and charging commands', '9876 最终版手机连接与充电命令'),

    'app_phonelink9876': ('Phone Link', '手机连接'),
    'app_phonedata9876': ('Phone Files', '手机文件'),
    'app_phonecharge9876': ('Charging Desk', '充电控制台'),
    'app_superhub9876': ('9876 Hub', '9876 中心'),

    'v9876_dir_dcim': ('DCIM', '相机照片'),
    'v9876_dir_download': ('Download', '下载'),
    'v9876_dir_documents': ('Documents', '文档'),
    'v9876_dir_pictures': ('Pictures', '图片'),
    'v9876_charge_log': ('Charging {state} (simulated)', '充电{state}（模拟）'),
    'v9876_no_devices': ('No phone found. Connect a device and scan again.', '未发现手机。连接设备后请重新扫描。'),
    'v9876_link_d': ('Real USB / ADB discovery through the local bridge.', '通过本地桥接进行真实 USB / ADB 设备发现。'),
    'v9876_devices': ('Connected phones', '已连接手机'),
    'v9876_scan': ('Scan devices', '扫描设备'),
    'v9876_status': ('Read status', '读取状态'),
    'v9876_scans': ('Scans', '扫描次数'),
    'v9876_selected': ('Selected device', '当前设备'),
    'v9876_serial': ('Serial', '序列号'),
    'v9876_status_label': ('Battery status', '电池状态'),
    'v9876_privacy': ('Serial numbers are masked in logs; no phone data leaves this machine.', '日志中的序列号已打码，手机数据不会离开本机。'),
    'v9876_scan_done': ('Found {n} phone(s).', '发现 {n} 台手机。'),
    'v9876_scan_fail': ('Bridge unavailable.', '本地桥接不可用。'),
    'v9876_status_done': ('Battery status read.', '电池状态已读取。'),
    'v9876_status_fail': ('Select a device first.', '请先选择设备。'),
    'v9876_data_d': ('Read small text files from whitelisted phone folders.', '读取白名单手机目录中的小型文本文件。'),
    'v9876_folders': ('Phone folders', '手机目录'),
    'v9876_file_list': ('Files', '文件列表'),
    'v9876_readable': ('readable', '可读取'),
    'v9876_binary': ('preview off', '不预览'),
    'v9876_no_files': ('No files listed yet.', '尚未列出文件。'),
    'v9876_preview': ('Text preview', '文本预览'),
    'v9876_no_read': ('Nothing opened yet.', '尚未打开文件。'),
    'v9876_read_ph': ('Text will appear here.', '文本内容将显示在这里。'),
    'v9876_data_note': ('Only TXT / MD / CSV / JSON / LOG / XML under /sdcard/ can be read; binaries are listed but never opened.', '仅可读取 /sdcard/ 下的 TXT / MD / CSV / JSON / LOG / XML；二进制文件只列出，不打开。'),
    'v9876_read_done': ('File read.', '文件已读取。'),
    'v9876_read_fail': ('This file cannot be read.', '该文件无法读取。'),
    'v9876_charge_d': ('Battery readout plus a clearly simulated charging switch.', '电池读数，以及明确标注为模拟的充电开关。'),
    'v9876_battery': ('Battery', '电池'),
    'v9876_charge_on': ('Start simulated charging', '开始模拟充电'),
    'v9876_charge_off': ('Stop charging', '停止充电'),
    'v9876_no_charge_log': ('No charging events yet.', '暂无充电事件。'),
    'v9876_charge_note': ('Simulation only: the switch changes simulator state and never alters real USB power delivery.', '仅限模拟：开关只改变模拟器状态，不会改变真实 USB 供电。'),
    'v9876_hub_d': ('Phone Link Final Edition at a glance.', '手机连接最终版一览。'),
    'v9876_audit': ('Live audit', '实时审计'),
    'v9876_flags_on': ('Flags on', '已开启标识'),
    'v9876_reads': ('Files read', '已读文件'),
    'v9876_charges': ('Charging events', '充电事件'),
    'v9876_export': ('Export audit', '导出审计'),
    'v9876_export_done': ('Audit exported to the debug log.', '审计已导出到调试日志。'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '9876 locale key sets differ'
assert len(KEY_LIST) == 63, 'unexpected 9876 key count: %d' % len(KEY_LIST)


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
