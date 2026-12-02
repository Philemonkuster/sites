#!/bin/bash
# publish.sh <slug> "<Nom>" "<description courte>"
set -e
cd /home/user/sites
python3 - "$1" "$2" "$3" <<'PY'
import sys, html
slug, name, desc = sys.argv[1:4]
p = "index.html"; s = open(p, encoding="utf-8").read()
if f'href="{slug}/"' not in s:
    li = f'      <li><a href="{slug}/"><b>{html.escape(name)}</b><span>{html.escape(desc)}</span></a></li>\n'
    i = s.index("    <ul>\n") + len("    <ul>\n"); s = s[:i] + li + s[i:]
    open(p, "w", encoding="utf-8").write(s)
PY
git add -A
git commit -q -m "Site : $2

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CdB1pwu2DjK1W6frePsK3k"
for i in 1 2 3 4; do git -c push.negotiate=true push -q origin main 2>/dev/null && break || { git pull -q --rebase origin main; sleep $((i*2)); }; done
echo "https://philemonkuster.github.io/sites/$1/"
