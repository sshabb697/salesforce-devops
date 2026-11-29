# Branching strategy (Acme Projects)

| Branch | Salesforce org | Purpose |
|--------|----------------|---------|
| `feature/*` | Personal Dev sandbox or scratch org | Day-to-day work |
| `develop` | Integration / QA | Merge reviewed features |
| `uat` | UAT sandbox | Business acceptance |
| `main` | Production | Release-ready source of truth |

## Daily flow

1. `git checkout develop && git pull`
2. `git checkout -b feature/PROJ-12-short-name`
3. Build in scratch org / sandbox → retrieve or edit source
4. Open PR into `develop` → CI validates
5. Promote `develop` → `uat` → `main` via pipeline / Copado / DevOps Center

## Hotfix

`main` → `hotfix/*` → PR to `main` → back-promote to `develop` and `uat`
