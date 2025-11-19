
<#
PowerShell script: build_local_llm.ps1
- Downloads llama.cpp, builds it (requires Visual Studio Build Tools or mingw)
- Downloads a sample GGML model (user must accept license)
- Creates a small wrapper script named local-llm that will call the built binary

USAGE (as Administrator or developer shell):
1) Open PowerShell in this project folder.
2) Run: .\build_local_llm.ps1
Note: This script attempts to automate, but environment differences may require manual steps.
#>

$ErrorActionPreference = "Stop"

Write-Host "Starting local LLM helper..."

# Create tools dir
$tools = Join-Path $PSScriptRoot "tools"
New-Item -Path $tools -ItemType Directory -Force | Out-Null

# Download llama.cpp
$llamaDir = Join-Path $tools "llama.cpp"
if (-not (Test-Path $llamaDir)) {
    Write-Host "Cloning llama.cpp (requires git)..."
    git clone https://github.com/ggerganov/llama.cpp.git $llamaDir
} else {
    Write-Host "llama.cpp already present."
}

# Build (Windows, using MSYS/mingw or Visual Studio)
Push-Location $llamaDir
if (Test-Path "Makefile") {
    Write-Host "Building llama.cpp (make)..."
    & mingw32-make
} else {
    Write-Host "Attempting cmake build..."
    if (-not (Test-Path "build")) { New-Item -ItemType Directory -Path build | Out-Null }
    Push-Location build
    & cmake .. 
    & cmake --build . --config Release
    Pop-Location
}
Pop-Location

# Download a small GGML model (user must verify license)
$modelDir = Join-Path $tools "models"
New-Item -ItemType Directory -Path $modelDir -Force | Out-Null

$sampleModelUrl = "https://example.com/path/to/sample.ggml"  # <-- USER MUST REPLACE WITH ACTUAL MODEL URL
$destModel = Join-Path $modelDir "model.ggml"
Write-Host "NOTE: Please replace sampleModelUrl in this script with a valid GGML model download URL (models are large)."
Write-Host "Creating placeholder for model at: $destModel"
New-Item -Path $destModel -ItemType File -Force | Out-Null

# Create wrapper local-llm script
$wrapper = Join-Path $PSScriptRoot "local-llm"
$wrapperExe = Join-Path $PSScriptRoot "local-llm.exe"
$binPath = Join-Path $llamaDir "main"

Write-Host "Creating wrapper script local-llm (calls llama.cpp binary)..."
$scriptContent = @"
#!/bin/bash
# simple wrapper to call llama.cpp main with prompt file
if [ "\$1" = "--prompt" ]; then
  PROMPT="\$2"
  echo "\$PROMPT" | $binPath -m $destModel -p -
else
  echo "Usage: local-llm --prompt \"your prompt\""
fi
"@

Set-Content -Path $wrapper -Value $scriptContent -Force
# make executable bit (for environments that support it)
icacls $wrapper /grant Everyone:RX

Write-Host "Done. Review the script and replace the sample model URL with a real model download link before running a model."
