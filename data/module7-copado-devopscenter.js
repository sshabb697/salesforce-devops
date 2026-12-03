COURSE.modules.push({
  title: 'Copado & Lifecycle Center (DevOps Center)',
  icon: '🧭',
  color: '#00a1e0',
  summary: 'Click-based Salesforce DevOps: Copado stories & promotions; Lifecycle Center (formerly DevOps Center) work items & pipelines; choosing the right tool.',
  days: [
    {
      id: 'copado-architecture-credentials-environments-pipelines',
      t: 'Copado Architecture: Credentials, Environments & Pipelines',
      mins: 90, level: 'Intermediate', tags: ['copado', 'pipeline', 'architecture'],
      obj: ['Explain how Copado works on top of Git and Salesforce', 'Configure credentials, environments and a pipeline', 'Map Copado concepts to what you built in Modules 5–6'],
      analogy: { icon: '🚌', text: 'If GitHub Actions and Azure DevOps are like building your own car, Copado is a bus service with fixed routes. You do not build the engine. You decide the stops (environments), the route (pipeline) and who rides (user stories). Copado drives, using Git and the Salesforce APIs under the hood.' },
      diagram: `
flowchart LR
  subgraph COPADO["🧭 Copado (managed package in a Salesforce org)"]
    US["📝 User Stories"] --> PRM["🚚 Promotions"]
    PIPE["🛤️ Pipeline<br/>Dev → QA → UAT → Prod"]
    CRED["🔑 Credentials<br/>one per org"]
  end
  US -- "commit" --> GIT["🌿 Git repo<br/>feature/US-0001 branches"]
  PRM -- "deploy" --> ORGS["☁️ QA / UAT / Prod orgs"]
  PIPE --- PRM
  CRED --- ORGS`,
      concepts: [
        ['Where Copado runs', 'Copado is installed as a managed package in a Salesforce org (often production or a dedicated Copado org), with a backend that runs the Git and deploy jobs.'],
        ['Core records', '<b>Credential</b> (an authenticated org), <b>Environment</b>, <b>Git Repository</b>, <b>Pipeline</b> with Pipeline Connections (source → destination + branch), <b>Project</b>, <b>Release</b> and <b>User Story</b>.'],
        ['Branch model', 'Environment branches (dev, qa, uat, main) plus a feature branch per user story. This is the "environment branches" strategy from Day 20.'],
        ['Concept mapping', 'User story ≈ feature branch + PR · Promotion ≈ merge + deploy job · Quality gate ≈ required status check · Back-promotion ≈ back-merge.']
      ],
      quiz: [
        ['In Copado, what represents an authenticated Salesforce org?', ['Pipeline', 'Credential', 'Release', 'Project'], 1, 'Credentials store the org connection.'],
        ['Copado\'s default branching model is closest to…', ['Trunk-based', 'Environment branches', 'No Git at all', 'Forking'], 1, 'Each environment maps to a long-lived branch.']
      ],
      lab: {
        title: 'Set up a Copado pipeline',
        goal: 'Configure Copado for Acme (use a Copado trial, or follow the instructor demo and document each record).',
        steps: [
          'Create Credentials for Dev, QA (or UAT) and Production orgs.',
          'Connect your Git repository (GitHub or Azure Repos) and create the branches dev, uat and main.',
          'Create a Pipeline with connections Dev → UAT → Production, each mapped to a branch.',
          'Create a Project linked to the Pipeline.',
          'Draw the setup and label each Copado record with its equivalent from GitHub Actions or ADO.'
        ],
        verify: 'The pipeline shows the "Pipeline Manager" view with 3 environments.',
        challenge: 'Find where Copado stores the deployment job logs and compare them with ADO run logs.'
      },
      teach: ['Many enterprise learners use Copado at work. Invite them to share their real pipeline (sanitised).']
    },
    {
      id: 'copado-user-stories-commits-promotions-back',
      t: 'Copado User Stories, Commits, Promotions & Back-Promotions',
      mins: 120, level: 'Intermediate', tags: ['copado', 'user-story', 'promotion', 'back-promotion'],
      obj: ['Commit metadata to a user story', 'Promote and deploy through environments', 'Back-promote to keep lower environments in sync'],
      analogy: { icon: '📦', text: 'A user story is a labelled parcel. You put your changes in it (commit), the parcel moves from depot to depot (promotion), and a copy is sent back to the earlier depots (back-promotion) so every depot has the same stock.' },
      diagram: `
flowchart LR
  DEV["🧪 Dev org"] -- "1️⃣ Commit changes<br/>to US-0042" --> FB["🌿 feature/US-0042"]
  FB -- "2️⃣ Promote & Deploy" --> UAT["🎭 UAT (uat branch)"]
  UAT -- "3️⃣ Promote & Deploy" --> PROD["🌍 Prod (main)"]
  PROD -. "4️⃣ Back-promote" .-> DEV2["🧪 Other Dev orgs"]`,
      concepts: [
        ['Commit Changes page', 'Select metadata from the org (by type and name, or recently changed), then Copado commits it to the story\'s feature branch.'],
        ['Promotion', 'Groups one or more user stories from a source to a destination environment. Copado merges the branches and deploys.'],
        ['Validation', 'Run "Validate" on a user story or promotion (a check-only deploy) before promoting.'],
        ['Back-promotion', 'Pushes stories that are already in a higher environment down to other environments, which reduces drift and conflicts.']
      ],
      pitfall: 'Committing whole Profiles from the Commit Changes page. Use Copado\'s permission handling features or commit permission sets instead, just as on Day 10.',
      quiz: [
        ['What does a promotion contain?', ['One org credential', 'One or more user stories moving source → destination', 'A Git repo', 'A Copado license'], 1, 'Promotions batch stories for a hop.'],
        ['Why back-promote?', ['To delete stories', 'To keep lower environments in sync and avoid conflicts', 'To skip testing', 'Required by Salesforce'], 1, 'In-sync environments mean fewer surprise conflicts later.']
      ],
      lab: {
        title: 'Ship US-0042 with Copado',
        goal: 'Promote a user story from Dev to Production.',
        steps: [
          'Create user story US-0042, "Add Project Priority picklist", in your Copado project.',
          'Build the field in the Dev org, then use Commit Changes to commit it to the story.',
          'Validate the story against UAT, then promote and deploy it.',
          'Promote from UAT to Production.',
          'Back-promote the story to a second Dev environment (if configured).',
          'Open the Git repo and find the feature branch and merge commits that Copado created.'
        ],
        verify: 'The field is in Production, and Git shows the Copado-created history.',
        challenge: 'Create a deliberate conflict between two stories and use Copado\'s conflict resolution.'
      },
      teach: ['Show the Git history Copado produces, so learners see that no magic is involved. It is the same Git you learned in Module 2.']
    },
    {
      id: 'copado-quality-gates-automated-testing-data',
      t: 'Copado Quality Gates, Automated Testing & Data Deploy',
      mins: 90, level: 'Advanced', tags: ['copado', 'quality-gates', 'robotic-testing', 'data-deploy'],
      obj: ['Configure quality gates (static analysis, tests, approvals)', 'Understand Copado Robotic Testing and CI integrations', 'Move reference data with Copado Data Deploy'],
      analogy: { icon: '🚧', text: 'Quality gates are toll booths on the bus route. At each booth, the bus must show a valid ticket: tests passed, code scanned, manager approved. No ticket, no passage.' },
      diagram: `
flowchart LR
  US["📝 User Story"] --> G1{"🔍 Static analysis<br/>(PMD / Code Analyzer)"}
  G1 --> G2{"🧪 Apex tests ≥ threshold"}
  G2 --> G3{"🤖 Robotic UI tests"}
  G3 --> G4{"🧑‍⚖️ Approval"}
  G4 --> PROMO["🚚 Promote"]
  DD["🗃️ Data Deploy<br/>reference data templates"] --> PROMO`,
      concepts: [
        ['Quality gate rules', 'Attach checks such as static code analysis, Apex test coverage thresholds, Copado Robotic Testing suites and manual approvals to pipeline stages or actions (commit, promote, deploy).'],
        ['Robotic testing', 'Copado Robotic Testing uses Robot Framework (QWords) to automate UI regression tests, which closes the top layer of the test pyramid.'],
        ['Data deploy', 'Data templates move related records (e.g., CPQ configuration and product catalogue) between orgs, with external ID matching.'],
        ['Extending Copado', 'Copado functions and job templates can call custom scripts (e.g., your sgd or Code Analyzer commands) inside Copado pipelines.']
      ],
      quiz: [
        ['Which layer of the test pyramid does Copado Robotic Testing target?', ['Unit', 'Integration', 'UI / end-to-end', 'None'], 2, 'It automates browser-based UI tests.'],
        ['What is a common Data Deploy use case?', ['Moving Apex', 'Moving CPQ configuration / reference data between orgs', 'Creating scratch orgs', 'Git merges'], 1, 'Config-as-data is a classic Salesforce challenge.']
      ],
      lab: {
        title: 'Gate the UAT → Prod hop',
        goal: 'Add quality gates and a data template.',
        steps: [
          'Add a static analysis gate and an Apex test gate (coverage threshold of 80%) on promotions to Production.',
          'Add a manual approval gate for the Release Manager.',
          'Try to promote a story with a PMD violation and confirm that it is blocked.',
          'Use the course sample in <code>acme-salesforce/</code> (Project__c + Milestone__c + Project_User). Create a Data Deploy template for Project__c using <code>Project_Code__c</code> (see <code>data/projects.csv</code>).',
          'Deploy the template from UAT to a Dev org.'
        ],
        verify: 'The gate blocks the bad story, and the data template moves related records.',
        challenge: 'Record a simple Robotic Testing script that creates a Project and checks the Health field.'
      },
      teach: ['Ask learners: "Which of these gates did you build yourself in GitHub Actions and ADO?" (All of them.)']
    },
    {
      id: 'lifecycle-center-devops-center-work-items',
      t: 'Lifecycle Center (DevOps Center): Work Items, Pipelines & Promotion',
      mins: 90, level: 'Intermediate', tags: ['lifecycle-center', 'devops-center', 'work-items', 'admins'],
      obj: [
        'Explain Lifecycle Center naming and how it differs from change sets',
        'Track changes with work items and promote through stages',
        'List setup gotchas: Git provider limits, pipeline planning, permission sets'
      ],
      analogy: { icon: '🎛️', text: 'Lifecycle Center (you may still see "DevOps Center" in older docs) is Salesforce\'s own release control panel. Admins click "track" and "promote" while Git keeps history — like a dashcam on every journey.' },
      diagram: `
flowchart LR
  WI["📝 Work Item WI-000003"] --> DEV["🧪 Dev sandbox<br/>pull changes"]
  DEV -- "commit" --> GH["🐙 GitHub / Bitbucket Cloud<br/>feature branch"]
  GH -- "review & merge PR" --> INT["🔗 Integration stage"]
  INT -- "promote" --> UAT["🎭 UAT stage"]
  UAT -- "promote" --> PROD["🌍 Production"]`,
      concepts: [
        ['Name change', 'Salesforce Help (from Oct 2026): DevOps Center is transitioning to <b>Lifecycle Center</b>. Expect both names in UI/docs for a while.'],
        ['What it is', 'Native (and/or package-era) Git-backed promotions with work items and pipelines — a click-friendly alternative to change sets.'],
        ['Permission sets', 'Lifecycle Center Admin, User, Deployment Manager (and Testing Manager where available). Limit who can promote to production.'],
        ['Git providers', 'GitHub cloud (incl. Enterprise Cloud) and Bitbucket Cloud. Self-hosted GitHub / GitLab / Azure Repos are commonly called out as gaps — confirm current Help before promising them.'],
        ['Plan pipelines first', 'Help warns: plan stages carefully; you cannot freely reshape a pipeline after promotions have started.'],
        ['.forceignore + DX repo', 'Use a Salesforce DX repo (<code>sfdx-project.json</code>). Configure .forceignore before the first commit.'],
        ['Coexistence with pro-code', 'CLI users can work the same branches; add GitHub Actions checks on PRs for extra gates.']
      ],
      quiz: [
        ['Lifecycle Center keeps which system as source of truth?', ['Only the production org', 'Git / version control', 'Excel', 'Change sets'], 1, 'Changes are committed to source control; orgs are stages.'],
        ['A common setup warning from Salesforce Help is…', ['Never use UAT', 'Plan pipeline stages before promoting — hard to change later', 'Profiles are required in every commit', 'Git is optional'], 1, 'Pipeline design is sticky once promotions begin.']
      ],
      lab: {
        title: 'Admin-friendly promotions',
        goal: 'Deliver a change through Lifecycle Center / DevOps Center the way an admin would (or document the instructor demo).',
        steps: [
          'In the hub/prod org: open Lifecycle Center (or Setup → DevOps Center), assign Admin/User/Deployment Manager permission sets as needed.',
          'Connect GitHub (or Bitbucket Cloud) and create/select a DX repository.',
          'Build a pipeline (e.g., Integration → UAT → Production). Write down why you chose those stages before activating.',
          'Create a work item, make a click change in Dev (list view / layout), commit, and promote stage by stage.',
          'Optional: add a GitHub Actions smoke workflow on the repo and watch it on the PR.'
        ],
        verify: 'Work item reaches the final stage and Git shows the related commits/PR.',
        challenge: 'Make a CLI commit on the same feature branch and confirm Lifecycle Center still reflects it.'
      },
      teach: ['Show the official Help rename note so learners are not confused by mixed branding.', 'Great for mixed classrooms: admins drive, developers observe, then swap.']
    },
    {
      id: 'choosing-your-toolchain-native-commercial-or',
      t: 'Choosing Your Toolchain: Native, Commercial or Custom',
      mins: 75, level: 'Advanced', tags: ['tool-selection', 'architecture', 'strategy'],
      obj: ['Compare change sets, DevOps Center, Copado and other commercial tools, and custom CI/CD', 'Use a weighted decision matrix', 'Design hybrid toolchains'],
      analogy: { icon: '🧰', text: 'Choosing DevOps tools is like choosing transport for a company. You can use public buses (native tools), hire a full-service coach company (commercial platforms like Copado or Gearset) or run your own fleet (custom pipelines). Each is right for some trips, and many companies use a mix.' },
      diagram: `
quadrantChart
  title Control vs Ease of adoption
  x-axis Low ease of adoption --> High ease of adoption
  y-axis Low flexibility --> High flexibility
  quadrant-1 Easy and flexible
  quadrant-2 Powerful, needs skills
  quadrant-3 Limited
  quadrant-4 Easy, opinionated
  Change Sets: [0.75, 0.1]
  DevOps Center: [0.8, 0.35]
  Copado: [0.6, 0.65]
  Gearset: [0.7, 0.6]
  GitHub Actions custom: [0.3, 0.9]
  Azure DevOps custom: [0.25, 0.88]`,
      concepts: [
        ['Native', 'Change sets (simple, no Git) and DevOps Center (free, Git-backed, admin-friendly, fewer advanced features).'],
        ['Commercial', 'Copado, Gearset, Flosum, AutoRABIT, Blue Canvas and others. They are fast to adopt and include compliance features, but cost licences and are opinionated.'],
        ['Custom', 'GitHub Actions or Azure DevOps with the sf CLI. They offer maximum control and low licence cost, but you need DevOps engineers to build and maintain them.'],
        ['Decision criteria', 'Team skills (admin-heavy vs dev-heavy), compliance needs, budget, existing enterprise tooling, scale and release cadence.']
      ],
      quiz: [
        ['An admin-heavy team of 4 with no budget. Best start?', ['Custom ADO with templates', 'DevOps Center', 'Build your own CLI tool', 'Stay on change sets forever'], 1, 'It is free, Git-backed and click-friendly.'],
        ['Main trade-off of custom pipelines?', ['No Git', 'Maximum control but you own the maintenance', 'Cannot run tests', 'Only for packages'], 1, 'Flexibility comes with engineering cost.']
      ],
      lab: {
        title: 'Tool selection recommendation',
        goal: 'Produce a decision matrix and recommendation for two scenarios.',
        steps: [
          'Scenario A: a 4-admin nonprofit with monthly changes. Scenario B: a 60-person bank with SOX compliance and 3 Salesforce orgs.',
          'Create a weighted matrix (criteria × weight × score) for DevOps Center, Copado, a commercial alternative, GitHub Actions and ADO.',
          'Recommend a toolchain for each scenario, including any hybrid (e.g., DevOps Center + GitHub Actions checks).',
          'List the migration steps from change sets to your recommendation.',
          'Module 7 wrap-up: present your recommendation in 5 slides.'
        ],
        verify: 'Both recommendations are justified with scores and risks.',
        challenge: 'Estimate the 3-year total cost of ownership for scenario B.'
      },
      teach: ['Stay vendor-neutral. Learners will work in many different stacks.', 'The quadrant positions are discussion starters, not facts, so ask learners to move them.']
    }
  ]
});
