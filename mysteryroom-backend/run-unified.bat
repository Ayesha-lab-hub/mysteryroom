@echo off
cd /d "%~dp0"
call "..\.tools\bin\mvn.cmd" spring-boot:run