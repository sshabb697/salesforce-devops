# One-command scratch org for Acme Projects (Windows PowerShell)
param(
  [string]$Alias = 'acme-scratch',
  [string]$DevHub = 'acme-prod',
  [int]$Duration = 7
)

$ErrorActionPreference = 'Stop'

Write-Host "==> Creating scratch org: $Alias (Dev Hub: $DevHub)"
sf org create scratch `
  --definition-file config/project-scratch-def.json `
  --alias $Alias `
  --duration-days $Duration `
  --set-default `
  --target-dev-hub $DevHub

Write-Host '==> Deploying source'
sf project deploy start --source-dir force-app --target-org $Alias

Write-Host '==> Assigning Project_User permission set'
sf org assign permset --name Project_User --target-org $Alias

Write-Host '==> Importing sample projects'
try {
  sf data upsert bulk `
    --sobject Project__c `
    --file data/projects.csv `
    --external-id Project_Code__c `
    --wait 10 `
    --target-org $Alias
} catch {
  Write-Host 'Data import skipped/failed (ok for first run)'
}

Write-Host '==> Opening org'
sf org open --target-org $Alias
Write-Host 'Done. App Launcher → Acme Projects'
