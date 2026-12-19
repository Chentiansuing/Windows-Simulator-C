# -*- coding: utf-8 -*-
"""Tester 26310.6012 — 11 语言本地化补丁（稳定性与安全更新）。

EN 为唯一键集合基准；其它语言只覆盖需要翻译的键，未覆盖的自动回退英文，
保证 11 个语言包的键集合严格一致。
"""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn6012_title': 'Tester 26310.6012 — Reliability & Security Update',
    'wn_desc6012': 'Broad stability and compatibility work: monitor code execution, external-link protocol bypass, browser links and corrupt local data are fixed.',
    'wn_v6012': 'SECURITY · STABILITY · COMPATIBILITY · REPAIR HUB',
    'wn6012_security': 'Security fixes',
    'wn6012_security_d': 'Debugging API watch expressions are no longer passed to eval. A safe arithmetic evaluator allows only numbers, + - * / %, parentheses and constants; invalid input is blocked and logged.',
    'wn6012_links': 'External link hardening',
    'wn6012_links_d': 'External-open links in the Edge and real-browser modules now accept only http/https and always carry noopener and noreferrer, blocking javascript: and data: schemes.',
    'wn6012_url': 'URL normalisation',
    'wn6012_url_d': 'Non-http/https input in the address bar falls back to a safe home page. Missing iframe sandbox attributes can be repaired in one click.',
    'wn6012_data': 'Data self-healing',
    'wn6012_data_d': 'The Repair Center scans win11_ / windows11_ storage keys, detects broken JSON and offers a one-click reset so damaged data cannot interrupt startup.',
    'wn6012_hub': 'Repair Center',
    'wn6012_hub_d': 'A new app window with six live security checks, one-click repair, JSON report export, a Start tile, a Settings page, a Command Palette entry and four diagnostics.',
    'wn6012_changes': 'Broad changes',
    'wn6012_changes_d': 'Build identity moves to 36.0.26310.6012 across the title, welcome page, About, build info, package description and debugger launcher; all new strings are localised into 11 languages.',
    'wn6012_note': 'Notes',
    'wn6012_note_d': 'The Repair Center only changes local data in this browser. One-click reset touches only storage keys already confirmed to contain invalid JSON.',
    'welcome_body_6012': 'Setup is complete. Windows Simulator Tester 26310.6012 reliability and security update.',
    'c6_app_repair': 'Repair Center',
    'set_tester6012': '6012 security & repair',
    'c6_repair_link_d': 'Run security checks and repair local data',
    # Repair Center UI
    'r6_sub': 'Inspect the running simulator, repair unsafe links and damaged local storage.',
    'r6_chip': 'SECURE',
    'r6_last': 'Last audit',
    'r6_never': 'Never',
    'r6_pass': 'PASS',
    'r6_fail': 'ACTION',
    'r6_fixed': 'FIXES',
    'r6_run': 'Re-run audit',
    'r6_fix': 'Apply fixes',
    'r6_export': 'Export report',
    'r6_checks': 'Live checks',
    'r6_changes': 'What changed in 6012',
    'r6_report': 'Report',
    'r6_note': 'Repairs apply to the current browser only. Valid settings are never removed.',
    'r6_storage_keys': 'Local storage keys',
    'r6_clean': 'Audit complete',
    'r6_fix_done': 'Applied {n} fix(es)',
    'r6_fix_none': 'Nothing to repair',
    'r6_export_done': 'Security report exported',
    # Check details
    'r6_eval_ok': 'Watch expressions use the arithmetic-only evaluator',
    'r6_eval_blocked': 'Unsafe watch evaluator detected',
    'r6_links': '{n} external links missing noopener/noreferrer',
    'r6_href_bad': '{n} unsafe external href(s) detected',
    'r6_href_ok': 'External-link URL guards are active',
    'r6_iframes': '{n} iframe(s) missing sandbox',
    'r6_storage_bad': '{n} corrupted local storage key(s)',
    'r6_c_watch_t': 'Watch expression evaluator',
    'r6_c_watch_d': 'Replaces eval with a safe arithmetic parser',
    'r6_c_link_t': 'External link attributes',
    'r6_c_link_d': 'noopener and noreferrer on every new-tab link',
    'r6_c_scheme_t': 'External link protocol',
    'r6_c_scheme_d': 'Only http/https/mailto/blob links are allowed',
    'r6_c_url_t': 'Browser URL guard',
    'r6_c_url_d': 'Safe-href helpers active in both browser modules',
    'r6_c_frame_t': 'Embedded frame sandbox',
    'r6_c_frame_d': 'Every iframe carries a sandbox attribute',
    'r6_c_storage_t': 'Local storage integrity',
    'r6_c_storage_d': 'Simulator keys contain valid JSON',
    'r6_change1': 'eval removed from Debugging API watch expressions',
    'r6_change2': 'javascript: / data: blocked on external links',
    'r6_change3': 'noopener noreferrer added to new-tab links',
    'r6_change4': 'URL normalisation rejects non-web schemes',
    'r6_change5': 'Repair Center with storage self-healing added',
    # Diagnostics
    'r6_diag_watch': 'Safe watch evaluator',
    'r6_diag_href': 'External link guards',
    'r6_diag_storage': 'Storage integrity',
    'r6_diag_hub': 'Repair Center engine',
}

ZH = {
    'wn6012_title': 'Tester 26310.6012 稳定性与安全更新',
    'wn_desc6012': '大规模稳定性与兼容性改进：修复监视表达式代码执行、外链协议绕过、浏览器外链与损坏本地数据问题。',
    'wn_v6012': '安全 · 稳定 · 兼容性 · 修复中心',
    'wn6012_security': '安全修复',
    'wn6012_security_d': 'Debugging API 的监视表达式不再交给 eval 执行，改为只允许数字、四则运算、括号与常量的安全算术求值器；非法表达式会被拦截并记录。',
    'wn6012_links': '外链加固',
    'wn6012_links_d': 'Edge 模拟浏览器和真实浏览器模块的“外部打开”链接现在只接受 http/https，全部补上 noopener 与 noreferrer，阻止 javascript: / data: 协议进入外链。',
    'wn6012_url': 'URL 规范化',
    'wn6012_url_d': '地址栏输入非 http/https 协议时统一回退到安全首页；iframe 缺少 sandbox 时可在修复中心一键补齐。',
    'wn6012_data': '数据自愈',
    'wn6012_data_d': '修复中心扫描 win11_ / windows11_ 本地存储项，识别损坏 JSON 并提供一键重置，避免损坏数据导致页面启动中断。',
    'wn6012_hub': '修复中心',
    'wn6012_hub_d': '新增独立应用窗口：实时六项安全检查、一键修复、JSON 报告导出、开始菜单磁贴、设置页、命令面板入口与 4 项诊断。',
    'wn6012_changes': '大量更改',
    'wn6012_changes_d': '版本标识统一升级到 36.0.26310.6012；标题、欢迎页、关于、构建信息、包描述与调试器启动脚本同步更新，界面文案覆盖 11 种语言。',
    'wn6012_note': '说明',
    'wn6012_note_d': '修复中心只改动当前浏览器中的本地数据；一键重置仅针对已确认损坏的存储键，不会删除有效配置。',
    'welcome_body_6012': '安装已完成。Windows Simulator Tester 26310.6012 稳定性与安全更新。',
    'c6_app_repair': '修复中心',
    'set_tester6012': '6012 安全与修复',
    'c6_repair_link_d': '运行安全检查并修复本地数据',
    'r6_sub': '检查正在运行的模拟器，修复不安全外链与损坏的本地存储。',
    'r6_chip': '安全',
    'r6_last': '上次检查',
    'r6_never': '从未',
    'r6_pass': '通过',
    'r6_fail': '待处理',
    'r6_fixed': '修复数',
    'r6_run': '重新检查',
    'r6_fix': '一键修复',
    'r6_export': '导出报告',
    'r6_checks': '实时检查',
    'r6_changes': '6012 更改内容',
    'r6_report': '报告',
    'r6_note': '修复只作用于当前浏览器，不会删除有效设置。',
    'r6_storage_keys': '本地存储键',
    'r6_clean': '检查完成',
    'r6_fix_done': '已应用 {n} 项修复',
    'r6_fix_none': '没有需要修复的项目',
    'r6_export_done': '安全报告已导出',
    'r6_eval_ok': '监视表达式使用仅算术的安全求值器',
    'r6_eval_blocked': '检测到不安全的监视表达式求值器',
    'r6_links': '{n} 个外链缺少 noopener/noreferrer',
    'r6_href_bad': '检测到 {n} 个不安全外链地址',
    'r6_href_ok': '外链 URL 防护已启用',
    'r6_iframes': '{n} 个 iframe 缺少 sandbox',
    'r6_storage_bad': '{n} 个本地存储键已损坏',
    'r6_c_watch_t': '监视表达式求值器',
    'r6_c_watch_d': '用安全算术解析器替代 eval',
    'r6_c_link_t': '外链属性',
    'r6_c_link_d': '所有新标签页链接都带 noopener 与 noreferrer',
    'r6_c_scheme_t': '外链协议',
    'r6_c_scheme_d': '只允许 http/https/mailto/blob',
    'r6_c_url_t': '浏览器 URL 防护',
    'r6_c_url_d': '两个浏览器模块均启用安全地址辅助函数',
    'r6_c_frame_t': '内嵌框架沙箱',
    'r6_c_frame_d': '所有 iframe 都带 sandbox 属性',
    'r6_c_storage_t': '本地存储完整性',
    'r6_c_storage_d': '模拟器存储键包含有效 JSON',
    'r6_change1': 'Debugging API 监视表达式移除 eval',
    'r6_change2': '外链拦截 javascript: / data: 协议',
    'r6_change3': '新标签页链接补充 noopener noreferrer',
    'r6_change4': 'URL 规范化拒绝非网页协议',
    'r6_change5': '新增带存储自愈能力的修复中心',
    'r6_diag_watch': '安全监视求值器',
    'r6_diag_href': '外链防护',
    'r6_diag_storage': '存储完整性',
    'r6_diag_hub': '修复中心引擎',
}

LOCAL = {
    'zh-TW': {
        'wn6012_title': 'Tester 26310.6012 穩定性與安全性更新',
        'c6_app_repair': '修復中心', 'set_tester6012': '6012 安全與修復',
        'r6_run': '重新檢查', 'r6_fix': '一鍵修復', 'r6_export': '匯出報告',
        'r6_pass': '通過', 'r6_fail': '待處理', 'r6_checks': '即時檢查',
        'r6_eval_ok': '監視運算式使用僅算術的安全求值器',
        'r6_links': '{n} 個外部連結缺少 noopener/noreferrer',
        'r6_fix_done': '已套用 {n} 項修復',
    },
    'ja-JP': {
        'wn6012_title': 'Tester 26310.6012 安定性とセキュリティ更新',
        'c6_app_repair': '修復センター', 'set_tester6012': '6012 セキュリティと修復',
        'r6_run': '再検査', 'r6_fix': '修正を適用', 'r6_export': 'レポートを書き出す',
        'r6_pass': '合格', 'r6_fail': '要対応', 'r6_checks': 'リアルタイム検査',
        'r6_eval_ok': '監視式は算術のみの安全な評価器を使用',
        'r6_links': 'noopener/noreferrer が無い外部リンク: {n} 件',
        'r6_fix_done': '{n} 件の修正を適用しました',
    },
    'ko-KR': {
        'wn6012_title': 'Tester 26310.6012 안정성 및 보안 업데이트',
        'c6_app_repair': '복구 센터', 'set_tester6012': '6012 보안 및 복구',
        'r6_run': '다시 검사', 'r6_fix': '수정 적용', 'r6_export': '보고서 내보내기',
        'r6_pass': '통과', 'r6_fail': '조치 필요', 'r6_checks': '실시간 검사',
        'r6_eval_ok': '감시 식은 산술 전용 안전 평가기를 사용',
        'r6_links': 'noopener/noreferrer 누락 외부 링크: {n}개',
        'r6_fix_done': '{n}개 수정을 적용했습니다',
    },
    'fr-FR': {
        'wn6012_title': 'Tester 26310.6012 — Mise à jour fiabilité et sécurité',
        'c6_app_repair': 'Centre de réparation', 'set_tester6012': '6012 sécurité et réparation',
        'r6_run': 'Relancer l’analyse', 'r6_fix': 'Appliquer les correctifs', 'r6_export': 'Exporter le rapport',
        'r6_pass': 'OK', 'r6_fail': 'ACTION', 'r6_checks': 'Analyses en direct',
        'r6_eval_ok': 'Les expressions utilisent un évaluateur arithmétique sûr',
        'r6_links': '{n} liens externes sans noopener/noreferrer',
        'r6_fix_done': '{n} correctif(s) appliqué(s)',
    },
    'de-DE': {
        'wn6012_title': 'Tester 26310.6012 — Zuverlässigkeits- und Sicherheitsupdate',
        'c6_app_repair': 'Reparaturcenter', 'set_tester6012': '6012 Sicherheit & Reparatur',
        'r6_run': 'Erneut prüfen', 'r6_fix': 'Korrekturen anwenden', 'r6_export': 'Bericht exportieren',
        'r6_pass': 'OK', 'r6_fail': 'AKTION', 'r6_checks': 'Live-Prüfungen',
        'r6_eval_ok': 'Überwachungsausdrücke nutzen einen sicheren Arithmetik-Parser',
        'r6_links': '{n} externe Links ohne noopener/noreferrer',
        'r6_fix_done': '{n} Korrektur(en) angewendet',
    },
    'es-ES': {
        'wn6012_title': 'Tester 26310.6012 — Actualización de fiabilidad y seguridad',
        'c6_app_repair': 'Centro de reparación', 'set_tester6012': '6012 seguridad y reparación',
        'r6_run': 'Volver a analizar', 'r6_fix': 'Aplicar correcciones', 'r6_export': 'Exportar informe',
        'r6_pass': 'OK', 'r6_fail': 'ACCIÓN', 'r6_checks': 'Comprobaciones en vivo',
        'r6_eval_ok': 'Las expresiones usan un evaluador aritmético seguro',
        'r6_links': '{n} enlaces externos sin noopener/noreferrer',
        'r6_fix_done': '{n} corrección(es) aplicada(s)',
    },
    'pt-BR': {
        'wn6012_title': 'Tester 26310.6012 — Atualização de confiabilidade e segurança',
        'c6_app_repair': 'Central de reparo', 'set_tester6012': '6012 segurança e reparo',
        'r6_run': 'Verificar novamente', 'r6_fix': 'Aplicar correções', 'r6_export': 'Exportar relatório',
        'r6_pass': 'OK', 'r6_fail': 'AÇÃO', 'r6_checks': 'Verificações em tempo real',
        'r6_eval_ok': 'Expressões usam um avaliador aritmético seguro',
        'r6_links': '{n} links externos sem noopener/noreferrer',
        'r6_fix_done': '{n} correção(ões) aplicada(s)',
    },
    'en-GB': {
        'wn6012_title': 'Tester 26310.6012 — Reliability & Security Update',
        'c6_app_repair': 'Repair Centre', 'set_tester6012': '6012 security & repair',
    },
}

KEY_LIST = sorted(EN.keys())
KEYS = {}
for code in ['en-US', 'zh-CN', 'zh-TW', 'en-GB', 'ja-JP', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'pt-BR', 'zh-HK']:
    if code == 'zh-CN':
        base = dict(ZH)
    elif code == 'zh-HK':
        base = dict(ZH)
    else:
        base = dict(EN)
    base.update(LOCAL.get(code, {}))
    KEYS[code] = base

assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '6012 语言包键集合不一致'
assert len(KEY_LIST) >= 60, '6012 键数量异常: %d' % len(KEY_LIST)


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
