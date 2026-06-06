#!/usr/bin/env python3
import os
import signal
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parent
PID_FILE = ROOT / "output" / "server.pid"


def main():
    if not PID_FILE.exists():
        print("not running")
        return
    try:
        pid = int(PID_FILE.read_text().strip())
    except ValueError:
        PID_FILE.unlink(missing_ok=True)
        print("removed invalid pid file")
        return
    try:
        os.kill(pid, signal.SIGTERM)
    except ProcessLookupError:
        PID_FILE.unlink(missing_ok=True)
        print("not running")
        return
    for _ in range(20):
        try:
            os.kill(pid, 0)
        except ProcessLookupError:
            PID_FILE.unlink(missing_ok=True)
            print("stopped")
            return
        time.sleep(0.1)
    print(f"sent SIGTERM to pid={pid}")


if __name__ == "__main__":
    main()
