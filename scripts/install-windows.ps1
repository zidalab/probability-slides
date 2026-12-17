#requires -Version 5.1
$ErrorActionPreference = 'Stop'

# 更新版本时，同时替换 https://nodejs.org/en/blog/release/v24.24.0 中的两项 MSI 校验值。
$nodeRelease = '24.24.0'
$checksums = @{
    x64   = '50f26ad6f4edf20c2e85800d344addc9c8173b174c2920cb926d4514282622c6'
    arm64 = '6d67440dbbfd65f23cb5c6a59f55b4ae36c9b224dcc79d32e7f9b2ef8267aff4'
}
$manualSetup = '可从 https://nodejs.org/ 下载 Node.js LTS 安装程序，保留 npm 和 Add to PATH 选项。'

function Test-NodeEnvironment {
    $node = Get-Command node.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $node) { return $false }
    $version = & $node.Source --version
    if ($LASTEXITCODE -ne 0 -or $version -notmatch '^v(\d+)\.' -or [int]$Matches[1] -lt 20) {
        return $false
    }
    $npm = Get-Command npm.cmd -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $npm) { throw "已找到 Node.js $version，但缺少 npm。$manualSetup" }
    $repair = "npm 无法运行，请先修复 Node.js 安装。$manualSetup"
    try { $npmVersion = & $npm.Source --version } catch { throw $repair }
    if ($LASTEXITCODE -ne 0 -or "$npmVersion" -notmatch '^\d+\.\d+\.\d+') { throw $repair }
    Write-Host "已找到 Node.js $version 和 npm $npmVersion。"
    return $true
}

function Install-NodeLts {
    $arch = $env:PROCESSOR_ARCHITEW6432
    if (-not $arch) { $arch = $env:PROCESSOR_ARCHITECTURE }
    switch ($arch) {
        AMD64 { $target = 'x64' }
        ARM64 { $target = 'arm64' }
        default { throw "此安装程序仅支持 Windows x64 和 ARM64。$manualSetup" }
    }

    $url = "https://nodejs.org/dist/v$nodeRelease/node-v$nodeRelease-$target.msi"
    $msi = Join-Path ([IO.Path]::GetTempPath()) ("node-" + [guid]::NewGuid() + '.msi')
    try {
        Write-Host "需要 Node.js 20 或更新版本。正在下载官方 Node.js $nodeRelease LTS ($target) 安装程序。"
        Write-Host $url
        $ProgressPreference = 'SilentlyContinue'
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        try {
            Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $msi -TimeoutSec 300
        } catch {
            throw "下载失败，请检查网络。$manualSetup $($_.Exception.Message)"
        }
        if ((Get-FileHash -LiteralPath $msi -Algorithm SHA256).Hash -ne $checksums[$target]) {
            throw "安装包 SHA-256 校验失败，已停止安装。$manualSetup"
        }

        Write-Host '校验通过。请在安装向导中保留 npm 和 Add to PATH 选项，无需勾选额外开发工具。'
        $options = '/i', ('"{0}"' -f $msi), '/norestart'
        $process = Start-Process -FilePath "$env:SystemRoot\System32\msiexec.exe" -Wait -PassThru -ArgumentList $options
        switch ($process.ExitCode) {
            0    { Write-Host 'Node.js 已安装。' }
            1602 { throw '您已取消 Node.js 安装。' }
            3010 { throw 'Node.js 已安装，请重启电脑后再运行 install.bat。' }
            default { throw "Node.js 安装失败，Windows 返回代码 $($process.ExitCode)。$manualSetup" }
        }
    } finally {
        if (Test-Path -LiteralPath $msi) { Remove-Item -LiteralPath $msi -ErrorAction SilentlyContinue }
    }

    # 安装向导已更新系统 PATH，仅在当前进程重新读取，避免再次写入注册表。
    $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
        [Environment]::GetEnvironmentVariable('Path', 'User') + ';' + $env:Path
}

try {
    Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
    foreach ($file in 'package.json', 'package-lock.json', 'scripts\build.cjs', 'content') {
        if (-not (Test-Path -LiteralPath $file)) { throw "缺少 $file，请完整解压项目后再运行 install.bat。" }
    }
    Write-Host '[1/3] 检查 Node.js 和 npm'
    if (-not (Test-NodeEnvironment)) {
        Install-NodeLts
        if (-not (Test-NodeEnvironment)) { throw "仍未找到可用的 Node.js，请检查 PATH。$manualSetup" }
    }

    Write-Host '[2/3] 根据 package-lock.json 安装构建依赖'
    & npm.cmd ci --omit=dev --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw 'npm 安装依赖失败，请检查网络和项目目录写入权限。' }

    Write-Host '[3/3] 构建全部课件'
    & node.exe scripts\build.cjs
    if ($LASTEXITCODE -ne 0) { throw '构建失败，请根据上方提示修正源文件，再运行 build.bat。' }
    Write-Host "安装和构建完成。请打开 $PWD\dist 查看课件。"
    Write-Host '以后修改 content 中的文件后，双击 build.bat 即可重新构建。'
} catch {
    Write-Host "错误：$($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
