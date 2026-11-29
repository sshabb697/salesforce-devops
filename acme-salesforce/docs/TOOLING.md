# Using this project across the course tools

## Salesforce CLI

```powershell
cd acme-salesforce
sf org login web --alias acme-dev --set-default
sf org login web --alias acme-prod --set-default-dev-hub

# Deploy
.\scripts\deploy-to-org.ps1 -TargetOrg acme-dev -TestLevel RunLocalTests

# Validate only (like a PR check)
.\scripts\deploy-to-org.ps1 -TargetOrg acme-prod -TestLevel RunLocalTests -ValidateOnly

# Scratch org (needs Dev Hub on acme-prod)
.\scripts\setup-scratch.ps1
```

## GitHub

1. Create empty repo `acme-salesforce` on GitHub (no README if pushing existing folder).
2. From this folder:

```powershell
git init
git branch -M main
git add .
git commit -m "feat: Acme Project Portfolio starter"
git remote add origin https://github.com/<YOU>/acme-salesforce.git
git push -u origin main
```

3. Module 5 expands `.github/workflows/ci.yml` into PR validation + deploy.

## Azure DevOps

1. Create project → import or push this repo to Azure Repos.
2. Pipelines → New → Existing YAML → `azure-pipelines/ci.yml`.
3. Module 6 adds Library variable groups, secure files, and multi-stage CD.

## Copado / DevOps Center

1. Deploy this metadata to your Copado pipeline environments (or use DevOps Center linked to Git).
2. Create a User Story: "Project Health card on record page".
3. Commit changes from a sandbox → promote Dev → QA → UAT → Prod.
4. Optional: Data Deploy template using `data/projects.csv` (Project_Code__c external id).

## What NOT to commit

- `*.key`, JWT certs, `.env`, org auth files
- Whole Profiles retrieved from production
