@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
set "result=1"
pushd "%~dp0" || goto :failed
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 20 ? 0 : 1)" >nul 2>&1
if errorlevel 1 (
    echo 需要 Node.js 20 或更新版本。请先运行 install.bat。
    popd
    goto :failed
)
node.exe "scripts\watch.cjs"
set "result=%errorlevel%"
popd
if "%result%"=="0" exit /b 0
:failed
if not "%PROB_NO_PAUSE%"=="1" pause
exit /b %result%
