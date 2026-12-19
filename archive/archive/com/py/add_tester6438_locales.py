# -*- coding: utf-8 -*-
"""Tester 26310.6438 — 11-language locale patch.

EN defines the full key set; other locales override only translated keys and
fall back to English, keeping every language pack key-identical.
"""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

EN = {
    'wn6438_title': 'Tester 26310.6438 — Interaction & Hardware Update',
    'wn_desc6438': 'Issue feedback, motion and sound for shutdown/restart/update/search, a 0.5% chance of BSOD, real hardware readout and an opt-in hardware-aware experience.',
    'wn_v6438': 'FEEDBACK · MOTION & SOUND · RARE BSOD · REAL HARDWARE · OPT-IN PROFILE',
    'wn6438_feedback': 'Issue feedback center',
    'wn6438_feedback_d': 'File categorized reports with severity and reproduction steps, optionally attaching local environment data. Reports stay on this device and can be exported as JSON.',
    'wn6438_motion': 'Motion and sound for actions',
    'wn6438_motion_d': 'Shutdown, restart, update installation and Start menu search now play synthesized sounds and transitions. Sound can be muted and never auto-plays.',
    'wn6438_bsod': '0.5% chance of BSOD',
    'wn6438_bsod_d': 'Shutdown, restart and completed update installs have a 0.5% chance of showing a simulated blue screen, counted and recovered to the lock screen. Can be turned off.',
    'wn6438_hw': 'Real hardware readout',
    'wn6438_hw_d': 'Reads browser-exposed logical CPU cores, memory, GPU renderer, display, network and locale. Nothing is uploaded and no private identifiers are collected.',
    'wn6438_profile': 'Hardware-aware experience (off by default)',
    'wn6438_profile_d': 'Scores the device into low/medium/high tiers and adjusts animation pace and experience strength. Disabled by default and listed under Feature Flags.',
    'wn6438_apps': 'New apps and entry points',
    'wn6438_apps_d': 'Issue Feedback and Hardware & Experience are available in Start, Settings, the Command Palette and diagnostics, localized in all 11 languages.',
    'welcome_body_6438': 'Setup is complete. Windows Simulator Tester 26310.6438 interaction and hardware update.',
    'app_issuefeedback': 'Issue Feedback',
    'app_hardware6438': 'Hardware & Experience',
    'v6438_feedback_sub': 'Send a local report with environment details. Nothing leaves this device.',
    'v6438_new_report': 'New report',
    'v6438_category': 'Category',
    'v6438_cat_bug': 'Bug',
    'v6438_cat_idea': 'Idea',
    'v6438_cat_ui': 'Interface',
    'v6438_cat_other': 'Other',
    'v6438_severity': 'Severity',
    'v6438_sev_normal': 'Normal',
    'v6438_sev_serious': 'Serious',
    'v6438_sev_blocker': 'Blocker',
    'v6438_title': 'Title',
    'v6438_title_ph': 'Short summary of the issue',
    'v6438_detail': 'Details',
    'v6438_steps': 'Reproduction steps',
    'v6438_attach_env': 'Attach build and hardware environment',
    'v6438_submit': 'Submit report',
    'v6438_export': 'Export JSON',
    'v6438_local_only': 'Reports are stored locally in this browser only. Export them if you want to share them.',
    'v6438_recent': 'Recent reports',
    'v6438_empty_body': 'No details provided.',
    'v6438_no_reports': 'No reports yet. Submit the first one.',
    'v6438_need_title': 'Enter a title first',
    'v6438_submitted': 'Report saved locally',
    'v6438_exported': 'JSON exported',
    'v6438_hardware_sub': 'Live readout of hardware exposed to this browser, plus the optional experience profile.',
    'v6438_h_tier': 'Hardware tier',
    'v6438_h_score': 'Score',
    'v6438_h_bsod': 'BSOD chance',
    'v6438_tier_high': 'High',
    'v6438_tier_medium': 'Medium',
    'v6438_tier_low': 'Low',
    'v6438_tier_balanced': 'Balanced (flag off)',
    'v6438_h_detected': 'Detected hardware',
    'v6438_h_cores': 'Logical CPU cores',
    'v6438_h_memory': 'Device memory',
    'v6438_h_gpu': 'GPU renderer',
    'v6438_h_screen': 'Screen',
    'v6438_h_dpr': 'Pixel ratio',
    'v6438_h_touch': 'Touch points',
    'v6438_h_net': 'Connection type',
    'v6438_h_heap': 'JS heap',
    'v6438_h_platform': 'Platform / architecture',
    'v6438_h_tz': 'Time zone',
    'v6438_unavailable': 'Not exposed',
    'v6438_privacy': 'Read-only browser APIs. No serial numbers, accounts, uploads or persistent identifiers.',
    'v6438_experience': 'Experience simulation',
    'v36pb_flag_hardwareScale': 'Hardware-aware experience',
    'v36pb_flag_hardwareScale_d': 'Off by default. When enabled, animation pace and experience strength adapt to detected hardware.',
    'v6438_profile': 'Active profile',
    'v6438_fx': 'Effects level',
    'v6438_update_feel': 'Update feel',
    'v6438_motion': 'Motion speed',
    'v6438_refresh': 'Read again',
    'v6438_refreshed': 'Hardware information refreshed',
    'v6438_fx_status': 'Feature status',
    'v6438_s_power': 'Shutdown / restart motion',
    'v6438_s_search': 'Search motion',
    'v6438_s_update': 'Update motion',
    'v6438_s_sound': 'Sound enabled',
    'v6438_s_bsod': '0.5% BSOD enabled',
    'v6438_s_rolls': 'BSOD rolls',
    'v6438_bsod_recovered': 'Simulated blue screen ({s}) recovered to the lock screen.',
    'v6438_link_fb_d': 'Open the issue feedback center',
    'v6438_link_hw_d': 'Open hardware readout and experience options',
    'set_issuefeedback': 'Issue feedback',
    'set_hardware6438': 'Hardware & experience',
    'v6438_diag_power': '6438 power motion hooked',
    'v6438_diag_search': '6438 search motion hooked',
    'v6438_diag_update': '6438 update motion hooked',
    'v6438_diag_feedback': '6438 feedback app registered',
    'v6438_diag_bsod': '6438 0.5% BSOD rate active',
}

ZH = {
    'wn6438_title': 'Tester 26310.6438 交互与硬件更新',
    'wn_desc6438': '新增问题反馈、关机/重启/更新/搜索的动画与音效、0.5% 概率蓝屏、真实硬件信息读取，以及默认关闭的硬件感知体验。',
    'wn_v6438': '问题反馈 · 动效音效 · 概率蓝屏 · 真实硬件 · 可选体验',
    'wn6438_feedback': '问题反馈中心',
    'wn6438_feedback_d': '可按分类、严重程度和复现步骤提交报告，并附带本机环境信息；报告仅保存在本地，支持导出 JSON。',
    'wn6438_motion': '操作动效与音效',
    'wn6438_motion_d': '关机、重启、安装更新和开始菜单搜索现在都有合成音效与过渡动画；音效可静音且不会自动播放。',
    'wn6438_bsod': '0.5% 概率蓝屏',
    'wn6438_bsod_d': '关机、重启与更新安装完成后有 0.5% 概率触发模拟蓝屏，自动计数并恢复到锁屏，可在硬件页关闭。',
    'wn6438_hw': '真实硬件信息读取',
    'wn6438_hw_d': '读取浏览器公开的 CPU 逻辑核心、内存、GPU 渲染器、屏幕、网络与语言环境；不上传、不收集隐私标识。',
    'wn6438_profile': '硬件感知体验（默认关闭）',
    'wn6438_profile_d': '根据硬件评分分为低/中/高三档并调整动画节奏与体验强度；默认关闭，并已加入“功能标识”页面。',
    'wn6438_apps': '新应用与入口',
    'wn6438_apps_d': '“问题反馈”和“硬件与体验”加入开始菜单、设置页、命令面板与诊断检查，全部界面支持 11 种语言。',
    'welcome_body_6438': '安装已完成。Windows Simulator Tester 26310.6438 交互与硬件更新。',
    'app_issuefeedback': '问题反馈',
    'app_hardware6438': '硬件与体验',
    'v6438_feedback_sub': '提交包含环境信息的本地报告。所有内容都不会离开本机。',
    'v6438_new_report': '新建报告',
    'v6438_category': '分类',
    'v6438_cat_bug': '错误',
    'v6438_cat_idea': '建议',
    'v6438_cat_ui': '界面',
    'v6438_cat_other': '其他',
    'v6438_severity': '严重程度',
    'v6438_sev_normal': '一般',
    'v6438_sev_serious': '严重',
    'v6438_sev_blocker': '阻塞',
    'v6438_title': '标题',
    'v6438_title_ph': '用一句话概括问题',
    'v6438_detail': '详细描述',
    'v6438_steps': '复现步骤',
    'v6438_attach_env': '附带版本与硬件环境',
    'v6438_submit': '提交报告',
    'v6438_export': '导出 JSON',
    'v6438_local_only': '报告仅保存在本机浏览器中。如需分享请导出文件。',
    'v6438_recent': '最近报告',
    'v6438_empty_body': '未填写详细描述。',
    'v6438_no_reports': '还没有报告，提交第一条吧。',
    'v6438_need_title': '请先填写标题',
    'v6438_submitted': '报告已保存到本地',
    'v6438_exported': 'JSON 已导出',
    'v6438_hardware_sub': '实时读取浏览器公开的硬件信息，并可查看可选的体验档位。',
    'v6438_h_tier': '硬件档位',
    'v6438_h_score': '评分',
    'v6438_h_bsod': '蓝屏概率',
    'v6438_tier_high': '高',
    'v6438_tier_medium': '中',
    'v6438_tier_low': '低',
    'v6438_tier_balanced': '均衡（标识关闭）',
    'v6438_h_detected': '检测到的硬件',
    'v6438_h_cores': 'CPU 逻辑核心',
    'v6438_h_memory': '设备内存',
    'v6438_h_gpu': 'GPU 渲染器',
    'v6438_h_screen': '屏幕',
    'v6438_h_dpr': '像素比',
    'v6438_h_touch': '触摸点数',
    'v6438_h_net': '连接类型',
    'v6438_h_heap': 'JS 堆内存',
    'v6438_h_platform': '平台 / 架构',
    'v6438_h_tz': '时区',
    'v6438_unavailable': '浏览器未公开',
    'v6438_privacy': '只读浏览器公开接口；不读取序列号、账号，不上传，也不生成持久标识。',
    'v6438_experience': '体验模拟',
    'v36pb_flag_hardwareScale': '硬件感知体验',
    'v36pb_flag_hardwareScale_d': '默认关闭。开启后动画节奏与体验强度会根据检测到的硬件调整。',
    'v6438_profile': '当前档位',
    'v6438_fx': '特效级别',
    'v6438_update_feel': '更新体验',
    'v6438_motion': '动画速度',
    'v6438_refresh': '重新读取',
    'v6438_refreshed': '硬件信息已刷新',
    'v6438_fx_status': '功能状态',
    'v6438_s_power': '关机 / 重启动效',
    'v6438_s_search': '搜索动效',
    'v6438_s_update': '更新动效',
    'v6438_s_sound': '音效已启用',
    'v6438_s_bsod': '0.5% 蓝屏已启用',
    'v6438_s_rolls': '蓝屏判定次数',
    'v6438_bsod_recovered': '模拟蓝屏（{s}）已恢复到锁屏。',
    'v6438_link_fb_d': '打开问题反馈中心',
    'v6438_link_hw_d': '打开硬件信息与体验选项',
    'set_issuefeedback': '问题反馈',
    'set_hardware6438': '硬件与体验',
    'v6438_diag_power': '6438 电源动效已接入',
    'v6438_diag_search': '6438 搜索动效已接入',
    'v6438_diag_update': '6438 更新动效已接入',
    'v6438_diag_feedback': '6438 反馈应用已注册',
    'v6438_diag_bsod': '6438 0.5% 蓝屏概率已生效',
}

LOCAL = {
    'ja-JP': {
        'app_issuefeedback': '問題フィードバック', 'app_hardware6438': 'ハードウェアと体験',
        'wn6438_title': 'Tester 26310.6438 — 操作とハードウェアの更新',
        'v6438_submit': 'レポートを送信', 'v6438_export': 'JSON を書き出す',
        'v36pb_flag_hardwareScale': 'ハードウェア対応体験', 'v6438_refresh': '再読み込み',
    },
    'ko-KR': {
        'app_issuefeedback': '문제 피드백', 'app_hardware6438': '하드웨어 및 환경',
        'wn6438_title': 'Tester 26310.6438 — 동작 및 하드웨어 업데이트',
        'v6438_submit': '보고서 제출', 'v6438_export': 'JSON 내보내기',
        'v36pb_flag_hardwareScale': '하드웨어 인식 환경', 'v6438_refresh': '다시 읽기',
    },
    'fr-FR': {
        'app_issuefeedback': 'Signalement de problèmes', 'app_hardware6438': 'Matériel et expérience',
        'wn6438_title': 'Tester 26310.6438 — Mise à jour interaction et matériel',
        'v6438_submit': 'Envoyer le rapport', 'v6438_export': 'Exporter JSON',
        'v36pb_flag_hardwareScale': 'Expérience adaptée au matériel', 'v6438_refresh': 'Relire',
    },
    'de-DE': {
        'app_issuefeedback': 'Problem-Feedback', 'app_hardware6438': 'Hardware & Erlebnis',
        'wn6438_title': 'Tester 26310.6438 — Interaktion und Hardware-Update',
        'v6438_submit': 'Bericht senden', 'v6438_export': 'JSON exportieren',
        'v36pb_flag_hardwareScale': 'Hardwareabhängiges Erlebnis', 'v6438_refresh': 'Erneut lesen',
    },
    'es-ES': {
        'app_issuefeedback': 'Comentarios de incidencias', 'app_hardware6438': 'Hardware y experiencia',
        'wn6438_title': 'Tester 26310.6438 — Actualización de interacción y hardware',
        'v6438_submit': 'Enviar informe', 'v6438_export': 'Exportar JSON',
        'v36pb_flag_hardwareScale': 'Experiencia según hardware', 'v6438_refresh': 'Leer de nuevo',
    },
    'pt-BR': {
        'app_issuefeedback': 'Feedback de problemas', 'app_hardware6438': 'Hardware e experiência',
        'wn6438_title': 'Tester 26310.6438 — Atualização de interação e hardware',
        'v6438_submit': 'Enviar relatório', 'v6438_export': 'Exportar JSON',
        'v36pb_flag_hardwareScale': 'Experiência baseada em hardware', 'v6438_refresh': 'Ler novamente',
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

assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '6438 language key sets differ'
assert len(KEY_LIST) == 90, 'unexpected 6438 key count: %d' % len(KEY_LIST)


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
