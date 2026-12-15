import os
import signal
import subprocess
import sys
import time
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
WEBSITE_DIR = ROOT_DIR / "website"


def main() -> None:
    backend_cmd = [
        sys.executable,
        "-m",
        "uvicorn",
        "main:app",
        "--reload",
        "--reload-include",
        ".env",
        "--reload-exclude",
        "website",
        "--host",
        "0.0.0.0",
        "--port",
        "8000",
    ]
    npm_exe = "npm.cmd" if os.name == "nt" else "npm"
    frontend_cmd = [npm_exe, "run", "dev", "--", "--host", "127.0.0.1", "--port", "5173"]

    print("Starting CyberSecure Backend (http://localhost:8000) with .py & .env auto-reload...")
    backend_proc = subprocess.Popen(backend_cmd, cwd=str(ROOT_DIR))

    print("Starting CyberSecure Frontend (http://127.0.0.1:5173) with Vite HMR...")
    frontend_proc = subprocess.Popen(frontend_cmd, cwd=str(WEBSITE_DIR))

    def shutdown(*_args) -> None:
        print("\nShutting down CyberSecure dev servers...")
        for proc in (frontend_proc, backend_proc):
            if proc.poll() is None:
                proc.terminate()
        for proc in (frontend_proc, backend_proc):
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
        sys.exit(0)

    signal.signal(signal.SIGINT, shutdown)
    if hasattr(signal, "SIGTERM"):
        signal.signal(signal.SIGTERM, shutdown)

    try:
        while True:
            if backend_proc.poll() is not None or frontend_proc.poll() is not None:
                break
            time.sleep(0.5)
    except KeyboardInterrupt:
        shutdown()
    finally:
        shutdown()


if __name__ == "__main__":
    main()
