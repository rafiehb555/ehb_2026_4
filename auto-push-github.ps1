# Auto-commit and push this folder to GitHub (run from repo root or via RUN-auto-push-to-github.bat).
# Pehli dafa: git init + remote. Har run: add, commit (agar changes hon), push.

$ErrorActionPreference = 'Stop'
$GitHubUrl = 'https://github.com/EHBuser/EHB.git'

Set-Location -LiteralPath $PSScriptRoot

function Test-GitRepo {
    Test-Path -LiteralPath (Join-Path $PSScriptRoot '.git')
}

if (-not (Test-GitRepo)) {
    Write-Host '[auto-push] Git repo nahi mili — `git init` ho raha hai (branch: main)...' -ForegroundColor Cyan
    git init -b main
    if ($LASTEXITCODE -ne 0) {
        git init
        if ($LASTEXITCODE -eq 0) { git branch -M main 2>$null }
    }
}

$hasOrigin = $false
try {
    git remote get-url origin 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) { $hasOrigin = $true }
} catch { $hasOrigin = $false }

if ($hasOrigin) {
    git remote set-url origin $GitHubUrl
    Write-Host "[auto-push] Remote `origin` set to: $GitHubUrl" -ForegroundColor Green
} else {
    git remote add origin $GitHubUrl
    Write-Host "[auto-push] Remote `origin` add kiya: $GitHubUrl" -ForegroundColor Green
}

$porcelain = git status --porcelain
$hasHead = $true
git rev-parse --verify HEAD *>$null
if ($LASTEXITCODE -ne 0) { $hasHead = $false }

if ([string]::IsNullOrWhiteSpace($porcelain) -and -not $hasHead) {
    Write-Host '[auto-push] Abhi koi commit nahi bana aur koi track hone wala change bhi nahi — pehle folder mein content add karein.' -ForegroundColor Red
    exit 1
}

if ([string]::IsNullOrWhiteSpace($porcelain)) {
    Write-Host '[auto-push] Koi naye changes nahi — commit skip. Sirf push try kar raha hoon...' -ForegroundColor Yellow
} else {
    git add -A
    $msg = 'auto sync {0}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
    git commit -m $msg
    if ($LASTEXITCODE -ne 0) {
        Write-Host '[auto-push] `git commit` fail — shayad user.name / user.email set nahi.' -ForegroundColor Red
        Write-Host '  Run: git config user.email "you@example.com"; git config user.name "Your Name"' -ForegroundColor Red
        exit 1
    }
}

$branch = git branch --show-current 2>$null
if (-not $branch) { $branch = 'main' }

git push -u origin $branch
if ($LASTEXITCODE -ne 0) {
    Write-Host '[auto-push] Push fail. Agar GitHub pe pehle se files hon to pehle pull karein:' -ForegroundColor Red
    Write-Host "  git pull origin $branch --rebase --allow-unrelated-histories" -ForegroundColor Red
    Write-Host '  Phir dubara yeh script chalayein.' -ForegroundColor Red
    exit 1
}

Write-Host '[auto-push] Done — GitHub par push ho gaya.' -ForegroundColor Green
