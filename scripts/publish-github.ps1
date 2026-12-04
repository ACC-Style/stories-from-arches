# Creates public acc-style/stories-from-arches and pushes main.
# Requires: gh auth login (one-time)
$ErrorActionPreference = 'Stop'
$env:Path = "C:\Program Files\GitHub CLI;" + $env:Path
Set-Location (Resolve-Path (Join-Path $PSScriptRoot '..'))

gh auth status
gh repo create acc-style/stories-from-arches --public --source=. --remote=origin --push
gh repo view --web
