# -*- coding: utf-8 -*-
"""Tester 26310.6051 — 11 语言本地化补丁（重要与大量修复）。

EN 为唯一键集合基准；其它语言只覆盖需要翻译的键，未覆盖的自动回退英文，
保证 11 个语言包的键集合严格一致。
"""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn6051_title': 'Tester 26310.6051 — Important Fixes Update',
    'wn_desc6051': 'Fixes screen-sharing resource leaks, file-read error handling, hanging weather requests, corrupt session data and idle timers.',
    'wn_v6051': 'RESOURCE RELEASE · ERROR HANDLING · REQUEST ABORT · DATA HEALING · BOUNDS',
    'wn6051_media': 'Screen sharing release',
    'wn6051_media_d': 'The snipping tool now stops media tracks on cancel, failure or user stop, with an 8-second fallback so the sharing indicator can never get stuck.',
    'wn6051_reader': 'File-read resilience',
    'wn6051_reader_d': 'Real file viewing and Base64 file reading now include onerror callbacks and exception guards, so failures are no longer silent.',
    'wn6051_fetch': 'Request timeout abort',
    'wn6051_fetch_d': 'Weather API requests use AbortController so timeouts truly cancel the underlying request instead of leaving it hanging.',
    'wn6051_weather': 'Weather data robustness',
    'wn6051_weather_d': 'Arrays are bounded by their shortest length and field types checked, so missing API fields no longer throw on undefined.',
    'wn6051_install': 'Idle timer cleanup',
    'wn6051_install_d': 'The install queue stops its timer when the window closes or the queue empties, preventing background spinning and repeated storage writes.',
    'wn6051_chat': 'Session data healing',
    'wn6051_chat_d': 'Copilot history is validated on load with overlong text and messages trimmed, so damaged data can no longer crash the page.',
    'wn6051_bounds': 'Session bounds',
    'wn6051_bounds_d': 'Limits chats to 200 messages and 30 sessions, and fixes AI replies landing in the wrong session after switching.',
    'wn6051_panel': 'Fix verification panel',
    'wn6051_panel_d': 'A new Fix Verification app with 8 live checks, JSON report export, Start tile, Settings page, Command Palette entry and 4 diagnostics.',
    'welcome_body_6051': 'Setup is complete. Windows Simulator Tester 26310.6051 important fixes update.',
    'app_fixverify': 'Fix Verification',
    'fix_verify_sub': 'Live checks confirm that the 6051 fixes are active in this build.',
    'fix_verify_link_d': 'Run the 8-point fix verification',
    'set_tester6051': '6051 fix verification',
    'fix_pass': 'PASS',
    'fix_action': 'ACTION',
    'fix_build': 'BUILD',
    'fix_rerun': 'Re-run checks',
    'fix_export': 'Export report',
    'fix_ok': 'OK',
    'fix_fail': 'FAIL',
    'fix_note': 'Checks inspect the running code in this browser only. No data leaves the device.',
    'fix_rerun_done': 'Verification refreshed',
    'fix_export_done': 'Fix report exported',
    'f6051_f1': 'Screen sharing release',
    'f6051_f2': 'File-read error handling',
    'f6051_f3': 'Request timeout abort',
    'f6051_f4': 'Weather data bounds',
    'f6051_f5': 'Install timer cleanup',
    'f6051_f6': 'Session size bounds',
    'f6051_f7': 'Reply target guard',
    'f6051_f8': 'Session data healing',
    'f6051_1_d': 'Media tracks are stopped on every exit path with a fallback timeout.',
    'f6051_2_d': '{n} FileReader error handlers active (need 2).',
    'f6051_3_d': 'Fetch uses AbortController and aborts on timeout.',
    'f6051_4_d': 'Weather arrays use Math.min bounds and Array.isArray checks.',
    'f6051_5_d': 'Install queue clears its timer when idle or closed.',
    'f6051_6_d': 'Chat messages capped at 200 and sessions at 30.',
    'f6051_7_d': 'AI replies target the session active when the message was sent.',
    'f6051_8_d': 'Corrupt sessions are filtered and trimmed on load.',
    'f6051_diag_media': '6051 media-track release active',
    'f6051_diag_reader': '6051 file-read error handlers active',
    'f6051_diag_fetch': '6051 fetch abort active',
    'f6051_diag_chat': '6051 chat guards active',
}

ZH = {
    'wn6051_title': 'Tester 26310.6051 重要修复更新',
    'wn_desc6051': '修复屏幕共享资源泄漏、文件读取错误处理、天气请求悬挂、会话数据损坏与定时器后台空转等多项重要问题。',
    'wn_v6051': '资源释放 · 错误处理 · 请求中止 · 数据自愈 · 边界防护',
    'wn6051_media': '屏幕共享释放',
    'wn6051_media_d': '截屏工具在取消、失败或用户停止共享时统一停止媒体轨道，并加入 8 秒兜底超时，彻底消除“正在共享屏幕”指示器无法关闭的泄漏。',
    'wn6051_reader': '文件读取容错',
    'wn6051_reader_d': '真实文件查看与 Base64 文件读取补全 onerror 回调与异常捕获，读取失败不再静默无响应。',
    'wn6051_fetch': '请求超时中止',
    'wn6051_fetch_d': '天气 API 使用 AbortController，超时真正中止底层请求，避免请求悬挂占用网络资源。',
    'wn6051_weather': '天气数据健壮性',
    'wn6051_weather_d': '按各数组最短长度取界并校验字段类型，API 返回缺字段时不再因 undefined 抛错。',
    'wn6051_install': '定时器后台空转',
    'wn6051_install_d': '安装队列窗口关闭或队列清空时立即停止定时器，避免后台持续空转与反复写入存储。',
    'wn6051_chat': '会话数据自愈',
    'wn6051_chat_d': 'Copilot 历史会话加载时校验结构、裁剪超长文本与消息，损坏数据不再导致页面渲染崩溃。',
    'wn6051_bounds': '会话边界防护',
    'wn6051_bounds_d': '限制单会话 200 条消息、最多 30 个会话；修复切换会话时 AI 回复错投到新会话的问题。',
    'wn6051_panel': '修复验证面板',
    'wn6051_panel_d': '新增“修复验证”应用：8 项实时自检、JSON 报告导出、开始菜单磁贴、设置页、命令面板入口与 4 项诊断检查。',
    'welcome_body_6051': '安装已完成。Windows Simulator Tester 26310.6051 重要修复更新。',
    'app_fixverify': '修复验证',
    'fix_verify_sub': '实时自检确认本版本中的 6051 修复已生效。',
    'fix_verify_link_d': '运行 8 项修复自检',
    'set_tester6051': '6051 修复验证',
    'fix_pass': '通过',
    'fix_action': '待处理',
    'fix_build': '版本',
    'fix_rerun': '重新检查',
    'fix_export': '导出报告',
    'fix_ok': '正常',
    'fix_fail': '异常',
    'fix_note': '检查仅针对本浏览器中的运行代码，不会向外发送任何数据。',
    'fix_rerun_done': '验证已刷新',
    'fix_export_done': '修复报告已导出',
    'f6051_f1': '屏幕共享释放',
    'f6051_f2': '文件读取容错',
    'f6051_f3': '请求超时中止',
    'f6051_f4': '天气数据边界',
    'f6051_f5': '安装定时器清理',
    'f6051_f6': '会话边界防护',
    'f6051_f7': '回复目标保护',
    'f6051_f8': '会话数据自愈',
    'f6051_1_d': '所有退出路径均停止媒体轨道，并有兜底超时保护。',
    'f6051_2_d': '{n} 个 FileReader 错误处理器已启用（需要 2 个）。',
    'f6051_3_d': '请求使用 AbortController，超时会真正中止。',
    'f6051_4_d': '天气数组使用 Math.min 取界并做 Array.isArray 校验。',
    'f6051_5_d': '安装队列空闲或关闭时清理定时器。',
    'f6051_6_d': '单会话消息上限 200 条，会话上限 30 个。',
    'f6051_7_d': 'AI 回复写入发送消息时处于活动状态的会话。',
    'f6051_8_d': '加载时过滤并裁剪损坏的会话数据。',
    'f6051_diag_media': '6051 媒体轨道释放已启用',
    'f6051_diag_reader': '6051 文件读取错误处理已启用',
    'f6051_diag_fetch': '6051 请求中止已启用',
    'f6051_diag_chat': '6051 会话防护已启用',
}

LOCAL = {
    'zh-TW': {
        'wn6051_title': 'Tester 26310.6051 重要修復更新',
        'app_fixverify': '修復驗證',
        'fix_rerun': '重新檢查',
        'fix_export': '匯出報告',
        'welcome_body_6051': '安裝已完成。Windows Simulator Tester 26310.6051。',
    },
    'zh-HK': {
        'wn6051_title': 'Tester 26310.6051 重要修復更新',
        'app_fixverify': '修復驗證',
        'fix_rerun': '重新檢查',
        'fix_export': '匯出報告',
        'welcome_body_6051': '安裝已完成。Windows Simulator Tester 26310.6051。',
    },
    'ja-JP': {
        'wn6051_title': 'Tester 26310.6051 重要修正アップデート',
        'app_fixverify': '修正検証',
        'fix_rerun': '再チェック',
        'fix_export': 'レポートを書き出す',
        'welcome_body_6051': 'セットアップが完了しました。Windows Simulator Tester 26310.6051。',
    },
    'ko-KR': {
        'wn6051_title': 'Tester 26310.6051 중요 수정 업데이트',
        'app_fixverify': '수정 검증',
        'fix_rerun': '다시 검사',
        'fix_export': '보고서 내보내기',
        'welcome_body_6051': '설치가 완료되었습니다. Windows Simulator Tester 26310.6051.',
    },
    'de-DE': {
        'wn6051_title': 'Tester 26310.6051 — Wichtige Korrekturen',
        'app_fixverify': 'Korrekturprüfung',
        'fix_rerun': 'Erneut prüfen',
        'fix_export': 'Bericht exportieren',
    },
    'fr-FR': {
        'wn6051_title': 'Tester 26310.6051 — Correctifs importants',
        'app_fixverify': 'Vérification des correctifs',
        'fix_rerun': 'Revérifier',
        'fix_export': 'Exporter le rapport',
    },
    'es-ES': {
        'wn6051_title': 'Tester 26310.6051 — Correcciones importantes',
        'app_fixverify': 'Verificación de correcciones',
        'fix_rerun': 'Volver a comprobar',
        'fix_export': 'Exportar informe',
    },
    'pt-BR': {
        'wn6051_title': 'Tester 26310.6051 — Correções importantes',
        'app_fixverify': 'Verificação de correções',
        'fix_rerun': 'Verificar novamente',
        'fix_export': 'Exportar relatório',
    },
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    if code in ('zh-CN', 'zh-TW', 'zh-HK'):
        base = dict(ZH)
    else:
        base = dict(EN)
    base.update(LOCAL.get(code, {}))
    KEYS[code] = base

assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '6051 语言包键集合不一致'
assert len(KEY_LIST) == 54, '6051 键数量异常: %d' % len(KEY_LIST)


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
