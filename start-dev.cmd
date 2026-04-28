@echo off
setlocal

set "ROOT=%~dp0"

echo Starting backend and frontend...
echo.

start "Backend - BE Project" cmd /k "cd /d "%ROOT%" && .\mvnw.cmd clean package -DskipTests && java -jar target/demo-0.0.1-SNAPSHOT.jar"
start "Frontend - BE Project" cmd /k "cd /d "%ROOT%frontend" && npm run dev"

echo Both services launched in separate terminal windows.
echo Note: Backend still requires MySQL to be running.
