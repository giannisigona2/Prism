@echo off
rem created by prism.macroworks.co.uk
setlocal
powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File "%~dp0setup\Install.ps1"
if errorlevel 1 pause
