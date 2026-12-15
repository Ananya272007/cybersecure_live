@echo off
cd /d "d:\Cyber_rights"
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://127.0.0.1:5173/"
python run_dev.py
pause
