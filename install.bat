@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
pushd "%~dp0" || exit /b 1
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File ".\scripts\install-windows.ps1"
set "result=%errorlevel%"
popd
if not "%result%"=="0" echo 安装未完成。请查看上方提示，处理后重新运行 install.bat。
if not "%PROB_NO_PAUSE%"=="1" pause
exit /b %result%
