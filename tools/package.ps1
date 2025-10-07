<#
Packages DisputeJudge into a clean zip, excluding build artifacts and locked files.

Usage:
  # Full repo (backend + frontend)
  .\tools\package.ps1

  # Frontend only
  .\tools\package.ps1 -FrontendOnly

  # Custom paths
  .\tools\package.ps1 -ProjectRoot "C:\work\disputejudge-mvp" -OutPath "C:\work\dj.zip"
#>

[CmdletBinding()]
param(
  [string]$ProjectRoot,
  [string]$OutPath,
  [switch]$FrontendOnly
)

function Write-Info($msg){ Write-Host "INFO: $msg" -ForegroundColor Cyan }
function Write-Done($msg){ Write-Host "DONE: $msg" -ForegroundColor Green }
function Write-Warn($msg){ Write-Host "WARN: $msg" -ForegroundColor Yellow }

# --- Determine default ProjectRoot even when script is pasted or moved ---
if (-not $ProjectRoot -or $ProjectRoot -eq "") {
  if ($PSCommandPath) {
    # Path to this script file
    $scriptDir = Split-Path $PSCommandPath -Parent
  } elseif ($PSScriptRoot) {
    $scriptDir = $PSScriptRoot
  } else {
    # Fallback: current directory
    $scriptDir = (Get-Location).Path
  }

  # Assume repo root is parent of /tools
  $maybeRoot = (Resolve-Path (Join-Path $scriptDir "..") -ErrorAction SilentlyContinue).Path
  if (-not $maybeRoot) { $maybeRoot = $scriptDir }
  $ProjectRoot = $maybeRoot
}

# Validate ProjectRoot
if (-not (Test-Path (Join-Path $ProjectRoot "backend")) -or -not (Test-Path (Join-Path $ProjectRoot "frontend"))) {
  throw "ProjectRoot does not appear to contain 'backend' and 'frontend': $ProjectRoot"
}

# --- OutPath default ---
$timestamp = Get-Date -Format "yyyyMMdd-HHmm"
if (-not $OutPath -or $OutPath -eq "") {
  $download = Join-Path ([Environment]::GetFolderPath('UserProfile')) "Downloads"
  $name = if ($FrontendOnly) { "disputejudge-frontend-$timestamp.zip" } else { "disputejudge-full-$timestamp.zip" }
  $OutPath = Join-Path $download $name
}

# --- Kill common dev processes to avoid file locks ---
Write-Info "Stopping running dev processes (python/uvicorn/node) if any..."
Get-Process uvicorn -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process python  -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process node    -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# --- Staging folder ---
$staging = Join-Path $env:TEMP ("disputejudge-stage-" + $timestamp)
if (Test-Path $staging) { Remove-Item $staging -Recurse -Force -ErrorAction SilentlyContinue }
New-Item -ItemType Directory -Path $staging | Out-Null

# --- Copy with exclusions (mirror layout, skip heavy/locked stuff) ---
if ($FrontendOnly) {
  $src = Join-Path $ProjectRoot "frontend"
  Write-Info "Staging frontend from: $src"
  robocopy $src $staging /MIR /XD "node_modules" "dist" ".git" ".cache" | Out-Null
} else {
  Write-Info "Staging full project from: $ProjectRoot"
  robocopy $ProjectRoot $staging /MIR `
    /XD ".git" ".venv" "node_modules" "dist" ".cache" ".turbo" ".next" ".pytest_cache" "__pycache__" `
    /XF "*.log" "*.tmp" "uvicorn.exe" | Out-Null
}

# --- Create zip ---
if (Test-Path $OutPath) { Remove-Item $OutPath -Force -ErrorAction SilentlyContinue }
Write-Info "Creating zip: $OutPath"
Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $OutPath -Force

# --- Cleanup ---
Remove-Item $staging -Recurse -Force -ErrorAction SilentlyContinue
Write-Done "Package created at: $OutPath"

Write-Host ""
Write-Host "After unzip:"
if ($FrontendOnly) {
  Write-Host "  frontend> npm install"
  Write-Host "  frontend> npm run dev"
} else {
  Write-Host "  backend> python -m venv .venv; .venv\Scripts\activate; pip install -r requirements.txt; uvicorn app.main:app --reload --port 8000"
  Write-Host "  frontend> npm install; npm run dev"
}
