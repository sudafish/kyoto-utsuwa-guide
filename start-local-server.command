#!/bin/zsh
cd /Users/jiayulee/Documents/Codex/2026-06-20/1-ai-2 || exit 1
python3 - <<'PY'
import subprocess
import time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

for port in (4173, 4174, 4175, 5173, 8000):
    try:
        server = ThreadingHTTPServer(("localhost", port), SimpleHTTPRequestHandler)
    except OSError:
        continue
    url = f"http://localhost:{port}/"
    print(f"京都器物导览预览已启动: {url}")
    print("关闭这个窗口即可停止预览。")
    time.sleep(0.3)
    subprocess.run(["open", url], check=False)
    server.serve_forever()
    break
else:
    raise SystemExit("没有可用端口，请关闭旧的预览窗口后再试。")
PY
