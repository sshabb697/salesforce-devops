# Acme Salesforce — Project Portfolio (course sample app)

Simple Salesforce DX project used across **Salesforce CLI**, **GitHub**, **Azure DevOps**, and **Copado / DevOps Center** labs in [Salesforce DevOps Mastery](../README.md).

**Prefer pictures?** Open the course site → sidebar **📦 Acme Project** (`#project`) for a full visual guide (overview, data model, click path vs deploy path).

![What is Acme](../assets/images/acme-project-overview.jpg)

![Data model](../assets/images/acme-data-model.jpg)

![Deploy steps](../assets/images/acme-deploy-steps.jpg)

## What you get

| Piece | API name | Why it exists |
|-------|----------|---------------|
| Custom object | `Project__c` | Core metadata for retrieve/deploy/change-set labs |
| Fields | `Status__c`, `Budget__c`, `Project_Code__c`, `Health__c`, `Account__c`, dates | Git conflicts, Apex rules, bulk data, health feature |
| Child object | `Milestone__c` | Capstone / parent-child / Flow demo |
| Apex | `ProjectService`, `ProjectHealth` + tests | CLI tests, CI validation, 75% coverage |
| Trigger | `ProjectTrigger` | Real before-insert/update behaviour |
| LWC | `projectHealthCard` | Quality / UI labs |
| Flow | `Project_Status_Defaults` | Declarative metadata for Copado |
| Permission set | `Project_User` | Prefer over Profiles in Git |
| App + tabs | `Acme_Projects` | Clickable demo for non-IT learners |
| Seed data | `data/projects.csv` | `sf data upsert bulk` labs |
| CI starters | `.github/workflows/ci.yml`, `azure-pipelines/ci.yml` | Grow into full pipelines in Modules 5–6 |

## Quick start (15 minutes)

### 1. Prerequisites

- Salesforce CLI (`sf`)
- Two Developer Edition orgs (or Dev + Dev Hub)
- Git

### 2. Open the project

```powershell
cd path\to\salesforce-devops\acme-salesforce
```

### 3. Authenticate

```powershell
sf org login web --alias acme-dev --set-default
sf org login web --alias acme-prod --set-default-dev-hub
sf org list
```

### 4. Deploy

```powershell
sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30
sf org assign permset --name Project_User --target-org acme-dev
sf org open --path /lightning/app/c__Acme_Projects --target-org acme-dev
```

### 5. Load sample data

```powershell
sf data upsert bulk --sobject Project__c --file data/projects.csv --external-id Project_Code__c --wait 10 --target-org acme-dev
```

### 6. Scratch org (optional)

Enable **Dev Hub** in `acme-prod`, then:

```powershell
.\scripts\setup-scratch.ps1
```

## Course map

| Module | How you use this project |
|--------|---------------------------|
| 1 Foundations | Click around Projects; talk metadata vs data |
| 2 Git | Commit `force-app`, practice PRs & `Status__c` conflicts |
| 3 Salesforce CLI | retrieve / deploy / destructive / JWT / data / scratch |
| 4 Quality | Code Analyzer, tests, LWC Jest on `projectHealthCard` |
| 5 GitHub Actions | Expand `ci.yml` → validate → deploy |
| 6 Azure DevOps | Expand `azure-pipelines/ci.yml` → multi-stage CD |
| 7 Copado / DevOps Center | User stories + promotions of Project Health |
| 8 Capstone | Extend with flags, packaging, full dual pipelines |

More detail: [docs/TOOLING.md](docs/TOOLING.md) · [docs/BRANCHING.md](docs/BRANCHING.md)

## Suggested first change (interactive warm-up)

1. Branch: `feature/PROJ-1-add-priority`
2. Add picklist field `Priority__c` (Low / Medium / High) on `Project__c`
3. Add it to `Project_User` permission set + layout
4. Deploy to `acme-dev`, open a PR, run CI smoke check

That single story exercises Git + CLI + review — then you automate it in later modules.
