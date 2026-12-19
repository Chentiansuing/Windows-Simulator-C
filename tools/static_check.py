"""
static_check.py - lightweight lexical sanity check for the C sources.
Checks: balanced braces/parens/brackets (outside strings/comments),
terminated strings/chars, and that every app_open_* in sim.h has a definition.
This is NOT a compiler; it only catches common editing mistakes.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC  = os.path.join(ROOT, "src")
INC  = os.path.join(ROOT, "include")

def strip_comments_and_strings(text):
    out = []
    i, n = 0, len(text)
    state = "code"   # code, line_comment, block_comment, str, char
    while i < n:
        c = text[i]
        nx = text[i+1] if i+1 < n else ""
        if state == "code":
            if c == "/" and nx == "/":
                state = "line_comment"; out.append("  "); i += 2; continue
            if c == "/" and nx == "*":
                state = "block_comment"; out.append("  "); i += 2; continue
            if c == '"':
                state = "str"; out.append(" "); i += 1; continue
            if c == "'":
                state = "char"; out.append(" "); i += 1; continue
            out.append(c); i += 1
        elif state == "line_comment":
            if c == "\n": state = "code"; out.append("\n")
            else: out.append(" ")
            i += 1
        elif state == "block_comment":
            if c == "*" and nx == "/":
                state = "code"; out.append("  "); i += 2; continue
            out.append("\n" if c == "\n" else " "); i += 1
        elif state in ("str", "char"):
            end = '"' if state == "str" else "'"
            if c == "\\":
                out.append("  "); i += 2; continue
            if c == end:
                state = "code"; out.append(" "); i += 1; continue
            out.append("\n" if c == "\n" else " "); i += 1
    return "".join(out), state

errors = []
for fn in sorted(os.listdir(SRC)):
    if not fn.endswith(".c"):
        continue
    path = os.path.join(SRC, fn)
    text = open(path, "r", encoding="utf-8", errors="replace").read()
    clean, endstate = strip_comments_and_strings(text)
    if endstate not in ("code", "line_comment"):
        errors.append(f"{fn}: unterminated string/char/block-comment at EOF (state={endstate})")
    stack = []
    pairs = {')':'(', ']':'[', '}':'{'}
    for idx, ch in enumerate(clean):
        if ch in "([{": stack.append((ch, idx))
        elif ch in ")]}":
            if not stack or stack[-1][0] != pairs[ch]:
                line = clean[:idx].count("\n") + 1
                errors.append(f"{fn}:{line}: unmatched closing '{ch}'")
                break
            stack.pop()
    if stack:
        ch, idx = stack[-1]
        line = clean[:idx].count("\n") + 1
        errors.append(f"{fn}:{line}: unclosed '{ch}'")

# check every declared app_open_* has a definition somewhere
header = open(os.path.join(INC, "sim.h"), "r", encoding="utf-8").read()
declared = set(re.findall(r'void\s+(app_open_\w+)\s*\(void\);', header))
allc = "".join(open(os.path.join(SRC, f), "r", encoding="utf-8", errors="replace").read()
               for f in os.listdir(SRC) if f.endswith(".c"))
defined = set(re.findall(r'void\s+(app_open_\w+)\s*\(void\)', allc))
missing = declared - defined
for name in sorted(missing):
    errors.append(f"app opener declared but not defined: {name}")

if errors:
    print("STATIC CHECK FAILED:")
    for e in errors: print("  -", e)
    sys.exit(1)
else:
    print(f"STATIC CHECK OK: {len([f for f in os.listdir(SRC) if f.endswith('.c')])} C files, "
          f"{len(declared)} app openers, balanced delimiters.")
