@echo off
cd /d "%~dp0"

set "NPM_CMD="
where npm >nul 2>&1
if %ERRORLEVEL% equ 0 (
  set "NPM_CMD=npm"
) else if exist "C:\Program Files\nodejs\npm.cmd" (
  set "PATH=C:\Program Files\nodejs;%PATH%"
  set "NPM_CMD=C:\Program Files\nodejs\npm.cmd"
)

if "%NPM_CMD%"=="" (
  echo ========================================================
  echo Node.js / npm is NOT installed on this PC yet!
  echo Opening installer from Downloads... please complete setup
  echo and then run .\build-and-run.bat again!
  echo ========================================================
  if exist "%USERPROFILE%\Downloads\node-v22.18.0-x64.msi" (
    start "" "%USERPROFILE%\Downloads\node-v22.18.0-x64.msi"
  )
  pause
  exit /b 1
)

echo [1/3] Building new MysteryRoom Frontend...
cd mysteryroom-frontend
call "%NPM_CMD%" run build
if %ERRORLEVEL% neq 0 (
  echo Frontend build failed!
  pause
  exit /b 1
)

echo [2/3] Copying updated UI to Spring Boot static resources...
cd ..
xcopy /E /Y /I "mysteryroom-frontend\dist\*" "mysteryroom-backend\src\main\resources\static\" >nul

echo [3/3] Starting MysteryRoom Server on http://localhost:8080 ...
cd mysteryroom-backend
call "..\.tools\bin\mvn.cmd" spring-boot:run
