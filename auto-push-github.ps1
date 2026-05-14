# Auto-commit and push this folder to GitHub.
# Chalayein: RUN-auto-push-to-github.bat   ya   powershell -File .\auto-push-github.ps1

if ($PSVersionTable.PSVersion.Major -ge 7) {
    $PSNativeCommandUseErrorActionPreference = $false
}
$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'

$GitHubUrl = 'https://github.com/EHBuser/EHB.git'
Set-Location -LiteralPath $PSScriptRoot

if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.git'))) {
    Write-Host '[auto-push] git init (main)...' -ForegroundColor Cyan
    git init -b main
    if ($LASTEXITCODE -ne 0) {
        git init
        if ($LASTEXITCODE -eq 0) { git branch -M main 2>$null }
    }
}

$remoteList = @(git remote 2>$null)
$hasOrigin = $remoteList -contains 'origin'
if ($hasOrigin) {
    git remote set-url origin $GitHubUrl
} else {
    git remote add origin $GitHubUrl
}
Write-Host "[auto-push] origin -> $GitHubUrl" -ForegroundColor Green

git fetch origin 2>$null
$branch = git branch --show-current 2>$null
if ([string]::IsNullOrWhiteSpace($branch)) { $branch = 'main' }

git rev-parse --verify "refs/remotes/origin/$branch" *>$null
if ($LASTEXITCODE -eq 0) {
    git pull origin $branch --rebase --autostash 2>$null
    if ($LASTEXITCODE -ne 0) {
        Write-Host '[auto-push] rebase fail — merge pull...' -ForegroundColor Yellow
        git pull origin $branch --no-rebase --allow-unrelated-histories --no-edit
    }
}

$porcelain = git status --porcelain 2>$null
git rev-parse --verify HEAD *>$null
$hasHead = ($LASTEXITCODE -eq 0)

if ([string]::IsNullOrWhiteSpace($porcelain) -and -not $hasHead) {
    Write-Host '[auto-push] Koi commit ya track-able change nahi.' -ForegroundColor Red
    exit 1
}

if (-not [string]::IsNullOrWhiteSpace($porcelain)) {
    git add -A
    git diff --cached --quiet
    if ($LASTEXITCODE -eq 0) {
        Write-Host '[auto-push] Kuch stage nahi hua (submodule / skip) — commit skip.' -ForegroundColor Yellow
    } else {
        $msg = 'auto sync {0}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
        git commit -m $msg
        if ($LASTEXITCODE -ne 0) {
            Write-Host '[auto-push] commit fail — `git config user.email` / `user.name` check karein.' -ForegroundColor Red
            exit 1
        }
    }
} else {
    Write-Host '[auto-push] Working tree clean — sirf push.' -ForegroundColor Yellow
}

git push -u origin $branch
if ($LASTEXITCODE -ne 0) {
    Write-Host '[auto-push] Push fail (login / network / large file).' -ForegroundColor Red
    exit 1
}

Write-Host '[auto-push] Done.' -ForegroundColor Green
