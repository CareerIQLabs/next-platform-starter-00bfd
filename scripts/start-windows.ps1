$ErrorActionPreference = 'Stop'

if (!(Test-Path '.env')) {
  Copy-Item '.env.example' '.env'
  Write-Host 'Created .env from .env.example'
}

npm install

Start-Process powershell -ArgumentList '-NoExit','-Command','cd "$PWD"; $env:API_PORT=4101; npm run -w @apps/api start'
Start-Process powershell -ArgumentList '-NoExit','-Command','cd "$PWD"; npm run -w @apps/web dev'

Write-Host 'API: http://localhost:4101'
Write-Host 'Web: http://localhost:4100'
Write-Host 'LiteLLM optional: run python -m pip install litellm && litellm --config litellm.config.yaml --port 4000'
