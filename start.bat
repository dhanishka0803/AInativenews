@echo off
echo Starting ET Native News Platform...
echo.
echo Starting Backend on port 5000...
start cmd /k "cd backend && node server.js"
timeout /t 2 /nobreak >nul
echo Starting Frontend on port 5173...
start cmd /k "cd frontend && npm run dev"
echo.
echo Platform starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
pause
