# One-command scratch org for Acme Projects (Windows PowerShell)
param(
  [string]$Alias = 'acme-scratch',
  [string]$DevHub = 'acme-prod',
  [int]$Duration = 7
)

$ErrorActionPreference = 'Stop'

# PowerShell does not stop when a program like sf fails, so check its exit code.
function Assert-SfSuccess([string]$Step) {
  if ($LASTEXITCODE -ne 0) {
    Write-Host "FAILED: $Step (sf exit code $LASTEXITCODE)"
    exit 1
  }
}

Write-Host "==> Creating scratch org: $Alias (Dev Hub: $DevHub)"
sf org create scratch `
  --definition-file config/project-scratch-def.json `
  --alias $Alias `
  --duration-days $Duration `
  --set-default `
  --target-dev-hub $DevHub
Assert-SfSuccess 'Create scratch org'

Write-Host '==> Deploying source'
sf project deploy start --source-dir force-app --target-org $Alias
Assert-SfSuccess 'Deploy source'

Write-Host '==> Assigning Project_User permission set'
sf org assign permset --name Project_User --target-org $Alias
Assert-SfSuccess 'Assign permission set'

Write-Host '==> Importing sample projects'
sf data upsert bulk `
  --sobject Project__c `
  --file data/projects.csv `
  --external-id Project_Code__c `
  --wait 10 `
  --target-org $Alias
Assert-SfSuccess 'Import sample projects'

Write-Host '==> Opening org'
sf org open --target-org $Alias
Assert-SfSuccess 'Open org'
Write-Host 'Done. App Launcher → Acme Projects'
