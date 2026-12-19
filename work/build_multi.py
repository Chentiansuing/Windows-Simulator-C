"""把工程拆成"带外部依赖"的多文件 Web 工程（v9.0，单文件版已放弃）。

产出 outputs/web/：
  index.html                 仅结构 + <link>/<script src> 引用
  styles/app.css             基础样式
  styles/windows.css         窗口管理 + 语言切换样式
  locales/index.json         语言清单（驱动顶部语言按钮）
  locales/zh-CN.json         语言包（fetch 加载，5 种语言）
  locales/zh-TW.json
  locales/en-US.json
  locales/ja-JP.json
  locales/ko-KR.json
  scripts/i18n.js            清单 + 语言包加载器（内嵌字典优先，fetch 热更新，file:// 可用）
  scripts/app.js             主逻辑（依赖 i18n.ready）
  serve.py                   本地服务器 + /api/save /api/list /api/load（写入系统 Temp）
  package.json               显式声明 serve 依赖
  启动（需本地服务器）.bat
"""
import json, os, pathlib, re, runpy, shutil, sys

import all as _ALL_PY

_ALL_JS_TEXT = ""

def _all_js_module(name):
    """Slice one module out of all.js by its delimiter markers."""
    global _ALL_JS_TEXT
    if not _ALL_JS_TEXT:
        _ALL_JS_TEXT = (ROOT / "work" / "all.js").read_text(encoding="utf-8")
    start = "/* <<<MODULE:" + name + ">>> */"
    end = "/* <<<END:" + name + ">>> */"
    i = _ALL_JS_TEXT.index(start) + len(start)
    j = _ALL_JS_TEXT.index(end, i)
    return _ALL_JS_TEXT[i:j].strip()


ROOT = pathlib.Path(__file__).resolve().parent.parent
PARTS = ROOT / "work" / "parts"
OUT = ROOT / "outputs" / "web"
VERSION = "36.0.26350.2013"
# Four releases requested in one pass: 8130 (games/devices/network), 8709
# (capture/AI/PowerShell/shop/docs), 9876 Final (phone link / charging), then
# 26340.0564 (smart pen / TLS+HTTP200 / compact start / hidden --dark).
# STAGE='0123' is the 26350 series opener (Alpha Labs Edition, Alpha/Unstable)
# and carries every earlier release forward, including 9263, 8832 and 0283.
STAGE = os.environ.get("W11SIM_STAGE", "0123").strip()
assert STAGE in ("8130", "8709", "9876", "0564", "2901", "5013", "9513", "0283", "8832", "9263", "0123"), "unknown W11SIM_STAGE: " + STAGE
# 7130: derive the short build identity once; no hand-edited version strings.
BUILD_SHORT = VERSION.split(".")[-1]
BUILD_ID = ".".join(VERSION.split(".")[-2:])
# 26330.6012 与历史 26310.6012 同号：欢迎页使用独立键，避免覆盖旧语言条目。
WELCOME_KEY = "welcome_body_6012n" if BUILD_SHORT == "6012" else ("welcome_body_26350" if BUILD_ID.startswith("26350.") else "welcome_body_" + BUILD_SHORT)

sys.path.insert(0, str(ROOT / "work"))
from locales_data import LANG_JSON, LANG_CSS, LANG_LABELS, LANG_ORDER  # noqa: E402
from all import EXTRA_V3  # noqa: E402
from all import EXTRA_V4  # noqa: E402
from all import EXTRA_V5  # noqa: E402
from all import EXTRA_V6  # noqa: E402
from all import EXTRA_V7  # noqa: E402
from all import EXTRA_V8  # noqa: E402
from all import EXTRA_V81  # noqa: E402
from all import EXTRA_V9  # noqa: E402
from all import EXTRA_V10  # noqa: E402
from all import EXTRA_V11  # noqa: E402
from all import EXTRA_V12  # noqa: E402
from all import EXTRA_V13  # noqa: E402
from all import EXTRA_V14  # noqa: E402
from all import EXTRA_V15  # noqa: E402
from all import EXTRA_V151  # noqa: E402
from all import EXTRA_V16  # noqa: E402
from all import EXTRA_V17  # noqa: E402
from all import EXTRA_V18  # noqa: E402
from all import EXTRA_V19  # noqa: E402
from all import EXTRA_V20  # noqa: E402
from all import EXTRA_V201  # noqa: E402
from all import EXTRA_V21  # noqa: E402
from extra_cam import EXTRA_CAM  # noqa: E402

for _code in LANG_ORDER:
    # v28.1：新增语言只存在于部分旧补丁中，缺失时安全跳过；最终由 add_locales_extended.py 完整补齐。
    LANG_JSON[_code].update(EXTRA_V3.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V4.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V5.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V6.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V7.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V8.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V81.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V9.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V10.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V11.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V12.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V13.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V14.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V15.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V151.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V16.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V17.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V18.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V19.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V20.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V201.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_V21.get(_code, {}))
    LANG_JSON[_code].update(EXTRA_CAM.get(_code, {}))

# 新增语言在旧补丁中没有条目，更新完基线后重新复制，保持键数完全一致。
for _ext, _base in [('en-GB', 'en-US'), ('fr-FR', 'en-US'), ('de-DE', 'en-US'),
                    ('es-ES', 'en-US'), ('pt-BR', 'en-US'), ('zh-HK', 'zh-TW')]:
    LANG_JSON[_ext] = dict(LANG_JSON[_base])

assert all(len(v) == len(LANG_JSON[LANG_ORDER[0]]) for v in LANG_JSON.values()), "语言包键数不一致"

# ---------- 1. 切 CSS ----------
head = (PARTS / "01_head.html").read_text(encoding="utf-8")
css2 = (PARTS / "02_css2.html").read_text(encoding="utf-8")

base_css = head.split("<style>", 1)[1]
assert "</style>" not in base_css, "01_head.html 有多余的 </style>"
marker = "/* ============ 窗口管理 ============ */"
assert marker in css2, "找不到窗口管理 CSS 分界标记"
pre, win_css = css2.split(marker, 1)
win_css = marker + win_css
win_css = win_css.rsplit("</style>", 1)[0]
base_css += "\n" + pre

# ---------- 1.1 读取 v14 重写层（独立样式表 + 图标精灵 + 引擎脚本） ----------
v14_css = (PARTS / "07_v14.css").read_text(encoding="utf-8")
v14_body = (PARTS / "07_v14_body.html").read_text(encoding="utf-8")
v14_js = (PARTS / "07_v14.js").read_text(encoding="utf-8").strip()

v15_css = (PARTS / "08_v15.css").read_text(encoding="utf-8")
v15_body = (PARTS / "08_v15_body.html").read_text(encoding="utf-8")
v15_js = (PARTS / "08_v15.js").read_text(encoding="utf-8").strip()

v16_css = (PARTS / "09_v16.css").read_text(encoding="utf-8")
v16_body = (PARTS / "09_v16_body.html").read_text(encoding="utf-8")
v16_js = (PARTS / "09_v16.js").read_text(encoding="utf-8").strip()

v17_css = (PARTS / "10_v17.css").read_text(encoding="utf-8")
v17_body = (PARTS / "10_v17_body.html").read_text(encoding="utf-8")
v17_js = (PARTS / "10_v17.js").read_text(encoding="utf-8").strip()

v18_css = (PARTS / "11_v18.css").read_text(encoding="utf-8")
v18_body = (PARTS / "11_v18_body.html").read_text(encoding="utf-8")
v18_js = (PARTS / "11_v18.js").read_text(encoding="utf-8").strip()

v19_css = (PARTS / "12_v19.css").read_text(encoding="utf-8")
v19_body = (PARTS / "12_v19_body.html").read_text(encoding="utf-8")
v19_js = (PARTS / "12_v19.js").read_text(encoding="utf-8").strip()

v20_css = (PARTS / "13_v20.css").read_text(encoding="utf-8")
v20_body = (PARTS / "13_v20_body.html").read_text(encoding="utf-8")
v20_js = (PARTS / "13_v20.js").read_text(encoding="utf-8").strip()

v201_css = (PARTS / "14_v201.css").read_text(encoding="utf-8")
v201_js = (PARTS / "14_v201.js").read_text(encoding="utf-8").strip()

v21_css = (PARTS / "15_v21.css").read_text(encoding="utf-8")
v21_js = (PARTS / "15_v21.js").read_text(encoding="utf-8").strip()

v22_css = (PARTS / "15_v22.css").read_text(encoding="utf-8")
v22_js = _all_js_module('extra_v22_web.js')
v22_wn = (PARTS / "15_v22_whatsnew.html").read_text(encoding="utf-8")
v22_tiles = (PARTS / "15_v22_tiles.html").read_text(encoding="utf-8")

v23_css = (PARTS / "16_v23.css").read_text(encoding="utf-8")
v23_js = _all_js_module('extra_v23_web.js')
v23_wn = (PARTS / "16_v23_whatsnew.html").read_text(encoding="utf-8")
v23_tiles = (PARTS / "16_v23_tiles.html").read_text(encoding="utf-8")

v231_css = (PARTS / "17_v231.css").read_text(encoding="utf-8")
v231_js = _all_js_module('extra_v231_web.js')
v231_wn = (PARTS / "17_v231_whatsnew.html").read_text(encoding="utf-8")

v24_wn = (PARTS / "18_v24_whatsnew.html").read_text(encoding="utf-8")

v25_css = (PARTS / "19_v25.css").read_text(encoding="utf-8")
v25_js = _all_js_module('extra_v25_web.js')
v25_wn = (PARTS / "19_v25_whatsnew.html").read_text(encoding="utf-8")

v26_css = (PARTS / "20_v26.css").read_text(encoding="utf-8")
v26_wn = (PARTS / "20_v26_whatsnew.html").read_text(encoding="utf-8")

v261_css = (PARTS / "21_v261.css").read_text(encoding="utf-8")
v261_wn = (PARTS / "21_v261_whatsnew.html").read_text(encoding="utf-8")

v27_css = (PARTS / "22_v27.css").read_text(encoding="utf-8")
v27_js = _all_js_module('extra_v27_web.js')
v27_wn = (PARTS / "22_v27_whatsnew.html").read_text(encoding="utf-8")
v27_tiles = (PARTS / "22_v27_tiles.html").read_text(encoding="utf-8")

v28_css = (PARTS / "23_v28.css").read_text(encoding="utf-8")
v28_js = _all_js_module('extra_v28_web.js')
v28_wn = (PARTS / "23_v28_whatsnew.html").read_text(encoding="utf-8")
v28_tiles = (PARTS / "23_v28_tiles.html").read_text(encoding="utf-8")

v281_wn = (PARTS / "24_v281_whatsnew.html").read_text(encoding="utf-8")

v29_css = (PARTS / "25_v29.css").read_text(encoding="utf-8")
v29_js = _all_js_module('extra_v29_web.js')
v29_wn = (PARTS / "25_v29_whatsnew.html").read_text(encoding="utf-8")
v29_tiles = (PARTS / "25_v29_tiles.html").read_text(encoding="utf-8")

v30_css = (PARTS / "26_v30.css").read_text(encoding="utf-8")
v30_js = _all_js_module('extra_v30_web.js')
v30_wn = (PARTS / "26_v30_whatsnew.html").read_text(encoding="utf-8")
v30_tiles = (PARTS / "26_v30_tiles.html").read_text(encoding="utf-8")

v31_css = (PARTS / "27_v31.css").read_text(encoding="utf-8")
v31_js = _all_js_module('extra_v31_web.js')
v31_wn = (PARTS / "27_v31_whatsnew.html").read_text(encoding="utf-8")
v31_tiles = (PARTS / "27_v31_tiles.html").read_text(encoding="utf-8")

v311_wn = (PARTS / "28_v311_whatsnew.html").read_text(encoding="utf-8")

v312_css = (PARTS / "28_v312.css").read_text(encoding="utf-8")
v312_wn = (PARTS / "29_v312_whatsnew.html").read_text(encoding="utf-8")

v32_css = (PARTS / "29_v32.css").read_text(encoding="utf-8")
v32_js = _all_js_module('extra_v32_web.js')
v32_wn = (PARTS / "29_v32_whatsnew.html").read_text(encoding="utf-8")
v32_tiles = (PARTS / "29_v32_tiles.html").read_text(encoding="utf-8")

v33_css = (PARTS / "30_v33.css").read_text(encoding="utf-8")
v33_js = _all_js_module('extra_v33_web.js')
v33_wn = (PARTS / "30_v33_whatsnew.html").read_text(encoding="utf-8")

v34b1_css = (PARTS / "34_v34b1.css").read_text(encoding="utf-8")
v34b1_js = _all_js_module('extra_v34b1_web.js')
v34b1_wn = (PARTS / "34_v34b1_whatsnew.html").read_text(encoding="utf-8")
v34b1_tiles = (PARTS / "34_v34b1_tiles.html").read_text(encoding="utf-8")

v34b2_css = (PARTS / "35_v34b2.css").read_text(encoding="utf-8")
v34b2_js = _all_js_module('extra_v34b2_web.js')
v34b2_wn = (PARTS / "35_v34b2_whatsnew.html").read_text(encoding="utf-8")

v34b3_css = (PARTS / "36_v34b3.css").read_text(encoding="utf-8")
v34b3_js = _all_js_module('extra_v34b3_web.js')
v34b3_wn = (PARTS / "36_v34b3_whatsnew.html").read_text(encoding="utf-8")

v34r_css = (PARTS / "37_v34r.css").read_text(encoding="utf-8")
v34r_js = _all_js_module('extra_v34r_web.js')
v34r_wn = (PARTS / "37_v34r_whatsnew.html").read_text(encoding="utf-8")
v34r_tiles = (PARTS / "37_v34r_tiles.html").read_text(encoding="utf-8")

v35_css = (PARTS / "38_v35.css").read_text(encoding="utf-8")
v35_js = _all_js_module('extra_v35_web.js')
v35_wn = (PARTS / "38_v35_whatsnew.html").read_text(encoding="utf-8")
v35_tiles = (PARTS / "38_v35_tiles.html").read_text(encoding="utf-8")

v36_css = (PARTS / "39_v36.css").read_text(encoding="utf-8")
v36_js = _all_js_module('extra_v36_web.js')
v36_wn = (PARTS / "39_v36_whatsnew.html").read_text(encoding="utf-8")
v36_tiles = (PARTS / "39_v36_tiles.html").read_text(encoding="utf-8")

v36a3_css = (PARTS / "40_v36a3.css").read_text(encoding="utf-8")
v36a3_js = _all_js_module('extra_v36a3_web.js')
v36a3_wn = (PARTS / "40_v36a3_whatsnew.html").read_text(encoding="utf-8")
v36a3_tiles = (PARTS / "40_v36a3_tiles.html").read_text(encoding="utf-8")

v36a4_css = (PARTS / "41_v36a4.css").read_text(encoding="utf-8")
v36a4_js = _all_js_module('extra_v36a4_web.js')
v36a4_wn = (PARTS / "41_v36a4_whatsnew.html").read_text(encoding="utf-8")
v36a4_tiles = (PARTS / "41_v36a4_tiles.html").read_text(encoding="utf-8")

v36a5_css = (PARTS / "42_v36a5.css").read_text(encoding="utf-8")
v36a5_js = _all_js_module('extra_v36a5_web.js')
v36a5_wn = (PARTS / "42_v36a5_whatsnew.html").read_text(encoding="utf-8")
v36a5_tiles = (PARTS / "42_v36a5_tiles.html").read_text(encoding="utf-8")

v36pb_css = (PARTS / "43_v36pb.css").read_text(encoding="utf-8")
v36pb_js = _all_js_module('extra_v36pb_web.js')
v36pb_wn = (PARTS / "43_v36pb_whatsnew.html").read_text(encoding="utf-8")
v36pb_tiles = (PARTS / "43_v36pb_tiles.html").read_text(encoding="utf-8")

v36m1a_css = (PARTS / "44_v36m1a.css").read_text(encoding="utf-8")
v36m1a_js = _all_js_module('extra_v36m1a_web.js')
v36m1a_wn = (PARTS / "44_v36m1a_whatsnew.html").read_text(encoding="utf-8")
v36m1a_tiles = (PARTS / "44_v36m1a_tiles.html").read_text(encoding="utf-8")

v36m11a_css = (PARTS / "45_v36m11a.css").read_text(encoding="utf-8")
v36m11a_js = _all_js_module('extra_v36m11a_web.js')
v36m11a_wn = (PARTS / "45_v36m11a_whatsnew.html").read_text(encoding="utf-8")
v36m11a_tiles = (PARTS / "45_v36m11a_tiles.html").read_text(encoding="utf-8")

v36m2_css = (PARTS / "46_v36m2.css").read_text(encoding="utf-8")
v36m2_js = _all_js_module('extra_v36m2_web.js')
v36m2_wn = (PARTS / "46_v36m2_whatsnew.html").read_text(encoding="utf-8")
v36m2_tiles = (PARTS / "46_v36m2_tiles.html").read_text(encoding="utf-8")

v36m70a_css = (PARTS / "47_v36m70a.css").read_text(encoding="utf-8")
v36m70a_js = _all_js_module('extra_v36m70a_web.js')
v36m70a_wn = (PARTS / "47_v36m70a_whatsnew.html").read_text(encoding="utf-8")
v36m70a_tiles = (PARTS / "47_v36m70a_tiles.html").read_text(encoding="utf-8")

v36b1_css = (PARTS / "48_v36b1.css").read_text(encoding="utf-8")
v36b1_js = _all_js_module('extra_v36b1_web.js')
v36b1_wn = (PARTS / "48_v36b1_whatsnew.html").read_text(encoding="utf-8")
v36b1_tiles = (PARTS / "48_v36b1_tiles.html").read_text(encoding="utf-8")

vsplit_css = (PARTS / "49_vsplit.css").read_text(encoding="utf-8")
vsplit_js = _all_js_module('extra_vsplit_web.js')
vsplit_wn = (PARTS / "49_vsplit_whatsnew.html").read_text(encoding="utf-8")
vsplit_tiles = (PARTS / "49_vsplit_tiles.html").read_text(encoding="utf-8")

dev2410_css = (PARTS / "50_dev2410.css").read_text(encoding="utf-8")
dev2410_js = _all_js_module('extra_dev2410_web.js')
dev2410_wn = (PARTS / "50_dev2410_whatsnew.html").read_text(encoding="utf-8")
dev2410_tiles = (PARTS / "50_dev2410_tiles.html").read_text(encoding="utf-8")

dev3104_css = (PARTS / "51_dev3104.css").read_text(encoding="utf-8")
dev3104_js = _all_js_module('extra_dev3104_web.js')
dev3104_wn = (PARTS / "51_dev3104_whatsnew.html").read_text(encoding="utf-8")
dev3104_tiles = (PARTS / "51_dev3104_tiles.html").read_text(encoding="utf-8")

merge_css = (PARTS / "52_merge.css").read_text(encoding="utf-8")
merge_js = _all_js_module('extra_merge_web.js')
merge_wn = (PARTS / "52_merge_whatsnew.html").read_text(encoding="utf-8")
merge_tiles = (PARTS / "52_merge_tiles.html").read_text(encoding="utf-8")

t2102_css = (PARTS / "53_tester2102.css").read_text(encoding="utf-8")
t2102_js = _all_js_module('extra_tester2102_web.js')
t2102_wn = (PARTS / "53_tester2102_whatsnew.html").read_text(encoding="utf-8")
t2102_tiles = (PARTS / "53_tester2102_tiles.html").read_text(encoding="utf-8")

t3105_css = (PARTS / "54_tester3105.css").read_text(encoding="utf-8")
t3105_js = _all_js_module('extra_tester3105_web.js')
t3105_wn = (PARTS / "54_tester3105_whatsnew.html").read_text(encoding="utf-8")
t3105_tiles = (PARTS / "54_tester3105_tiles.html").read_text(encoding="utf-8")

t4123_css = (PARTS / "55_tester4123.css").read_text(encoding="utf-8")
t4123_js = _all_js_module('extra_tester4123_web.js')
t4123_wn = (PARTS / "55_tester4123_whatsnew.html").read_text(encoding="utf-8")
t4123_tiles = (PARTS / "55_tester4123_tiles.html").read_text(encoding="utf-8")

t5647_css = (PARTS / "56_tester5647.css").read_text(encoding="utf-8")
t5647_js = _all_js_module('extra_tester5647_web.js')
t5647_wn = (PARTS / "56_tester5647_whatsnew.html").read_text(encoding="utf-8")
t5647_tiles = (PARTS / "56_tester5647_tiles.html").read_text(encoding="utf-8")

t6012_css = (PARTS / "57_tester6012.css").read_text(encoding="utf-8")
t6012_js = _all_js_module('extra_tester6012_web.js')
t6012_wn = (PARTS / "57_tester6012_whatsnew.html").read_text(encoding="utf-8")
t6012_tiles = (PARTS / "57_tester6012_tiles.html").read_text(encoding="utf-8")

t6051_css = (PARTS / "58_tester6051.css").read_text(encoding="utf-8")
t6051_js = _all_js_module('extra_tester6051_web.js')
t6051_wn = (PARTS / "58_tester6051_whatsnew.html").read_text(encoding="utf-8")
t6051_tiles = (PARTS / "58_tester6051_tiles.html").read_text(encoding="utf-8")

t6438_css = (PARTS / "59_tester6438.css").read_text(encoding="utf-8")
t6438_js = _all_js_module('extra_tester6438_web.js')
t6438_wn = (PARTS / "59_tester6438_whatsnew.html").read_text(encoding="utf-8")
t6438_tiles = (PARTS / "59_tester6438_tiles.html").read_text(encoding="utf-8")

t7130_css = (PARTS / "60_tester7130.css").read_text(encoding="utf-8")
t7130_js = _all_js_module('extra_tester7130_web.js')
t7130_wn = (PARTS / "60_tester7130_whatsnew.html").read_text(encoding="utf-8")
t7130_tiles = (PARTS / "60_tester7130_tiles.html").read_text(encoding="utf-8")

t9001_css = (PARTS / "61_tester9001.css").read_text(encoding="utf-8")
t9001_js = _all_js_module('extra_tester9001_web.js')
t9001_wn = (PARTS / "61_tester9001_whatsnew.html").read_text(encoding="utf-8")
t9001_tiles = (PARTS / "61_tester9001_tiles.html").read_text(encoding="utf-8")

t0123_css = (PARTS / "62_tester0123.css").read_text(encoding="utf-8")
t0123_js = _all_js_module('extra_tester0123_web.js')
t0123_wn = (PARTS / "62_tester0123_whatsnew.html").read_text(encoding="utf-8")
t0123_tiles = (PARTS / "62_tester0123_tiles.html").read_text(encoding="utf-8")

t26312_css = (PARTS / "63_tester26312.css").read_text(encoding="utf-8")
t26312_js = _all_js_module('extra_tester26312_web.js')
t26312_wn = (PARTS / "63_tester26312_whatsnew.html").read_text(encoding="utf-8")
t26312_tiles = (PARTS / "63_tester26312_tiles.html").read_text(encoding="utf-8")

t26330_css = (PARTS / "64_tester26330.css").read_text(encoding="utf-8")
t26330_js = _all_js_module('extra_tester26330_web.js')
t26330_wn = (PARTS / "64_tester26330_whatsnew.html").read_text(encoding="utf-8")
t26330_tiles = (PARTS / "64_tester26330_tiles.html").read_text(encoding="utf-8")

t2139a_css = (PARTS / "65_tester2139a.css").read_text(encoding="utf-8")
t2139a_js = _all_js_module('extra_tester2139a_web.js')
t2139a_wn = (PARTS / "65_tester2139a_whatsnew.html").read_text(encoding="utf-8")
t2139a_tiles = (PARTS / "65_tester2139a_tiles.html").read_text(encoding="utf-8")

t3265_css = (PARTS / "66_tester3265.css").read_text(encoding="utf-8")
t3265_js = _all_js_module('extra_tester3265_web.js')
t3265_wn = (PARTS / "66_tester3265_whatsnew.html").read_text(encoding="utf-8")
t3265_tiles = (PARTS / "66_tester3265_tiles.html").read_text(encoding="utf-8")

t5032_css = (PARTS / "67_tester5032.css").read_text(encoding="utf-8")
t5032_js = _all_js_module('extra_tester5032_web.js')
t5032_wn = (PARTS / "67_tester5032_whatsnew.html").read_text(encoding="utf-8")
t5032_tiles = (PARTS / "67_tester5032_tiles.html").read_text(encoding="utf-8")

t6012n_css = (PARTS / "68_tester6012n.css").read_text(encoding="utf-8")
t6012n_js = _all_js_module('extra_tester6012n_web.js')
t6012n_wn = (PARTS / "68_tester6012n_whatsnew.html").read_text(encoding="utf-8")
t6012n_tiles = (PARTS / "68_tester6012n_tiles.html").read_text(encoding="utf-8")

t7001_css = (PARTS / "69_tester7001.css").read_text(encoding="utf-8")
t7001_js = _all_js_module('extra_tester7001_web.js')
t7001_wn = (PARTS / "69_tester7001_whatsnew.html").read_text(encoding="utf-8")
t7001_tiles = (PARTS / "69_tester7001_tiles.html").read_text(encoding="utf-8")

t8001_css = (PARTS / "70_tester8001.css").read_text(encoding="utf-8")
t8001_js = _all_js_module('extra_tester8001_web.js')
t8001_wn = (PARTS / "70_tester8001_whatsnew.html").read_text(encoding="utf-8")
t8001_tiles = (PARTS / "70_tester8001_tiles.html").read_text(encoding="utf-8")

t8130_css = (PARTS / "71_tester8130.css").read_text(encoding="utf-8")
t8130_js = _all_js_module('extra_tester8130_web.js')
t8130_wn = (PARTS / "71_tester8130_whatsnew.html").read_text(encoding="utf-8")
t8130_tiles = (PARTS / "71_tester8130_tiles.html").read_text(encoding="utf-8")

t8709_css = (PARTS / "72_tester8709.css").read_text(encoding="utf-8")
t8709_js = _all_js_module('extra_tester8709_web.js')
t8709_wn = (PARTS / "72_tester8709_whatsnew.html").read_text(encoding="utf-8")
t8709_tiles = (PARTS / "72_tester8709_tiles.html").read_text(encoding="utf-8")

t9876_css = (PARTS / "73_tester9876.css").read_text(encoding="utf-8")
t9876_js = _all_js_module('extra_tester9876_web.js')
t9876_wn = (PARTS / "73_tester9876_whatsnew.html").read_text(encoding="utf-8")
t9876_tiles = (PARTS / "73_tester9876_tiles.html").read_text(encoding="utf-8")

t0564_css = (PARTS / "74_tester0564.css").read_text(encoding="utf-8")
t0564_js = _all_js_module('extra_tester0564_web.js')
t0564_wn = (PARTS / "74_tester0564_whatsnew.html").read_text(encoding="utf-8")
t0564_tiles = (PARTS / "74_tester0564_tiles.html").read_text(encoding="utf-8")
t2901_wn = (PARTS / "75_tester2901_whatsnew.html").read_text(encoding="utf-8")
t5013_wn = (PARTS / "76_tester5013_whatsnew.html").read_text(encoding="utf-8")
t9513_css = (PARTS / "77_tester9513.css").read_text(encoding="utf-8")
t9513_js = _all_js_module('extra_tester9513_web.js')
t9513_wn = (PARTS / "77_tester9513_whatsnew.html").read_text(encoding="utf-8")
t9513_tiles = (PARTS / "77_tester9513_tiles.html").read_text(encoding="utf-8")
t0283_css = (PARTS / "78_tester0283.css").read_text(encoding="utf-8")
t0283_wn = (PARTS / "78_tester0283_whatsnew.html").read_text(encoding="utf-8")
t0283_tiles = (PARTS / "78_tester0283_tiles.html").read_text(encoding="utf-8")
t8832_css = (PARTS / "79_tester8832.css").read_text(encoding="utf-8")
t8832_wn = (PARTS / "79_tester8832_whatsnew.html").read_text(encoding="utf-8")
t8832_tiles = (PARTS / "79_tester8832_tiles.html").read_text(encoding="utf-8")
t8832_js = _all_js_module('extra_tester8832_web.js')
t9263_css = (PARTS / "80_tester9263.css").read_text(encoding="utf-8")
t9263_wn = (PARTS / "80_tester9263_whatsnew.html").read_text(encoding="utf-8")
t9263_tiles = (PARTS / "80_tester9263_tiles.html").read_text(encoding="utf-8")
t9263_js = _all_js_module('extra_tester9263_web.js')
t26350_css = (PARTS / "81_tester26350.css").read_text(encoding="utf-8")
t26350_wn = (PARTS / "81_tester26350_whatsnew.html").read_text(encoding="utf-8")
t26350_tiles = (PARTS / "81_tester26350_tiles.html").read_text(encoding="utf-8")
syshub_js = _all_js_module("extra_syshub_web.js")
syshub_wn = (PARTS / "82_syshub_whatsnew.html").read_text(encoding="utf-8")
syshub_banner = (PARTS / "82_syshub_banner.html").read_text(encoding="utf-8")
syshub_tiles = (PARTS / "82_syshub_tiles.html").read_text(encoding="utf-8")
t26350_js = _all_js_module('extra_tester26350_web.js')
t2013_css = (PARTS / "83_tester2013.css").read_text(encoding="utf-8")
t2013_js = _all_js_module("extra_tester2013_web.js")
t2013_wn = (PARTS / "83_tester2013_whatsnew.html").read_text(encoding="utf-8")
t2013_tiles = (PARTS / "83_tester2013_tiles.html").read_text(encoding="utf-8")

# Only include the stage currently being released; later stages carry earlier ones forward.
if STAGE == "8130":
    new_css, new_js = t8130_css, t8130_js
    new_wn, new_tiles = t8130_wn, t8130_tiles
    new_css_file = "tester8130.css"
    new_locale_script = "add_tester8130_locales.py"
    new_welcome = "游戏、设备读取、真实 Wi-Fi 与可切换的联网方式更新。"
elif STAGE == "8709":
    new_css = t8130_css + "\n" + t8709_css
    new_js = t8130_js + "\n\n" + t8709_js
    new_wn, new_tiles = t8709_wn + t8130_wn, t8709_tiles + t8130_tiles
    new_css_file = "tester8709.css"
    new_locale_script = "add_tester8709_locales.py"
    new_welcome = "截屏、AI 视觉、PowerShell、amazcn.com 商店与文档预览更新。"
elif STAGE == "9876":
    new_css = t8130_css + "\n" + t8709_css + "\n" + t9876_css
    new_js = t8130_js + "\n\n" + t8709_js + "\n\n" + t9876_js
    new_wn = t9876_wn + t8709_wn + t8130_wn
    new_tiles = t9876_tiles + t8709_tiles + t8130_tiles
    new_css_file = "tester9876.css"
    new_locale_script = "add_tester9876_locales.py"
    new_welcome = "手机连接最终版：真实 USB/ADB 设备读取与明确标注为模拟的充电控制台。"
else:
    new_css = t8130_css + "\n" + t8709_css + "\n" + t9876_css + "\n" + t0564_css + "\n" + t9513_css + "\n" + t0283_css + "\n" + t8832_css + "\n" + t9263_css + (("\n" + t26350_css) if STAGE == "0123" else "") + (("\n" + t2013_css) if STAGE == "0123" else "")
    new_js = t8130_js + "\n\n" + t8709_js + "\n\n" + t9876_js + "\n\n" + t0564_js + "\n\n" + t9513_js + "\n\n" + t8832_js + "\n\n" + t9263_js + (("\n\n" + t26350_js + "\n\n" + syshub_js) if STAGE == "0123" else "") + (("\n\n" + t2013_js) if STAGE == "0123" else "")
    new_wn = ((t2013_wn + syshub_banner + syshub_wn + t26350_wn) if STAGE == "0123" else "") + (t9263_wn if STAGE in ("9263", "0123") else "") + (t8832_wn if STAGE in ("8832", "9263", "0123") else "") + (t0283_wn if STAGE in ("0283", "8832", "9263", "0123") else "") + (t9513_wn if STAGE in ("9513", "0283", "8832", "9263", "0123") else "") + (t5013_wn if STAGE in ("5013", "9513", "0283", "8832", "9263", "0123") else "") + t2901_wn + t0564_wn + t9876_wn + t8709_wn + t8130_wn
    new_tiles = ((t2013_tiles + syshub_tiles + t26350_tiles) if STAGE == "0123" else "") + (t9263_tiles if STAGE in ("9263", "0123") else "") + (t8832_tiles if STAGE in ("8832", "9263", "0123") else "") + (t0283_tiles if STAGE in ("0283", "8832", "9263", "0123") else "") + (t9513_tiles if STAGE in ("9513", "0283", "8832", "9263", "0123") else "") + t0564_tiles + t9876_tiles + t8709_tiles + t8130_tiles
    new_css_file = "tester26350.css" if STAGE == "0123" else "tester0564.css"
    new_locale_script = ("add_tester26350_locales.py" if STAGE == "0123" else ("add_tester9263_locales.py" if STAGE == "9263" else ("add_tester8832_locales.py" if STAGE == "8832" else ("add_tester0283_locales.py" if STAGE == "0283" else "add_tester0564_locales.py"))))
    new_welcome = ("26350.2013 Power Tools Edition 加入鼠标手势、全局搜索、真实图片画图、Ctrl+C/V/S/Z 快捷键、版本回退、简易编译器与语法纠错。" if STAGE == "0123" else "26341.9263 加入照片查看器、归档工具与磁盘清理三个实用小工具。")
new_css_link = '<link rel="stylesheet" href="styles/' + new_css_file + '?v={VERSION}">'

# ---------- 2. 拼 body ----------
body = ""
for name in ("03_setup.html", "04_flow.html", "05_oobe_desktop.html"):
    body += (PARTS / name).read_text(encoding="utf-8") + "\n"
body += v14_body + "\n"
body += v15_body + "\n"
body += v16_body + "\n"
body += v17_body + "\n"
body += v18_body + "\n"
body += v19_body + "\n"
body += v20_body + "\n"

# v22...v31：新功能页内容、开始菜单磁贴与版本标识
body = body.replace('<span class="welcome__ver">v12.0</span>', f'<span class="welcome__ver">36.0 {BUILD_ID}</span>', 1)
body = body.replace('<span class="ver-tag" id="wnVerTag">21.0</span>',
                    f'<span class="ver-tag" id="wnVerTag" data-i18n="version_vsplit">36.0 {BUILD_ID}</span>', 1)
_body_wn_marker = '      <h1 class="dlg-h" data-i18n="wn21_title">'
assert _body_wn_marker in body, "找不到 21.0 新功能页标题"
body = body.replace(_body_wn_marker, new_wn + t8001_wn + t7001_wn + t6012n_wn + t5032_wn + t3265_wn + t2139a_wn + t26330_wn + t26312_wn + t0123_wn + t9001_wn + t7130_wn + t6438_wn + t6051_wn + t6012_wn + t5647_wn + t4123_wn + t3105_wn + t2102_wn + merge_wn + dev3104_wn + dev2410_wn + vsplit_wn + v36b1_wn + v36m70a_wn + v36m2_wn + v36m11a_wn + v36m1a_wn + v36pb_wn + v36a5_wn + v36a4_wn + v36a3_wn + v36_wn + v35_wn + v34r_wn + v34b3_wn + v34b2_wn + v34b1_wn + v33_wn + v32_wn + v312_wn + v311_wn + v31_wn + v30_wn + v29_wn + v281_wn + v28_wn + v27_wn + v261_wn + v26_wn + v25_wn + v24_wn + v231_wn + v23_wn + v22_wn + _body_wn_marker, 1)
_body_tile_marker = '      <div class="sm-app" data-open="taskmgr">'
assert _body_tile_marker in body, "找不到开始菜单 taskmgr 磁贴"
body = body.replace(_body_tile_marker, new_tiles + t8001_tiles + t7001_tiles + t6012n_tiles + t5032_tiles + t3265_tiles + t2139a_tiles + t26330_tiles + t26312_tiles + t0123_tiles + t9001_tiles + t7130_tiles + t6438_tiles + t6051_tiles + t6012_tiles + t5647_tiles + t4123_tiles + t3105_tiles + t2102_tiles + merge_tiles + dev3104_tiles + dev2410_tiles + vsplit_tiles + v36b1_tiles + v36m70a_tiles + v36m2_tiles + v36m11a_tiles + v36m1a_tiles + v36pb_tiles + v36a5_tiles + v36a4_tiles + v36a3_tiles + v36_tiles + v35_tiles + v34r_tiles + v34b1_tiles + v32_tiles + v31_tiles + v30_tiles + v29_tiles + v28_tiles + v27_tiles + v22_tiles + v23_tiles + _body_tile_marker, 1)
body = body.replace(
    'data-i18n="welcome_body_v21">安装已完成。邮件应用现在支持真实 SMTP 发送与 IMAP 收件，配置账户即可使用。',
    f'data-i18n="{WELCOME_KEY}">安装已完成。Windows Simulator Tester {BUILD_ID} ' + new_welcome, 1)
body = body.replace('<div class="version-badge" id="versionBadge" title="快捷键">v21.0</div>',
                    f'<div class="version-badge" id="versionBadge" title="快捷键">36.0 {BUILD_ID}</div>', 1)

# ---------- 2.1 给静态文案补 data-i18n ----------
TAG_RE = re.compile(r'<(/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"\']|"[^"]*"|\'[^\']*\')*)>')
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input",
             "link", "meta", "param", "source", "track", "wbr", "path", "circle",
             "rect", "line", "polyline", "polygon", "stop", "use"}
SAFE_TAGS = {"h1", "h2", "h3", "h4", "p", "span", "div", "label", "button",
             "b", "strong", "td", "th", "li", "a", "small", "em", "option"}


def _norm(s):
    """忽略中英文引号差异后再比对（中文文案里『』与“”混用）。"""
    for ch in "『』“”\"'「」":
        s = s.replace(ch, "")
    return s.strip()


def patch_i18n(html, zh):
    """把纯文本元素按简体中文原文补上 data-i18n，使静态界面也能切语言。"""
    text2key = {}
    for k, v in zh.items():
        if not v or len(v.strip()) < 2 or '{' in v or '<' in v or '&' in v:
            continue
        text2key.setdefault(_norm(v), k)

    inserts = []
    stack = []
    for m in TAG_RE.finditer(html):
        closing, tag, attrs = m.group(1), m.group(2).lower(), m.group(3)
        if closing:
            while stack:
                t, cstart, ostart, oend = stack.pop()
                if t != tag:
                    continue
                content = html[cstart:m.start()]
                if '<' not in content and tag in SAFE_TAGS:
                    key = text2key.get(_norm(content))
                    if key and 'data-i18n' not in html[ostart:oend]:
                        inserts.append((oend - 1, f' data-i18n="{key}"'))
                break
        elif tag not in VOID_TAGS and not attrs.rstrip().endswith('/'):
            stack.append((tag, m.end(), m.start(), m.end()))

    for pos, attr in reversed(inserts):
        html = html[:pos] + attr + html[pos:]
    return html, len(inserts)


body, patched = patch_i18n(body, LANG_JSON["zh-CN"])
print(f"静态文案补标: {patched} 处")


def patch_br_labels(html, zh):
    """处理「文字<br>文字」这类两行标签（如桌面「重新安装 Windows」）。"""
    text2key = {}
    for k, v in zh.items():
        v = v.strip()
        if len(v) < 2 or '{' in v or '<' in v or '&' in v:
            continue
        text2key.setdefault(_norm(v), k)

    br_re = re.compile(r'<([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>([^<>]*)<br\s*/?>([^<>]*)</\1>')
    count = 0

    def repl(m):
        nonlocal count
        tag, attrs, a, b = m.group(1), m.group(2), m.group(3), m.group(4)
        if "data-i18n" in attrs:
            return m.group(0)
        key = text2key.get(_norm(a + b)) or text2key.get(_norm(a + " " + b))
        if not key:
            return m.group(0)
        count += 1
        text = (a.strip() + " " + b.strip()) if text2key.get(_norm(a + " " + b)) else (a + b).strip()
        return f'<{tag}{attrs} data-i18n="{key}">{text}</{tag}>'

    return br_re.sub(repl, html), count


body, br_fixed = patch_br_labels(body, LANG_JSON["zh-CN"])
print(f"换行标签补标: {br_fixed} 处")


def wrap_inline_labels(html, zh):
    """图文混排的元素（图标 + 文本）用 <span data-i18n> 包住尾部文本。"""
    vals = {}
    for k, v in zh.items():
        v = v.strip()
        if len(v) < 2 or '{' in v or '<' in v or '&' in v:
            continue
        vals.setdefault(_norm(v), (v, k))
    count = 0
    for v, k in vals.values():
        pat = re.compile(r'(</span>|</svg>)(\s*)' + re.escape(v) + r'(?=[<\s]|$)')
        html, n = pat.subn(
            lambda m: f'{m.group(1)}{m.group(2)}<span data-i18n="{k}">{v}</span>', html)
        count += n
    return html, count


body, wrapped = wrap_inline_labels(body, LANG_JSON["zh-CN"])
print(f"图文混排补标: {wrapped} 处")

# ---------- 3. 取主脚本 ----------
script = (PARTS / "06_script.html").read_text(encoding="utf-8").strip()
script = script.replace("</body>", "").replace("</html>", "").strip()
assert script.startswith("<script>") and script.endswith("</script>"), "06_script.html 结构异常"
app_js = script[len("<script>"):-len("</script>")].strip()

# ---------- 4. 启动段改为等待语言包 ----------
old_boot = """  loadPrefs();
  initDisk(); renderDisk(); $('#deviceInput').value = state.deviceName;
  applyTheme(); _apply();
  updateVersionBadge();
  fsList(function () { /* v5.0：预取 Temp 目录文件列表 */ });

  var startId = (location.hash || '').replace('#', '');
  if (startId && document.getElementById('s-' + startId)) { go(startId); }
  else { go('boot'); }

  window.__installer = {
    go: go, state: state,
    openWindow: function (type, opts) { return AppWindows.open(type, opts); },
    openApp: openAppType, applyTheme: applyTheme, renderCalendar: renderCalendar,
    toggleFullscreen: toggleFullscreen, fsList: fsList, savePrefs: savePrefs,
    openTaskView: openTaskView, createDesktop: createDesktop, switchDesktop: switchDesktop,
    openSearch: openSearch, toggleWidgets: toggleWidgets,
    snap: function (id, mode) { return AppWindows.snap(id, mode); }
  };"""
new_boot = """  window.__installer = {
    go: go, state: state,
    openWindow: function (type, opts) { return AppWindows.open(type, opts); },
    openApp: openAppType, applyTheme: applyTheme, renderCalendar: renderCalendar,
    toggleFullscreen: toggleFullscreen, fsList: fsList, savePrefs: savePrefs,
    openTaskView: openTaskView, createDesktop: createDesktop, switchDesktop: switchDesktop,
    openSearch: openSearch, toggleWidgets: toggleWidgets,
    snap: function (id, mode) { return AppWindows.snap(id, mode); }
  };

  // 依赖：语言包必须先从 locales/*.json 加载完成（需要 http 环境，file:// 下 fetch 会被拦截）
  function bootApp() {
    loadPrefs();
    initDisk();
    renderDisk();
    $('#deviceInput').value = state.deviceName;
    applyTheme();
    _apply();
    updateVersionBadge();
    fsList(function () { /* v5.0：预取 Temp 目录文件列表 */ });
    var startId = (location.hash || '').replace('#', '');
    if (startId && document.getElementById('s-' + startId)) { go(startId); }
    else { go('boot'); }
  }

  if (window.__i18n && window.__i18n.ready) {
    window.__i18n.ready.then(bootApp);
  } else {
    bootApp();
  }"""
assert old_boot in app_js, "主脚本启动段没匹配上，无法改为异步启动"
app_js = app_js.replace("badge.textContent = 'v21.0';", f"badge.textContent = '36.0 {BUILD_ID}';", 1)
app_js = app_js.replace("_t('about_version') + ' 21.0.0 · '", f"_t('about_version') + ' {VERSION} · '", 1)
app_js = app_js.replace("if (tag) tag.textContent = 'v' + (_t('version_v21') || '21.0');",
                        f"if (tag) tag.textContent = 'v' + (_t('version_vsplit') || '36.0 {BUILD_ID}');", 1)
app_js = app_js.replace(old_boot, v14_js + "\n\n" + v15_js + "\n\n" + v16_js + "\n\n" + v17_js + "\n\n" + v18_js + "\n\n" + v19_js + "\n\n" + v20_js + "\n\n" + v201_js + "\n\n" + v21_js + "\n\n" + v22_js + "\n\n" + v23_js + "\n\n" + v231_js + "\n\n" + v25_js + "\n\n" + v27_js + "\n\n" + v28_js + "\n\n" + v29_js + "\n\n" + v30_js + "\n\n" + v31_js + "\n\n" + v32_js + "\n\n" + v33_js + "\n\n" + v34b1_js + "\n\n" + v34b2_js + "\n\n" + v34b3_js + "\n\n" + v34r_js + "\n\n" + v35_js + "\n\n" + v36_js + "\n\n" + v36a3_js + "\n\n" + v36a4_js + "\n\n" + v36a5_js + "\n\n" + v36pb_js + "\n\n" + v36m1a_js + "\n\n" + v36m11a_js + "\n\n" + v36m2_js + "\n\n" + v36m70a_js + "\n\n" + v36b1_js + "\n\n" + vsplit_js + "\n\n" + dev2410_js + "\n\n" + dev3104_js + "\n\n" + merge_js + "\n\n" + t2102_js + "\n\n" + t3105_js + "\n\n" + t4123_js + "\n\n" + t5647_js + "\n\n" + t6012_js + "\n\n" + t6051_js + "\n\n" + t6438_js + "\n\n" + t7130_js + "\n\n" + t9001_js + "\n\n" + t0123_js + "\n\n" + t26312_js + "\n\n" + t26330_js + "\n\n" + t2139a_js + "\n\n" + t3265_js + "\n\n" + t5032_js + "\n\n" + t6012n_js + "\n\n" + t7001_js + "\n\n" + t8001_js + "\n\n" + new_js + "\n\n" + new_boot, 1)

# ---------- 5. 组装各文件 ----------
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "styles").mkdir(exist_ok=True)
(OUT / "scripts").mkdir(exist_ok=True)
(OUT / "locales").mkdir(exist_ok=True)

# v31.0：生成并复制 Bloom 壁纸资源
runpy.run_path(str(ROOT / "work" / "generate_wallpapers.py"), run_name="__main__")
_wall_src = ROOT / "work" / "assets" / "wallpapers"
_wall_dst = OUT / "assets" / "wallpapers"
if _wall_dst.exists(): shutil.rmtree(_wall_dst)
shutil.copytree(_wall_src, _wall_dst)

(OUT / "styles" / "app.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 基础样式（外部依赖） */\n" + base_css, encoding="utf-8")

(OUT / "styles" / "windows.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 窗口管理与语言切换（外部依赖） */\n" + win_css + "\n" + LANG_CSS,
    encoding="utf-8")

(OUT / "styles" / "v14.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — Fluent 3 视觉与动效重写层 */\n" + v14_css,
    encoding="utf-8")

(OUT / "styles" / "v15.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 系统工具面板 */\n" + v15_css,
    encoding="utf-8")

(OUT / "styles" / "v16.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 邮件 / 日历 / 待办 / 个性化 */\n" + v16_css,
    encoding="utf-8")

(OUT / "styles" / "v17.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — Copilot / 开始推荐 / 右键菜单 2.0 / 贴靠 / 任务视图 2.0 / 托盘 / 启动 */\n" + v17_css,
    encoding="utf-8")

(OUT / "styles" / "v18.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — Windows 更新 / 便笺 / 实时字幕 / 放大镜 / 小组件配置 / 专注会话 / 投影 */\n" + v18_css,
    encoding="utf-8")

(OUT / "styles" / "v19.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 语音输入 / 表情符号 / 颜色滤镜 / 电源和电池 / 系统还原 / 游戏栏 / 手机连接 */\n" + v19_css,
    encoding="utf-8")

(OUT / "styles" / "v20.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 截图工具 / 安全中心 / OneDrive / 地图 / 附近共享 / 移动热点 / 录音机 */\n" + v20_css,
    encoding="utf-8")

(OUT / "styles" / "v201.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 密码 / PIN 登录生效 + 登录选项管理 */\n" + v201_css,
    encoding="utf-8")

(OUT / "styles" / "v21.css").write_text(
    f"/* Windows 11 Setup Simulator {VERSION} — 真实邮件：SMTP 发送 / 账户配置 / IMAP 收件 */\n" + v21_css,
    encoding="utf-8")

(OUT / "styles" / "v22.css").write_text(v22_css, encoding="utf-8")
(OUT / "styles" / "v23.css").write_text(v23_css, encoding="utf-8")
(OUT / "styles" / "v231.css").write_text(v231_css, encoding="utf-8")
(OUT / "styles" / "v25.css").write_text(v25_css, encoding="utf-8")
(OUT / "styles" / "v26.css").write_text(v26_css, encoding="utf-8")
(OUT / "styles" / "v261.css").write_text(v261_css, encoding="utf-8")
(OUT / "styles" / "v27.css").write_text(v27_css, encoding="utf-8")
(OUT / "styles" / "v28.css").write_text(v28_css, encoding="utf-8")
(OUT / "styles" / "v29.css").write_text(v29_css, encoding="utf-8")
(OUT / "styles" / "v30.css").write_text(v30_css, encoding="utf-8")
(OUT / "styles" / "v31.css").write_text(v31_css, encoding="utf-8")
_wall_data = (ROOT / "work" / "assets" / "wallpapers" / "wallpapers-data.css").read_text(encoding="utf-8")
(OUT / "styles" / "v312.css").write_text(
    v312_css.replace('/*__WALLPAPER_DATA__*/', _wall_data), encoding="utf-8")
(OUT / "styles" / "v32.css").write_text(v32_css, encoding="utf-8")
(OUT / "styles" / "v33.css").write_text(v33_css, encoding="utf-8")
(OUT / "styles" / "v34b1.css").write_text(v34b1_css, encoding="utf-8")
(OUT / "styles" / "v34b2.css").write_text(v34b2_css, encoding="utf-8")
(OUT / "styles" / "v34b3.css").write_text(v34b3_css, encoding="utf-8")
(OUT / "styles" / "v34r.css").write_text(v34r_css, encoding="utf-8")
(OUT / "styles" / "v35.css").write_text(v35_css, encoding="utf-8")
(OUT / "styles" / "v36.css").write_text(v36_css, encoding="utf-8")
(OUT / "styles" / "v36a3.css").write_text(v36a3_css, encoding="utf-8")
(OUT / "styles" / "v36a4.css").write_text(v36a4_css, encoding="utf-8")
(OUT / "styles" / "v36a5.css").write_text(v36a5_css, encoding="utf-8")
(OUT / "styles" / "v36pb.css").write_text(v36pb_css, encoding="utf-8")
(OUT / "styles" / "v36m1a.css").write_text(v36m1a_css, encoding="utf-8")
(OUT / "styles" / "v36m11a.css").write_text(v36m11a_css, encoding="utf-8")
(OUT / "styles" / "v36m2.css").write_text(v36m2_css, encoding="utf-8")
(OUT / "styles" / "v36m70a.css").write_text(v36m70a_css, encoding="utf-8")
(OUT / "styles" / "v36b1.css").write_text(v36b1_css, encoding="utf-8")
(OUT / "styles" / "vsplit.css").write_text(vsplit_css, encoding="utf-8")
(OUT / "styles" / "dev2410.css").write_text(dev2410_css, encoding="utf-8")
(OUT / "styles" / "dev3104.css").write_text(dev3104_css, encoding="utf-8")
(OUT / "styles" / "merge.css").write_text(merge_css, encoding="utf-8")
(OUT / "styles" / "tester2102.css").write_text(t2102_css, encoding="utf-8")
(OUT / "styles" / "tester3105.css").write_text(t3105_css, encoding="utf-8")
(OUT / "styles" / "tester4123.css").write_text(t4123_css, encoding="utf-8")
(OUT / "styles" / "tester5647.css").write_text(t5647_css, encoding="utf-8")
(OUT / "styles" / "tester6012.css").write_text(t6012_css, encoding="utf-8")
(OUT / "styles" / "tester6051.css").write_text(t6051_css, encoding="utf-8")
(OUT / "styles" / "tester6438.css").write_text(t6438_css, encoding="utf-8")
(OUT / "styles" / "tester7130.css").write_text(t7130_css, encoding="utf-8")
(OUT / "styles" / "tester9001.css").write_text(t9001_css, encoding="utf-8")
(OUT / "styles" / "tester0123.css").write_text(t0123_css, encoding="utf-8")
(OUT / "styles" / "tester26312.css").write_text(t26312_css, encoding="utf-8")
(OUT / "styles" / "tester26330.css").write_text(t26330_css, encoding="utf-8")
(OUT / "styles" / "tester2139a.css").write_text(t2139a_css, encoding="utf-8")
(OUT / "styles" / "tester3265.css").write_text(t3265_css, encoding="utf-8")
(OUT / "styles" / "tester5032.css").write_text(t5032_css, encoding="utf-8")
(OUT / "styles" / "tester6012n.css").write_text(t6012n_css, encoding="utf-8")
(OUT / "styles" / "tester7001.css").write_text(t7001_css, encoding="utf-8")
(OUT / "styles" / "tester8001.css").write_text(t8001_css, encoding="utf-8")
(OUT / "styles" / new_css_file).write_text(new_css, encoding="utf-8")

# 语言清单 + 各语言包
manifest = [{"code": code, "label": LANG_LABELS[code]} for code in LANG_ORDER]
(OUT / "locales" / "index.json").write_text(
    json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
for code in LANG_ORDER:
    (OUT / "locales" / f"{code}.json").write_text(
        json.dumps(LANG_JSON[code], ensure_ascii=False, indent=2), encoding="utf-8")

# v22/v23 的语言包补丁脚本以 outputs/web/locales 为目标，构建末尾追加
_ALL_PY.run('add_v22_locales.py', ROOT)
_ALL_PY.run('add_v23_locales.py', ROOT)
_ALL_PY.run('add_v231_locales.py', ROOT)
_ALL_PY.run('add_v24_locales.py', ROOT)
_ALL_PY.run('add_v25_locales.py', ROOT)
_ALL_PY.run('add_v26_locales.py', ROOT)
_ALL_PY.run('add_v261_locales.py', ROOT)
_ALL_PY.run('add_v27_locales.py', ROOT)
_ALL_PY.run('add_v28_locales.py', ROOT)
_ALL_PY.run('add_v281_locales.py', ROOT)
_ALL_PY.run('add_v29_locales.py', ROOT)
_ALL_PY.run('add_v30_locales.py', ROOT)
_ALL_PY.run('add_v31_locales.py', ROOT)
_ALL_PY.run('add_v32_locales.py', ROOT)
_ALL_PY.run('add_v33_locales.py', ROOT)
_ALL_PY.run('add_v34b1_locales.py', ROOT)
_ALL_PY.run('add_v34b2_locales.py', ROOT)
_ALL_PY.run('add_v34b3_locales.py', ROOT)
_ALL_PY.run('add_v34r_locales.py', ROOT)
_ALL_PY.run('add_v35_locales.py', ROOT)
_ALL_PY.run('add_v36_locales.py', ROOT)
_ALL_PY.run('add_v36a3_locales.py', ROOT)
_ALL_PY.run('add_v36a4_locales.py', ROOT)
_ALL_PY.run('add_v36a5_locales.py', ROOT)
_ALL_PY.run('add_v36pb_locales.py', ROOT)
_ALL_PY.run('add_v36m1a_locales.py', ROOT)
_ALL_PY.run('add_v36m11a_locales.py', ROOT)
_ALL_PY.run('add_v36m2_locales.py', ROOT)
_ALL_PY.run('add_v36m70a_locales.py', ROOT)
_ALL_PY.run('add_v36b1_locales.py', ROOT)
_ALL_PY.run('add_vsplit_locales.py', ROOT)
_ALL_PY.run('add_dev2410_locales.py', ROOT)
_ALL_PY.run('add_dev3104_locales.py', ROOT)
_ALL_PY.run('add_merge_locales.py', ROOT)
_ALL_PY.run('add_tester2102_locales.py', ROOT)
_ALL_PY.run('add_locales_extended.py', ROOT)
_ALL_PY.run('add_locales_v29.py', ROOT)
_ALL_PY.run('add_locales_v30.py', ROOT)
_ALL_PY.run('add_locales_v31.py', ROOT)
_ALL_PY.run('add_v311_locales.py', ROOT)
_ALL_PY.run('add_v312_locales.py', ROOT)
_ALL_PY.run('add_locales_v32.py', ROOT)
_ALL_PY.run('add_locales_v33.py', ROOT)
_ALL_PY.run('add_locales_v34b1.py', ROOT)
_ALL_PY.run('add_locales_v34b2.py', ROOT)
_ALL_PY.run('add_locales_v34b3.py', ROOT)
_ALL_PY.run('add_locales_v34r.py', ROOT)
_ALL_PY.run('add_locales_v35.py', ROOT)
_ALL_PY.run('add_locales_v36.py', ROOT)
_ALL_PY.run('add_locales_v36a3.py', ROOT)
_ALL_PY.run('add_locales_v36a4.py', ROOT)
_ALL_PY.run('add_locales_v36a5.py', ROOT)
_ALL_PY.run('add_locales_v36pb.py', ROOT)
_ALL_PY.run('add_locales_v36m1a.py', ROOT)
_ALL_PY.run('add_locales_v36m11a.py', ROOT)
_ALL_PY.run('add_locales_v36m2.py', ROOT)
_ALL_PY.run('add_locales_v36m70a.py', ROOT)
_ALL_PY.run('add_locales_v36b1.py', ROOT)
_ALL_PY.run('add_locales_vsplit.py', ROOT)
_ALL_PY.run('add_locales_dev2410.py', ROOT)
_ALL_PY.run('add_locales_dev3104.py', ROOT)
_ALL_PY.run('add_locales_merge.py', ROOT)
_ALL_PY.run('add_locales_tester2102.py', ROOT)
_ALL_PY.run('add_tester3105_locales.py', ROOT)
_ALL_PY.run('add_locales_tester3105.py', ROOT)
_ALL_PY.run('add_tester4123_locales.py', ROOT)
_ALL_PY.run('add_locales_tester4123.py', ROOT)
_ALL_PY.run('add_tester5647_locales.py', ROOT)
_ALL_PY.run('add_tester6012_locales.py', ROOT)
_ALL_PY.run('add_tester6051_locales.py', ROOT)
_ALL_PY.run('add_tester6438_locales.py', ROOT)
_ALL_PY.run('add_tester7130_locales.py', ROOT)
_ALL_PY.run('add_tester9001_locales.py', ROOT)
_ALL_PY.run('add_tester0123_locales.py', ROOT)
_ALL_PY.run('add_tester26312_locales.py', ROOT)
_ALL_PY.run('add_tester26330_locales.py', ROOT)
_ALL_PY.run('add_tester2139a_locales.py', ROOT)
_ALL_PY.run('add_tester3265_locales.py', ROOT)
_ALL_PY.run('add_tester5032_locales.py', ROOT)
_ALL_PY.run('add_tester6012n_locales.py', ROOT)
_ALL_PY.run('add_tester7001_locales.py', ROOT)
_ALL_PY.run('add_tester8001_locales.py', ROOT)
_ALL_PY.run('add_tester8130_locales.py', ROOT)
if STAGE in ("8709", "9876", "0564", "2901", "5013", "9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester8709_locales.py', ROOT)
if STAGE in ("9876", "0564", "2901", "5013", "9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester9876_locales.py', ROOT)
if STAGE in ("0564", "2901", "5013", "9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester0564_locales.py', ROOT)
if STAGE in ("2901", "5013", "9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester2901_locales.py', ROOT)
if STAGE in ("5013", "9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester5013_locales.py', ROOT)
if STAGE in ("9513", "0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester9513_locales.py', ROOT)
if STAGE in ("0283", "8832", "9263", "0123"):
    _ALL_PY.run('add_tester0283_locales.py', ROOT)
if STAGE in ("8832", "9263", "0123"):
    _ALL_PY.run('add_tester8832_locales.py', ROOT)
if STAGE in ("9263", "0123"):
    _ALL_PY.run('add_tester9263_locales.py', ROOT)
if STAGE == "0123":
    _ALL_PY.run('add_tester26350_locales.py', ROOT)
    _ALL_PY.run('add_syshub_locales.py', ROOT)
    _ALL_PY.run('add_tester2013_locales.py', ROOT)

I18N_JS = r"""/* 语言包加载器 v5.0 —— 内嵌字典优先 + 外部 locales/*.json 热更新。
 * file:// 双击打开时用 scripts/locales_builtin.js 的内嵌字典；http 下 fetch 成功后覆盖为最新语言包。
 */
(function () {
  'use strict';

  var MANIFEST = 'locales/index.json';
  var FALLBACK = 'zh-CN';
  var BUILTIN = window.__I18N_BUILTIN__ || { meta: [], dicts: {} };
  var dict = JSON.parse(JSON.stringify(BUILTIN.dicts || {}));
  var failed = [];
  var langs = (BUILTIN.meta || []).slice();   // [{code,label}] — file:// 也能显示 11 种语言
  var current = FALLBACK;

  try {
    var saved = localStorage.getItem('windows11_setup_lang');
    if (saved) current = saved;
  } catch (e) { /* localStorage 不可用则用默认 */ }

  // 支持 ?lang=ko-KR 直接以指定语言打开（便于分享与截图验证）
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q) current = q;
  } catch (e) { /* 老浏览器忽略 */ }

  function lookup(code, k) {
    var pack = dict[code];
    return pack && Object.prototype.hasOwnProperty.call(pack, k) ? pack[k] : null;
  }

  function t(k, ctx) {
    var v = lookup(current, k);
    if (v === null) v = lookup(FALLBACK, k);
    if (v === null) v = k;
    if (ctx) {
      Object.keys(ctx).forEach(function (m) {
        v = v.split('{' + m + '}').join(ctx[m]);
      });
    }
    return v;
  }

  function apply() {
    if (!dict[current]) return;
    var map = [
      ['[data-i18n]', 'textContent'],
      ['[data-i18n-html]', 'innerHTML'],
      ['[data-i18n-ph]', 'placeholder'],
      ['[data-i18n-title]', 'title']
    ];
    map.forEach(function (pair) {
      document.querySelectorAll(pair[0]).forEach(function (el) {
        var key = el.dataset.i18n || el.dataset.i18nHtml || el.dataset.i18nPh || el.dataset.i18nTitle;
        if (key) el[pair[1]] = t(key);
      });
    });
    document.querySelectorAll('.lang-switch button[data-lang]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.lang === current);
    });
    document.documentElement.lang = current;
    document.title = t('setup_title');
  }

  function switchTo(code) {
    if (!dict[code]) return false;
    current = code;
    try { localStorage.setItem('windows11_setup_lang', code); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: code } }));
    return true;
  }

  // 顶部语言按钮完全由清单驱动
  function renderButtons() {
    var host = document.getElementById('langSwitch');
    if (!host) return;
    host.innerHTML = '';
    langs.forEach(function (item, i) {
      if (i) {
        var sep = document.createElement('div');
        sep.className = 'sep';
        host.appendChild(sep);
      }
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.lang = item.code;
      b.textContent = item.label;
      host.appendChild(b);
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.lang-switch button[data-lang]');
    if (btn) switchTo(btn.dataset.lang);
  });

  window.__i18n = {
    t: t,
    apply: function () {},
    switch: switchTo,
    langs: dict,
    supported: [],
    failed: failed,
    get current() { return current; },
    ready: null
  };

  var ready = fetch(MANIFEST, { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) throw new Error('清单为空');
      langs = list;
    })
    .catch(function (err) {
      failed.push('index.json');
      console.warn('[i18n] 语言清单加载失败：' + MANIFEST + ' — 使用内嵌清单', err.message);
      langs = langs.length ? langs : [{ code: 'zh-CN', label: '简体中文' }];
    })
    .then(function () {
      var codes = langs.map(function (x) { return x.code; });
      if (codes.indexOf(current) < 0) current = codes.indexOf(FALLBACK) >= 0 ? FALLBACK : codes[0];
      window.__i18n.supported = codes;
      window.__i18n.meta = langs;
      renderButtons();
      return Promise.all(langs.map(function (item) {
        return fetch('locales/' + item.code + '.json', { cache: 'no-cache' })
          .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
          })
          .then(function (json) { dict[item.code] = json; })
          .catch(function (err) {
            failed.push(item.code);
            console.warn('[i18n] 语言包热更新失败：locales/' + item.code + '.json — 沿用内嵌字典', err.message);
          });
      }));
    })
    .then(function () {
      if (!dict[current]) {
        var ok = window.__i18n.supported.filter(function (c) { return dict[c]; });
        current = ok.indexOf(FALLBACK) >= 0 ? FALLBACK : (ok[0] || FALLBACK);
      }
      window.__i18n.apply = apply;
      window.__i18n.langs = dict;
      apply();
      document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current, initial: true } }));
      return true;
    });

  window.__i18n.ready = ready;
})();
"""
# 3265 hotfix: embed all locale packs as a plain script. <script src> survives file://,
# whereas fetch() does not — so double-clicking index.html no longer leaks raw i18n keys.
_builtin_meta = json.loads((OUT / "locales" / "index.json").read_text(encoding="utf-8"))
_builtin_dicts = {}
for _item in _builtin_meta:
    _p = OUT / "locales" / (_item["code"] + ".json")
    if _p.is_file():
        _builtin_dicts[_item["code"]] = json.loads(_p.read_text(encoding="utf-8"))
_builtin_js = (
    "/* Tester 26330.3265 — embedded locale dictionary (file:// safe). */\n"
    "window.__I18N_BUILTIN__ = "
    + json.dumps({"meta": _builtin_meta, "dicts": _builtin_dicts}, ensure_ascii=False, separators=(",", ":"))
    + ";\n"
)
(OUT / "scripts" / "locales_builtin.js").write_text(_builtin_js, encoding="utf-8")
(OUT / "scripts" / "i18n.js").write_text(I18N_JS, encoding="utf-8")
(OUT / "scripts" / "app.js").write_text(app_js + "\n", encoding="utf-8")

index_html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Windows Simulator Tester {BUILD_ID}</title>

<!-- 外部依赖：样式（带版本号，避免更新后仍命中旧缓存） -->
<link rel="stylesheet" href="styles/app.css?v={VERSION}">
<link rel="stylesheet" href="styles/windows.css?v={VERSION}">
<link rel="stylesheet" href="styles/v14.css?v={VERSION}">
<link rel="stylesheet" href="styles/v15.css?v={VERSION}">
<link rel="stylesheet" href="styles/v16.css?v={VERSION}">
<link rel="stylesheet" href="styles/v17.css?v={VERSION}">
<link rel="stylesheet" href="styles/v18.css?v={VERSION}">
<link rel="stylesheet" href="styles/v19.css?v={VERSION}">
<link rel="stylesheet" href="styles/v20.css?v={VERSION}">
<link rel="stylesheet" href="styles/v201.css?v={VERSION}">
<link rel="stylesheet" href="styles/v21.css?v={VERSION}">
<link rel="stylesheet" href="styles/v22.css?v={VERSION}">
<link rel="stylesheet" href="styles/v23.css?v={VERSION}">
<link rel="stylesheet" href="styles/v231.css?v={VERSION}">
<link rel="stylesheet" href="styles/v25.css?v={VERSION}">
<link rel="stylesheet" href="styles/v26.css?v={VERSION}">
<link rel="stylesheet" href="styles/v261.css?v={VERSION}">
<link rel="stylesheet" href="styles/v27.css?v={VERSION}">
<link rel="stylesheet" href="styles/v28.css?v={VERSION}">
<link rel="stylesheet" href="styles/v29.css?v={VERSION}">
<link rel="stylesheet" href="styles/v30.css?v={VERSION}">
<link rel="stylesheet" href="styles/v31.css?v={VERSION}">
<link rel="stylesheet" href="styles/v312.css?v={VERSION}">
<link rel="stylesheet" href="styles/v32.css?v={VERSION}">
<link rel="stylesheet" href="styles/v33.css?v={VERSION}">
<link rel="stylesheet" href="styles/v34b1.css?v={VERSION}">
<link rel="stylesheet" href="styles/v34b2.css?v={VERSION}">
<link rel="stylesheet" href="styles/v34b3.css?v={VERSION}">
<link rel="stylesheet" href="styles/v34r.css?v={VERSION}">
<link rel="stylesheet" href="styles/v35.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36a3.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36a4.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36a5.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36pb.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36m1a.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36m11a.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36m2.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36m70a.css?v={VERSION}">
<link rel="stylesheet" href="styles/v36b1.css?v={VERSION}">
<link rel="stylesheet" href="styles/vsplit.css?v={VERSION}">
<link rel="stylesheet" href="styles/dev2410.css?v={VERSION}">
<link rel="stylesheet" href="styles/dev3104.css?v={VERSION}">
<link rel="stylesheet" href="styles/merge.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester2102.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester3105.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester4123.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester5647.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester6012.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester6051.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester6438.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester7130.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester9001.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester0123.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester26312.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester26330.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester2139a.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester3265.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester5032.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester6012n.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester7001.css?v={VERSION}">
<link rel="stylesheet" href="styles/tester8001.css?v={VERSION}">
{new_css_link}
</head>
<body>
{body}

<!-- 语言包：内嵌字典先行（file:// 双击可用），HTTP 下再由 fetch 热更新为 locales/*.json -->
<script src="scripts/locales_builtin.js?v={VERSION}-i18nfix1"></script>
<script src="scripts/i18n.js?v={VERSION}-i18nfix1"></script>
<script src="scripts/app.js?v={VERSION}"></script>
</body>
</html>
"""
(OUT / "index.html").write_text(index_html.replace("{VERSION}", VERSION), encoding="utf-8")

SERVE_PY = r'''r"""Windows 11 Setup Simulator __VERSION__ — 本地服务器。

除了静态文件，还提供三个只在本机运行的 Temp 文件接口：
  POST /api/save   {"name": "notes.txt", "content": "..."}  → %TEMP%\windows11-sim\notes.txt
  GET  /api/list                                        → 列出该目录
  GET  /api/load?name=notes.txt                         → 读取文件内容
26330.2139a: GET /api/bridge/status|/api/bridge/roots|/api/local/commands;
  POST /api/bridge/request | /api/local/run | /api/local/search | /api/local/tree.
26330.9876: GET /api/phone/list | /api/phone/commands;
  POST /api/phone/status | /api/phone/files | /api/phone/read | /api/phone/charge.
  Phone access uses opaque tokens, a /sdcard/ directory whitelist and a fixed ADB
  argv; charging is simulator state only and never changes real USB power.
26340.0564: GET /api/pen/list | /api/pen/commands | /api/theme/dark;
  POST /api/pen/pair | /api/pen/ink | /api/net/sslhandshake | /api/net/http200 |
  /api/theme/dark. Pen IDs are masked; TLS/HTTP hosts are whitelisted; W11SIM_DARK=1
  (or the hidden --dark launcher argument) enables the easter egg until Ctrl+R.
语言包与脚本通过 fetch 加载，必须走 http://127.0.0.1:8765/index.html ；端口 8765 不能省略。
"""
import http.server
import imaplib
import json
import locale
import os
import re
import smtplib
import urllib.request
import urllib.error
import time
import sys
import subprocess
import shlex
import socket
import socketserver
import ssl
import tempfile
import urllib.parse
import webbrowser
import email.message
import email.parser
import email.header
import email.utils
import email.policy

PORT = int(os.environ.get("W11SIM_PORT", "8765"))
# Hidden 26340.0564 easter egg: set by `启动（需本地服务器）.bat --dark`.
DARK_STATE = os.environ.get("W11SIM_DARK", "") == "1"
# One-shot arming: only the first GET after a --dark launch may arm the theme.
# Ctrl+R (POST off) or that first read consumes it, so it never comes back
# on reload or in a later normal (non --dark) session.
DARK_INITIAL_PENDING = DARK_STATE
WEBROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(WEBROOT)
STORE = os.path.join(tempfile.gettempdir(), "windows11-sim")
os.makedirs(STORE, exist_ok=True)


def safe_name(name):
    name = str(name or "file.txt").replace("\\", "/").split("/")[-1]
    name = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).strip(". ")
    if not name:
        return "file.txt"
    ext = os.path.splitext(name)[1].lower()
    if ext not in {".txt", ".md", ".log", ".json"}:
        name = (os.path.splitext(name)[0] or "file") + ".txt"
    return name


MAX_CONTENT = 512 * 1024

# ---------- v21.0：真实邮件（SMTP 发送 / IMAP 收件），仅监听本机 ----------
MAIL_TIMEOUT = 20
MAIL_MAX_BODY = 256 * 1024


def _mstr(data, key, default=""):
    v = data.get(key, default)
    return v if isinstance(v, str) else default


def _mport(data, key, default):
    try:
        p = int(data.get(key) or default)
    except (TypeError, ValueError):
        p = default
    return max(1, min(65535, p))


def _smtp_open(data):
    """按配置建立 SMTP 连接并完成登录，失败时抛出异常由上层转成错误文案。"""
    host = _mstr(data, "host").strip()
    if not host:
        raise ValueError("缺少 SMTP 服务器地址")
    security = _mstr(data, "security", "ssl")
    port = _mport(data, "port", 465 if security == "ssl" else 587)
    if security == "ssl":
        client = smtplib.SMTP_SSL(host, port, timeout=MAIL_TIMEOUT,
                                  context=ssl.create_default_context())
    else:
        client = smtplib.SMTP(host, port, timeout=MAIL_TIMEOUT)
        client.ehlo()
        if security == "starttls":
            client.starttls(context=ssl.create_default_context())
            client.ehlo()
    user = _mstr(data, "user").strip()
    if user:
        # 授权码从网页复制时常带空格或换行，必须去掉否则认证必失败
        client.login(user, _mstr(data, "password").strip())
    return client


NETEASE_DOMAINS = ("yeah.net", "163.com", "126.com", "188.com", "vip.163.com")


def _mail_error(exc):
    if isinstance(exc, smtplib.SMTPAuthenticationError):
        code = getattr(exc, "smtp_code", "") or ""
        raw = getattr(exc, "smtp_error", b"") or b""
        detail = raw.decode("utf-8", "replace") if isinstance(raw, bytes) else str(raw)
        detail = re.sub(r"\s+", " ", detail).strip()[:200]
        tip = "SMTP 认证失败：请检查邮箱账号与授权码"
        if detail:
            tip += "（服务器返回 " + str(code) + " " + detail + "）"
        return tip
    if isinstance(exc, imaplib.IMAP4.error):
        return "IMAP 登录或读取失败：" + str(exc)[:200]
    return str(exc)[:300]


def _imap_identify(box, host):
    """网易系 IMAP 必须先发 ID 命令，否则登录会被判为不安全并拒绝。"""
    if not any(host.lower().endswith(d) for d in NETEASE_DOMAINS):
        return
    try:
        box._simple_command("ID", '("name" "Windows11Sim" "version" "1.0")')
    except Exception:
        pass


def mail_send(data):
    to = [a.strip() for a in re.split(r"[,;]", _mstr(data, "to")) if a.strip()]
    if not to or any("@" not in a for a in to):
        return {"ok": False, "error": "收件人地址无效"}
    cc = [a.strip() for a in re.split(r"[,;]", _mstr(data, "cc")) if a.strip()]
    sender = _mstr(data, "from").strip() or _mstr(data, "user").strip()
    if not sender or "@" not in sender:
        return {"ok": False, "error": "缺少有效的发件人地址"}
    subject = _mstr(data, "subject")[:200]
    body = _mstr(data, "body")
    if len(body.encode("utf-8")) > MAIL_MAX_BODY:
        return {"ok": False, "error": "正文超过 256KB 限制"}
    msg = email.message.EmailMessage()
    msg["From"] = sender
    msg["To"] = ", ".join(to)
    if cc:
        msg["Cc"] = ", ".join(cc)
    msg["Subject"] = subject or "(无主题)"
    msg["Date"] = email.utils.formatdate(localtime=True)
    msg["Message-ID"] = email.utils.make_msgid()
    msg.set_content(body, subtype="plain", charset="utf-8")
    try:
        client = _smtp_open(data)
    except (smtplib.SMTPException, OSError, ValueError) as exc:
        return {"ok": False, "error": _mail_error(exc)}
    try:
        client.send_message(msg, from_addr=sender, to_addrs=to + cc)
    except (smtplib.SMTPException, OSError) as exc:
        return {"ok": False, "error": _mail_error(exc)}
    finally:
        try:
            client.quit()
        except Exception:
            pass
    return {"ok": True, "to": to}


def mail_test(data):
    try:
        client = _smtp_open(data)
    except (smtplib.SMTPException, OSError, ValueError) as exc:
        return {"ok": False, "error": _mail_error(exc)}
    try:
        client.quit()
    except Exception:
        pass
    return {"ok": True}


def ai_mailfill(data):
    """26340.9513: simulated AI email drafting. Offline, deterministic,
    clearly labelled — never sends anything and never reads real mail."""
    hint = re.sub(r"[\x00-\x1f\x7f]", " ", _mstr(data, "hint"))[:120].strip() or "项目进度"
    to = _mstr(data, "to").strip()
    if not to or "@" not in to:
        to = "team@example.com"
    return {
        "ok": True, "simulated": True, "hint": hint,
        "to": to,
        "subject": "关于「" + hint + "」的更新",
        "body": ("你好，\n\n这里有一份关于「" + hint + "」的简要更新：\n\n"
                 "1. 当前进展：按计划推进中。\n"
                 "2. 下一步：确认细节并同步给相关同事。\n\n"
                 "如有补充，欢迎回复。\n\n谢谢！")
    }


def _decode_hdr(raw):
    if not raw:
        return ""
    try:
        return str(email.header.make_header(email.header.decode_header(raw)))
    except Exception:
        return raw


def mail_inbox(data):
    host = _mstr(data, "imapHost").strip() or _mstr(data, "host").strip()
    user = _mstr(data, "user").strip()
    password = _mstr(data, "password")
    if not host or not user:
        return {"ok": False, "error": "缺少 IMAP 服务器或账号"}
    port = _mport(data, "imapPort", 993)
    try:
        count = max(1, min(30, int(data.get("count") or 10)))
    except (TypeError, ValueError):
        count = 10
    security = _mstr(data, "imapSecurity", "ssl")
    try:
        if security == "none":
            box = imaplib.IMAP4(host, port, timeout=MAIL_TIMEOUT)
        else:
            box = imaplib.IMAP4_SSL(host, port, timeout=MAIL_TIMEOUT)
    except OSError as exc:
        return {"ok": False, "error": _mail_error(exc)}
    try:
        _imap_identify(box, host)
        box.login(user, password.strip())
        box.select("INBOX", readonly=True)
        typ, listing = box.search(None, "ALL")
        ids = listing[0].split() if typ == "OK" and listing else []
        messages = []
        for mid in reversed(ids[-count:]):
            typ, payload = box.fetch(mid, "(RFC822)")
            if typ != "OK":
                continue
            raw = b"".join(p[1] for p in payload if isinstance(p, tuple))
            parsed = email.parser.BytesParser(policy=email.policy.default).parsebytes(raw)
            text = ""
            try:
                if parsed.is_multipart():
                    for part in parsed.walk():
                        if part.get_content_type() == "text/plain" and not part.get_filename():
                            text = part.get_content()
                            break
                else:
                    text = parsed.get_content()
            except Exception:
                text = ""
            messages.append({
                "id": mid.decode("ascii", "replace"),
                "subject": _decode_hdr(parsed.get("Subject")) or "(无主题)",
                "from": _decode_hdr(parsed.get("From")),
                "date": _decode_hdr(parsed.get("Date")),
                "body": (text or "")[:4000],
            })
        return {"ok": True, "messages": messages}
    except (imaplib.IMAP4.error, OSError) as exc:
        return {"ok": False, "error": _mail_error(exc)}
    finally:
        try:
            box.logout()
        except Exception:
            pass



# ---------- 26330.2139a: network bridge / local runtime / disk search (127.0.0.1 only) ----------
BRIDGE_TIMEOUT = 12
BRIDGE_MAX_BYTES = 256 * 1024
BRIDGE_ALLOWED_HOSTS = {
    "api.github.com", "github.com", "www.github.com", "raw.githubusercontent.com",
    "example.com", "www.example.com", "www.baidu.com", "baidu.com",
    "www.bing.com", "bing.com", "learn.microsoft.com", "www.microsoft.com",
    "pypi.org", "www.python.org", "nodejs.org", "registry.npmjs.org",
}
# Whitelist maps a browser key to a fixed argv. No arbitrary arguments are accepted.
LOCAL_COMMANDS = {
    "ver": ["cmd", "/c", "ver"], "systeminfo": ["systeminfo"], "ipconfig": ["ipconfig"],
    "hostname": ["hostname"], "whoami": ["whoami"], "date": ["cmd", "/c", "date", "/t"],
    "tasklist": ["tasklist"], "python": [sys.executable, "--version"],
    "node": ["node", "--version"], "npm": ["npm", "--version"],
    "git": ["git", "--version"], "pingLocal": ["ping", "-n", "2", "127.0.0.1"],
    # 26330.8130: fixed-argv device / Wi-Fi readouts (no arbitrary arguments accepted).
    "wifiList": ["netsh", "wlan", "show", "networks"],
    "wifiStatus": ["netsh", "wlan", "show", "interfaces"],
    "wifiProfiles": ["netsh", "wlan", "show", "profiles"],
}
SEARCH_EXCLUDE = {".git", "__pycache__", "node_modules", ".workbuddy", "AppData",
                  ".cache", ".vscode", "dist", "build"}
SEARCH_TEXT_EXT = {".txt", ".md", ".json", ".py", ".js", ".css", ".html", ".log", ".csv", ".bat"}


def _bridge_roots():
    home = os.path.expanduser("~")
    candidates = [WEBROOT, os.path.dirname(WEBROOT), os.path.join(home, "Documents"), STORE]
    roots = []
    for p in candidates:
        try:
            rp = os.path.realpath(p)
            if os.path.isdir(rp) and rp not in roots:
                roots.append(rp)
        except OSError:
            pass
    return roots


def bridge_status():
    info = {"ok": True, "hostname": socket.gethostname(), "fqdn": socket.getfqdn(),
            "proxies": urllib.request.getproxies(), "dns": {}, "localIp": ""}
    try:
        info["localIp"] = socket.gethostbyname(socket.gethostname())
    except OSError as exc:
        info["localIp"] = "unavailable: " + str(exc)
    for host in ("api.github.com", "www.baidu.com", "pypi.org"):
        t0 = time.time()
        try:
            info["dns"][host] = {"ok": True, "ip": socket.gethostbyname(host),
                                 "ms": round((time.time() - t0) * 1000, 1)}
        except OSError as exc:
            info["dns"][host] = {"ok": False, "error": str(exc)}
    return info


def bridge_request(data):
    url = str(data.get("url") or "").strip()
    try:
        parsed = urllib.parse.urlparse(url)
    except ValueError:
        return {"ok": False, "error": "invalid url"}
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        return {"ok": False, "error": "only http/https urls are allowed"}
    host = parsed.hostname.lower()
    if host in ("localhost", "127.0.0.1", "::1", "0.0.0.0") or host.startswith(("10.", "192.168.", "172.")):
        return {"ok": False, "error": "private network target blocked"}
    if host not in BRIDGE_ALLOWED_HOSTS:
        return {"ok": False, "error": "host not in bridge whitelist: " + host}
    req = urllib.request.Request(url, headers={"User-Agent": "WindowsSimulatorBridge/2139a"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=BRIDGE_TIMEOUT) as resp:
            raw = resp.read(BRIDGE_MAX_BYTES + 1)
            status = getattr(resp, "status", 200)
            ctype = resp.headers.get("Content-Type", "")
    except urllib.error.HTTPError as exc:
        return {"ok": False, "error": "http error %s" % exc.code, "status": exc.code}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}
    truncated = len(raw) > BRIDGE_MAX_BYTES
    body = raw[:BRIDGE_MAX_BYTES].decode("utf-8", errors="replace")
    return {"ok": True, "status": status, "url": url, "host": host,
            "contentType": ctype, "bytes": len(raw), "truncated": truncated,
            "ms": round((time.time() - t0) * 1000, 1), "body": body}


def local_run(data):
    key = str(data.get("cmd") or "").strip()
    argv = LOCAL_COMMANDS.get(key)
    if not argv:
        return {"ok": False, "error": "command not in whitelist", "allowed": sorted(LOCAL_COMMANDS)}
    t0 = time.time()
    try:
        proc = subprocess.run(argv, cwd=WEBROOT, capture_output=True, timeout=20, shell=False)
    except Exception as exc:
        return {"ok": False, "error": str(exc)}
    def decode_out(raw):
        try:
            text = raw.decode("utf-8")
            if "\ufffd" not in text:
                return text
        except UnicodeDecodeError:
            pass
        try:
            return raw.decode("mbcs", errors="replace")
        except (LookupError, AttributeError):
            return raw.decode(locale.getpreferredencoding(False), errors="replace")
    stdout, stderr = decode_out(proc.stdout), decode_out(proc.stderr)
    return {"ok": True, "cmd": key, "argv": argv, "code": proc.returncode,
            "stdout": stdout[:BRIDGE_MAX_BYTES], "stderr": stderr[:BRIDGE_MAX_BYTES],
            "ms": round((time.time() - t0) * 1000, 1)}


# ---------- 26330.8130: real Wi-Fi / network mode (127.0.0.1, explicit user action) ----------
NET_MODE_FILE = os.path.join(STORE, "v8130-net-mode.json")
NET_MODES = ("bridge", "direct", "system", "offline")


def net_mode_get():
    try:
        with open(NET_MODE_FILE, "r", encoding="utf-8") as fh:
            mode = json.load(fh).get("mode", "bridge")
    except Exception:
        mode = "bridge"
    return mode if mode in NET_MODES else "bridge"


def net_mode_set(mode):
    mode = str(mode or "").strip()
    if mode not in NET_MODES:
        return {"ok": False, "error": "unknown mode", "allowed": list(NET_MODES)}
    try:
        with open(NET_MODE_FILE, "w", encoding="utf-8") as fh:
            json.dump({"mode": mode}, fh)
    except OSError as exc:
        return {"ok": False, "error": str(exc)}
    return {"ok": True, "mode": mode}


def wifi_action(data):
    """Connect/disconnect through netsh. Password lives only in a temp profile
    that is deleted immediately; it is never written to a log or a response."""
    action = str(data.get("action") or "").strip()
    if action == "list":
        return local_run({"cmd": "wifiList"})
    if action == "status":
        return local_run({"cmd": "wifiStatus"})
    if action == "disconnect":
        proc = subprocess.run(["netsh", "wlan", "disconnect"], cwd=WEBROOT,
                              capture_output=True, timeout=20, shell=False)
        return {"ok": proc.returncode == 0, "code": proc.returncode, "action": "disconnect"}
    if action != "connect":
        return {"ok": False, "error": "unknown wifi action"}
    ssid = str(data.get("ssid") or "").strip()
    password = str(data.get("password") or "")
    if not ssid or len(ssid) > 32 or any(c in ssid for c in ('"', "&", "<")):
        return {"ok": False, "error": "invalid SSID"}
    if len(password) < 8 or len(password) > 63:
        return {"ok": False, "error": "password must be 8-63 characters"}
    profile_name = "W11SIM_" + re.sub(r"[^A-Za-z0-9_-]", "_", ssid)[:24]
    xml = ('<?xml version="1.0"?>'
           '<WLANProfile xmlns="http://www.microsoft.com/networking/WLAN/profile/v1">'
           '<name>{n}</name><SSIDConfig><SSID><hex>{hex}</hex><name>{n}</name></SSID></SSIDConfig>'
           '<connectionType>ESS</connectionType><connectionMode>auto</connectionMode>'
           '<MSM><security><authEncryption><authentication>WPA2PSK</authentication>'
           '<encryption>AES</encryption><useOneX>false</useOneX></authEncryption>'
           '<sharedKey><keyType>passPhrase</keyType><protected>false</protected>'
           '<keyMaterial>{pw}</keyMaterial></sharedKey></security></MSM></WLANProfile>').format(
               n=xml_escape(profile_name), hex=ssid.encode("utf-8").hex().upper(),
               pw=xml_escape(password))
    profile_path = os.path.join(STORE, "v8130-" + profile_name + ".xml")
    try:
        with open(profile_path, "w", encoding="utf-8") as fh:
            fh.write(xml)
        add = subprocess.run(["netsh", "wlan", "add", "profile", "filename=" + profile_path, "user=current"],
                             cwd=WEBROOT, capture_output=True, timeout=25, shell=False)
        conn = subprocess.run(["netsh", "wlan", "connect", "name=" + profile_name],
                              cwd=WEBROOT, capture_output=True, timeout=25, shell=False)
        ok = add.returncode == 0 and conn.returncode == 0
        return {"ok": ok, "ssid": ssid, "added": add.returncode == 0,
                "connected": conn.returncode == 0, "code": conn.returncode}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}
    finally:
        try:
            os.remove(profile_path)
        except OSError:
            pass


def xml_escape(text):
    return (str(text).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;").replace("'", "&apos;"))


# ---------- 26330.8709: capture / AI vision / document preview ----------
AI_ALLOWED_HOSTS = ("api.openai.com", "api.anthropic.com", "api.deepseek.com", "dashscope.aliyuncs.com")
DOC_TEXT_EXT = {".csv", ".svg", ".txt", ".md"}


def capture_screen(data):
    """Real screenshot via PowerShell + .NET, saved under %TEMP%; returns a small data URL."""
    name = re.sub(r"[^A-Za-z0-9_-]", "_", str(data.get("name") or "shot"))[:40] or "shot"
    path = os.path.join(STORE, "v8709-" + name + ".png")
    ps = ("Add-Type -AssemblyName System.Windows.Forms,System.Drawing; "
          "$b=[System.Windows.Forms.Screen]::PrimaryScreen.Bounds; "
          "$bmp=New-Object System.Drawing.Bitmap($b.Width,$b.Height); "
          "$g=[System.Drawing.Graphics]::FromImage($bmp); "
          "$g.CopyFromScreen($b.Location,[System.Drawing.Point]::Empty,$b.Size); "
          "$bmp.Save('" + path.replace("'", "''") + "',[System.Drawing.Imaging.ImageFormat]::Png); "
          "$g.Dispose(); $bmp.Dispose()")
    try:
        proc = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps],
                              cwd=WEBROOT, capture_output=True, timeout=30, shell=False)
        if not os.path.isfile(path):
            return {"ok": False, "error": "capture failed", "detail": proc.stderr.decode("mbcs", "replace")[:300]}
        import base64
        with open(path, "rb") as fh:
            raw = fh.read()
        data_url = "data:image/png;base64," + base64.b64encode(raw).decode("ascii")
        return {"ok": True, "name": os.path.basename(path), "path": path, "bytes": len(raw), "dataUrl": data_url}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def ai_vision(data):
    endpoint = str(data.get("endpoint") or "").strip()
    key = str(data.get("key") or "").strip()
    model = str(data.get("model") or "gpt-4o-mini").strip()
    image = str(data.get("image") or "")
    prompt = str(data.get("prompt") or "What is in this image?")[:1000]
    try:
        host = urllib.parse.urlparse(endpoint).hostname or ""
    except ValueError:
        host = ""
    if host.lower() not in AI_ALLOWED_HOSTS:
        return {"ok": False, "error": "endpoint host not allowed", "allowed": list(AI_ALLOWED_HOSTS)}
    if not key or not image.startswith("data:image/"):
        return {"ok": False, "error": "missing key or image"}
    body = json.dumps({"model": model, "messages": [{"role": "user", "content": [
        {"type": "text", "text": prompt},
        {"type": "image_url", "image_url": {"url": image[:2 * 1024 * 1024]}}]}]}).encode("utf-8")
    req = urllib.request.Request(endpoint, data=body, headers={
        "Content-Type": "application/json", "Authorization": "Bearer " + key,
        "User-Agent": "WindowsSimulatorAI/8709"})
    try:
        with urllib.request.urlopen(req, timeout=40) as resp:
            payload = json.loads(resp.read(1024 * 1024).decode("utf-8", "replace"))
        text = payload.get("choices", [{}])[0].get("message", {}).get("content", "")
        return {"ok": True, "text": str(text)[:BRIDGE_MAX_BYTES], "model": model, "host": host}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def file_preview(data):
    raw_path = str(data.get("path") or "").strip()
    if not raw_path:
        return {"ok": False, "error": "empty path"}
    path = os.path.realpath(os.path.expanduser(raw_path))
    allowed = _bridge_roots()
    if not any(path == r or path.startswith(r + os.sep) for r in allowed):
        return {"ok": False, "error": "path outside allowed roots", "roots": allowed}
    if not os.path.isfile(path) or os.path.getsize(path) > 8 * 1024 * 1024:
        return {"ok": False, "error": "missing or too large (>8MB)"}
    ext = os.path.splitext(path)[1].lower()
    try:
        if ext in DOC_TEXT_EXT:
            with open(path, "r", encoding="utf-8", errors="replace") as fh:
                return {"ok": True, "path": path, "kind": ext[1:], "text": fh.read(200000)}
        if ext in (".docx", ".pptx", ".ppt"):
            import zipfile
            from xml.etree import ElementTree as ET
            with zipfile.ZipFile(path) as zf:
                names = [n for n in zf.namelist() if n.endswith(".xml") and
                         ("document" in n or "slide" in n or "header" in n or "footer" in n)]
                parts = []
                for n in sorted(names)[:40]:
                    try:
                        root = ET.fromstring(zf.read(n))
                        texts = [e.text or "" for e in root.iter() if e.tag.split("}")[-1] == "t"]
                        if texts:
                            parts.append("[%s]\n%s" % (n, " ".join(texts)))
                    except Exception:
                        continue
            return {"ok": True, "path": path, "kind": ext[1:], "text": "\n\n".join(parts)[:200000] or "(no text found)"}
        if ext in (".doc",):
            # Legacy binary .doc: best-effort printable-string extraction.
            with open(path, "rb") as fh:
                blob = fh.read(2 * 1024 * 1024)
            chunks = re.findall(rb"[\x20-\x7e\xa1-\xff]{6,}", blob)
            text = "\n".join(c.decode("mbcs", "replace") for c in chunks[:400])
            return {"ok": True, "path": path, "kind": "doc", "text": text[:100000] or "(no text found)"}
        return {"ok": False, "error": "unsupported preview type: " + ext}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


# ---------- 26330.9876: phone link / device read / simulated charging ----------
# Device identifiers are replaced by opaque tokens before they reach the browser.
# ADB arguments are restricted to a fixed serial regex and /sdcard/ directory
# whitelist; no arbitrary shell string is ever accepted.
PHONE_SERIAL_RE = re.compile(r"^[A-Za-z0-9_.-]{4,64}$")
PHONE_DIR_WHITELIST = {
    "/sdcard/", "/sdcard/DCIM/", "/sdcard/Download/",
    "/sdcard/Documents/", "/sdcard/Pictures/",
}
PHONE_TEXT_EXT = {".txt", ".md", ".csv", ".json", ".log", ".xml"}
PHONE_TOKENS = {}
PHONE_STATE = {"on": False, "level": 0, "status": "unknown", "events": []}
PHONE_API_COMMANDS = ["phoneScan", "phoneStatus", "phoneFiles", "phoneRead",
                      "phoneCharge", "chargeProbe", "dataSync", "audit9876"]
# 26340.0564: smart pen tokens and a hidden dark-theme state.
PEN_TOKENS = {}
PEN_STATE = {"paired": {}, "ink": [], "events": []}
PEN_API_COMMANDS = ["penScan", "penPair", "penInk", "sslProbe", "http200",
                    "startCompact", "darkOn", "audit0564"]
PHONE_DEMO_FILES = {
    "/sdcard/DCIM/": [{"name": "IMG_0001.jpg", "size": 2841600, "isDir": False},
                      {"name": "IMG_0002.jpg", "size": 3122176, "isDir": False},
                      {"name": "notes.txt", "size": 412, "isDir": False}],
    "/sdcard/Download/": [{"name": "report.csv", "size": 2048, "isDir": False},
                          {"name": "readme.md", "size": 918, "isDir": False},
                          {"name": "setup.apk", "size": 8421376, "isDir": False}],
    "/sdcard/Documents/": [{"name": "meeting.txt", "size": 736, "isDir": False},
                           {"name": "todo.md", "size": 284, "isDir": False},
                           {"name": "contacts.csv", "size": 1560, "isDir": False}],
    "/sdcard/Pictures/": [{"name": "wallpaper.png", "size": 1245184, "isDir": False},
                          {"name": "capture.jpg", "size": 655360, "isDir": False}],
    "/sdcard/": [{"name": "DCIM", "size": 0, "isDir": True},
                 {"name": "Download", "size": 0, "isDir": True},
                 {"name": "Documents", "size": 0, "isDir": True},
                 {"name": "Pictures", "size": 0, "isDir": True}],
}


def _phone_mask(serial):
    s = str(serial or "")
    if len(s) > 8:
        return s[:4] + "****" + s[-4:]
    return s[:2] + "**" if s else ""


def _phone_token(serial):
    key = str(serial or "")
    for token, value in list(PHONE_TOKENS.items()):
        if value == key:
            return token
    import secrets
    token = secrets.token_hex(6)
    PHONE_TOKENS[token] = key
    while len(PHONE_TOKENS) > 64:
        PHONE_TOKENS.pop(next(iter(PHONE_TOKENS)))
    return token


def phone_resolve(token):
    return PHONE_TOKENS.get(str(token or ""), "")


def _adb_path():
    import shutil
    found = shutil.which("adb")
    if found:
        return found
    candidates = [
        os.path.join(os.environ.get("LOCALAPPDATA", ""), "Android", "Sdk", "platform-tools", "adb.exe"),
        os.path.join(os.environ.get("ProgramFiles", ""), "Android", "platform-tools", "adb.exe"),
    ]
    for path in candidates:
        if path and os.path.isfile(path):
            return path
    return ""


def _adb_devices():
    exe = _adb_path()
    if not exe:
        return [], False
    try:
        proc = subprocess.run([exe, "devices"], cwd=WEBROOT, capture_output=True, timeout=12, shell=False)
        text = proc.stdout.decode("utf-8", "replace")
        serials = []
        for line in text.splitlines()[1:]:
            cells = line.split()
            if len(cells) >= 2 and cells[1] == "device" and PHONE_SERIAL_RE.match(cells[0]):
                serials.append(cells[0])
        return serials, True
    except Exception:
        return [], False


def _wmi_phones():
    ps = ("Get-PnpDevice -PresentOnly | Where-Object { $_.Class -in @('AndroidUsbDeviceClass','MTP','WPD') "
          "-or $_.FriendlyName -match 'Phone|Android|iPhone|MTP|Portable Device|ADB Interface' } | "
          "Select-Object -First 40 | ForEach-Object { \"$($_.Status)|$($_.Class)|$($_.FriendlyName)|$($_.InstanceId)\" }")
    devices = []
    try:
        proc = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps],
                              cwd=WEBROOT, capture_output=True, timeout=25, shell=False)
        text = proc.stdout.decode("mbcs", "replace")
    except Exception as exc:
        return devices, str(exc)
    for line in text.splitlines():
        cells = [c.strip() for c in line.strip().split("|")]
        if len(cells) < 4 or not cells[3]:
            continue
        instance = "|".join(cells[3:])[:160]
        token = _phone_token(instance)
        devices.append({"token": token, "name": (cells[2] or "Portable device")[:60],
                        "masked": _phone_mask(instance), "via": "USB",
                        "status": cells[0] or "unknown", "kind": cells[1] or "USB"})
    return devices, ""


def phone_list(data=None):
    usb, wmi_error = _wmi_phones()
    adb_serials, adb_ok = _adb_devices()
    devices = list(usb)
    for serial in adb_serials:
        masked = _phone_mask(serial)
        if any(d.get("masked") == masked for d in devices):
            continue
        devices.append({"token": _phone_token(serial), "name": "ADB Android phone",
                        "masked": masked, "via": "ADB", "status": "device", "kind": "adb"})
    demo_only = not devices
    if demo_only:
        devices.append({"token": _phone_token("demo-phone"), "name": "Demo phone (no device)",
                        "masked": "DEMO****9876", "via": "DEMO", "status": "demo", "kind": "demo"})
    return {"ok": True, "devices": devices[:20], "adb": adb_ok, "demoOnly": demo_only,
            "wmiError": wmi_error, "total": len(devices)}


def phone_status(data):
    token = str(data.get("token") or data.get("serial") or "")
    serial = phone_resolve(token)
    if not serial:
        return {"ok": False, "error": "unknown device token"}
    exe = _adb_path()
    if exe and PHONE_SERIAL_RE.match(serial):
        try:
            proc = subprocess.run([exe, "-s", serial, "shell", "dumpsys", "battery"],
                                  cwd=WEBROOT, capture_output=True, timeout=15, shell=False)
            text = proc.stdout.decode("utf-8", "replace")
            level_match = re.search(r"level:(\d+)", text)
            status_match = re.search(r"status:(\d+)", text)
            plugged_match = re.search(r"plugged:(\d+)", text)
            status_code = int(status_match.group(1)) if status_match else 0
            status = {1: "charging", 2: "discharging", 3: "not-charging", 4: "full"}.get(status_code, "unknown")
            level = int(level_match.group(1)) if level_match else PHONE_STATE["level"]
            PHONE_STATE["level"] = max(0, min(100, level))
            PHONE_STATE["status"] = status
            return {"ok": True, "level": PHONE_STATE["level"], "status": status,
                    "plugged": plugged_match.group(1) if plugged_match else "0",
                    "simulated": False, "source": "adb"}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}
    return {"ok": True, "level": PHONE_STATE["level"], "status": PHONE_STATE["status"],
            "simulated": True, "source": "simulation",
            "note": "ADB is unavailable for this device; showing simulator state only."}


def phone_files(data):
    token = str(data.get("token") or data.get("serial") or "")
    if not phone_resolve(token):
        return {"ok": False, "error": "unknown device token"}
    directory = str(data.get("dir") or "/sdcard/DCIM/")
    if directory not in PHONE_DIR_WHITELIST:
        return {"ok": False, "error": "directory outside /sdcard whitelist",
                "allowed": sorted(PHONE_DIR_WHITELIST)}
    serial = phone_resolve(token)
    exe = _adb_path()
    if not exe or not PHONE_SERIAL_RE.match(serial):
        return {"ok": True, "dir": directory, "demo": True,
                "items": PHONE_DEMO_FILES.get(directory, []),
                "note": "ADB unavailable; sample listing shown, not real phone data."}
    try:
        proc = subprocess.run([exe, "-s", serial, "shell", "ls", "-la", directory],
                              cwd=WEBROOT, capture_output=True, timeout=15, shell=False)
        text = proc.stdout.decode("utf-8", "replace")
        items = []
        for line in text.splitlines()[1:]:
            cells = line.split(None, 7)
            if len(cells) < 8 or not cells[0][:1] in ("-", "d"):
                continue
            name = cells[7].strip()
            if not name or name in (".", "..") or "/" in name:
                continue
            try:
                size = int(cells[4])
            except ValueError:
                size = 0
            items.append({"name": name[:120], "size": size, "isDir": cells[0].startswith("d")})
        return {"ok": True, "dir": directory, "items": items[:80], "demo": False}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def phone_read(data):
    token = str(data.get("token") or data.get("serial") or "")
    if not phone_resolve(token):
        return {"ok": False, "error": "unknown device token"}
    path = str(data.get("path") or "").strip()
    if (not path.startswith("/sdcard/") or ".." in path or "\\" in path or
            ";" in path or "|" in path or "`" in path or "$" in path):
        return {"ok": False, "error": "phone path outside /sdcard or contains shell metacharacters"}
    ext = os.path.splitext(path)[1].lower()
    if ext not in PHONE_TEXT_EXT:
        return {"ok": False, "error": "unsupported phone file type", "allowed": sorted(PHONE_TEXT_EXT)}
    serial = phone_resolve(token)
    exe = _adb_path()
    if not exe or not PHONE_SERIAL_RE.match(serial):
        demo = ("[DEMO] " + path + "\nThis is a sample phone file shown because ADB is unavailable.\n" +
                "No real phone data was read.\n")
        return {"ok": True, "path": path, "text": demo, "bytes": len(demo), "demo": True}
    try:
        proc = subprocess.run([exe, "-s", serial, "shell", "cat", path],
                              cwd=WEBROOT, capture_output=True, timeout=15, shell=False)
        raw = proc.stdout[:65536]
        return {"ok": True, "path": path, "text": raw.decode("utf-8", "replace"),
                "bytes": len(raw), "demo": False}
    except Exception as exc:
        return {"ok": False, "error": str(exc)}


def phone_charge(data):
    token = str(data.get("token") or data.get("serial") or "")
    serial = phone_resolve(token)
    on = bool(data.get("on"))
    PHONE_STATE["on"] = on
    PHONE_STATE["events"].insert(0, {"at": time.time(), "token": token[:12],
                                     "masked": _phone_mask(serial), "on": on})
    PHONE_STATE["events"] = PHONE_STATE["events"][:30]
    return {"ok": True, "on": on, "simulated": True, "source": "simulation",
            "level": PHONE_STATE["level"], "status": PHONE_STATE["status"],
            "note": "Simulator state only; real USB power delivery is never changed."}


# ---------- 26340.0564: smart pen, TLS/HTTP200 probe, hidden dark state ----------
def _wmi_pens():
    ps = ("Get-PnpDevice -PresentOnly | Where-Object { $_.FriendlyName -match "
          "'Pen|Stylus|Wacom|Surface Pen|Digitizer' } | "
          "Select-Object Status,Class,FriendlyName,InstanceId | ConvertTo-Json -Compress")
    try:
        proc = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command", ps],
                              cwd=WEBROOT, capture_output=True, timeout=15, shell=False)
        text = proc.stdout.decode("utf-8", "replace").strip()
        rows = json.loads(text) if text else []
    except Exception as exc:
        return [], str(exc)
    if isinstance(rows, dict):
        rows = [rows]
    devices = []
    for row in rows if isinstance(rows, list) else []:
        if not isinstance(row, dict):
            continue
        instance = str(row.get("InstanceId") or "")
        token = _phone_token(instance)
        PEN_TOKENS[token] = instance
        devices.append({"token": token, "name": str(row.get("FriendlyName") or "Stylus")[:60],
                        "masked": _phone_mask(instance), "via": "WMI",
                        "status": str(row.get("Status") or "unknown"),
                        "kind": str(row.get("Class") or "HID")})
    return devices, ""


def pen_list(data=None):
    pens, err = _wmi_pens()
    demo_only = not pens
    if demo_only:
        token = _phone_token("demo-pen")
        PEN_TOKENS[token] = "demo-pen"
        pens = [{"token": token, "name": "Demo pen (no device)", "masked": "PEN****0564",
                 "via": "DEMO", "status": "demo", "kind": "demo"}]
    return {"ok": True, "devices": pens[:20], "demoOnly": demo_only,
            "wmiError": err, "total": len(pens)}


def pen_pair(data):
    token = str(data.get("token") or data.get("pen") or "")
    if token not in PEN_TOKENS:
        return {"ok": False, "error": "unknown pen token"}
    PEN_STATE["paired"][token] = True
    PEN_STATE["events"].insert(0, {"at": time.time(), "token": token[:12], "on": True})
    PEN_STATE["events"] = PEN_STATE["events"][:30]
    return {"ok": True, "token": token, "paired": True, "simulated": True,
            "note": "Simulator pairing only; no radio or HID state is changed."}


def pen_ink(data):
    token = str(data.get("token") or data.get("pen") or "")
    if token not in PEN_TOKENS:
        return {"ok": False, "error": "unknown pen token"}
    seed = sum(ord(c) for c in token) % 5
    ys = [44, 32, 26, 34, 50, 64, 58, 40, 28, 36, 52, 44]
    points = [{"x": 10 + i * 7, "y": ys[i] + seed} for i in range(len(ys))]
    PEN_STATE["ink"] = points
    return {"ok": True, "token": token, "points": points,
            "simulated": True, "source": "simulation"}


def ssl_handshake(data):
    host = str(data.get("host") or "example.com").strip().lower()
    if host not in BRIDGE_ALLOWED_HOSTS:
        return {"ok": False, "error": "host outside whitelist", "allowed": sorted(BRIDGE_ALLOWED_HOSTS)}
    if str(data.get("port") or "443") != "443":
        return {"ok": False, "error": "only port 443 is allowed"}
    started = time.time()
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection((host, 443), timeout=8) as raw:
            with ctx.wrap_socket(raw, server_hostname=host) as conn:
                cert = conn.getpeercert() or {}
                parts = []
                for rdn in cert.get("subject", ()):
                    for key, value in rdn:
                        parts.append("%s=%s" % (key, value))
                cipher = conn.cipher()
                return {"ok": True, "host": host, "protocol": conn.version(),
                        "cipher": cipher[0] if cipher else "",
                        "subject": ", ".join(parts)[:200],
                        "ms": int((time.time() - started) * 1000), "sent": 0}
    except Exception as exc:
        return {"ok": False, "error": str(exc), "host": host,
                "ms": int((time.time() - started) * 1000)}


def http200(data):
    host = str(data.get("host") or "example.com").strip().lower()
    path = str(data.get("path") or "/")
    if host not in BRIDGE_ALLOWED_HOSTS or path.startswith("//") or \
            ".." in path or re.search(r"%2e", path, re.I) or \
            not re.match(r"^/[A-Za-z0-9/_.?=&%-]{0,120}$", path):
        return {"ok": False, "error": "host or path outside whitelist",
                "allowed": sorted(BRIDGE_ALLOWED_HOSTS)}
    url = "https://" + host + path
    started = time.time()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "W11SIM/0564"})
        with urllib.request.urlopen(req, timeout=10) as resp:
            status = int(getattr(resp, "status", 0) or resp.getcode() or 0)
            chunk = resp.read(4096)
            ctype = resp.headers.get("Content-Type", "")[:120]
        return {"ok": status == 200, "status": status, "bytes": len(chunk),
                "contentType": ctype, "url": url,
                "ms": int((time.time() - started) * 1000)}
    except Exception as exc:
        return {"ok": False, "error": str(exc), "url": url,
                "ms": int((time.time() - started) * 1000)}


# ---------- 26341.8832: Power Tools Edition ----------
# File browsing is read-anywhere-inside-whitelist, write/delete only inside STORE.
V8832_FS_ROOTS = {
    "store": STORE,
    "desktop": os.path.join(os.path.expanduser("~"), "Desktop"),
    "documents": os.path.join(os.path.expanduser("~"), "Documents"),
    "downloads": os.path.join(os.path.expanduser("~"), "Downloads"),
}

def _8832_base(root):
    key = str(root or "store")
    if key not in V8832_FS_ROOTS:
        return None, None
    return key, os.path.realpath(V8832_FS_ROOTS[key])

def _8832_join(base, path):
    rel = str(path or "").replace("\\", "/").strip("/")
    parts = [p for p in rel.split("/") if p]
    if any(p in ("..", ".") or "%2e" in p.lower() for p in parts):
        return None, None
    target = os.path.realpath(os.path.join(base, *parts)) if parts else base
    if target != base and not target.startswith(base + os.sep):
        return None, None
    return target, "/".join(parts)

def fs_roots():
    return {"ok": True, "roots": {k: os.path.isdir(p) for k, p in V8832_FS_ROOTS.items()}}

def fs_list(query):
    root = (query.get("root") or ["store"])[0]
    key, base = _8832_base(root)
    if not base:
        return {"ok": False, "error": "unknown root"}
    target, rel = _8832_join(base, (query.get("path") or [""])[0])
    if not target or not os.path.isdir(target):
        return {"ok": False, "error": "invalid path"}
    items = []
    try:
        names = sorted(os.listdir(target))[:500]
    except OSError as exc:
        return {"ok": False, "error": str(exc)}
    for name in names:
        full = os.path.join(target, name)
        try:
            is_dir = os.path.isdir(full)
            size = 0 if is_dir else os.path.getsize(full)
            ext = os.path.splitext(name)[1].lower()
            kind = "dir" if is_dir else (ext[1:] if ext else "file")
        except OSError:
            continue
        items.append({"name": name[:200], "type": "dir" if is_dir else "file",
                      "size": size, "kind": kind})
    return {"ok": True, "root": key, "path": rel, "items": items}

def fs_read(data):
    _, base = _8832_base(data.get("root"))
    if not base:
        return {"ok": False, "error": "unknown root"}
    target, _ = _8832_join(base, data.get("path"))
    if not target or not os.path.isfile(target):
        return {"ok": False, "error": "not found"}
    if os.path.getsize(target) > MAX_CONTENT:
        return {"ok": False, "error": "too large"}
    with open(target, "r", encoding="utf-8", errors="replace") as fh:
        content = fh.read(MAX_CONTENT)
    return {"ok": True, "name": os.path.basename(target), "content": content}

def fs_write(data):
    _, base = _8832_base("store")
    target, rel = _8832_join(base, data.get("path"))
    if not target or not os.path.isdir(target):
        return {"ok": False, "error": "invalid path"}
    name = safe_name(data.get("name"))
    full = os.path.realpath(os.path.join(target, name))
    if os.path.commonpath([full, base]) != base:
        return {"ok": False, "error": "outside store"}
    content = str(data.get("content") or "")
    if len(content.encode("utf-8")) > MAX_CONTENT:
        return {"ok": False, "error": "too large"}
    with open(full, "w", encoding="utf-8") as fh:
        fh.write(content)
    return {"ok": True, "name": name, "path": (rel + "/" + name if rel else name)}

def fs_delete(data):
    _, base = _8832_base("store")
    target, _ = _8832_join(base, data.get("path"))
    if not target or not os.path.isdir(target):
        return {"ok": False, "error": "invalid path"}
    names = data.get("names")
    if not isinstance(names, list):
        return {"ok": False, "error": "bad names"}
    removed = []
    for raw in names[:50]:
        full = os.path.realpath(os.path.join(target, safe_name(raw)))
        if os.path.commonpath([full, base]) != base or not os.path.isfile(full):
            continue
        try:
            os.remove(full)
            removed.append(os.path.basename(full))
        except OSError:
            pass
    return {"ok": True, "removed": removed}

def sys_stats():
    mem = "unavailable"
    try:
        import ctypes
        class MEMORYSTATUSEX(ctypes.Structure):
            _fields_ = [("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                        ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                        ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                        ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                        ("ullAvailExtendedVirtual", ctypes.c_ulonglong)]
        st = MEMORYSTATUSEX()
        st.dwLength = ctypes.sizeof(MEMORYSTATUSEX)
        ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(st))
        mem = "%d%% used, %.1f GB total" % (st.dwMemoryLoad, st.ullTotalPhys / 1073741824.0)
    except Exception:
        pass
    return {"ok": True, "cpu_count": os.cpu_count(), "memory": mem, "simulated": False}

V8832_BUTLER_RULES = [
    ("open", r"(打开|open|启动)\s*(.*)"),
    ("theme_dark", r"(暗色|暗黑|夜间|dark|阴森)"),
    ("theme_light", r"(亮色|浅色|白天|light)"),
    ("mail", r"(邮件|邮箱|mail|写信)"),
    ("files", r"(文件|目录|资源管理器|files)"),
    ("widgets", r"(小组件|桌面|widget)"),
    ("users", r"(用户|登录|锁屏|user)"),
    ("diagnose", r"(诊断|检查|状态|diagnos|status)"),
    ("settings", r"(设置|settings)")
]
V8832_APP_ALIAS = {
    "邮件": "mailhub", "mail": "mailhub", "邮箱": "mailhub",
    "文件": "fileexplorer8832", "资源管理器": "fileexplorer8832", "files": "fileexplorer8832",
    "小组件": "widgetstudio8832", "桌面": "widgetstudio8832", "widget": "widgetstudio8832",
    "用户": "usersession8832", "锁屏": "usersession8832", "user": "usersession8832",
    "设置": "settings", "settings": "settings", "cmd": "cmd", "终端": "cmd",
    "账号": "accountcenter9513", "高效": "efficiencyhub9513"
}

def ai_butler(data):
    q = str(data.get("q") or "").strip()[:200]
    if not q:
        return {"ok": True, "simulated": True, "intent": "empty", "action": None, "reply": "Say something."}
    for intent, pattern in V8832_BUTLER_RULES:
        m = re.search(pattern, q, re.I)
        if not m:
            continue
        action, target = None, ""
        if intent == "open":
            raw = (m.group(2) or "").strip()
            target = V8832_APP_ALIAS.get(raw) or V8832_APP_ALIAS.get(raw.lower()) or ""
            if target:
                action = {"type": "open", "app": target}
        elif intent in ("mail", "files", "widgets", "users", "settings"):
            target = {"mail": "mailhub", "files": "fileexplorer8832",
                      "widgets": "widgetstudio8832", "users": "usersession8832",
                      "settings": "settings"}[intent]
            action = {"type": "open", "app": target}
        elif intent in ("theme_dark", "theme_light"):
            action = {"type": "theme", "on": intent == "theme_dark"}
        elif intent == "diagnose":
            action = {"type": "diagnose"}
        return {"ok": True, "simulated": True, "intent": intent, "action": action,
                "target": target, "reply": "intent: " + intent + (" -> " + target if target else "")}
    return {"ok": True, "simulated": True, "intent": "chat", "action": None,
            "reply": "Received: " + q}


def dark_get():
    # `on` is the live state (Ctrl+R can flip it off for good); `initial` is a
    # one-shot arming flag fixed at process boot, consumed on first read.
    global DARK_INITIAL_PENDING
    initial = bool(DARK_INITIAL_PENDING)
    DARK_INITIAL_PENDING = False
    return {"ok": True, "on": bool(DARK_STATE), "initial": initial}


def dark_set(data):
    global DARK_STATE, DARK_INITIAL_PENDING
    DARK_STATE = bool(data.get("on"))
    DARK_INITIAL_PENDING = False
    return {"ok": True, "on": DARK_STATE}


def local_tree(data):
    roots = _bridge_roots()
    raw = str((data.get("root") or (roots[0] if roots else "")))
    root = os.path.realpath(raw)
    if root not in roots:
        return {"ok": False, "error": "root outside allowed directories", "roots": roots}
    items = []
    try:
        for name in sorted(os.listdir(root)):
            if name.startswith(".") or name in SEARCH_EXCLUDE:
                continue
            path = os.path.join(root, name)
            items.append({"name": name, "isDir": os.path.isdir(path),
                          "size": 0 if os.path.isdir(path) else os.path.getsize(path)})
    except OSError as exc:
        return {"ok": False, "error": str(exc), "roots": roots}
    return {"ok": True, "root": root, "items": items[:400], "roots": roots}


def local_search(data):
    roots = _bridge_roots()
    raw = str((data.get("root") or (roots[0] if roots else "")))
    root = os.path.realpath(raw)
    if root not in roots:
        return {"ok": False, "error": "root outside allowed directories", "roots": roots}
    q = str(data.get("q") or "").strip().lower()
    mode = str(data.get("mode") or "name")
    if not q:
        return {"ok": False, "error": "empty query"}
    hits, scanned = [], 0
    t0 = time.time()
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in SEARCH_EXCLUDE and not d.startswith(".")]
        for name in files:
            scanned += 1
            if scanned > 6000:
                break
            path = os.path.join(base, name)
            matched = q in name.lower()
            preview = ""
            if not matched and mode == "content" and os.path.splitext(name)[1].lower() in SEARCH_TEXT_EXT:
                try:
                    if os.path.getsize(path) <= 256 * 1024:
                        with open(path, "r", encoding="utf-8", errors="replace") as fh:
                            text = fh.read()
                        idx = text.lower().find(q)
                        if idx >= 0:
                            matched = True
                            preview = text[max(0, idx - 60):idx + 120].replace("\n", " ")
                except OSError:
                    pass
            if matched:
                hits.append({"name": name, "path": path,
                             "size": os.path.getsize(path), "preview": preview})
                if len(hits) >= 60:
                    break
        if len(hits) >= 60 or scanned > 6000:
            break
    return {"ok": True, "root": root, "q": q, "mode": mode,
            "scanned": scanned, "count": len(hits), "hits": hits,
            "ms": round((time.time() - t0) * 1000, 1)}


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".json": "application/json; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass

    def _json(self, obj, code=200):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        url = urllib.parse.urlparse(self.path)
        if url.path == "/api/list":
            files = []
            for name in sorted(os.listdir(STORE)):
                path = os.path.join(STORE, name)
                if os.path.isfile(path):
                    files.append({"name": name, "size": os.path.getsize(path)})
            self._json({"dir": STORE, "files": files})
            return
        if url.path == "/api/load":
            query = urllib.parse.parse_qs(url.query)
            name = safe_name((query.get("name") or [""])[0])
            path = os.path.join(STORE, name)
            if not os.path.isfile(path):
                self._json({"ok": False, "error": "not found", "name": name}, 404)
                return
            with open(path, "r", encoding="utf-8", errors="replace") as fh:
                content = fh.read()
            self._json({"ok": True, "name": name, "content": content, "dir": STORE})
            return
        if url.path == "/api/bridge/status":
            self._json(bridge_status())
            return
        if url.path == "/api/bridge/roots":
            self._json({"ok": True, "roots": _bridge_roots()})
            return
        if url.path == "/api/local/commands":
            self._json({"ok": True, "commands": sorted(LOCAL_COMMANDS),
                        "hosts": sorted(BRIDGE_ALLOWED_HOSTS)})
            return
        if url.path == "/api/wifi/list":
            self._json(wifi_action({"action": "list"}))
            return
        if url.path == "/api/wifi/status":
            self._json(wifi_action({"action": "status"}))
            return
        if url.path == "/api/net/mode":
            self._json({"ok": True, "mode": net_mode_get(), "allowed": list(NET_MODES)})
            return
        if url.path == "/api/phone/list":
            self._json(phone_list())
            return
        if url.path == "/api/phone/commands":
            self._json({"ok": True, "commands": PHONE_API_COMMANDS})
            return
        if url.path == "/api/pen/list":
            self._json(pen_list())
            return
        if url.path == "/api/pen/commands":
            self._json({"ok": True, "commands": PEN_API_COMMANDS})
            return
        if url.path == "/api/ai/mailfill":
            self._json({"ok": True, "simulated": True, "usage": "POST {hint, to}"})
            return
        if url.path == "/api/theme/dark":
            self._json(dark_get())
            return
        if url.path == "/api/fs/roots":
            self._json(fs_roots())
            return
        if url.path == "/api/fs/list":
            self._json(fs_list(urllib.parse.parse_qs(url.query)))
            return
        if url.path == "/api/sys/stats":
            self._json(sys_stats())
            return
        if url.path == "/api/ai/butler":
            self._json({"ok": True, "simulated": True, "usage": "POST {q}"})
            return
        return super().do_GET()

    def do_POST(self):
        url = urllib.parse.urlparse(self.path)
        if url.path in ("/api/mail/send", "/api/mail/test", "/api/mail/inbox"):
            length = int(self.headers.get("Content-Length") or 0)
            if length > MAX_CONTENT:
                self._json({"ok": False, "error": "too large"}, 413)
                return
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self._json({"ok": False, "error": "bad json"}, 400)
                return
            if not isinstance(data, dict):
                self._json({"ok": False, "error": "bad json"}, 400)
                return
            if url.path == "/api/mail/send":
                self._json(mail_send(data))
            elif url.path == "/api/mail/test":
                self._json(mail_test(data))
            else:
                self._json(mail_inbox(data))
            return
        if url.path in ("/api/bridge/request", "/api/local/run",
                        "/api/local/search", "/api/local/tree",
                        "/api/wifi/connect", "/api/wifi/disconnect", "/api/net/mode",
                        "/api/capture/screen", "/api/ai/vision", "/api/file/preview",
                        "/api/phone/status", "/api/phone/files",
                        "/api/phone/read", "/api/phone/charge",
                        "/api/pen/pair", "/api/pen/ink",
                        "/api/net/sslhandshake", "/api/net/http200",
                        "/api/theme/dark", "/api/ai/mailfill",
                        "/api/ai/butler", "/api/fs/read", "/api/fs/write",
                        "/api/fs/delete", "/api/sys/stats"):
            length = int(self.headers.get("Content-Length") or 0)
            if length > MAX_CONTENT:
                self._json({"ok": False, "error": "too large"}, 413)
                return
            try:
                data = json.loads(self.rfile.read(length) or b"{}")
            except Exception:
                self._json({"ok": False, "error": "bad json"}, 400)
                return
            if not isinstance(data, dict):
                self._json({"ok": False, "error": "bad json"}, 400)
                return
            if url.path == "/api/bridge/request":
                result = bridge_request(data)
            elif url.path == "/api/local/run":
                result = local_run(data)
            elif url.path == "/api/local/search":
                result = local_search(data)
            elif url.path == "/api/local/tree":
                result = local_tree(data)
            elif url.path == "/api/wifi/connect":
                result = wifi_action(dict(data, action="connect"))
            elif url.path == "/api/wifi/disconnect":
                result = wifi_action({"action": "disconnect"})
            elif url.path == "/api/net/mode":
                data.setdefault("mode", net_mode_get())
                result = net_mode_set(data.get("mode"))
            elif url.path == "/api/capture/screen":
                result = capture_screen(data)
            elif url.path == "/api/ai/vision":
                result = ai_vision(data)
            elif url.path == "/api/phone/status":
                result = phone_status(data)
            elif url.path == "/api/phone/files":
                result = phone_files(data)
            elif url.path == "/api/phone/read":
                result = phone_read(data)
            elif url.path == "/api/phone/charge":
                result = phone_charge(data)
            elif url.path == "/api/pen/pair":
                result = pen_pair(data)
            elif url.path == "/api/pen/ink":
                result = pen_ink(data)
            elif url.path == "/api/net/sslhandshake":
                result = ssl_handshake(data)
            elif url.path == "/api/net/http200":
                result = http200(data)
            elif url.path == "/api/theme/dark":
                result = dark_set(data)
            elif url.path == "/api/ai/mailfill":
                result = ai_mailfill(data)
            elif url.path == "/api/ai/butler":
                result = ai_butler(data)
            elif url.path == "/api/fs/read":
                result = fs_read(data)
            elif url.path == "/api/fs/write":
                result = fs_write(data)
            elif url.path == "/api/fs/delete":
                result = fs_delete(data)
            elif url.path == "/api/sys/stats":
                result = sys_stats()
            else:
                result = file_preview(data)
            self._json(result)
            return
        if url.path != "/api/save":
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length") or 0)
        try:
            data = json.loads(self.rfile.read(length) or b"{}")
        except Exception:
            self._json({"ok": False, "error": "bad json"}, 400)
            return
        name = safe_name(data.get("name"))
        content = data.get("content")
        if not isinstance(content, str):
            content = json.dumps(content, ensure_ascii=False, indent=2)
        if len(content.encode("utf-8")) > MAX_CONTENT:
            self._json({"ok": False, "error": "too large"}, 413)
            return
        path = os.path.join(STORE, name)
        try:
            with open(path, "w", encoding="utf-8", newline="\n") as fh:
                fh.write(content)
        except OSError as exc:
            self._json({"ok": False, "error": str(exc)}, 500)
            return
        size = len(content.encode("utf-8"))
        print(f"[temp] {path}  {size} bytes")
        self._json({"ok": True, "name": name, "path": path, "dir": STORE, "bytes": size})


try:
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), Handler)
except OSError as exc:
    print(f"启动失败：端口 {PORT} 不可用（{exc}）。")
    print(f"可换端口启动：set W11SIM_PORT=8791 && python serve.py")
    raise SystemExit(1)

with httpd:
    url = f"http://127.0.0.1:{PORT}/index.html"
    print("=" * 72)
    print(f"Windows 11 Setup Simulator __VERSION__ 已启动")
    print(f"请在浏览器打开：{url}")
    print(f"注意：不要访问 http://127.0.0.1（那是 80 端口），必须带 :{PORT}")
    print(f"Temp 目录：{STORE}")
    print("按 Ctrl+C 停止服务")
    print("=" * 72)
    if os.environ.get("W11SIM_NO_BROWSER") != "1":
        try:
            webbrowser.open(url)
        except Exception:
            pass
    httpd.serve_forever()
'''
(OUT / "serve.py").write_text(SERVE_PY.replace("__VERSION__", VERSION), encoding="utf-8")

(OUT / "package.json").write_text(json.dumps({
    "name": "windows-simulator-tester",
    "version": VERSION,
    "private": True,
    "description": f"Windows Simulator Tester {BUILD_ID} — Power Tools Edition: mouse gestures, global search, real-image Paint, Ctrl+C/V/S/Z, version rollback, mini compiler and syntax check",
    "scripts": {"start": "serve -l 8765 ."},
    "devDependencies": {"serve": "^14.2.1"},
}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

BAT = """@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PYTHONUNBUFFERED=1
set W11SIM_NO_BROWSER=1
if /I "%~1"=="--dark" set W11SIM_DARK=1

rem === Find a REAL Python; never trust the Microsoft Store stub in WindowsApps ===
set "PYEXE="
if exist "%LOCALAPPDATA%\\Python\\bin\\python.exe" set "PYEXE=%LOCALAPPDATA%\\Python\\bin\\python.exe"
if not defined PYEXE if exist "%USERPROFILE%\\.workbuddy\\binaries\\python\\versions\\3.13.12\\python.exe" set "PYEXE=%USERPROFILE%\\.workbuddy\\binaries\\python\\versions\\3.13.12\\python.exe"
if not defined PYEXE (
  for /f "delims=" %%P in ('where python 2^>nul ^| findstr /I /V /C:"WindowsApps"') do if not defined PYEXE set "PYEXE=%%P"
)
if not defined PYEXE (
  echo [ERROR] No real Python found. Install Python from python.org, then retry.
  pause
  exit /b 1
)

echo Using Python: %PYEXE%
start "Windows11Sim" /min cmd /c ""%PYEXE%" serve.py > "%~dp0server.log" 2>&1"
echo Server starting in background (minimized window).
echo Open http://127.0.0.1:8765/index.html
echo Do not open http://127.0.0.1 - that is port 80.

rem === Verify the port is really listening before claiming success ===
set /a W11SIM_TRIES=0
:check
ping -n 2 127.0.0.1 >nul
netstat -ano | findstr /C:":8765" | findstr /I /C:"LISTENING" >nul
if not errorlevel 1 goto ok
set /a W11SIM_TRIES+=1
if %W11SIM_TRIES% LSS 10 goto check
echo [ERROR] Server did not start. Read %~dp0server.log for details.
pause
exit /b 1
:ok
echo Server is running. Happy browsing, master.
start "" msedge --app=http://127.0.0.1:8765/index.html
exit /b 0
"""
(OUT / "启动（需本地服务器）.bat").write_text(BAT, encoding="utf-8")

print("工程目录：", OUT)
for f in sorted(OUT.rglob("*")):
    if f.is_file():
        print(f"  {f.relative_to(OUT)}  {f.stat().st_size}B")
