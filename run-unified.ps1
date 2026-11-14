Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "Starting MysteryRoom Unified Server (Frontend + Backend)" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "Server URL: http://localhost:8080" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop.`n"

Set-Location "$PSScriptRoot\mysteryroom-backend"
& "..\.tools\bin\mvn.cmd" spring-boot:run -Dspring-boot.run.profiles=dev
