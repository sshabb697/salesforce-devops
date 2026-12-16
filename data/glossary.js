window.COURSE = { modules: [] };

COURSE.projectGuide = {
  title: 'Acme Project Portfolio — Visual Guide',
  intro: 'This is the shared hands-on Salesforce app for the course. One simple “Project Portfolio” you deploy once, then reuse in Salesforce CLI, GitHub, Azure DevOps, and Copado labs.',
  sections: [
    {
      title: 'What is this project?',
      text: 'Imagine a small company app that tracks <b>Projects</b> for customers, breaks them into <b>Milestones</b>, and shows whether each project is healthy (Green / Yellow / Red). That is Acme. It is intentionally small so you can practice real DevOps without drowning in complexity.',
      image: { src: 'assets/images/acme-project-overview.jpg', alt: 'Acme Project Portfolio overview poster', caption: 'Four jobs: track projects · milestones · health · practice DevOps' },
      diagramTitle: 'Big picture flow',
      diagram: `
flowchart LR
  USER["👤 Business user"] --> APP["📱 Acme Projects app"]
  APP --> P["📂 Project__c"]
  APP --> M["✅ Milestone__c"]
  P --> H["🚦 Health<br/>Green / Yellow / Red"]
  META["📐 Metadata in Git<br/>acme-salesforce/"] -. deploy .-> APP`
    },
    {
      title: 'Data model (who owns what)',
      text: '<b>Account</b> = customer company (standard). <b>Project__c</b> = a piece of work for that customer. <b>Milestone__c</b> = a step inside the project (created automatically as “Kickoff” by a Flow when you create a Project).',
      image: { src: 'assets/images/acme-data-model.jpg', alt: 'Acme data model Account Project Milestone', caption: 'Account → Project → Milestone' },
      image2: { src: 'assets/images/acme-data-model.svg', alt: 'SVG Acme data model poster', caption: 'Classroom poster — metadata vs data reminder at the bottom' },
      diagramTitle: 'Objects & key fields',
      diagram: `
flowchart TB
  ACC["🏢 Account<br/>Acme Corp"] --> PRJ["📁 Project__c<br/>Website Refresh"]
  PRJ --> F1["Status__c · Budget__c · Health__c"]
  PRJ --> F2["Project_Code__c · Start/End dates"]
  PRJ --> MS["🧩 Milestone__c<br/>Kickoff · Due Date · Completed"]`
    },
    {
      title: 'What is already built for you',
      text: 'The folder <code>acme-salesforce/</code> already contains the blueprint (metadata) plus starter pipelines.',
      bullets: [
        ['Project__c + fields', 'Status, Budget, Health, Project Code, Account lookup, dates'],
        ['Milestone__c', 'Child of Project (master-detail)'],
        ['Apex + trigger + tests', 'ProjectService (no negative budgets), ProjectHealth (colour logic)'],
        ['LWC projectHealthCard', 'Simple health badge for Lightning pages'],
        ['Flow Project_Status_Defaults', 'Creates a Kickoff milestone after Project insert'],
        ['Permission set Project_User', 'Access without editing Profiles'],
        ['App Acme_Projects', 'App Launcher entry with Project & Milestone tabs'],
        ['CI starters', '.github/workflows/ci.yml and azure-pipelines/ci.yml']
      ],
      diagramTitle: 'Inside the Git folder',
      diagram: `
flowchart TB
  ROOT["📂 acme-salesforce"] --> FA["force-app/ — Salesforce metadata"]
  ROOT --> CFG["config/ — scratch org recipe"]
  ROOT --> DATA["data/projects.csv — sample records"]
  ROOT --> SCR["scripts/ — deploy & scratch setup"]
  ROOT --> GH[".github/ — GitHub Actions starter"]
  ROOT --> ADO["azure-pipelines/ — Azure DevOps starter"]`
    },
    {
      title: 'How to create it in Salesforce — two paths',
      text: 'You can build Acme with Setup clicks (to learn) or deploy the ready project with the CLI (recommended for the rest of the course). Both end with the same kind of app.',
      image: { src: 'assets/images/acme-create-paths.svg', alt: 'Two paths: clicks vs Git deploy', caption: 'Path A = learn by clicks · Path B = DevOps-ready deploy' },
      image2: { src: 'assets/images/acme-create-by-clicks.jpg', alt: 'Create Acme by clicks in Setup steps', caption: 'Path A visual — Object Manager → fields → Milestone → permission set → app' }
    },
    {
      title: 'Path B (recommended): deploy with Salesforce CLI',
      text: 'This is the DevOps way: the blueprint lives in Git, and you push it into an org.',
      image: { src: 'assets/images/acme-deploy-steps.jpg', alt: 'Six steps to deploy Acme into Salesforce', caption: 'Folder → CLI → Login → Deploy → Permission set → Open app' },
      steps: [
        ['Open the sample folder', 'cd acme-salesforce'],
        ['Log in to your Dev org', 'sf org login web --alias acme-dev --set-default'],
        ['Deploy metadata', 'sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30'],
        ['Assign access', 'sf org assign permset --name Project_User --target-org acme-dev'],
        ['Open the app', 'sf org open --path /lightning/app/c__Acme_Projects --target-org acme-dev'],
        ['Optional: load sample data', 'sf data upsert bulk --sobject Project__c --file data/projects.csv --external-id Project_Code__c --wait 10 --target-org acme-dev']
      ],
      diagramTitle: 'Deploy path',
      diagram: `
sequenceDiagram
  participant You
  participant CLI as Salesforce CLI
  participant Org as acme-dev org
  You->>CLI: login web (alias acme-dev)
  You->>CLI: project deploy start (force-app)
  CLI->>Org: send metadata + run tests
  Org-->>CLI: Succeeded
  You->>CLI: assign permset Project_User
  You->>Org: App Launcher → Acme Projects`
    },
    {
      title: 'Path A (learning): create with clicks',
      text: 'Use this if you want to feel how Setup builds the same pieces. Later modules still expect the Git folder for automation.',
      steps: [
        ['Create the object', 'Setup → Object Manager → Create → Custom Object → Label Project, Object Name Project (API Project__c).'],
        ['Add fields', 'Status (picklist: Open, In Progress, On Hold, Closed), Budget (Currency), Health (Green/Yellow/Red), Project Code (Text, External ID + Unique), Account (Lookup to Account), Start Date, End Date.'],
        ['Create Milestone', 'Custom Object Milestone__c with Master-Detail to Project, plus Due Date and Completed checkbox.'],
        ['Permission set', 'Setup → Permission Sets → Project User → object + field access + tab visibility.'],
        ['App', 'App Manager → New Lightning App “Acme Projects” → add Project and Milestone tabs.'],
        ['Try it', 'Create a Project record. (In the Git sample, a Flow also creates a Kickoff milestone automatically.)']
      ]
    },
    {
      title: 'How the course uses Acme',
      text: 'One app, many tools — so labs stay interactive instead of inventing new metadata every week.',
      diagramTitle: 'Course journey with Acme',
      diagram: `
flowchart LR
  M1["Module 1<br/>See objects"] --> M2["Module 2<br/>Git commits"]
  M2 --> M3["Module 3<br/>sf retrieve/deploy"]
  M3 --> M4["Module 4<br/>Tests & analyzer"]
  M4 --> M5["Module 5<br/>GitHub Actions"]
  M5 --> M6["Module 6<br/>Azure DevOps"]
  M6 --> M7["Module 7<br/>Copado"]
  M7 --> M8["Module 8<br/>Capstone"]`
    },
    {
      title: '10 tips that make Salesforce DevOps easier',
      text: 'Research-backed habits from Salesforce DX and Well-Architected DevOps patterns — keep this list near your desk.',
      bullets: [
        ['Git is the cookbook', 'Orgs are kitchens. Cook from the book; do not invent secret recipes only in production.'],
        ['Small PRs win', 'One story → one branch → one PR. Giant change sets are hard to review and harder to roll back.'],
        ['Clicks count too', 'Flows and fields need review just like Apex.'],
        ['Permission sets > Profiles in Git', 'Profiles cause merge pain. Keep profiles thin.'],
        ['Validate before you save', 'Use check-only / validate deploys on PRs.'],
        ['Name environments clearly', 'Dev / QA / UAT / Prod — and map each long-lived branch to one org.'],
        ['Automate the boring path', 'Same CLI commands locally and in CI (GitHub Actions or Azure Pipelines).'],
        ['Shift left', 'Catch bugs on the laptop/PR, not after customers feel them.'],
        ['Learn CLI before heavy tools', 'Copado and Lifecycle Center sit on the same foundations.'],
        ['Measure DORA lightly', 'Ship frequency, lead time, failure rate, restore time — improve one notch at a time.']
      ],
      image: { src: 'assets/images/sf-devops-learning-path.jpg', alt: 'Salesforce DevOps learning path', caption: 'Follow this order — it matches how teams successfully adopt DevOps.' },
      image2: { src: 'assets/images/sf-shift-left.jpg', alt: 'Shift left cost poster', caption: 'Cheaper on the left. Expensive on the right.' }
    }
  ]
};

COURSE.cheatsheet = {
  title: 'Salesforce DevOps Cheatsheet',
  intro: 'Short, sourced reminders you can share with non-IT stakeholders. Dig deeper in Module 1 days and the Acme project guide.',
  groups: [
    {
      title: 'From Salesforce Help & Metadata API docs',
      items: [
        ['Bring dependencies', 'Deploy interdependent components together (object + fields + access + tests). Missing “friends” fail or leave empty shells.'],
        ['Validate first', 'Validate / check-only before the real production deploy — especially on a schedule.'],
        ['Clone change sets', 'Uploaded change sets cannot be edited — clone, fix, re-upload.'],
        ['Permission sets > fat Profiles', 'Use permission sets for object/field/Apex/tab access; keep Profiles thin to avoid overwrite risk.'],
        ['Destructive changes', 'Deletes need destructiveChanges (pre/post) via Metadata API / CLI — not change sets.']
      ]
    },
    {
      title: 'From Salesforce Well-Architected (DevOps patterns)',
      items: [
        ['Git is source of truth', 'DX project + source format in a central repo; orgs are built from source.'],
        ['PR for clicks and code', 'Flows/fields get the same review as Apex.'],
        ['CI stages', 'Commit → static analysis → unit tests → validate deploy → UAT → prod with logging/rollback.'],
        ['Short-lived branches', 'Reduce metadata merge pain.'],
        ['Document rollback', 'Practice restore/hotfix paths before you need them.']
      ]
    },
    {
      title: 'From Lifecycle Center / DevOps Center docs',
      items: [
        ['Naming', 'Product is transitioning to Lifecycle Center — both names appear in docs/UI.'],
        ['Work items + pipeline', 'Click promotions with Git underneath — alternative to change sets.'],
        ['Plan stages early', 'Hard to redesign a pipeline after promotions start.'],
        ['GitHub / Bitbucket Cloud', 'Confirm current provider support before promising GitLab or Azure Repos.'],
        ['Limit promoters', 'Only a few users get Deployment Manager rights.']
      ]
    },
    {
      title: 'VS Code + sf CLI deploy run-sheet (worked example)',
      items: [
        ['Generate first', 'sf schema generate sobject/field/tab · sf apex generate class/trigger · sf lightning generate component --type lwc. Edit generated files, do not hand-rename them.'],
        ['Preview → Validate → Deploy', 'sf project deploy preview → validate (tests, no save) → start or quick --job-id. Read Type/Name/Problem/Line on failure.'],
        ['Metadata vs records', 'Objects/Apex/LWC/static resources deploy. Records + Salesforce Files are data: UI, sf data create record, or sf data upsert bulk by External ID.'],
        ['Conflicts / typos', 'CustomObject must be spelled exactly. Conflict = retrieve/merge first; --ignore-conflicts only when certain.'],
        ['Complete the story', 'Tab + permission set + Lightning page, assign permset, open org, verify with SOQL.']
      ]
    },
    {
      title: 'Class 1 memory hooks (Swiggy style)',
      items: [
        ['Food delivery = code delivery', 'Cook (Dev) → pack (package.xml) → pickup (Git/CLI) → QA → UAT → customer home (Prod).'],
        ['package.xml = order bill', 'Only listed components travel. Extra dishes do not appear by accident.'],
        ['Sandbox = kitchen', 'Practice / main kitchen / taste test / final check — never cook in Production first.'],
        ['DevOps engineer = delivery partner', 'Moves the sealed packet through every stop in order.'],
        ['Git = order history', 'Who changed what, when — and how to remake the exact packet.']
      ]
    },
    {
      title: 'Learning order that works',
      items: [
        ['1. Salesforce basics', 'Org, object, field, record, metadata vs data.'],
        ['2. Swiggy metaphor', 'Lock the delivery mental model before tools.'],
        ['3. Git + PRs', 'History, review, small changes.'],
        ['4. Salesforce CLI', 'Retrieve, deploy, validate, scratch orgs.'],
        ['5. Quality gates', 'Tests, Code Analyzer, shift-left.'],
        ['6. Automate & promote', 'GitHub Actions / Azure DevOps, then Copado or Lifecycle Center.']
      ]
    },
    {
      title: 'Salesforce CLI: I want to…',
      items: [
        ['Which orgs do I have? What are the limits?', '<code>sf org list --all</code> · <code>sf org list limits</code> — Day 22'],
        ['What will a retrieve bring down?', '<code>sf project retrieve preview</code> (source-tracked orgs) — Day 23'],
        ['Get everything from an org', '<code>sf project generate manifest --from-org</code>, then retrieve with that manifest — Day 23'],
        ['Give someone access after a deploy', '<code>sf org assign permset --name Project_User --on-behalf-of &lt;username&gt;</code> — Day 24'],
        ['Different values per org, same files', '<code>replacements</code> in <code>sfdx-project.json</code> — Day 25'],
        ['Create a scratch org without waiting', '<code>sf org create scratch … --async</code>, then <code>sf org resume scratch --use-most-recent</code> — Day 26'],
        ['Log in without a browser', '<code>sf org login jwt</code> (company pipelines) or <code>sf org login sfdx-url</code> (practice) — Day 27'],
        ['Read one object, or search for a word', '<code>sf data query</code> (SOQL) or <code>sf data search</code> (SOSL) — Day 28'],
        ['Thousands of records', '<code>sf data import bulk</code> · <code>export bulk</code> · <code>update bulk</code> · <code>upsert bulk</code> · <code>delete bulk</code> — Day 28'],
        ['Run Apex once, or run the tests', '<code>sf apex run --file …</code> or <code>sf apex run test</code> — Day 29']
      ]
    }
  ]
};

COURSE.resources = {
  title: 'Learning Resources Hub',
  intro: 'Official links from the Salesforce + Azure DevOps Learning Tracker Excel, grouped the way beginners study. Prefer these over random blogs.',
  groups: [
    {
      title: 'Free accounts & tools',
      items: [
        ['Salesforce Developer Edition', 'https://developer.salesforce.com/signup', 'Practice org (Weeks 1-8 of the tracker)'],
        ['Azure DevOps', 'https://dev.azure.com/', 'Boards, Repos, Pipelines'],
        ['Salesforce CLI download', 'https://developer.salesforce.com/tools/salesforcecli', 'sf command line'],
        ['Salesforce Extensions for VS Code', 'https://developer.salesforce.com/tools/vscode', 'Editor + org tools'],
        ['Git', 'https://git-scm.com/', 'Install Git'],
        ['sfdx-git-delta (SGD)', 'https://github.com/scolladon/sfdx-git-delta', 'Delta deployments']
      ]
    },
    {
      title: 'Salesforce learning (Trailhead & docs)',
      items: [
        ['Trailhead home', 'https://trailhead.salesforce.com/', 'Free hands-on trails'],
        ['Platform Basics', 'https://trailhead.salesforce.com/modules/starting_force_com', 'Org / app basics'],
        ['Data Modeling', 'https://trailhead.salesforce.com/content/learn/modules/data_modeling', 'Objects & fields'],
        ['Apex Basics & Database', 'https://trailhead.salesforce.com/content/learn/modules/apex_database', 'Apex intro'],
        ['Apex Testing', 'https://trailhead.salesforce.com/content/learn/modules/apex_testing', '75% coverage mindset'],
        ['Data Security', 'https://trailhead.salesforce.com/content/learn/modules/data_security', 'Profiles & permission sets'],
        ['Change Set Development', 'https://trailhead.salesforce.com/content/learn/modules/change-set-development', 'Outbound/inbound'],
        ['App Lifecycle & Development Models', 'https://trailhead.salesforce.com/content/learn/modules/application-lifecycle-and-development-models', 'Release path'],
        ['Salesforce DX Developer Guide', 'https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm', 'CLI, scratch, CI'],
        ['CLI Command Reference', 'https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_unified.htm', 'Every sf command'],
        ['Metadata API Guide', 'https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm', 'What metadata is'],
        ['JWT auth for CI', 'https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-jwt-flow.html', 'Headless login']
      ]
    },
    {
      title: 'Microsoft Learn (Azure DevOps)',
      items: [
        ['What is Azure DevOps?', 'https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops', 'Big picture'],
        ['Azure Boards', 'https://learn.microsoft.com/en-us/azure/devops/boards/get-started/what-is-azure-boards', 'Epics / stories'],
        ['Create a Git repo', 'https://learn.microsoft.com/en-us/azure/devops/repos/git/create-new-repo', 'Repos'],
        ['Pull requests', 'https://learn.microsoft.com/en-us/azure/devops/repos/git/about-pull-requests', 'Code review'],
        ['Branch policies', 'https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies?view=azure-devops', 'Require reviewers'],
        ['Create your first pipeline', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/create-first-pipeline', 'Hello World YAML'],
        ['Key pipeline concepts', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/key-pipelines-concepts', 'Stages/jobs/steps'],
        ['YAML schema', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/yaml-schema/', 'Reference'],
        ['Variable groups', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/library/variable-groups', 'Shared settings'],
        ['Secure files', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/library/secure-files', 'server.key store'],
        ['Environments & approvals', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/process/environments', 'Manual gates'],
        ['Key Vault in pipelines', 'https://learn.microsoft.com/en-us/azure/devops/pipelines/release/azure-key-vault', 'Enterprise secrets'],
        ['Pro Git book (free)', 'https://git-scm.com/book/en/v2', 'Deep Git learning']
      ]
    },
    {
      title: 'How the 40-day Excel tracker maps to this course',
      items: [
        ['Weeks 1-2 Salesforce basics', '#day-1', 'Module 1: Salesforce intro, objects, Apex/Flow, metadata, sandboxes, change sets'],
        ['Weeks 3-4 Azure DevOps basics', '#day-14', 'Module 2 Git + Module 6 Boards/Repos/YAML intro'],
        ['Weeks 5-6 Salesforce DevOps tools', '#project', 'Acme sample + Module 3 CLI + Module 4 quality'],
        ['Week 7 Connect ADO + Salesforce', '#cheatsheet', 'JWT + secure files + validate/deploy pipelines'],
        ['Week 8 Real-world habits', '#resources', 'Branching, delta (SGD), Key Vault, rollback, end-to-end']
      ]
    }
  ]
};

COURSE.setup = {
  intro: 'Tick each item as you go. Use a <b>personal Developer Edition org</b> and free accounts, so you can break things safely. Students should finish this before Day 1. The shared hands-on app lives in <code>acme-salesforce/</code> (Project Portfolio). Optional: follow the companion Excel <code>Salesforce_AzureDevOps_Learning_Tracker_with_Links.xlsx</code> day-by-day — its links are mirrored under <a href="#resources">Resources</a>.',
  items: [
    ['Salesforce Developer Edition org (x2)', 'Sign up at <a href="https://developer.salesforce.com/signup" target="_blank">developer.salesforce.com/signup</a>. One org will act as "Dev", the other as "Prod". Also enable <b>Dev Hub</b> in one of them (Setup → Dev Hub).'],
    ['Git', 'Install from <a href="https://git-scm.com" target="_blank">git-scm.com</a>, then configure your identity.', 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main'],
    ['Node.js LTS + Salesforce CLI (sf v2 only)', 'Install Node.js LTS (20+ recommended) from <a href="https://nodejs.org" target="_blank">nodejs.org</a>, then install Salesforce CLI. In 2026 use <code>sf</code> only — the old <code>sfdx force:*</code> commands are deprecated.', 'node -v && npm -v\nnpm install --global @salesforce/cli\nsf --version              # expect sf/2.x\nsf update stable\nsf plugins install code-analyzer      # used from Day 32\nsf plugins install sfdx-git-delta     # used from Day 35'],
    ['VS Code + Salesforce Extension Pack', 'Install <b>VS Code 1.90+</b>, open Extensions (<code>Ctrl+Shift+X</code>), search <b>Salesforce Extension Pack</b> and Install. Install <b>JDK 21+</b> (e.g. from adoptium.net), then in Settings search <code>apex</code> and set <code>salesforcedx-vscode-apex.java.home</code> if Apex language support needs it. Restart VS Code. The pack includes Salesforce Core, Apex Replay Debugger and (in current packs) Agentforce tooling — you do not need separate installs for this course.'],
    ['Acme sample project', 'Open the course folder <code>acme-salesforce/</code>. This is the Project Portfolio app used in CLI, GitHub, Azure DevOps and Copado labs. Read its README, then deploy when your orgs are ready.', 'cd acme-salesforce\nsf org login web --alias acme-dev --set-default\nsf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30\nsf org assign permset --name Project_User --target-org acme-dev'],
    ['GitHub account', 'Free account at <a href="https://github.com" target="_blank">github.com</a>. GitHub Actions minutes are free for public repos. Later, push <code>acme-salesforce</code> as its own repo (or keep it inside this course repo while learning).'],
    ['Azure DevOps organization', 'Free at <a href="https://dev.azure.com" target="_blank">dev.azure.com</a>. Request the free parallel job grant for private projects (it can take 2–3 business days, so do it early!).'],
    ['OpenSSL', 'Bundled with Git for Windows (Git Bash). Used to create the certificate for JWT authentication.', 'openssl version'],
    ['Copado trial (Module 7)', 'Request a Copado trial or Trailhead Playground with Copado from copado.com (optional; you can follow the demos without it).']
  ],
  gallery: [
    {
      title: '1) Salesforce DX mindset',
      text: 'Git repo is the source of truth — not the org. That is why VS Code + <code>sf</code> comes before click-only deploys.',
      src: 'assets/images/vscode-foundations-dx.jpg',
      alt: 'Salesforce DX foundations: old org-driven way vs source-driven DX',
      caption: 'Old way: Change Sets · Org is truth · manual. DX way: sf project deploy · Git is truth · automated.'
    },
    {
      title: '2) Use sf v2 only (not sfdx)',
      text: 'Old command on the left, current command on the right. Learn the right column.',
      src: 'assets/images/vscode-cli-v2-migration.jpg',
      alt: 'Deprecated sfdx commands mapped to current sf v2 commands',
      caption: 'sfdx force:source:deploy → sf project deploy start · force:auth:web:login → sf org login web'
    },
    {
      title: '3) Install Node + Salesforce CLI',
      text: 'Run these in a terminal, then prove it worked with <code>sf --version</code>.',
      src: 'assets/images/vscode-install-cli.jpg',
      alt: 'Install Everything commands for Node and Salesforce CLI',
      caption: 'npm install --global @salesforce/cli · sf --version · sf update stable'
    },
    {
      title: '4) Salesforce Extension Pack in VS Code',
      text: 'Extensions panel (<code>Ctrl+Shift+X</code>) → search <b>Salesforce Extension Pack</b> → Install. Then JDK 21+ and restart.',
      src: 'assets/images/vscode-extension-pack.jpg',
      alt: 'VS Code Setup for Salesforce: Extension Pack table',
      caption: 'Salesforce Core = Apex IntelliSense, SOQL, Org Auth, Deploy/Retrieve.'
    },
    {
      title: '5) Project structure you should recognise',
      text: 'All deployable metadata lives under <code>force-app/main/default/</code>: classes, lwc, objects, flows, triggers.',
      src: 'assets/images/vscode-project-structure.jpg',
      alt: 'DX project structure with force-app main default folders',
      caption: 'sf project generate --name MyProject creates this shape.'
    },
    {
      title: '6) Explore the created project in VS Code',
      text: 'Open the project folder (not a single file). Explorer shows <code>config/</code>, <code>sfdx-project.json</code>, <code>.forceignore</code> and your source folders.',
      src: 'assets/images/vscode-explore-project.jpg',
      alt: 'VS Code Explorer showing a DX project and project-scratch-def.json',
      caption: 'config/project-scratch-def.json is the scratch-org recipe.'
    },
    {
      title: '7) Authorize an org from VS Code',
      text: 'Command Palette → <b>SFDX: Authorize an Org</b>, or terminal <code>sf org login web --alias acme-dev --set-default</code>. Bottom bar should show your default org alias.',
      src: 'assets/images/vscode-authorize-org.jpg',
      alt: 'VS Code with DX project Explorer and successful org authorization output',
      caption: 'OUTPUT panel proves login succeeded. Pick easy aliases: acme-dev, acme-prod.'
    }
  ]
};

COURSE.glossary = [
  ['Salesforce', 'A cloud CRM and app platform where companies manage customers, deals, service cases, marketing and custom business processes in one shared system.'],
  ['CRM', 'Customer Relationship Management — keeping a shared record of who customers are, what happened with them, and what should happen next.'],
  ['Cloud (business meaning)', 'Software you use over the internet in a browser or app. The vendor hosts it; your company does not install a giant program on every laptop.'],
  ['Object', 'A type of thing you track in Salesforce — like a table. Examples: Account (companies), Contact (people), Case (support tickets).'],
  ['Field', 'A single piece of information on an object — like a column. Examples: Name, Email, Amount, Status.'],
  ['Record', 'One real example of an object — like a row. Example: the Account record for "Acme Corp".'],
  ['Flow', 'Salesforce\'s click-based automation tool. Admins build if-this-then-that processes without writing traditional code.'],
  ['Apex', 'Salesforce\'s programming language (similar to Java) used when clicks are not enough — complex logic, integrations, automated tests.'],
  ['LWC (Lightning Web Components)', 'Modern UI building blocks (web components) developers use to create custom screens in Salesforce.'],
  ['Admin (Salesforce)', 'A builder who mostly configures with clicks: objects, fields, flows, security, page layouts.'],
  ['Source-driven development', 'A way of working where Git (not a Salesforce org) is the source of truth. You build from source and deploy to orgs.'],
  ['Org-based development', 'A way of working where the Salesforce org holds the latest truth and people often move changes with change sets or manual setup.'],
  ['Package-based development', 'Shipping Salesforce metadata as versioned packages (often unlocked packages) so teams can install and upgrade modules cleanly.'],
  ['Shift-left', 'Finding and fixing problems earlier (on a laptop or in a Pull Request) where fixes are cheaper than in production.'],
  ['Quality gate', 'A pass/fail checkpoint in the release path — for example tests, code scan, validate deploy, or business approval.'],
  ['RACI', 'A simple responsibility chart: Responsible, Accountable, Consulted, Informed — who does the work and who signs off.'],
  ['Lifecycle Center / DevOps Center', 'Salesforce\'s native work-item and pipeline experience for promoting changes with Git under the hood (product naming has been evolving).'],
  ['DevOps', 'A way of working where the people who build software and the people who release it work as one team, using automation so changes reach users quickly and safely.'],
  ['Org', 'A single Salesforce environment (like a separate copy of the Salesforce app) with its own data, users and configuration.'],
  ['Sandbox', 'A copy of your production org used for building and testing, so mistakes do not affect real users.'],
  ['Scratch org', 'A short-lived, disposable org created from a config file. Think of it as a "clean whiteboard" you wipe after use.'],
  ['Metadata', 'The configuration that defines your app: objects, fields, flows, Apex, layouts. Data is the records; metadata is the shape of the app.'],
  ['Change set', 'Salesforce\'s built-in, click-based way to move metadata between connected orgs. Simple, but manual and hard to repeat.'],
  ['Git', 'A tool that records every version of your files, so you can see who changed what and go back in time.'],
  ['Repository (repo)', 'A project folder tracked by Git, including its full history.'],
  ['Commit', 'A saved snapshot of changes with a message describing why they were made.'],
  ['Branch', 'A parallel line of work. You can experiment on a branch without disturbing the main version.'],
  ['Merge', 'Combining the changes from one branch into another.'],
  ['Pull Request (PR)', 'A request to merge a branch, where teammates review the change and automated checks run first.'],
  ['Merge conflict', 'When two people changed the same lines differently, so Git needs a human to decide which version to keep.'],
  ['CI (Continuous Integration)', 'Automatically building and testing every change as soon as it is pushed.'],
  ['CD (Continuous Delivery/Deployment)', 'Automatically getting tested changes ready for (or into) production.'],
  ['Pipeline', 'An automated assembly line of steps (validate, test, deploy) that each change goes through.'],
  ['Salesforce CLI (sf)', 'A command-line tool to log in to orgs, retrieve and deploy metadata, run tests and create scratch orgs.'],
  ['package.xml (manifest)', 'A list of the metadata components you want to retrieve or deploy.'],
  ['Destructive changes', 'A manifest listing components to <b>delete</b> from the target org.'],
  ['Validation (check-only deploy)', 'A deployment dry-run: everything is checked and tests run, but nothing is saved.'],
  ['Quick deploy', 'Deploying a recently validated package without re-running tests, which makes release-night deployments much faster.'],
  ['Code coverage', 'The percentage of Apex code lines executed by tests. Production deploys need at least 75%.'],
  ['JWT auth', 'A way for a robot (pipeline) to log in to Salesforce using a certificate instead of a password.'],
  ['Connected App / External Client App', 'A Salesforce configuration that lets external tools (like a pipeline) connect securely through OAuth.'],
  ['Dev Hub', 'The org that owns and creates your scratch orgs and packages.'],
  ['Unlocked package', 'A versioned bundle of metadata you can install, upgrade and roll back, like an app from an app store.'],
  ['Delta deployment', 'Deploying only what changed between two Git commits instead of everything.'],
  ['Static code analysis', 'Automatically scanning code for bugs, security issues and bad practices without running it (e.g., Salesforce Code Analyzer/PMD).'],
  ['GitHub Actions', 'GitHub\'s built-in automation service that runs workflows (YAML files) on events like push or pull request.'],
  ['Azure DevOps (ADO)', 'Microsoft\'s suite for planning (Boards), code (Repos), automation (Pipelines), testing and packages (Artifacts).'],
  ['YAML', 'A human-readable text format used to describe pipelines. Indentation matters!'],
  ['Runner / Agent', 'The machine that actually executes pipeline steps.'],
  ['Secret / Secure file', 'Encrypted values (passwords, keys) stored in the CI tool, never in code.'],
  ['Service connection', 'In Azure DevOps, a saved, secure link to an external system.'],
  ['Environment (CI)', 'A named deployment target (e.g., UAT, Prod) that can require approvals before a pipeline deploys to it.'],
  ['Copado', 'A Salesforce-native DevOps platform with user stories, pipelines and promotions managed through clicks.'],
  ['DevOps Center', 'Salesforce\'s free, built-in tool for managing work items and promoting changes through a pipeline using Git under the hood.'],
  ['Back-promotion', 'Copying changes that reached a higher environment back down to lower environments so they stay in sync.'],
  ['Hotfix', 'An urgent fix applied to production outside the normal release cycle.'],
  ['Rollback', 'Undoing a deployment to return to the previous working state.'],
  ['Shift left', 'Finding problems earlier (on the developer\'s machine or in the PR) where they are cheaper to fix.'],
  ['DORA metrics', 'Four measures of DevOps performance: deployment frequency, lead time for changes, change failure rate and time to restore service.']
];
