---
name: course-content
description: How to write or edit lessons, classes, slides, labs, quizzes and Build It steps in the data/ folder of the Salesforce DevOps Mastery site. Use whenever a change touches data/*.js, index.html script tags, or the home() text in assets/app.js.
---

# Writing course content

## Before you edit: protect student progress

Progress lives only in each student's browser (`localStorage` key `sfdo-course-v2`) and is keyed by content.

- Never change or reuse a lesson `id`, class `id` or Build It step `id`.
- Lab steps, Build It tasks, quiz questions, quiz options and `COURSE.setup.items` are saved **by index**: only append. Never insert in the middle, reorder or delete released items.
- Never touch `assets/legacy-day-ids.js`.
- Renaming a lesson title `t` needs the same rename of its key in `data/class1-style.js`, or the helper lines and recap vanish.
- "Day N" is a position. Inserting a lesson renumbers all later ones; prefer extending an existing lesson. Link by lesson `id`.

## Shapes

| Thing | Shape |
|---|---|
| Quiz entry | `[question, options[], correctIndex, explanation]` |
| Lesson lab step | `"html"` or `["html", "code"]` |
| Class | `set(id, { mins, topics, slides: [...], lab: [...] })` in `data/classes-NN-NN.js` |
| Class lab step | `{ t, do, cmd, see, img, fix }` |
| Slide types | `title`, `section`, `cards`, `flow`, `compare`, `table`, `term`, `image`, `recap` (see `slideHTML` in `assets/app.js`; unknown types render only the heading) |

Copy a real example from the newest `data/classes-NN-NN.js` rather than writing a slide from memory.

## Escaping

- Prose is raw HTML: write `&lt;` for a literal `<`.
- Code, Mermaid source and `term` lines are escaped for you.
- Inside template literals: escape backticks and write pipeline expressions as `\${{ ... }}`.

## Voice

- Simple English for non-IT beginners, plus a helper line in the regional language (`hi` / `hinglish` fields). Match the language used by the neighbouring content (recent files use Roman Telugu).
- Reuse the food-delivery metaphor: package.xml = order bill, sandbox = kitchen, Production = customer's home.
- Students copy commands verbatim: check them against the real CLI. Org aliases: `acme-dev`, `acme-prod` (also Dev Hub), `acme-scratch`.
- Practice projects: `acme-salesforce` (daily lessons), `student-project` (Build It), `initiative-tracker` (`cli-generate.js`), `sf-devops-training` with `Delivery_Order__c` (classes).

## After editing

1. `node .claude/hooks/check-data.js` (also runs automatically after edits): all lists empty.
2. Open the changed page via `powershell -ExecutionPolicy Bypass -File serve.ps1 -NoBrowser`.
3. A new data file needs a `<script>` tag in `index.html` in the right order (`glossary.js` first, `classes.js` before `classes-NN-NN.js`, `app.js` last).
4. A newly finished class: update "Classes 1–NN are ready" in `home()`.
