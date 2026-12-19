r"""Windows 11 Setup Simulator 36.0.26350.2013 — 本地服务器。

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
    print(f"Windows 11 Setup Simulator 36.0.26350.2013 已启动")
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
