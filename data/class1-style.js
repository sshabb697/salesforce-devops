/**
 * Class 1 teaching overlays — Roman Hindi + quick recap for every day.
 * Merged in assets/app.js. Day-level hinglish/recap in module files wins if present.
 */
COURSE.class1Style = {
  // —— Module 1 leftovers ——
  'Salesforce Use Cases — Everyday Business Stories': {
    hinglish: 'Salesforce ek mall hai — Sales, Service, Marketing alag shops. Ek galat change kai shops tod sakta hai.',
    recap: {
      remember: [
        ['One platform, many jobs', 'Sales / Service / Marketing / custom apps share one customer ID.'],
        ['Use cases need safe delivery', 'Har shop ki change Production tak carefully jati hai.'],
        ['Monday-morning risk', 'Jo process todne se business rukta hai — wahi pehle protect karo.']
      ],
      interview: ['Name three Salesforce use cases and who uses them.', 'Why do use cases matter for DevOps?'],
      next: 'Org, Object, Field, Record + metadata vs data'
    }
  },
  'Basic Concepts You Need Before Salesforce DevOps': {
    hinglish: 'Org = building. Object = cabinet. Field = blank. Record = bhara form. Metadata = blueprint; Data = content.',
    recap: {
      remember: [
        ['Org → Object → Field → Record', 'Building → cabinet → blank → filled form.'],
        ['Metadata vs data', 'Blueprint travel karta hai; customer rows usually nahi.'],
        ['Clicks also create deployables', 'Flow aur field bhi Git me aate hain.']
      ],
      interview: ['Is a new Account field metadata or data?', 'What is an Org in one sentence?'],
      next: 'What DevOps really means for Salesforce'
    }
  },
  'Who Does What? Roles in a Salesforce DevOps Team': {
    hinglish: 'Kitchen (admin/dev), rider (release manager), customer sign-off (business) — sab ek Git bill follow karte hain.',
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
    hinglish: 'Org-based = recipe dimaag me. Source-driven = shared cookbook (Git). Package-based = versioned aisle cookbooks.',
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
    hinglish: 'Shift-left = gas leak inspection me pakdo, dinner service pe nahi. Laptop/PR pe fix > Production me fire.',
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
    hinglish: 'Metadata = ghar ka blueprint. Data = furniture. Deploy mostly blueprint bhejta hai.',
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
    hinglish: 'Change Sets = khud cycle chala ke delivery. Source-driven = automatic fleet + tracking.',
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
    hinglish: 'DORA = stopwatch. Kitni baar ship, kitna time, kitni baar toot, kitni jaldi recover.',
    recap: {
      remember: [
        ['Four DORA metrics', 'Frequency, lead time, change fail %, restore time.'],
        ['Measure outcomes', 'Not “lines of YAML”.'],
        ['Baseline then improve', 'Pehle number likho, phir pipeline.']
      ],
      interview: ['Name the four DORA metrics.', 'Why baseline before tools?'],
      next: 'Safe deploy golden rules'
    }
  },
  'Safe Deploy Golden Rules (from Salesforce Docs)': {
    hinglish: 'Take-off checklist: friends pack karo, access do, dry-run pass, rollback pehle socho.',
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
    hinglish: 'Flow = clicks automation. Apex = code jab rules kaafi nahi. Dono metadata — dono bill pe aa sakte hain.',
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
    hinglish: 'Git = order history. Working folder = desk. Stage = choose items. Commit = seal packet with label.',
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
    hinglish: 'main = busy highway. Branch = side road. Merge = exit open after inspection. Traffic rukta nahi.',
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
    hinglish: 'GitHub = shared album cloud me. Push = naye pages upload. Pull = dusre ke pages download. HTTPS = key card; SSH = ghar ki chabi.',
    recap: {
      remember: [
        ['Remote = shared kitchen board', 'Local alone is not enough for a team.'],
        ['Clone vs init+remote', 'Empty album copy vs connect existing.'],
        ['Pull before push', 'Pehle latest lo, phir apna bhejo.']
      ],
      interview: ['HTTPS vs SSH for GitHub?', 'What does git pull do?'],
      next: 'Pull Requests — passport control'
    }
  },
  'Pull Requests End-to-End (Create, Review, Merge)': {
    hinglish: 'PR = passport control. Diff = papers. CI = scanners. Merge = barrier uthna. Bina stamp ke highway nahi.',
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
    hinglish: 'Do log same line edit — Blue vs Green. Git choose nahi karta; insan decide karta hai. Conflict normal hai.',
    recap: {
      remember: [
        ['Conflicts are normal', 'Matlab do log same file pe care karte hain.'],
        ['Source format helps', 'Alag fields = alag files = kam clash.'],
        ['Talk then commit', 'Resolve, test, phir commit.']
      ],
      interview: ['How do you resolve a conflict?', 'Why do fat Profiles conflict often?'],
      next: 'Branches ↔ sandboxes map'
    }
  },
  'Branching Strategy & How Salesforce Sandboxes Link to Branches': {
    hinglish: 'Branch = conveyor belt. Sandbox = workstation. Feature→Dev, develop→QA, uat→UAT, main→Prod. Sync tootega to galat packet.',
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
    hinglish: 'Ignore = do-not-pack list. Branch protection = do keys wala door. CODEOWNERS = electrician must sign.',
    recap: {
      remember: [
        ['.forceignore / .gitignore', 'Secrets aur junk packet me mat daalo.'],
        ['Protect main', 'Required reviews + status checks.'],
        ['CODEOWNERS', 'Right expert must approve sensitive paths.']
      ],
      interview: ['What belongs in .gitignore for Salesforce?', 'Why protect main?'],
      next: 'Module 3 — Salesforce CLI as the delivery remote'
    }
  },

  // —— Module 3 CLI ——
  'VS Code Setup, Salesforce CLI & DX Projects': {
    hinglish: 'Setup buttons = TV ke buttons. CLI = universal remote — har org ke liye short commands + automation.',
    recap: {
      remember: [
        ['sf is the remote', 'Auth, retrieve, deploy, test from one tool.'],
        ['DX project shape', 'force-app + sfdx-project.json.'],
        ['CLI before Copado', 'Road seekho, phir bus.'],
      ],
      interview: ['What file configures a DX project?', 'Why learn CLI before Copado?'],
      next: 'Retrieve — shopping with an order bill'
    }
  },
  'Deploying: Test Levels, Validation & Quick Deploy': {
    hinglish: 'Validation = pre-flight checklist (take-off nahi). Quick deploy = check ke baad seedha take-off. Test level = kitne checks.',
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
    hinglish: 'Normal deploy = add/update. Destructive = removal list. Pre = pehle hatao; Post = baad me hatao.',
    recap: {
      remember: [
        ['Deletes need a list', 'Change sets cannot delete.'],
        ['Pre vs post', 'Order matters for references.'],
        ['Release manifest in Git', 'Har release ka reviewed bill.'],
      ],
      interview: ['When use destructiveChangesPost?', 'Can change sets delete fields?'],
      next: 'Scratch orgs & Dev Hub'
    }
  },
  'Scratch Orgs & Dev Hub': {
    hinglish: 'Scratch org = naya Petri dish. Same recipe se clean kitchen. Kaam khatam → fenk do. Kal ka leftover spoil nahi karega.',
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
    hinglish: 'Pipeline password type nahi kar sakti. JWT = tamper-proof employee badge. Cert = badge reader. Kabhi bhi deactivate.',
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
    hinglish: 'Metadata = empty hotel. Data = guests. Data tree = family saath aati hai (Account + Contacts).',
    recap: {
      remember: [
        ['Metadata ≠ data move', 'Guests need import/export plans.'],
        ['Trees keep relationships', 'Parents and children arrive together.'],
        ['Mask in sandboxes', 'Real customer email mat bhejo.'],
      ],
      interview: ['When do you need data tools vs metadata deploy?', 'What is a data tree?'],
      next: 'Apex tests from the CLI'
    }
  },
  'Running Apex Tests & Scripting a Deployment': {
    hinglish: 'Tests = safety inspection. CLI har baar same inspection + JUnit report — “maine test kiya” memory pe depend nahi.',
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
    hinglish: 'Pyramid: bahut unit (saste), kuch integration, kam E2E (mehange). 75% minimum hai — quality goal nahi.',
    recap: {
      remember: [
        ['Many fast unit tests', 'Base of the pyramid.'],
        ['Mocks for callouts', 'Real endpoints tests me nahi.'],
        ['Assert behaviour', 'Coverage alone is not proof.'],
      ],
      interview: ['What is the test pyramid?', 'How do you mock an Apex callout?'],
      next: 'Salesforce Code Analyzer'
    }
  },
  'Static Code Analysis with Salesforce Code Analyzer': {
    hinglish: 'Code Analyzer = kitchen hygiene inspector. Recipe taste se pehle rules check — security, style, bugs.',
    recap: {
      remember: [
        ['Shift-left scan', 'PR pe catch, Prod pe nahi.'],
        ['sf code-analyzer', 'Install plugin, run in CI.'],
        ['Fix or waive with reason', 'Blind ignore mat karo.'],
      ],
      interview: ['What does static analysis catch?', 'When should scans run?'],
      next: 'LWC Jest, ESLint, Prettier'
    }
  },
  'LWC Quality: Jest Tests, ESLint & Prettier': {
    hinglish: 'Jest = LWC unit taste test. ESLint = rules. Prettier = plating same style. Frontend bhi packet ka hissa.',
    recap: {
      remember: [
        ['Test LWCs like Apex units', 'Fast feedback on UI logic.'],
        ['Lint + format', 'Team ki plate ek jaisi.'],
        ['CI must run them', 'Green tick without UI tests is incomplete.'],
      ],
      interview: ['Why Jest for LWC?', 'What does Prettier solve?'],
      next: 'Pre-commit hooks — gate at the kitchen door'
    }
  },
  'Shift Left: Pre-commit Hooks with Husky & lint-staged': {
    hinglish: 'Pre-commit = kitchen door pe chhota gate. Galat plating wala packet seal se pehle ruk jata hai.',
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
    hinglish: 'Poora menu mat bhejo — sirf naye dishes (changed metadata). SGD bill banata hai do commits ke beech.',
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
    hinglish: 'Unlocked package = versioned cookbook volume. Aisle-by-aisle install. Numbered edition — rollback easier.',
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
    hinglish: 'Actions = repo me rehne wala robot. YAML = instructions. Runner = clean computer. Green tick / red cross report.',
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
    hinglish: 'Customer shop (org) se pehle factory me inspection — shape, paint, switch-on. Sasta aur jaldi.',
    recap: {
      remember: [
        ['Org-free checks first', 'Lint, scan, Jest, Apex compile/tests where possible.'],
        ['Cache speed', 'CLI/node install har baar slow na ho.'],
        ['Fail fast', 'Red cross before expensive org validate.'],
      ],
      interview: ['Which checks need no Salesforce org?', 'Why cache in CI?'],
      next: 'Secrets & JWT in Actions'
    }
  },
  'Secrets & JWT Authentication in GitHub Actions': {
    hinglish: 'Secrets = locked safe. Private key andar. Logs me *** dikhta hai. Environment secrets = alag building ki safe.',
    recap: {
      remember: [
        ['Never commit keys', 'Only Secrets / vault.'],
        ['JWT for headless auth', 'Robot badge again.'],
        ['Environment-scoped secrets', 'Prod key QA me mat rakho.'],
      ],
      interview: ['Where do you store the JWT private key?', 'Why environment secrets?'],
      next: 'PR validation with delta'
    }
  },
  'PR Validation Pipeline with Delta & Test Results': {
    hinglish: 'Naya dish menu pe se pehle — sirf naya dish taste (delta validate). Poora menu dobara nahi.',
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
    hinglish: 'QA gate auto khul sakta hai. Production = passport stamp — officer (approver) ke bina entry nahi.',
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
    hinglish: 'Afternoon security (validate). Evening boarding (approval) → seedha plane (quick deploy) — dobara queue nahi.',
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
    hinglish: 'Master omelette card ek jagah — har dish “see omelette card”. Fix ek baar, sab jagah.',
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
    hinglish: 'Har PR pe naya pop-up kitchen (scratch) → cook → taste → dismantle. Kisi ka leftover affect nahi.',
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
    hinglish: 'Flight land → announce + passenger list. Tag = version stamp. Changelog = kya aaya. Notify = team ko batao.',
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
    hinglish: 'Saari stations ready — ab poori factory on. Red light aaye to logs padhna seekho.',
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
    hinglish: 'GitHub = workshop + robot. ADO = poori office building — Boards, Repos, Pipelines, Test Plans, Artifacts ek badge se.',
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
    hinglish: 'Boards = sticky notes board. AB# se commit/PR note se link — “ye field kyun aayi?” trace hota hai.',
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
    hinglish: 'Branch policy = bank vault rules. Do keys, ticket number (work item), alarm green (build) — tab door khule.',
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
    hinglish: 'Pipeline = train journey. Stages = stations. Jobs = carriages. Steps = andar ka kaam. Agent = locomotive.',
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
    hinglish: 'Secure Files = locked filing cabinet (server.key). Variable Groups = labelled drawers per env. Key Vault = central bank locker.',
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
    hinglish: 'Vault khud inspector bulata hai. PR pe delta validate + test results pin — reviewer ko evidence dikhe.',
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
    hinglish: 'Har environment = level crossing. QA auto, UAT checks, Prod = named person button + log who pressed.',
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
    hinglish: 'Franchise manual: har restaurant same core recipe. Extends = contract — safety steps skip nahi ho sakte.',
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
    hinglish: 'Validation stage boarding pass (Job ID) print karta hai. Gate agent go bole → pass se seedha board.',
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
    hinglish: 'Factory ek baar box seal karti hai — wahi box QA, warehouse, shop. Repack nahi — customer exactly inspected cheez paaye.',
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
    hinglish: 'Dashboard = car dashboard — speed, fuel, warning lights ek glance. Builds, tests, bugs, deploys.',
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
    hinglish: 'Do kitchens, same meals. Choice = ghar me kya already hai, chefs kaun, house rules (governance).',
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
    hinglish: 'GHA/ADO = khud car banana. Copado = bus service — stops (envs), route (pipeline), passengers (stories). Engine Copado chalaata hai.',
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
    hinglish: 'User story = labelled parcel. Commit = andar saman. Promotion = depot se depot. Back-promotion = peeche stock sync.',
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
    hinglish: 'Quality gate = toll booth. Ticket = tests/scan/approval. Bina ticket bus aage nahi.',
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
    hinglish: 'Lifecycle Center = Salesforce ka release control panel. Click track/promote; Git neeche history (dashcam) rakhta hai.',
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
    hinglish: 'Public bus (native), coach company (Copado/Gearset), own fleet (custom CI). Mix bhi chalta hai — trip ke hisaab se.',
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
    hinglish: 'Castle = moat + walls + guards + logbook. DevSecOps = vault, kam permission, alag author/approver, automatic log.',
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
    hinglish: 'Parachute pehle plan. Code revert ho sakta hai; deleted data simple undo nahi. Feature flag = mid-flight switch off.',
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
    hinglish: 'Hotfix = emergency scooter lane. Train = scheduled delivery. Drift = kitchens alag recipes pe — refresh/back-promote se sync.',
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
    hinglish: 'Delivery ke baad rating + help desk. Logs, errors, Setup Audit — customer home me kya ho raha hai dekho.',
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
    hinglish: 'AI = smart sous-chef. Draft YAML/tests help; taste (review/tests) ab bhi insan + pipeline. AI metadata bhi bill pe aata hai.',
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
    hinglish: 'Poora Swiggy route Acme pe: story → cook → bill → Git → gates → QA/UAT → Prod. DORA pehle vs baad me.',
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
    hinglish: 'Customer ko simple language me batao — Class 1 style. Seekho → demo → dusre ko Swiggy story se sikhao.',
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
