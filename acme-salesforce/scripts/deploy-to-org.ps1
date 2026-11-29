# Deploy Acme Projects to a named org (acme-dev / acme-prod / etc.)
param(
  [Parameter(Mandatory = $true)][string]$TargetOrg,
  [ValidateSet('NoTestRun', 'RunLocalTests', 'RunSpecifiedTests')]
  [string]$TestLevel = 'RunLocalTests',
  [switch]$ValidateOnly
)

$ErrorActionPreference = 'Stop'
$args = @(
  'project', 'deploy', 'start',
  '--source-dir', 'force-app',
  '--target-org', $TargetOrg,
  '--test-level', $TestLevel,
  '--wait', '30'
)
if ($TestLevel -eq 'RunSpecifiedTests') {
  $args += @('--tests', 'ProjectServiceTest,ProjectHealthTest')
}
if ($ValidateOnly) {
  $args += '--dry-run'
}

Write-Host ("==> sf " + ($args -join ' '))
& sf @args
