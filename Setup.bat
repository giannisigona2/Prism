@echo off
rem created by prism.macroworks.co.uk
setlocal DisableDelayedExpansion
set "PRISM_SETUP=%~dp0PrismFiles\setup\Install.ps1"
cd /d "%SystemRoot%" || exit /b 1
start "Prism setup" powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -Command "try { & $env:PRISM_SETUP } catch { Write-Host $_ -ForegroundColor Red; Read-Host 'Press Enter to close'; exit 1 }"
exit /b %errorlevel%
