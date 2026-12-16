# Salesforce DevOps Mastery — Interactive Course

Interactive course for Salesforce professionals and non-IT learners. Module 1 starts with what Salesforce is, use cases, and building blocks; then a Class-1-style **Swiggy food-delivery metaphor** (package.xml = order bill, sandboxes = kitchens); then deeper DevOps. Each day has objectives, a plain-English analogy (often with Roman Telugu), diagrams/images, concepts + code, a quiz, a lab, optional quick recap / interview Qs, and trainer notes.

Progress, quiz answers, lab checkboxes and notes are saved in each student's browser (localStorage).

---

## Share with students (recommended)

Students open a normal browser link — **no install, no `serve.ps1`**.

**Course URL (after Pages is enabled):**  
https://sshabb697.github.io/salesforce-devops/

**Source repo:**  
https://github.com/sshabb697/salesforce-devops

### One-time setup (instructor) — use “Deploy from a branch” (simplest)

Ignore the Actions error `Get Pages site failed … Not Found`. You do **not** need GitHub Actions for this static course.

1. Make the repo **Public**  
   Settings → General → Danger zone → Change visibility → **Public**  
   (Free GitHub accounts cannot publish Pages from a private repo.)
2. Open **Settings → Pages**  
   https://github.com/sshabb697/salesforce-devops/settings/pages
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch  
   - **Branch:** `main`  
   - **Folder:** `/ (root)`  
   - Click **Save**
4. Wait about 1 minute. A green check / “Your site is live” appears on the same Pages settings page.
5. Open and share: **https://sshabb697.github.io/salesforce-devops/**  
   Example lesson link: `https://sshabb697.github.io/salesforce-devops/#day-6`

After each `git push origin main`, the site updates automatically (no Actions required).

### How you present in class

1. Open the Course URL on the projector.
2. Turn on **Trainer mode** (top right) for timings and discussion prompts.
3. Students open the **same URL** on their laptops and follow along (their progress is stored only in their browser).

### Update the course after you edit lessons

```powershell
git add -A
git commit -m "Update course content"
git push origin main
```

GitHub Actions republishes the site automatically. Refresh the Course URL after the workflow is green.

---

## Hands-on sample app (`acme-salesforce/`)

A ready Salesforce DX project (**Acme Project Portfolio**) lives in [`acme-salesforce/`](acme-salesforce/). Use it for interactive labs with Salesforce CLI, GitHub, Azure DevOps, and Copado.

```powershell
cd acme-salesforce
sf org login web --alias acme-dev --set-default
sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30
sf org assign permset --name Project_User --target-org acme-dev
sf org open --path /lightning/app/c__Acme_Projects --target-org acme-dev
```

Details: [`acme-salesforce/README.md`](acme-salesforce/README.md) · tooling guide: [`acme-salesforce/docs/TOOLING.md`](acme-salesforce/docs/TOOLING.md)

## Run locally (optional)

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
# If port 8080 is busy:
powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 8088
```

Mermaid diagrams need internet once; images under `assets/images/` work offline.

## Syllabus (12 weeks × 5 sessions)

| Week | Focus | Module |
|------|------|--------|
| 1–2 | Salesforce basics, Swiggy metaphor, roles, org vs source vs packages, shift-left, environments, metadata, change sets, DORA | 🏗️ Foundations |
| 2–3 | Commits, branches, PRs, conflicts, branching ↔ orgs | 🌿 Git |
| 3–4 | VS Code setup (photo walkthrough), retrieve/deploy, destructive changes, scratch orgs, JWT, data, tests, Initiative Tracker worked example (optional) | ⌨️ Salesforce CLI |
| 5 | Test strategy, Code Analyzer, LWC Jest, hooks, delta, unlocked packages | 🛡️ Quality |
| 6–7 | PR validation, environments, deploy, reusable workflows | 🐙 GitHub Actions |
| 8–10 | Boards, policies, YAML, secure files, multi-stage CD | 🔷 Azure DevOps |
| 10–11 | Copado & DevOps Center / Lifecycle Center | 🧭 Promotion tools |
| 11–12 | Security, rollback, hotfix, monitoring, AI, capstone | 🎓 Advanced |

Beginner project on the site: `#build` (edit in `data/build-it.js`) · Hands-on sample: [`acme-salesforce/`](acme-salesforce/) · Visual project guide on the site: `#project`

## Editing content

All lesson content lives in `data/*.js`, one file per module. Each day is a plain object (`id`, `t`, `obj`, `analogy` with optional `hinglish`, `diagram`, `concepts`, `code`, `quiz`, `lab`, optional `recap`, `teach`). Class 1 Roman Telugu + recap overlays for every day live in `data/class1-style.js` (merged at runtime; day-local values win). Give every new day a unique `id` and never change it later: student progress is saved under it. Diagrams use [Mermaid](https://mermaid.js.org). Inside code template literals, write GitHub/Azure expressions as `\${{ ... }}`.
