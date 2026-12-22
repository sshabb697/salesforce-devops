---
description: Check that the course data loads and no lesson ids were lost
---

Run `node .claude/hooks/check-data.js` from the repo root and show the result.

- All three lists (duplicate ids, lost ids, overlays matching no lesson) must be empty.
- If anything is listed or the data fails to load, find the cause in `data/` and explain it. Do not fix it by editing `assets/legacy-day-ids.js` or by changing a lesson `id`.
- Remind me that this does not render pages: open the changed page with `serve.ps1 -NoBrowser` at http://localhost:8080.
