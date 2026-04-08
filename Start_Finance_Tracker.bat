@echo off
echo Starting Finance Tracker...

cd /d "%~dp0backend"
start "Finance Backend" cmd /k ".\venv\Scripts\activate && python manage.py runserver 0.0.0.0:8000"


cd /d "%~dp0frontend"
start "Finance Frontend" cmd /k "npm run dev"

echo Waiting for servers to start...
timeout /t 4 > nul


start http://localhost:5173

echo.
echo ========================================================
echo Servers are running! 
echo To stop them, simply close the two new terminal windows.
echo ========================================================
pause
