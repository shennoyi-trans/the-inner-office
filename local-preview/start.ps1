$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
$nodePath = (Get-Command node.exe -ErrorAction Stop).Source
$vitePath = Join-Path $projectRoot 'node_modules\vite\bin\vite.js'
if (-not (Test-Path -LiteralPath $vitePath)) {
    throw 'Please run npm install in the project directory first.'
}
Push-Location $projectRoot
try {
    & $nodePath $vitePath --host 127.0.0.1 --port 5188 --strictPort
} finally {
    Pop-Location
}
