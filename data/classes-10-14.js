/**
 * Classes 10–14: branching & conflicts, scratch orgs & data, JWT & External Client Apps,
 * quality gates, delta deploys & unlocked packages.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);
  const FIELD = 'force-app/main/default/objects/Delivery_Order__c/fields/Delivery_Fee__c.field-meta.xml';

  // ===================== CLASS 10 =====================
  set(10, {
    mins: 120,
    topics: 'Branches mapped to orgs, naming, protecting main, CODEOWNERS, why metadata XML conflicts, resolving a conflict in VS Code',
    slides: [
      { type: 'title', kicker: 'Class 10 · Teamwork in Git', title: 'Branching & Merge Conflicts', sub: '10 developers, oke repo — okari pani inkokaru paadu cheyakunda', tags: ['🌿 Branches', '🛡️ Protection', '⚔️ Conflicts', '👥 CODEOWNERS'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🗺️', 'Branch strategy', 'Which branch goes to which org'], ['🏷️', 'Naming', 'feature/, bugfix/, hotfix/, release/'], ['🛡️', 'Protect main', 'Pull requests only'],
        ['👥', 'CODEOWNERS', 'The right reviewer, automatically'], ['⚔️', 'Merge conflicts', 'Why they happen in Salesforce XML'], ['🧯', 'Resolve', 'Step by step in VS Code']] },
      { type: 'image', title: 'Branches mirror your orgs', src: 'assets/images/branches-orgs.svg', alt: 'feature, develop, release and main branches deploying to Dev, QA, UAT and Production',
        hi: 'Branch = org recipe book. Org lo edi undo, ade branch lo undali.' },
      { type: 'compare', title: 'Two common strategies',
        left: { head: '🌳 Git Flow (lite)', items: ['feature → develop → release → main', 'Many environments, planned releases', 'Common in Salesforce teams', 'More merges, more branches'] },
        right: { head: '🚀 Trunk-based', kind: 'good', items: ['Short feature branches → main', 'Small changes, released often', 'Needs strong automated tests', 'Fewer conflicts'] },
        note: 'Ee course lo Git Flow lite vaadatam — Salesforce companies lo idi chaala common.' },
      { type: 'table', title: 'Branch names that explain themselves', head: ['Prefix', 'For', 'Example'], rows: [
        ['<code>feature/</code>', 'New work', '<code>feature/JIRA-101-delivery-order</code>'], ['<code>bugfix/</code>', 'A bug found in QA/UAT', '<code>bugfix/JIRA-130-fee-rule</code>'],
        ['<code>hotfix/</code>', 'Urgent fix for Production', '<code>hotfix/JIRA-150-login-error</code>'], ['<code>release/</code>', 'A release being tested', '<code>release/2026.12</code>']] },

      { type: 'section', kicker: 'Part 1', title: 'Protect main', sub: 'Production branch ki direct push — eppudu vaddu' },
      { type: 'cards', title: 'Branch protection rules', cols: 3, cards: [
        ['🔀', 'Require a pull request', 'Nobody pushes straight to main'], ['👀', 'Require approvals', '1–2 reviewers must approve'], ['✅', 'Require status checks', 'The pipeline must pass (Class 16)'],
        ['🚫', 'Block force pushes', 'History cannot be rewritten'], ['🗑️', 'Block deletion', 'main cannot be deleted'], ['👑', 'No bypass', 'Rules apply to admins too']],
        note: 'GitHub: Settings → Branches (leda Rules → Rulesets). Azure DevOps lo “Branch policies” — Class 19.' },
      { type: 'term', title: 'CODEOWNERS: the right reviewer, automatically', lines: '# .github/CODEOWNERS\n# everything: the tech lead\n*                                   @acme/tech-leads\n# Apex: the developers\nforce-app/main/default/classes/     @acme/apex-devs\nforce-app/main/default/triggers/    @acme/apex-devs\n# pipeline files: DevOps team\n.github/workflows/                  @acme/devops',
        note: 'PR lo ye file maarindo, daani owner automatic ga reviewer avutaru. “Require review from Code Owners” tick cheyyandi.' },

      { type: 'section', kicker: 'Part 2', title: 'Merge Conflicts', sub: 'Iddaru oke line maarcharu — Git adagali' },
      { type: 'cards', title: 'Why Salesforce files conflict so often', cols: 3, cards: [
        ['👤', 'Profiles', 'One huge XML; everyone touches it'], ['📐', 'Layouts & FlexiPages', 'Two people move fields on the same page'], ['🏷️', 'Custom labels', 'All labels in one file'],
        ['🧾', 'package.xml', 'Everyone adds lines in the same place'], ['🔢', 'API versions', 'Retrieved with different CLI versions'], ['🔀', 'Long branches', 'The longer you wait, the bigger the conflict']] },
      { type: 'term', title: 'What a conflict looks like', lines: '$ git merge main\nCONFLICT (content): Merge conflict in .../Delivery_Fee__c.field-meta.xml\nAutomatic merge failed; fix conflicts and then commit the result.\n# inside the file:\n<<<<<<< HEAD\n    <label>Shipping Charge</label>\n=======\n    <label>Delivery Charge (INR)</label>\n>>>>>>> main',
        side: [['⬆️', 'HEAD', 'Your branch'], ['⬇️', 'main', 'What came in'], ['✋', 'Git stops', 'You decide; nothing is lost']] },
      { type: 'flow', title: 'Resolve it in VS Code', cols: 5, steps: [
        ['Open the file', 'Source Control → Merge Changes'], ['Choose', 'Accept Current, Incoming or Both'], ['Check', 'No <code>&lt;&lt;&lt;&lt;</code> left; XML still valid'], ['Stage + commit', '<code>git add .</code> · <code>git commit</code>'], ['Push', 'Then deploy to check']],
        hi: 'Conflict ki bhayapadakandi. Rendu changes em cheyalanukunnayo artham chesukoni, correct daanni unchi, tarvata test cheyyandi.' },
      { type: 'cards', title: 'Avoid conflicts in the first place', cols: 3, cards: [
        ['⬇️', 'Pull often', '<code>git pull</code> every morning, merge main into your branch'], ['🤏', 'Small pull requests', 'Merge in days, not weeks'], ['🧩', 'Permission sets', 'Instead of profiles'],
        ['🎯', 'Retrieve only what you changed', 'Not the whole org'], ['🧹', '.forceignore', 'Skip files you never deploy'], ['💬', 'Talk', '“I am editing the Account layout today”']] },
      { type: 'term', title: '.gitignore vs .forceignore', lines: '# .gitignore — Git does not save these\nnode_modules/\n.sf/\n.sfdx/\njwt/\n# .forceignore — Salesforce does not deploy these\n**/__tests__/**\n**/jsconfig.json\n**/profiles/**',
        note: '<code>.gitignore</code> = Git list. <code>.forceignore</code> = Salesforce list. Rendu veru veru panulu chestayi.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🛡️', 'GH006: Protected branch update failed', 'You pushed to main. Push a branch and open a PR.'], ['⛔', 'Updates were rejected (fetch first)', '<code>git pull</code>, fix any conflict, then push.'],
        ['🧩', 'Deploy fails after a merge', 'Left-over <code>&lt;&lt;&lt;&lt;</code> markers or broken XML. Search for them.'], ['😱', 'Merged the wrong thing', '<code>git merge --abort</code> before committing, or <code>git revert</code> after.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🗺️', 'Branch = org', 'feature → develop → release → main'], ['🛡️', 'Protect main', 'PRs, approvals, checks, no bypass'], ['👥', 'CODEOWNERS', 'Automatic reviewers'], ['⚔️', 'Conflicts', 'Read, choose, check, commit, deploy']],
        homework: ['Draw your company’s branches and the org each one deploys to.', 'Why do profiles cause so many conflicts?', 'What does “Require status checks” protect against?', 'Interview: walk me through resolving a merge conflict.'] },
      { type: 'title', kicker: 'Teamwork unlocked!', title: 'Questions?', sub: 'Conflict = iddari abhiprayalu veru — maatladukoni parishkarinchandi.', tags: ['Next class → Scratch orgs, Dev Hub & test data'] }
    ],
    lab: {
      title: 'Protect main and fix a real conflict', time: 70,
      goal: 'Set up develop, protect main, add CODEOWNERS, then create a merge conflict on purpose and resolve it.',
      before: ['Your <code>sf-devops-training</code> repository on GitHub, with Classes 4–9 merged into main.', 'You are the repository owner (Settings tab visible).'],
      steps: [
        { t: 'Create the develop branch', cmd: 'git switch main\ngit pull\ngit switch -c develop\ngit push -u origin develop', see: 'On GitHub, the branch list shows <b>main</b> and <b>develop</b>.' },
        { t: 'Protect main', do: 'On GitHub: <b>Settings → Branches → Add classic branch protection rule</b>. Branch name pattern: <b>main</b>. Tick <b>Require a pull request before merging</b> (untick “Require approvals” if you work alone) and <b>Do not allow bypassing the above settings</b>. Click <b>Create</b>.',
          see: 'A rule for <b>main</b> in the list.', fix: [['You only see Rulesets', 'Rules → Rulesets → New branch ruleset: target <b>main</b>, tick “Require a pull request before merging” and “Block force pushes”, set Enforcement to Active.']] },
        { t: 'Try to push to main', do: 'Make a small change on main and try to push it.', cmd: 'git switch main\necho "test" >> README.md\ngit commit -am "Direct push test"\ngit push',
          see: 'Rejected: <b>protected branch</b>. The rule works.' },
        { t: 'Undo the local commit', do: 'Make your local main match GitHub again.', cmd: 'git reset --hard origin/main', see: '<code>git log --oneline -1</code> no longer shows “Direct push test”.' },
        { t: 'Make two branches from the same point', cmd: 'git switch -c feature/label-a\ngit switch main\ngit switch -c feature/label-b\ngit switch feature/label-a', see: 'You are on <b>feature/label-a</b>. Both branches start from the same commit.' },
        { t: 'Change the label on branch A', do: 'Open <code>' + FIELD + '</code>. Change the <code>&lt;label&gt;</code> to <b>Delivery Charge (INR)</b>. Save.', cmd: 'git commit -am "Label: Delivery Charge (INR)"\ngit push -u origin feature/label-a', see: 'The branch on GitHub.' },
        { t: 'Merge branch A with a pull request', do: 'On GitHub: <b>Compare & pull request</b>, base <b>main</b>. Create it and <b>Merge</b>.', see: 'main now has “Delivery Charge (INR)”.' },
        { t: 'Change the same line on branch B', do: 'Switch to branch B. Change the same <code>&lt;label&gt;</code> to <b>Shipping Charge</b>. Save.', cmd: 'git switch feature/label-b\ngit commit -am "Label: Shipping Charge"', see: 'A commit on feature/label-b.' },
        { t: 'Bring main into branch B', cmd: 'git fetch origin\ngit merge origin/main', see: '<b>CONFLICT (content): Merge conflict in …Delivery_Fee__c.field-meta.xml</b>. The file has <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> markers.' },
        { t: 'Resolve the conflict', do: 'Open the file in VS Code. Above the markers, click <b>Accept Incoming Change</b> (keep “Delivery Charge (INR)”). Check no markers are left and save.', cmd: 'git add .\ngit commit -m "Resolve label conflict"',
          see: '<code>git status</code> says the working tree is clean.', fix: [['You do not see the Accept buttons', 'Edit by hand: delete the marker lines and the line you do not want.']] },
        { t: 'Prove the XML still works', cmd: 'sf project deploy start --metadata CustomField:Delivery_Order__c.Delivery_Fee__c --dry-run', see: '<b>Status: Succeeded</b>. A broken file would fail here, not in Production.' },
        { t: 'Add CODEOWNERS', do: 'Make a folder <code>.github</code> and in it a file <code>CODEOWNERS</code> with these lines. Put your GitHub username after the <b>@</b>.', cmd: '*                                @YOUR-NAME\nforce-app/main/default/classes/  @YOUR-NAME',
          see: 'The file <code>.github/CODEOWNERS</code>.' },
        { t: 'Push and merge with a pull request', cmd: 'git add .\ngit commit -m "Add CODEOWNERS"\ngit push -u origin feature/label-b', see: 'Open the PR to main. GitHub shows you as a code owner. Merge it.' }
      ],
      finish: 'main is protected, you have CODEOWNERS, and you fixed a real merge conflict and proved the result deploys.',
      challenge: 'Ask a classmate to be a collaborator on your repo. Turn on “Require approvals: 1” and “Require review from Code Owners”, then review each other’s PR.'
    }
  });

  // ===================== CLASS 11 =====================
  set(11, {
    mins: 120,
    topics: 'Dev Hub, scratch org definition, create/open/delete, source tracking, export and import test data',
    slides: [
      { type: 'title', kicker: 'Class 11 · Throw-away orgs', title: 'Scratch Orgs & Test Data', sub: 'Nimushallo kotta, clean org — pani aipoyaka delete', tags: ['🧪 Scratch orgs', '🏭 Dev Hub', '🔁 Source tracking', '📦 Test data'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🏭', 'Dev Hub', 'The org that creates scratch orgs'], ['📝', 'Definition file', 'The recipe for a scratch org'], ['⚡', 'Create, open, delete', 'In minutes, from the CLI'],
        ['🔁', 'Source tracking', 'The CLI knows what changed'], ['📤', 'Export data', 'Records → JSON files'], ['📥', 'Import data', 'JSON files → any org']] },
      { type: 'compare', title: 'Sandbox vs scratch org',
        left: { head: '🧪 Sandbox', items: ['Copy of Production', 'Lives for months or years', 'Created in Setup by an admin', 'Shared by the team'] },
        right: { head: '⚡ Scratch org', kind: 'good', items: ['Empty org built from your files', 'Lives 1–30 days, then gone', 'Created by a CLI command', 'One per developer, or per pipeline run'] },
        hi: 'Sandbox = permanent kitchen. Scratch org = oka roju pop-up stall — pettandi, vandandi, teeseyandi.' },
      { type: 'image', title: 'Life of a scratch org', src: 'assets/images/scratch-org-life.svg', alt: 'Dev Hub, create, deploy, load data, test, delete — built from project-scratch-def.json' },
      { type: 'cards', title: 'Dev Hub facts', cols: 3, cards: [
        ['🏭', 'What', 'The org that creates and tracks scratch orgs'], ['🔛', 'Turn on', 'Setup → Dev Hub → Enable (cannot be turned off)'], ['🆓', 'Developer org', 'Can be a Dev Hub: about 3 active and 6 new scratch orgs a day'],
        ['🏢', 'At work', 'Usually Production is the Dev Hub'], ['📦', 'Also for', 'Unlocked packages (Class 14)'], ['🔑', 'CLI', '<code>sf config set target-dev-hub=acme-dev</code>']] },
      { type: 'term', title: 'The recipe: config/project-scratch-def.json', lines: '{\n  "orgName": "Acme Scratch",\n  "edition": "Developer",\n  "features": ["EnableSetPasswordInApi"],\n  "settings": {\n    "lightningExperienceSettings": {\n      "enableS1DesktopEnabled": true\n    }\n  }\n}',
        side: [['🏷️', 'edition', 'Developer, Enterprise…'], ['🧩', 'features', 'Extra features to turn on'], ['⚙️', 'settings', 'Org settings, same names as metadata']] },
      { type: 'term', title: 'Create, use, delete', lines: '$ sf org create scratch --definition-file config/project-scratch-def.json --alias scratch1 --duration-days 3 --target-dev-hub acme-dev\nYour scratch org is ready.\n$ sf org open --target-org scratch1\n$ sf project deploy start --target-org scratch1\n$ sf org delete scratch --target-org scratch1 --no-prompt',
        note: '<code>--duration-days</code> 1 nunchi 30. Pani aipoyinda? Delete cheyyandi — limit free avutundi.' },
      { type: 'cards', title: 'Source tracking: the CLI remembers', cols: 3, cards: [
        ['📤', 'deploy start', 'Sends only what changed on your laptop'], ['📥', 'retrieve start', 'Brings only what changed in the org'], ['👀', 'preview', '<code>sf project deploy preview</code> / <code>retrieve preview</code>'],
        ['🖱️', 'Clicks in Setup', 'Are tracked too: retrieve picks them up'], ['⚔️', 'Conflicts', 'Same file changed in both places? The CLI warns you'], ['🧪', 'Where', 'Scratch orgs and Developer sandboxes with tracking on']] },
      { type: 'section', kicker: 'Part 2', title: 'Test Data', sub: 'Khaali org lo test ela chestaru? Data kaavali' },
      { type: 'term', title: 'Export records to JSON', lines: '$ sf data export tree --query "SELECT Name, Start_Date__c, Status__c FROM Initiative__c" --output-dir data --target-org scratch1\nWrote 2 records to data/Initiative__c.json\n# parents + children together: add --plan\n$ sf data export tree --query "SELECT Name, (SELECT LastName FROM Contacts) FROM Account" --plan --output-dir data',
        note: 'JSON file ni Git lo commit cheyyandi — team andari daggara ade test data.' },
      { type: 'term', title: 'Import JSON into any org', lines: '$ sf data import tree --files data/Initiative__c.json --target-org acme-prod\nInitiative__c  Website Refresh  a01xx…\n# with a plan file\n$ sf data import tree --plan data/Account-Contact-plan.json --target-org scratch1',
        note: 'Tree import chinna test data kosam (velalo kaadu). Pedda CSV ki <code>sf data import bulk</code> leda Data Loader.' },
      { type: 'flow', title: 'Scratch orgs in a pipeline', cols: 5, steps: [
        ['Create', 'Fresh scratch org'], ['Deploy', 'All source'], ['Load data', 'import tree'], ['Test', 'Apex + UI tests'], ['Delete', 'Always, even on failure']],
        hi: 'Prati PR ki kotta clean org — “naa org lo pani chesindi” ane samasya undadu. Class 18 lo chestam.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🏭', 'No default dev hub found', '<code>sf config set target-dev-hub=acme-dev</code>, or enable Dev Hub in Setup.'], ['🔢', 'LIMIT_EXCEEDED / too many scratch orgs', 'Delete old ones: <code>sf org list</code>, then <code>sf org delete scratch</code>.'],
        ['🧩', 'Feature … is not valid', 'Remove it from <code>features</code> or check its spelling.'], ['⏰', 'The org has expired', 'Create a new one. That is the point!']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🏭', 'Dev Hub', 'Turn on once, then create scratch orgs'], ['📝', 'Definition file', 'Edition, features, settings'], ['🔁', 'Source tracking', 'deploy / retrieve only what changed'], ['📦', 'Test data', 'export tree → Git → import tree']],
        homework: ['Add the feature “Communities” to your definition file and create a new scratch org.', 'When would you use a scratch org instead of a sandbox?', 'Export Accounts with their Contacts using --plan.', 'Interview: what is source tracking?'] },
      { type: 'title', kicker: 'Fresh org, fresh start!', title: 'Questions?', sub: 'Scratch org = tappulu cheyadaniki swechha.', tags: ['Next class → Login for robots: JWT & External Client Apps'] }
    ],
    lab: {
      title: 'Your first scratch org with test data', time: 70,
      goal: 'Turn on Dev Hub, create a scratch org, deploy your app to it, pull back a click change, and move test data between orgs.',
      before: ['Classes 5 and 9 done: the Initiative app is in your project and in acme-prod.', 'acme-dev is your own Developer org (you are its admin).'],
      steps: [
        { t: 'Turn on Dev Hub in acme-dev', do: 'In acme-dev: Setup → Quick Find <b>Dev Hub</b> → turn on <b>Enable Dev Hub</b>. Also turn on <b>Unlocked Packages and Second-Generation Managed Packages</b> (needed in Class 14).', cmd: 'sf org open --target-org acme-dev --path lightning/setup/DevHub/home',
          see: 'Both switches on. Dev Hub cannot be turned off again; that is fine for a practice org.' },
        { t: 'Make acme-dev your default Dev Hub', cmd: 'git switch main\ngit pull\ngit switch -c feature/scratch-org\nsf config set target-dev-hub=acme-dev', see: '<code>target-dev-hub  acme-dev</code> in the output.' },
        { t: 'Edit the scratch org recipe', do: 'Open <code>config/project-scratch-def.json</code>. Change <code>orgName</code> to <b>Acme Scratch</b>. Save.', see: 'The file still starts with <code>{</code> and ends with <code>}</code>.' },
        { t: 'Create the scratch org', cmd: 'sf org create scratch --definition-file config/project-scratch-def.json --alias scratch1 --duration-days 3 --target-dev-hub acme-dev',
          see: '<b>Your scratch org is ready</b> after 1–3 minutes.', fix: [['No Dev Hub / not authorized', 'Check step 1, then run <code>sf org login web --alias acme-dev</code> again.']] },
        { t: 'Look at it', cmd: 'sf org list\nsf org open --target-org scratch1', see: 'scratch1 in the Scratch Orgs table with an expiry date. The org is empty: no Initiatives, no Delivery Orders.' },
        { t: 'Deploy your project to it', cmd: 'sf project deploy start --target-org scratch1',
          see: '<b>Status: Succeeded</b>: everything in <code>force-app</code> is now in the scratch org.', fix: [['Something old fails (sample classes or layouts retrieved in Class 4)', 'Deploy just your apps: <code>sf project deploy start --manifest manifest/release-1.xml --target-org scratch1</code>, then the same with <code>manifest/delivery.xml</code>.']] },
        { t: 'Give access and run tests', cmd: 'sf org assign permset --name Initiative_User --target-org scratch1\nsf apex run test --test-level RunLocalTests --result-format human --wait 10 --target-org scratch1', see: 'Tests pass in a brand-new org.' },
        { t: 'Change something by clicks', do: 'In scratch1 Setup → Object Manager → <b>Initiative</b> → Fields & Relationships → <b>New</b> → Checkbox → Label <b>Priority</b> → Next → Next → Save.', see: 'A Priority field on Initiative.' },
        { t: 'Let source tracking find it', cmd: 'sf project retrieve preview --target-org scratch1\nsf project retrieve start --target-org scratch1',
          see: 'Only the new <b>Priority__c</b> field (and the profile/layout it touched) come back, not the whole org.' },
        { t: 'Create test records', cmd: `sf data create record --sobject Initiative__c --values "Name='Website Refresh' Start_Date__c=2026-12-01" --target-org scratch1\nsf data create record --sobject Initiative__c --values "Name='Mobile App'" --target-org scratch1`, see: 'Two new record Ids.' },
        { t: 'Export them to JSON', cmd: 'sf data export tree --query "SELECT Name, Start_Date__c, Status__c FROM Initiative__c" --output-dir data --target-org scratch1',
          see: 'A JSON file in <code>data/</code> (for example <code>Initiative__c.json</code>). Open it: both records, with Status <b>Planned</b>.' },
        { t: 'Import them into acme-prod', do: 'Use the file name you got in the last step.', cmd: 'sf data import tree --files data/Initiative__c.json --target-org acme-prod', see: 'Two records created in acme-prod.' },
        { t: 'Delete the scratch org', cmd: 'sf org delete scratch --target-org scratch1 --no-prompt', see: '<b>Successfully marked scratch org scratch1 for deletion</b>.' },
        { t: 'Commit and push', do: 'Commit the definition file, the data file and the Priority field.', cmd: 'git add .\ngit commit -m "Add scratch org recipe, test data and Priority field"\ngit push -u origin feature/scratch-org', see: 'Open a PR into <b>develop</b> this time, and merge it.' }
      ],
      finish: 'You created a fresh org from files, deployed and tested in it, used source tracking, and moved test data. Pipelines do exactly this on every pull request.',
      challenge: 'Write <code>scripts/new-scratch.ps1</code> (or <code>.sh</code>) that creates a scratch org, deploys, assigns the permission set and imports the data, all in one go.'
    }
  });

  // ===================== CLASS 12 =====================
  set(12, {
    mins: 120,
    topics: 'Web login vs JWT, private key and certificate, External Client Apps (and Connected Apps), pre-authorised users, sf org login jwt, integration users',
    slides: [
      { type: 'title', kicker: 'Class 12 · Login without a browser', title: 'JWT & External Client Apps', sub: 'Pipeline daggara browser undadu — mari login ela chestundi?', tags: ['🤖 JWT', '🔐 Certificate', '🧩 External Client App'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🤔', 'Why JWT', 'Robots cannot click “Allow”'], ['🔐', 'Key + certificate', 'Make them with OpenSSL'], ['🧩', 'External Client App', 'The app Salesforce trusts'],
        ['✅', 'Pre-authorise', 'Which users the robot may be'], ['⌨️', 'sf org login jwt', 'Login with no browser'], ['🛡️', 'Keep it safe', 'Secrets, rotation, least privilege']] },
      { type: 'compare', title: 'Two ways to log in',
        left: { head: '🧑 sf org login web', items: ['Opens a browser', 'You type a password, maybe MFA', 'Perfect on your laptop', 'Impossible in a pipeline'] },
        right: { head: '🤖 sf org login jwt', kind: 'good', items: ['No browser, no password', 'Proves identity with a private key', 'Made for pipelines', 'Same command in GitHub Actions and Azure DevOps'] } },
      { type: 'image', title: 'How JWT login works', src: 'assets/images/jwt-login.svg', alt: 'The CLI signs a JWT with server.key, Salesforce checks it with the certificate in the External Client App and returns an access token',
        hi: 'Private key = mee signature. Certificate = bank daggara unna signature sample. Match aithe entry.' },
      { type: 'cards', title: 'The four pieces', cols: 4, cards: [
        ['🔑', 'server.key', 'Private key. SECRET. Pipeline secret store only.'], ['📜', 'server.crt', 'Certificate. Public. Uploaded to the app.'], ['🆔', 'Client ID', 'Consumer key of the app'], ['👤', 'Username', 'The user the robot logs in as']] },
      { type: 'cards', title: 'External Client Apps replace new Connected Apps', cols: 3, cards: [
        ['🆕', 'Spring ’26', 'Creating new Connected Apps is off by default'], ['✅', 'Existing apps', 'Keep working — no rush to rebuild'], ['🧩', 'External Client Apps', 'The new way: same OAuth, safer defaults'],
        ['📄', 'CLI help', 'Still says “connected app” — the client ID works the same'], ['🏢', 'At work', 'You may meet both'], ['🧭', 'Setup', 'External Client App Manager']] },
      { type: 'term', title: 'Step 1: make a key and a certificate', lines: '# Git Bash (comes with Git for Windows) or Mac/Linux terminal\n$ mkdir jwt && cd jwt\n$ openssl genrsa -out server.key 2048\n$ openssl req -new -x509 -key server.key -out server.crt -days 365 -subj "/CN=sf-devops-ci"\n$ ls\nserver.crt  server.key',
        note: 'Mundu <code>jwt/</code> ni <code>.gitignore</code> lo veyyandi. server.key eppudu Git loki vellakudadu!' },
      { type: 'flow', title: 'Step 2: create the External Client App', cols: 5, steps: [
        ['New app', 'Setup → External Client App Manager → New'], ['Basics', 'Name, email, Distribution: Local'], ['OAuth', 'Callback <code>http://localhost:1717/OauthRedirect</code>'], ['Scopes', '<code>api</code>, <code>refresh_token, offline_access</code>'], ['JWT', 'Enable JWT Bearer Flow + upload server.crt']] },
      { type: 'cards', title: 'Step 3: pre-authorise the user', cols: 3, cards: [
        ['📋', 'Policies tab → Edit', 'OAuth Policies'], ['✅', 'Permitted Users', '<b>Admin approved users are pre-authorized</b>'], ['👥', 'Choose who', 'A profile or permission set the CI user has'],
        ['🆔', 'Consumer key', 'Settings → OAuth Settings → Consumer Key and Secret'], ['⏳', 'Wait', 'New apps can take a few minutes to work'], ['🧪', 'Sandbox?', 'Do it in each org, or deploy the app']] },
      { type: 'term', title: 'Step 4: log in with no browser', lines: '$ sf org login jwt --username you@example.com --jwt-key-file jwt/server.key --client-id 3MVG9…your-key… --alias acme-dev-ci\nSuccessfully authorized you@example.com\n# a sandbox needs the instance URL\n$ sf org login jwt --username ci@acme.com.qa --jwt-key-file jwt/server.key --client-id 3MVG9… --instance-url https://test.salesforce.com --alias acme-qa-ci',
        note: 'Idi Class 16 lo GitHub Actions run chese ade command — key oka secret nunchi vastundi.' },
      { type: 'cards', title: 'Integration user: who is the robot?', cols: 3, cards: [
        ['🤖', 'Its own user', 'Not your personal login — people leave, robots stay'], ['🔒', 'API only', 'Cannot log in to the screens'], ['🎯', 'Least privilege', 'Only the permissions deploys need'],
        ['📜', 'Audit', 'Setup Audit Trail shows the robot did it'], ['🔄', 'Rotate', 'New certificate before the old one expires'], ['🌍', 'One app per org', 'Dev, QA, UAT, Prod keep separate keys']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🚫', 'user hasn’t approved this consumer', 'Pre-authorise: Admin approved users + add the user’s profile or permission set.'], ['🆔', 'invalid_client_id / client identifier invalid', 'Wrong key, or the app is new: wait 5–10 minutes.'],
        ['🎯', 'invalid_grant: audience is invalid', 'Sandbox: add <code>--instance-url https://test.salesforce.com</code>.'], ['🔑', 'Invalid JWT key file / signature', 'Key and certificate do not match. Make both again, upload the new .crt.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🤖', 'JWT = robot login', 'No browser, no password'], ['🔐', 'Key secret, cert public', 'Key never in Git'], ['🧩', 'External Client App', 'OAuth + JWT + certificate'], ['✅', 'Pre-authorise', 'Admin approved users']],
        homework: ['Explain JWT login to a friend using the bank signature example.', 'Why should the pipeline use its own integration user?', 'What changes for a sandbox login?', 'Interview: how does your pipeline log in to Salesforce?'] },
      { type: 'title', kicker: 'Robot is ready!', title: 'Questions?', sub: 'Ippudu pipeline thanantha thaane login avvagaladu.', tags: ['Next class → Quality gates: Code Analyzer, Jest & hooks'] }
    ],
    lab: {
      title: 'Log in to acme-dev like a pipeline', time: 70,
      goal: 'Make a key and certificate, create an External Client App with JWT, pre-authorise your user, and log in with no browser.',
      before: ['You are the admin of acme-dev.', 'Git for Windows (it includes Git Bash and OpenSSL), or a Mac/Linux terminal.'],
      steps: [
        { t: 'Keep keys out of Git first', do: 'Open <code>.gitignore</code> and add this line at the end. Save.', cmd: 'jwt/', see: 'The line <code>jwt/</code> at the end of .gitignore.' },
        { t: 'Open a Git Bash terminal', do: 'In VS Code: the <b>+ ⌄</b> arrow in the terminal panel → <b>Git Bash</b>. (Mac/Linux: the normal terminal.)', cmd: 'openssl version', see: '<code>OpenSSL 3.x</code>.', fix: [['openssl: command not found', 'You are in PowerShell. Switch to Git Bash, or install Git for Windows.']] },
        { t: 'Make the key and certificate', cmd: 'mkdir jwt\nopenssl genrsa -out jwt/server.key 2048\nopenssl req -new -x509 -key jwt/server.key -out jwt/server.crt -days 365 -subj "/CN=sf-devops-ci"\nls jwt\ngit status', see: '<code>server.crt  server.key</code>, and <code>git status</code> does <b>not</b> list the jwt folder.' },
        { t: 'Create the External Client App', do: 'In acme-dev: Setup → Quick Find <b>External Client App Manager</b> → <b>New External Client App</b>. Name: <b>SF DevOps CI</b>. Contact Email: yours. Distribution State: <b>Local</b>.', cmd: 'sf org open --target-org acme-dev',
          see: 'The new app form.', fix: [['No External Client App Manager', 'Your org may still allow Connected Apps: App Manager → <b>New Connected App</b>. Tick Enable OAuth Settings and <b>Use digital signatures</b>; the rest is the same.']] },
        { t: 'Turn on OAuth and JWT', do: 'Under <b>API (Enable OAuth Settings)</b>: tick Enable OAuth. Callback URL: <code>http://localhost:1717/OauthRedirect</code>. Scopes: <b>Manage user data via APIs (api)</b> and <b>Perform requests at any time (refresh_token, offline_access)</b>. Under Flow Enablement tick <b>Enable JWT Bearer Flow</b> and upload <code>jwt/server.crt</code>. Click <b>Create</b>.',
          see: 'The app page for SF DevOps CI.' },
        { t: 'Pre-authorise your user', do: 'Open the <b>Policies</b> tab → <b>Edit</b>. In OAuth Policies set Permitted Users to <b>Admin approved users are pre-authorized</b>. Add the profile <b>System Administrator</b>. Save.', see: 'Policies show Admin approved users and System Administrator.' },
        { t: 'Copy the consumer key', do: 'Open the <b>Settings</b> tab → OAuth Settings → <b>Consumer Key and Secret</b>. Enter the code from your email. Copy only the <b>Consumer Key</b> into a notepad (not into Git).', see: 'A long key starting with <code>3MVG9</code>.' },
        { t: 'Find your username', cmd: 'sf org display --target-org acme-dev', see: 'The <b>Username</b> line. Copy it.' },
        { t: 'Log in with JWT', do: 'Put in your username and key. Wait 5 minutes after creating the app if it fails at first.', cmd: 'sf org login jwt --username YOUR-USERNAME --jwt-key-file jwt/server.key --client-id YOUR-CONSUMER-KEY --alias acme-dev-ci',
          see: '<b>Successfully authorized</b> — and no browser opened.', fix: [['user hasn’t approved this consumer', 'Step 6: check the policy and the profile.'], ['invalid client id', 'Copy the key again, or wait a few minutes.']] },
        { t: 'Use the robot login', cmd: 'sf org list\nsf data query --query "SELECT Name FROM Organization" --target-org acme-dev-ci\nsf project deploy start --manifest manifest/delivery.xml --target-org acme-dev-ci --dry-run', see: 'acme-dev-ci in the list, your org name, and a successful dry run.' },
        { t: 'Prove it needs no browser', cmd: 'sf org logout --target-org acme-dev-ci --no-prompt\nsf org login jwt --username YOUR-USERNAME --jwt-key-file jwt/server.key --client-id YOUR-CONSUMER-KEY --alias acme-dev-ci', see: 'Logged in again instantly. This is what a pipeline does on every run.' },
        { t: 'Commit only the .gitignore', cmd: 'git switch -c feature/jwt-ignore\ngit add .gitignore\ngit status\ngit commit -m "Ignore JWT keys"\ngit push -u origin feature/jwt-ignore', see: 'Only .gitignore committed. Keep the key and consumer key safe for Class 16. Merge the PR into develop.' }
      ],
      finish: 'Your org trusts a key instead of a password. In Class 16, GitHub Actions uses this same key from a secret to deploy for you.',
      challenge: 'Repeat for acme-prod with a second app (reuse the same certificate or make a new one) and alias <b>acme-prod-ci</b>.'
    }
  });

  // ===================== CLASS 13 =====================
  set(13, {
    mins: 120,
    topics: 'Salesforce Code Analyzer v5, severity thresholds, LWC Jest tests, Prettier and ESLint, Husky pre-commit hooks',
    slides: [
      { type: 'title', kicker: 'Class 13 · Quality gates', title: 'Code Analyzer, Jest & Hooks', sub: 'Tappu ni commit ki munde pattukondi — review, Production kante chaala mundu', tags: ['🔍 Code Analyzer', '🧪 Jest', '✨ Prettier', '🪝 Hooks'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🔍', 'Code Analyzer', 'Security and quality scan'], ['🚦', 'Severity threshold', 'Fail on serious problems only'], ['🧪', 'Jest', 'Unit tests for LWC'],
        ['✨', 'Prettier', 'Same formatting for everyone'], ['📏', 'ESLint', 'Mistakes in JavaScript'], ['🪝', 'Pre-commit hook', 'All of it, automatically']] },
      { type: 'image', title: 'Quality gates — each one stops a different problem', src: 'assets/images/quality-gates.svg', alt: 'Prettier, ESLint and Jest on the laptop, then Code Analyzer, Apex tests and review in the pipeline',
        hi: 'Airport security laaga: prati checkpoint veru vishayam vetukutundi. Anni pass = flight (deploy).' },
      { type: 'section', kicker: 'Part 1', title: 'Salesforce Code Analyzer', sub: 'Code doctor — security, performance, best practices' },
      { type: 'cards', title: 'Code Analyzer v5', cols: 3, cards: [
        ['⌨️', 'Command', '<code>sf code-analyzer run</code> (old <code>sf scanner</code> retired)'], ['⚙️', 'Engines', 'PMD, ESLint, RetireJS, Regex, CPD, Flow and more'], ['📋', 'Default rules', '<b>Recommended</b>'],
        ['☕', 'Needs Java', 'For PMD (Apex rules)'], ['🐍', 'Flow engine', 'Needs Python 3.10+; skipped if missing'], ['📄', 'Reports', 'Table, detail, HTML, SARIF, JSON…']] },
      { type: 'term', title: 'Run it', lines: '# Recommended rules on the whole project\n$ sf code-analyzer run\n# only Apex classes, with full detail\n$ sf code-analyzer run --target force-app/main/default/classes --view detail\n# only security rules\n$ sf code-analyzer run --rule-selector Security\n# an HTML report to share\n$ sf code-analyzer run --output-file code-analyzer-results.html\n# list the rules\n$ sf code-analyzer rules --rule-selector Recommended',
        note: 'Modati saari run chesinappudu CLI plugin install chestundi — 1–2 nimushalu padutundi.' },
      { type: 'table', title: 'Severity levels and the gate', head: ['Level', 'Name', 'Example'], rows: [
        ['1', 'Critical', 'Security hole, e.g. SOQL injection'], ['2', 'High', 'Missing CRUD/FLS checks'], ['3', 'Moderate', 'SOQL or DML inside a loop'], ['4', 'Low', 'Unused variable'], ['5', 'Info', 'Style suggestions']],
        en: '<code>--severity-threshold 2</code> makes the command <b>fail</b> (non-zero exit code) if anything Critical or High is found. Pipelines use this as the gate.',
        hi: 'Threshold = entha pedda tappu ki gate moosukovali. Low/Info ki build aapakandi, Critical/High ki tappakunda aapandi.' },
      { type: 'section', kicker: 'Part 2', title: 'Jest, Prettier & ESLint', sub: 'Project tho paate vastayi — npm install chaalu' },
      { type: 'term', title: 'Your project already has them', lines: '# package.json scripts (from sf project generate)\n"lint":            "eslint **/{aura,lwc}/**/*.js"\n"test:unit":       "sfdx-lwc-jest"\n"prettier":        "prettier --write …"\n"prettier:verify": "prettier --check …"\n"precommit":       "lint-staged"\n$ npm install        # downloads them all',
        note: 'Node.js kaavali (Class 4 lo optional — ee roju avasaram).' },
      { type: 'term', title: 'A real LWC Jest test', lines: "it('shows a card titled Initiative', () => {\n    const element = createElement('c-initiative-card', { is: InitiativeCard });\n    document.body.appendChild(element);\n    const card = element.shadowRoot.querySelector('lightning-card');\n    expect(card.title).toBe('Initiative');\n});\n$ npm run test:unit\nTests: 2 passed, 2 total",
        side: [['💻', 'Runs on your laptop', 'No org needed, seconds'], ['📁', '__tests__/', 'Never deployed (.forceignore)'], ['🧪', 'Apex tests?', 'Run in the org — different tool']] },
      { type: 'compare', title: 'Prettier vs ESLint',
        left: { head: '✨ Prettier', items: ['How code <b>looks</b>', 'Spaces, quotes, line breaks', 'Fixes it for you: <code>npm run prettier</code>', 'Apex, XML, JS, HTML'] },
        right: { head: '📏 ESLint', kind: 'good', items: ['Whether code is <b>wrong</b>', 'e.g. changing an <code>@api</code> property', 'You fix it: <code>npm run lint</code>', 'LWC and Aura JavaScript'] } },
      { type: 'section', kicker: 'Part 3', title: 'Pre-commit Hooks', sub: 'Commit cheyagane automatic check' },
      { type: 'flow', title: 'What happens on git commit', cols: 5, steps: [
        ['git commit', 'You'], ['Husky', 'Runs .husky/pre-commit'], ['lint-staged', 'Only the files you staged'], ['Prettier · ESLint · Jest', 'Format, lint, related tests'], ['✅ or ❌', 'Commit saved, or blocked']],
        hi: 'Tappu test tho commit ye avvadu. Samasya laptop lone dorikindi.' },
      { type: 'term', title: 'A blocked commit', lines: "$ git commit -m \"Update card\"\n✔ prettier --write\n✔ eslint\n✖ sfdx-lwc-jest -- --bail --findRelatedTests\n  Expected: \"Wrong\"  Received: \"Initiative\"\nhusky - pre-commit script failed (code 1)",
        note: '<code>git commit --no-verify</code> hook ni skip chestundi — cheyakandi. Pipeline ade checks malli run chestundi, PR fail avutundi.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['📦', 'npm is not recognized', 'Install Node.js LTS from nodejs.org, reopen VS Code.'], ['🪝', 'The hook does not run', 'Run <code>npm install</code> inside the Git repository; it sets up Husky.'],
        ['☕', 'PMD engine: Java not found', 'Install JDK 17/21 (Class 4).'], ['🐍', 'Flow engine skipped: Python', 'Install Python 3.10+ or ignore if you have no flows.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🔍', 'sf code-analyzer run', 'Recommended rules, HTML report'], ['🚦', '--severity-threshold', 'The pipeline gate'], ['🧪', 'npm run test:unit', 'LWC Jest, no org'], ['🪝', 'Husky + lint-staged', 'Checks on every commit']],
        homework: ['Find one Moderate or higher issue in your project and fix it.', 'Write a third Jest test for initiativeCard.', 'Why should a pipeline not fail on Info issues?', 'Interview: what quality gates does your pipeline have?'] },
      { type: 'title', kicker: 'Quality first!', title: 'Questions?', sub: 'Laptop lo pattukunna bug Production ki raadu.', tags: ['Next class → Delta deploys & unlocked packages'] }
    ],
    lab: {
      title: 'Turn on quality gates in your project', time: 75,
      goal: 'Scan your code with Code Analyzer, write real Jest tests, format and lint, and watch a pre-commit hook block a bad commit.',
      before: ['Class 5 done: the <code>initiativeCard</code> LWC is in your project.', 'Java from Class 4.'],
      steps: [
        { t: 'Check Node.js', cmd: 'node -v\nnpm -v', see: 'Node <code>v20</code> or newer.', fix: [['node is not recognized', 'Install the LTS version from nodejs.org, then reopen VS Code.']] },
        { t: 'Start a branch and install the tools', cmd: 'git switch develop\ngit pull\ngit switch -c feature/quality-gates\nnpm install', see: 'A <code>node_modules</code> folder (Git ignores it) and no red errors.', fix: [['package.json not found', 'Your project is older. Copy package.json, eslint.config.js, jest.config.js and the .husky folder from a new project made with <code>sf project generate</code>.']] },
        { t: 'Run Code Analyzer', do: 'The first run installs the plugin; wait for it.', cmd: 'sf code-analyzer run --view table', see: 'A summary of violations by severity (a few Low ones are normal).' },
        { t: 'Look at Apex in detail', cmd: 'sf code-analyzer run --target force-app/main/default/classes --view detail', see: 'Each violation with the file, line, rule and a link to an explanation.' },
        { t: 'Make an HTML report', cmd: 'sf code-analyzer run --output-file code-analyzer-results.html', see: 'Open <code>code-analyzer-results.html</code> in your browser: a report you could send to a lead.' },
        { t: 'Try the gate', do: 'PowerShell shows the exit code with <code>$LASTEXITCODE</code>; Git Bash with <code>echo $?</code>.', cmd: 'sf code-analyzer run --severity-threshold 2\necho $LASTEXITCODE', see: '<b>0</b> if there is nothing Critical or High. A pipeline stops on anything else.' },
        { t: 'Write real Jest tests', do: 'Replace everything in <code>force-app/main/default/lwc/initiativeCard/__tests__/initiativeCard.test.js</code> with this.', cmd: `import { createElement } from '@lwc/engine-dom';
import InitiativeCard from 'c/initiativeCard';

describe('c-initiative-card', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('shows a card titled Initiative', () => {
        const element = createElement('c-initiative-card', { is: InitiativeCard });
        document.body.appendChild(element);
        const card = element.shadowRoot.querySelector('lightning-card');
        expect(card.title).toBe('Initiative');
    });

    it('shows the tagline', () => {
        const element = createElement('c-initiative-card', { is: InitiativeCard });
        document.body.appendChild(element);
        const text = element.shadowRoot.querySelector('p').textContent;
        expect(text).toBe('Plan it, start it, finish it.');
    });
});`, see: 'The file saved.' },
        { t: 'Run the Jest tests', cmd: 'npm run test:unit', see: '<b>Tests: 2 passed, 2 total</b>.', fix: [['Cannot find module c/initiativeCard', 'Check the folder name is exactly <code>initiativeCard</code>.']] },
        { t: 'Format everything with Prettier', cmd: 'npm run prettier\ngit status', see: 'Prettier lists the files it formatted; git status shows them changed (spaces and line breaks only).' },
        { t: 'Break a lint rule on purpose', do: 'Replace <code>initiativeCard.js</code> with this, then lint.', cmd: `import { LightningElement, api } from 'lwc';

export default class InitiativeCard extends LightningElement {
    @api recordId;

    connectedCallback() {
        this.recordId = 'changed';
    }
}

npm run lint`, see: '<b>error  Invalid reassignment of public property "recordId"  @lwc/lwc/no-api-reassignments</b>.' },
        { t: 'Fix it', do: 'Delete the <code>connectedCallback</code> block (keep <code>@api recordId;</code>). Save.', cmd: 'npm run lint', see: 'No output: no problems.' },
        { t: 'Watch the hook block a bad commit', do: 'In the test file change <code>toBe(\'Initiative\')</code> to <code>toBe(\'Wrong\')</code>. Save and try to commit.', cmd: 'git add .\ngit commit -m "Try a broken test"',
          see: 'Prettier and ESLint run, then Jest fails and <b>husky - pre-commit script failed</b>. No commit was made.', fix: [['The commit went through', 'Run <code>npm install</code> again so Husky sets up the hook, then retry.']] },
        { t: 'Fix the test and commit', do: 'Change it back to <code>toBe(\'Initiative\')</code>. Add the report to <code>.gitignore</code> (line: <code>code-analyzer-results.html</code>).', cmd: 'git add .\ngit commit -m "Add Jest tests and quality gates"\ngit push -u origin feature/quality-gates', see: 'The hook passes and the commit is saved. Open a PR into develop.' }
      ],
      finish: 'Your project now checks itself: Code Analyzer for risks, Jest for components, Prettier and ESLint for style and mistakes — and a hook that runs them on every commit.',
      challenge: 'Run <code>sf code-analyzer run --rule-selector Security --severity-threshold 1</code>. Then read <code>sf code-analyzer config --help</code> and make a <code>code-analyzer.yml</code> for your project.'
    }
  });

  // ===================== CLASS 14 =====================
  const helloClass = `public with sharing class HelloPackage {
    public static String greet(String name) {
        return 'Hello ' + name + ' from a package';
    }
}`;
  const helloTest = `@IsTest
private class HelloPackageTest {
    @IsTest
    static void greetsByName() {
        Assert.areEqual('Hello Ravi from a package', HelloPackage.greet('Ravi'));
    }
}`;

  set(14, {
    mins: 120,
    topics: 'Full vs delta deploys, sfdx-git-delta, generated package.xml and destructiveChanges, unlocked packages: create, version, promote, install',
    slides: [
      { type: 'title', kicker: 'Class 14 · Deploy smarter', title: 'Delta Deploys & Unlocked Packages', sub: 'Maarinade pampandi — leda app ni oka package ga cheyyandi', tags: ['🔺 Delta', '🧮 sfdx-git-delta', '📦 Unlocked packages'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🐘', 'Full deploys', 'Why they get slow'], ['🔺', 'Delta deploys', 'Only what changed between commits'], ['🧮', 'sfdx-git-delta', 'Builds package.xml + destructiveChanges'],
        ['📦', 'Unlocked packages', 'Your app as a versioned box'], ['🔢', 'Versions', 'Create, promote, install'], ['⚖️', 'Choose', 'Org-based or package-based']] },
      { type: 'compare', title: 'Full deploy vs delta deploy',
        left: { head: '🐘 Full deploy', items: ['Sends all of force-app every time', '5,000 files → 40 minutes', 'Deletes are forgotten', 'Simple, safe for the first deploy'] },
        right: { head: '🔺 Delta deploy', kind: 'good', items: ['Sends only files changed since the last release', '12 files → 2 minutes', 'Deleted files become destructiveChanges', 'Needs a “from” commit you trust'] },
        hi: 'Restaurant antha malli deliver cheyakandi — kotta dish matrame pampandi.' },
      { type: 'image', title: 'How sfdx-git-delta works', src: 'assets/images/delta-deploy.svg', alt: 'Changes between two commits become package.xml and destructiveChanges.xml, then deploy to the org',
        note: '<code>--generate-delta</code> kuda vaadithe maarina source files matrame copy avutayi.' },
      { type: 'term', title: 'Install and run', lines: '$ sf plugins install sfdx-git-delta\n# community plugin: answer y to the signature prompt\n$ mkdir delta\n$ sf sgd source delta --from "HEAD~1" --to "HEAD" --output-dir delta --generate-delta\n{ "success": true }\n$ sf project deploy start --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --dry-run',
        note: '<code>--from</code> = chivari successful release commit (leda tag). <code>--to</code> = ippudu (HEAD).' },
      { type: 'term', title: 'What it builds', lines: 'delta/\n  package/package.xml                     ← added + changed\n  destructiveChanges/destructiveChanges.xml ← deleted\n  destructiveChanges/package.xml          ← empty, required\n  force-app/…                             ← only changed files',
        side: [['🏷️', 'Tag releases', '<code>git tag rel-3</code> → next time <code>--from rel-3</code>'], ['🧪', 'Always validate', 'Delta can miss a dependency'], ['🧱', 'First deploy', 'Full, then delta afterwards']] },
      { type: 'cards', title: 'Delta deploys: watch out for', cols: 3, cards: [
        ['🔗', 'Dependencies', 'Changed layout needs an unchanged field that is missing in the target'], ['👤', 'Profiles & translations', 'Partial files can overwrite more than you expect'], ['🎯', 'Wrong “from”', 'Too old: deploys too much. Too new: misses changes'],
        ['🙈', '.forceignore', 'Still respected'], ['🧪', 'Tests', 'Use RunLocalTests or specified tests in Production'], ['📝', 'Record the commit', 'Save the deployed commit for next time']] },
      { type: 'section', kicker: 'Part 2', title: 'Unlocked Packages', sub: 'App ni oka sealed, versioned dabba ga cheyyandi' },
      { type: 'compare', title: 'Happy soup vs packages',
        left: { head: '🍲 Org-based (“happy soup”)', items: ['All metadata mixed in one org', 'Hard to know what belongs to which app', 'Deploy by files or delta', 'What most teams start with'] },
        right: { head: '📦 Unlocked packages', kind: 'good', items: ['Each app in its own folder and package', 'Versions: 1.0, 1.1, 2.0', 'Install and upgrade like an app', 'Needs a Dev Hub and good boundaries'] } },
      { type: 'table', title: 'Package words', head: ['Word', 'Means', 'ID starts with'], rows: [
        ['Package', 'The box itself, made once', '<code>0Ho</code>'], ['Package version', 'A sealed snapshot: 0.1.0-1, 0.2.0-1…', '<code>04t</code>'],
        ['Beta', 'Fresh version: scratch orgs and sandboxes only', ''], ['Promote', 'Mark released: can go to Production (needs 75% coverage)', ''], ['Install', 'Put a version into an org', '']] },
      { type: 'flow', title: 'Package life cycle', cols: 5, steps: [
        ['Create', '<code>sf package create</code> — once'], ['Version', '<code>sf package version create</code>'], ['Test', 'Install the beta in a scratch org'], ['Promote', '<code>sf package version promote</code>'], ['Install', '<code>sf package install</code> in each org']] },
      { type: 'term', title: 'The commands', lines: '$ sf package create --name hello-pkg --package-type Unlocked --path hello-pkg --no-namespace --target-dev-hub acme-dev\n$ sf package version create --package hello-pkg --installation-key-bypass --code-coverage --wait 20 --target-dev-hub acme-dev\nSubscriber Package Version Id: 04txx…\n$ sf package version promote --package "hello-pkg@0.1.0-1" --target-dev-hub acme-dev\n$ sf package install --package "hello-pkg@0.1.0-1" --target-org acme-prod --wait 10',
        note: '<code>sfdx-project.json</code> lo package peru, version, alias automatic ga add avutayi — commit cheyadam marchipokandi.' },
      { type: 'table', title: 'Which approach?', head: ['', 'Org-based + delta', 'Unlocked packages'], rows: [
        ['Start', 'Today, any project', 'Needs clean app boundaries'], ['Speed', 'Fast with delta', 'Version build takes minutes'], ['Rollback', 'Redeploy old commit', 'Install the older version'],
        ['Best for', 'Most teams, admins + devs', 'Many apps, many orgs, mature teams']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🧮', 'sgd: not a sf command', 'Install the plugin: <code>sf plugins install sfdx-git-delta</code>.'], ['📭', 'Empty package.xml from sgd', 'No changes between --from and --to. Check the commits.'],
        ['📦', 'Packaging not enabled', 'Dev Hub → turn on Unlocked Packages and 2GP.'], ['🧪', 'Cannot promote: coverage', 'Create the version with <code>--code-coverage</code> and 75%+ tests.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🔺', 'Delta', 'Only the changes since a trusted commit'], ['🧮', 'sfdx-git-delta', 'package.xml + destructiveChanges'], ['📦', 'Unlocked packages', 'Create → version → promote → install'], ['⚖️', 'Choose', 'Most teams: delta first']],
        homework: ['Tag your last release and build a delta from the tag.', 'What can go wrong if --from is too new?', 'Why can a beta package version not go to Production?', 'Interview: delta deploys or packages — what would you choose for a 5-person team?'] },
      { type: 'title', kicker: 'Part B complete!', title: 'Questions?', sub: 'CLI tools anni vacchesayi — ippudu pipelines chestam.', tags: ['Next class → GitHub Actions basics'] }
    ],
    lab: {
      title: 'Deploy only the changes, then ship a package', time: 90,
      goal: 'Build a delta from Git history and deploy it with a delete, then create, promote and install your first unlocked package.',
      before: ['Class 11 done: Dev Hub and packaging are turned on in acme-dev.', 'Your branch from Class 13 merged into develop.'],
      steps: [
        { t: 'Install sfdx-git-delta', do: 'It is a community plugin, so the CLI asks if you trust it: answer <b>y</b>.', cmd: 'sf plugins install sfdx-git-delta\nsf sgd source delta --help', see: 'Help text with <code>--from</code>, <code>--to</code>, <code>--output-dir</code> and <code>--generate-delta</code>.' },
        { t: 'Start a branch and tag the starting point', cmd: 'git switch develop\ngit pull\ngit switch -c feature/delta-and-package\ngit tag rel-start', see: '<code>git tag</code> lists <b>rel-start</b>.' },
        { t: 'Make some changes', do: 'Three kinds of change: <b>change</b> the Delivery Fee label to <b>Delivery Fee</b>; <b>add</b> a field; <b>delete</b> the validation rule file <code>Fee_Not_Negative.validationRule-meta.xml</code>.', cmd: 'sf schema generate field --label "Tip Amount" --object force-app/main/default/objects/Delivery_Order__c', see: 'Choose Currency for Tip Amount. In Explorer: one changed, one new, one deleted file.' },
        { t: 'Commit the changes', cmd: 'git add .\ngit commit -m "Delta demo: rename label, add Tip Amount, remove fee rule"', see: 'One new commit after <b>rel-start</b>.' },
        { t: 'Build the delta', cmd: 'mkdir delta\nsf sgd source delta --from "rel-start" --to "HEAD" --output-dir delta --generate-delta', see: '<code>"success": true</code> and a <code>delta</code> folder.' },
        { t: 'Read what it built', do: 'Open <code>delta/package/package.xml</code> and <code>delta/destructiveChanges/destructiveChanges.xml</code>.', see: 'package.xml: the 2 CustomFields. destructiveChanges.xml: the ValidationRule <code>Delivery_Order__c.Fee_Not_Negative</code>.' },
        { t: 'Validate the delta', cmd: 'sf project deploy start --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org acme-dev --dry-run', see: '<b>Status: Succeeded</b> with 2 deploys and 1 delete planned.' },
        { t: 'Deploy the delta', cmd: 'sf project deploy start --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org acme-dev', see: 'Deployed: 2 fields. Deleted: Fee_Not_Negative. Check Setup: the rule is gone.' },
        { t: 'Keep delta out of Git', do: 'Add <code>delta/</code> to <code>.gitignore</code>.', see: 'The delta folder disappears from Source Control.' },
        { t: 'Make a package folder with a class', do: 'Open <code>sfdx-project.json</code> and add <code>{ "path": "hello-pkg", "default": false }</code> to <code>packageDirectories</code> (after the force-app entry, with a comma). Then generate the class and its test, and paste the code below into them.', cmd: 'sf apex generate class --name HelloPackage --output-dir hello-pkg/main/default/classes\nsf apex generate class --name HelloPackageTest --template ApexUnitTest --output-dir hello-pkg/main/default/classes\n\n' + helloClass + '\n\n' + helloTest,
          see: 'A <code>hello-pkg</code> folder with two classes.' },
        { t: 'Create the package', cmd: 'sf package create --name hello-pkg --package-type Unlocked --path hello-pkg --no-namespace --target-dev-hub acme-dev', see: 'A Package Id starting with <b>0Ho</b>. <code>sfdx-project.json</code> now has the package name, version 0.1.0.NEXT and an alias.', fix: [['Packaging is not enabled', 'Class 11 step 1: turn on Unlocked Packages and Second-Generation Managed Packages.']] },
        { t: 'Create version 0.1.0-1', do: 'This builds the package in Salesforce. It can take 5–15 minutes.', cmd: 'sf package version create --package hello-pkg --installation-key-bypass --code-coverage --wait 20 --target-dev-hub acme-dev', see: 'A Subscriber Package Version Id starting with <b>04t</b>, and the alias <code>hello-pkg@0.1.0-1</code> in sfdx-project.json.' },
        { t: 'Promote and install it', cmd: 'sf package version promote --package "hello-pkg@0.1.0-1" --target-dev-hub acme-dev --no-prompt\nsf package install --package "hello-pkg@0.1.0-1" --target-org acme-prod --wait 10 --no-prompt',
          see: '<b>Successfully installed package</b>. In acme-prod: Setup → Installed Packages → <b>hello-pkg</b>.' },
        { t: 'Commit, tag and push', cmd: 'git add .\ngit commit -m "Add hello-pkg unlocked package"\ngit tag rel-delta-1\ngit push -u origin feature/delta-and-package --tags', see: 'Your branch and tags on GitHub. Merge the PR into develop.' }
      ],
      finish: 'You deployed only what changed — including a delete — and shipped your first versioned package. Next: pipelines that run all of this automatically.',
      challenge: 'Change HelloPackage, create version 0.2.0 (update <code>versionNumber</code> to <code>0.2.0.NEXT</code> in sfdx-project.json), promote it, and upgrade acme-prod.'
    }
  });
})();
