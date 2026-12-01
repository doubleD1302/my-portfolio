# Renders scripts/og-image.html to public/images/og-preview.png (1200x630) with headless Edge or Chrome.
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $PSScriptRoot 'og-image.html'
$output = Join-Path $root 'public\images\og-preview.png'

$browsers = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
)
$browser = $browsers | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Edge or Chrome is required to render the image.' }

$profileDir = Join-Path ([System.IO.Path]::GetTempPath()) 'og-render-profile'
& $browser --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
  --user-data-dir="$profileDir" --window-size=1200,630 --virtual-time-budget=5000 `
  --screenshot="$output" ([System.Uri]$source).AbsoluteUri | Out-Null

Write-Host "Saved $output"
