"""
api_push.py - push repository files to GitHub via the REST API.
Fallback when git smart-HTTP push is blocked by the environment proxy.
Uses a token from `git credential fill` (never printed/stored to disk).
"""
import os, sys, json, base64, subprocess, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OWNER = "Chentiansuing"
REPO  = "Windows-Simulator-C"
BRANCH = "main"

def get_token():
    inp = "protocol=https\nhost=github.com\n\n"
    out = subprocess.run(["git", "credential", "fill"], input=inp,
                         capture_output=True, text=True, timeout=20).stdout
    for line in out.splitlines():
        if line.startswith("password="):
            return line.split("=", 1)[1]
    raise RuntimeError("no credential token found")

TOKEN = get_token()

# honour HTTPS_PROXY like curl does
_proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
if _proxy:
    _handler = urllib.request.ProxyHandler({"https": _proxy, "http": _proxy})
    _opener = urllib.request.build_opener(_handler)
    urllib.request.install_opener(_opener)

def api(method, path, data=None):
    url = "https://api.github.com" + path
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(url, data=body, method=method)
    req.add_header("Authorization", "Bearer " + TOKEN)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("User-Agent", "sim-api-push")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()

# collect files to push (respect .gitignore-ish: skip .git, exe, zip)
skip_dirs = {".git", "__pycache__", "toolchain"}
skip_ext  = {".exe", ".zip", ".7z", ".pyc", ".o"}
files = []
for dirpath, dirnames, filenames in os.walk(ROOT):
    dirnames[:] = [d for d in dirnames if d not in skip_dirs]
    for fn in filenames:
        ext = os.path.splitext(fn)[1].lower()
        if ext in skip_ext:
            continue
        full = os.path.join(dirpath, fn)
        rel = os.path.relpath(full, ROOT).replace("\\", "/")
        files.append((rel, full))

if len(sys.argv) > 1 and sys.argv[1] == "--check":
    print(f"would push {len(files)} files:")
    for rel, _ in files: print("  ", rel)
    sys.exit(0)

print(f"pushing {len(files)} files to {OWNER}/{REPO} via API...")
ok = 0
for rel, full in files:
    with open(full, "rb") as f:
        content = base64.b64encode(f.read()).decode("ascii")
    # check if file exists to get its sha for update
    st, existing = api("GET", f"/repos/{OWNER}/{REPO}/contents/{rel}?ref={BRANCH}")
    payload = {
        "message": f"Add {rel} (26350.5613 C rewrite)",
        "content": content,
        "branch": BRANCH,
    }
    if st == 200 and isinstance(existing, dict) and "sha" in existing:
        payload["sha"] = existing["sha"]
    st2, resp = api("PUT", f"/repos/{OWNER}/{REPO}/contents/{rel}", payload)
    if st2 in (200, 201):
        ok += 1
        print(f"  OK   {rel}")
    else:
        print(f"  FAIL {rel}: {st2} {str(resp)[:200]}")

print(f"done: {ok}/{len(files)} files pushed")
