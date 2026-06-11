param(
  [string]$Message = "sync photolearn library"
)

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Site = Join-Path $Root "site"

Set-Location $Site

if (-not (Test-Path "node_modules")) {
  npm.cmd install
}

npm.cmd run build:index
npm.cmd run build

Set-Location $Root

$gitExists = $false
try {
  git rev-parse --is-inside-work-tree *> $null
  $gitExists = $true
} catch {
  $gitExists = $false
}

if ($gitExists) {
  git add .

  $changes = git status --short
  if ($changes) {
    git commit -m $Message
  }

  $remote = git remote
  if ($remote) {
    git push
  } else {
    Write-Host "No git remote configured. Build finished locally; add a GitHub remote before pushing."
  }
} else {
  Write-Host "Not a git repository. Build finished locally; run git init and add a GitHub remote when ready."
}
