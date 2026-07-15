# Auto-commit and push this folder to a NEW GitHub repo (rafiehb555/ehb_2026_4)
# as a second remote called "github", leaving the existing "origin" remote untouched.
#
# Chalayein: RUN-push-to-rafiehb555.bat   ya   powershell -File .\push-to-rafiehb555-ehb_2026_4.ps1
#
# v3: git add ab har top-level folder ke liye ALAG chalta hai (ek folder fail ho to
# baqi phir bhi commit ho jate hain), aur poora error output push-log.txt mein save hota hai.

$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'

Set-Location -LiteralPath $PSScriptRoot
$LogPath = Join-Path $PSScriptRoot 'push-log.txt'
Start-Transcript -LiteralPath $LogPath -Force | Out-Null

Write-Host "===== RUN START: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') =====" -ForegroundColor Magenta

$NewRemoteName = 'github'
$NewRemoteUrl  = 'https://github.com/rafiehb555/ehb_2026_4.git'

# --- 0. Kill any stale git lock files before doing anything ---
Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot '.git') -Filter '*.lock' -ErrorAction SilentlyContinue |
    ForEach-Object {
        Write-Host "[push] Removing stale lock: $($_.FullName)" -ForegroundColor Yellow
        Remove-Item -LiteralPath $_.FullName -Force -ErrorAction SilentlyContinue
    }

if (-not (Test-Path -LiteralPath (Join-Path $PSScriptRoot '.git'))) {
    Write-Host '[push] git init (main)...' -ForegroundColor Cyan
    git init -b main
    if ($LASTEXITCODE -ne 0) {
        git init
        if ($LASTEXITCODE -eq 0) { git branch -M main 2>$null }
    }
}

# --- 1. Flatten nested git repos so their files get tracked instead of skipped as gitlinks ---
Write-Host '[push] Flattening nested git repos (removing embedded .git folders only, files untouched)...' -ForegroundColor Cyan
$nestedGits = @()
foreach ($root in @('ehb-code', 'ehb-repos', 'EHB-V1-001', 'ehb-info\EHB-V1-001')) {
    $rootPath = Join-Path $PSScriptRoot $root
    if (Test-Path -LiteralPath $rootPath) {
        $nestedGits += Get-ChildItem -LiteralPath $rootPath -Recurse -Force -Directory -Filter '.git' -ErrorAction SilentlyContinue
    }
}
Write-Host "[push] Found $($nestedGits.Count) embedded .git folders to remove." -ForegroundColor Cyan
$removed = 0
foreach ($g in $nestedGits) {
    try {
        attrib -r -h -s "$($g.FullName)\*.*" /s /d 2>$null | Out-Null
        Remove-Item -LiteralPath $g.FullName -Recurse -Force -ErrorAction Stop
        $removed++
    } catch {
        Write-Host "  [warn] could not remove $($g.FullName): $($_.Exception.Message)" -ForegroundColor Yellow
    }
}
Write-Host "[push] Removed $removed / $($nestedGits.Count) embedded .git folders." -ForegroundColor Green

# --- 2. Make sure junk/build output is ignored, not committed ---
$gitignorePath = Join-Path $PSScriptRoot '.gitignore'
$ignoreLines = @(
    'node_modules/',
    '**/node_modules/',
    '.next/',
    '**/.next/',
    'dist/',
    '**/dist/',
    'build/',
    '**/build/',
    'out/',
    '**/out/',
    'coverage/',
    '**/coverage/',
    '*.log',
    '*.zip',
    '*.rar',
    '_to_delete/',
    '.env',
    '.env.local'
)
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
if (-not (Test-Path -LiteralPath $gitignorePath)) {
    [System.IO.File]::WriteAllText($gitignorePath, ($ignoreLines -join "`n") + "`n", $utf8NoBom)
    Write-Host '[push] Created .gitignore' -ForegroundColor Green
} else {
    $existing = Get-Content -LiteralPath $gitignorePath -Raw
    $toAdd = $ignoreLines | Where-Object { $existing -notmatch [regex]::Escape($_) }
    if ($toAdd.Count -gt 0) {
        [System.IO.File]::WriteAllText($gitignorePath, $existing.TrimEnd() + "`n" + ($toAdd -join "`n") + "`n", $utf8NoBom)
        Write-Host '[push] Updated .gitignore' -ForegroundColor Green
    }
}

# --- 3. Add/point the "github" remote at the new repo (origin stays untouched) ---
$remoteList = @(git remote 2>$null)
if ($remoteList -contains $NewRemoteName) {
    git remote set-url $NewRemoteName $NewRemoteUrl
} else {
    git remote add $NewRemoteName $NewRemoteUrl
}
Write-Host "[push] $NewRemoteName -> $NewRemoteUrl" -ForegroundColor Green

$branch = git branch --show-current 2>$null
if ([string]::IsNullOrWhiteSpace($branch)) { $branch = 'main' }
Write-Host "[push] Current branch: $branch" -ForegroundColor Cyan

# --- 4. Stage folder-by-folder so one bad path can't block everything ---
$AddErrLog = Join-Path $PSScriptRoot 'push-add-errors.txt'
Remove-Item -LiteralPath $AddErrLog -ErrorAction SilentlyContinue

$topLevelItems = Get-ChildItem -LiteralPath $PSScriptRoot -Force |
    Where-Object { $_.Name -ne '.git' -and $_.Name -ne '_to_delete' }

foreach ($item in $topLevelItems) {
    Write-Host "[push] git add -- `"$($item.Name)`" ..." -ForegroundColor Cyan
    $out = git add -- "$($item.Name)" 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  [error] add failed for $($item.Name), exit code $LASTEXITCODE" -ForegroundColor Red
        Add-Content -LiteralPath $AddErrLog -Value "===== $($item.Name) (exit $LASTEXITCODE) ====="
        Add-Content -LiteralPath $AddErrLog -Value ($out | Out-String)
    }
}

$staged = git diff --cached --name-only 2>$null
$stagedCount = ($staged | Measure-Object -Line).Lines
Write-Host "[push] Files staged for commit: $stagedCount" -ForegroundColor Cyan
if (Test-Path -LiteralPath $AddErrLog) {
    Write-Host "[push] Some folders had add errors - see push-add-errors.txt" -ForegroundColor Yellow
}

git rev-parse --verify HEAD *>$null
$hasHead = ($LASTEXITCODE -eq 0)

if ($stagedCount -eq 0 -and -not $hasHead) {
    Write-Host '[push] Koi commit ya track-able change nahi.' -ForegroundColor Red
    Stop-Transcript | Out-Null
    Write-Host "Log saved to: $LogPath"
    pause
    exit 1
}

if ($stagedCount -gt 0) {
    $msg = 'upload project {0}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
    git commit -m $msg
    if ($LASTEXITCODE -ne 0) {
        Write-Host '[push] commit fail - `git config user.email` / `user.name` check karein.' -ForegroundColor Red
        Stop-Transcript | Out-Null
        Write-Host "Log saved to: $LogPath"
        pause
        exit 1
    }
    Write-Host '[push] Commit created.' -ForegroundColor Green
} else {
    Write-Host '[push] Kuch naya stage nahi hua - working tree already matches last commit. Sirf push karenge.' -ForegroundColor Yellow
}

# --- 5. Fetch/merge if the remote repo already has commits, then push ---
git fetch $NewRemoteName 2>$null
git rev-parse --verify "refs/remotes/$NewRemoteName/$branch" *>$null
if ($LASTEXITCODE -eq 0) {
    git pull $NewRemoteName $branch --no-rebase --allow-unrelated-histories --no-edit 2>$null
}

Write-Host "[push] Running: git push -u $NewRemoteName $branch ..." -ForegroundColor Cyan
git push -u $NewRemoteName $branch
if ($LASTEXITCODE -ne 0) {
    Write-Host '[push] Push fail (GitHub login / network / large file 100MB+ limit ho sakta hai).' -ForegroundColor Red
    Write-Host '[push] Agar login window na khule to: git credential-manager configure  ya  gh auth login  chalayein.' -ForegroundColor Yellow
    Stop-Transcript | Out-Null
    Write-Host "Log saved to: $LogPath"
    pause
    exit 1
}

Write-Host '[push] Done. Repo: https://github.com/rafiehb555/ehb_2026_4' -ForegroundColor Green
Write-Host "===== RUN END: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') =====" -ForegroundColor Magenta
Stop-Transcript | Out-Null
Write-Host "Log saved to: $LogPath"
pause
