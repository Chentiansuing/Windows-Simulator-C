# -*- coding: utf-8 -*-
"""把 23.0 集成到 outputs/web（在 22.0 产物之上追加，不重建历史版本）。

运行：python work/apply_v23.py
可重复运行：已应用的步骤会跳过。
"""
import io, json, os, pathlib, runpy, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "outputs" / "web"
WORK = ROOT / "work"
VER = "23.0.0"

# ---------- 1. 语言包 ----------
runpy.run_path(str(WORK / "add_v23_locales.py"), run_name="__main__")

# ---------- 2. 样式表 ----------
shutil.copyfile(WORK / "parts" / "16_v23.css", WEB / "styles" / "v23.css")

# ---------- 3. index.html ----------
idx_path = WEB / "index.html"
html = idx_path.read_text(encoding="utf-8")
v22_marker = '<!-- ===== v22.0：22.0 新功能 ===== -->'
v23_marker = '<!-- ===== v23.0：23.0 新功能 ===== -->'
misplaced = v23_marker in html and html.find(v23_marker) < html.find(v22_marker)
if 'styles/v23.css' not in html or misplaced:
    if 'styles/v23.css' not in html:
        html = html.replace("?v=22.0.0", "?v=" + VER)
        html = html.replace(
            '<link rel="stylesheet" href="styles/v22.css?v=' + VER + '">\n',
            '<link rel="stylesheet" href="styles/v22.css?v=' + VER + '">\n'
            '<link rel="stylesheet" href="styles/v23.css?v=' + VER + '">\n', 1)
        html = html.replace('<span class="welcome__ver">v22.0</span>', '<span class="welcome__ver">v23.0</span>', 1)
        html = html.replace(
            '<span class="ver-tag" id="wnVerTag" data-i18n="version_v22">22.0</span>',
            '<span class="ver-tag" id="wnVerTag" data-i18n="version_v23">23.0</span>', 1)
    whatsnew = """<!-- ===== v23.0：23.0 新功能 ===== -->
      <h1 class="dlg-h" data-i18n="wn23_title">23.0 有什么新功能</h1>
      <p class="dlg-sub" data-i18n="wn_desc23">23.0 补齐高级系统工具：设备管理器、磁盘管理、注册表编辑器、Windows 终端与服务，系统维护更深入。</p>
      <div class="wn-group" data-i18n="wn_v23">23.0 新增</div>
      <div class="wn-item"><b data-i18n="wn_devmgr">设备管理器</b><span data-i18n="wn_devmgr_d">按类别浏览硬件设备，查看驱动状态，支持禁用、启用、卸载与扫描硬件改动。</span></div>
      <div class="wn-item"><b data-i18n="wn_diskmgmt">磁盘管理</b><span data-i18n="wn_diskmgmt_d">用直观的分区图查看磁盘容量，可新建简单卷、格式化、压缩卷与更改驱动器号。</span></div>
      <div class="wn-item"><b data-i18n="wn_regedit">注册表编辑器</b><span data-i18n="wn_regedit_d">浏览注册表树与键值，新增字符串或 DWORD 值，编辑、删除并即时刷新结果。</span></div>
      <div class="wn-item"><b data-i18n="wn_wt">Windows 终端</b><span data-i18n="wn_wt_d">多标签命令行窗口，内置常用命令与历史记录，支持 PowerShell 与命令提示符标签。</span></div>
      <div class="wn-item"><b data-i18n="wn_services">服务</b><span data-i18n="wn_services_d">查看系统服务状态与启动类型，一键启动、停止或重启，并浏览服务属性。</span></div>
      
"""
    # 新功能内容必须放进 #s-whatsnew 的 dialog__body（v22 块之前），
    # 不能放到页面顶部第一个 dialog__body（那是语言选择页）。
    assert v22_marker in html, "找不到 v22 新功能块"
    if v23_marker not in html:
        html = html.replace(v22_marker, whatsnew + v22_marker, 1)
    elif html.find(v23_marker) < html.find(v22_marker):
        # 兼容早期误插到语言选择页的产物：把块搬到正确位置
        i = html.find(v23_marker)
        end = html.find('\n      <h1 class="dlg-h" data-i18n="setup_title">', i)
        assert end > i, "误插的 23.0 块边界异常"
        html = html[:i] + html[end + 1:]
        html = html.replace(v22_marker, whatsnew + v22_marker, 1)

    tiles = """      <div class="sm-app" data-open="devmgr"><span class="i14 t-blue"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5" fill="none" stroke="#0067c0" stroke-width="1.5"/><rect x="9" y="9" width="6" height="6" fill="#0067c0"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" stroke="#0067c0" stroke-width="1.4"/></svg></span><span data-i18n="app_devmgr">设备管理器</span></div>
      <div class="sm-app" data-open="diskmgmt"><span class="i14 t-teal"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="#0f7b6c" stroke-width="1.5"/><path d="M9 6v12M15 6v12" stroke="#0f7b6c" stroke-width="1.3"/><circle cx="6" cy="12" r="1.2" fill="#0f7b6c"/></svg></span><span data-i18n="app_diskmgmt">磁盘管理</span></div>
      <div class="sm-app" data-open="regedit"><span class="i14 t-violet"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="4" rx=".8" fill="#5c2d91"/><rect x="14" y="4" width="7" height="4" rx=".8" fill="#5c2d91"/><rect x="8.5" y="16" width="7" height="4" rx=".8" fill="#5c2d91"/><path d="M6.5 8v4h11V8M12 12v4" fill="none" stroke="#5c2d91" stroke-width="1.3"/></svg></span><span data-i18n="app_regedit">注册表编辑器</span></div>
      <div class="sm-app" data-open="wt"><span class="i14 t-slate"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="2.5" fill="#0c0c0c"/><path d="M6 9l3 3-3 3M11 16h6" fill="none" stroke="#4ec9b0" stroke-width="1.7" stroke-linecap="round"/></svg></span><span data-i18n="app_wt">Windows 终端</span></div>
      <div class="sm-app" data-open="services"><span class="i14 t-blue"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="#2b88d8" stroke-width="1.5"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#2b88d8" stroke-width="1.3" stroke-linecap="round"/></svg></span><span data-i18n="app_services">服务</span></div>
"""
    tile_marker = '      <div class="sm-app" data-open="taskmgr">'
    assert tile_marker in html, "找不到开始菜单磁贴位置"
    html = html.replace(tile_marker, tiles + tile_marker, 1)

    html = html.replace(
        '<div class="d" data-i18n="welcome_body_v22">安装已完成。22.0 带来打印机和扫描仪、蓝牙设备、任务计划程序、事件查看器与 Windows 沙盒。</div>',
        '<div class="d" data-i18n="welcome_body_v23">安装已完成。23.0 带来设备管理器、磁盘管理、注册表编辑器、Windows 终端与服务。</div>', 1)
    html = html.replace('<div class="version-badge" id="versionBadge" title="快捷键">v22.0</div>',
                        '<div class="version-badge" id="versionBadge" title="快捷键">v23.0</div>', 1)
    idx_path.write_text(html, encoding="utf-8", newline="\n")

# ---------- 4. app.js ----------
app_path = WEB / "scripts" / "app.js"
js = app_path.read_text(encoding="utf-8")
if "v23.0 引擎" not in js:
    js = js.replace("badge.textContent = 'v22.0';", "badge.textContent = 'v23.0';", 1)
    js = js.replace("_t('about_version') + ' 22.0.0 · '", "_t('about_version') + ' 23.0.0 · '", 1)
    js = js.replace("if (tag) tag.textContent = 'v' + (_t('version_v22') || '22.0');",
                    "if (tag) tag.textContent = 'v' + (_t('version_v23') || '23.0');", 1)
    engine = (WORK / "extra_v23_web.js").read_text(encoding="utf-8").rstrip()
    assert js.rstrip().endswith("})();"), "app.js 结尾结构异常"
    js = js.rstrip()[:-len("})();")].rstrip() + "\n\n" + engine + "\n\n})();\n"
    app_path.write_text(js, encoding="utf-8", newline="\n")

# ---------- 5. 服务端 / 包版本 ----------
serve = WEB / "serve.py"
s = serve.read_text(encoding="utf-8")
if "21.0.0" in s or "22.0.0" in s:
    s = s.replace("21.0.0", VER).replace("22.0.0", VER)
    serve.write_text(s, encoding="utf-8", newline="\n")
pkg_path = WEB / "package.json"
pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
if pkg.get("version") != VER:
    pkg["version"] = VER
    pkg_path.write_text(json.dumps(pkg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# ---------- 6. README ----------
readme = ROOT / "README.md"
rd = readme.read_text(encoding="utf-8")
if "### 23.0" not in rd:
    section = """### 23.0 — Advanced System Tools
**Added**
- **Device Manager**: browse hardware by category, check driver health, disable/enable, uninstall devices and rescan hardware.
- **Disk Management**: visual disk and partition map with new simple volume, format, shrink volume and change drive letter actions.
- **Registry Editor**: browse the registry tree, add string or DWORD values, edit/delete values and search keys. Simulation only.
- **Windows Terminal**: tabbed PowerShell / Command Prompt shells with built-in commands, command history and copyable output.
- **Services**: inspect service status, startup type, path and dependencies; start, stop or restart services.
- Full localization for all five new apps in zh-CN, zh-TW, en-US, ja-JP and ko-KR.

"""
    marker = "## What's New\n\n"
    assert marker in rd, "README 找不到 What's New"
    rd = rd.replace(marker, marker + section, 1)
    readme.write_text(rd, encoding="utf-8", newline="\n")

print("23.0 integrated:", WEB)
