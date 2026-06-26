@echo off
setlocal

set "ROOT=%~dp0"
cd /d "%ROOT%"

start "Classroom API" cmd /k "cd /d "%ROOT%ClassroomApi" && dotnet run"
start "Angular Frontend" cmd /k "cd /d "%ROOT%" && npm start -- --port 4201"

echo.
echo Starting Classroom AI locally...
echo API: http://localhost:5180/api/classroom
echo Frontend: http://localhost:4201/
echo.
pause
