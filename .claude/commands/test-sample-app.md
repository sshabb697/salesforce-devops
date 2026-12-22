---
description: Run the acme-salesforce checks (Jest, ESLint, Prettier) and optionally a validate-only deploy
argument-hint: "[org alias to validate against, e.g. acme-dev]"
---

In `acme-salesforce/` (Node 20+; run `npm ci` first if `node_modules` is missing):

1. `npm run test:unit`
2. `npm run lint`
3. `npm run prettier:verify`

If an org alias was given ("$ARGUMENTS"), also run a validate-only deploy:
`.\scripts\deploy-to-org.ps1 -TargetOrg $ARGUMENTS -ValidateOnly`. Never deploy without `-ValidateOnly` unless I say so.

Summarise pass/fail per step with the failing output. Do not "complete" the unfinished CI starter files.
