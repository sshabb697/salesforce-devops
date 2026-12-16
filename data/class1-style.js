/**
 * Class 1 teaching overlays — Roman Telugu + quick recap for every day.
 * Merged in assets/app.js. Day-level hinglish/recap in module files wins if present.
 */
COURSE.class1Style = {
  // —— Module 1 leftovers ——
  'Salesforce Use Cases — Everyday Business Stories': {
    hinglish: 'Salesforce oka mall laantidi — Sales, Service, Marketing veru veru shops. Oka tappu change chaala shops ni paadu cheyagaladu.',
    recap: {
      remember: [
        ['One platform, many jobs', 'Sales / Service / Marketing / custom apps share one customer ID.'],
        ['Use cases need safe delivery', 'Prati shop change Production varaku jaagrathaga vellali.'],
        ['Monday-morning risk', 'Ye process aagipothe business aagipothundo — daanini mundu protect cheyyandi.']
      ],
      interview: ['Name three Salesforce use cases and who uses them.', 'Why do use cases matter for DevOps?'],
      next: 'Org, Object, Field, Record + metadata vs data'
    }
  },
  'Basic Concepts You Need Before Salesforce DevOps': {
    hinglish: 'Org = building. Object = cabinet. Field = blank. Record = nimpina form. Metadata = blueprint; Data = content.',
    recap: {
      remember: [
        ['Org → Object → Field → Record', 'Building → cabinet → blank → filled form.'],
        ['Metadata vs data', 'Blueprint travel chestundi; customer rows saadharanamga vellavu.'],
        ['Clicks also create deployables', 'Flow, field kuda Git loki vastayi.']
      ],
      interview: ['Is a new Account field metadata or data?', 'What is an Org in one sentence?'],
      next: 'What DevOps really means for Salesforce'
    }
  },
  'Who Does What? Roles in a Salesforce DevOps Team': {
    hinglish: 'Kitchen (admin/dev), rider (release manager), customer sign-off (business) — andaru oke Git bill follow avutaru.',
    recap: {
      remember: [
        ['Four jobs', 'Admin, Developer, Release manager, Business owner.'],
        ['One Git for clicks and code', 'Do sources of truth = drift.'],
        ['RACI', 'Responsible does; Accountable signs off.']
      ],
      interview: ['Who should review a Flow?', 'What does RACI Accountable mean?'],
      next: 'Three ways of working + tool map'
    }
  },
  'Three Ways of Working + Your DevOps Tool Map': {
    hinglish: 'Org-based = recipe burra lo. Source-driven = shared cookbook (Git). Package-based = versioned aisle cookbooks.',
    recap: {
      remember: [
        ['Prefer source-driven first', 'Git = cookbook; orgs cook from it.'],
        ['Packages come later', 'Modular versioned cookbooks when the team is ready.'],
        ['Tools follow the model', 'CLI/Git before Copado bus.']
      ],
      interview: ['Name the three development models.', 'Why start with source-driven?'],
      next: 'Shift left — catch problems early'
    }
  },
  'Shift Left: Catch Problems Early (Quality Gates Made Easy)': {
    hinglish: 'Shift-left = gas leak ni inspection lone pattukondi, dinner service lo kaadu. Laptop/PR lo fix > Production lo fire.',
    recap: {
      remember: [
        ['Earlier = cheaper', 'PR checks beat Production outages.'],
        ['Gates are tickets', 'No valid ticket, no next stop.'],
        ['Tests + scan + review', 'Teen common left-side gates.']
      ],
      interview: ['What does shift-left mean?', 'Name two quality gates before Production.'],
      next: 'Environments & sandbox strategy'
    }
  },
  'Metadata Deep Dive: What Actually Gets Deployed': {
    hinglish: 'Metadata = inti blueprint. Data = furniture. Deploy ekkuvaga blueprint ne pamputundi.',
    recap: {
      remember: [
        ['Source format for Git', 'One file per field = easier merges.'],
        ['Bring the friends', 'Object + fields + access + tests together.'],
        ['Prefer permission sets', 'Fat Profiles = merge pain.']
      ],
      interview: ['Metadata vs data?', 'Where do you check deploy support?'],
      next: 'Change sets vs source-driven'
    }
  },
  'Change Sets, Their Limits & the Case for Source-Driven Development': {
    hinglish: 'Change Sets = meere cycle tokkutu delivery cheyadam. Source-driven = automatic fleet + tracking.',
    recap: {
      remember: [
        ['Change sets cannot delete', 'Need destructiveChanges via CLI/API.'],
        ['No real history', 'Git gives remake-the-packet power.'],
        ['Validate first', 'Check-only before the go-live window.']
      ],
      interview: ['Name three change-set limits.', 'What is source-driven development?'],
      next: 'ALM, release management & DORA'
    }
  },
  'Measuring DevOps: ALM, Release Management & DORA Metrics': {
    hinglish: 'DORA = stopwatch. Enni saarlu ship chesam, entha time pattindi, enni saarlu break ayyindi, entha twaraga recover ayyam.',
    recap: {
      remember: [
        ['Four DORA metrics', 'Frequency, lead time, change fail %, restore time.'],
        ['Measure outcomes', 'Not “lines of YAML”.'],
        ['Baseline then improve', 'Mundu number raasukondi, tarvata pipeline.']
      ],
      interview: ['Name the four DORA metrics.', 'Why baseline before tools?'],
      next: 'Safe deploy golden rules'
    }
  },
  'Safe Deploy Golden Rules (from Salesforce Docs)': {
    hinglish: 'Take-off checklist: friends ni pack cheyyandi, access ivvandi, dry-run pass avvali, rollback munde aalochinchandi.',
    recap: {
      remember: [
        ['Dependencies together', 'Incomplete packet fails or empties the shelf.'],
        ['Validate before prod', 'Pre-flight without taking off.'],
        ['Know rollback', 'Parachute plan before wheels up.']
      ],
      interview: ['Name three safe-deploy rules.', 'Why validate before Production?'],
      next: 'Apex & Flow basics for DevOps learners'
    }
  },
  'Apex & Flow Basics Every DevOps Learner Needs': {
    hinglish: 'Flow = clicks automation. Apex = rules saripokapothe code. Rendu metadata ne — rendu bill lo untayi.',
    recap: {
      remember: [
        ['Both are deployable', 'Flows and Apex travel through Git/CLI.'],
        ['Tests matter for Apex', '75% coverage is a Production gate.'],
        ['DevOps for admins too', 'Clicks need the same path as code.']
      ],
      interview: ['Does a Flow need a release process?', 'Why do Apex tests matter for deploy?'],
      next: 'Module 2 — Git as order history'
    }
  },

  // —— Module 2 Git ——
  'Create a Local Git Repository (Step by Step)': {
    hinglish: 'Git = order history. Working folder = desk. Stage = items enchukovadam. Commit = label tho packet seal cheyadam.',
    recap: {
      remember: [
        ['Three areas', 'Working → Staging → Local repo.'],
        ['Commit = sealed packet', 'Message = label on the packet.'],
        ['Still on your laptop', 'Push later shares with the team.']
      ],
      interview: ['What do git add and git commit do?', 'Where does history live before push?'],
      next: 'Branches — parallel kitchens without closing the highway'
    }
  },
  'Branches: Parallel Work Without Breaking main': {
    hinglish: 'main = busy highway. Branch = side road. Merge = inspection tarvata exit open. Traffic aagadu.',
    recap: {
      remember: [
        ['Branch = safe side road', 'main stays open for others.'],
        ['Short-lived features', 'Lambi branches = merge traffic jam.'],
        ['Name with intent', 'feature/ bugfix/ hotfix/ prefixes.']
      ],
      interview: ['Why use a feature branch?', 'What is a merge?'],
      next: 'GitHub — shared album in the cloud'
    }
  },
  'Working on GitHub: Create Repo, Credentials (HTTPS/SSH), Clone, Push & Pull': {
    hinglish: 'GitHub = cloud lo shared album. Push = kotta pages upload. Pull = vere valla pages download. HTTPS = key card; SSH = inti taalam chevi.',
    recap: {
      remember: [
        ['Remote = shared kitchen board', 'Local alone is not enough for a team.'],
        ['Clone vs init+remote', 'Empty album copy vs connect existing.'],
        ['Pull before push', 'Mundu latest teesukondi, tarvata meedi pampandi.']
      ],
      interview: ['HTTPS vs SSH for GitHub?', 'What does git pull do?'],
      next: 'Pull Requests — passport control'
    }
  },
  'Pull Requests End-to-End (Create, Review, Merge)': {
    hinglish: 'PR = passport control. Diff = papers. CI = scanners. Merge = barrier paiki levadam. Stamp lekunda highway ledu.',
    recap: {
      remember: [
        ['PR before main', 'Review + checks, then merge.'],
        ['Small PRs win', 'Chhote packets review easy.'],
        ['Clicks need PRs too', 'Flow/field same gate as Apex.']
      ],
      interview: ['What should happen before merge?', 'Why not push straight to main?'],
      next: 'Merge conflicts — two colours, one sentence'
    }
  },
  'Merge Conflicts in Salesforce Metadata (and how to resolve them)': {
    hinglish: 'Iddaru oke line edit chesaru — Blue vs Green. Git choose cheyadu; manishi decide chestadu. Conflict normal ye.',
    recap: {
      remember: [
        ['Conflicts are normal', 'Ante iddaru oke file meeda pani chestunnaru ani artham.'],
        ['Source format helps', 'Veru fields = veru files = takkuva clash.'],
        ['Talk then commit', 'Resolve cheyyandi, test cheyyandi, tarvata commit.']
      ],
      interview: ['How do you resolve a conflict?', 'Why do fat Profiles conflict often?'],
      next: 'Branches ↔ sandboxes map'
    }
  },
  'Branching Strategy & How Salesforce Sandboxes Link to Branches': {
    hinglish: 'Branch = conveyor belt. Sandbox = workstation. Feature→Dev, develop→QA, uat→UAT, main→Prod. Sync tappithe tappu packet vellipothundi.',
    recap: {
      remember: [
        ['Belt + workstation', 'Branch and sandbox must match the stage.'],
        ['Feature + Dev sandbox', 'Private kitchen for cooking.'],
        ['main = Production belt', 'Customer floor only after checks.']
      ],
      interview: ['Map develop branch to which sandbox?', 'Why sync branch and org?'],
      next: 'Git hygiene — ignore, protection, CODEOWNERS'
    }
  },
  'Git Hygiene for Salesforce: Ignore Files, Protection & CODEOWNERS': {
    hinglish: 'Ignore = do-not-pack list. Branch protection = rendu keys unna door. CODEOWNERS = electrician must sign.',
    recap: {
      remember: [
        ['.forceignore / .gitignore', 'Secrets, junk packet lo veyyakandi.'],
        ['Protect main', 'Required reviews + status checks.'],
        ['CODEOWNERS', 'Right expert must approve sensitive paths.']
      ],
      interview: ['What belongs in .gitignore for Salesforce?', 'Why protect main?'],
      next: 'Module 3 — Salesforce CLI as the delivery remote'
    }
  },

  // —— Module 3 CLI ——
  'VS Code Setup, Salesforce CLI & DX Projects': {
    hinglish: 'Setup buttons = TV buttons. CLI = universal remote — prati org ki short commands + automation.',
    recap: {
      remember: [
        ['sf is the remote', 'Auth, retrieve, deploy, test from one tool.'],
        ['DX project shape', 'force-app + sfdx-project.json.'],
        ['CLI before Copado', 'Mundu road nerchukondi, tarvata bus.'],
      ],
      interview: ['What file configures a DX project?', 'Why learn CLI before Copado?'],
      next: 'Retrieve — shopping with an order bill'
    }
  },
  'Deploying: Test Levels, Validation & Quick Deploy': {
    hinglish: 'Validation = pre-flight checklist (take-off kaadu). Quick deploy = check ayyaka direct take-off. Test level = enni checks.',
    recap: {
      remember: [
        ['Validate first', 'Check-only before the real window.'],
        ['Quick deploy saves time', 'Reuse a successful validation Job ID.'],
        ['Pick test level wisely', 'Specified vs Local vs All.'],
      ],
      interview: ['What is validation deploy?', 'When is quick deploy safe?'],
      next: 'Manifests & destructive changes'
    }
  },
  'Manifest Deployments & Destructive Changes': {
    hinglish: 'Normal deploy = add/update. Destructive = removal list. Pre = mundu teeseyandi; Post = tarvata teeseyandi.',
    recap: {
      remember: [
        ['Deletes need a list', 'Change sets cannot delete.'],
        ['Pre vs post', 'Order matters for references.'],
        ['Release manifest in Git', 'Prati release ki review chesina bill.'],
      ],
      interview: ['When use destructiveChangesPost?', 'Can change sets delete fields?'],
      next: 'Scratch orgs & Dev Hub'
    }
  },
  'Scratch Orgs & Dev Hub': {
    hinglish: 'Scratch org = kotta Petri dish. Ade recipe tho clean kitchen. Pani aipoyaka → paareyandi. Ninnati leftover eeroju paniki addu raadu.',
    recap: {
      remember: [
        ['Disposable kitchens', '1–30 days from a definition file.'],
        ['Dev Hub creates them', 'Enable once in the Hub org.'],
        ['Great for CI', 'Har run clean start.'],
      ],
      interview: ['What is a scratch org?', 'Why use them in CI?'],
      next: 'JWT — badge for the robot'
    }
  },
  'JWT Authentication for Automation': {
    hinglish: 'Pipeline password type cheyaledu. JWT = tamper-proof employee badge. Cert = badge reader. Eppudaina deactivate cheyochu.',
    recap: {
      remember: [
        ['Robot needs a badge', 'No interactive login in CI.'],
        ['Connected App + cert', 'Private key stays in secrets vault.'],
        ['Per-environment users', 'QA badge ≠ Prod badge.'],
      ],
      interview: ['Why JWT instead of web login for CI?', 'Where should the private key live?'],
      next: 'Data with the CLI'
    }
  },
  'Data Management with the CLI': {
    hinglish: 'Metadata = khaali hotel. Data = guests. Data tree = family antha kalisi vastundi (Account + Contacts).',
    recap: {
      remember: [
        ['Metadata ≠ data move', 'Guests need import/export plans.'],
        ['Trees keep relationships', 'Parents and children arrive together.'],
        ['Mask in sandboxes', 'Nijamaina customer ki email pampakandi.'],
      ],
      interview: ['When do you need data tools vs metadata deploy?', 'What is a data tree?'],
      next: 'Apex tests from the CLI'
    }
  },
  'Running Apex Tests & Scripting a Deployment': {
    hinglish: 'Tests = safety inspection. CLI prati saari ade inspection + JUnit report istundi — “nenu test chesanu” ane maata meeda aadharapadadu.',
    recap: {
      remember: [
        ['Automate the inspection', 'Same command in laptop and pipeline.'],
        ['JUnit for dashboards', 'CI can read pass/fail.'],
        ['Script the whole delivery', 'Retrieve → test → validate → deploy.'],
      ],
      interview: ['Why run Apex tests from CLI in CI?', 'What report format do pipelines like?'],
      next: 'Module 4 — quality gates & delta'
    }
  },

  // —— Module 4 Quality ——
  'Test Strategy: The Pyramid, Mocks & Meaningful Coverage': {
    hinglish: 'Pyramid: chaala unit (chavaka), konni integration, takkuva E2E (kharchu ekkuva). 75% minimum matrame — quality goal kaadu.',
    recap: {
      remember: [
        ['Many fast unit tests', 'Base of the pyramid.'],
        ['Mocks for callouts', 'Tests lo real endpoints vaddu.'],
        ['Assert behaviour', 'Coverage alone is not proof.'],
      ],
      interview: ['What is the test pyramid?', 'How do you mock an Apex callout?'],
      next: 'Salesforce Code Analyzer'
    }
  },
  'Static Code Analysis with Salesforce Code Analyzer': {
    hinglish: 'Code Analyzer = kitchen hygiene inspector. Ruchi chudadaniki mundu rules check — security, style, bugs.',
    recap: {
      remember: [
        ['Shift-left scan', 'PR lo pattukondi, Prod lo kaadu.'],
        ['sf code-analyzer', 'Install plugin, run in CI.'],
        ['Fix or waive with reason', 'Artham chesukokunda ignore cheyyakandi.'],
      ],
      interview: ['What does static analysis catch?', 'When should scans run?'],
      next: 'LWC Jest, ESLint, Prettier'
    }
  },
  'LWC Quality: Jest Tests, ESLint & Prettier': {
    hinglish: 'Jest = LWC unit taste test. ESLint = rules. Prettier = plating oke style lo. Frontend kuda packet lo bhaagame.',
    recap: {
      remember: [
        ['Test LWCs like Apex units', 'Fast feedback on UI logic.'],
        ['Lint + format', 'Team andari plate okela undali.'],
        ['CI must run them', 'Green tick without UI tests is incomplete.'],
      ],
      interview: ['Why Jest for LWC?', 'What does Prettier solve?'],
      next: 'Pre-commit hooks — gate at the kitchen door'
    }
  },
  'Shift Left: Pre-commit Hooks with Husky & lint-staged': {
    hinglish: 'Pre-commit = kitchen door daggara chinna gate. Tappu plating unna packet seal cheyaka munde aagipothundi.',
    recap: {
      remember: [
        ['Catch before push', 'Local gate is cheapest.'],
        ['lint-staged = only touched files', 'Fast checks.'],
        ['Hooks help; CI still required', 'Local skip possible — remote gate remains.'],
      ],
      interview: ['What is a pre-commit hook?', 'Why still need CI if hooks exist?'],
      next: 'sfdx-git-delta — only the new dishes'
    }
  },
  'Delta Deployments with sfdx-git-delta': {
    hinglish: 'Menu antha pampakandi — kotta dishes matrame (changed metadata). SGD rendu commits madhya bill tayaru chestundi.',
    recap: {
      remember: [
        ['Delta = changed only', 'Faster validate/deploy.'],
        ['sgd builds the bill', 'From Git diff to package.xml.'],
        ['Still bring friends', 'Dependencies can be outside the diff.'],
      ],
      interview: ['What problem does sfdx-git-delta solve?', 'Can delta miss a dependency?'],
      next: 'Unlocked packages'
    }
  },
  'Unlocked Packages: Modular, Versioned Salesforce': {
    hinglish: 'Unlocked package = versioned cookbook volume. Aisle-by-aisle install. Edition ki number untundi — rollback easy.',
    recap: {
      remember: [
        ['Versioned modules', 'Install 1.2.0 intentionally.'],
        ['Source still in Git', 'Package is a release format.'],
        ['Start modular when ready', 'After source-driven basics.'],
      ],
      interview: ['What is an unlocked package?', 'Why versions help rollback?'],
      next: 'Module 5 — GitHub Actions delivery fleet'
    }
  },

  // —— Module 5 GitHub Actions ——
  'GitHub Actions Fundamentals': {
    hinglish: 'Actions = repo lo unde robot. YAML = instructions. Runner = clean computer. Green tick / red cross report.',
    recap: {
      remember: [
        ['Workflow = recipe card', 'on: pull_request / push.'],
        ['Jobs and steps', 'Stations on the assembly line.'],
        ['YAML lives in .github', 'Versioned with the code.'],
      ],
      interview: ['What triggers a workflow?', 'What is a runner?'],
      next: 'CI without an org — factory inspections'
    }
  },
  'CI Without an Org: Install sf CLI, Cache, Lint, Scan & Jest': {
    hinglish: 'Customer shop (org) kante mundu factory lo inspection — shape, paint, switch-on. Chavaka, twaraga.',
    recap: {
      remember: [
        ['Org-free checks first', 'Lint, scan, Jest, Apex compile/tests where possible.'],
        ['Cache speed', 'CLI/node install prati saari slow avvakudadu.'],
        ['Fail fast', 'Red cross before expensive org validate.'],
      ],
      interview: ['Which checks need no Salesforce org?', 'Why cache in CI?'],
      next: 'Secrets & JWT in Actions'
    }
  },
  'Secrets & JWT Authentication in GitHub Actions': {
    hinglish: 'Secrets = locked safe. Private key lopala untundi. Logs lo *** kanipistundi. Environment secrets = vere building safe.',
    recap: {
      remember: [
        ['Never commit keys', 'Only Secrets / vault.'],
        ['JWT for headless auth', 'Robot badge again.'],
        ['Environment-scoped secrets', 'Prod key ni QA lo pettakandi.'],
      ],
      interview: ['Where do you store the JWT private key?', 'Why environment secrets?'],
      next: 'PR validation with delta'
    }
  },
  'PR Validation Pipeline with Delta & Test Results': {
    hinglish: 'Kotta dish menu loki raakamunde — aa kotta dish matrame taste (delta validate). Menu antha malli kaadu.',
    recap: {
      remember: [
        ['Validate on PR', 'Check-only into target shape.'],
        ['Delta keeps it small', 'sgd → package.xml → validate.'],
        ['Publish test results', 'Reviewers see evidence on the PR.'],
      ],
      interview: ['What does PR validation prove?', 'Why combine delta + validate?'],
      next: 'Deploy on merge + approval gates'
    }
  },
  'Deploy on Merge: Environments & Approval Gates': {
    hinglish: 'QA gate auto ga terachukovachu. Production = passport stamp — officer (approver) lekunda entry ledu.',
    recap: {
      remember: [
        ['Environments = stops', 'QA / UAT / Prod with rules.'],
        ['Required reviewers', 'Human stamp for Prod.'],
        ['Merge triggers deploy', 'develop→QA; main→Prod pattern.'],
      ],
      interview: ['What is a GitHub Environment approval?', 'Why not auto-deploy Prod?'],
      next: 'Validate-then-quick-deploy'
    }
  },
  'Validate-then-Quick-Deploy Pattern for Release Nights': {
    hinglish: 'Madhyahnam security (validate). Saayantram boarding (approval) → direct plane (quick deploy) — malli queue ledu.',
    recap: {
      remember: [
        ['Validate early', 'Long tests before the window.'],
        ['Quick deploy later', 'Reuse successful validation.'],
        ['Same bill both times', 'Packet must not change.'],
      ],
      interview: ['Why validate hours before go-live?', 'What must stay identical for quick deploy?'],
      next: 'Reusable workflows'
    }
  },
  'Reusable Workflows, Composite Actions & Matrices': {
    hinglish: 'Master omelette card oke chota — prati dish “see omelette card”. Okasari fix cheste anni chotla maarutundi.',
    recap: {
      remember: [
        ['Write once, use many', 'Reusable workflow / composite action.'],
        ['Matrices', 'Same recipe, many flavours (Node versions, orgs).'],
        ['Governance', 'Central card = safer fleet.'],
      ],
      interview: ['Why reusable workflows?', 'What is a matrix strategy?'],
      next: 'Scratch-org CI & packages'
    }
  },
  'Scratch-Org CI & Automated Package Versions': {
    hinglish: 'Prati PR ki kotta pop-up kitchen (scratch) → cook → taste → dismantle. Evari leftover inkokarini affect cheyadu.',
    recap: {
      remember: [
        ['Clean kitchen per run', 'Scratch org disposable.'],
        ['Package versions', 'Numbered cookbooks from CI.'],
        ['Cost/time tradeoff', 'Powerful but heavier than delta validate.'],
      ],
      interview: ['Why scratch org per PR?', 'When prefer delta validate instead?'],
      next: 'Release tags & notifications'
    }
  },
  'Release Automation: Tags, Changelogs & Notifications': {
    hinglish: 'Flight land → announce + passenger list. Tag = version stamp. Changelog = em vacchindi. Notify = team ki cheppandi.',
    recap: {
      remember: [
        ['Tag the packet', 'Exact remake later.'],
        ['Changelog from commits', 'Business-readable notes.'],
        ['Tell stakeholders', 'Slack/Teams/email after ship.'],
      ],
      interview: ['Why tag releases?', 'What belongs in a changelog?'],
      next: 'GHA capstone — switch the factory on'
    }
  },
  'GitHub Actions Capstone: End-to-End Pipeline & Troubleshooting': {
    hinglish: 'Anni stations ready — ippudu factory antha on. Red light vaste logs chadavadam nerchukondi.',
    recap: {
      remember: [
        ['Story → PR → validate → merge → deploy', 'Full Swiggy route automated.'],
        ['Read the logs', 'Failed step = which kitchen stopped.'],
        ['Measure DORA again', 'Lead time vs your baseline.'],
      ],
      interview: ['How do you troubleshoot a red X?', 'What evidence proves a safe prod deploy?'],
      next: 'Module 6 — Azure DevOps office building'
    }
  },

  // —— Module 6 Azure DevOps ——
  'Azure DevOps Tour: Organizations, Projects & Services': {
    hinglish: 'GitHub = workshop + robot. ADO = office building antha — Boards, Repos, Pipelines, Test Plans, Artifacts oke badge tho.',
    recap: {
      remember: [
        ['Org → Project → services', 'One roof for plan + build + ship.'],
        ['Repos can stay on GitHub', 'Pipelines/Boards still work.'],
        ['Parallel jobs matter', 'Free grant for hosted agents.'],
      ],
      interview: ['Name five ADO services.', 'Can ADO build GitHub code?'],
      next: 'Azure Boards sticky notes'
    }
  },
  'Azure Boards: Stories, Sprints & Traceability': {
    hinglish: 'Boards = sticky notes board. AB# tho commit/PR ni note ki link cheyyandi — “ee field enduku vacchindi?” ani trace avutundi.',
    recap: {
      remember: [
        ['Work item = why', 'Trace story → commit → deploy.'],
        ['Sprint = time box', 'Plan capacity honestly.'],
        ['AB# in commits', 'Automatic links.'],
      ],
      interview: ['What does AB# do?', 'Why link work items to PRs?'],
      next: 'Repos + branch policies'
    }
  },
  'Azure Repos & Branch Policies': {
    hinglish: 'Branch policy = bank vault rules. Rendu keys, ticket number (work item), alarm green (build) — appude door terachukuntundi.',
    recap: {
      remember: [
        ['Policies > hope', 'Required reviewers + build validation.'],
        ['No direct push to main', 'PR only.'],
        ['Linked work items', 'Governance + audit.'],
      ],
      interview: ['Name three branch policies.', 'Why require a build on PR?'],
      next: 'First Azure YAML pipeline'
    }
  },
  'Your First Azure YAML Pipeline': {
    hinglish: 'Pipeline = train journey. Stages = stations. Jobs = carriages. Steps = lopali pani. Agent = locomotive.',
    recap: {
      remember: [
        ['YAML in repo', 'Same as code review.'],
        ['Stages / jobs / steps', 'Stations → carriages → tasks.'],
        ['Trigger on PR/main', 'Automation starts here.'],
      ],
      interview: ['What is a pipeline stage?', 'Where should azure-pipelines.yml live?'],
      next: 'Secure Files, Variable Groups, Key Vault'
    }
  },
  'Secure Files, Variable Groups & JWT in Azure Pipelines': {
    hinglish: 'Secure Files = taalam vesina filing cabinet (server.key). Variable Groups = prati env ki label unna drawers. Key Vault = central bank locker.',
    recap: {
      remember: [
        ['Keys never in YAML', 'Secure Files / Key Vault.'],
        ['Groups per environment', 'UAT drawer ≠ Prod drawer.'],
        ['JWT same idea as GHA', 'Robot badge for Salesforce.'],
      ],
      interview: ['Secure Files vs Variable Groups?', 'When prefer Key Vault?'],
      next: 'ADO PR validation'
    }
  },
  'PR Validation Pipeline in ADO (Delta + Test Results + Coverage)': {
    hinglish: 'Vault ye inspector ni pilustundi. PR meeda delta validate + test results pin — reviewer ki evidence kanipistundi.',
    recap: {
      remember: [
        ['Build validation policy', 'PR cannot complete red.'],
        ['Delta + coverage', 'Small packet, visible quality.'],
        ['Same ideas as GHA', 'Syntax differs, story same.'],
      ],
      interview: ['How does ADO block a bad PR?', 'What should reviewers see on the PR?'],
      next: 'Multi-stage CD + approvals'
    }
  },
  'Multi-Stage CD with Environments, Approvals & Checks': {
    hinglish: 'Prati environment = level crossing. QA auto, UAT checks, Prod = okka vyakti button nokkali + evaru nokkaro log.',
    recap: {
      remember: [
        ['Stages = delivery stops', 'QA → UAT → Prod.'],
        ['Approvals & checks', 'Business hours, reviewers.'],
        ['Audit who approved', 'Stamp on the passport.'],
      ],
      interview: ['What is an ADO Environment?', 'Why manual Prod approval?'],
      next: 'Templates & extends'
    }
  },
  'Pipeline Templates & Extends for Governance': {
    hinglish: 'Franchise manual: prati restaurant lo ade core recipe. Extends = contract — safety steps skip cheyaleru.',
    recap: {
      remember: [
        ['Templates = shared recipes', 'Fix once for all repos.'],
        ['extends locks the skeleton', 'Teams cannot remove gates.'],
        ['Parameters for local options', 'Flavour without breaking rules.'],
      ],
      interview: ['Template vs extends?', 'Why governance teams love extends?'],
      next: 'Quick deploy pattern in ADO'
    }
  },
  'Quick Deploy & Release Pattern in ADO (Stage Outputs & Manual Validation)': {
    hinglish: 'Validation stage boarding pass (Job ID) print chestundi. Gate agent go ante → pass tho direct boarding.',
    recap: {
      remember: [
        ['Pass Job ID along stages', 'Quick deploy needs it.'],
        ['Manual validation stage', 'Human go/no-go.'],
        ['Same package both times', 'Bill must not change overnight.'],
      ],
      interview: ['What is a stage output used for?', 'Why split validate and deploy?'],
      next: 'Build once, deploy many'
    }
  },
  'Build Once, Deploy Many: Pipeline Artifacts': {
    hinglish: 'Factory box ni okasare seal chestundi — ade box QA, warehouse, shop. Repack ledu — inspect chesinade customer ki cherutundi.',
    recap: {
      remember: [
        ['One artifact', 'Promote same bytes.'],
        ['No rebuild per env', 'Avoid “works in QA only” drift.'],
        ['Artifact retention', 'Know how long packets are kept.'],
      ],
      interview: ['What does build-once deploy-many prevent?', 'What is a pipeline artifact?'],
      next: 'Dashboards, SARIF, notifications'
    }
  },
  'Quality Dashboards, SARIF Scans & Notifications in ADO': {
    hinglish: 'Dashboard = car dashboard — speed, fuel, warning lights oka choopulo. Builds, tests, bugs, deploys.',
    recap: {
      remember: [
        ['Visibility for stakeholders', 'Health without opening YAML.'],
        ['SARIF for scans', 'Code Analyzer results in the UI.'],
        ['Notify on fail/success', 'Right people, right channel.'],
      ],
      interview: ['What belongs on a DevOps dashboard?', 'What is SARIF used for?'],
      next: 'ADO capstone & GHA vs ADO'
    }
  },
  'Azure DevOps Capstone & GitHub Actions vs ADO': {
    hinglish: 'Rendu kitchens, ade meals. Choice = intlo ippatike em undi, chefs evaru, house rules (governance).',
    recap: {
      remember: [
        ['Same Swiggy route', 'Different control panels.'],
        ['Pick for people + compliance', 'Not brand loyalty alone.'],
        ['You can mix', 'GitHub code + ADO pipelines is common.'],
      ],
      interview: ['When choose ADO over GitHub Actions?', 'Can you mix both?'],
      next: 'Module 7 — Copado bus & Lifecycle Center'
    }
  },

  // —— Module 7 Copado / Lifecycle ——
  'Copado Architecture: Credentials, Environments & Pipelines': {
    hinglish: 'GHA/ADO = meere car tayaru cheyadam. Copado = bus service — stops (envs), route (pipeline), passengers (stories). Engine ni Copado naduputundi.',
    recap: {
      remember: [
        ['Bus, not DIY engine', 'You configure stops and riders.'],
        ['Git underneath', 'Still order history.'],
        ['Credentials to orgs', 'Safe connections per kitchen.'],
      ],
      interview: ['How is Copado different from raw Actions?', 'What still uses Git?'],
      next: 'User stories, commits, promotions'
    }
  },
  'Copado User Stories, Commits, Promotions & Back-Promotions': {
    hinglish: 'User story = label unna parcel. Commit = lopali saamaanu. Promotion = depot nunchi depot ki. Back-promotion = venuka stock sync.',
    recap: {
      remember: [
        ['Story carries the change', 'Traceable packet.'],
        ['Promotion = next stop', 'QA → UAT → Prod.'],
        ['Back-promote', 'Earlier depots get the same stock.'],
      ],
      interview: ['What is a back-promotion?', 'Why commit against a user story?'],
      next: 'Copado quality gates & data'
    }
  },
  'Copado Quality Gates, Automated Testing & Data Deploy': {
    hinglish: 'Quality gate = toll booth. Ticket = tests/scan/approval. Ticket lekunda bus munduku velladu.',
    recap: {
      remember: [
        ['Gates on the bus route', 'Same shift-left idea.'],
        ['Automate tests in Copado', 'Evidence before promote.'],
        ['Data deploy carefully', 'Guests ≠ blueprint.'],
      ],
      interview: ['What happens if a gate fails?', 'Why separate data deploy?'],
      next: 'Lifecycle Center (DevOps Center)'
    }
  },
  'Lifecycle Center (DevOps Center): Work Items, Pipelines & Promotion': {
    hinglish: 'Lifecycle Center = Salesforce release control panel. Click tho track/promote; kinda Git history (dashcam) unchutundi.',
    recap: {
      remember: [
        ['Native promote UI', 'Admins stay in Salesforce.'],
        ['Git still records', 'Dashcam on every journey.'],
        ['Plan stages early', 'Pipeline redesign mid-flight is hard.'],
      ],
      interview: ['DevOps Center vs Lifecycle Center naming?', 'Does it replace Git?'],
      next: 'Choosing your toolchain'
    }
  },
  'Choosing Your Toolchain: Native, Commercial or Custom': {
    hinglish: 'Public bus (native), coach company (Copado/Gearset), own fleet (custom CI). Mix kuda cheyochu — trip ni batti.',
    recap: {
      remember: [
        ['Match tool to team', 'Skills, budget, compliance.'],
        ['CLI literacy still wins', 'Bus drivers who know the road recover faster.'],
        ['Avoid tool-first', 'Model + process before shopping.'],
      ],
      interview: ['Name one native, one commercial, one custom approach.', 'Why learn CLI first?'],
      next: 'Module 8 — security, rollback, capstone'
    }
  },

  // —— Module 8 Advanced ——
  'DevSecOps & Compliance: Least Privilege, Audit & Segregation of Duties': {
    hinglish: 'Castle = moat + walls + guards + logbook. DevSecOps = vault, takkuva permission, author/approver veru, automatic log.',
    recap: {
      remember: [
        ['Least privilege CI user', 'No shared System Admin laptop deploys.'],
        ['SoD', 'Author ≠ approver ≠ deployer.'],
        ['Evidence pack', 'PR + pipeline + approval + tag.'],
      ],
      interview: ['What is segregation of duties?', 'How do you detect out-of-band prod changes?'],
      next: 'Rollback & feature flags'
    }
  },
  'Rollback, Recovery & Feature Flags': {
    hinglish: 'Parachute plan mundu. Code revert cheyochu; delete ayina data ki simple undo ledu. Feature flag = mid-flight switch off.',
    recap: {
      remember: [
        ['Roll forward preferred', 'Revert + same pipeline.'],
        ['Irreversible changes', 'Field delete / type change need backup plan.'],
        ['Flags decouple deploy/release', 'Dark launch then enable.'],
      ],
      interview: ['Roll forward vs restore from backup?', 'What is a feature flag in Salesforce?'],
      next: 'Hotfixes, trains & drift'
    }
  },
  'Hotfixes, Release Trains & Environment Drift': {
    hinglish: 'Hotfix = emergency scooter lane. Train = scheduled delivery. Drift = kitchens veru veru recipes lo — refresh/back-promote tho sync.',
    recap: {
      remember: [
        ['Hotfix path ready', 'Don’t invent process during fire.'],
        ['Trains reduce chaos', 'Known windows.'],
        ['Fight drift', 'Refresh + back-promote + no direct Prod edits.'],
      ],
      interview: ['What causes environment drift?', 'How should a hotfix reach Prod?'],
      next: 'Monitoring after deploy'
    }
  },
  'Monitoring & Observability After Deployment': {
    hinglish: 'Delivery tarvata rating + help desk. Logs, errors, Setup Audit — customer intlo em jarugutundo chudandi.',
    recap: {
      remember: [
        ['Deploy ≠ done', 'Watch the first hours.'],
        ['Errors + audit trail', 'Technical + setup changes.'],
        ['Alert the riders', 'On-call knows when packet spoiled.'],
      ],
      interview: ['What do you monitor after a Salesforce release?', 'Why Setup Audit Trail matters?'],
      next: 'AI-assisted DevOps'
    }
  },
  'AI-Assisted DevOps & Deploying AI Metadata': {
    hinglish: 'AI = smart sous-chef. Draft YAML/tests ki help; taste (review/tests) ippatiki manishi + pipeline ye. AI metadata kuda bill loki vastundi.',
    recap: {
      remember: [
        ['Assist, don’t skip gates', 'Same PR/CI path.'],
        ['Review AI output', 'Hallucinated YAML breaks Prod.'],
        ['AI features are metadata too', 'Version and promote carefully.'],
      ],
      interview: ['Should AI-generated pipeline skip review?', 'Why treat AI config as metadata?'],
      next: 'Capstone build'
    }
  },
  'Capstone Build: End-to-End DevOps for "Acme Projects"': {
    hinglish: 'Swiggy route antha Acme meeda: story → cook → bill → Git → gates → QA/UAT → Prod. DORA mundu vs tarvata.',
    recap: {
      remember: [
        ['Prove the whole path', 'One story, all stops.'],
        ['Evidence over slides', 'PR, tests, approvals.'],
        ['Compare to Day 4 pain', 'What got fixed?'],
      ],
      interview: ['What must a capstone demo show?', 'Which DORA metric did you improve?'],
      next: 'Demo day & teaching others'
    }
  },
  'Demo Day, Career Path & Teaching Others': {
    hinglish: 'Customer ki simple language lo cheppandi — Class 1 style. Nerchukondi → demo → inkokariki Swiggy story tho nerpinchandi.',
    recap: {
      remember: [
        ['Teach with metaphors', 'Bill, kitchen, rider.'],
        ['Career = outcomes', 'Safe speed, not tool trivia.'],
        ['Pass it on', 'Run Day 4 for a colleague.'],
      ],
      interview: ['Explain Salesforce DevOps in 60 seconds.', 'How would you teach package.xml to a non-IT manager?'],
      next: 'Keep practising — revisit cheatsheet & Acme project'
    }
  }
};
