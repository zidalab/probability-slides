@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
set "result=1"
pushd "%~dp0" || goto :finish
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 20 ? 0 : 1)" >nul 2>&1
if errorlevel 1 (
    echo 请先双击 install.bat，安装 Node.js 20 或更新版本及项目依赖。
    popd
    goto :finish
)
node.exe "scripts\build.cjs" %*
set "result=%errorlevel%"
if not "%result%"=="0" echo 构建失败。请查看上方提示，修正后再试。
popd
:finish
if not "%PROB_NO_PAUSE%"=="1" pause
exit /b %result%
