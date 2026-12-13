<#
.SYNOPSIS
  Run a coding agent against one test/model folder in an isolated staging workspace.

.DESCRIPTION
  Copies task/prompt.md + task/seed/* into a fresh workspace outside the benchmark tree,
  runs the agent there (or opens a shell), then harvests the output back into
  tests/<test>/<model>/output/<run-id>/.

  Without -Docker the agent runs on the host: siblings are absent from the workspace,
  but a hostile agent could still browse to the benchmark folder by absolute path.
  With -Docker only the workspace is mounted, and the container has no network.

.EXAMPLE
  ./runner/run-model.ps1 -Test multi-dimensional-visualization -Model deepseek-v4.1-flash-low

.EXAMPLE
  ./runner/run-model.ps1 -Test multi-dimensional-visualization -Model glm-5.3-max `
    -Docker -Image node:22-bookworm -Command "npx -y opencode-ai run 'Read prompt.md and complete the task'"
#>
param(
  [Parameter(Mandatory=$true)][string]$Test,
  [Parameter(Mandatory=$true)][string]$Model,
  [string]$Command = "",
  [switch]$Docker,
  [string]$Image = "node:22-bookworm",
  [switch]$Keep
)

$ErrorActionPreference = "Stop"
$Root    = Split-Path $PSScriptRoot -Parent
$ModelDir = Join-Path $Root "tests/$Test/$Model"
$TaskDir  = Join-Path $ModelDir "task"

if (-not (Test-Path $TaskDir)) {
  throw "No task folder at $TaskDir"
}

$runId = "$Test--$Model--$(Get-Date -Format 'yyyyMMdd-HHmmss')"
$runRoot = Join-Path $env:LOCALAPPDATA "bench-runs"
$ws = Join-Path $runRoot $runId
New-Item -ItemType Directory -Force -Path $ws | Out-Null

Copy-Item (Join-Path $TaskDir "prompt.md") (Join-Path $ws "prompt.md")
$seed = Join-Path $TaskDir "seed"
if (Test-Path $seed) {
  Get-ChildItem $seed -Force | Where-Object { $_.Name -ne ".gitkeep" } | ForEach-Object {
    Copy-Item $_.FullName $ws -Recurse -Force
  }
}

$meta = [ordered]@{
  test = $Test; model = $Model; runId = $runId
  started = (Get-Date).ToString("o")
  docker = [bool]$Docker; image = $Image; command = $Command
}
$meta | ConvertTo-Json | Set-Content (Join-Path $ws ".bench-run.json") -Encoding utf8

Write-Host ""
Write-Host "  Isolated workspace : $ws" -ForegroundColor Cyan
Write-Host "  Task               : $Test / $Model" -ForegroundColor DarkGray
Write-Host ""

try {
  if ($Docker) {
    if (-not $Command) { throw "Docker mode needs -Command so the container has something to run." }
    docker run --rm --network none -v "${ws}:/work" -w /work $Image sh -lc $Command
    if ($LASTEXITCODE -ne 0) { Write-Warning "Container exited with $LASTEXITCODE" }
  }
  elseif ($Command) {
    Push-Location $ws
    try { & pwsh -NoProfile -Command $Command } finally { Pop-Location }
  }
  else {
    Write-Host "  Opening a shell inside the staged workspace." -ForegroundColor Yellow
    Write-Host "  Launch your coding agent from here; close the shell when finished." -ForegroundColor DarkGray
    $shell = (Get-Command pwsh -ErrorAction SilentlyContinue) ? "pwsh" : "powershell"
    Start-Process $shell -WorkingDirectory $ws -Wait
  }
}
finally {
  $outRoot = Join-Path $ModelDir "output/$runId"
  New-Item -ItemType Directory -Force -Path $outRoot | Out-Null
  Get-ChildItem $ws -Force | Where-Object { $_.Name -notin @(".bench-run.json") } | ForEach-Object {
    Copy-Item $_.FullName $outRoot -Recurse -Force
  }
  $meta["finished"] = (Get-Date).ToString("o")
  $meta | ConvertTo-Json | Set-Content (Join-Path $outRoot "run.json") -Encoding utf8

  Write-Host ""
  Write-Host "  Output harvested   : $outRoot" -ForegroundColor Green
  if (-not $Keep) { Remove-Item $ws -Recurse -Force -ErrorAction SilentlyContinue }
}
