#!/usr/bin/env python3
import os
import signal
import socket
import subprocess
import sys
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parent
PID_FILE = ROOT / "output" / "server.pid"
LOG_FILE = ROOT / "output" / "server.log"
PORT = int(os.environ.get("PORT", "8765"))


def is_port_open():
    with socket.socket() as sock:
        sock.settimeout(0.2)
        return sock.connect_ex(("127.0.0.1", PORT)) == 0


def process_alive(pid):
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def main():
    (ROOT / "output").mkdir(exist_ok=True)
    if PID_FILE.exists():
        try:
            pid = int(PID_FILE.read_text().strip())
        except ValueError:
            pid = 0
        if pid and process_alive(pid) and is_port_open():
            print(f"already running: http://127.0.0.1:{PORT}/ pid={pid}")
            return
        PID_FILE.unlink(missing_ok=True)

    log = LOG_FILE.open("ab", buffering=0)
    proc = subprocess.Popen(
        [sys.executable, str(ROOT / "server.py")],
        cwd=str(ROOT),
        stdin=subprocess.DEVNULL,
        stdout=log,
        stderr=log,
        start_new_session=True,
    )
    PID_FILE.write_text(str(proc.pid) + "\n")
    for _ in range(30):
        if proc.poll() is not None:
            raise SystemExit(f"server exited early with code {proc.returncode}; see {LOG_FILE}")
        if is_port_open():
            print(f"started: http://127.0.0.1:{PORT}/ pid={proc.pid}")
            return
        time.sleep(0.1)
    raise SystemExit(f"server did not open port {PORT}; see {LOG_FILE}")


if __name__ == "__main__":
    main()
