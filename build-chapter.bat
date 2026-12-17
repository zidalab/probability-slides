@echo off
setlocal DisableDelayedExpansion
chcp 65001 >nul
pushd "%~dp0" || exit /b 1
echo  [1] 概率论基本概念
echo  [2] 随机变量及其分布
echo  [3] 多维随机变量及其分布
echo  [4] 随机变量的数字特征
echo  [5] 大数定律及中心极限定理
echo  [6] 样本及抽样分布
echo  [7] 参数估计
echo  [A] 第二章复习课    [B] 第三章复习课    [C] 第四章复习课
choice /c 1234567ABCQ /n /m "请选择要构建的课件，按 Q 退出。"
set "target=%errorlevel%"
if %target% geq 11 goto :cancel
if %target% leq 0 goto :cancel
if "%target%"=="8" set "target=chap2-review"
if "%target%"=="9" set "target=chap3-review"
if "%target%"=="10" set "target=chap4-review"
call build.bat %target%
set "result=%errorlevel%"
popd
exit /b %result%
:cancel
popd
exit /b 0
