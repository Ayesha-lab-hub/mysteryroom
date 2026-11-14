@echo off
echo ========================================================
echo Starting MysteryRoom Unified Server (Frontend + Backend)
echo ========================================================
echo.
echo Server will run on: http://localhost:8080
echo Press Ctrl+C to stop.
echo.

cd /d "%~dp0mysteryroom-backend"
call "..\.tools\bin\mvn.cmd" spring-boot:run -Dspring-boot.run.profiles=dev
