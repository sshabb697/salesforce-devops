#!/usr/bin/env bash
# One-command scratch org for Acme Projects (Mac/Linux/Git Bash)
set -euo pipefail

ALIAS="${1:-acme-scratch}"
DEV_HUB="${DEV_HUB:-acme-prod}"
DURATION="${DURATION:-7}"

echo "==> Creating scratch org: $ALIAS (Dev Hub: $DEV_HUB)"
sf org create scratch \
  --definition-file config/project-scratch-def.json \
  --alias "$ALIAS" \
  --duration-days "$DURATION" \
  --set-default \
  --target-dev-hub "$DEV_HUB"

echo "==> Deploying source"
sf project deploy start --source-dir force-app --target-org "$ALIAS"

echo "==> Assigning Project_User permission set"
sf org assign permset --name Project_User --target-org "$ALIAS"

echo "==> Importing sample projects (optional — skip if fails)"
sf data upsert bulk \
  --sobject Project__c \
  --file data/projects.csv \
  --external-id Project_Code__c \
  --wait 10 \
  --target-org "$ALIAS" || echo "Data import skipped/failed (ok for first run)"

echo "==> Opening org"
sf org open --target-org "$ALIAS"
echo "Done. App Launcher → Acme Projects"
