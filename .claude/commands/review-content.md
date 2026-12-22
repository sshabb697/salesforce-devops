---
description: Review uncommitted course changes before they go to students
argument-hint: "[file or git range, default: uncommitted changes]"
---

Target: "$ARGUMENTS". If that is empty, use the uncommitted changes (`git diff HEAD`).

Review the target with the `content-reviewer` agent.

Then run `/check-data`. Report findings grouped as: breaks student progress, breaks rendering, wrong command or code, wording. Do not change files unless I ask.
