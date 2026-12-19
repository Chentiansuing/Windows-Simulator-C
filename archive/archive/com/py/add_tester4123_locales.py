# -*- coding: utf-8 -*-
"""Tester 26310.4123 — 一阶段本地化（5 语言基准）。

EN 是唯一键集合基准；其它语言只覆盖需要翻译的键，未覆盖的自动回退英文，
保证 5 个语言包的键集合严格一致。二阶段脚本直接导入 KEY_LIST。
"""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn4123_title': 'Tester 26310.4123 — Mega Update',
    'wn_desc4123': 'Connectivity and interface upgrade, major performance update, and a huge Debugging API expansion.',
    'wn_v4123': 'CONNECTIVITY · INTERFACE · PERFORMANCE · DEBUGGING API',
    'wn4123_conn': 'Connectivity Hub',
    'wn4123_conn_d': 'See online status, effective type, downlink and RTT; probe localhost latency with a real fetch and scan five ports; enumerate Web USB, Web Bluetooth, media and serial devices; read CD content through the file picker; generate and copy a full diagnostic report.',
    'wn4123_ui': 'Interface upgrade',
    'wn4123_ui_d': 'Fluent visual layer: window focus highlight, clearer focus rings, light/dark/high-contrast themes, compact density, acrylic and animation toggles; cascade and two-pane window layouts, temporarily hideable taskbar.',
    'wn4123_perf': 'Major performance update',
    'wn4123_perf_d': 'Performance Center samples FPS, JS heap, DOM nodes and long tasks in real time via requestAnimationFrame; a same-frame scheduler and DOM query cache come with a 3000-lookup benchmark; every optimisation can be toggled.',
    'wn4123_api': 'Debugging API expansion',
    'wn4123_api_d': 'Parameters grow from 15 to 61 in six groups (connectivity, interface, performance, debug, file, build). The interactive terminal adds command history, help, batch execution, JSON session import/export, log levels and expression watches; real SHA-256 hashing of picked files.',
    'wn4123_stats': 'Build scale',
    'wn4123_stats_d': '3 new app windows, 3 Start tiles, 3 Command Palette entries, 1 Settings page and 6 diagnostics checks, with all UI strings localised across 11 languages.',
    'wn4123_note': 'Notes',
    'wn4123_note_d': 'Device enumeration depends on browser Web USB / Web Bluetooth / Web Serial / media device permissions and shows N/A when unsupported. Localhost probing uses fetch no-cors with a 1.8 s timeout and only checks reachability. All data stays on this machine.',
    'c4_app_conn': 'Connectivity Hub',
    'c4_app_perf': 'Performance Center',
    'c4_app_api': 'Debugging API',
    'set_tester4123': '4123 mega update',
    'welcome_body_4123': 'Setup is complete. Windows Simulator Tester 26310.4123 mega update.',
    'c4_conn_sub': 'Real device and network probes — one place',
    'c4_network': 'Network',
    'c4_online': 'Online',
    'c4_offline': 'Offline',
    'c4_effective_type': 'Effective type',
    'c4_downlink': 'Downlink',
    'c4_rtt': 'RTT',
    'c4_port': 'Port',
    'c4_port_ph': 'Port number',
    'c4_set_port': 'Set port',
    'c4_refresh': 'Refresh',
    'c4_diag': 'Diagnose',
    'c4_copy': 'Copy report',
    'c4_open_api': 'Open API terminal',
    'c4_local_hint': 'Localhost not probed yet — press Refresh to test the configured port.',
    'c4_local_result': 'Localhost',
    'c4_ok': 'OK',
    'c4_fail': 'FAIL',
    'c4_bt': 'Bluetooth',
    'c4_media': 'Media devices',
    'c4_serial': 'Serial ports',
    'c4_none': 'No devices',
    'c4_webusb_na': 'Web USB unavailable in this browser',
    'c4_webbt_na': 'Web Bluetooth unavailable in this browser',
    'c4_media_na': 'Media Devices API unavailable',
    'c4_serial_na': 'Web Serial unavailable in this browser',
    'c4_usb_hint': 'Connect a device and grant permission',
    'c4_bt_hint': 'Pair a device and grant permission',
    'c4_serial_hint': 'Connect a serial device and grant permission',
    'c4_cd_title': 'CD / optical media',
    'c4_cd_hint': 'Browsers cannot enumerate optical drives; pick files from a disc instead.',
    'c4_cd_pick': 'Pick disc files',
    'c4_privacy_note': 'All probes run locally. No device information is uploaded.',
    'c4_fps': 'FPS',
    'c4_heap': 'JS heap',
    'c4_dom': 'DOM nodes',
    'c4_longtask': 'Long tasks',
    'c4_perf_sub': 'Live sampling and real optimisation switches',
    'c4_perf_start': 'Start sampling',
    'c4_perf_stop': 'Stop sampling',
    'c4_report': 'Report',
    'c4_benchmark': 'Benchmark',
    'c4_optimize': 'Optimise',
    'c4_clear_cache': 'Clear cache',
    'c4_opt_title': 'Optimisation controls',
    'c4_opt_desc': 'rAF scheduler + DOM query cache',
    'c4_anim_desc': 'Enable interface animations',
    'c4_compact_desc': 'Compact layout density',
    'c4_aero_desc': 'Acrylic / backdrop effects',
    'c4_perf_note': 'Heap values need a browser exposing performance.memory; missing values show 0 MB.',
    'c4_bench_result': '3000-lookup benchmark',
    'c4_api_sub': 'Debug API terminal — {n} parameters',
    'c4_console_empty': 'No output yet. Run a command or type apiHelp.',
    'c4_cmd_ph': 'Type a parameter, e.g. pingLocal 8765',
    'c4_run': 'Run',
    'c4_clear': 'Clear',
    'c4_batch_title': 'Batch commands',
    'c4_batch_ph': 'One parameter per line, e.g. netstat then pingLocal 8765',
    'c4_batch_run': 'Run batch',
    'c4_api_export': 'Export session',
    'c4_api_import': 'Import session',
    'c4_g_connection': 'Connectivity',
    'c4_g_ui': 'Interface',
    'c4_g_perf': 'Performance',
    'c4_g_debug': 'Debug',
    'c4_g_file': 'File',
    'c4_g_build': 'Build',
    'c4_g_legacy': 'Legacy (2102)',
    'c4_conn_link_d': 'Network, localhost and device probes',
    'c4_perf_link_d': 'FPS, memory and optimisation controls',
    'c4_api_link_d': '61-parameter interactive debugging terminal',
}

ZH = {
    'wn4123_title': 'Tester 26310.4123 特大更新',
    'wn_desc4123': '连接与用户界面大升级、性能大更新、Debugging API 特大更新。',
    'wn_v4123': '连接 · 界面 · 性能 · 调试 API',
    'wn4123_conn': '连接中心',
    'wn4123_conn_d': '统一查看网络在线状态、有效类型、下行带宽与 RTT；真实探测 localhost 端口延迟并支持 5 端口扫描；枚举 Web USB、Web Bluetooth、媒体设备与串行端口，CD 内容通过文件选择器读取；可生成并复制完整连接诊断报告。',
    'wn4123_ui': '用户界面大升级',
    'wn4123_ui_d': '新增 Fluent 视觉增强层：窗口焦点高亮、更清晰的焦点环、亮色/暗色/高对比度切换、紧凑密度、亚克力与动效开关；支持窗口层叠与二分屏快速排列，任务栏可临时隐藏。',
    'wn4123_perf': '性能大更新',
    'wn4123_perf_d': '性能中心以 rAF 实时采样 FPS、JS 堆内存、DOM 节点数与长任务；加入同帧 rAF 调度器与 DOM 查询缓存，并提供 3000 次查询的真实基准对比；所有优化可一键开关。',
    'wn4123_api': 'Debugging API 特大更新',
    'wn4123_api_d': '参数从 15 个扩展到 61 个，分为连接、界面、性能、调试、文件、构建六组；交互式终端支持命令历史（上下键）、帮助、批量执行、会话 JSON 导入导出、日志级别与表达式监视；可对真实文件计算 SHA-256。',
    'wn4123_stats': '构建规模',
    'wn4123_stats_d': '新增 3 个应用窗口、3 个开始菜单磁贴、3 个命令面板入口、1 个设置页与 6 项诊断检查；全部界面文案覆盖 11 种语言。',
    'wn4123_note': '说明',
    'wn4123_note_d': '设备枚举依赖浏览器的 Web USB / Web Bluetooth / Web Serial / 媒体设备权限，不支持时明确显示 N/A；localhost 探测使用 fetch no-cors 并带 1.8 秒超时，仅判断端口可达性。所有数据只在本机处理。',
    'c4_app_conn': '连接中心', 'c4_app_perf': '性能中心', 'c4_app_api': 'Debugging API',
    'set_tester4123': '4123 特大更新',
    'welcome_body_4123': '安装已完成。Windows Simulator Tester 26310.4123 特大更新。',
    'c4_conn_sub': '真实设备与网络探测 — 统一管理',
    'c4_network': '网络', 'c4_online': '在线', 'c4_offline': '离线',
    'c4_effective_type': '有效类型', 'c4_downlink': '下行带宽', 'c4_rtt': '往返延迟',
    'c4_port': '端口', 'c4_port_ph': '端口号', 'c4_set_port': '设置端口',
    'c4_refresh': '刷新', 'c4_diag': '诊断', 'c4_copy': '复制报告', 'c4_open_api': '打开 API 终端',
    'c4_local_hint': '尚未探测 localhost — 点击「刷新」测试当前端口。',
    'c4_local_result': 'localhost', 'c4_ok': '正常', 'c4_fail': '失败',
    'c4_bt': '蓝牙', 'c4_media': '媒体设备', 'c4_serial': '串行端口',
    'c4_none': '无设备',
    'c4_webusb_na': '当前浏览器不支持 Web USB', 'c4_webbt_na': '当前浏览器不支持 Web Bluetooth',
    'c4_media_na': '媒体设备 API 不可用', 'c4_serial_na': '当前浏览器不支持 Web Serial',
    'c4_usb_hint': '连接设备并授予权限', 'c4_bt_hint': '配对设备并授予权限',
    'c4_serial_hint': '连接串行设备并授予权限',
    'c4_cd_title': 'CD / 光盘', 'c4_cd_hint': '浏览器无法枚举光驱，请通过文件选择器读取光盘文件。',
    'c4_cd_pick': '选择光盘文件', 'c4_privacy_note': '所有探测均在本机完成，不上传任何设备信息。',
    'c4_fps': '帧率', 'c4_heap': 'JS 堆内存', 'c4_dom': 'DOM 节点', 'c4_longtask': '长任务',
    'c4_perf_sub': '实时采样与真实优化开关',
    'c4_perf_start': '开始采样', 'c4_perf_stop': '停止采样', 'c4_report': '生成报告',
    'c4_benchmark': '性能基准', 'c4_optimize': '优化', 'c4_clear_cache': '清除缓存',
    'c4_opt_title': '优化选项', 'c4_opt_desc': 'rAF 同帧调度 + DOM 查询缓存',
    'c4_anim_desc': '启用界面动画', 'c4_compact_desc': '紧凑布局密度', 'c4_aero_desc': '亚克力 / 背景效果',
    'c4_perf_note': '堆内存数值需要浏览器提供 performance.memory，不支持时显示 0 MB。',
    'c4_bench_result': '3000 次查询基准',
    'c4_api_sub': 'Debug API 终端 — {n} 个参数',
    'c4_console_empty': '暂无输出。执行命令或输入 apiHelp。',
    'c4_cmd_ph': '输入参数，例如 pingLocal 8765', 'c4_run': '执行', 'c4_clear': '清空',
    'c4_batch_title': '批量命令', 'c4_batch_ph': '每行一个参数，例如 netstat 再 pingLocal 8765',
    'c4_batch_run': '批量执行', 'c4_api_export': '导出会话', 'c4_api_import': '导入会话',
    'c4_g_connection': '连接', 'c4_g_ui': '界面', 'c4_g_perf': '性能',
    'c4_g_debug': '调试', 'c4_g_file': '文件', 'c4_g_build': '构建', 'c4_g_legacy': '旧版 (2102)',
    'c4_conn_link_d': '网络、localhost 与设备探测',
    'c4_perf_link_d': '帧率、内存与优化开关',
    'c4_api_link_d': '61 参数交互式调试终端',
}

TW = {
    'wn4123_title': 'Tester 26310.4123 特大更新',
    'wn_desc4123': '連線與使用者介面大升級、效能大更新、Debugging API 特大更新。',
    'wn_v4123': '連線 · 介面 · 效能 · 偵錯 API',
    'c4_app_conn': '連線中心', 'c4_app_perf': '效能中心', 'c4_app_api': 'Debugging API',
    'set_tester4123': '4123 特大更新',
    'welcome_body_4123': '安裝已完成。Windows Simulator Tester 26310.4123 特大更新。',
    'c4_online': '線上', 'c4_offline': '離線', 'c4_refresh': '重新整理', 'c4_diag': '診斷',
    'c4_run': '執行', 'c4_clear': '清除', 'c4_report': '報告', 'c4_benchmark': '效能基準',
    'c4_g_connection': '連線', 'c4_g_ui': '介面', 'c4_g_perf': '效能',
    'c4_g_debug': '偵錯', 'c4_g_file': '檔案', 'c4_g_build': '組建',
}

JA = {
    'wn4123_title': 'Tester 26310.4123 大型アップデート',
    'wn_desc4123': '接続とUIの大幅強化、パフォーマンス大型更新、Debugging API の大幅拡張。',
    'wn_v4123': '接続 · インターフェース · パフォーマンス · デバッグ API',
    'c4_app_conn': '接続センター', 'c4_app_perf': 'パフォーマンスセンター', 'c4_app_api': 'Debugging API',
    'set_tester4123': '4123 大型更新',
    'welcome_body_4123': 'セットアップが完了しました。Windows Simulator Tester 26310.4123 大型アップデート。',
    'c4_online': 'オンライン', 'c4_offline': 'オフライン', 'c4_refresh': '更新',
    'c4_diag': '診断', 'c4_run': '実行', 'c4_clear': 'クリア',
    'c4_report': 'レポート', 'c4_benchmark': 'ベンチマーク',
    'c4_g_connection': '接続', 'c4_g_ui': 'インターフェース', 'c4_g_perf': 'パフォーマンス',
    'c4_g_debug': 'デバッグ', 'c4_g_file': 'ファイル', 'c4_g_build': 'ビルド',
}

KO = {
    'wn4123_title': 'Tester 26310.4123 대형 업데이트',
    'wn_desc4123': '연결 및 사용자 인터페이스 대규모 업그레이드, 성능 대업데이트, Debugging API 대폭 확장.',
    'wn_v4123': '연결 · 인터페이스 · 성능 · 디버깅 API',
    'c4_app_conn': '연결 센터', 'c4_app_perf': '성능 센터', 'c4_app_api': 'Debugging API',
    'set_tester4123': '4123 대형 업데이트',
    'welcome_body_4123': '설치가 완료되었습니다. Windows Simulator Tester 26310.4123 대형 업데이트.',
    'c4_online': '온라인', 'c4_offline': '오프라인', 'c4_refresh': '새로 고침',
    'c4_diag': '진단', 'c4_run': '실행', 'c4_clear': '지우기',
    'c4_report': '보고서', 'c4_benchmark': '벤치마크',
    'c4_g_connection': '연결', 'c4_g_ui': '인터페이스', 'c4_g_perf': '성능',
    'c4_g_debug': '디버그', 'c4_g_file': '파일', 'c4_g_build': '빌드',
}

KEYS = {
    'zh-CN': dict(list(EN.items()) + list(ZH.items())),
    'zh-TW': dict(list(EN.items()) + list(TW.items())),
    'en-US': dict(EN),
    'ja-JP': dict(list(EN.items()) + list(JA.items())),
    'ko-KR': dict(list(EN.items()) + list(KO.items())),
}
KEY_LIST = sorted(EN.keys())

assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '一阶段语言包键集合不一致'
assert len(KEY_LIST) == 91, '4123 键数量应为 91，实际 %d' % len(KEY_LIST)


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
