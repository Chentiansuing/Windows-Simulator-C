# -*- coding: utf-8 -*-
"""Tester 26330.8709 - 11-language patch (Capture + AI Vision + PowerShell + amazcn + Docs)."""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'outputs', 'web', 'locales')

PAIRS = {
    'wn8709_title': ('Tester 26330.8709 - Capture, AI Vision & Docs Edition', 'Tester 26330.8709 — 截屏、AI 视觉与文档版'),
    'wn_desc8709': ('Ctrl+PrtSc screenshots, AI image reading with your own API key, a PowerShell workspace, the amazcn.com store and native previews for PPT, DOC, CSV and SVG files.', 'Ctrl+PrtSc 截屏、可用自己 API Key 的 AI 图片识别、PowerShell 工作区、amazcn.com 商店，以及 PPT、DOC、CSV、SVG 文件预览。'),
    'wn_v8709': ('SCREENSHOT · AI VISION · POWERSHELL · AMAZCN · DOCS', '截屏 · AI 视觉 · PowerShell · amazcn · 文档'),
    'wn8709_capture': ('Screenshot', '快捷截屏'),
    'wn8709_capture_d': ('Press Ctrl+PrtSc (SysRq) anywhere for a real screen capture saved locally with a history list.', '在任意位置按 Ctrl+PrtSc（SysRq）即可真实截屏，保存在本地并记录历史。'),
    'wn8709_ai': ('AI Vision', 'AI 视觉'),
    'wn8709_ai_d': ('Load an image, ask a question and optionally supply your own API key and endpoint for real vision answers; otherwise a local description is shown.', '加载图片并提问；填入自己的 API Key 与接口即可得到真实视觉答案，否则显示本地描述。'),
    'wn8709_ps': ('PowerShell', 'PowerShell'),
    'wn8709_ps_d': ('A safe terminal with help, Get-Date, Get-ComputerInfo, Get-Process and Get-Wifi; read-only queries are forwarded to the local bridge.', '安全终端，支持 help、Get-Date、Get-ComputerInfo、Get-Process 与 Get-Wifi；只读查询经由本地桥接。'),
    'wn8709_shop': ('amazcn.com', 'amazcn.com 商店'),
    'wn8709_shop_d': ('A simulated shopping site with products, a cart and local orders - no real payments.', '模拟购物网站，含商品、购物车与本地订单 —— 不产生真实支付。'),
    'wn8709_docs': ('Document support', '文档支持'),
    'wn8709_docs_d': ('Preview .ppt/.pptx/.doc/.docx text, parse .csv and display .svg through the local bridge with path restrictions.', '通过带路径限制的本地桥接预览 .ppt/.pptx/.doc/.docx 文本、解析 .csv 并显示 .svg。'),
    'wn8709_api': ('Debugging API', '调试 API'),
    'wn8709_api_d': ('Keeps all 113 existing parameters and adds 8 new 8709 commands for capture, AI, PowerShell, shop and documents.', '保留全部 113 个原参数，新增 8 条 8709 命令用于截屏、AI、PowerShell、商店与文档。'),
    'welcome_body_8709': ('Setup is complete. Windows Simulator Tester 26330.8709 adds screenshots, AI vision, PowerShell, the amazcn.com store and document previews.', '安装已完成。Windows Simulator Tester 26330.8709 加入截屏、AI 视觉、PowerShell、amazcn.com 商店与文档预览。'),
    'c4_g_super8709': ('8709 capture, AI, PowerShell, shop and document commands', '8709 截屏、AI、PowerShell、商店与文档命令'),

    'app_capture8709': ('Screenshot Studio', '截屏工作室'),
    'app_aivision8709': ('AI Vision', 'AI 视觉'),
    'app_powershell8709': ('PowerShell', 'PowerShell'),
    'app_amazcn8709': ('amazcn.com', 'amazcn.com'),
    'app_files8709': ('Document Viewer', '文档查看器'),
    'app_superhub8709': ('8709 Hub', '8709 中心'),

    'v8709_capture_d': ('Press Ctrl+PrtSc anywhere in the simulator.', '在模拟器中任意位置按 Ctrl+PrtSc。'),
    'v8709_capture_hotkey': ('Hotkey', '快捷键'),
    'v8709_take_shot': ('Take screenshot', '立即截屏'),
    'v8709_capture_history': ('History', '历史记录'),
    'v8709_capture_note': ('Real screen capture runs on the local bridge only.', '真实截屏仅通过本地桥接执行。'),
    'v8709_capture_done': ('Screenshot saved.', '截图已保存。'),
    'v8709_capture_fail': ('Capture unavailable.', '截屏不可用。'),
    'v8709_no_shots': ('No screenshots yet.', '暂无截图。'),
    'v8709_captures': ('Screenshots', '截图数量'),

    'v8709_ai_d': ('Read images locally or with your own API key.', '本地识别图片，或使用你自己的 API Key。'),
    'v8709_api_settings': ('API settings', 'API 设置'),
    'v8709_save': ('Save', '保存'),
    'v8709_clear': ('Clear key', '清除密钥'),
    'v8709_saved': ('Saved.', '已保存。'),
    'v8709_key_none': ('not set', '未设置'),
    'v8709_key_note': ('Active key: {k}', '当前密钥：{k}'),
    'v8709_image_read': ('Read an image', '识别图片'),
    'v8709_prompt': ('Question', '问题'),
    'v8709_prompt_ph': ('What is in this image?', '这张图片里有什么？'),
    'v8709_image_file': ('Image file', '图片文件'),
    'v8709_analyze': ('Analyze', '分析'),
    'v8709_answer_ph': ('Answer will appear here.', '答案将显示在这里。'),
    'v8709_ai_fail': ('API call failed; using local description.', 'API 调用失败；改用本地描述。'),
    'v8709_ai_local': ('Local mode: image loaded ({n}). Add an API key for vision answers.', '本地模式：已加载图片（{n}）。填入 API Key 可获得视觉答案。'),

    'v8709_ps_d': ('A safe command workspace with local bridge queries.', '带本地桥接查询的安全命令工作区。'),
    'v8709_ps_terminal': ('Terminal', '终端'),
    'v8709_ps_empty': ('Type help to see commands.', '输入 help 查看命令。'),
    'v8709_run': ('Run', '运行'),
    'v8709_ps_note': ('Only fixed, read-only commands are forwarded to the bridge.', '仅将固定的只读命令转发给桥接。'),
    'v8709_ps_bridge': ('Querying local bridge for {c}...', '正在通过本地桥接查询 {c}...'),
    'v8709_ps_unknown': ("Command '{c}' is not available in the simulator.", '模拟器不支持命令「{c}」。'),

    'v8709_shop_d': ('A simulated shopping site - no real purchases.', '模拟购物网站 —— 不产生真实购买。'),
    'v8709_cart': ('Cart', '购物车'),
    'v8709_products': ('Products', '商品'),
    'v8709_add': ('Add', '加入'),
    'v8709_checkout': ('Checkout', '结算'),
    'v8709_checkout_btn': ('Place order', '下单'),
    'v8709_clear_cart': ('Clear cart', '清空购物车'),
    'v8709_orders': ('Orders placed', '已下订单'),
    'v8709_empty_cart': ('Cart is empty.', '购物车为空。'),
    'v8709_order_done': ('Order {id} placed.', '订单 {id} 已提交。'),

    'v8709_docs_d': ('PPT, DOC, CSV and SVG previews through the local bridge.', '通过本地桥接预览 PPT、DOC、CSV 与 SVG。'),
    'v8709_doc_ppt_d': ('Legacy PowerPoint presentation', '旧版 PowerPoint 演示文稿'),
    'v8709_doc_pptx_d': ('PowerPoint presentation', 'PowerPoint 演示文稿'),
    'v8709_doc_doc_d': ('Legacy Word document', '旧版 Word 文档'),
    'v8709_doc_docx_d': ('Word document', 'Word 文档'),
    'v8709_doc_csv_d': ('Comma-separated values', '逗号分隔值表格'),
    'v8709_doc_svg_d': ('Scalable vector graphic', '可缩放矢量图形'),
    'v8709_supported': ('Supported formats', '支持的格式'),
    'v8709_open_file': ('Open a file', '打开文件'),
    'v8709_file_path': ('File path', '文件路径'),
    'v8709_open': ('Open', '打开'),
    'v8709_docs_ph': ('Preview will appear here.', '预览将显示在这里。'),
    'v8709_recent_docs': ('Recently opened', '最近打开'),
    'v8709_docs_none': ('No files opened yet.', '尚未打开文件。'),
    'v8709_unsupported': ('Unsupported file type.', '不支持的文件类型。'),
    'v8709_doc_fail': ('Preview failed: {e}', '预览失败：{e}'),

    'v8709_hub_d': ('Everything added in this build.', '本版本新增的全部内容。'),
    'v8709_audit': ('Live audit', '实时审计'),
    'v8709_flags_on': ('Flags on', '已开启标识'),
    'v8709_export': ('Export audit', '导出审计'),
    'v8709_export_done': ('Audit exported to the debug log.', '审计已导出到调试日志。'),
}

EN = {k: v[0] for k, v in PAIRS.items()}
ZH = {k: v[1] for k, v in PAIRS.items()}
KEY_LIST = sorted(EN.keys())

KEYS = {}
for code in ('zh-CN', 'zh-TW', 'zh-HK', 'en-US', 'en-GB', 'de-DE', 'es-ES', 'fr-FR', 'ja-JP', 'ko-KR', 'pt-BR'):
    KEYS[code] = dict(ZH) if code in ('zh-CN', 'zh-TW', 'zh-HK') else dict(EN)

assert set(EN.keys()) == set(ZH.keys()), 'EN/ZH mismatch'
assert all(set(v.keys()) == set(KEY_LIST) for v in KEYS.values()), '8709 locale key sets differ'
assert len(KEY_LIST) == 85, 'unexpected 8709 key count: %d' % len(KEY_LIST)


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
