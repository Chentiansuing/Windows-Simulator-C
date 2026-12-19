# -*- coding: utf-8 -*-
"""Tester 26340.9513 - 11-language patch (Efficiency & Account Edition)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'app_accountcenter9513': ('Account Center', '账号中心'),
    'app_efficiencyhub9513': ('Efficiency Hub', '高效中心'),
    'v9513_acct_signin': ('Sign in to local account', '登录本地账号'),
    'v9513_acct_signout': ('Sign out', '退出登录'),
    'v9513_acct_signed': ('Signed in', '已登录'),
    'v9513_acct_guest': ('Not signed in (guest)', '未登录（访客）'),
    'v9513_acct_name': ('Display name', '显示名称'),
    'v9513_acct_email': ('Email address', '邮箱地址'),
    'v9513_acct_save': ('Save profile', '保存资料'),
    'v9513_acct_sim': ('Local simulated account: the profile is stored only on this device and is never uploaded to any server.', '本地模拟账号：资料只保存在这台设备上，不会上传到任何服务器。'),
    'v9513_apps_title': ('App cleanup & high-frequency merge', '应用精简与高频并入'),
    'v9513_apps_retired': ('Retired (removed from Start)', '已退役（从开始菜单移除）'),
    'v9513_apps_frequent': ('High-frequency (promoted)', '高频应用（已并入）'),
    'v9513_apps_restore': ('Restore all apps', '恢复全部应用'),
    'v9513_apps_apply': ('Apply cleanup', '应用精简'),
    'v9513_apps_hint': ('Duplicate legacy tools are hidden, not deleted — restore them any time with one click.', '重复的旧版工具被隐藏而非删除；随时可一键恢复。'),
    'v9513_ai_title': ('AI email fill', 'AI 自动填写邮箱'),
    'v9513_ai_hint': ('Type one line and the AI drafts recipient, subject and body. Draft only — never auto-sends.', '输入一句话，AI 会生成收件人、主题与正文草稿。仅生成草稿，绝不自动发送。'),
    'v9513_ai_btn': ('AI fill', 'AI 填写'),
    'v9513_ai_generated': ('AI-generated draft (confirm before sending)', 'AI 生成的草稿（请确认后再发送）'),
    'v9513_ai_apply': ('Fill into email', '填入邮件'),
    'v9513_ai_sim': ('Locally simulated generation: no network, no access to your real mail.', '本地模拟生成：不联网、不读取你的真实邮件。'),
    'v9513_hub_sub': ('Accounts, app cleanup and the AI mail assistant in one place.', '账号、应用精简与 AI 邮件助手，一个入口管理。'),
    'v9513_audit': ('Audit snapshot', '审计快照'),
    'wn9513_title': ('Tester 26340.9513 - Efficiency & Account Edition (Beta 1)', 'Tester 26340.9513 — 高效与账号版（Beta 1）'),
    'wn_desc9513': ('A big feature update: trimmed and merged apps, a local account concept, and an AI assistant that fills in your email details. All earlier releases remain available.', '一次大功能更新：精简并合并应用、加入本地账号概念，并加入能自动填写邮箱信息的 AI 助手。全部旧版本功能保留。'),
    'wn_v9513': ('EFFICIENCY · ACCOUNT · AI MAIL · BETA 1', '高效 · 账号 · AI 邮件 · Beta 1'),
    'wn9513_cleanup': ('App cleanup', '应用精简'),
    'wn9513_cleanup_d': ('Duplicate and low-use apps are hidden from the start menu (reversible), while high-frequency apps are promoted into one place.', '重复与低频应用从开始菜单隐藏（可恢复），高频应用集中到一处。'),
    'wn9513_account': ('Account concept', '账号概念'),
    'wn9513_account_d': ('A local account center with sign-in, profile and a snapshot of your data - clearly marked as simulated and stored only on this device.', '本地账号中心，支持登录、资料与数据快照；明确标注为模拟，仅保存在本机。'),
    'wn9513_ai': ('AI mail fill', 'AI 自动填邮箱'),
    'wn9513_ai_d': ('Type one line in the mail composer and the AI drafts recipient, subject and body. It never sends anything on its own; you confirm first.', '在写信窗口输入一句话，AI 会生成收件人、主题与正文。绝不自动发送，需你确认。'),
    'wn9513_carry': ('Everything kept', '全部保留'),
    'wn9513_carry_d': ('Smart pen, secure link, phone link, games, Wi-Fi, screenshots, AI vision and all earlier releases remain available.', '智能笔、安全连接、手机连接、游戏、Wi-Fi、截屏、AI 视觉以及全部旧版本功能均保留。'),
    'welcome_body_9513': ('Setup is complete. Windows Simulator Tester 26340.9513 is a Developer Release (Beta 1) with app cleanup, a local account and an AI email-fill assistant.', '安装已完成。Windows Simulator Tester 26340.9513 是开发者发布版（Beta 1），包含应用精简、本地账号与 AI 邮件填写助手。'),
    'c4_g_super9513': ('9513: apps, account & AI', '9513：应用、账号与 AI'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '9513 locale key sets differ'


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
