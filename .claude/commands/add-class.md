---
description: Write slides and a lab for a class that is still "Coming soon"
argument-hint: <class number(s), e.g. 29 or 29-30>
---

Write the content for class $ARGUMENTS of the course. Use the `course-content` skill.

1. Read the class entry (title, topics) in `data/classes.js` and the newest `data/classes-NN-NN.js` to copy its structure and tone.
2. Create `data/classes-NN-NN.js` for this range with the `set(id, {...})` helper, and add its `<script>` tag in `index.html` after the last `classes-*.js` tag (before `build-it.js`).
3. Lab steps are `{ t, do, cmd, see, img, fix }`. Use the `sf-devops-training` project and `Delivery_Order__c`, and the org aliases `acme-dev`, `acme-prod`, `acme-scratch`. Check every command against the real tool.
4. Update the "Classes 1–NN are ready" text in `home()` in `assets/app.js`.
5. Run `/check-data`, then ask the `content-reviewer` agent to review the new file.

Do not commit or push: pushing to `main` publishes to students.
