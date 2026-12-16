/**
 * Classes 23–26: Copado setup, Copado user stories and promotions, Flosum,
 * DevOps Center and Gearset, and how to choose a tool.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 * These are vendor products whose screens change often: labs name the records and
 * ideas first and say where a button may be named differently.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);

  // ===================== CLASS 23 =====================
  set(23, {
    mins: 120,
    topics: 'Why teams buy a DevOps tool, how Copado is built from Salesforce records, org credentials and environments, Git repositories, pipelines and pipeline connections, projects and user stories, Copado Academy playgrounds',
    slides: [
      { type: 'title', kicker: 'Class 23 · Part F begins', title: 'Copado Setup: Credentials, Environments & Pipelines', sub: 'Manam YAML lo chetho chesina pipeline ni — Copado records, clicks tho chestundi', tags: ['🔑 Credentials', '🏠 Environments', '🌿 Git', '🛤️ Pipelines'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🤔', 'Why buy a tool?', 'What Classes 15–22 cost to build and run'], ['🧱', 'Copado’s records', 'Everything is a Salesforce record'], ['🔑', 'Org credentials', 'How Copado logs in to each org'],
        ['🌿', 'Git repository', 'One branch per environment'], ['🛤️', 'Pipelines', 'Dev1 → UAT → Production'], ['🎮', 'Playground', 'Your own free Copado for 30 days']] },
      { type: 'compare', title: 'Build it yourself, or buy a tool?',
        left: { head: '🛠️ DIY (GitHub Actions / Azure)', items: ['Free or cheap to run', 'You write and maintain the YAML', 'Admins need Git skills', 'Approvals, reports, audit: build them yourself'] },
        right: { head: '🧰 DevOps tool (Copado, Gearset, Flosum…)', kind: 'good', items: ['Licence per user: can be costly', 'Pipelines set up with clicks', 'Admins and developers share one process', 'Approvals, history, rollback built in'] },
        hi: 'Rendu correct ye. Admins ekkuva unna pedda companies ki tool konadam chavaka avutundi.' },
      { type: 'image', title: 'Copado is built from Salesforce records', src: 'assets/images/copado-records-map.svg', alt: 'Org credentials, environments, a Git repository and a pipeline are set up once; projects, user stories, promotions and deployments are the daily work' },
      { type: 'table', title: 'What you already know → Copado words', head: ['Classes 15–22', 'Copado', 'Note'], rows: [
        ['JWT login + secrets', 'Org Credential', 'OAuth sign-in, stored in Copado'], ['GitHub environment / Azure environment', 'Environment', 'One per Salesforce org'], ['git remote', 'Git Repository', 'GitHub, GitLab, Bitbucket, Azure Repos'],
        ['deploy.yml with stages', 'Pipeline', 'Was called Deployment Flow'], ['A job from dev to prod', 'Pipeline Connection', 'Source → destination + branch'], ['Work item + feature branch', 'User Story', 'Class 24'], ['Pull request + deploy', 'Promotion', 'Class 24']] },

      { type: 'section', kicker: 'Part 1', title: 'Credentials & Environments', sub: 'Copado prati org lo ela login avutundi' },
      { type: 'cards', title: 'Org Credentials', cols: 3, cards: [
        ['🔑', 'OAuth sign-in', 'Click Authenticate, log in to the org once'], ['👤', 'Per user', 'Each person has their own credential, so the history shows who did what'], ['✅', 'Validate', 'Checks the login still works'],
        ['⭐', 'Default credential', 'Copado uses it when a user has none'], ['🏠', 'Environment', 'Created for you from the org’s ID'], ['🔁', 'Expired?', 'Authenticate again: nothing else changes']],
        hi: 'Class 12 lo JWT key chesam. Copado lo idantha oke button: Authenticate.' },
      { type: 'cards', title: 'Environments', cols: 3, cards: [
        ['🧑‍💻', 'Dev1, Dev2', 'Developer sandboxes, one per person or team'], ['🧪', 'UAT', 'Testers try the change'], ['🏭', 'Production', 'Real users'],
        ['🆔', 'Org ID', 'Ties the environment to exactly one org'], ['🏷️', 'Type', 'Sandbox, Production, Scratch org'], ['🔄', 'Refresh a sandbox', 'New org ID: update the environment, then validate']] },
      { type: 'cards', title: 'The Git repository', cols: 3, cards: [
        ['🌐', 'Provider', 'GitHub, GitLab, Bitbucket, Azure Repos, or Copado’s own'], ['🔐', 'Login', 'HTTPS with a token, or SSH with a key'], ['🌿', 'Branch per environment', 'dev1, dev2, uat, main'],
        ['📸', 'Git snapshot', 'Copies an org’s metadata into a branch'], ['🤖', 'Copado merges', 'You rarely run git yourself'], ['📏', 'Branches first', 'Create the branches before you build the pipeline']] },

      { type: 'section', kicker: 'Part 2', title: 'Pipelines & Projects', sub: 'Code ye daarilo Production ki veltundi' },
      { type: 'flow', title: 'A typical Copado pipeline', cols: 4, steps: [
        ['Dev1', 'dev1 branch'], ['Dev2', 'dev2 branch'], ['UAT', 'uat branch'], ['Production', 'main branch']],
        hi: 'Dev1, Dev2 rendu UAT lo kalustayi. UAT pass aithe Production. Prati org ki sontha branch.' },
      { type: 'table', title: 'A pipeline connection', head: ['Field', 'Example', 'Why'], rows: [
        ['Source environment', 'Dev1', 'Where the change starts'], ['Destination environment', 'UAT', 'Where it goes next'], ['Destination branch', 'uat', 'The branch Copado merges into'],
        ['Connection behaviour', 'Auto or manual promotion, quality gates', 'Rules for this step'], ['Back-promotion', 'Manual or automatic', 'Keeps lower orgs up to date (Class 24)']] },
      { type: 'cards', title: 'Planning lives in Copado too', cols: 3, cards: [
        ['📁', 'Project', 'Uses one pipeline'], ['🎯', 'Epic', 'A big goal'], ['📝', 'User Story', 'One change, one feature branch'],
        ['🏃', 'Sprint', 'Two-week plan'], ['🚢', 'Release', 'What goes to Production together'], ['🗂️', 'Kanban board', 'Stories by status']] },
      { type: 'cards', title: 'The Copado family (December 2026)', cols: 3, cards: [
        ['🛤️', 'Copado DevOps platform', 'What we learn: pipelines, user stories, promotions'], ['🪶', 'Copado Essentials', 'Lighter, runs outside Salesforce. Free edition: 1 user, 15 deploys a month'], ['🤖', 'Robotic Testing', 'Automated UI tests for Salesforce'],
        ['🧠', 'Agentia (April 2026)', 'AI agents inside the delivery process'], ['⌨️', 'Agentia Headless', 'Copado from the IDE and terminal'], ['🎓', 'Copado Academy', 'Free courses, playgrounds, certifications']],
        note: 'Product names change often. Interviews still ask about the core ideas: credentials, environments, pipelines, user stories, promotions.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔑', 'Org credential is not valid', 'The login expired or the password changed: click Authenticate again.'], ['🌿', 'Git connection failed', 'Wrong URL or token, or the token lacks repo access. Check, then validate again.'],
        ['🛤️', 'Branch does not exist', 'Create dev1, uat and main in Git before you link them in the pipeline.'], ['🚫', 'Insufficient access', 'Your user needs a Copado licence and its permission sets.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧱', 'Records', 'Copado is an app in a Salesforce org'], ['🔑', 'Credential → Environment', 'One login, one org'], ['🌿', 'Branch per environment', 'dev1, uat, main'], ['🛤️', 'Pipeline connections', 'Source → destination + rules']],
        homework: ['Draw your company’s (or an imagined) pipeline with 4 environments and their branches.', 'Why does Copado keep one credential per user, not one shared login?', 'List three costs of running DIY pipelines that a tool removes.', 'Interview: explain Org Credential vs Environment in one sentence each.'] },
      { type: 'title', kicker: 'Copado is set up!', title: 'Questions?', sub: 'Daari ready — tarvati class lo daani meeda user stories naduputam.', tags: ['Next class → User stories, promotions & quality gates'] }
    ],
    lab: {
      title: 'Your own Copado in a Copado Academy playground', time: 80,
      goal: 'Get a free Copado playground, check every connection record (credentials, environments, Git, pipeline), and plan your first stories so Class 24 can promote them.',
      before: ['An email address for a free Copado Academy account.', 'A GitHub account (only if the playground asks you to connect your own repository).', 'Start step 1–2 before class or at the very start: a playground can take up to an hour to be ready.', 'Copado updates its screens often. If a button has a slightly different name, look for the nearest match: the record names stay the same.'],
      steps: [
        { t: 'Create a Copado Academy account', do: 'Go to <b>copado.com</b> → <b>Learn → Copado Academy</b> and sign up for a free account. Confirm your email.', see: 'You can log in to the Academy and see the course catalogue.' },
        { t: 'Request a playground', do: 'In the Academy open <b>Training → My Playgrounds</b> and create a new playground. If the wizard offers a <b>full configuration</b>, choose it: it creates the environments, the Git repository and the pipeline for you. Use your own email.',
          see: 'A playground in “creating” state. You get emails with the login details when it is ready.', fix: [['Limit reached', 'You can have two active playgrounds. Each expires after 30 days: delete an old one first.'], ['No email after an hour', 'Check spam, then raise a case with the Copado Academy team.']] },
        { t: 'Log in to the Copado org', do: 'Log in with the details from the email. Open the App Launcher and choose the <b>Copado</b> app.', see: 'Tabs such as Org Credentials, Environments, Git Repositories, Pipelines, Projects, User Stories.' },
        { t: 'Check the org credentials', do: 'Open the <b>Org Credentials</b> tab and pick the list view <b>All</b>. Open each credential (for example Dev1, Dev2, UAT, Production) and click <b>Validate</b> (or <b>Authenticate</b> if it asks).',
          see: 'Each credential shows as valid, with a username and an org ID.', fix: [['Not valid', 'Click Authenticate and log in with the matching org’s username and password from the playground email.']] },
        { t: 'Look at the environments', do: 'Open the <b>Environments</b> tab. Open Dev1 and look at its <b>Org ID</b>, its <b>Type</b> and the related credentials.', see: 'One environment per org, linked to the credentials you just validated.' },
        { t: 'Check the Git repository', do: 'Open <b>Git Repositories</b> and the repository record. Click <b>Validate Git Credentials</b> (or similar). Note the URL and which provider it uses.', see: 'The connection is valid and you can see its branches.',
          fix: [['Asked to set up Git', 'Create an empty GitHub repository <code>copado-training</code>, then follow the wizard to connect it with a token.']] },
        { t: 'Open the pipeline', do: 'Open <b>Pipelines</b>, open the pipeline and click <b>Pipeline Manager</b> (or the pipeline view).', see: 'Boxes for each environment with arrows between them: for example Dev1 → UAT → Production.' },
        { t: 'Read one pipeline connection', do: 'Open the <b>Dev1 → UAT</b> connection. Write down: source, destination, destination branch, and the connection behaviour.', see: 'For example: Dev1 → UAT, branch <code>uat</code>, manual promotion.' },
        { t: 'Find the project', do: 'Open <b>Projects</b>. Open the project and check that it points to the pipeline from step 7.', see: 'The project and its pipeline.' },
        { t: 'Create a sprint', do: 'On the project create a <b>Sprint</b> “Sprint 1” with today’s date and an end date two weeks later.', see: 'Sprint 1 related to the project.' },
        { t: 'Create two user stories', do: 'Open <b>User Stories → New</b> (record type <b>User Story</b>). Story 1: title “Track customer loyalty level”, project = your project, sprint = Sprint 1, credential = <b>Dev1</b>. Story 2: “Hot accounts must have a loyalty level”, same project, sprint and credential.',
          see: 'Two stories with IDs like <code>US-0000101</code> and <code>US-0000102</code>, environment Dev1.' },
        { t: 'See them on the board', do: 'Open the stories on the Kanban or Work Manager view (or the Sprint record’s related list).', see: 'Both stories in the first column, ready for Class 24.' },
        { t: 'Fill in the map', do: 'Write a short table in your notes: Credentials (names) · Environments (names and types) · Git URL · Pipeline connections (source → destination → branch) · Project · Story IDs.', see: 'A one-page map of your Copado setup. You will use it in Class 24.' }
      ],
      finish: 'Your Copado playground is ready: credentials valid, environments linked, Git connected, a pipeline from Dev1 to Production, and two stories waiting to be built.',
      challenge: 'Find out what happens when a sandbox is refreshed: which Copado records must you update, and why does the org ID matter?'
    }
  });

  // ===================== CLASS 24 =====================
  set(24, {
    mins: 120,
    topics: 'User story life cycle, committing metadata, feature branches, promotions and deployments, validation, back-promotion, conflicts, quality gates, deployment tasks and data deploy',
    slides: [
      { type: 'title', kicker: 'Class 24 · Copado in action', title: 'Copado User Stories, Promotions & Quality Gates', sub: 'Oka maarpu — Dev1 nunchi Production varaku, prati adugu ki record', tags: ['📝 Stories', '💾 Commit', '⏫ Promote', '🚦 Gates'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['📝', 'Story life cycle', 'Draft → Production'], ['💾', 'Commit', 'Pick metadata, Copado makes the branch'], ['⏫', 'Promote', 'Merge + deploy to the next org'],
        ['↩️', 'Back-promote', 'Keep other orgs in step'], ['🚦', 'Quality gates', 'Tests, scans, approvals'], ['📦', 'Tasks & data', 'What metadata alone can’t move']] },
      { type: 'flow', title: 'A user story’s life', cols: 5, steps: [
        ['Draft', 'Written and planned'], ['In progress', 'Built in Dev1, committed'], ['Ready to promote', 'Developer says done'], ['In UAT', 'Testers check it'], ['In Production', 'Released']],
        hi: 'Status maarithe andariki kanipistundi — manager vidiga adagalsina pani ledu.' },

      { type: 'section', kicker: 'Part 1', title: 'Commit Changes', sub: 'Org lo chesina daanni Git loki veyyandi' },
      { type: 'cards', title: 'Committing a story', cols: 3, cards: [
        ['🔄', 'Refresh', 'Copado reads the latest metadata from Dev1'], ['☑️', 'Select', 'Tick only the items this story changed'], ['💬', 'Message', 'Short and clear: what and why'],
        ['🌿', 'Feature branch', '<code>feature/US-0000101</code>, made for you'], ['📜', 'History', 'Every commit is listed on the story'], ['⚠️', 'Profiles', 'Commit only the parts you changed, never whole profiles']],
        hi: 'Selective commit = mee pani matrame. Profile antha commit chesthe vere valla maarpulu kuda vellipotayi.' },
      { type: 'term', title: 'What Copado does in Git for you', lines: '# after you commit US-0000101 in Dev1\n$ git branch -r\n  origin/main\n  origin/uat\n  origin/dev1\n  origin/feature/US-0000101\n# after you promote it to UAT\n  origin/promotion/P00012-uat   # e.g.\n$ git log origin/uat --oneline -2\n  a1b2c3d Merge promotion P00012 into uat\n  9f8e7d6 US-0000101: Add Loyalty Level field',
        side: [['🌿', 'feature/…', 'One per story'], ['⏫', 'promotion/…', 'One per promotion'], ['🤖', 'Merges', 'Copado runs them'], ['🔎', 'Exact names', 'Vary by version']] },

      { type: 'section', kicker: 'Part 2', title: 'Promotions & Back-promotions', sub: 'Munduku pampandi — venuka unna vaallani kuda update ga unchandi' },
      { type: 'image', title: 'Promote forward, back-promote sideways', src: 'assets/images/copado-promotion-flow.svg', alt: 'Stories move from Dev1 and Dev2 to UAT and then Production; a back-promotion copies a story from UAT into Dev2' },
      { type: 'table', title: 'Promotion, deployment, validation', head: ['Record or action', 'What it is', 'Classes 15–22 equal'], rows: [
        ['Promotion', 'Stories + source env + destination env', 'A pull request'], ['Promote & Deploy', 'Creates the promotion and deploys right away', 'Merge + deploy job'],
        ['Validate / check only', 'Deploys with tests, saves nothing', '<code>sf project deploy validate</code>'], ['Deployment', 'The deploy itself: steps, status, logs', 'The job log'], ['Release', 'Stories meant to reach Production together', 'A tag like prod-…']] },
      { type: 'cards', title: 'Back-promotion', cols: 3, cards: [
        ['❓', 'The problem', 'US-101 reached UAT, but Dev2 still has the old metadata'], ['↩️', 'Back-promote', 'Deploy US-101 into Dev2 too'], ['🔢', 'Pipeline Manager', 'Shows how many stories each org is behind'],
        ['🖐️', 'Manual', 'You choose when'], ['⚙️', 'Automatic', 'Copado does it after each promotion'], ['💥', 'Skip it', 'Conflicts later, and deploys that undo work']] },
      { type: 'cards', title: 'Conflicts', cols: 2, cards: [
        ['🤝', 'Why they happen', 'Two stories changed the same file, for example the same layout'], ['🔍', 'Found when', 'Copado merges the promotion branch'],
        ['🧩', 'Resolve', 'Copado’s conflict screen: pick lines or keep one version'], ['🛡️', 'Avoid', 'Small stories, back-promote often, talk to your team']] },

      { type: 'section', kicker: 'Part 3', title: 'Quality Gates & Extras', sub: 'Production ki mundu checkpost' },
      { type: 'table', title: 'Quality gates you can require', head: ['Gate', 'Checks', 'From the course'], rows: [
        ['Apex tests', 'Tests pass, coverage meets your target', 'Class 13'], ['Static code analysis', 'PMD or Code Analyzer rules', 'Class 13'], ['Pull request review', 'A person approves the Git change', 'Class 16'],
        ['Manual approval', 'A named approver says yes', 'Class 17'], ['Robotic tests', 'UI tests run in the destination org', 'New'], ['Compliance scan', 'Security settings stay within the rules', 'New']],
        note: 'Gates are attached to pipeline connections (connection behaviours or quality gate rules, depending on the Copado version).' },
      { type: 'cards', title: 'What metadata can’t carry', cols: 3, cards: [
        ['📋', 'Deployment task: manual', 'A step a person does, with instructions'], ['⚡', 'Deployment task: Apex', 'Run a script after the deploy'], ['🗃️', 'Data deploy', 'Move records (for example CPQ price rules) with a data template'],
        ['🔢', 'Order', 'Run before or after the metadata'], ['📍', 'Per story', 'Travels with the story to every org'], ['🧾', 'Recorded', 'Each run shows in the deployment']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🫥', 'Nothing to commit', 'Refresh the metadata, or check you built in the story’s environment.'], ['❌', 'Promotion failed: deployment errors', 'Open the deployment, read the first error, fix it in Dev1, commit again.'],
        ['🧪', 'Code coverage below 75%', 'Add or fix Apex tests in the story, then promote again.'], ['💥', 'Merge conflict', 'Resolve in Copado’s conflict screen, then deploy the promotion again.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['💾', 'Commit', 'Selected metadata → feature branch'], ['⏫', 'Promote', 'Merge + deploy to the next org'], ['↩️', 'Back-promote', 'Keep other orgs in step'], ['🚦', 'Gates', 'Tests, scans, approvals before Production']],
        homework: ['Write the steps to take one story from Dev1 to Production in your own words.', 'Why is committing a whole profile dangerous?', 'Give one example each of a manual task, an Apex task and a data deploy.', 'Interview: what is back-promotion and why do teams need it?'] },
      { type: 'title', kicker: 'First story in Production!', title: 'Questions?', sub: 'Copado lo prati maarpu katha record avutundi.', tags: ['Next class → Flosum: native Salesforce DevOps'] }
    ],
    lab: {
      title: 'Take two stories from Dev1 to Production in Copado', time: 80,
      goal: 'Build a change in Dev1, commit it to a user story, promote it to UAT, back-promote it to Dev2, add a quality gate and release both stories to Production.',
      before: ['Your Copado playground from Class 23, with both credentials valid and stories US-1 and US-2 (your IDs will differ).', 'Your map from the Class 23 lab.', 'Button names change between Copado versions: look for the nearest match.'],
      steps: [
        { t: 'Build the field in Dev1', do: 'From the <b>Dev1</b> org credential click <b>Open Org</b> (or log in to Dev1). Setup → Object Manager → <b>Account</b> → Fields & Relationships → New: <b>Picklist</b>, label <b>Loyalty Level</b>, values <b>Gold, Silver, Bronze</b>. Visible to all profiles, on the Account layout.',
          see: 'Account has a Loyalty Level field in Dev1.' },
        { t: 'Commit it to story 1', do: 'Back in Copado open story 1 and click <b>Commit Changes</b>. Refresh the metadata if asked. Find <b>CustomField · Account.Loyalty_Level__c</b> and the <b>Layout</b> you changed. Tick them. Message: “Add Loyalty Level field”. Commit.',
          see: 'The commit finishes and the story lists it under its commits.', fix: [['The field is not in the list', 'Click refresh: Copado caches the list of metadata.'], ['Commit fails on the layout', 'Commit only the field first, then the layout in a second commit.']] },
        { t: 'Find the feature branch', do: 'Open the Git repository in its provider (for example GitHub) and look at the branches.', see: 'A branch like <code>feature/US-0000101</code> with your commit.' },
        { t: 'Promote story 1 to UAT', do: 'On story 1 tick <b>Ready to Promote</b> and save. Then click <b>Promote & Deploy</b> (or create a Promotion from Dev1 to UAT, add story 1 and deploy it).',
          see: 'A promotion record and a deployment. The deployment finishes with status <b>Completed</b>.', fix: [['Deployment failed', 'Open the deployment and read the first error. Fix in Dev1, commit again, promote again.']] },
        { t: 'Check UAT', do: 'Open the <b>UAT</b> org and look at Account fields.', see: 'Loyalty Level is now in UAT. The story’s environment is now UAT.' },
        { t: 'See the back-promotion count', do: 'Open the Pipeline Manager.', see: '<b>Dev2</b> shows it is behind by 1 story: story 1 reached UAT but not Dev2.' },
        { t: 'Back-promote to Dev2', do: 'On Dev2 in the Pipeline Manager choose <b>Back Promote</b> (or create a back-promotion from UAT to Dev2). Select story 1 and deploy.', see: 'The deployment completes. Dev2 now has Loyalty Level, and the count is 0.' },
        { t: 'Build story 2 in Dev1', do: 'In Dev1: Account → Validation Rules → New. Name <b>Hot_Needs_Loyalty_Level</b>. Formula:', cmd: 'AND( Rating = "Hot", ISBLANK( TEXT( Loyalty_Level__c ) ) )',
          see: 'Error message: “Hot accounts need a loyalty level.” The rule saves.' },
        { t: 'Commit story 2', do: 'Open story 2 → Commit Changes. Select <b>ValidationRule · Account.Hot_Needs_Loyalty_Level</b>. Message: “Hot accounts need a loyalty level”. Commit. Tick Ready to Promote and promote it to UAT.', see: 'Both stories are in UAT.' },
        { t: 'Add a quality gate', do: 'Open the <b>UAT → Production</b> pipeline connection. In its connection behaviour (or quality gate rules) add a <b>manual approval</b> gate with you as the approver. If your version offers it, also require Apex tests.',
          see: 'The connection shows the gate.', fix: [['No gate option', 'Some playgrounds hide it: set the promotion to manual and ask a classmate to approve in chat. Note which gate you would add.']] },
        { t: 'Create the release promotion', do: 'Create a new <b>Promotion</b>: project = your project, source = <b>UAT</b>, destination = <b>Production</b>. Add <b>both</b> stories. First click <b>Validate</b> (check only).', see: 'The validation passes and nothing changes in Production yet.' },
        { t: 'Pass the gate and deploy', do: 'Click <b>Deploy</b>. Approve the request when it reaches you.', see: 'After approval the deployment completes.' },
        { t: 'Check Production and the trail', do: 'Open Production: the field and the rule are there. Open story 1 and look at its related promotions and deployments.', see: 'Dev1 → UAT → Production recorded on the story, and the commits merged into <code>main</code> in Git.' },
        { t: 'Close the stories', do: 'Set both stories to <b>Completed</b> (or the closing status in your playground).', see: 'The board shows both stories done.' }
      ],
      finish: 'You ran the full Copado cycle: commit, promote, back-promote, a quality gate and a release to Production, with every step recorded on the stories.',
      challenge: 'Add a <b>manual deployment task</b> to a new story (“Tell the sales team about Loyalty Level”) and see where it appears when you promote the story.'
    }
  });

  // ===================== CLASS 25 =====================
  set(25, {
    mins: 120,
    topics: 'Why a native DevOps tool, how Flosum stores source inside Salesforce, snapshots, branches and commits, patches and deployments, rollback, approvals and audit, Flosum compared with Copado',
    slides: [
      { type: 'title', kicker: 'Class 25 · Native DevOps', title: 'Flosum: Native Salesforce DevOps', sub: 'Code, history, deploy — anni Salesforce lopale, bayata emi ledu', tags: ['🏠 Native', '📸 Snapshots', '🧩 Patches', '↩️ Rollback'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🏠', 'What “native” means', 'Everything inside one Salesforce org'], ['📸', 'Snapshots', 'A copy of an org’s metadata'], ['🌿', 'Branches & commits', 'Version control as records'],
        ['🧩', 'Patches', 'What you are going to deploy'], ['↩️', 'Rollback', 'Undo a bad deploy'], ['⚖️', 'Flosum vs Copado', 'When to choose which']] },
      { type: 'image', title: 'Flosum: DevOps that lives inside Salesforce', src: 'assets/images/flosum-native.svg', alt: 'Repository, snapshots, patches, deployments, rollback and governance are all inside the Flosum Salesforce org; it connects to dev orgs, production and optionally external Git' },
      { type: 'compare', title: 'Native vs outside Salesforce',
        left: { head: '☁️ Source kept outside', items: ['GitHub, Azure Repos, a vendor cloud', 'Code leaves the Salesforce trust boundary', 'Extra logins and security reviews', 'Great for developers who live in Git'] },
        right: { head: '🏠 Native (Flosum)', kind: 'good', items: ['Source, history and logs are Salesforce records', 'Same login, profiles and sharing as Salesforce', 'Fewer outside systems for auditors to check', 'Familiar for admins: it’s just another app'] },
        hi: 'Bank, hospital, government pani — data bayataki pampadam kashtam unna chota native tool ni ishtapadataru.' },
      { type: 'table', title: 'Flosum words → words you know', head: ['Flosum', 'What it is', 'Git / Copado equal'], rows: [
        ['Org (connected)', 'A Salesforce org Flosum can log in to', 'Org Credential'], ['Snapshot', 'Copy of an org’s metadata at one moment', 'Git snapshot'], ['Repository', 'Flosum’s own version store', 'A Git repository'],
        ['Branch · commit', 'A line of work and saved versions', 'Same as Git'], ['Patch', 'The list of components to deploy', 'package.xml / promotion'], ['Deployment', 'Validate or deploy a patch', 'Deployment'], ['Rollback', 'Put the target back as it was', 'Redeploy the old version']],
        note: 'Flosum’s screens and some names change between versions. Learn the ideas: they are the same in every tool.' },

      { type: 'section', kicker: 'Part 1', title: 'The Flosum Workflow', sub: 'Snapshot nunchi Production varaku' },
      { type: 'flow', title: 'From change to Production', cols: 6, steps: [
        ['Connect', 'Dev org and target'], ['Snapshot', 'Read the dev org'], ['Branch', 'Commit your items'], ['Patch', 'Choose what ships'], ['Deploy', 'Validate, then deploy'], ['Rollback', 'Only if needed']] },
      { type: 'cards', title: 'Snapshots', cols: 3, cards: [
        ['📸', 'What', 'All (or chosen) metadata of an org at one time'], ['🔍', 'Compare', 'Two snapshots show what changed'], ['🧾', 'Audit', 'Proof of what the org looked like'],
        ['⏰', 'Schedule', 'Take one every night'], ['🧱', 'Start point', 'Build branches from them'], ['💾', 'Backup', 'Something to go back to']] },
      { type: 'cards', title: 'Patches and deployments', cols: 3, cards: [
        ['🧩', 'Patch', 'The components for this release'], ['🧪', 'Validate', 'Check-only deploy with tests'], ['✋', 'Approval', 'A manager approves before Production'],
        ['🚀', 'Deploy', 'Flosum deploys the patch'], ['📜', 'Logs', 'Every result is a record'], ['🔁', 'Reuse', 'Same patch: UAT first, then Production']] },
      { type: 'cards', title: 'Rollback', cols: 3, cards: [
        ['😱', 'Bad deploy', 'Users see errors after a release'], ['💾', 'Backup first', 'Flosum saves the target’s old version before it deploys'], ['↩️', 'Roll back', 'Deploy the saved version back'],
        ['⚠️', 'Limits', 'Data changes and deleted fields may not come back'], ['🧪', 'Test it', 'Practise a rollback in a sandbox'], ['🔎', 'Then fix', 'Find the cause before you deploy again']],
        hi: 'Rollback emergency brake, roju alavaatu kaadu. Data tirigi raadu — metadata matrame.' },

      { type: 'section', kicker: 'Part 2', title: 'Choosing Flosum', sub: 'Eppudu Flosum, eppudu Copado?' },
      { type: 'table', title: 'Flosum vs Copado', head: ['', 'Flosum', 'Copado'], rows: [
        ['Where it runs', 'Inside one Salesforce org', 'Inside a Salesforce org, with Copado’s cloud services'], ['Source of truth', 'Native repository (Git sync optional)', 'An external Git repository'],
        ['Strength', 'Security, compliance, rollback', 'Large pipelines, user stories, testing, AI'], ['Who likes it', 'Regulated industries, admin-heavy teams', 'Big multi-team programmes'], ['Price', 'Quote from sales', 'Quote from sales (Essentials has a free edition)']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔑', 'Org authorisation expired', 'Authorise the org again from its record.'], ['🧩', 'Patch deploy failed: missing dependency', 'Add the field, object or class it needs to the patch.'],
        ['🧪', 'Tests fail in validation', 'Fix the tests in the dev org, commit, rebuild the patch.'], ['↩️', 'Rollback did not restore data', 'Expected: rollback covers metadata. Restore data from a backup.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🏠', 'Native', 'Everything inside Salesforce'], ['📸', 'Snapshot', 'Org metadata at one moment'], ['🧩', 'Patch', 'What you deploy'], ['↩️', 'Rollback', 'Metadata only, practise it']],
        homework: ['Explain “native DevOps” to a bank’s security officer in three sentences.', 'What can a rollback not undo? Give two examples.', 'Map Flosum’s snapshot, branch and patch to Git and Copado words.', 'Interview: when would you choose Flosum over Copado?'] },
      { type: 'title', kicker: 'Native DevOps understood!', title: 'Questions?', sub: 'Tool veru, idea okate: version, review, deploy, rollback.', tags: ['Next class → DevOps Center, Gearset & choosing your tools'] }
    ],
    lab: {
      title: 'Flosum: trainer demo and release worksheet', time: 60,
      goal: 'Follow a live Flosum demo from snapshot to rollback, then plan a release for a regulated company and compare Flosum with what you built in Copado and Azure.',
      before: ['Flosum trials are requested on its website and set up with its team, so they may not be ready in time for class. The trainer shows steps 1–7 on a demo org. If you have trial access, do them yourself.', 'Your notes from Classes 23–24.', 'A pen and paper, or a notes file, for steps 8–12.'],
      steps: [
        { t: 'Flosum is an app', do: 'Watch the trainer open the App Launcher in the Flosum org and open the Flosum app. Note the tabs you see.', see: 'Tabs for orgs, snapshots, repository or branches, patches, deployments. Write the names down.' },
        { t: 'Connect the orgs', do: 'Watch the trainer connect a dev org and a target org (authorise each one).', see: 'Two org records, both authorised. Compare with Copado org credentials.' },
        { t: 'Take a snapshot', do: 'Watch a snapshot of the dev org being taken.', see: 'A snapshot record listing components (classes, fields, layouts). Note how long it took.' },
        { t: 'Branch and commit', do: 'Watch the trainer commit a changed field from the snapshot to a branch.', see: 'A commit with a message, stored as a record. Question: where is the source kept?' },
        { t: 'Build a patch', do: 'Watch a patch being built from the branch.', see: 'A patch listing exactly the components to deploy.' },
        { t: 'Validate and deploy', do: 'Watch the patch being validated, approved and deployed to the target.', see: 'A deployment record with status and log.' },
        { t: 'Roll it back', do: 'Watch the trainer roll the deployment back.', see: 'The target is back to its old version. Question: would a record created after the deploy still exist?' },
        { t: 'Fill in the word map', do: 'Make a table with columns <b>Flosum · Copado · GitHub Actions / Azure</b> and rows: org login, environment, version store, change unit, what to deploy, deploy, approval, rollback.', see: 'Eight rows, three columns, no gaps.' },
        { t: 'Read the brief', do: 'The company: <b>Acme Bank</b>. 3 sandboxes (Dev, UAT, Staging) and Production. The security team will not let source code leave Salesforce. Auditors want every Production change approved by a manager and recorded.', see: 'You know the constraints.' },
        { t: 'Plan the release', do: 'Write Acme Bank’s release process in Flosum: which snapshots, which branch, one patch per release or per story, who approves, which org gets it first.', see: 'A numbered list of 6–10 steps.' },
        { t: 'Plan the rollback', do: 'Write what the team does if Production breaks after a release: who decides, what is rolled back, what is not (data), how they find the cause.', see: 'A short runbook of 4–6 steps.' },
        { t: 'Compare', do: 'In three sentences: why might Acme Bank choose Flosum over the Azure pipelines you built in Class 22?', see: 'An answer that mentions where source is stored, approvals and audit.' }
      ],
      finish: 'You have seen the full Flosum cycle and written a release and rollback plan for a regulated company: the same thinking interviews test.',
      challenge: 'Find one thing Flosum’s rollback cannot do, and design a check in your release plan that would catch that risk before Production.'
    }
  });

  // ===================== CLASS 26 =====================
  set(26, {
    mins: 120,
    topics: 'Salesforce DevOps Center: projects, work items, pipelines and promotion; Gearset: compare and deploy, problem analysis, rollback, CI and backup; choosing between DIY pipelines, DevOps Center, Copado, Flosum and Gearset',
    slides: [
      { type: 'title', kicker: 'Class 26 · Part F wrap-up', title: 'DevOps Center, Gearset & Choosing Your Tools', sub: 'Oka free tool, oka fast tool — inka correct tool enchukune paddhati', tags: ['🎁 DevOps Center', '⚡ Gearset', '⚖️ Decision matrix'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🎁', 'DevOps Center', 'Salesforce’s own, free tool'], ['📝', 'Work items', 'One change, one branch'], ['🛤️', 'Promote', 'Merge + deploy with a click'],
        ['⚡', 'Gearset', 'Compare two orgs and deploy'], ['↩️', 'Rollback', 'Undo a deploy in Gearset'], ['⚖️', 'Choose', 'Which tool for which team']] },

      { type: 'section', kicker: 'Part 1', title: 'Salesforce DevOps Center', sub: 'Change Sets ki asalaina replacement — free' },
      { type: 'image', title: 'DevOps Center: Git for admins, with clicks', src: 'assets/images/devops-center-flow.svg', alt: 'A work item gets a feature branch in GitHub; changes are pulled from a development environment, committed, reviewed and promoted through Integration to Production' },
      { type: 'table', title: 'Work item statuses', head: ['Status', 'What happened'], rows: [
        ['New', 'Created, not started'], ['In Progress', 'Development started: feature branch made'], ['In Review', 'Review created: a pull request in GitHub'],
        ['Ready to Promote', 'Approved, waiting for the pipeline'], ['Promoted', 'Merged and deployed to a stage'], ['Closed', 'Done']],
        hi: 'Work item = Copado user story. Branch peru kuda ade pattern: feature/WI-000001.' },
      { type: 'cards', title: 'DevOps Center in December 2026', cols: 3, cards: [
        ['🏠', 'Built in', 'Turn it on in Setup: no managed package to install or update'], ['🌿', 'GitHub', 'Source control for projects'], ['🛤️', 'Stages', 'Each stage = one org + one branch'],
        ['💥', 'Conflicts', 'Flagged before you promote'], ['🧺', 'Bundles', 'Promote many work items together as a version'], ['🗃️', 'Data deploy', 'Developer preview: not for real releases yet']] },
      { type: 'compare', title: 'DevOps Center vs Change Sets',
        left: { head: '📦 Change Sets', items: ['Only between connected orgs', 'No history, no Git', 'Rebuild the list for every org', 'No conflict checks'] },
        right: { head: '🎁 DevOps Center', kind: 'good', items: ['Any org in the pipeline', 'Every change in GitHub', 'Promote the same work item stage by stage', 'Conflicts found early, all free'] } },

      { type: 'section', kicker: 'Part 2', title: 'Gearset', sub: 'Rendu orgs compare cheyyandi, teda ni deploy cheyyandi' },
      { type: 'flow', title: 'Compare and deploy in Gearset', cols: 5, steps: [
        ['Pick orgs', 'Source and target'], ['Compare', 'New, changed, deleted'], ['Select', 'Tick what to deploy'], ['Problem analysis', 'Missing dependencies added'], ['Validate · deploy', 'Then roll back if needed']] },
      { type: 'cards', title: 'What Gearset offers', cols: 3, cards: [
        ['🔍', 'Compare & deploy', 'Side-by-side diff of two orgs'], ['🩺', 'Problem analysis', 'Fixes common deploy errors before they happen'], ['↩️', 'Rollback', 'Undo a deployment from its history'],
        ['🤖', 'CI jobs & pipelines', 'Automated deploys from Git branches'], ['💾', 'Backup', 'Daily backups of data and metadata'], ['👁️', 'Change monitoring', 'Alerts when someone changes an org directly']],
        note: 'Gearset runs in its own cloud, not inside Salesforce. 30-day free trial, no card needed.' },

      { type: 'section', kicker: 'Part 3', title: 'Choosing Your Tools', sub: 'Andarikante goppa tool kaadu — meeku sarigga saripoye tool' },
      { type: 'table', title: 'The decision matrix', head: ['Tool', 'Best for', 'Runs', 'Cost'], rows: [
        ['GitHub Actions / Azure', 'Developer teams that like code', 'Your CI service', 'Low'], ['DevOps Center', 'Admins leaving Change Sets', 'In Salesforce', 'Free'],
        ['Gearset', 'Fast compare, deploys and backups', 'Gearset cloud', 'Per user'], ['Copado', 'Big programmes, many teams, testing', 'Salesforce + Copado cloud', 'Per user, high'], ['Flosum', 'Regulated, security-first companies', 'In Salesforce', 'Per user']] },
      { type: 'cards', title: 'Questions to ask before choosing', cols: 3, cards: [
        ['👥', 'Who deploys?', 'Admins, developers, or both'], ['🔐', 'Where may code live?', 'Outside Salesforce allowed?'], ['💰', 'Budget', 'Per user per month, times how many users'],
        ['🔗', 'What we already use', 'GitHub, Azure DevOps, Jira'], ['📏', 'How big', 'One team or ten'], ['🧪', 'Testing', 'Unit tests only, or UI tests too']],
        hi: 'Interview lo “ye tool best?” ki correct answer: “team, budget, rules meeda aadharapadi untundi” — tarvata example cheppandi.' },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🎁', 'DevOps Center', 'Free: work items, stages, promote'], ['⚡', 'Gearset', 'Compare, deploy, roll back'], ['⚖️', 'Decision matrix', 'Team, rules, budget'], ['🧠', 'Same ideas', 'Branch, review, promote, test']],
        homework: ['Fill the decision matrix for a 5-admin nonprofit, a 40-developer bank and a 15-person consultancy.', 'Which Part F tool would you learn first for jobs in your city? Check five job posts.', 'Why is a direct deploy (Gearset or Change Set) to an org in a Git pipeline risky?', 'Interview: compare DevOps Center and Copado in four sentences.'] },
      { type: 'title', kicker: 'Part F complete!', title: 'Questions?', sub: 'Ippudu meeku prati pedda Salesforce DevOps tool telusu.', tags: ['Next class → Release management, hotfix & rollback'] }
    ],
    lab: {
      title: 'DevOps Center pipeline, then compare and roll back in Gearset', time: 85,
      goal: 'Turn on DevOps Center, build a two-stage pipeline, take one work item from a development org to Production, then compare two orgs in Gearset, deploy a change and roll it back.',
      before: ['Your <b>acme-dev</b> and <b>acme-prod</b> orgs and your GitHub account.', 'Dev Hub turned on in <b>acme-dev</b> (Class 11) and your <code>sf-devops-training</code> project open in VS Code.', 'Part 2 starts Gearset’s 30-day trial. Start it today only if you can finish steps 15–18 within 30 days.', 'DevOps Center’s screens change between releases: look for the nearest match if a name differs.'],
      steps: [
        { t: 'Turn on DevOps Center', do: 'Log in to <b>acme-prod</b>. Setup → Quick Find <b>DevOps Center</b> → turn it on and accept the terms.', see: 'DevOps Center is enabled.', fix: [['Asked to install a package', 'Your org has the older version: follow the install steps it shows, then continue.']] },
        { t: 'Give yourself access', do: 'Setup → Users → your user → <b>Permission Set Assignments</b>. Assign the DevOps Center permission sets offered (the manager and release manager ones).', see: 'The sets are assigned. The App Launcher now shows <b>DevOps Center</b>.' },
        { t: 'Create the project', do: 'Open DevOps Center → <b>New Project</b>. Name: <b>Acme DevOps Center</b>. Connect your GitHub account when asked and create a <b>new repository</b> <code>acme-devops-center</code>.',
          see: 'The project opens and the repository exists on GitHub.', fix: [['Cannot create the repository', 'Create an empty public repository <code>acme-devops-center</code> on GitHub with a README, then choose it.']] },
        { t: 'Build the pipeline', do: 'Open <b>Pipeline</b>. Keep two stages and remove the rest: <b>Integration</b> and <b>Production</b>. Integration: environment <b>acme-dev</b> (log in), branch <b>integration</b> (create it). Production: environment <b>acme-prod</b>, branch <b>main</b>.',
          see: 'Two stages, each with an org and a branch.' },
        { t: 'Activate the pipeline', do: 'Click <b>Activate</b>.', see: 'The pipeline is active. Stages can no longer be reordered.' },
        { t: 'Add your development environment', do: 'DevOps Center needs <b>source tracking</b> in the org you build in. Developer Edition orgs don’t have it, so use a scratch org. In VS Code’s terminal run the commands below and note the username and password. Then in DevOps Center open <b>Work Items</b>, add a development environment and log in with them.', cmd: 'sf org create scratch --definition-file config/project-scratch-def.json --alias acme-dc-dev --duration-days 30 --target-dev-hub acme-dev\nsf org generate password --target-org acme-dc-dev\nsf org display --target-org acme-dc-dev',
          see: 'acme-dc-dev is listed as a development environment.', fix: [['Login fails', 'Try the other login type (sandbox or production), or use the Instance URL that sf org display shows.'], ['Scratch org limit reached', 'Delete old ones: sf org list, then sf org delete scratch --target-org NAME.']] },
        { t: 'Create a work item', do: 'Work Items → <b>New</b>. Subject: <b>Add Customer Tier to Account</b>. Description: acceptance criteria (Gold, Silver, Bronze).', see: 'A work item <code>WI-000001</code> with status New.' },
        { t: 'Start development', do: 'Open WI-000001. Choose <b>acme-dc-dev</b> and click <b>Start Development</b>.', see: 'Status In Progress, and a branch <code>feature/WI-000001</code> in GitHub.' },
        { t: 'Build the change', do: 'Open the scratch org with <code>sf org open --target-org acme-dc-dev</code>. Account → Fields & Relationships → New: <b>Picklist</b>, label <b>Customer Tier</b>, values Gold, Silver, Bronze. Add it to the Account layout.', see: 'The field exists in acme-dc-dev.' },
        { t: 'Pull and commit', do: 'In the work item click <b>Pull Changes</b>. Select the field <b>Account.Customer_Tier__c</b> (and the layout if you changed it). Message: “Add Customer Tier”. <b>Commit Changes</b>.',
          see: 'The commit appears on the work item and in <code>feature/WI-000001</code> on GitHub.', fix: [['No changes found', 'Wait a minute and pull again: source tracking can lag.']] },
        { t: 'Review', do: 'Click <b>Create Review</b>. Open the link to the pull request on GitHub and look at the files. Back in DevOps Center mark it <b>Ready to Promote</b>.', see: 'Status Ready to Promote, and an open pull request into <code>integration</code>.' },
        { t: 'Promote to Integration', do: 'Open <b>Pipeline</b>. Select WI-000001 under Integration and click <b>Promote</b>.', see: 'The pull request is merged and the field is deployed to acme-dev.' },
        { t: 'Promote to Production', do: 'Promote WI-000001 from Integration to <b>Production</b>.', see: 'Customer Tier exists in acme-prod, and <code>main</code> on GitHub has the change.' },
        { t: 'Close the work item', do: 'Set WI-000001 to <b>Closed</b> and look at its history.', see: 'Every step, with who did it and when.' },
        { t: 'Start the Gearset trial', do: 'Go to <b>gearset.com</b> and start the free trial (no card). Add <b>acme-dev</b> and <b>acme-prod</b> as Salesforce orgs.', see: 'Both orgs are connected in Gearset.' },
        { t: 'Make a difference to find', do: 'In <b>acme-dev</b> add a field to <b>Delivery Order</b>: Text(40), label <b>Gearset Test</b>.', see: 'acme-dev has a field acme-prod does not.' },
        { t: 'Compare and deploy', do: 'In Gearset: <b>Compare and deploy</b>, source <b>acme-dev</b>, target <b>acme-prod</b>, compare. Filter <b>New</b> items, tick <b>Delivery_Order__c.Gearset_Test__c</b>, Next. Read the problem analysis, then <b>Validate</b>, then <b>Deploy</b>.',
          see: 'The deployment succeeds and the field exists in acme-prod.' },
        { t: 'Roll it back', do: 'This deploy skipped Git: acme-prod now differs from <code>main</code> (drift). Open Gearset’s <b>Deployment history</b>, pick this deployment and <b>Roll back</b>.', see: 'Gearset removes Gearset Test from acme-prod. acme-prod matches Git again. Delete the field from acme-dev too.' }
      ],
      finish: 'You took a work item from a development org to Production with DevOps Center, then compared, deployed and rolled back with Gearset, and saw why direct deploys cause drift.',
      challenge: 'Create a second work item that changes the same Account layout as WI-000001 in a new way, and see how DevOps Center warns you about the conflict.'
    }
  });
})();
