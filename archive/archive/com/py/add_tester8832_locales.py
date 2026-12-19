# -*- coding: utf-8 -*-
"""Tester 26341.8832 - 11-language patch (Power Tools Edition)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'app_aibutler8832': ('AI butler 2.0', 'AI 管家 2.0'),
    'app_fileexplorer8832': ('File Explorer Pro', '文件资源管理器 Pro'),
    'app_usersession8832': ('Multi-user & lock', '多用户与锁屏'),
    'app_widgetstudio8832': ('Widget Studio', '桌面小组件工坊'),
    'v8832_hub_sub': ('An AI that really acts, real file browsing, local users and a draggable desktop.', '真正会干活的 AI、真实文件浏览、本地用户与可拖拽桌面。'),
    'v8832_sim_note': ('Local simulation: no network, no upload, no access to real accounts.', '本地模拟：不联网、不上传、不访问真实账户。'),
    'v8832_audit': ('Audit snapshot', '审计快照'),
    'v8832_export': ('Export JSON', '导出 JSON'),
    'v8832_ai_ph': ('Say something, e.g. "open mail" or "switch to dark"', '输入一句话，例如「打开邮件」或「切到暗色」'),
    'v8832_ai_send': ('Send', '发送'),
    'v8832_ai_memory': ('Conversation memory', '对话记忆'),
    'v8832_ai_suggest': ('Suggestions', '主动建议'),
    'v8832_ai_clear': ('Clear memory', '清空记忆'),
    'v8832_ai_actions': ('Actions taken', '已执行动作'),
    'v8832_ai_offline': ('Offline mode: local intent parsing', '离线模式：本地意图解析'),
    'v8832_fs_root': ('Choose folder', '选择目录'),
    'v8832_fs_path': ('Current path', '当前路径'),
    'v8832_fs_list': ('Files', '文件列表'),
    'v8832_fs_preview': ('Text preview', '文本预览'),
    'v8832_fs_open': ('Open', '打开'),
    'v8832_fs_save': ('Save to simulator store', '保存到模拟目录'),
    'v8832_fs_del': ('Delete selected', '删除选中'),
    'v8832_fs_empty': ('(empty folder)', '（目录为空）'),
    'v8832_fs_drop': ('Drop a text file here to preview', '把文本文件拖到这里预览'),
    'v8832_fs_kind': ('Type', '类型'),
    'v8832_fs_size': ('Size', '大小'),
    'v8832_fs_selall': ('Select all', '全选'),
    'v8832_fs_written': ('Saved into the simulator store', '已写入模拟目录'),
    'v8832_fs_denied': ('Out-of-bounds path was denied', '越界路径已被拒绝'),
    'v8832_fs_name': ('File name', '文件名'),
    'v8832_fs_content': ('Content', '内容'),
    'v8832_fs_saved': ('Saved', '保存成功'),
    'v8832_user_cur': ('Current user', '当前用户'),
    'v8832_user_list': ('Local users', '本地用户'),
    'v8832_user_new': ('New user', '新建用户'),
    'v8832_user_name': ('Display name', '显示名称'),
    'v8832_user_pin': ('PIN (4-6 digits)', 'PIN（4-6 位数字）'),
    'v8832_user_login': ('Sign in', '登录'),
    'v8832_user_logout': ('Sign out', '退出登录'),
    'v8832_user_lock': ('Lock screen', '锁屏'),
    'v8832_user_unlock': ('Unlock', '解锁'),
    'v8832_user_wrong': ('Incorrect PIN', 'PIN 不正确'),
    'v8832_user_guest': ('Guest', '访客'),
    'v8832_user_created': ('User created', '用户已创建'),
    'v8832_user_sim': ('Local simulated users: the PIN is stored only on this device and is not real security.', '本地模拟用户：PIN 只保存在这台设备上，不是真实安全机制。'),
    'v8832_user_folder': ('Personal folder', '个人文件夹'),
    'v8832_locked': ('Locked', '已锁定'),
    'v8832_wg_lib': ('Widget library', '组件库'),
    'v8832_wg_clock': ('Clock', '时钟'),
    'v8832_wg_calendar': ('Calendar', '日历'),
    'v8832_wg_system': ('System monitor', '系统监控'),
    'v8832_wg_weather': ('Weather (simulated)', '天气（模拟）'),
    'v8832_wg_note': ('Note', '便签'),
    'v8832_wg_progress': ('Progress', '进度'),
    'v8832_wg_add': ('Add', '添加'),
    'v8832_wg_remove': ('Remove', '移除'),
    'v8832_wg_theme': ('Theme', '主题'),
    'v8832_wg_save': ('Save layout', '保存布局'),
    'v8832_wg_reset': ('Restore default', '恢复默认'),
    'v8832_wg_empty': ('Drag widgets into the grid, or press Add', '拖动下方组件到网格，或点「添加」'),
    'v8832_wg_drag': ('Drag to arrange', '拖动排序'),
    'v8832_wg_live': ('Live data', '实时数据'),
    'v8832_wg_weather_sim': ('Demo data, not real weather', '演示数据，非真实天气'),
    'wn8832_title': ('Tester 26341.8832 - Power Tools Edition', 'Tester 26341.8832 — power tools 版'),
    'wn_desc8832': ('Four real systems: an AI butler that actually acts, a file explorer that reads real folders, local multi-user with a lock screen, and a draggable widget studio.', '四个真系统：会干活的 AI 管家、能读真实目录的文件管理器、带锁屏的本地多用户，以及可拖拽的小组件工坊。'),
    'wn_v8832': ('POWER TOOLS · REAL ACTIONS · DRAG & DROP', 'POWER TOOLS · 真动作 · 拖拽'),
    'wn8832_ai': ('AI butler 2.0', 'AI 管家 2.0'),
    'wn8832_ai_d': ('Type a sentence to open apps, switch theme, run diagnostics or draft mail. It remembers the conversation and suggests what to do next.', '输入一句话即可打开应用、切换主题、运行诊断或起草邮件；它会记住对话并建议下一步。'),
    'wn8832_fs': ('File Explorer Pro', '文件资源管理器 Pro'),
    'wn8832_fs_d': ('Browse real local folders through a whitelisted API, preview text, drop files in, and save only inside the simulator store.', '通过白名单 API 浏览真实本地目录、预览文本、拖入文件；写入仅限模拟目录内。'),
    'wn8832_user': ('Multi-user & lock', '多用户与锁屏'),
    'wn8832_user_d': ('Local simulated users, a PIN gate, per-user folders and a full-screen lock overlay. Clearly marked as a simulation.', '本地模拟用户、PIN 门、按用户隔离的文件夹与全屏锁屏覆盖层，明确标注为模拟。'),
    'wn8832_wg': ('Widget Studio', '小组件工坊'),
    'wn8832_wg_d': ('Drag to rearrange clock, calendar, live CPU/memory, notes and themes. Layouts are saved on this device.', '拖拽排列时钟、日历、实时 CPU/内存、便签与主题；布局保存在本机。'),
    'wn8832_honest': ('Honest identity', '版本如实标注'),
    'wn8832_honest_d': ("Badges, BUILD_INFO, What's New and the local server all report the real 26341.8832 build. All earlier releases remain available.", '版本徽标、BUILD_INFO、更新说明与本地服务器均显示真实的 26341.8832；全部旧版本功能保留。'),
    'welcome_body_8832': ('Setup is complete. Windows Simulator Tester 26341.8832 adds an AI butler, File Explorer Pro, local multi-user with lock screen and a draggable widget studio.', '安装已完成。Windows Simulator Tester 26341.8832 加入 AI 管家、文件资源管理器 Pro、带锁屏的本地多用户与可拖拽的小组件工坊。'),
    'c4_g_super8832': ('8832: power tools', '8832：power tools'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '8832 locale key sets differ'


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
