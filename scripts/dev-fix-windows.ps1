# Beendet Prozesse auf Port 3000, löscht .next und startet Next Dev sauber.
# Projektroot:  powershell -ExecutionPolicy Bypass -File scripts/dev-fix-windows.ps1
# Anderen Port:  $env:PORT=3001; powershell ...  (oder npm run dev:alt)

$ErrorActionPreference = 'Stop'
$port = if ($env:PORT) { [int]$env:PORT } else { 3000 }
Set-Location $PSScriptRoot\..

function Get-ProcessCommandLine([int]$ProcessId) {
  try {
    (Get-CimInstance Win32_Process -Filter "ProcessId=$ProcessId" -ErrorAction Stop).CommandLine
  } catch {
    '(CommandLine nicht lesbar)'
  }
}

function Get-PidsOnPort([int]$LocalPort) {
  $set = [System.Collections.Generic.HashSet[int]]::new()
  try {
    Get-NetTCPConnection -LocalPort $LocalPort -ErrorAction SilentlyContinue | ForEach-Object {
      if ($_.OwningProcess -and $_.OwningProcess -ne 0) { [void]$set.Add($_.OwningProcess) }
    }
  } catch { }
  if ($set.Count -eq 0) {
    # Fallback ohne Get-NetTCPConnection (z. B. ältere Windows / Rechte)
    try {
      netstat -ano | ForEach-Object {
        if ($_ -match ":$LocalPort\s+\S+\s+\S+\s+(\d+)") {
          $ownPid = [int]$Matches[1]
          if ($ownPid -gt 0) { [void]$set.Add($ownPid) }
        }
      }
    } catch { }
  }
  return @($set)
}

Write-Host "==> Port $port - wer lauscht?" -ForegroundColor Cyan
$pids = Get-PidsOnPort $port
if ($pids.Count -eq 0) {
  Write-Host "    (kein Prozess gefunden - Port evtl. schon frei)" -ForegroundColor DarkGray
} else {
  foreach ($procId in $pids) {
    try {
      $p = Get-Process -Id $procId -ErrorAction SilentlyContinue
      if ($p) {
        $path = try { $p.Path } catch { '(unbekannt)' }
        $cmd = Get-ProcessCommandLine $procId
        Write-Host "    PID $procId  $($p.ProcessName)  $path" -ForegroundColor Yellow
        if ($cmd -and $cmd -ne '(CommandLine nicht lesbar)') {
          Write-Host "    Cmd: $cmd" -ForegroundColor DarkYellow
        }
        Write-Host "==> Beende PID $procId ..." -ForegroundColor Yellow
        Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
      }
    } catch { }
  }
  Start-Sleep -Milliseconds 600
}

if (Test-Path .next) {
  Write-Host '==> Entferne .next ...' -ForegroundColor Cyan
  try {
    Remove-Item -Recurse -Force .next
  } catch {
    Write-Host '    WARNUNG: .next konnte nicht gelöscht werden (Datei offen / AV-Scan?).' -ForegroundColor Red
    Write-Host '    Editor/Cursor schließen oder Ordner portfolio-website\.next manuell löschen, dann erneut.' -ForegroundColor Red
    throw
  }
}

Write-Host "==> Starte: npx next dev -p $port" -ForegroundColor Green
Write-Host "    Health-Check:  http://localhost:$port/api/health  (soll JSON mit ok:true liefern)" -ForegroundColor DarkGray
Write-Host "    Admin-Login:  http://localhost:$port/admin/login" -ForegroundColor DarkGray
npx next dev -p $port
