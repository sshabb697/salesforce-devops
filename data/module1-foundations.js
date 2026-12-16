COURSE.modules.push({
  title: 'Foundations of Salesforce DevOps',
  icon: '🏗️',
  color: '#0b5cab',
  summary: 'Salesforce basics for everyone, Swiggy-style delivery metaphors, DevOps roles, org vs source vs packages, shift-left quality gates, environments, metadata, change sets and DORA metrics — plain English + Roman Telugu where it helps.',
  days: [
    {
      id: 'what-is-salesforce-for-everyone',
      t: 'What is Salesforce? (for everyone)',
      mins: 75, level: 'Beginner', tags: ['salesforce', 'crm', 'intro', 'non-it'],
      obj: [
        'Explain Salesforce in one plain sentence to a non-IT colleague',
        'Describe what a CRM does using an everyday analogy',
        'Name the main "clouds" and what job each helps with'
      ],
      analogy: {
        icon: '📒',
        text: 'Imagine every salesperson keeps customer notes in a different notebook, every support agent uses a different spreadsheet, and marketing has its own email list. Nobody sees the full story of a customer. Salesforce is the shared digital notebook in the cloud: one place where the company remembers who the customer is, what they bought, what they asked for help with, and what happens next.',
        hinglish: 'Salesforce oka cloud CRM. Companies tama customers, sales, service, business process anni oke chota manage chestayi. Emi install cheyakkarledu — browser nunchi ekkadinunchaina login.'
      },
      diagramTitle: 'Picture — Salesforce as the company customer hub',
      diagram: `
flowchart TB
  subgraph PEOPLE["👥 People who use it"]
    S["Sales reps"]
    SV["Support agents"]
    M["Marketing"]
    MGR["Managers"]
  end
  HUB["☁️ Salesforce<br/>Shared customer hub"]
  S --> HUB
  SV --> HUB
  M --> HUB
  MGR --> HUB
  HUB --> OUT["One clear picture:<br/>who the customer is · deals · tickets · emails · next steps"]`,
      diagramCaption: 'Salesforce is not "only for IT". It is the shared workplace system for customer work.',
      images: [
        {
          title: 'Classroom poster — What is Salesforce?',
          text: 'Start here if you are new. Salesforce sits in the middle as the <b>customer hub</b>. The surrounding boxes are everyday business jobs — not programming languages.',
          src: 'assets/images/what-is-salesforce.jpg',
          alt: 'Infographic showing Salesforce as a customer hub with Sales Service Marketing Commerce Analytics and Apps',
          caption: 'If you remember only one thing today: Salesforce = shared cloud toolbox for knowing customers and running work.'
        },
        {
          title: 'Sharp SVG poster (projector / print)',
          text: 'Same idea as a clean classroom poster — useful on a big screen.',
          src: 'assets/images/salesforce-hub.svg',
          alt: 'SVG poster: Salesforce customer hub with six surrounding use areas',
          caption: 'Sales · Service · Marketing · Commerce · Analytics · Apps & automation'
        }
      ],
      diagrams: [
        {
          title: 'Graph — Where companies typically start',
          caption: 'Most teams begin with Sales or Service, then grow into other clouds. Exact mix varies by industry.',
          src: `
pie showData
  title Typical first Salesforce focus (illustrative)
  "Sales / pipeline" : 40
  "Service / cases" : 25
  "Marketing" : 15
  "Custom apps / ops" : 12
  "Commerce / other" : 8`
        }
      ],
      walkthrough: [
        {
          title: 'Say it in one sentence',
          text: 'Practice aloud: <b>"Salesforce is a cloud system where our company keeps customer information and the work we do with them — sales, support, marketing and more."</b>',
          tip: 'Avoid jargon on day one: skip "metadata", "org", "Apex" until the next lessons.'
        },
        {
          title: 'CRM in plain English',
          text: '<b>CRM</b> = Customer Relationship Management. It means: remember the relationship, not just the last email.',
          diagram: `
flowchart LR
  B4["Before CRM<br/>scattered notes"] --> AFTER["With CRM<br/>one shared timeline"]
  AFTER --> W["Who is the customer?"]
  AFTER --> H["What happened?"]
  AFTER --> N["What is next?"]`
        },
        {
          title: 'Cloud = rented software, not weather',
          text: 'You log in with a browser. Salesforce hosts the app. Your company does not install a giant program on every laptop.',
          diagram: `
flowchart LR
  U["👤 You<br/>browser / phone"] --> SF["☁️ Salesforce cloud"]
  SF --> D["Your company's data<br/>& configuration"]`
        }
      ],
      concepts: [
        ['Salesforce in one line', 'A <b>cloud CRM and app platform</b> where companies manage customers, deals, service cases and custom business processes.'],
        ['CRM', 'Customer Relationship Management — a shared system of record for people, companies and interactions.'],
        ['Cloud (business meaning)', 'Software you use over the internet. Updates and hosting are handled by the vendor (Salesforce).'],
        ['Multi-cloud product family', 'Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud, Experience Cloud, Analytics / Tableau, plus custom apps built on the platform.'],
        ['Why this course starts here', 'You cannot automate "releases" until everyone shares the same picture of what Salesforce <b>is</b> and what a change means for users.']
      ],
      pitfall: 'Calling Salesforce "just a database" or "just for sales". It is a full business platform — sales is only the most famous starting point.',
      quiz: [
        ['Which sentence best describes Salesforce for a non-IT person?', ['A programming language', 'A shared cloud system for customer work and company processes', 'Only an email tool', 'A local Excel file'], 1, 'Salesforce is a cloud CRM/platform — shared by many teams, accessed in a browser.'],
        ['What does CRM stand for?', ['Computer Resource Module', 'Customer Relationship Management', 'Code Release Manager', 'Cloud Remote Machine'], 1, 'CRM = Customer Relationship Management.']
      ],
      lab: {
        title: 'Explain Salesforce to a non-IT friend',
        goal: 'Write a 5-sentence "elevator explanation" a business manager would understand.',
        steps: [
          'Write one sentence: what Salesforce is (no jargon).',
          'Write one sentence: what problem it solves (scattered customer info).',
          'List 3 teams in a company that might use it (e.g., Sales, Support, Finance ops).',
          'Draw a simple hub-and-spoke sketch (paper or Miro) like the poster above.',
          'Read your explanation to a colleague who is not in IT and note which words they found confusing.'
        ],
        verify: 'You have a 5-sentence explanation plus a simple sketch, and at least one piece of feedback from a non-IT person.',
        challenge: 'Rewrite the same explanation for a CEO in under 30 seconds (about 70 words).'
      },
      recap: {
        remember: [
          ['Salesforce = cloud CRM', 'Customers, sales, service and processes in one shared place.'],
          ['CRM = kundli of the customer', 'Leads, opportunities, cases and every interaction — one timeline.'],
          ['No install needed', 'Browser or phone — anywhere, anytime access.']
        ],
        interview: [
          'Explain Salesforce in one sentence to a non-IT manager.',
          'What does CRM stand for, and why do companies pay for it?',
          'Create a free Developer Edition org and log in once.'
        ],
        next: 'Everyday Salesforce use cases (Sales, Service, Marketing…)'
      },
      teach: [
        'Start with the shared-notebook analogy before any Salesforce UI demo.',
        'Show the hub poster full-screen; ask learners which spoke matches their job.',
        'Optional live demo: open a Trailhead Playground and click around Accounts/Contacts only — no Setup yet.',
        'Discussion: "Where does customer truth live in YOUR company today — Salesforce, Excel, email, or someone\'s head?"',
        'Class 1 tip: say the English line, then the Roman Telugu line — bilingual learners lock concepts faster.'
      ]
    },
    {
      id: 'salesforce-use-cases-everyday-business-stories',
      t: 'Salesforce Use Cases — Everyday Business Stories',
      mins: 90, level: 'Beginner', tags: ['use-cases', 'sales', 'service', 'marketing', 'non-it'],
      obj: [
        'Map six common Salesforce use cases to real business outcomes',
        'Match a business request to the right "cloud" or capability',
        'Explain why every use case still needs careful change delivery (DevOps later)'
      ],
      analogy: {
        icon: '🏪',
        text: 'Think of a busy shopping mall. One building, many shops: a clothing store, a help desk, a café, a cinema. Salesforce is the mall. Sales Cloud is one shop, Service Cloud another, Marketing another. Customers (your company\'s users) walk between shops — but they are still in the same mall, with the same customer ID on their loyalty card.',
        hinglish: 'Salesforce oka mall. Sales, Service, Marketing veru veru shops — kaani customer ki oke ID prati shop lo pani chestundi. Anduke oka tappu change chaala shops ni paadu cheyagaladu.'
      },
      diagramTitle: 'Picture — One platform, many jobs',
      diagram: `
flowchart TB
  SF["☁️ Salesforce Platform"]
  SF --> SALES["🛒 Sales<br/>Leads → Opportunities → Closed Won"]
  SF --> SVC["🎧 Service<br/>Cases → SLAs → Happy customer"]
  SF --> MKT["📣 Marketing<br/>Campaigns → Engagement"]
  SF --> COM["🛍️ Commerce<br/>Catalog → Cart → Order"]
  SF --> AN["📊 Analytics<br/>Dashboards & insights"]
  SF --> APP["🧩 Custom apps<br/>HR, Inventory, Partners…"]`,
      diagramCaption: 'Your company may use one shop or many. DevOps is how changes to any shop reach production safely.',
      images: [
        {
          title: 'Illustrated use-case board',
          text: 'Six everyday stories. Read the labels first — this is business language, not IT slang.',
          src: 'assets/images/salesforce-use-cases.jpg',
          alt: 'Infographic of six Salesforce use cases: sales service marketing commerce analytics custom apps',
          caption: 'If you can tell these stories, you already understand why Salesforce matters to the business.'
        },
        {
          title: 'SVG classroom cards',
          text: 'Printable / projector version with a short example under each use case.',
          src: 'assets/images/salesforce-use-cases.svg',
          alt: 'Six Salesforce use-case cards in plain English',
          caption: 'Pick one card that matches your company and keep it for the lab.'
        }
      ],
      diagrams: [
        {
          title: 'Graph — Example weekly work mix in a mid-size org',
          caption: 'Illustrative only: service tickets and sales updates often dominate daily clicks; analytics and custom apps spike around releases.',
          src: `
xychart-beta
  title "Example: relative weekly activity by area"
  x-axis ["Sales", "Service", "Marketing", "Commerce", "Analytics", "Custom apps"]
  y-axis "Relative activity" 0 --> 100
  bar [85, 90, 45, 30, 40, 55]`
        },
        {
          title: 'Story map — Lead becomes a customer, then a case',
          caption: 'One customer journey can touch several clouds. That is why shared data and careful deployments matter.',
          src: `
flowchart LR
  L["🆕 Lead<br/>website form"] --> C["👤 Contact<br/>+ Account"]
  C --> O["💰 Opportunity<br/>proposal"]
  O --> W["✅ Closed Won"]
  W --> ORD["📦 Order"]
  ORD --> CASE["🎫 Case<br/>'Where is my order?'"]`
        }
      ],
      walkthrough: [
        {
          title: 'Sales story',
          text: 'A rep logs a Lead, converts it to Account + Contact + Opportunity, moves stages, and closes the deal. Managers watch a pipeline dashboard.',
          tip: 'Key objects you will hear forever: <b>Account, Contact, Opportunity, Lead</b>.'
        },
        {
          title: 'Service story',
          text: 'A customer emails "I cannot log in." That becomes a <b>Case</b>, gets an owner, priority and SLA clock. Agents work the Case until Closed.',
          diagram: `
flowchart LR
  E["📧 Email / chat"] --> CS["🎫 Case created"]
  CS --> OWN["👤 Assigned"]
  OWN --> FIX["🔧 Work + updates"]
  FIX --> CL["✅ Closed"]`
        },
        {
          title: 'Custom app story',
          text: 'Not everything is "sales". Companies build Project trackers, partner portals, or inventory apps with objects + Flows — still Salesforce.',
          warn: 'Custom apps are where DevOps pain often starts: many admins clicking in production without a release process.'
        }
      ],
      concepts: [
        ['Sales Cloud', 'Pipeline and customer accounts — Leads, Opportunities, Quotes, forecasts.'],
        ['Service Cloud', 'Cases, queues, knowledge articles, omni-channel support.'],
        ['Marketing / Commerce / Experience', 'Campaigns and journeys; online stores; portals and communities for customers or partners.'],
        ['Analytics', 'Reports, dashboards, CRM Analytics / Tableau — turn records into decisions.'],
        ['AppExchange & custom apps', 'Ready-made apps from partners, or your own objects/Flows/Apex/LWC for unique processes.'],
        ['Why DevOps cares', 'Every use case above is built from <b>metadata</b> (fields, flows, layouts…). Changing them without a process risks breaking live customer work.']
      ],
      pitfall: 'Buying five clouds and enabling everything on day one. Start with one clear business outcome, then expand.',
      quiz: [
        ['A support ticket that tracks "customer cannot log in" is usually a…', ['Opportunity', 'Lead', 'Case', 'Campaign'], 2, 'Cases track service issues. Opportunities track sales deals.'],
        ['Why do Salesforce use cases matter for DevOps?', ['They do not', 'Because changes to those processes are configuration/code that must reach production safely', 'Because DevOps only means writing Apex', 'Because marketing emails need Git'], 1, 'Use cases are powered by metadata and apps — DevOps is how those changes are delivered safely.']
      ],
      lab: {
        title: 'Map three use cases for your company',
        goal: 'Connect Salesforce capabilities to real outcomes in your workplace (or a fictional company).',
        steps: [
          'Pick a company (yours or fictional): industry, size, main customers.',
          'Choose 3 use cases from the poster (e.g., Sales, Service, Custom app).',
          'For each: write the business goal in one sentence, the main users, and 2–3 key records they care about.',
          'Circle which use case would hurt most if a bad release broke it on Monday morning.',
          'Share with a partner: can they understand your map without IT jargon?'
        ],
        verify: 'A one-page use-case map with 3 stories and one "highest risk if broken" highlight.',
        challenge: 'Add a fourth use case that would need a custom object (not a standard Sales/Service object).'
      },
      teach: [
        'Have learners stand by the poster area that matches their job — instant icebreaker.',
        'Use the lead→case journey diagram to show cross-cloud data sharing.',
        'Collect "Monday morning risk" answers on the whiteboard; revisit when you introduce pipelines.'
      ]
    },
    {
      id: 'basic-concepts-you-need-before-salesforce',
      t: 'Basic Concepts You Need Before Salesforce DevOps',
      mins: 90, level: 'Beginner', tags: ['concepts', 'metadata', 'objects', 'org', 'non-it'],
      obj: [
        'Explain Org, Object, Field and Record with a filing-cabinet analogy',
        'Tell the difference between metadata (blueprint) and data (content)',
        'Name who builds with clicks vs code, and why that matters for releases'
      ],
      analogy: {
        icon: '🗄️',
        text: 'Picture an office building (the Org). Inside are filing cabinets (Objects like Account or Case). Each cabinet has blank forms with labeled blanks (Fields like Name, Amount, Status). Filled-in forms are Records (Acme Corp, Case #1024). The blank form design is the blueprint (metadata). The filled-in answers are the content (data). DevOps mostly moves blueprints between buildings — carefully — so live paperwork keeps working.',
        hinglish: 'Org = building. Object = cabinet. Field = form lo blank. Record = nimpina form. Metadata = blueprint; Data = asalu customer rows. DevOps ekkuvaga blueprint ni move chestundi.'
      },
      diagramTitle: 'Picture — Nested building blocks',
      diagram: `
flowchart TB
  ORG["🏢 Org<br/>Your company's Salesforce space"]
  ORG --> OBJ["📂 Objects<br/>Account · Contact · Case · Project__c"]
  OBJ --> FLD["🏷️ Fields<br/>Name · Email · Amount · Status"]
  FLD --> REC["📄 Records<br/>Acme Corp · Jane · Case #1024"]
  ORG --> META["📐 Metadata = blueprint<br/>(objects, fields, flows, Apex…)"]
  ORG --> DATA["🗃️ Data = content<br/>(the actual customer rows)"]`,
      diagramCaption: 'Memorise this stack: Org → Object → Field → Record. Then: Metadata vs Data.',
      images: [
        {
          title: 'Building blocks illustration',
          text: 'Use this when someone says "we deployed the field but the records look wrong" — that sentence mixes blueprint and content.',
          src: 'assets/images/salesforce-building-blocks.jpg',
          alt: 'Nested Salesforce building blocks: Org Objects Fields Records with metadata vs data callouts',
          caption: 'DevOps pipelines mostly deploy metadata. Data usually moves with import/export tools.'
        },
        {
          title: 'SVG poster — Building blocks',
          text: 'Hang this next to the DevOps infinity loop later in the module.',
          src: 'assets/images/salesforce-building-blocks.svg',
          alt: 'SVG poster of Org Object Field Record and metadata vs data',
          caption: 'Blueprint vs content is the #1 concept non-IT learners need before Git and pipelines.'
        },
        {
          title: 'Why teams add DevOps',
          text: 'Left = messy Friday-night deploys. Right = a calm, repeatable path. You will build that path over the rest of the course.',
          src: 'assets/images/why-salesforce-devops.jpg',
          alt: 'Before and after comparison of Salesforce delivery with and without DevOps',
          caption: 'Keep this picture in mind when we talk about Git, CI and environments.'
        }
      ],
      diagrams: [
        {
          title: 'Graph — Cost of fixing a mistake (why process matters)',
          caption: 'Illustrative: the later you find a bad change, the more expensive it is. DevOps "shifts left" — catch issues in sandbox/PR, not in production.',
          src: `
xychart-beta
  title "Relative cost to fix a Salesforce change"
  x-axis ["On laptop / sandbox", "In peer review", "In UAT", "In production"]
  y-axis "Relative cost" 0 --> 100
  bar [10, 20, 45, 95]`
        },
        {
          title: 'Who builds what?',
          caption: 'Both admins and developers create metadata. DevOps must work for clicks AND code.',
          src: `
flowchart LR
  subgraph ADMIN["🖱️ Admin / declarative"]
    A1["Objects & fields"]
    A2["Flows"]
    A3["Page layouts<br/>Permission sets"]
  end
  subgraph DEV["💻 Developer / code"]
    D1["Apex"]
    D2["LWC / Aura"]
    D3["Integrations"]
  end
  ADMIN --> META["📐 Metadata in the org"]
  DEV --> META
  META --> REL["🚀 Needs a release path<br/>(this course!)"]`
        }
      ],
      walkthrough: [
        {
          title: 'Org',
          text: 'An <b>org</b> is one Salesforce environment — like one office building. Production is the live building. Sandboxes are practice buildings.',
          tip: 'Login URLs and usernames often include the org/sandbox name. Mixing them up is a classic beginner mistake.'
        },
        {
          title: 'Object → Field → Record',
          text: 'Object = type of thing. Field = detail about that thing. Record = one real example.',
          diagram: `
flowchart LR
  O["Object: Account"] --> F["Field: AnnualRevenue"]
  F --> R["Record: Acme Corp<br/>AnnualRevenue = 5,000,000"]`
        },
        {
          title: 'Metadata vs data (the DevOps hinge)',
          text: 'Adding a new field <code>Budget__c</code> is a metadata change. Typing "$50,000" into that field on Acme Corp is a data change.',
          warn: 'Change sets and Git deploy metadata. They do not "move all your customers" unless you also run a data plan.'
        },
        {
          title: 'Declarative vs code',
          text: '<b>Declarative</b> = clicks (Setup, Flow Builder). <b>Code</b> = Apex, LWC. Both become metadata files when you retrieve them for Git.',
          tip: 'Non-IT learners: you do not need to write code to understand DevOps — you need to know that clicks also create deployable changes.'
        }
      ],
      concepts: [
        ['Org', 'One Salesforce environment with its own users, data and configuration.'],
        ['Object / Field / Record', 'Table / column / row — the core data model everyone must understand.'],
        ['Metadata vs data', 'Blueprint vs content. DevOps focuses on moving blueprints safely; data has its own tools and rules.'],
        ['Declarative vs programmatic', 'Clicks (Flow, objects) vs code (Apex, LWC). Both need versioning and testing in mature teams.'],
        ['Setup vs app', 'Setup is where builders configure. The app (Lightning pages) is where end users work.'],
        ['Why this unlocks DevOps', 'Once you see that every feature is metadata, "release process" stops being mysterious IT magic and becomes: build → review → test → deploy.']
      ],
      pitfall: 'Editing important Flows or fields directly in production "just this once". That skips history, review and a safe rollback path.',
      quiz: [
        ['Creating a new custom field on Account is primarily a change to…', ['Data', 'Metadata', 'A sandbox refresh', 'A user password'], 1, 'Fields are metadata (blueprint). The values users type later are data.'],
        ['Which analogy is best for a Salesforce Org?', ['A single email', 'One office building / environment for the company', 'One spreadsheet cell', 'A keyboard shortcut'], 1, 'An org is a whole environment — production or a sandbox copy.']
      ],
      lab: {
        title: 'Label the building blocks',
        goal: 'Prove you can spot Org, Object, Field, Record, Metadata and Data in plain scenarios.',
        steps: [
          'Open your Developer Edition org (or Trailhead Playground). Go to an Account record.',
          'Write down: which parts are the Object, which are Fields, which is the Record.',
          'In Setup, find Object Manager → Account → Fields. Note one Standard field and (if you create one) one Custom field.',
          'Create a 2-column table: left = Metadata examples, right = Data examples (at least 5 each).',
          'Write one paragraph: "If we break a Flow in production, which use case from yesterday gets hurt — and how would users notice?"'
        ],
        verify: 'Your table has 5+ items per column, and you can explain Object/Field/Record using a real Account screen.',
        challenge: 'Find one change that is NOT deployable as metadata (hint: some Setup settings). Add it to a "manual steps" sticky note.'
      },
      teach: [
        'Use physical props if possible: a folder (object), a blank form (fields), a filled form (record).',
        'Do not rush into Git yet — confirm every learner can say "metadata vs data" correctly.',
        'Preview tomorrow: "Now that we know what we are changing, we learn how teams deliver those changes — DevOps."'
      ]
    },
    {
      id: 'welcome-what-devops-really-means-for',
      t: 'Welcome: What DevOps Really Means for Salesforce',
      mins: 75, level: 'Beginner', tags: ['devops', 'culture', 'intro'],
      obj: [
        'Explain DevOps in one sentence to a non-technical stakeholder',
        'Describe the Salesforce release lifecycle from idea to production',
        'Identify the most common release pain points in Salesforce teams'
      ],
      analogy: {
        icon: '🛵',
        text: 'Think of food delivery (Swiggy / Zomato). Without DevOps, every change is a hand-delivered parcel: slow Change Sets, people overwrite each other, no history of who changed what, and rollback is painful. With DevOps, the kitchen (sandbox) cooks, the bill (package.xml) lists items, Git keeps the order history, and a delivery fleet (CLI / pipeline / Copado) drops the packet at QA, UAT, then Production — with checkpoints on the route.',
        hinglish: 'DevOps = Development + Operations kalisi. Deployment fast, errors takkuva, automation ekkuva. Chaala mandi oke project lo pani chesinappudu, DevOps vaalla code ni safe ga manage chestundi.'
      },
      diagramTitle: 'The DevOps infinity loop',
      diagram: `
flowchart LR
  P["📝 Plan<br/>User stories"] --> C["💻 Code<br/>Build in sandbox"]
  C --> B["📦 Build<br/>Commit to Git"]
  B --> T["🧪 Test<br/>Apex & validation"]
  T --> R["🏷️ Release<br/>Approve"]
  R --> D["🚀 Deploy<br/>Production"]
  D --> O["⚙️ Operate<br/>Users work"]
  O --> M["📊 Monitor<br/>Feedback"]
  M --> P`,
      diagramCaption: 'DevOps is a continuous loop, not a one-time project.',
      images: [
        {
          title: 'Before vs after DevOps (reminder poster)',
          text: 'You already saw the building blocks. This poster is the "why": calm, repeatable delivery instead of Friday-night fire drills.',
          src: 'assets/images/why-salesforce-devops.jpg',
          alt: 'Before and after Salesforce delivery with DevOps',
          caption: 'Culture + process + tools — not tools alone.'
        },
        {
          title: 'Easy learning order',
          text: 'Do not skip ahead to YAML or Copado before Git + CLI. This path matches Salesforce DX and Well-Architected DevOps patterns.',
          src: 'assets/images/sf-devops-learning-path.jpg',
          alt: 'Salesforce DevOps learning path poster',
          caption: 'Basics → Git → CLI → Quality → GitHub/Azure → Copado / DevOps Center'
        }
      ],
      walkthrough: [
        {
          title: 'WITHOUT DevOps',
          text: 'Manual Change Sets, slow releases. Developers overwrite each other. No history — evaru em maarcharo teliyadu. Rollback kashtam; Production errors hurt users.',
          tip: 'Write these four pain points on a sticky note. You will map your real ones in the lab.'
        },
        {
          title: 'WITH DevOps',
          text: 'Faster deployments. Version control (Git) + team collaboration. Automated validation before deploy. Easier rollback + clearer release management.',
          tip: 'Same people can still click and code — the path to Production just gets safer.'
        }
      ],
      concepts: [
        ['DevOps = Culture + Process + Tools', 'Tools (Git, CI) are only one third. Without shared ownership and agreed process, tools just automate chaos.'],
        ['Dev + Ops in one line', '<b>DEV</b> plans and builds. <b>OPS</b> tests, deploys and monitors. DevOps joins them with one pipeline and more automation.'],
        ['Why Salesforce is different', 'Much of the "code" is configuration built with clicks. Admins and developers share the same orgs, and some metadata is not deployable. Production also enforces 75% Apex test coverage.'],
        ['Source of truth', 'In mature teams, <b>Git</b>, not an org, is the source of truth. The org is the result of deploying what is in Git.'],
        ['Your course journey', 'Salesforce basics → Swiggy metaphor → roles & models → shift-left → environments → metadata → Git → CLI → Quality → GitHub Actions → Azure DevOps → Copado & DevOps Center → capstone.']
      ],
      pitfall: 'Buying a DevOps tool before agreeing on a branching strategy and environment plan. The tool will encode whatever mess already exists.',
      quiz: [
        ['Which is the BEST definition of DevOps?', ['A tool you install', 'A culture and set of practices that use automation to deliver change quickly and safely', 'A job title for release managers', 'Another name for change sets'], 1, 'DevOps is about people, process and tools working together. Tools alone are not DevOps.'],
        ['In a mature Salesforce DevOps setup, what is the source of truth?', ['The production org', 'The developer\'s sandbox', 'The Git repository', 'An Excel tracker'], 2, 'Git holds the versioned, reviewable history. Orgs are deployment targets.']
      ],
      lab: {
        title: 'Map your current release process',
        goal: 'Create a "current state" map of how changes reach production today (at your job or a fictional company).',
        steps: [
          'List every environment you use (Dev sandboxes, QA, UAT, Prod).',
          'Draw arrows showing how a change moves between them and what tool is used (change set, manual, ANT, Copado…).',
          'Mark each manual step with a 🖐️ and each step that has failed in the past with a 🔥.',
          'Write down the average time from "story done" to "in production".',
          'List your top 3 release pain points. You will revisit them in the final module.'
        ],
        verify: 'You have a one-page diagram (paper, draw.io or Miro) and a list of 3 pain points.',
        challenge: 'Interview a business user: what is the cost to them of a failed or delayed release?'
      },
      recap: {
        remember: [
          ['DevOps = Dev + Ops', 'Fast + safe + automatic release — one team, one pipeline.'],
          ['Without vs With', 'Manual chaos vs Git history + validation + easier rollback.'],
          ['Git is the recipe book', 'Orgs are kitchens that cook from the book — not secret recipes in Production.']
        ],
        interview: [
          'What problem does Salesforce DevOps solve that Change Sets alone do not?',
          'Name three symptoms of "WITHOUT DevOps" teams.',
          'Why is Git usually the source of truth?'
        ],
        next: 'Swiggy metaphor — food delivery = code delivery (Class 1 favourite)'
      },
      teach: [
        '⏱️ 10 min icebreaker: "Tell us about your worst deployment night."',
        'Draw WITHOUT vs WITH on the board like Class 1 slide 9.',
        'Draw the infinity loop and ask learners to place their current tools on it.',
        'Discussion prompt: "If Git were the source of truth, what would change for your admins?"'
      ]
    },
    {
      id: 'devops-food-delivery-swiggy-metaphor',
      t: 'DevOps = Food Delivery (Swiggy Metaphor)',
      mins: 90, level: 'Beginner', tags: ['swiggy', 'analogy', 'package.xml', 'environments', 'class1', 'non-it'],
      obj: [
        'Map every Salesforce release step to a food-delivery step',
        'Explain package.xml as an order bill in plain language',
        'Walk a change from Dev sandbox to Production without skipping stops'
      ],
      analogy: {
        icon: '🛵',
        text: 'Food packet deliver cheyadam = code package deliver cheyadam. The restaurant is your Dev sandbox. The bill is package.xml. The delivery partner is CLI / Git / Copado. Checkpoints are QA and UAT. The customer home is Production. If you skip a checkpoint, customers get a wrong meal.',
        hinglish: 'Delivery boy packet teesukunnattu, DevOps package.xml teesukoni varusaga prati environment lo deploy chestundi. Ye stop skip cheyadu.'
      },
      diagramTitle: 'End-to-end deployment flow (Class 1)',
      diagram: `
flowchart LR
  R["1 Requirement<br/>Order placed"] --> D["2 Development<br/>Food cooked"]
  D --> G["3 Git Commit<br/>Packed & sealed"]
  G --> CR["4 Code Review<br/>Packet checked"]
  CR --> QA["5 QA<br/>Checkpoint 1"]
  QA --> UAT["6 UAT<br/>Checkpoint 2"]
  UAT --> P["7 Production<br/>Delivered"]
  P --> S["8 Support<br/>Rating & help"]`,
      diagramCaption: 'Row complete → next row. Prati step oka checkpoint — ye step skip cheyakandi.',
      images: [
        {
          title: 'Swiggy order vs Salesforce deployment',
          text: 'Hang this in the classroom. Left column = everyday life. Right column = Salesforce DevOps. Same story, different packet.',
          src: 'assets/images/swiggy-vs-devops.svg',
          alt: 'Side-by-side Swiggy food delivery steps mapped to Salesforce DevOps steps',
          caption: 'Customer order → business requirement. Bill → package.xml. Home → Production.'
        },
        {
          title: 'package.xml = the order bill',
          text: 'Only listed items go in the packet. Extra dishes are not delivered by accident — and missing dishes fail the order.',
          src: 'assets/images/package-xml-bill.svg',
          alt: 'Food order bill compared to Salesforce package.xml',
          caption: 'Ye components deploy avutayo ee list cheptundi.'
        },
        {
          title: 'The delivery journey',
          text: 'Six stops: Kitchen → Pack → Pickup → Check 1 → Check 2 → Delivered.',
          src: 'assets/images/delivery-journey.svg',
          alt: 'Six-step delivery journey from Dev sandbox to Production',
          caption: 'DevOps engineer = delivery partner.'
        }
      ],
      walkthrough: [
        {
          title: 'Real-time example: new Invoice__c object',
          text: '<b>Create</b> in Dev Sandbox → <b>Commit</b> (retrieve via CLI, Git, Pull Request) → <b>QA</b> testers verify → <b>UAT</b> business validates → <b>Prod</b> pipeline deploys safely.',
          tip: 'Swiggy view: kotta dish → pack (Git) → 2 checkpoints → customer illu. Result: Quality, Traceability, Safe release.'
        },
        {
          title: 'What is on the bill?',
          text: 'A tiny <code>package.xml</code> might list <code>Invoice__c</code> (CustomObject) and <code>InvoiceHelper</code> (ApexClass). Tools deploy <b>only</b> what the bill lists.',
          code: `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>Invoice__c</members>
    <name>CustomObject</name>
  </types>
  <types>
    <members>InvoiceHelper</members>
    <name>ApexClass</name>
  </types>
  <version>62.0</version>
</Package>`
        },
        {
          title: 'Tools = delivery fleet (preview)',
          text: '<b>Manual:</b> Change Sets, Workbench, ANT — like cycling the packet yourself. <b>DevOps:</b> Git, GitHub, Salesforce CLI, GitHub Actions / Azure Pipelines, Copado / Gearset / Flosum — automatic delivery fleet.',
          tip: 'This course teaches CLI + Git before Copado — same as learning the road before boarding the bus.'
        }
      ],
      concepts: [
        ['Food delivery = code delivery', 'Same checkpoints: cook → pack → pick up → QA → UAT → deliver → support.'],
        ['package.xml = order bill', 'Manifest of components. Only listed items deploy.'],
        ['DevOps engineer = delivery partner', 'Moves the sealed packet through environments in order.'],
        ['Never skip a stop', 'Dev → QA → UAT → Prod. Skipping UAT is like skipping the final taste check.'],
        ['Git = order history', 'Who ordered what, when — and how to remake an exact packet.']
      ],
      pitfall: 'Deploying "whatever is in my sandbox" with no bill. You will ship half-cooked dishes and surprise Production.',
      quiz: [
        ['In the Swiggy metaphor, package.xml is most like…', ['The delivery scooter', 'The order bill listing items', 'The customer rating stars', 'The restaurant rent'], 1, 'The bill lists exactly what goes in the packet — same job as package.xml.'],
        ['Which sequence is correct?', ['Prod → Dev → QA', 'Dev → QA → UAT → Prod', 'UAT → Dev → Prod', 'Git → Prod with no checks'], 1, 'Never skip QA/UAT stops on the route to Production.']
      ],
      lab: {
        title: 'Draw your company as a delivery map',
        goal: 'Rewrite your Day 4 release map using Swiggy labels so non-IT teammates understand it.',
        steps: [
          'Take your Day 4 environment map (or invent Acme Corp).',
          'Relabel each stage with Class 1 words: Kitchen, Pack, Pickup, Check 1, Check 2, Customer home.',
          'Write one sentence for package.xml as an order bill using a real change (e.g., Project__c + Project_User permission set).',
          'Circle any stop your company currently skips — that is your first improvement idea.',
          'Explain the map to a non-IT friend in under 2 minutes (English or Roman Telugu).'
        ],
        verify: 'A one-page delivery map with Swiggy labels + one package.xml sentence + one "skipped stop" note.',
        challenge: 'Add a "support / rating" box: how do users report a bad release today?'
      },
      recap: {
        remember: [
          ['Salesforce = cloud CRM', 'Shared customer hub.'],
          ['DevOps = Dev + Ops', 'Fast + safe + automatic.'],
          ['package.xml = order bill', 'List lo unna components matrame deploy avutayi.'],
          ['DevOps engineer = delivery partner', 'Sequence: Dev → QA → UAT → Prod.']
        ],
        interview: [
          'What is the difference between Sandbox and Production?',
          'What is package.xml?',
          'Name 4 sandbox types and their kitchen nicknames.',
          'Walk Invoice__c from Dev to Prod in five sentences.'
        ],
        next: 'Who does what on the delivery team (roles & RACI)'
      },
      teach: [
        'This day mirrors Salesforce_DevOps_Class_1.pptx Parts 3–5 — keep posters full-screen.',
        'Act it out: one learner is kitchen, one is bill, one is rider, two are checkpoints, one is customer.',
        'Do not deep-dive CLI commands yet — plant the mental model only.',
        'Save the Invoice__c story; reuse it when you reach retrieve/deploy labs.'
      ]
    },
    {
      id: 'who-does-what-roles-in-a',
      t: 'Who Does What? Roles in a Salesforce DevOps Team',
      mins: 75, level: 'Beginner', tags: ['roles', 'collaboration', 'raci', 'non-it'],
      obj: [
        'Name the four common roles and what each owns in a release',
        'Explain why admins and developers must share the same Git process',
        'Draft a simple RACI for one Acme Project change'
      ],
      analogy: {
        icon: '🎬',
        text: 'A movie set needs a director, camera crew, editor and producer. If everyone tries to edit the final cut alone at midnight, the film breaks. Salesforce DevOps is the same: admins build with clicks, developers write code, release managers run the pipeline, and business owners accept the result — but they all use one shared script (Git).',
        hinglish: 'Delivery team lo veru veru roles untayi — kitchen (admin/dev), rider (release manager), customer sign-off (business). Andaru oke bill (Git) follow avutaru.'
      },
      diagramTitle: 'Picture — One change, four kinds of work',
      diagram: `
flowchart LR
  STORY["🎫 User story<br/>Add Sponsor on Project"] --> ADM["🖱️ Admin<br/>Field + layout + perm set"]
  STORY --> DEV["💻 Developer<br/>Apex / LWC / tests"]
  ADM --> PR["🔀 Pull Request<br/>in Git"]
  DEV --> PR
  PR --> RM["🚦 Release manager<br/>Pipeline + approvals"]
  RM --> BO["✅ Business owner<br/>UAT sign-off"]
  BO --> PROD["🌍 Production"]`,
      diagramCaption: 'You do not need all four job titles on a small team — you still need the four jobs done.',
      images: [
        {
          title: 'Classroom poster — Who does what?',
          text: 'Hang this so non-IT learners see themselves in the picture. DevOps is not "only for developers".',
          src: 'assets/images/sf-devops-roles.jpg',
          alt: 'Four Salesforce DevOps roles: Admin Developer Release manager Business owner',
          caption: 'Shared ribbon: one Git source of truth for clicks AND code.'
        }
      ],
      concepts: [
        ['Admin / declarative builder', 'Objects, fields, Flows, page layouts, permission sets. Their clicks become metadata files just like Apex.'],
        ['Developer', 'Apex, LWC, integrations, automated tests. Owns technical quality in the PR.'],
        ['Release manager / DevOps engineer', 'Branching rules, pipelines, secrets, deployment windows, CAB evidence.'],
        ['Business owner / product', 'Priorities, UAT acceptance, "is this valuable and safe for users?"'],
        ['RACI in one line', '<b>R</b>esponsible does the work · <b>A</b>ccountable signs off · <b>C</b>onsulted advises · <b>I</b>nformed is told.'],
        ['Why this makes learning easier', 'When something fails, ask "which role\'s step broke?" instead of blaming "Salesforce" or "IT".']
      ],
      pitfall: 'Admins change production directly while developers use Git. Two sources of truth = drift and surprise outages.',
      quiz: [
        ['Who should review a new Flow the same way as Apex?', ['Nobody — Flows are clicks', 'Peers via a Pull Request / work item, like any other metadata', 'Only the CEO', 'Only Salesforce Support'], 1, 'Declarative changes are metadata and need the same review path.'],
        ['In RACI, the person who must sign off is…', ['Responsible', 'Accountable', 'Consulted', 'Informed'], 1, 'Accountable owns the yes/no decision.']
      ],
      lab: {
        title: 'RACI for one Acme change',
        goal: 'Practice teamwork on a tiny change: add Sponsor__c (text) to Project__c.',
        steps: [
          'Write the user story in one sentence from a business view.',
          'Fill a RACI table for: create field, update permission set, add to layout, write/adjust Apex test if needed, open PR, deploy to UAT, accept UAT.',
          'Mark which steps an admin can do alone vs needs a developer.',
          'List 3 people (real or fictional) and assign roles.',
          'Share: where would your company argue about ownership today?'
        ],
        verify: 'A one-page RACI + story that a non-IT manager can understand.',
        challenge: 'Add a "break glass" row: who may hotfix production and how they back-promote.'
      },
      teach: [
        'Ask admins to stand on one side, developers on the other, then walk them to a shared "Git" mark on the floor.',
        'Emphasize: small teams wear multiple hats — the hats still exist.'
      ]
    },
    {
      id: 'three-ways-of-working-your-devops',
      t: 'Three Ways of Working + Your DevOps Tool Map',
      mins: 90, level: 'Beginner', tags: ['source-driven', 'packages', 'tools', 'learning-path'],
      obj: [
        'Compare org-based, source-driven and package-based development in plain English',
        'Place Change Sets, CLI, DevOps Center / Lifecycle Center, Copado, GitHub Actions and Azure DevOps on a learning map',
        'Choose a sensible starting path for a small team'
      ],
      analogy: {
        icon: '🗺️',
        text: 'Think of three ways to run a kitchen. Org-based: each chef keeps recipes only in their head (the live restaurant). Source-driven: recipes live in a shared cookbook (Git) and every kitchen cooks from that book. Package-based: recipes are printed as versioned cookbooks you can install aisle by aisle (unlocked packages). Most teams should move from "in their head" to "shared cookbook" first.',
        hinglish: 'Org-based = recipe burra lo. Source-driven = shared cookbook (Git). Package-based = versioned cookbook aisle-by-aisle. Mundu shared cookbook nerchukondi.'
      },
      diagramTitle: 'Picture — Pick a working model',
      diagram: `
flowchart TB
  subgraph ORG["😓 Org-based"]
    O1["Org is the truth"] --> O2["Change sets / manual"]
  end
  subgraph SRC["😎 Source-driven (start here)"]
    S1["Git is the truth"] --> S2["CLI + PR + pipeline"]
  end
  subgraph PKG["📦 Package-based (later scale)"]
    P1["Versioned unlocked packages"] --> P2["Install / upgrade modules"]
  end
  ORG -->|"grow up"| SRC
  SRC -->|"modularise"| PKG`,
      diagramCaption: 'Salesforce Architect Well-Architected guidance: store metadata in Git (DX source format) and treat PRs as the gate.',
      images: [
        {
          title: 'Three ways teams work',
          text: 'Memorise the middle column first — source-driven is what this course builds toward.',
          src: 'assets/images/sf-three-ways.jpg',
          alt: 'Org-based vs source-driven vs package-based development',
          caption: 'Start → Source-driven. Add packages when multiple teams need clear boundaries.'
        },
        {
          title: 'Learning path (easy order)',
          text: 'Do not jump to Copado or Azure Pipelines before Git + CLI basics. This order matches how strong teams actually upskill.',
          src: 'assets/images/sf-devops-learning-path.jpg',
          alt: 'Salesforce DevOps learning path from basics to Copado',
          caption: 'Basics → Git → CLI → Quality → GitHub/Azure → Copado/DevOps Center'
        }
      ],
      diagrams: [
        {
          title: 'Tool map — what each tool is for',
          caption: 'Tools overlap. Learn the job first (version, validate, promote), then pick the tool.',
          src: `
flowchart TB
  CS["📮 Change Sets<br/>Simple connected-org moves"]
  CLI["⌨️ Salesforce CLI<br/>Retrieve / deploy / test / scratch"]
  DOC["🧭 DevOps Center / Lifecycle Center<br/>Work items + Git promotions (native)"]
  COP["🧩 Copado<br/>Enterprise stories, pipelines, data deploy"]
  GHA["🐙 GitHub Actions<br/>CI/CD in GitHub"]
  ADO["🔷 Azure DevOps<br/>Boards + Repos + Pipelines"]
  CS -.->|"outgrow"| CLI
  CLI --> GHA
  CLI --> ADO
  CLI --> DOC
  CLI --> COP`
        }
      ],
      concepts: [
        ['Org-based', 'The org holds the latest truth. Fine for tiny teams; painful with parallel work and no history.'],
        ['Source-driven', 'Git holds the truth. Orgs are built/deployed from source. This is the modern default.'],
        ['Package-based', 'Unlocked packages version modules of metadata. Powerful for scale; learn source-driven first.'],
        ['Change Sets', 'Click deploy between connected orgs. No real version control, no deletes, hard to automate.'],
        ['Salesforce CLI', 'The universal remote — foundation under almost every modern pipeline.'],
        ['DevOps Center / Lifecycle Center', 'Salesforce-native Git promotions with work items. Great when you want Git without living in YAML on day one.'],
        ['Copado', 'Salesforce-native enterprise DevOps (stories, promotions, quality, often data). Use when process + scale need a platform.'],
        ['GitHub Actions / Azure DevOps', 'General CI/CD. You wire CLI commands into YAML. Maximum control; you own the plumbing.']
      ],
      pitfall: 'Buying Copado or building complex YAML before the team can explain source-driven development. Tooling amplifies habits — good or bad.',
      quiz: [
        ['Which model treats Git as the source of truth?', ['Org-based', 'Source-driven', 'Email-based', 'Production-only'], 1, 'Source-driven = Git is truth; orgs are deployment targets.'],
        ['Best first automation skill for most learners?', ['Write a Copado robot test', 'Salesforce CLI retrieve/deploy + Git PR', 'Custom ANT only', 'Edit production nightly'], 1, 'CLI + Git unlock every other tool in this course.']
      ],
      lab: {
        title: 'Choose your path for Acme',
        goal: 'Recommend a 90-day DevOps path for a fictional 8-person Acme team.',
        steps: [
          'Assume: 3 admins, 3 developers, 1 QA, 1 release owner; monthly releases; currently using change sets.',
          'Pick starting model: org-based, source-driven, or packages — and justify in 3 bullets.',
          'Pick tools for days 1–30, 31–60, 61–90 (from: Change Sets, CLI, GitHub/Azure, DevOps Center, Copado).',
          'List 5 metadata types you would onboard to Git first (hint: start with Project__c from the sample app).',
          'Write one risk if they skip Git and jump straight to a paid DevOps tool.'
        ],
        verify: 'A one-page 90-day path a manager can approve.',
        challenge: 'Add cost/effort: free vs paid tools, and training hours per role.'
      },
      teach: [
        'Show the learning-path poster full screen before any tool demo.',
        'Debate: "DevOps Center vs GitHub Actions for an admin-heavy team" — both answers can be valid.'
      ]
    },
    {
      id: 'shift-left-catch-problems-early-quality',
      t: 'Shift Left: Catch Problems Early (Quality Gates Made Easy)',
      mins: 75, level: 'Beginner', tags: ['shift-left', 'quality-gates', 'safety'],
      obj: [
        'Explain shift-left with a non-technical analogy',
        'List the common quality gates from laptop to production',
        'Spot five anti-patterns that make Salesforce releases risky'
      ],
      analogy: {
        icon: '🧯',
        text: 'It is cheaper to notice a gas leak during a kitchen inspection than during dinner service with 200 guests. Shift-left means finding Salesforce mistakes on your laptop or in a Pull Request — not when customers are already using production.',
        hinglish: 'Shift-left = samasya ni twaraga pattukondi — laptop/PR lo, Production lo customers mundu kaadu.'
      },
      diagramTitle: 'Picture — Cheaper on the left',
      diagram: `
flowchart LR
  L["💻 Laptop<br/>save + local checks"] --> PR["🔍 Pull Request<br/>review + CI"]
  PR --> INT["🔗 Integration / QA"]
  INT --> UAT["🎭 UAT"]
  UAT --> PROD["🌍 Production"]
  L -. "cheapest fix" .- X1["$"]
  PROD -. "most expensive fix" .- X2["$$$$$"]`,
      diagramCaption: 'Every gate answers: "Is it safe to move right?"',
      images: [
        {
          title: 'Shift-left cost poster',
          text: 'Use this when someone says "we will test it in production carefully". Show the cost curve instead.',
          src: 'assets/images/sf-shift-left.jpg',
          alt: 'Shift left cost curve from laptop to production',
          caption: 'Minutes in a PR vs customer impact in production.'
        }
      ],
      diagrams: [
        {
          title: 'Simple quality gates checklist',
          caption: 'You will automate these later with Code Analyzer, Apex tests, validate deploy, and approvals.',
          src: `
flowchart TB
  G1["1️⃣ Build in sandbox / scratch"] --> G2["2️⃣ Peer review (PR / work item)"]
  G2 --> G3["3️⃣ Automated scans + Apex tests"]
  G3 --> G4["4️⃣ Validate deploy (dry-run)"]
  G4 --> G5["5️⃣ UAT / business accept"]
  G5 --> G6["6️⃣ Production deploy + smoke check"]`
        }
      ],
      concepts: [
        ['Shift-left', 'Move testing and review earlier — closer to the person making the change.'],
        ['Quality gate', 'A checkpoint that can pass/fail (tests, scanner, approval). Failed gates stop the train.'],
        ['Validate / check-only deploy', 'Salesforce tries the deploy and runs tests but does not save — perfect PR safety net.'],
        ['Smoke test', 'After prod deploy, click 3–5 critical paths (create Project, open Acme app) to confirm the lights are on.'],
        ['Anti-patterns to avoid', 'Edit prod directly · Friday 5pm mega-deploys · no tests · fat Profiles in Git · different process for Flows vs Apex · no rollback plan.']
      ],
      walkthrough: [
        {
          title: 'Example: bad Flow found late vs early',
          text: 'A Flow sends emails to real customers from a sandbox that still points at production. Caught in UAT = embarrassing. Caught by a post-refresh checklist / PR review of Named Credentials = cheap.',
          tip: 'Write "quality gates" as a team poster: what must be true before each environment.'
        }
      ],
      pitfall: 'Adding ten gates that always fail flaky tests. Start with 3 reliable gates, then tighten.',
      quiz: [
        ['Shift-left means…', ['Deploy only at night', 'Find and fix issues earlier in the lifecycle', 'Skip UAT', 'Give admins production edit access'], 1, 'Earlier feedback is cheaper and safer.'],
        ['A validate (check-only) deploy is useful because…', ['It deletes production data', 'It proves the package and tests without saving changes', 'It skips Apex tests', 'It only works for change sets'], 1, 'Dry-run safety before the real deploy.']
      ],
      lab: {
        title: 'Design 5 quality gates for Acme',
        goal: 'Turn shift-left into a practical checklist for the Project Portfolio app.',
        steps: [
          'List 5 gates from laptop → production (use the diagram above as a starter).',
          'For each gate: who runs it (role), pass/fail rule, and roughly how long it should take.',
          'Mark which gates you can automate later with CLI / GitHub Actions / Azure DevOps.',
          'Pick your top 3 anti-patterns from the concepts list that your company (or Acme) suffers today.',
          'Write a 5-line "Definition of Done" for a Project__c field change.'
        ],
        verify: 'A one-page gates poster + Definition of Done.',
        challenge: 'Estimate cost of the last production incident vs catching it in a PR.'
      },
      teach: [
        'Have groups race to sort sticky notes into "left" (cheap) vs "right" (expensive) failure modes.',
        'Preview: Module 4 turns these gates into Code Analyzer + tests; Modules 5–6 automate them.'
      ]
    },
    {
      id: 'salesforce-environments-sandbox-strategy',
      t: 'Salesforce Environments & Sandbox Strategy',
      mins: 90, level: 'Beginner', tags: ['sandbox', 'environments', 'scratch-org'],
      obj: [
        'Compare Developer, Developer Pro, Partial Copy and Full sandboxes',
        'Design an environment strategy for a team of 10',
        'Understand where scratch orgs fit'
      ],
      analogy: {
        icon: '👨‍🍳',
        text: 'A theatre company does not rehearse on opening night — and a restaurant does not cook the customer\'s meal inside their living room. Developer sandboxes are practice / main kitchens. Partial Copy is a taste test with sample ingredients. Full sandbox is the final quality check with a full pantry. Production is the customer\'s home. Never cook there first.',
        hinglish: 'Sandbox = Production copy, ikkada safe ga pani chestam. Production lo eppudu direct change vaddu!'
      },
      diagramTitle: 'Kitchen route to the customer home',
      diagram: `
flowchart LR
  subgraph DEV["Developer stage"]
    D1["👩‍💻 Dev Sandbox A"]
    D2["👨‍💻 Dev Sandbox B"]
    S1["🧪 Scratch Orgs"]
  end
  D1 --> INT["🔗 Integration / QA<br/>Developer Pro"]
  D2 --> INT
  S1 --> INT
  INT --> UAT["🎭 UAT<br/>Partial Copy"]
  UAT --> STG["🏁 Staging<br/>Full Sandbox"]
  STG --> PROD["🌍 Production"]
  PROD -. "hotfix path" .-> HF["🚑 Hotfix Sandbox"]
  HF -.-> PROD`,
      images: [
        {
          title: 'Environments as kitchens (Class 1 poster)',
          text: 'Use kitchen nicknames with non-IT learners: Practice kitchen → Main kitchen → Taste test → Final quality check → Customer home.',
          src: 'assets/images/sandbox-kitchen.svg',
          alt: 'Sandbox types explained as kitchen sizes on a delivery route',
          caption: 'Limits depend on edition and licenses — confirm in Setup → Sandboxes.'
        }
      ],
      concepts: [
        ['Sandbox types (kitchen nicknames)', '<b>Developer</b> (main kitchen): metadata, 200 MB, refresh daily. <b>Developer Pro</b> (bigger kitchen): 1 GB, refresh daily. <b>Partial Copy</b> (taste test): sample data, refresh every 5 days. <b>Full</b> (final quality check): full data copy, refresh every 29 days.'],
        ['Production = customer home', 'Live org for end users. Changes arrive as delivered packets — not chefs cooking on the dining table.'],
        ['Scratch orgs', 'Disposable orgs (1–30 days) created from a JSON definition. They are ideal for source-driven and package development and for CI test runs.'],
        ['Environment drift', 'Over time, sandboxes diverge from production because of hotfixes and direct changes. A good strategy plans refreshes and back-promotions.'],
        ['Sandbox naming & post-copy', 'Use short, consistent names (e.g., <code>qa</code>, <code>uat</code>) because they become part of usernames. Use a SandboxPostCopy Apex class to mask data and reset settings automatically.']
      ],
      code: [{ title: 'SandboxPostCopy example (Apex)', src: `
global class PrepareSandbox implements SandboxPostCopy {
    global void runApexClass(SandboxContext ctx) {
        // Mask emails so sandboxes never email real customers
        List<Contact> cs = [SELECT Id, Email FROM Contact WHERE Email != null LIMIT 10000];
        for (Contact c : cs) { c.Email = c.Email + '.invalid'; }
        update cs;
    }
}` }],
      pitfall: 'Testing integrations in a Full sandbox that still points at production endpoints. Always reset Named Credentials after a refresh.',
      quiz: [
        ['Which sandbox type contains a full copy of production data?', ['Developer', 'Developer Pro', 'Partial Copy', 'Full'], 3, 'Only Full sandboxes copy all data. Partial Copy uses a sandbox template with a sample of records.'],
        ['What is the main advantage of scratch orgs in CI?', ['They hold production data', 'They are disposable and created from config, so every run starts clean', 'They never expire', 'They skip Apex tests'], 1, 'Scratch orgs give repeatable, clean environments created from source.']
      ],
      lab: {
        title: 'Design an environment strategy',
        goal: 'Design and document an environment plan for "Acme Corp": 6 developers, 2 admins, 1 QA team, monthly releases and occasional hotfixes.',
        steps: [
          'Choose the sandbox type for each stage and justify the choice (cost, data and refresh interval).',
          'Define a refresh calendar (e.g., UAT is refreshed after every release).',
          'Define a hotfix path that does not disturb the next release.',
          'In your Developer org, go to Setup → Sandboxes and note which types your edition allows.',
          'Write a SandboxPostCopy class idea list: what should be masked or reset after a refresh?'
        ],
        verify: 'You have a diagram like the one above, customised for Acme, plus a refresh calendar.',
        challenge: 'Estimate how many days per year Acme loses to sandbox drift and propose a fix.'
      },
      recap: {
        remember: [
          ['Sandbox ≠ Production', 'Practice kitchens vs customer home.'],
          ['Four common types', 'Developer, Developer Pro, Partial Copy, Full — plus DE for learning.'],
          ['Never cook in Production first', 'Build → pack → check → deliver.']
        ],
        interview: [
          'Name 4 sandbox types and one use for each.',
          'Why refresh Partial/Full sandboxes on a calendar?',
          'What is a scratch org good for in CI?'
        ],
        next: 'Metadata deep dive — what actually gets packed in the bill'
      },
      teach: [
        'Show the sandbox limits table from Salesforce Help live, because limits change by edition.',
        'Use the kitchen poster beside the Swiggy journey poster — same story, more detail.',
        'Ask: "Who has had a sandbox email real customers?" Then explain why post-copy scripts matter.',
        'Pair exercise: each pair designs a strategy, then pairs swap and critique each other\'s design.'
      ]
    },
    {
      id: 'metadata-deep-dive-what-actually-gets',
      t: 'Metadata Deep Dive: What Actually Gets Deployed',
      mins: 90, level: 'Intermediate', tags: ['metadata', 'source-format', 'mdapi'],
      obj: [
        'Distinguish metadata from data',
        'Compare Metadata API format and source (decomposed) format',
        'Know which components are not supported by the Metadata API'
      ],
      analogy: {
        icon: '🏠',
        text: 'Metadata is the blueprint of a house: rooms, doors and wiring. Data is the furniture and the people living there. When you deploy, you send the blueprint changes (add a room), not the furniture. Some things, like the exact paint colour a tenant chose, are not on the blueprint at all. In Salesforce, those are the "unsupported" metadata items that you change by hand.',
        hinglish: 'Metadata = inti blueprint (objects, fields, flows). Data = furniture, manushulu. Deploy ekkuvaga blueprint ne pamputundi — customers rows ni kaadu.'
      },
      diagram: `
flowchart TB
  ORG["☁️ Salesforce Org"] --> MD["📐 Metadata<br/>Objects, Fields, Flows,<br/>Apex, LWC, Profiles"]
  ORG --> DATA["🗃️ Data<br/>Accounts, Contacts,<br/>Custom records"]
  MD --> API["Metadata API<br/>retrieve / deploy"]
  API --> SRC["📁 Source format<br/>force-app/main/default/..."]
  API --> MDF["📦 MDAPI format<br/>package.xml + one big file per object"]
  DATA --> DAPI["Data API / Bulk API<br/>sf data import / export"]`,
      images: [
        {
          title: 'Bring the dependencies ("friends")',
          text: 'Salesforce Help: deploy interdependent components together. Shipping only the custom object can leave an empty shell — fields, layout, permission set, tests and Flow must travel with it.',
          src: 'assets/images/sf-dependencies.jpg',
          alt: 'Dependency poster showing Project object surrounded by fields layout permission set tests flow',
          caption: 'Source: Change Sets best practices — deploy all dependent components.'
        },
        {
          title: 'Permission Sets vs Profiles (official guidance)',
          text: 'Salesforce recommends permission sets for most access (objects, fields, Apex, tabs) because fat Profiles are easy to overwrite in Git/CLI deploys. Keep Profiles thin (defaults, login IP/hours, layout assignment).',
          src: 'assets/images/sf-permsets-vs-profiles.jpg',
          alt: 'Permission Sets vs Profiles comparison for Salesforce DevOps',
          caption: 'Tip: add profiles/ to .forceignore if you do not intend to version them.'
        }
      ],
      concepts: [
        ['Source format (DX)', 'Large files are decomposed. For example, <code>Account.object</code> becomes a folder with one file per field (<code>fields/Rating__c.field-meta.xml</code>). This makes Git diffs and merges much easier.'],
        ['Metadata API format', 'The classic format with <code>package.xml</code> and one XML file per object. It is used by ANT and change sets and is still the deployment payload under the hood.'],
        ['Dependency closure', 'If A references B, deploy A and B together (or ensure B already exists in the target). Missing friends = failed or incomplete deploy.'],
        ['Unsupported metadata', 'Some settings cannot be deployed (check the Metadata Coverage Report). Keep a <b>manual steps runbook</b> for them.'],
        ['Profiles vs Permission Sets', 'Prefer <b>permission sets</b> for object/field/Apex/tab access. Profiles: defaults, login hours/IP, layout assignment. Fat Profiles in Git cause merge and overwrite pain.']
      ],
      code: [{ title: 'Source format folder layout', src: `
force-app/main/default/
├── classes/
│   ├── AccountService.cls
│   └── AccountService.cls-meta.xml
├── objects/
│   └── Account/
│       ├── fields/Rating__c.field-meta.xml
│       └── listViews/MyAccounts.listView-meta.xml
├── flows/Lead_Assignment.flow-meta.xml
├── lwc/accountCard/
└── permissionsets/Sales_User.permissionset-meta.xml` }],
      pitfall: 'Committing whole Profiles retrieved from production. They contain thousands of lines and cause endless merge conflicts. Prefer permission sets.',
      quiz: [
        ['Why is source format better for Git?', ['It is smaller', 'It decomposes big files so diffs and merges are per component', 'It includes data', 'It skips tests'], 1, 'One file per field or list view means two people editing different fields will not conflict.'],
        ['Where do you check if a component type can be deployed?', ['Trailhead', 'Metadata Coverage Report', 'Setup Audit Trail', 'Debug logs'], 1, 'The Metadata Coverage Report lists support per channel (Metadata API, unlocked packages and more).']
      ],
      lab: {
        title: 'Explore metadata in your org',
        goal: 'Create a few components by clicks and see how they look as metadata files.',
        steps: [
          '<b>Option A (clicks):</b> In your Dev org, create custom object <code>Project__c</code> with fields <code>Status__c</code> (picklist) and <code>Budget__c</code> (currency), plus permission set <code>Project_User</code>.',
          '<b>Option B (faster / recommended for later modules):</b> deploy the course sample from <code>acme-salesforce/</code> with Salesforce CLI (see Setup checklist) so you already have Project__c, Milestone__c, Apex, LWC and Flow.',
          'Open Workbench (workbench.developerforce.com) → Info → Metadata Types & Components, and browse <code>CustomObject</code>.',
          'Open the Metadata Coverage Report and find two metadata types that are <b>not</b> supported by the Metadata API.',
          'Start a "Manual Steps Runbook" document that lists those types.',
          'Open <code>acme-salesforce/force-app/main/default/objects/Project__c/fields/Budget__c.field-meta.xml</code> in VS Code and compare it to what you see in Setup.'
        ],
        verify: 'You can find Project__c in Workbench (or in the sample folder), and your runbook has at least 2 entries.',
        challenge: 'Find out what happens when you deploy a Profile that references a field not in the package.'
      },
      teach: [
        'Use the house blueprint analogy, then show a real field-meta.xml from <code>acme-salesforce/</code> so learners see that "clicks become XML".',
        'Demo the difference between a Profile and a Permission Set file size.',
        'Keep/deploy Project__c — it is reused in CLI, GitHub, Azure DevOps and Copado labs.'
      ]
    },
    {
      id: 'change-sets-their-limits-the-case',
      t: 'Change Sets, Their Limits & the Case for Source-Driven Development',
      mins: 75, level: 'Beginner', tags: ['change-sets', 'org-based', 'source-driven'],
      obj: [
        'Deploy using an outbound and an inbound change set',
        'List the limitations of org-based development',
        'Explain the source-driven development model'
      ],
      analogy: {
        icon: '📮',
        text: 'A change set is like posting a parcel by hand — or cycling a Swiggy order yourself. You pack each item, write the address, and hope nothing is missing. No reliable tracking, hard deletions, hard to automate. Source-driven development is the warehouse + delivery fleet: every item is scanned (Git), reviewed, and the same sealed packet can be resent to every kitchen on the route.',
        hinglish: 'Change Sets = meere cycle tokkutu delivery cheyadam. DevOps tools = automatic delivery fleet (Git + CLI + pipeline).'
      },
      diagram: `
flowchart LR
  subgraph OLD["😓 Org-based (change sets)"]
    A1["Sandbox"] -- "manual pick list" --> A2["Outbound change set"] -- "upload" --> A3["Prod: inbound, deploy by hand"]
  end
  subgraph NEW["😎 Source-driven"]
    B1["Sandbox / Scratch"] -- "sf retrieve" --> B2["Git repo"] -- "PR + review" --> B3["CI pipeline"] -- "sf deploy" --> B4["Prod"]
  end`,
      concepts: [
        ['Change set limits', 'No version history, no deletions (destructive changes), they only work between connected orgs, components are picked manually, rollback is hard, and they cannot be automated.'],
        ['Validate before deploy', 'Salesforce Help: validate an inbound change set first to see success/failure messages — especially before a scheduled release window. (Org is locked for setup changes while validating/deploying.)'],
        ['Clone to fix an uploaded set', 'After upload you cannot edit a change set. Clone it, add missing dependencies, upload again.'],
        ['Org-based development', 'The org is the source of truth. It is fine for small admin teams, but it breaks down with parallel work.'],
        ['Source-driven development', 'Git is the source of truth. Every change is reviewed in a PR, validated automatically and deployed by a pipeline.'],
        ['Migration path', 'Change sets → Salesforce CLI with a manifest → Git with manual deploys → CI validation on PR → full CI/CD. Each step adds value on its own.']
      ],
      quiz: [
        ['Which is NOT possible with change sets?', ['Deploying Apex classes', 'Running tests on deploy', 'Deleting components', 'Deploying custom fields'], 2, 'Change sets cannot delete components. That needs destructiveChanges.xml through the Metadata API or CLI.'],
        ['What is a key benefit of source-driven development?', ['No tests needed', 'Full history, review and repeatable automated deploys', 'Works without Git', 'Deploys data automatically'], 1, 'Versioned source plus automation gives traceability and repeatability.']
      ],
      lab: {
        title: 'Feel the pain: a change set deployment',
        goal: 'Use a change set to move Project__c between two connected orgs (use a sandbox if your org allows it; otherwise follow the walkthrough and document it).',
        steps: [
          'In the source org: Setup → Outbound Change Sets → New → add Project__c, its fields and the Project_User permission set.',
          'Click "View/Add Dependencies" and note what you would have missed.',
          'Upload to the target org (Deployment Settings must allow the inbound connection).',
          'In the target org: validate first, then deploy. Time the whole process.',
          'Now try to <b>delete</b> the Budget__c field through a change set and note why it fails.'
        ],
        verify: 'You recorded the number of clicks and minutes. Keep these numbers, because you will compare them with a CLI deploy on Day 25.',
        challenge: 'List 5 metadata changes from your real projects that would have been painful with change sets.'
      },
      teach: [
        'Do not bash change sets. They are fine for small orgs. The goal is to show when you outgrow them.',
        'Time the class doing the lab, and write the average on the board for comparison on Day 25.'
      ]
    },
    {
      id: 'measuring-devops-alm-release-management-dora',
      t: 'Measuring DevOps: ALM, Release Management & DORA Metrics',
      mins: 90, level: 'Intermediate', tags: ['dora', 'alm', 'metrics', 'release'],
      obj: [
        'Explain the Salesforce Application Lifecycle Management (ALM) stages',
        'Define and calculate the four DORA metrics',
        'Create a DevOps maturity baseline for your team'
      ],
      analogy: { icon: '🏃', text: 'You cannot get fitter if you never time your run. DORA metrics are a stopwatch and health check for software teams. They measure how often you ship, how long a change takes to reach users, how often releases break, and how fast you recover when they do.' },
      diagram: `
flowchart TB
  subgraph SPEED["⚡ Speed"]
    DF["Deployment Frequency<br/>How often do we release?"]
    LT["Lead Time for Changes<br/>Commit → Production"]
  end
  subgraph STAB["🛡️ Stability"]
    CFR["Change Failure Rate<br/>% of releases causing issues"]
    MTTR["Time to Restore<br/>How fast we recover"]
  end
  SPEED --- STAB`,
      concepts: [
        ['ALM stages', 'Plan → Develop → Test → Build → Release → Monitor. Salesforce\'s own ALM guide maps these to org types and tools.'],
        ['Release cadence models', '<b>Release train</b>: fixed dates, bundled features. <b>Continuous</b>: ship each story when ready. Most enterprises run a train with a hotfix lane.'],
        ['DORA elite benchmarks', 'Elite teams deploy on demand (many times a day), have lead time under a day, change failure rate of 0–15%, and restore service in under an hour.'],
        ['Release management roles', 'Release manager, approvers and CAB (Change Advisory Board). Automation should make CAB approvals faster and evidence-based, not remove governance.']
      ],
      quiz: [
        ['Which DORA metric measures stability?', ['Deployment frequency', 'Lead time', 'Change failure rate', 'Story points'], 2, 'Change failure rate and time to restore measure stability. The other two measure speed.'],
        ['Lead time for changes is measured from…', ['Idea to design', 'Commit to running in production', 'Sprint start to sprint end', 'Bug report to fix'], 1, 'DORA defines lead time as code committed to code running in production.']
      ],
      lab: {
        title: 'Baseline your DORA metrics',
        goal: 'Build a simple DORA scorecard for your team (or Acme Corp) to track throughout the course.',
        steps: [
          'Create a spreadsheet with columns: Release date, # stories, commit date of oldest story, failed? (Y/N), time to fix.',
          'Fill in the last 5 releases (use real or realistic data).',
          'Calculate deployment frequency (releases per month) and average lead time.',
          'Calculate change failure rate = failed releases ÷ total releases.',
          'Rate your team as Low, Medium, High or Elite for each metric.',
          'Write one improvement goal for each metric that you expect this course to help with.'
        ],
        verify: 'Your scorecard shows all four metrics and a maturity level.',
        challenge: 'Propose how you would collect these metrics automatically from Git and the CI tool.'
      },
      teach: [
        'Ask each learner to share their baseline. Keep it anonymous if people are sensitive about it.',
        'Preview the next day: Safe Deploy golden rules from Salesforce Help, then Module 2 Git.'
      ]
    },
    {
      id: 'safe-deploy-golden-rules-from-salesforce',
      t: 'Safe Deploy Golden Rules (from Salesforce Docs)',
      mins: 75, level: 'Beginner', tags: ['deploy', 'dependencies', 'best-practices', 'lifecycle-center'],
      obj: [
        'Apply a practical pre-deploy checklist for Acme changes',
        'Explain why permission sets beat fat Profiles in source control',
        'Describe Lifecycle Center (formerly DevOps Center) in one plain sentence'
      ],
      analogy: { icon: '🛫', text: 'Airline crews use a short checklist before every take-off — not because they forgot how to fly, but because checklists prevent expensive misses. Salesforce deploys need the same: dependencies packed, access included, dry-run passed, rollback known.' },
      diagramTitle: 'Picture — Pre-flight for a Salesforce deploy',
      diagram: `
flowchart LR
  C1["① Friends packed<br/>dependencies"] --> C2["② Access included<br/>perm set not fat Profile"]
  C2 --> C3["③ Validate / dry-run"]
  C3 --> C4["④ Tests green"]
  C4 --> C5["⑤ Deploy + smoke"]
  C5 --> C6["⑥ Rollback plan ready"]`,
      diagramCaption: 'Sources: Salesforce Help (change sets / Metadata API), Well-Architected DevOps patterns, Lifecycle Center docs.',
      images: [
        {
          title: 'Dependency checklist visual',
          text: 'Before you promote Project__c, ask: fields? layout? Project_User? Apex tests? Flow?',
          src: 'assets/images/sf-dependencies.jpg',
          alt: 'Bring the dependencies poster',
          caption: 'Incomplete packages are the #1 beginner deploy failure.'
        },
        {
          title: 'Access in Git the safe way',
          src: 'assets/images/sf-permsets-vs-profiles.jpg',
          alt: 'Permission sets vs profiles',
          caption: 'Salesforce KB: prefer permission sets to reduce profile overwrite risk.'
        }
      ],
      concepts: [
        ['Golden rule 1 — Dependencies', 'Deploy the full set of referenced components (or confirm they already exist in the target).'],
        ['Golden rule 2 — Permission sets', 'Grant object/field/Apex/tab access with permission sets. Keep Profiles thin; consider ignoring Profiles in .forceignore.'],
        ['Golden rule 3 — Validate first', 'Run validate / check-only (change set Validate or <code>sf project deploy start --dry-run</code>) before the real prod deploy.'],
        ['Golden rule 4 — .forceignore early', 'Lifecycle Center / DX guidance: configure .forceignore before the first commit so junk never enters Git.'],
        ['Golden rule 5 — Plan the pipeline', 'Lifecycle Center: plan stages carefully — you cannot freely redesign a pipeline after promotions have started.'],
        ['Lifecycle Center (name note)', 'From Oct 2026 Salesforce documents increasingly call DevOps Center <b>Lifecycle Center</b>. Same idea: work items + Git promotions + click-friendly pipeline. Module 7 goes deep.'],
        ['Unlocked packages (preview)', 'Versioned modules of metadata. Learn source-driven first; add unlocked packages when teams need clearer boundaries (Module 4/8).']
      ],
      quiz: [
        ['Deploying only a custom object without its fields often results in…', ['Automatic field copy', 'An empty/incomplete object in the target', 'Free Apex tests', 'Data migration'], 1, 'Help: add the object and every field you need — dependencies matter.'],
        ['Salesforce recommends managing most user access in Git via…', ['Fat Profiles only', 'Permission sets (and thin Profiles)', 'Excel trackers', 'Manual prod edits'], 1, 'Permission sets are safer and more granular for retrieve/deploy.']
      ],
      lab: {
        title: 'Acme pre-deploy checklist',
        goal: 'Write a reusable checklist your team will use before every Project Portfolio promotion.',
        steps: [
          'Open <code>acme-salesforce/</code> and list every metadata type involved in "add a field to Project__c".',
          'Mark dependencies for that field (layout? permission set? FlexiPage? Apex?).',
          'Write a 8-line pre-deploy checklist including validate, tests, smoke, and rollback.',
          'Add one line: when to use Lifecycle Center / Copado vs raw CLI for this change.',
          'Save it as <code>docs/pre-deploy-checklist.md</code> inside acme-salesforce (or a personal notes doc).'
        ],
        verify: 'Checklist covers dependencies, access, validate, tests, smoke, rollback.',
        challenge: 'Compare your checklist to Salesforce Well-Architected "CI/CD pipeline" stages and note gaps.'
      },
      teach: [
        'Recap quiz covering roles, three models, shift-left, and these golden rules.',
        'Preview next: Apex & Flow basics every DevOps learner needs, then Module 2 Git.'
      ]
    },
    {
      id: 'apex-flow-basics-every-devops-learner',
      t: 'Apex & Flow Basics Every DevOps Learner Needs',
      mins: 90, level: 'Beginner', tags: ['apex', 'flow', 'automation', 'non-it'],
      obj: [
        'Explain when teams use Flow vs Apex in plain English',
        'Run a simple Apex debug statement and name what a class and trigger are',
        'Describe why both Flows and Apex need tests/reviews before production'
      ],
      analogy: {
        icon: '⚙️',
        text: 'Flow is like setting rules on a smart thermostat with clicks: "When temperature hits X, turn on heat." Apex is like writing a tiny program when the thermostat rules are not enough. DevOps does not require you to be a coder — but you must know both rules and programs travel as metadata through Git and pipelines.',
        hinglish: 'Flow = clicks tho automation. Apex = rules saripokapothe code. Rendu metadata ne — rendu bill (package.xml) loki vastayi, Git tho travel chestayi.'
      },
      diagramTitle: 'Picture — Two ways to automate (both are deployable)',
      diagram: `
flowchart TB
  EVENT["📨 Something happens<br/>Project created / updated"] --> CHOICE{"Simple rule<br/>or complex logic?"}
  CHOICE -->|Most admin cases| FLOW["🖱️ Flow<br/>clicks · record-triggered"]
  CHOICE -->|Complex / bulk / integrations| APEX["💻 Apex<br/>class · trigger · tests"]
  FLOW --> META["📐 Metadata in Git"]
  APEX --> META
  META --> PIPE["🚀 Pipeline / promotion"]`,
      diagramCaption: 'Aligned with the Learning Tracker: Apex intro + Flow intro before heavy DevOps tooling.',
      images: [
        {
          title: 'Flow vs Apex for DevOps people',
          text: 'Both become XML/metadata. Both can break production. Both deserve PR review. Apex also needs automated tests (75% coverage gate for production).',
          src: 'assets/images/sf-apex-flow-devops.jpg',
          alt: 'Flow vs Apex poster for DevOps learners',
          caption: 'Trailhead: Apex Basics & Database · Salesforce Help: Flow'
        }
      ],
      links: [
        ['Trailhead: Apex Basics & Database', 'https://trailhead.salesforce.com/content/learn/modules/apex_database'],
        ['Apex Developer Guide', 'https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm'],
        ['Salesforce Help: Flow', 'https://help.salesforce.com/s/articleView?id=sf.flow.htm&type=5'],
        ['Trailhead: Apex Testing (75% rule)', 'https://trailhead.salesforce.com/content/learn/modules/apex_testing']
      ],
      concepts: [
        ['Flow (declarative)', 'Click-built automation. Record-triggered Flows run when records are created/updated. Great for field updates, simple branching, and many admin use cases.'],
        ['Apex class', 'A named container of Apex code (methods). Business logic lives here — e.g., <code>ProjectService</code> in the Acme sample.'],
        ['Apex trigger', 'Code that fires on insert/update/delete of a record. Keep triggers thin; call a class (as Acme\'s <code>ProjectTrigger</code> does).'],
        ['Developer Console / VS Code', 'Places to run <code>System.debug(\'Hello\');</code>, view logs, and edit Apex. VS Code + Salesforce Extension Pack is the modern path.'],
        ['Why DevOps cares', 'Flow and Apex are both metadata. Change Sets / CLI / Copado / Lifecycle Center all move them. Apex needs tests for production deploys.'],
        ['75% coverage (preview)', 'Production deploys require at least 75% Apex test coverage overall (and per-class rules when using RunSpecifiedTests). Coverage ≠ quality — still assert real outcomes.']
      ],
      walkthrough: [
        {
          title: 'Try Apex Hello (5 minutes)',
          text: 'In a Developer Org: open Developer Console → Debug → Open Execute Anonymous Window → run <code>System.debug(\'Hello DevOps\');</code> → check the log.',
          tip: 'Later you will write real tests with <code>sf apex run test</code> in Module 3/4.'
        },
        {
          title: 'Try a tiny Flow idea',
          text: 'On Project__c (Acme sample or your Training Item object): design a record-triggered Flow that sets Status to Open when blank — or rely on the sample Flow that creates a Kickoff milestone.',
          tip: 'After building by clicks, retrieve the Flow into Git so it is not trapped in the org.'
        }
      ],
      quiz: [
        ['Which statement is true for DevOps?', ['Flows cannot be deployed', 'Flows and Apex are both metadata that pipelines can deploy', 'Only Apex needs Git', 'Flows skip UAT'], 1, 'Declarative and code both ship as metadata.'],
        ['Production Apex deploys generally require…', ['No tests', 'At least 75% test coverage (plus passing tests)', 'A change set only', 'Key Vault'], 1, 'Coverage is a platform gate — still write meaningful asserts.']
      ],
      lab: {
        title: 'Connect automation to Acme',
        goal: 'See Apex and Flow as deployable pieces of the Project Portfolio.',
        steps: [
          'Open <code>acme-salesforce</code> classes <code>ProjectService</code> and <code>ProjectTrigger</code> — write one sentence each: what they do.',
          'Open the sample Flow <code>Project_Status_Defaults</code> — write what happens after a Project is created.',
          'In your Dev org (or Trailhead Playground), run Execute Anonymous: <code>System.debug(\'Hello DevOps\');</code> and save a screenshot of the log line.',
          'Optional: build a Practice Flow on a custom object, retrieve it, and note the <code>.flow-meta.xml</code> file.',
          'Add to your cheat sheet: Flow = clicks automation · Apex = code automation · both need review.'
        ],
        verify: 'Notes for ProjectService, ProjectTrigger, sample Flow, plus a Hello debug log.',
        challenge: 'List 3 automations at your company and mark each Flow, Apex, or unknown.'
      },
      teach: [
        'Module 1 wrap-up: admins and developers should both leave able to explain Flow vs Apex.',
        'Preview Module 2: "Tomorrow these files start living in Git."'
      ]
    }
  ]
});
