/**
 * Classes: about 30 two-hour classes. Each has slides (teach) and a lab (practise).
 * A class without `slides` shows as "Coming soon".
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 */
COURSE.classes = [
  // ===================== CLASS 1 =====================
  {
    id: 1, part: 'Part A · Foundations', title: 'Foundation from Scratch', mins: 120,
    topics: 'Salesforce & CRM, DevOps basics, the Swiggy example, environments, tools, course roadmap',
    slides: [
      { type: 'title', kicker: 'Class 1 · Foundation from scratch', title: 'Salesforce DevOps Training', sub: 'Zero nunchi modalu, step by step — simple English + Roman Telugu', tags: ['☁️ Salesforce', '🧾 package.xml', '🚀 Deploy'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['☁️', '1. Salesforce & CRM', 'Salesforce ante enti, CRM ante enti'],
        ['🔁', '2. DevOps basics', 'Dev + Ops = fast & safe release'],
        ['🛵', '3. Swiggy example', 'Food delivery = code delivery'],
        ['🏠', '4. Environments', 'Sandbox nunchi Production varaku'],
        ['🧰', '5. Tools', 'Change Sets, CLI, Git, Copado…'],
        ['🗺️', '6. Flow & roadmap', 'Deployment flow + course plan']] },
      { type: 'section', kicker: 'Part 1', title: 'Salesforce Basics', sub: 'Salesforce, CRM, companies deenini enduku vaadatayi' },
      { type: 'cards', title: '1. What is Salesforce?', cols: 4, cards: [
        ['☁️', 'Salesforce Cloud', 'Nothing to install'], ['💻', 'Laptop', 'Open a browser'], ['📱', 'Mobile', 'Salesforce app'], ['👥', 'Team', 'Everyone sees the same data']],
        en: 'Salesforce is the world’s No. 1 cloud CRM. Companies manage customers, sales, service and marketing in one place. No software to install — just open a browser and log in from anywhere.',
        hi: 'Salesforce oka cloud-based CRM platform. Companies tama customers, sales, service, business process anni oke chota manage chestayi. Emi install cheyalsina pani ledu — internet unte ekkadinunchaina login avvochu.' },
      { type: 'cards', title: '2. What is CRM?', sub: 'Customer Relationship Management', cols: 4, cards: [
        ['🙋', 'Lead', 'New interested person'], ['💰', 'Opportunity', 'Possible deal / sale'], ['🎧', 'Case', 'Customer complaint'], ['🗂️', 'History', 'All calls & emails']],
        en: 'CRM stores all customer details and tracks leads, opportunities, cases and every interaction.',
        hi: 'CRM ante Customer Relationship Management. Customer poorthi vivaralu — leads, opportunities, complaints (cases), prati sambhashana — oke chota store avutayi.' },
      { type: 'cards', title: '3. Why Salesforce?', cols: 4, cards: [
        ['☁️', 'Cloud-based', 'Ekkadinunchaina access'], ['🔒', 'Secure', 'Data safe ga untundi'], ['📈', 'Scalable', '10 users aina 10,000 aina'], ['🎨', 'Customizable', 'Mee avasaraniki taggattu maarchukondi'],
        ['⚡', 'Flows', 'Pani automatic'], ['📊', 'Reports', 'Dashboards lo numbers'], ['🛒', 'AppExchange', 'Ready-made apps'], ['📱', 'Mobile', 'Phone lo kuda pani chestundi']],
        note: 'Salesforce secure, scalable, customize cheyadaniki easy — anduke deenini vaadataru.' },
      { type: 'section', kicker: 'Part 2', title: 'DevOps Basics', sub: 'Development + Operations = fast, safe, automatic release' },
      { type: 'flow', title: '4. What is DevOps?', sub: 'DEV: plan, code, build · OPS: test, deploy, monitor', cols: 6, steps: [
        ['Plan', 'What to build'], ['Code', 'Build it'], ['Build', 'Package it'], ['Test', 'Check it'], ['Deploy', 'Send it'], ['Monitor', 'Watch it']],
        en: 'DevOps joins Development and Operations. Teams build, test, deploy and release faster, with better quality, using automation.',
        hi: 'DevOps ante Development, Operations ni kalapadam. Deployment fast avutundi, errors taggutayi, automation perugutundi.' },
      { type: 'compare', title: '5. Why DevOps in Salesforce?',
        left: { head: '❌ Without DevOps', kind: 'bad', items: ['Manual Change Sets, slow releases', 'Developers overwrite each other’s work', 'No history — evaru em maarcharo teliyadu', 'Rollback mushkil, Production me errors'] },
        right: { head: '✅ With DevOps', kind: 'good', items: ['Faster deployments', 'Version control (Git) + team collaboration', 'Automated checks before deploy', 'Easy rollback + better release management'] },
        note: 'Chaala mandi developers oke project lo pani chesinappudu, DevOps vaalla code ni safe ga manage chesi deployment ni easy chestundi.' },
      { type: 'cards', title: '6. Salesforce building blocks', cols: 5, cards: [
        ['🗃️', 'Customization', 'Objects · Fields · Validation rules'], ['⚙️', 'Automation & code', 'Flows · Apex · LWC'], ['📊', 'Analytics', 'Reports · Dashboards'], ['🔐', 'Security', 'Profiles · Permission sets'], ['📇', 'Data', 'Accounts · Contacts · Cases']],
        note: 'Modati 4 boxes ni <b>metadata</b> antaru — DevOps lo manam veetine oka org nunchi inkoka org ki pamputam.' },
      { type: 'compare', title: 'Metadata vs data — the most important idea today',
        left: { head: '📐 Metadata = the blueprint', items: ['The shape of the app', 'A new field, a Flow, an Apex class', 'Built in Dev, <b>moved by DevOps</b>', 'Saved as files in Git'] },
        right: { head: '📇 Data = what people type in', items: ['The records', '“Swiggy Foods” account, a customer case', 'Usually stays in its own org', 'Moved only for testing, with care'] },
        en: 'DevOps moves metadata from org to org. Data usually stays where it is.',
        hi: 'Metadata = building plan. Data = building lopali saamaanu. DevOps plan ni pamputundi, saamaanu kaadu.' },
      { type: 'section', kicker: 'Part 3', title: 'DevOps = Swiggy / Zomato Delivery', sub: 'Food packet deliver cheyadam = code package deliver cheyadam' },
      { type: 'table', title: 'Swiggy order vs Salesforce deployment', head: ['Swiggy / Zomato', 'Salesforce DevOps', 'Step'], rows: [
        ['Customer places order', 'Business gives requirement', 'Requirement'], ['Restaurant cooks food', 'Developer builds in Sandbox', 'Development'],
        ['Packet + bill (item list)', 'package.xml (component list)', 'Packaging'], ['Delivery partner picks packet', 'CLI / pipeline / Copado picks package', 'Pickup'],
        ['Checkpoints on the route', 'QA → UAT checks', 'Testing'], ['Delivered to customer’s home', 'Deployed to Production', 'Go-live'], ['Rating & help desk', 'Support & feedback', 'Support']] },
      { type: 'flow', title: 'The delivery journey — step by step', cols: 6, steps: [
        ['Kitchen', 'Dev sandbox'], ['Pack', 'package.xml'], ['Pickup', 'Git + CLI'], ['Check 1', 'QA sandbox'], ['Check 2', 'UAT sandbox'], ['Delivered', 'Production']],
        en: 'Like a delivery partner, DevOps picks the package and drops it in each environment in order. No stop is skipped.',
        hi: 'Delivery boy packet teesukunnattu, DevOps package.xml teesukoni varusaga prati environment lo deploy chestundi.' },
      { type: 'term', title: 'package.xml = the order bill', lines: '<Package>\n  <types>\n    <members>Invoice__c</members>\n    <name>CustomObject</name>\n  </types>\n  <types>\n    <members>InvoiceHelper</members>\n    <name>ApexClass</name>\n  </types>\n  <version>62.0</version>\n</Package>',
        side: [['🧾', 'Swiggy bill', '2 × Paneer Butter Masala<br>4 × Butter Naan<br>1 × Gulab Jamun'], ['📦', 'Only these go in the packet', 'Ye components deploy avutayo ee list cheptundi.']] },
      { type: 'section', kicker: 'Part 4', title: 'Environments & Tools', sub: 'Kitchen ekkada undi, route enti, delivery ye bandi lo veltundi' },
      { type: 'table', title: '7. Salesforce environments', head: ['Environment', 'Used for', 'Swiggy view'], rows: [
        ['Developer Edition', 'Free org for learning & practice', 'Practice kitchen'], ['Developer sandbox', 'Development work', 'Main kitchen'],
        ['Developer Pro sandbox', 'Development + more storage', 'Bigger kitchen'], ['Partial Copy sandbox', 'Testing with sample prod data', 'Taste test'],
        ['Full sandbox', 'Full prod copy: UAT & performance', 'Final quality check'], ['Production', 'Live org used by end users', 'Customer’s home']],
        note: 'Sandbox = Production copy, ikkada safe ga pani chestam. Production lo eppudu direct change vaddu!' },
      { type: 'cards', title: '8. Sandbox limits (general)', cols: 4, cards: [
        ['200 MB', 'Developer', 'Data 200 MB + files 200 MB · refresh every 1 day'], ['1 GB', 'Developer Pro', 'Data 1 GB + files 1 GB · refresh every 1 day'],
        ['5 GB', 'Partial Copy', 'Selected sample data · refresh every 5 days'], ['100%', 'Full', 'Complete production copy · refresh every 29 days']],
        note: 'Enni sandboxes vastayo Salesforce edition, licenses meeda aadharapadi untundi. Exact limits mee org lo <b>Setup → Sandboxes</b> lo chudandi.' },
      { type: 'cards', title: '9. Manual deployment tools', cols: 3, cards: [
        ['🖱️', 'Change Sets', 'Click-based, inside Setup. Simple but slow.'], ['🐜', 'ANT Migration Tool', 'Older script tool using package.xml. Seen in legacy projects.'],
        ['🧪', 'Workbench', 'Web tool to deploy, retrieve & run queries.'], ['⌨️', 'Salesforce CLI (sf)', 'Modern command-line tool. Base of all CI/CD.'],
        ['💻', 'VS Code', 'Code editor + Salesforce extensions.'], ['🧾', 'package.xml', 'The manifest — list of what to deploy.']],
        note: 'Manual tools = meere cycle tokkutu delivery cheyadam. DevOps tools = automatic delivery fleet!' },
      { type: 'cards', title: '10. DevOps tools in this course', cols: 4, cards: [
        ['🌿', 'Git', 'Prati change ki oka record'], ['🐙', 'GitHub', 'Code online + pull requests'], ['💻', 'VS Code', 'Code raase chotu'], ['⌨️', 'Salesforce CLI', 'Retrieve & deploy commands'],
        ['🤖', 'GitHub Actions', 'CI/CD automation'], ['🔷', 'Azure DevOps', 'Boards + pipelines'], ['🧭', 'Copado', 'Salesforce DevOps platform'], ['🌀', 'Flosum', 'Native Salesforce DevOps tool']],
        note: 'Swiggy laaga: Git = order history, GitHub Actions / Copado = automatic delivery system.' },
      { type: 'section', kicker: 'Part 5', title: 'End-to-End Flow & Roadmap', sub: 'Requirement nunchi Production varaku — inka course antha plan' },
      { type: 'flow', title: '11. End-to-end deployment flow', cols: 4, steps: [
        ['Requirement', 'Order placed'], ['Development', 'Food cooked'], ['Git commit', 'Packed & sealed'], ['Code review', 'Packet checked'],
        ['QA', 'Checkpoint 1'], ['UAT', 'Checkpoint 2'], ['Production', 'Delivered'], ['Support', 'Rating & help']],
        note: 'Row 1 aipoyindi → Row 2 modalu. Prati step oka checkpoint — ye step skip cheyakandi.' },
      { type: 'flow', title: '12. Real-time example: a new custom object', cols: 5, steps: [
        ['Create', 'Developer builds Invoice__c in Dev sandbox'], ['Commit', 'Retrieve with CLI, commit to Git, raise a pull request'], ['QA', 'Deployed to QA, testers check'], ['UAT', 'Business users check'], ['Prod', 'Pipeline deploys safely']],
        note: 'Kotta dish tayaru (object) → pack (Git) → 2 checkpoints (QA, UAT) → customer illu (Production). Prati change record Git lo untundi.' },
      { type: 'cards', title: '13. Course roadmap — 30 classes', cols: 4, cards: [
        ['🏗️', 'Foundations', 'Classes 1–8: Salesforce, Git, GitHub, VS Code & CLI, metadata, Change Sets, Workbench, ANT'], ['⌨️', 'Salesforce CLI', 'Classes 9–12: safe deploys & tests, branches, scratch orgs, JWT'],
        ['🛡️', 'Quality', 'Classes 13–14: code checks, delta deploys, packages'], ['🐙', 'GitHub Actions', 'Classes 15–18: pipelines'],
        ['🔷', 'Azure DevOps', 'Classes 19–22: boards, repos, pipelines'], ['🧭', 'Copado & Flosum', 'Classes 23–26: click-based DevOps'],
        ['🚑', 'Real projects', 'Classes 27–28: releases, hotfix, rollback, security'], ['🎓', 'Capstone', 'Classes 29–30: build, demo, interview prep']],
        note: 'Ee roju manam Class 1 lo unnam. Prati class = slides + oka step-by-step lab.' },
      { type: 'flow', title: 'Today’s lab: your first Salesforce org', cols: 5, steps: [
        ['Sign up', 'Free Developer org'], ['Log in', 'Set your password'], ['Add data', 'An account + contact'], ['Add metadata', 'A new field by clicks'], ['Sort it', 'Metadata or data?']],
        notes: ['Students sign up now: the email can take a few minutes.', 'Ask everyone to write their username down. It is not their email address.'] },
      { type: 'recap', title: 'Quick recap — gurtu pettukondi', items: [
        ['☁️', 'Salesforce = cloud CRM', 'Customers, sales, service oke chota'], ['🔁', 'DevOps = Dev + Ops', 'Fast + safe + automatic release'],
        ['🧾', 'package.xml = order bill', 'List lo unna components matrame deploy avutayi'], ['🛵', 'DevOps engineer = delivery partner', 'Dev → QA → UAT → Prod']],
        homework: ['What is the difference between Sandbox and Production?', 'What is package.xml?', 'Name 4 sandbox types and their use.', 'Is a new field metadata or data? Is a new account?'] },
      { type: 'title', kicker: 'Thank you!', title: 'Questions?', sub: 'Adagandi, ye doubt chinnadi kaadu.', tags: ['Next class → Git basics: version control from zero'] }
    ],
    lab: {
      title: 'Your first Salesforce org', time: 60,
      goal: 'Get a free Salesforce org, add some data, create some metadata by clicks, and tell the two apart.',
      before: ['A laptop with Chrome, Edge or Firefox.', 'An email address you can open now.'],
      steps: [
        { t: 'Sign up for a free Developer org', do: 'Open <b>developer.salesforce.com/signup</b>. Fill in your name and email. For <b>Username</b>, type something unique that looks like an email, for example <code>yourname.devops@example.com</code>. It does not need to be a real inbox. Click <b>Sign Me Up</b>.',
          see: 'A page saying a verification email is on its way.', fix: [['Username already in use', 'Add numbers or the date, for example <code>yourname.devops2026@example.com</code>.']] },
        { t: 'Verify and set a password', do: 'Open the email from Salesforce and click <b>Verify Account</b>. Set a password and a security question.',
          see: 'The Salesforce home page with a blue header.', fix: [['No email after 10 minutes', 'Check spam. Still nothing? Sign up again with a different username.']] },
        { t: 'Save your login details', do: 'Write down your <b>username</b> (not your email) and the login address <b>login.salesforce.com</b>. You will use this org in every class.',
          see: 'Your username written somewhere safe.' },
        { t: 'Open the Sales app', do: 'Click the <b>App Launcher</b> (the 9 dots, top left). Type <b>Sales</b> and click it.',
          see: 'Tabs across the top: Home, Opportunities, Leads, Accounts, Contacts and more.' },
        { t: 'Add data: create an account', do: 'Click <b>Accounts → New</b>. Account Name: <b>Swiggy Foods</b>. Click <b>Save</b>.',
          see: 'The Swiggy Foods account page. This record is <b>data</b>.' },
        { t: 'Add data: create a contact', do: 'On Swiggy Foods, find <b>Contacts</b> in the Related list and click <b>New</b>. First name <b>Ravi</b>, last name <b>Kumar</b>. Click <b>Save</b>.',
          see: 'Ravi Kumar listed under Contacts on Swiggy Foods.', fix: [['No Related list', 'Scroll down the account page, or click the <b>Related</b> tab near the top.']] },
        { t: 'Look at metadata: open Setup', do: 'Click the ⚙️ gear (top right), then <b>Setup</b>. Click <b>Object Manager</b>, then <b>Account</b>, then <b>Fields & Relationships</b>.',
          see: 'A list of Account fields, such as Account Name and Phone. This list is <b>metadata</b>.' },
        { t: 'Create metadata: add a field', do: 'Still in Fields & Relationships, click <b>New</b>. Choose <b>Number</b> → <b>Next</b>. Field Label: <b>Delivery Rating</b>. Length <b>1</b>, Decimal Places <b>0</b>. Click <b>Next → Next → Save</b>.',
          see: 'Delivery Rating in the field list, with the API name <code>Delivery_Rating__c</code>.', fix: [['Not sure what __c means', 'It marks something you created yourself (custom). Salesforce adds it for you.']] },
        { t: 'Use your new field', do: 'Go back to the <b>Swiggy Foods</b> account. Click <b>Edit</b>, set Delivery Rating to <b>5</b>, and save.',
          see: 'Delivery Rating: 5 on the account. You built the field (metadata), then filled it in (data).' },
        { t: 'Sort metadata and data', do: 'Write two columns: <b>Metadata</b> and <b>Data</b>. Put each item in one: the Swiggy Foods account · the Delivery Rating field · Ravi Kumar · the Account object · a Flow · a customer complaint (Case).',
          see: 'Metadata: Delivery Rating field, Account object, Flow. Data: Swiggy Foods, Ravi Kumar, the Case.' }
      ],
      finish: 'You have your own Salesforce org, and you know that DevOps moves <b>metadata</b> such as the Delivery Rating field.',
      challenge: 'Sign up for a <b>second</b> Developer org with a different username. Later classes use two orgs: one as Dev and one as Prod.'
    }
  },

  // ===================== CLASS 2 =====================
  {
    id: 2, part: 'Part A · Foundations', title: 'Git Basics: Version Control from Zero', mins: 120,
    topics: 'Why version control, Git vs GitHub, init, add, commit, status, log, diff, branch, merge',
    slides: [
      { type: 'title', kicker: 'Class 2 · Git basics', title: 'Version Control from Zero', sub: 'Prati change ki oka record — evaru, eppudu, em maarcharu', tags: ['🌿 Git', '📸 Commit', '🔀 Branch'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['😵', '1. The problem', 'final_v2_FINAL.docx'], ['🌿', '2. What Git is', 'A time machine for files'], ['🐙', '3. Git vs GitHub', 'Laptop vs online'],
        ['📸', '4. Add & commit', 'Save a snapshot'], ['🔀', '5. Branch & merge', 'Work safely side by side'], ['☁️', '6. Why Salesforce needs it', 'Metadata is files']] },
      { type: 'compare', title: 'The problem without version control',
        left: { head: '😵 Without Git', kind: 'bad', items: ['<code>report_final_v2_FINAL_real.docx</code>', 'Two people edit the same file — one loses work', 'No idea who changed what, or why', 'Cannot go back to last week’s version'] },
        right: { head: '✅ With Git', kind: 'good', items: ['One file, full history inside Git', 'Everyone works on their own copy, then merges', 'Every change has a name, date and message', 'Go back to any saved version'] },
        hi: 'Git oka time machine — prati save (commit) ki photo unchutundi, meeru eppudaina paatha photo ki tirigi vellochu.' },
      { type: 'compare', title: 'Git vs GitHub',
        left: { head: '🌿 Git', items: ['A program on your laptop', 'Saves history in a hidden <code>.git</code> folder', 'Works offline', 'Commands: <code>git add</code>, <code>git commit</code>'] },
        right: { head: '🐙 GitHub', items: ['A website that stores Git projects online', 'Team shares one copy', 'Pull requests and reviews', 'Also: GitLab, Bitbucket, Azure Repos'] },
        note: 'Git = mee diary. GitHub = team chudagalige diary online copy. Ee roju Git matrame — GitHub tarvati class lo.' },
      { type: 'image', title: 'How Git moves your work', src: 'assets/images/git-workflow.svg', alt: 'Working folder, staging area, local repository and remote',
        side: [['✏️', 'Working folder', 'You edit files'], ['📥', 'Staging area', '<code>git add</code> — ready to save'], ['📸', 'Local repo', '<code>git commit</code> — saved on laptop'], ['☁️', 'Remote', '<code>git push</code> — next class']] },
      { type: 'term', title: 'Start a project with Git', lines: '# make a folder and start Git in it\n$ mkdir my-first-repo\n$ cd my-first-repo\n$ git init -b main\nInitialized empty Git repository in .../my-first-repo/.git/\n$ git status\nOn branch main\nNo commits yet',
        side: [['📁', 'git init', 'Turns a folder into a Git project'], ['🔎', 'git status', 'What changed? Run it all the time']] },
      { type: 'term', title: 'Save a snapshot: add + commit', lines: '$ echo "# My first repo" > README.md\n$ git status\nUntracked files: README.md\n$ git add README.md\n$ git commit -m "Add README"\n[main (root-commit) 3f2a1c9] Add README\n$ git log --oneline\n3f2a1c9 (HEAD -> main) Add README',
        side: [['📥', 'git add', 'Put the change in the box'], ['📸', 'git commit -m', 'Seal the box with a message'], ['📜', 'git log --oneline', 'See all saved snapshots']],
        hi: 'add = packing counter meeda pettadam. commit = packet ni seal cheyadam, paina label (message) tho.' },
      { type: 'compare', title: 'Good commit messages',
        left: { head: '❌ Unclear', kind: 'bad', items: ['done', 'fix', 'changes', 'asdf'] },
        right: { head: '✅ Clear', kind: 'good', items: ['Add Delivery Rating field to Account', 'Fix discount rule for Gold customers', 'Remove unused InvoiceHelper class', 'Update README with setup steps'] },
        note: 'Message chadivithe em maarindo team ki artham avvali — file teravakunda.' },
      { type: 'term', title: 'See what changed: git diff', lines: '$ git diff\n # My first repo\n+Salesforce DevOps practice\n$ git add .\n$ git commit -m "Describe the repo in README"',
        side: [['🔴', 'Lines starting with -', 'Removed'], ['🟢', 'Lines starting with +', 'Added'], ['🧺', 'git add .', 'Add every changed file']] },
      { type: 'flow', title: 'Branches: work without breaking main', cols: 4, steps: [
        ['main', 'The safe, working version'], ['git switch -c feature/x', 'Make your own branch'], ['Commit on the branch', 'main stays untouched'], ['git merge', 'Bring the work back to main']],
        en: 'A branch is a separate line of work. You can try things without risk, then merge when it is ready.',
        hi: 'Branch = veru daari. main safe ga untundi, meeru mee branch lo pani chesi tarvata merge chestaru.' },
      { type: 'term', title: 'Branch and merge — live demo', lines: '$ git switch -c feature/contact-info\n$ echo "Contact: team@example.com" >> README.md\n$ git commit -am "Add contact info"\n$ git switch main\n$ git merge feature/contact-info\nFast-forward\n$ git log --oneline --graph' },
      { type: 'cards', title: 'Why Salesforce teams need Git', cols: 3, cards: [
        ['📄', 'Metadata is files', 'A field, a Flow and an Apex class are all text files'], ['👀', 'See every change', 'Who changed the discount rule, and when?'], ['↩️', 'Undo safely', 'Go back to the version that worked'],
        ['🤝', 'Team work', 'Admins and developers on one project'], ['✅', 'Checks before deploy', 'Review and test before Production'], ['🤖', 'Automation', 'Pipelines start from Git']] },
      { type: 'table', title: 'Commands to remember', head: ['Command', 'What it does', 'Roman Telugu'], rows: [
        ['<code>git init -b main</code>', 'Start Git in a folder', 'Git modalupettandi'], ['<code>git status</code>', 'Show what changed', 'Em maarindi?'], ['<code>git add .</code>', 'Stage all changes', 'Anni pack cheyyandi'],
        ['<code>git commit -m "msg"</code>', 'Save a snapshot', 'Seal cheyyandi'], ['<code>git log --oneline</code>', 'Show history', 'Paatha commits chudandi'], ['<code>git diff</code>', 'Show changed lines', 'E line maarindi'],
        ['<code>git switch -c name</code>', 'New branch + switch', 'Kotta branch cheyyandi'], ['<code>git merge name</code>', 'Bring a branch into this one', 'Branches kalapandi']] },
      { type: 'cards', title: 'Common mistakes', cols: 2, cards: [
        ['🙈', 'Forgot git add', 'Commit says “nothing to commit”. Run <code>git add</code> first.'], ['👤', 'No name or email set', 'Run the two <code>git config</code> commands from the lab.'],
        ['📂', 'Wrong folder', '“not a git repository”: <code>cd</code> into your project first.'], ['📝', 'Editor opens on commit', 'You forgot <code>-m "message"</code>. Close it, or add the message.']] },
      { type: 'recap', title: 'Quick recap — gurtu pettukondi', items: [
        ['🌿', 'Git = time machine', 'Every commit is a saved snapshot'], ['🔁', 'add → commit', 'Pack, then seal with a message'], ['🔀', 'Branch → merge', 'Work safely, then bring it back'], ['🐙', 'GitHub', 'Online copy for the team — next class']],
        homework: ['What is the difference between Git and GitHub?', 'What does git add do? And git commit?', 'Why use a branch instead of working on main?', 'Make 3 commits in a new folder and show git log --oneline.'] },
      { type: 'title', kicker: 'Great job!', title: 'Questions?', sub: 'Git lo doubts normal ye — adugutu undandi.', tags: ['Next class → Hands-on: project, GitHub & pull request'] }
    ],
    lab: {
      title: 'Your first Git project', time: 60,
      goal: 'Create a Git project on your laptop, save snapshots, look at history, and use a branch.',
      before: ['Git installed. Check with <code>git --version</code>. If not, install it from <b>git-scm.com</b>, keeping the default options.', 'A terminal: <b>Git Bash</b> on Windows, or the VS Code terminal (<b>Terminal → New Terminal</b>).'],
      steps: [
        { t: 'Check Git works', cmd: 'git --version', see: 'Something like <code>git version 2.47.0</code>.', fix: [['command not found', 'Install Git from git-scm.com, then close and reopen the terminal.']] },
        { t: 'Tell Git who you are', do: 'Use your real name and the email you will use for GitHub. You only do this once per laptop.', cmd: 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main', see: 'No message. That means it worked.' },
        { t: 'Make a folder and start Git', cmd: 'mkdir my-first-repo\ncd my-first-repo\ngit init -b main', see: '<code>Initialized empty Git repository</code>.' },
        { t: 'Create your first file', cmd: 'echo "# My first repo" > README.md\ngit status', see: '<code>README.md</code> listed in red under <b>Untracked files</b>.' },
        { t: 'Stage and commit it', cmd: 'git add README.md\ngit commit -m "Add README"', see: '<code>1 file changed</code>.', fix: [['Please tell me who you are', 'Do step 2 again.'], ['An editor opened', 'You left out <code>-m "message"</code>. Close the editor and run the command again.']] },
        { t: 'See the history', cmd: 'git log --oneline', see: 'One line: a short code like <code>3f2a1c9</code> and <b>Add README</b>.' },
        { t: 'Change the file and see the difference', do: 'Open <code>README.md</code> in VS Code or Notepad. Add a new line: <b>Salesforce DevOps practice</b>. Save it.', cmd: 'git diff', see: 'Your new line, starting with a green <code>+</code>.' },
        { t: 'Make a second commit', cmd: 'git add .\ngit commit -m "Describe the repo in README"\ngit log --oneline', see: 'Two commits in the log. The newest is on top.' },
        { t: 'Make a branch', cmd: 'git switch -c feature/contact-info\ngit branch', see: 'Two branches. The star is on <code>feature/contact-info</code>.' },
        { t: 'Commit on the branch', do: 'Add a line to README.md: <b>Contact: team@example.com</b>. Save it.', cmd: 'git add .\ngit commit -m "Add contact info"', see: '<code>1 file changed</code>.' },
        { t: 'Go back to main', do: 'Switch back, then open README.md again.', cmd: 'git switch main', see: 'The contact line is <b>gone</b>. It only exists on the branch so far.' },
        { t: 'Merge the branch', cmd: 'git merge feature/contact-info\ngit log --oneline --graph', see: 'The contact line is back in README.md, and the log shows 3 commits.' }
      ],
      finish: 'You can save work with Git, read its history, and use a branch. Next class, you put a Salesforce project on GitHub.',
      challenge: 'Make a file called <code>.gitignore</code> containing <code>notes.txt</code>. Create <code>notes.txt</code> and run <code>git status</code>. Why is it not listed?'
    }
  },

  // ===================== CLASS 3 =====================
  {
    id: 3, part: 'Part A · Foundations', title: 'Hands-on: Project, GitHub & Pull Request', mins: 120,
    topics: 'Developer org, VS Code project with manifest, authorize, GitHub push/pull, branch, pull request, merge',
    slides: [
      { type: 'title', kicker: 'Class 3 · Hands-on day', title: 'Project, Git & Pull Request', sub: 'Dev org → VS Code project → Git → PR · ee roju theory matrame kaadu — anni maname chesi chuddam', tags: ['☁️ Dev org', '💻 VS Code', '🐙 GitHub', '🔍 Pull request'] },
      { type: 'cards', title: 'Class objective', cols: 4, cards: [
        ['☁️', 'Developer org', 'Free Salesforce org'], ['💻', 'VS Code project', 'Project with manifest'], ['🌿', 'Git operations', 'add, commit, push, pull'], ['🔍', 'Pull request', 'Review, then merge']],
        en: 'Do the complete hands-on: use your Developer org, create a Salesforce project in VS Code, put it on GitHub and raise a pull request.',
        hi: 'Ee roju complete practical. Developer org vaadatam, VS Code project chestam, GitHub lo pedatam, pull request raise chestam.' },
      { type: 'section', kicker: 'Part 1', title: 'Dev Org & VS Code Project', sub: 'Kitchen ready cheyyandi — project cheyyandi, org connect cheyyandi' },
      { type: 'image', title: 'Setup: VS Code + Salesforce Extension Pack', src: 'assets/images/vscode-extension-pack.jpg', alt: 'Salesforce Extension Pack in VS Code',
        side: [['1️⃣', 'Install VS Code', 'code.visualstudio.com'], ['2️⃣', 'Install Salesforce CLI', '<code>npm install --global @salesforce/cli</code>'], ['3️⃣', 'Extension Pack', 'Ctrl+Shift+X → “Salesforce Extension Pack”']] },
      { type: 'flow', title: 'Create a Salesforce project in VS Code', cols: 5, steps: [
        ['Ctrl+Shift+P', 'Opens the Command Palette'], ['Create Project with Manifest', 'Type “SFDX: Create Project with Manifest”'], ['Template', 'Standard'], ['Name', 'sf-devops-training'], ['Folder', 'Pick one → Create Project']],
        en: 'Command line option: <code>sf project generate --name sf-devops-training --manifest</code>',
        hi: 'VS Code lo Command Palette open chesi “Create Project with Manifest” select chesi project create cheyyandi.' },
      { type: 'term', title: 'Connect VS Code to your org', lines: '# log in and make this the default org\n$ sf org login web --alias acme-dev --set-default\nSuccessfully authorized you@example.com\n# check it is connected\n$ sf org list',
        side: [['🔑', 'Or use the Command Palette', 'SFDX: Authorize an Org → Project Default'], ['🏷️', 'Alias = nickname', 'Type <code>acme-dev</code> instead of the long username'], ['🌐', 'Browser opens', 'Log in → Allow → back to VS Code']] },
      { type: 'image', title: 'Project structure — what is each file?', src: 'assets/images/vscode-project-structure.jpg', alt: 'Salesforce DX project folders',
        side: [['🍳', 'force-app', 'All your metadata — food tayarayye chotu'], ['🧾', 'manifest/package.xml', 'Order bill — em pack cheyali'], ['🪪', 'sfdx-project.json', 'Project ID card'], ['🚫', '.gitignore', '“Packet lo veyakandi” list']] },
      { type: 'section', kicker: 'Part 2', title: 'Put the Project on GitHub', sub: 'Laptop nunchi online ki — team tho share cheyyandi' },
      { type: 'term', title: 'Connect your project to GitHub', lines: '# 1. On github.com: New repository → sf-devops-training\n#    (empty: no README)\n$ git init -b main\n$ git add .\n$ git commit -m "Initial project"\n$ git remote add origin https://github.com/<you>/sf-devops-training.git\n$ git push -u origin main',
        note: 'Mundu GitHub lo <b>empty</b> repo cheyyandi (README lekunda), tarvata daani URL copy chesi remote add cheyyandi.' },
      { type: 'flow', title: 'How Git moves your code — 4 places', cols: 4, steps: [
        ['Working folder', 'You edit files · food tayaravutondi'], ['Staging area', '<code>git add .</code> · packing counter'], ['Local repo', '<code>git commit -m</code> · packet sealed'], ['GitHub', '<code>git push</code> · delivered!']],
        note: '<code>git pull</code> = GitHub nunchi latest code ni laptop ki techukovadam. <code>git status</code> file ekkada undo eppudu cheptundi.' },
      { type: 'table', title: 'Daily Git commands', head: ['Command', 'What it does', 'Roman Telugu'], rows: [
        ['<code>git status</code>', 'Shows changed files', 'Em change ayyindi'], ['<code>git add .</code>', 'Stages all changes', 'Anni changes ready'], ['<code>git commit -m "msg"</code>', 'Creates a local commit', 'Laptop lo save'],
        ['<code>git push</code>', 'Uploads to GitHub', 'Online ki pampandi'], ['<code>git pull</code>', 'Downloads the latest', 'Kotta code techukondi'], ['<code>git log --oneline</code>', 'Shows history', 'Paatha commits chudandi']],
        note: 'Ee 6 commands roju vaadataru — veetini gurtu pettukondi!' },
      { type: 'table', title: 'Branch & fix commands', head: ['Command', 'What it does', 'Roman Telugu'], rows: [
        ['<code>git branch</code>', 'Shows branches', 'Ye branches unnayi'], ['<code>git switch -c &lt;new&gt;</code>', 'Creates + switches', 'Kotta branch cheyyandi'], ['<code>git switch &lt;branch&gt;</code>', 'Switches branch', 'Inko branch ki maarandi'],
        ['<code>git merge &lt;branch&gt;</code>', 'Merges branches', 'Rendu branches kalapandi'], ['<code>git cherry-pick &lt;id&gt;</code>', 'Copies one commit', 'Okka commit matrame techukondi'], ['<code>git revert &lt;id&gt;</code>', 'Undoes a commit safely', 'Tappu ni safe ga undo']],
        note: '&lt;id&gt; = commit short code, <code>git log --oneline</code> lo kanipistundi (udaharana: 3f2a1c9). Older guides use <code>git checkout -b</code> — same thing.' },
      { type: 'section', kicker: 'Part 3', title: 'Pull Request & Daily Workflow', sub: 'Merge ki mundu code review — quality check' },
      { type: 'flow', title: 'What is a pull request (PR)?', cols: 5, steps: [
        ['Feature branch', 'Developer pani'], ['Raise PR', '“Please review cheyyandi”'], ['Review', 'Lead checks the code'], ['Approve', 'Antha correct ga undi'], ['Merge to main', 'Code main loki vacchindi']],
        en: 'A pull request asks for a review before one branch is merged into another.',
        hi: 'Pull Request ni code review kosam raise chestaru. Approve ayyaka merge avutundi.',
        note: 'Swiggy: rider ki ivvadaniki mundu manager packet check chestadu — tappu item unte tirigi kitchen ki.' },
      { type: 'term', title: 'Raise a PR on GitHub — step by step', lines: '$ git switch -c feature/readme\n# make changes, then\n$ git add .\n$ git commit -m "Describe the project in README"\n$ git push -u origin feature/readme',
        side: [['1', 'On GitHub', 'Click “Compare & pull request”'], ['2', 'Base: main ← compare: feature/readme', 'Clear title + what you changed'], ['3', 'Review → merge', '“Merge pull request” → delete branch']] },
      { type: 'flow', title: 'Real-time workflow — a developer’s day', cols: 4, steps: [
        ['Requirement', 'Jira story'], ['Branch', '<code>git switch -c</code>'], ['Development', 'VS Code / org'], ['Commit', 'add + commit'], ['Push', '<code>git push</code>'], ['Pull request', 'On GitHub'], ['Review', 'Lead checks'], ['Merge', 'Into main']],
        hi: 'Idi developer daily project workflow.' },
      { type: 'cards', title: 'Common mistakes — avoid these', cols: 3, cards: [
        ['🚫', 'Pushing directly to main', 'Work in a feature branch and raise a PR.'], ['⬇️', 'Forgetting git pull', 'Pull before you start work — avoids conflicts.'], ['💬', 'Message “done” / “fix”', 'Write what changed: “Add Amount field to Invoice”.'],
        ['⛔', 'Push rejected (fetch first)', 'Someone pushed before you: <code>git pull</code>, then <code>git push</code>.'], ['⚔️', 'Merge conflict', 'Open the file in VS Code, keep the right lines, then add + commit.'], ['🔑', 'Password rejected', 'GitHub needs a browser login or a token, not your account password.']],
        note: 'Merge conflict ki bhayapadakandi — iddaru oke line maarcharu ani matrame artham.' },
      { type: 'recap', title: 'Recap & homework', items: [
        ['💻', 'Project with manifest', 'force-app + package.xml ready'], ['🔁', 'add → commit → push → pull', 'Daily Git cycle'], ['🔀', 'Branch, merge, cherry-pick, revert', 'Team lo safe ga pani'], ['🔍', 'Pull request = review gate', 'Approve tarvata merge']],
        homework: ['Create a new GitHub repository.', 'Create a Salesforce project and push it.', 'Make one change, commit and push it.', 'Bonus: raise and merge one pull request.'] },
      { type: 'title', kicker: 'Great job today!', title: 'Questions?', sub: 'Git lo doubts normal ye — adugutu undandi.', tags: ['Next class → VS Code setup & Salesforce CLI commands'] }
    ],
    lab: {
      title: 'From Salesforce org to a merged pull request', time: 75,
      goal: 'Create a Salesforce project in VS Code, connect your org, put the project on GitHub, and merge your first pull request.',
      before: ['Class 1 done: you have a Developer org and know your username.', 'Class 2 done: Git works and knows your name.', 'A free GitHub account (github.com → Sign up).', 'VS Code, Salesforce CLI and the Salesforce Extension Pack installed (see <a href="#setup">Setup</a>).'],
      steps: [
        { t: 'Check your tools', do: 'Open VS Code, then <b>Terminal → New Terminal</b>.', cmd: 'sf --version\ngit --version', see: '<code>@salesforce/cli/2.x</code> and a Git version.', fix: [['sf not found', 'Install it: <code>npm install --global @salesforce/cli</code> (needs Node.js from nodejs.org). Then reopen VS Code.']] },
        { t: 'Create the project', do: 'Press <b>Ctrl+Shift+P</b> (Mac: Cmd+Shift+P). Type <b>SFDX: Create Project with Manifest</b> and press Enter. Choose <b>Standard</b>, name it <b>sf-devops-training</b>, and pick a folder such as Documents. Or run this in the terminal:', cmd: 'sf project generate --name sf-devops-training --manifest',
          see: 'A new <code>sf-devops-training</code> folder with <code>force-app</code>, <code>manifest</code> and <code>sfdx-project.json</code>.', img: 'assets/images/vscode-project-structure.jpg', fix: [['The command is missing', 'Wait for the Salesforce extensions to finish loading (bottom bar), or use the terminal command.']] },
        { t: 'Open the project in VS Code', do: 'If VS Code did not open it for you: <b>File → Open Folder → sf-devops-training</b>. Then open a new terminal (<b>Terminal → New Terminal</b>).', see: 'The terminal prompt ends with <code>sf-devops-training</code>.', fix: [['The prompt shows a different folder', 'Run <code>cd sf-devops-training</code>.']] },
        { t: 'Connect your org', do: 'A browser opens. Log in with your Class 1 username and click <b>Allow</b>.', cmd: 'sf org login web --alias acme-dev --set-default\nsf org list',
          see: 'Your org listed with the alias <code>acme-dev</code>. The VS Code bottom bar shows <b>acme-dev</b>.', img: 'assets/images/vscode-authorize-org.jpg', fix: [['The browser did not open', 'Copy the link from the terminal into your browser.'], ['Wrong org opened', 'Log out in the browser and run the command again.']] },
        { t: 'Get metadata from your org', do: 'In Explorer, right-click <code>manifest/package.xml</code> → <b>SFDX: Retrieve Source in Manifest from Org</b>.',
          see: 'A success message in the Output panel. New files may appear under <code>force-app/main/default</code>.', fix: [['Nothing new appeared', 'That is fine for a new org: there is not much custom metadata yet.']] },
        { t: 'Create an empty GitHub repository', do: 'On <b>github.com</b>, click <b>+ → New repository</b>. Name: <b>sf-devops-training</b>. Choose Public or Private. <b>Do not</b> add a README. Click <b>Create repository</b>.', see: 'A page titled “Quick setup” with an HTTPS address ending in <code>.git</code>.' },
        { t: 'Save the project in Git', cmd: 'git init -b main\ngit add .\ngit commit -m "Initial Salesforce project"', see: 'A list of files and <code>Initial Salesforce project</code>.', fix: [['Reinitialized existing Git repository', 'That is fine: the project already had Git.']] },
        { t: 'Push to GitHub', do: 'Put your GitHub username in place of YOUR-NAME. If a window asks you to sign in to GitHub, use the browser option.', cmd: 'git remote add origin https://github.com/YOUR-NAME/sf-devops-training.git\ngit push -u origin main',
          see: 'Refresh the GitHub page: your project files are there.', fix: [['Password authentication is not supported', 'Use the browser sign-in window, or a personal access token instead of your password.'], ['remote origin already exists', 'Run <code>git remote set-url origin</code> followed by the address.']] },
        { t: 'Make a branch and a change', do: 'Create the branch. Then open <code>README.md</code>, replace everything with <b># SF DevOps Training</b> and one line about the project, and save.', cmd: 'git switch -c feature/readme', see: 'The VS Code bottom bar shows <b>feature/readme</b>.' },
        { t: 'Commit and push the branch', cmd: 'git add .\ngit commit -m "Describe the project in README"\ngit push -u origin feature/readme', see: 'The terminal shows a link to create a pull request.' },
        { t: 'Open a pull request', do: 'On GitHub, click <b>Compare & pull request</b>. Check: base <b>main</b> ← compare <b>feature/readme</b>. Write what you changed and click <b>Create pull request</b>.', see: 'Your pull request, with the <b>Files changed</b> tab showing your README change.' },
        { t: 'Review and merge', do: 'Open <b>Files changed</b> and read your change, as a reviewer would. Then click <b>Merge pull request → Confirm merge</b>, then <b>Delete branch</b>.', see: 'A purple <b>Merged</b> label.' },
        { t: 'Update your laptop', cmd: 'git switch main\ngit pull\ngit log --oneline', see: 'Your README commit is now on main, with a merge commit from GitHub.' }
      ],
      finish: 'Your Salesforce project is on GitHub, and you merged your first pull request. That is the daily workflow of a Salesforce developer.',
      challenge: 'Make a second branch, change README.md on GitHub in the browser, then run <code>git pull</code> on your laptop. What happens?'
    }
  },

  // ===================== CLASS 4 =====================
  {
    id: 4, part: 'Part A · Foundations', title: 'VS Code Setup & Salesforce CLI Commands', mins: 120,
    topics: 'Install VS Code, CLI, Java and the Extension Pack, tour VS Code, read any sf command, log in to orgs, query data, retrieve metadata',
    slides: [
      { type: 'title', kicker: 'Class 4 · Your developer toolbox', title: 'VS Code & Salesforce CLI', sub: 'Setup nunchi roju vaade commands varaku — okkokkati ga', tags: ['💻 VS Code', '⌨️ sf CLI', '🔑 Org login', '📥 Retrieve'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🧰', 'Install the toolbox', 'VS Code, Salesforce CLI, Java, Extension Pack'], ['🧭', 'Tour VS Code', 'Explorer, Command Palette, terminal, Org Browser'], ['🗣️', 'Speak CLI', 'Read any command: topic, action, flags, help'],
        ['🔑', 'Work with orgs', 'Login, alias, default org, query data'], ['🏗️', 'Create & deploy', 'An object and fields by command, sent to the org'], ['📥', 'Get metadata', 'List and retrieve what is in the org']],
        hi: 'Ee roju mana “developer kitchen” set cheskuntam, CLI bhaasha nerchukuntam — repati nunchi prati command artham avvali.' },
      { type: 'image', title: 'Why the CLI? Org is truth → Git is truth', src: 'assets/images/vscode-foundations-dx.jpg', alt: 'Org-driven vs source-driven development',
        side: [['🖱️', 'Old way', 'Change Sets, clicks, the org is the only copy'], ['📁', 'DX way', 'Files on your laptop, saved in Git'], ['🤖', 'Why it matters', 'A pipeline can run a command. It cannot click.']],
        hi: 'Clicks ni repeat cheyalem. Command ni repeat cheyochu — anduke GitHub Actions, Azure DevOps CLI ne run chestayi.',
        notes: ['Ask: who has deployed with a Change Set? What was painful?', 'Key line: every pipeline later in the course runs the same sf commands we learn today.'] },

      { type: 'section', kicker: 'Part 1', title: 'Install the Toolbox', sub: 'Kitchen ready cheyyandi — correct tools, correct order lo' },
      { type: 'cards', title: 'The 5 tools and what each one does', cols: 5, cards: [
        ['💻', 'VS Code', 'The editor. Your kitchen.'], ['⌨️', 'Salesforce CLI', 'The <code>sf</code> command. Talks to orgs.'], ['☕', 'Java (JDK 17 or 21)', 'Needed by the Apex extension'], ['🧩', 'Extension Pack', 'Salesforce buttons inside VS Code'], ['🌿', 'Git', 'Saves history (Class 2)']],
        note: 'Swiggy: VS Code = kitchen · CLI = delivery bike · Extension Pack = kitchen appliances · Git = order register.' },
      { type: 'flow', title: 'Install in this order', cols: 6, steps: [
        ['1. VS Code', 'code.visualstudio.com'], ['2. Salesforce CLI', 'Installer or npm'], ['3. Java JDK', '17 or 21'], ['4. Extension Pack', 'Inside VS Code'], ['5. Git', 'Already from Class 2'], ['6. Verify', '<code>sf --version</code>']],
        en: 'Install the CLI and Java <b>before</b> the Extension Pack, then restart VS Code. The extensions look for them when VS Code starts.',
        hi: 'Order mukhyam. Extension Pack start avvagane CLI, Java kosam vetukutundi — mundu vaatini install cheyyandi, tarvata VS Code restart.' },
      { type: 'image', title: 'Install the Salesforce CLI', src: 'assets/images/vscode-install-cli.jpg', alt: 'Installing and checking the Salesforce CLI',
        side: [['🪟', 'Windows / Mac installer', 'developer.salesforce.com/tools/salesforcecli → download → Next, Next, Finish'], ['📦', 'Or with npm', 'Needs Node.js LTS: <code>npm install --global @salesforce/cli</code>'], ['✅', 'Check', 'Open a <b>new</b> terminal: <code>sf --version</code>']],
        note: 'Paatha peru <code>sfdx</code>. Kotta CLI <code>sf</code> (v2). Rendu kalipi install cheyakandi.' },
      { type: 'image', title: 'Install the Salesforce Extension Pack', src: 'assets/images/vscode-extension-pack.jpg', alt: 'Salesforce Extension Pack in VS Code',
        side: [['1️⃣', 'Ctrl+Shift+X', 'Opens Extensions'], ['2️⃣', 'Search', '“Salesforce Extension Pack” by Salesforce'], ['3️⃣', 'Install → restart', 'Wait until the bottom bar stops loading']],
        note: '“Expanded” pack lo Prettier, ESLint kuda vastayi — vaatini Class 13 lo vaadatam.' },
      { type: 'term', title: 'Prove everything works', lines: '$ sf --version\n@salesforce/cli/2.x.x win32-x64 node-v22.x\n$ java -version\nopenjdk version "21.0.x"\n$ git --version\ngit version 2.4x.x\n$ code --version\n1.9x.x\n# something wrong? ask the CLI\n$ sf doctor',
        side: [['🩺', 'sf doctor', 'Checks your setup and writes a report'], ['🔄', 'Update the CLI', 'Installer: <code>sf update</code> · npm: <code>npm install --global @salesforce/cli@latest</code>'], ['☕', 'Java not found?', 'Settings → search <b>java home</b> → paste the JDK folder']],
        notes: ['Do this together. Do not continue the class until every student sees a version for all four.'] },

      { type: 'section', kicker: 'Part 2', title: 'A Tour of VS Code', sub: 'Kitchen lo edi ekkada undi' },
      { type: 'cards', title: 'The 6 places you will use every day', cols: 3, cards: [
        ['📁', 'Explorer (Ctrl+Shift+E)', 'Your project files and folders'], ['🎛️', 'Command Palette (Ctrl+Shift+P)', 'Type <b>SFDX:</b> to see every Salesforce command'], ['⌨️', 'Terminal (Ctrl+`)', 'Run <code>sf</code> and <code>git</code> commands'],
        ['☁️', 'Org Browser', 'Cloud icon on the left: see what is in the org, retrieve with one click'], ['🏷️', 'Status bar', 'Bottom: your default org and Git branch'], ['📜', 'Output panel', 'What the last SFDX command did, and any errors']],
        hi: 'Mac lo Ctrl badulu Cmd. Shortcut gurtu leda? Command Palette lo peru type cheyyandi — anni dorukutayi.' },
      { type: 'image', title: 'Inside a Salesforce project', src: 'assets/images/vscode-explore-project.jpg', alt: 'VS Code Explorer showing a Salesforce DX project',
        side: [['🍳', 'force-app/main/default', 'All metadata files'], ['🧾', 'manifest/package.xml', 'The order bill'], ['🪪', 'sfdx-project.json', 'Marks the folder as a Salesforce project'], ['🧪', 'scripts/', 'Sample SOQL and Apex to try']],
        note: 'Eppudu <b>folder</b> open cheyyandi (File → Open Folder), okka file kaadu. Lekapothe SFDX commands kanipinchavu.' },
      { type: 'table', title: 'Same job, two ways: button or command', head: ['Job', 'VS Code (Command Palette)', 'Terminal'], rows: [
        ['New project', 'SFDX: Create Project with Manifest', '<code>sf project generate --name x --manifest</code>'],
        ['Log in to an org', 'SFDX: Authorize an Org', '<code>sf org login web --alias acme-dev</code>'],
        ['Open the org', 'SFDX: Open Default Org', '<code>sf org open</code>'],
        ['Get files from the org', 'Right-click → SFDX: Retrieve This Source from Org', '<code>sf project retrieve start</code>'],
        ['Send files to the org', 'Right-click → SFDX: Deploy This Source to Org', '<code>sf project deploy start</code>'],
        ['Run a query', 'SFDX: Execute SOQL Query…', '<code>sf data query --query "…"</code>']],
        en: 'The buttons run the same CLI underneath. Learn the commands: pipelines have no buttons.',
        hi: 'Button lopala CLI ne run chestundi. Pipeline lo button undadu — anduke commands nerchukovadam avasaram.' },

      { type: 'section', kicker: 'Part 3', title: 'Speak CLI', sub: 'Okasari pattern artham aithe, prati command chadavagalaru' },
      { type: 'flow', title: 'Every command has the same shape', cols: 5, steps: [
        ['sf', 'The program'], ['project', 'Topic: what area'], ['deploy', 'Sub-topic'], ['start', 'Action: what to do'], ['--target-org acme-dev', 'Flags: the details']],
        en: '<code>sf project deploy start --source-dir force-app --target-org acme-dev</code> = “Salesforce, in the project area, start a deploy of the force-app folder to acme-dev.”',
        hi: 'Swiggy order laaga: app (sf) → section (project) → em cheyali (deploy start) → details (ye address = --target-org).' },
      { type: 'table', title: 'The main topics', head: ['Topic', 'What it covers', 'Example'], rows: [
        ['<code>sf org</code>', 'Log in, list, open, create orgs', '<code>sf org list</code>'], ['<code>sf project</code>', 'Projects, deploy, retrieve, manifests', '<code>sf project retrieve start</code>'],
        ['<code>sf data</code>', 'Records: query, create, import, export', '<code>sf data query</code>'], ['<code>sf apex</code>', 'Apex: generate, run, test, logs', '<code>sf apex run test</code>'],
        ['<code>sf schema</code>', 'Generate objects, fields, tabs', '<code>sf schema generate field</code>'], ['<code>sf config</code> / <code>sf alias</code>', 'Settings and nicknames', '<code>sf config set target-org=acme-dev</code>']] },
      { type: 'image', title: 'Never guess — ask for help', src: 'assets/images/vscode-deploy-help.jpg', alt: 'Terminal help for sf project deploy',
        side: [['❓', 'sf project deploy --help', 'Lists every deploy action'], ['📖', 'Add --help to anything', '<code>sf org login web --help</code> shows every flag with examples'], ['🔍', 'sf search', 'Type a word, pick a command'], ['📋', 'sf commands', 'Prints every command']],
        note: '<code>--help</code> = mee built-in teacher. Interview lo kuda cheppandi: “I check --help for exact flags.”' },
      { type: 'table', title: 'Flags you will type every day', head: ['Long flag', 'Short', 'Means'], rows: [
        ['<code>--target-org acme-dev</code>', '<code>-o</code>', 'Which org (alias or username)'], ['<code>--source-dir force-app</code>', '<code>-d</code>', 'Which folder or file'],
        ['<code>--metadata ApexClass:MyClass</code>', '<code>-m</code>', 'Which metadata, by type and name'], ['<code>--manifest manifest/package.xml</code>', '<code>-x</code>', 'Use the order bill'],
        ['<code>--alias acme-dev</code>', '<code>-a</code>', 'Give the org a nickname'], ['<code>--json</code>', '—', 'Output for scripts and pipelines']],
        note: 'Class lo long flags vaadatam — chadavadaniki easy. Short flags tarvata, speed kaavalsinappudu.' },
      { type: 'image', title: 'Old sfdx commands → new sf commands', src: 'assets/images/vscode-cli-v2-migration.jpg', alt: 'sfdx v1 to sf v2 command mapping',
        side: [['🔁', 'force:source:deploy', '→ <code>sf project deploy start</code>'], ['🔁', 'force:auth:web:login', '→ <code>sf org login web</code>'], ['🔁', 'force:data:soql:query', '→ <code>sf data query</code>'], ['🔁', 'force:apex:test:run', '→ <code>sf apex run test</code>']],
        note: 'Paatha blogs, projects lo <code>sfdx force:…</code> kanipistundi. Concept okate — peru matrame maarindi.' },

      { type: 'section', kicker: 'Part 4', title: 'Work with Orgs', sub: 'Ye kitchen, ye address' },
      { type: 'term', title: 'Log in and look around', lines: '# Developer org or Production\n$ sf org login web --alias acme-dev --set-default\n# a sandbox uses test.salesforce.com\n$ sf org login web --alias acme-qa --instance-url https://test.salesforce.com\n$ sf org list\n$ sf org display --target-org acme-dev\n$ sf org open --target-org acme-dev\n$ sf org open --path lightning/setup/ObjectManager/home',
        side: [['🏷️', 'Alias', 'A nickname. Type <code>acme-dev</code>, not the long username.'], ['🧪', 'Sandbox?', 'Add <code>--instance-url https://test.salesforce.com</code>'], ['🙈', 'org display', 'Shows an access token. Never paste it in chat or Git.']],
        hi: 'Oke laptop nunchi chaala orgs connect cheyochu — Dev, QA, Prod. Alias tho gurtu padatam.' },
      { type: 'image', title: 'Default org: stop typing --target-org', src: 'assets/images/vscode-config-target-org.jpg', alt: 'Setting the default target org',
        side: [['📁', 'This project only', '<code>sf config set target-org=acme-dev</code>'], ['🌍', 'All projects', 'Add <code>--global</code>'], ['👀', 'Check', '<code>sf config list</code> · <code>sf alias list</code>']],
        note: 'Production ni eppudu default cheyakandi. Porapaatuna deploy aithe problem! Prod ki eppudu <code>--target-org</code> raayandi.' },
      { type: 'term', title: 'Data from the terminal', lines: '$ sf data query --query "SELECT Id, Name FROM Account LIMIT 5"\n ID                 NAME\n 001xx000003DGb2AAG Swiggy Foods\n$ sf data create record --sobject Account --values "Name=\'Zomato Foods\'"\nSuccessfully created record: 001xx000003DGb3AAG\n# run Apex from a file\n$ sf apex run --file scripts/apex/hello.apex',
        note: 'Class 1 lo chesina <b>Swiggy Foods</b> ikkada kanipistundi. Records = data. Deploy data ni kaadu, metadata ni move chestundi.' },

      { type: 'section', kicker: 'Part 5', title: 'Get Metadata from the Org', sub: 'Org lo unna daanni files loki techukondi' },
      { type: 'term', title: 'What is in the org? Then retrieve it', lines: '# what kinds of metadata exist?\n$ sf org list metadata-types\n# which custom fields?\n$ sf org list metadata --metadata-type CustomField\n# retrieve ONE field (Class 1)\n$ sf project retrieve start --metadata CustomField:Account.Delivery_Rating__c\n# retrieve everything in the order bill\n$ sf project retrieve start --manifest manifest/package.xml',
        side: [['🔤', 'Type:Name', '<code>ApexClass:MyClass</code>, <code>CustomObject:Invoice__c</code>, <code>CustomField:Account.X__c</code>'], ['🧾', 'Manifest', 'Many items at once'], ['📥', 'Result', 'A table: State Created / Changed']],
        notes: ['Live demo: retrieve the Delivery Rating field the students built by clicks in Class 1, then open its XML. That is the “clicks become files” moment.'] },
      { type: 'term', title: 'Let the CLI write package.xml for you', lines: '# a manifest of chosen types\n$ sf project generate manifest --metadata ApexClass --metadata CustomObject --output-dir manifest --name lab-package\n# a manifest of EVERYTHING in the org (big!)\n$ sf project generate manifest --from-org acme-dev --output-dir manifest --name full-org',
        note: '<code>*</code> (wildcard) ante “ee type lo anni custom items”. Standard objects (Account) peru raayali. Full-org manifest chaala peddadi — chudadaniki matrame.' },
      { type: 'compare', title: 'Retrieve vs deploy',
        left: { head: '📥 Retrieve', items: ['Org → your laptop', 'Copies the org’s version into files', 'Use after a change in Setup', '<code>sf project retrieve start</code>'] },
        right: { head: '📤 Deploy', items: ['Your laptop → org', 'Sends your files to the org', 'Use after you change files', '<code>sf project deploy start</code> (next class)'] },
        hi: 'Retrieve = kitchen nunchi recipe copy cheyadam. Deploy = mee recipe ni kitchen ki pampadam. Retrieve mee local file ni overwrite chestundi — mundu commit cheyyandi!' },
      { type: 'section', kicker: 'Part 6', title: 'Create an Object & Fields, then Deploy', sub: 'Setup clicks badulu commands — tarvata org ki pampandi' },
      { type: 'image', title: 'Generate an object and its fields', src: 'assets/images/vscode-cli-generate-object-field.jpg', alt: 'Generating an object and a field with the CLI',
        side: [['🏷️', 'Label → API name', '“Delivery Order” → <code>Delivery_Order__c</code>'], ['💬', 'Answer the questions', 'Name field: Text · field type: Currency or Date · Required: No'], ['📁', 'Files only', 'Nothing is in the org yet']],
        hi: 'Class 1 lo field ni Setup lo click chesi chesam. Ee roju ade pani command tho — result Git loki velle oka file.' },
      { type: 'term', title: 'Three commands, three files', lines: '$ sf schema generate sobject --label "Delivery Order"\nCreated force-app/main/default/objects/Delivery_Order__c/Delivery_Order__c.object-meta.xml\n$ sf schema generate field --label "Delivery Fee" --object force-app/main/default/objects/Delivery_Order__c\nCreated .../Delivery_Order__c/fields/Delivery_Fee__c.field-meta.xml\n$ sf schema generate field --label "Delivery Date" --object force-app/main/default/objects/Delivery_Order__c\nCreated .../Delivery_Order__c/fields/Delivery_Date__c.field-meta.xml\n# is it in the org? not yet!\n$ sf org list metadata --metadata-type CustomObject',
        note: 'Ippudu files laptop lo matrame unnayi. Org ki emi teliyadu — <b>deploy</b> cheyali. Packet pack ayyindi, deliver avvaledu.' },
      { type: 'flow', title: 'From laptop to org in 5 steps', cols: 5, steps: [
        ['1. Generate', 'Files on your laptop'], ['2. Preview', 'What will be sent?'], ['3. Deploy', 'Send to acme-dev'], ['4. Check', 'Setup → Object Manager'], ['5. Retrieve', 'Org’s version back into files']],
        hi: 'Pack → bill check → deliver → customer ki cherinda? → receipt tirigi. Prati deployment ki ide pattern.' },
      { type: 'term', title: 'Deploy: a folder, one item, or the bill', lines: '# 1. what will be sent? (changes nothing)\n$ sf project deploy preview --source-dir force-app/main/default/objects/Delivery_Order__c\n# 2. send the whole object folder\n$ sf project deploy start --source-dir force-app/main/default/objects/Delivery_Order__c\nStatus: Succeeded   Deployed Source: 3 rows\n# 3. changed one field? send only that one\n$ sf project deploy start --metadata CustomField:Delivery_Order__c.Delivery_Fee__c\n# 4. or everything listed in package.xml\n$ sf project deploy start --manifest manifest/package.xml',
        note: '<code>--source-dir</code> = folder/file · <code>--metadata</code> = Type:Name · <code>--manifest</code> = bill. Default org set ayyi undi, anduke <code>--target-org</code> raayaledu.' },
      { type: 'image', title: 'Deploy succeeded — now check the org', src: 'assets/images/vscode-deploy-succeeded.jpg', alt: 'Deploy succeeded in the terminal',
        side: [['🟢', 'Status: Succeeded', 'One row per file. This photo shows Apex; yours shows the object + 2 fields'], ['🔎', 'Check in Setup', 'Object Manager → Delivery Order → Fields & Relationships'], ['🔐', 'Fields hidden on records?', 'New fields have no access yet. Class 5 adds a permission set.']],
        notes: ['Show the deploy, then open Object Manager live. Then change the Delivery Fee label in the XML and deploy only that field, so students see a change travel.'] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 3, cards: [
        ['❓', '“sf is not recognized”', 'Close and reopen the terminal, or VS Code. Still failing? Reinstall the CLI.'], ['📁', '“must run in a Salesforce DX project”', 'You are in the wrong folder: <code>cd sf-devops-training</code>'], ['🔑', '“No default org found”', 'Add <code>--target-org acme-dev</code>, or run <code>sf config set target-org=acme-dev</code>'],
        ['⏰', '“expired access/refresh token”', 'Log in again: <code>sf org login web --alias acme-dev</code>'], ['☕', '“Java runtime could not be located”', 'Install JDK 17/21, set Java Home in Settings, restart VS Code'], ['🔤', '“… is not a sf command”', 'Typo. Read the CLI’s “Did you mean…” suggestion.']] },
      { type: 'table', title: 'Cheat sheet — today’s key commands', head: ['Command', 'Roman Telugu'], rows: [
        ['<code>sf --version</code> · <code>sf doctor</code>', 'CLI unda? Antha baagunda?'], ['<code>sf org login web --alias acme-dev --set-default</code>', 'Org connect cheyyandi'], ['<code>sf org list</code> · <code>sf org open</code>', 'Orgs chudandi · browser lo teravandi'],
        ['<code>sf config set target-org=acme-dev</code>', 'Default org set cheyyandi'], ['<code>sf data query --query "…"</code>', 'Data chadavandi'], ['<code>sf org list metadata --metadata-type …</code>', 'Org lo em undi'],
        ['<code>sf project retrieve start --metadata Type:Name</code>', 'Okka item techukondi'], ['<code>sf project retrieve start --manifest manifest/package.xml</code>', 'Bill prakaram techukondi'], ['<code>sf schema generate sobject</code> / <code>field</code>', 'Object / field cheyyandi'], ['<code>sf project deploy start --source-dir …</code>', 'Org ki pampandi']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧰', 'Toolbox ready', 'VS Code, CLI, Java, Extension Pack, Git'], ['🗣️', 'sf topic action --flags', 'And <code>--help</code> when unsure'], ['🔑', 'Alias + default org', 'Never make Production the default'], ['🔁', 'Generate → deploy → retrieve', 'Files go to the org and back']],
        homework: ['Add a Text field <b>Customer Name</b> to Delivery Order with a command, and deploy only that field.', 'What does each part of <code>sf project retrieve start --metadata ApexClass:Hello --target-org acme-dev</code> mean?', 'How do you log in to a sandbox?', 'Interview: what is the difference between sfdx and sf?'] },
      { type: 'title', kicker: 'Great job today!', title: 'Questions?', sub: 'Setup problem unda? Lab lo “Not working?” box chudandi, tarvata adagandi.', tags: ['Next class → Generate, deploy & retrieve with the CLI'] }
    ],
    lab: {
      title: 'Set up your toolbox and speak CLI', time: 90,
      goal: 'Install and check every tool, connect your org, read data, retrieve metadata, then create an object and fields with commands and deploy them to your org.',
      before: ['Class 1 done: a Developer org with the <b>Swiggy Foods</b> account and the <b>Delivery Rating</b> field.', 'Class 3 done: the <code>sf-devops-training</code> project on GitHub. (Missing? Step 6 shows how to make it.)', 'Admin rights on your laptop to install software.'],
      steps: [
        { t: 'Install VS Code', do: 'Open <b>code.visualstudio.com</b>, download for your system and install it. On Windows, tick <b>Add to PATH</b> and <b>Open with Code</b> on the options screen. Already have it? Skip to the next step.', see: 'VS Code opens with a Welcome tab.' },
        { t: 'Install the Salesforce CLI', do: 'Open <b>developer.salesforce.com/tools/salesforcecli</b>, download the installer for your system and run it. Then open a <b>new</b> terminal in VS Code (<b>Terminal → New Terminal</b>).', cmd: 'sf --version',
          see: '<code>@salesforce/cli/2.</code> followed by more numbers.', img: 'assets/images/vscode-install-cli.jpg', fix: [['sf is not recognized', 'Close VS Code completely and open it again, so it picks up the new PATH.'], ['Your company blocks installers', 'Install Node.js LTS from nodejs.org, then run <code>npm install --global @salesforce/cli</code>.']] },
        { t: 'Install Java (for Apex)', do: 'Download a JDK version <b>21</b> (or 17), for example from <b>adoptium.net</b> (Temurin), and install it with the default options.', cmd: 'java -version',
          see: '<code>openjdk version "21</code> or <code>"17</code>.', fix: [['java is not recognized', 'Reopen the terminal. On Windows, run the installer again and turn on <b>Set JAVA_HOME</b>.']] },
        { t: 'Install the Salesforce Extension Pack', do: 'In VS Code press <b>Ctrl+Shift+X</b>. Search <b>Salesforce Extension Pack</b>, pick the one by <b>Salesforce</b>, and click <b>Install</b>. Then close and reopen VS Code.', see: 'A Salesforce cloud icon in the left bar.', img: 'assets/images/vscode-extension-pack.jpg',
          fix: [['“Java runtime could not be located”', '<b>File → Preferences → Settings</b>, search <b>java home</b>, and paste your JDK folder, for example <code>C:\\Program Files\\Eclipse Adoptium\\jdk-21…</code>. Restart VS Code.']] },
        { t: 'Check all the tools at once', cmd: 'sf --version\njava -version\ngit --version\ncode --version', see: 'A version number for each of the four. Optional: run <code>sf doctor</code> for a full report.', fix: [['git is not recognized', 'Install Git from git-scm.com (Class 2), then reopen VS Code.']] },
        { t: 'Open your project', do: '<b>File → Open Folder → sf-devops-training</b> (from Class 3). Then open a terminal. No project yet? Run the command below in your Documents folder, then open the new folder.', cmd: 'sf project generate --name sf-devops-training --manifest',
          see: 'Explorer shows <code>force-app</code>, <code>manifest</code>, <code>scripts</code> and <code>sfdx-project.json</code>.', img: 'assets/images/vscode-explore-project.jpg' },
        { t: 'Tour the Command Palette', do: 'Press <b>Ctrl+Shift+P</b> and type <b>SFDX:</b>. Scroll the list. Find <b>Authorize an Org</b>, <b>Open Default Org</b> and <b>Retrieve Source in Manifest from Org</b>. Press <b>Esc</b> to close it.', see: 'A long list of SFDX commands. If it is short or empty, wait for the bottom bar to finish loading.' },
        { t: 'Connect your org', do: 'Already connected in Class 3? <code>sf org list</code> shows <b>acme-dev</b> and you can skip the login line. Otherwise run both; a browser opens: log in and click <b>Allow</b>.', cmd: 'sf org login web --alias acme-dev --set-default\nsf org list',
          see: 'A table with <b>acme-dev</b> and a 🍁 or (D) marking it as the default.', img: 'assets/images/vscode-authorize-org.jpg', fix: [['The browser did not open', 'Copy the link from the terminal into your browser.'], ['expired access/refresh token', 'Run the login line again.']] },
        { t: 'Set and check the default org', cmd: 'sf config set target-org=acme-dev\nsf config list\nsf alias list', see: '<code>target-org  acme-dev</code> in the config list, and your alias with its username.', img: 'assets/images/vscode-config-target-org.jpg' },
        { t: 'Ask the CLI for help', do: 'Read the output of each one. Find the <b>--metadata</b> flag and its short form in the last one.', cmd: 'sf --help\nsf org --help\nsf project retrieve start --help',
          see: 'Lists of topics, then actions, then flags with examples. <code>--metadata</code> has the short form <code>-m</code>.' },
        { t: 'Open the org from the terminal', cmd: 'sf org open\nsf org open --path lightning/setup/ObjectManager/home', see: 'Your org opens in the browser, logged in already. The second one opens straight to Object Manager.' },
        { t: 'Query your data', do: 'Read the Class 1 data, then add a new account from the terminal and read it again.', cmd: `sf data query --query "SELECT Id, Name FROM Account WHERE Name LIKE 'S%'"\nsf data create record --sobject Account --values "Name='Zomato Foods'"\nsf data query --query "SELECT Name, CreatedDate FROM Account ORDER BY CreatedDate DESC LIMIT 3"`,
          see: '<b>Swiggy Foods</b> in the first table, a new Id, then <b>Zomato Foods</b> at the top of the last table.', fix: [['No such column', 'Check the field spelling. Field names are API names, such as <code>Name</code> or <code>Delivery_Rating__c</code>.']] },
        { t: 'See what metadata the org has', cmd: 'sf org list metadata --metadata-type CustomField', see: 'A list that includes <code>Account.Delivery_Rating__c</code>, the field you made by clicks in Class 1.', fix: [['The field is not listed', 'Check the org in Setup → Object Manager → Account → Fields & Relationships. Create it there if it is missing.']] },
        { t: 'Retrieve your Class 1 field', cmd: 'sf project retrieve start --metadata CustomField:Account.Delivery_Rating__c',
          see: 'A table with State <b>Created</b>. In Explorer, open <code>force-app/main/default/objects/Account/fields/Delivery_Rating__c.field-meta.xml</code>: your clicks are now a file.' },
        { t: 'Generate a manifest and retrieve with it', do: 'Make an order bill for all Apex classes and custom objects, then retrieve everything in it.', cmd: 'sf project generate manifest --metadata ApexClass --metadata CustomObject --output-dir manifest --name lab-package\nsf project retrieve start --manifest manifest/lab-package.xml',
          see: 'A new file <code>manifest/lab-package.xml</code> with <code>*</code> members, then a Retrieved Source table. A new org has few custom items, so it may be short.', fix: [['Account is not in the result', 'Correct: <code>*</code> means all <b>custom</b> objects. Standard objects such as Account must be named, for example <code>CustomObject:Account</code>.']] },
        { t: 'Run Apex from a file', do: 'Open <code>scripts/apex/hello.apex</code> to see what it does, then run it.', cmd: 'sf apex run --file scripts/apex/hello.apex', see: '<b>Compiled successfully</b> and <b>Executed successfully</b>, plus the debug log.', fix: [['File not found', 'Run it from the project folder. The prompt must end with <code>sf-devops-training</code>.']] },
        { t: 'Generate the Delivery Order object', do: 'Answer the questions: Name field label <b>Order Number</b>, type <b>Text</b>. Press Enter to accept the other defaults.', cmd: 'sf schema generate sobject --label "Delivery Order"',
          see: '<code>Created force-app/main/default/objects/Delivery_Order__c/Delivery_Order__c.object-meta.xml</code>', img: 'assets/images/vscode-cli-generate-object-field.jpg', fix: [['must run in a Salesforce DX project', 'Run <code>cd sf-devops-training</code> first.']] },
        { t: 'Generate two fields', do: 'First command: choose type <b>Currency</b>, accept the API name, answer <b>No</b> to Required, and Enter for the rest. Second command: choose <b>Date</b>.', cmd: 'sf schema generate field --label "Delivery Fee" --object force-app/main/default/objects/Delivery_Order__c\nsf schema generate field --label "Delivery Date" --object force-app/main/default/objects/Delivery_Order__c',
          see: 'A <code>fields</code> folder with <code>Delivery_Fee__c.field-meta.xml</code> and <code>Delivery_Date__c.field-meta.xml</code>. Open one: the label and type are in the XML.', fix: [['Wrong type chosen', 'Delete that file and run the command again.']] },
        { t: 'Prove the org does not have it yet', cmd: 'sf org list metadata --metadata-type CustomObject', see: 'No <code>Delivery_Order__c</code> in the list. Generate only wrote files on your laptop.' },
        { t: 'Preview the deploy', cmd: 'sf project deploy preview --source-dir force-app/main/default/objects/Delivery_Order__c', see: 'A table with 3 rows to deploy: the CustomObject and 2 CustomFields.' },
        { t: 'Deploy the object and fields', cmd: 'sf project deploy start --source-dir force-app/main/default/objects/Delivery_Order__c', see: '<b>Status: Succeeded</b> and a Deployed Source table with 3 rows.', img: 'assets/images/vscode-deploy-succeeded.jpg',
          fix: [['No default org found', 'Add <code>--target-org acme-dev</code> to the command.'], ['Field … is not a valid field type', 'Open that field XML and check the <code>&lt;type&gt;</code> line, or generate it again.']] },
        { t: 'Check it in the org', do: 'Open <b>Delivery Order → Fields & Relationships</b> in the Object Manager list.', cmd: 'sf org open --path lightning/setup/ObjectManager/home\nsf org list metadata --metadata-type CustomObject',
          see: 'Delivery Fee and Delivery Date in Setup, and <code>Delivery_Order__c</code> now in the terminal list.', fix: [['Cannot find it in Object Manager', 'Type <b>Delivery</b> in the Quick Find box. Refresh the page.']] },
        { t: 'Change one field and deploy only it', do: 'In <code>Delivery_Fee__c.field-meta.xml</code>, change <code>&lt;label&gt;Delivery Fee&lt;/label&gt;</code> to <code>&lt;label&gt;Delivery Charge&lt;/label&gt;</code> and save. Deploy just that field.', cmd: 'sf project deploy start --metadata CustomField:Delivery_Order__c.Delivery_Fee__c',
          see: 'One row deployed. Refresh Setup: the field label is now <b>Delivery Charge</b> (the API name stays <code>Delivery_Fee__c</code>).', fix: [['not a valid metadata type', 'Check the spelling: <code>CustomField:Object__c.Field__c</code>, with a dot between object and field.']] },
        { t: 'Retrieve the org’s version back', do: 'Salesforce adds a few default settings to a new object. Bring them into your files and see what changed.', cmd: 'sf project retrieve start --metadata CustomObject:Delivery_Order__c\ngit diff --stat',
          see: 'State <b>Changed</b> for Delivery_Order__c, and <code>git diff</code> shows the extra lines Salesforce added.' },
        { t: 'Save your work in Git', do: 'Your project has new files: from the org, and the object you made. Save them on a branch and push, like in Class 3.', cmd: 'git switch -c feature/delivery-order\ngit add .\ngit commit -m "Add Delivery Order object and retrieved metadata"\ngit push -u origin feature/delivery-order',
          see: 'The branch on GitHub. Optional: open a pull request and merge it.' }
      ],
      finish: 'Your toolbox is ready. You used the CLI to log in, read data, retrieve metadata, and create and deploy an object with two fields, all saved in Git. Next class you add Apex, tests, a trigger and an LWC.',
      challenge: 'Log in to a second org (your Class 1 challenge org) with the alias <b>acme-prod</b>, without making it the default. Then run <code>sf data query --query "SELECT COUNT() FROM Account" --target-org acme-prod</code>.'
    }
  },

  // ===================== CLASS 5 =====================
  {
    id: 5, part: 'Part A · Foundations', title: 'Generate, Deploy & Retrieve with the CLI', mins: 120,
    topics: 'sf schema / apex / lightning generate, where each file goes, preview, deploy, run tests, retrieve, push to GitHub',
    slides: [
      { type: 'title', kicker: 'Class 5 · Build with commands', title: 'Generate, Deploy & Retrieve', sub: 'Object, field, Apex, test, trigger, LWC — anni command tho, tarvata org lo deploy', tags: ['🏗️ Generate', '📤 Deploy', '🧪 Test', '📥 Retrieve'] },
      { type: 'cards', title: 'Ee roju em chestam? The Initiative app', cols: 4, cards: [
        ['📦', 'Object + fields', 'Initiative__c, Start Date, Status'], ['🗂️', 'Tab + permission set', 'So users can see it'], ['⚙️', 'Apex + trigger', 'Status defaults to Planned'], ['🧪', 'Test class', 'Proves it works, 75% rule'],
        ['🧩', 'LWC', 'A small card'], ['👀', 'Preview', 'What will be sent?'], ['📤', 'Deploy + test', 'Send to acme-dev'], ['📥', 'Retrieve + Git', 'Back to files, push to GitHub']],
        hi: 'Ee roju oka chinna app chestam — commands tho matrame. Setup lo okka click kuda ledu.' },
      { type: 'compare', title: 'The big idea: generate only writes files',
        left: { head: '🏗️ Generate (on your laptop)', items: ['<code>sf schema generate …</code>, <code>sf apex generate …</code>', 'Creates files in <code>force-app</code>', 'The org does not know yet', 'Safe: nothing changes in Salesforce'] },
        right: { head: '📤 Deploy (to the org)', kind: 'good', items: ['<code>sf project deploy start</code>', 'Sends the files to the org', 'Now the org has your object and code', 'Retrieve brings the org’s version back'] },
        hi: 'Generate = food pack cheyadam (laptop lo). Deploy = rider ki ivvadam (org varaku). Pack cheste customer ki emi andadu!' },
      { type: 'table', title: 'Which command → which folder', head: ['You want', 'Command', 'File appears in force-app/main/default/'], rows: [
        ['Object', '<code>sf schema generate sobject</code>', '<code>objects/Initiative__c/</code>'], ['Field', '<code>sf schema generate field</code>', '<code>objects/Initiative__c/fields/</code>'], ['Tab', '<code>sf schema generate tab</code>', '<code>tabs/</code>'],
        ['Apex class / test', '<code>sf apex generate class</code>', '<code>classes/</code> (.cls + .cls-meta.xml)'], ['Trigger', '<code>sf apex generate trigger</code>', '<code>triggers/</code>'], ['LWC', '<code>sf lightning generate component --type lwc</code>', '<code>lwc/initiativeCard/</code>'],
        ['Permission set', 'No command — you write the XML', '<code>permissionsets/</code>']],
        note: 'Prati daaniki sontha folder — kitchen lo masala, kooragayalu, paatralu veru shelves lo unnattu.' },

      { type: 'section', kicker: 'Part 1', title: 'Objects, Fields & Tabs', sub: 'Setup clicks → oke command' },
      { type: 'image', title: 'sf schema generate: object, field, tab', src: 'assets/images/vscode-schema-generate.jpg', alt: 'sf schema generate help',
        side: [['📦', 'sobject', 'A new custom object'], ['🔤', 'field', 'A field on an object'], ['🗂️', 'tab', 'A tab for the object'], ['💬', 'Interactive', 'Each command asks questions — read them!']] },
      { type: 'image', title: 'Generate the object — answer the questions', src: 'assets/images/vscode-generate-object.jpg', alt: 'sf schema generate sobject prompts',
        side: [['⌨️', 'Command', '<code>sf schema generate sobject --label "Initiative"</code>'], ['🏷️', 'Name field', 'Label “Initiative Name”, type <b>Text</b>'], ['↩️', 'Other questions', 'Press Enter for the default']],
        note: 'Mundu label check cheyyandi — adhe API name avutundi: <b>Initiative__c</b>. Tarvata maarchadam kashtam.' },
      { type: 'image', title: 'The object is now a file', src: 'assets/images/vscode-object-xml-explorer.jpg', alt: 'Initiative object XML in VS Code',
        side: [['📄', 'Initiative__c.object-meta.xml', 'In <code>objects/Initiative__c/</code>'], ['☁️', 'Org?', 'Not yet! Only on your laptop'], ['➡️', 'Next', 'Add fields to it']] },
      { type: 'term', title: 'Fields and a tab', lines: '# Start Date: choose type Date, Required: No\n$ sf schema generate field --label "Start Date" --object force-app/main/default/objects/Initiative__c\nCreated .../Initiative__c/fields/Start_Date__c.field-meta.xml\n# Status: a picklist — you write this file yourself (lab step)\n# tab: icon number 1–100\n$ sf schema generate tab --object Initiative__c --directory force-app/main/default/tabs --icon 1\nCreated .../tabs/Initiative__c.tab-meta.xml',
        side: [['📅', 'Start_Date__c', 'Made by a command'], ['🎚️', 'Status__c', 'Made by hand: a field is just XML'], ['🔐', 'Permission set', 'XML by hand, so users can see it all']],
        hi: 'Field kuda oka text file matrame — command tho cheyyandi leda meere raayandi, Salesforce ki rendu okate.' },

      { type: 'section', kicker: 'Part 2', title: 'Apex, Tests, Trigger & LWC', sub: 'Logic + proof that it works' },
      { type: 'image', title: 'Generate an Apex class', src: 'assets/images/vscode-generate-apex-class.jpg', alt: 'sf apex generate class',
        side: [['⌨️', 'Command', '<code>sf apex generate class --name InitiativeService --output-dir force-app/main/default/classes</code>'], ['📄', '2 files', '<code>.cls</code> = code · <code>.cls-meta.xml</code> = API version'], ['✍️', 'Then', 'Replace the body with your logic']] },
      { type: 'term', title: 'Test class and trigger', lines: '# test class: the ApexUnitTest template adds @IsTest\n$ sf apex generate class --name InitiativeServiceTest --template ApexUnitTest --output-dir force-app/main/default/classes\n# trigger: runs the class when records are saved\n$ sf apex generate trigger --name InitiativeTrigger --sobject Initiative__c --event "before insert,before update" --output-dir force-app/main/default/triggers',
        side: [['🧪', '75% rule', 'Production needs 75% of Apex covered by tests'], ['🪶', 'Thin trigger', 'Trigger calls the class — logic stays in the class'], ['🔁', 'Pipelines', 'Will run these tests on every change']],
        note: 'Test = delivery ki mundu quality check. Test lekunda Production deploy fail avutundi.' },
      { type: 'flow', title: 'What the Apex does', cols: 4, steps: [
        ['Record saved', 'User clicks Save'], ['Trigger runs', 'InitiativeTrigger'], ['Class works', 'Empty Status → <b>Planned</b>; Done needs a Start Date'], ['Test proves it', 'InitiativeServiceTest: 2 tests pass']] },
      { type: 'term', title: 'A Lightning web component', lines: '$ sf lightning generate component --type lwc --name initiativeCard --output-dir force-app/main/default/lwc\nlwc/initiativeCard/\n  initiativeCard.html          what you see\n  initiativeCard.js            what it does\n  initiativeCard.js-meta.xml   where it can be used\n  __tests__/                   Jest tests — never deployed',
        note: '<code>.forceignore</code> lo <code>__tests__</code> undi — Salesforce daanni skip chestundi. Jest tests Class 13 lo.' },

      { type: 'section', kicker: 'Part 3', title: 'Deploy, Test & Retrieve', sub: 'Packet ni org varaku pampandi — tirigi techukondi' },
      { type: 'image', title: 'Step 1: preview — read the bill first', src: 'assets/images/vscode-deploy-preview.jpg', alt: 'sf project deploy preview table',
        side: [['⌨️', 'Command', '<code>sf project deploy preview</code>'], ['📋', 'Shows', 'Type, name and path of every file to send'], ['🆓', 'Safe', 'Changes nothing in the org']] },
      { type: 'term', title: 'Step 2: deploy, give access, run tests', lines: '$ sf project deploy start --source-dir force-app --target-org acme-dev\nStatus: Succeeded\n$ sf org assign permset --name Initiative_User --target-org acme-dev\n$ sf apex run test --class-names InitiativeServiceTest --code-coverage --result-format human --wait 10\nOutcome  Passed   Tests Ran 2   Pass Rate 100%',
        side: [['📤', 'deploy start', 'Sends the whole force-app folder'], ['🔐', 'assign permset', 'Without it the tab is hidden'], ['✅', 'run test', 'Proves the code works in the org']] },
      { type: 'image', title: 'What success looks like', src: 'assets/images/vscode-deploy-succeeded.jpg', alt: 'Deploy succeeded table',
        side: [['🟢', 'Status: Succeeded', 'Everything arrived'], ['📋', 'Deployed Source', 'One row per file'], ['🔴', 'Failed?', 'Read the Problem column: file + line number']] },
      { type: 'term', title: 'Deploy only what you name', lines: '# by type:name\n$ sf project deploy start --metadata CustomObject:Initiative__c --metadata ApexClass:InitiativeService\n# one folder or one file\n$ sf project deploy start --source-dir force-app/main/default/classes\n# by the order bill\n$ sf project deploy start --manifest manifest/package.xml',
        note: 'Type names exact ga undali: <code>CustomObject</code>, <code>CustomObejct</code> kaadu. Typo = “not a valid metadata type”.' },
      { type: 'image', title: 'Step 3: retrieve the org’s version back', src: 'assets/images/vscode-cli-deploy-retrieve.jpg', alt: 'Deploy and retrieve in the terminal',
        side: [['📥', 'After the first deploy', 'Salesforce adds default settings to a new object — retrieve to get them'], ['⌨️', 'Command', '<code>sf project retrieve start --metadata CustomObject:Initiative__c</code>'], ['🔁', 'Changed in Setup?', 'Retrieve, then commit to Git']] },
      { type: 'cards', title: 'Common deploy errors', cols: 3, cards: [
        ['🔤', 'Invalid type / Variable does not exist', 'The object or field is not in the org yet, or spelled differently. Deploy them together.'], ['🧪', 'Tests fail', 'Read the message + line, fix, deploy again, test again.'], ['🙈', 'Tab missing in the org', 'Assign the permission set, then refresh.'],
        ['📁', 'No source-backed components', 'Wrong path or folder. Check the <code>--source-dir</code>.'], ['⚔️', 'Conflicts detected', 'Org changed since last retrieve. Retrieve first, or understand before using <code>--ignore-conflicts</code>.'], ['❓', 'Not a valid metadata type', 'Typo in <code>Type:Name</code>. Copy from <code>sf org list metadata-types</code>.']] },
      { type: 'flow', title: 'Where this goes next', cols: 5, steps: [
        ['💻 Generate', 'Files on your laptop'], ['🌿 Git', 'Commit'], ['🐙 GitHub / Azure Repos', 'Push + pull request'], ['🤖 Pipeline', 'Runs the same deploy + test'], ['☁️ Org', 'QA → UAT → Prod']],
        en: 'GitHub Actions (Classes 15–18) and Azure DevOps (19–22) run exactly the commands you typed today.',
        hi: 'Ee roju chetho run chesina commands ni repu pipeline run chestundi — anduke baaga artham chesukondi.' },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🏗️', 'Generate writes files', 'objects, classes, triggers, lwc, tabs'], ['👀', 'Preview before deploy', 'Read the bill'], ['📤', 'Deploy + test', 'deploy start, assign permset, apex run test'], ['📥', 'Retrieve after Setup changes', 'Then commit to Git']],
        homework: ['Add a field <b>Budget</b> (Currency) to Initiative with a command and deploy only that field.', 'Which folder does a trigger go in? An LWC?', 'Why must you retrieve after the first deploy of a new object?', 'Interview: what is the 75% rule and when does it apply?'] },
      { type: 'title', kicker: 'Superb!', title: 'Questions?', sub: 'Ee roju meeru Setup teravakunda oka poorthi app chesaru.', tags: ['Next class → Metadata & package.xml in depth'] }
    ],
    lab: {
      title: 'Build the Initiative app with commands', time: 75,
      goal: 'Generate an object, fields, a tab, a permission set, Apex, a test, a trigger and an LWC; deploy them to acme-dev, run the tests, retrieve, and push to GitHub.',
      before: ['Class 4 done: <code>sf --version</code> works and <code>acme-dev</code> is the default org.', 'The <code>sf-devops-training</code> project open in VS Code, with a terminal in that folder.', 'Type the names exactly as shown: the Apex code uses them.'],
      steps: [
        { t: 'Start a branch', do: 'Begin from an up-to-date main.', cmd: 'git switch main\ngit pull\ngit switch -c feature/initiative-app', see: 'The bottom bar shows <b>feature/initiative-app</b>.' },
        { t: 'Generate the object', do: 'Answer the questions: Name field label <b>Initiative Name</b>, type <b>Text</b>. Press Enter to accept the other defaults.', cmd: 'sf schema generate sobject --label "Initiative"',
          see: '<code>Created force-app/main/default/objects/Initiative__c/Initiative__c.object-meta.xml</code>', img: 'assets/images/vscode-generate-object.jpg', fix: [['must run in a Salesforce DX project', 'You are in the wrong folder. Run <code>cd sf-devops-training</code>.']] },
        { t: 'Generate the Start Date field', do: 'Choose type <b>Date</b>, accept API name <b>Start_Date__c</b>, and answer <b>No</b> to Required.', cmd: 'sf schema generate field --label "Start Date" --object force-app/main/default/objects/Initiative__c',
          see: 'A new file <code>objects/Initiative__c/fields/Start_Date__c.field-meta.xml</code>.' },
        { t: 'Write the Status field yourself', do: 'In Explorer, right-click <code>objects/Initiative__c/fields</code> → <b>New File</b> → <code>Status__c.field-meta.xml</code>. Paste this and save.', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Status__c</fullName>
    <label>Status</label>
    <required>false</required>
    <type>Picklist</type>
    <valueSet>
        <restricted>true</restricted>
        <valueSetDefinition>
            <sorted>false</sorted>
            <value><fullName>Planned</fullName><default>false</default><label>Planned</label></value>
            <value><fullName>In Progress</fullName><default>false</default><label>In Progress</label></value>
            <value><fullName>Done</fullName><default>false</default><label>Done</label></value>
        </valueSetDefinition>
    </valueSet>
</CustomField>`, see: 'Two files in <code>fields/</code>: Start_Date__c and Status__c.' },
        { t: 'Generate the tab', cmd: 'sf schema generate tab --object Initiative__c --directory force-app/main/default/tabs --icon 1', see: '<code>tabs/Initiative__c.tab-meta.xml</code>.', fix: [['The tabs folder does not exist', 'The command creates it. If it complains, make the folder <code>tabs</code> in <code>force-app/main/default</code> and run it again.']] },
        { t: 'Write the permission set', do: 'Make the folder <code>permissionsets</code> in <code>force-app/main/default</code>. In it, make <code>Initiative_User.permissionset-meta.xml</code>, paste this and save.', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Initiative User</label>
    <hasActivationRequired>false</hasActivationRequired>
    <fieldPermissions>
        <editable>true</editable>
        <field>Initiative__c.Start_Date__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>true</editable>
        <field>Initiative__c.Status__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <objectPermissions>
        <allowCreate>true</allowCreate>
        <allowDelete>true</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>Initiative__c</object>
        <viewAllRecords>false</viewAllRecords>
    </objectPermissions>
    <tabSettings>
        <tab>Initiative__c</tab>
        <visibility>Visible</visibility>
    </tabSettings>
</PermissionSet>`, see: '<code>permissionsets/Initiative_User.permissionset-meta.xml</code> in Explorer.' },
        { t: 'Generate the Apex class', do: 'Run the command, then open <code>classes/InitiativeService.cls</code>, replace everything with the code below and save.', cmd: `sf apex generate class --name InitiativeService --output-dir force-app/main/default/classes

public with sharing class InitiativeService {
    public static void applyDefaults(List<Initiative__c> records) {
        for (Initiative__c record : records) {
            if (String.isBlank(record.Status__c)) {
                record.Status__c = 'Planned';
            }
        }
    }
    public static void validate(List<Initiative__c> records) {
        for (Initiative__c record : records) {
            if (record.Status__c == 'Done' && record.Start_Date__c == null) {
                record.Start_Date__c.addError('Start Date is required before marking an Initiative Done.');
            }
        }
    }
}`, see: 'Two files in <code>classes/</code>: <code>InitiativeService.cls</code> and <code>InitiativeService.cls-meta.xml</code>.', img: 'assets/images/vscode-generate-apex-class.jpg', fix: [['Red squiggles under Initiative__c', 'Normal: the org does not have the object yet. They go away after you deploy.']] },
        { t: 'Generate the test class', do: 'Run the command, then replace everything in <code>InitiativeServiceTest.cls</code> with the code below.', cmd: `sf apex generate class --name InitiativeServiceTest --template ApexUnitTest --output-dir force-app/main/default/classes

@IsTest
private class InitiativeServiceTest {
    @IsTest
    static void newInitiativeIsPlanned() {
        Initiative__c record = new Initiative__c(Name = 'Website Refresh', Start_Date__c = Date.today());
        insert record;
        record = [SELECT Status__c FROM Initiative__c WHERE Id = :record.Id];
        Assert.areEqual('Planned', record.Status__c, 'An empty Status should become Planned');
    }
    @IsTest
    static void doneNeedsStartDate() {
        Initiative__c record = new Initiative__c(Name = 'No Date', Status__c = 'Done');
        Database.SaveResult result = Database.insert(record, false);
        Assert.isFalse(result.isSuccess(), 'Done without a Start Date should fail');
    }
}`, see: '<code>InitiativeServiceTest.cls</code> starting with <code>@IsTest</code>.' },
        { t: 'Generate the trigger', do: 'Run the command, then replace everything in <code>triggers/InitiativeTrigger.trigger</code> with the 4 lines below.', cmd: `sf apex generate trigger --name InitiativeTrigger --sobject Initiative__c --event "before insert,before update" --output-dir force-app/main/default/triggers

trigger InitiativeTrigger on Initiative__c (before insert, before update) {
    InitiativeService.applyDefaults(Trigger.new);
    InitiativeService.validate(Trigger.new);
}`, see: '<code>InitiativeTrigger.trigger</code> and its <code>-meta.xml</code> in <code>triggers/</code>.' },
        { t: 'Generate the LWC', do: 'Run the command. Open <code>initiativeCard.html</code> and replace it with the template below. In <code>initiativeCard.js-meta.xml</code>, change <code>isExposed</code> to <b>true</b> and add the targets block before <code>&lt;/LightningComponentBundle&gt;</code>.', cmd: `sf lightning generate component --type lwc --name initiativeCard --output-dir force-app/main/default/lwc

<template>
    <lightning-card title="Initiative">
        <p class="slds-p-around_medium">Plan it, start it, finish it.</p>
    </lightning-card>
</template>

    <targets>
        <target>lightning__RecordPage</target>
    </targets>`, see: 'A folder <code>lwc/initiativeCard</code> with an html, a js and a js-meta.xml file.' },
        { t: 'Preview the deploy', do: 'Nothing is in the org yet. Ask what would be sent.', cmd: 'sf project deploy preview', see: 'A table listing CustomObject, CustomField (2), CustomTab, PermissionSet, ApexClass (2), ApexTrigger and LightningComponentBundle.', img: 'assets/images/vscode-deploy-preview.jpg' },
        { t: 'Deploy to acme-dev', cmd: 'sf project deploy start --source-dir force-app --target-org acme-dev', see: '<b>Status: Succeeded</b> and a Deployed Source table.', img: 'assets/images/vscode-deploy-succeeded.jpg',
          fix: [['Variable does not exist: Start_Date__c', 'A field name is spelled differently in the XML and the Apex. Fix it and deploy again.'], ['Error in initiativeCard', 'Check the js-meta.xml: the targets block must be inside LightningComponentBundle.']] },
        { t: 'Give yourself access and run the tests', cmd: 'sf org assign permset --name Initiative_User --target-org acme-dev\nsf apex run test --class-names InitiativeServiceTest --code-coverage --result-format human --wait 10',
          see: '<b>Outcome: Passed</b>, 2 tests, and 100% coverage for InitiativeService.', fix: [['Duplicate PermissionSetAssignment', 'You already have it. Carry on.']] },
        { t: 'Try it in the org', do: 'Open the org, App Launcher → <b>Initiatives</b> → <b>New</b>. Save one with an empty Status. Then try to set Status <b>Done</b> with no Start Date.', cmd: 'sf org open',
          see: 'The first one saves with Status <b>Planned</b>. The second shows <b>Start Date is required…</b>', fix: [['No Initiatives tab', 'Refresh the page after assigning the permission set.']] },
        { t: 'Retrieve the org’s version', do: 'Salesforce added default settings to the new object. Bring them back into your files.', cmd: 'sf project retrieve start --metadata CustomObject:Initiative__c', see: 'State <b>Changed</b> for Initiative__c. Run <code>git diff</code> to see what Salesforce added.' },
        { t: 'Commit, push and open a pull request', cmd: 'git add .\ngit commit -m "Add Initiative app generated with the CLI"\ngit push -u origin feature/initiative-app',
          see: 'On GitHub: <b>Compare & pull request</b> → create it → review <b>Files changed</b> → merge. All your generated files are now on main.' }
      ],
      finish: 'You built a full feature with commands only, deployed and tested it, and put it in GitHub. In the pipeline classes, a robot runs these same commands for you.',
      challenge: 'Add a <b>Budget</b> (Currency) field with <code>sf schema generate field</code>, add it to the permission set, and deploy <b>only</b> those two with <code>--metadata CustomField:Initiative__c.Budget__c --metadata PermissionSet:Initiative_User</code>.'
    }
  },

  // ===================== CLASSES 6–30 (coming in batches) =====================
  { id: 6, part: 'Part A · Foundations', title: 'Metadata & package.xml in Depth', topics: 'Metadata types, source vs metadata format, writing package.xml, what can and cannot be deployed' },
  { id: 7, part: 'Part A · Foundations', title: 'Environments, Sandboxes & Change Sets', topics: 'Sandbox strategy, deployment connections, outbound and inbound Change Sets, their limits' },
  { id: 8, part: 'Part A · Foundations', title: 'Workbench & ANT Migration Tool', topics: 'Retrieve and deploy with Workbench, build.xml and ANT, why teams moved to the CLI' },
  { id: 9, part: 'Part B · Salesforce CLI', title: 'Deploy Safely: Tests, Validate & Quick Deploy', topics: 'Apex and Flow basics for DevOps, test levels, 75% coverage, preview, dry run, quick deploy, destructive changes' },
  { id: 10, part: 'Part B · Salesforce CLI', title: 'Branching Strategy & Merge Conflicts', topics: 'Branches ↔ sandboxes, conflicts in metadata XML, .gitignore, protection, CODEOWNERS' },
  { id: 11, part: 'Part B · Salesforce CLI', title: 'Scratch Orgs, Dev Hub & Test Data', topics: 'Scratch org definition, data import and export, seeding' },
  { id: 12, part: 'Part B · Salesforce CLI', title: 'Login for Robots: JWT & External Client Apps', topics: 'Web login vs JWT, certificates, app setup, integration users' },
  { id: 13, part: 'Part C · Quality', title: 'Quality Gates: Code Analyzer, Jest & Hooks', topics: 'Static analysis, LWC tests, Prettier, ESLint, pre-commit hooks' },
  { id: 14, part: 'Part C · Quality', title: 'Delta Deploys & Unlocked Packages', topics: 'sfdx-git-delta, deploying only what changed, package versions' },
  { id: 15, part: 'Part D · GitHub Actions', title: 'GitHub Actions Basics', topics: 'Workflows, jobs, steps, triggers, a first pipeline without an org' },
  { id: 16, part: 'Part D · GitHub Actions', title: 'Secrets & Pull Request Checks', topics: 'Secrets, JWT in Actions, validate every pull request' },
  { id: 17, part: 'Part D · GitHub Actions', title: 'Deploy on Merge, Approvals & Release', topics: 'Deploy after merge, environments, approvals, quick deploy release' },
  { id: 18, part: 'Part D · GitHub Actions', title: 'Reusable Pipelines & Actions Capstone', topics: 'Reusable workflows, matrices, scratch-org CI, troubleshooting' },
  { id: 19, part: 'Part E · Azure DevOps', title: 'Azure DevOps Tour: Boards & Repos', topics: 'Organizations, projects, work items, sprints, repos, branch policies' },
  { id: 20, part: 'Part E · Azure DevOps', title: 'Azure Pipelines: YAML & Secure Files', topics: 'First YAML pipeline, variable groups, secure files, Key Vault' },
  { id: 21, part: 'Part E · Azure DevOps', title: 'Azure PR Checks & Multi-Stage Deploy', topics: 'Build validation, environments, approvals, deploy stages' },
  { id: 22, part: 'Part E · Azure DevOps', title: 'Azure Templates, Artifacts & Releases', topics: 'Templates, build once deploy many, quick deploy, dashboards' },
  { id: 23, part: 'Part F · Copado & Flosum', title: 'Copado Setup: Credentials, Environments & Pipelines', topics: 'How Copado works, records you create, connecting Git' },
  { id: 24, part: 'Part F · Copado & Flosum', title: 'Copado User Stories, Promotions & Quality Gates', topics: 'Commit, promote, back-promote, quality gates, data deploy' },
  { id: 25, part: 'Part F · Copado & Flosum', title: 'Flosum: Native Salesforce DevOps', topics: 'How Flosum works inside Salesforce, branches, deployments, rollback' },
  { id: 26, part: 'Part F · Copado & Flosum', title: 'DevOps Center, Gearset & Choosing Your Tools', topics: 'DevOps Center / Lifecycle Center, Gearset overview, decision matrix' },
  { id: 27, part: 'Part G · Real Projects', title: 'Release Management, Hotfix & Rollback', topics: 'Release trains, hotfix flow, rollback, feature flags, environment drift, DORA metrics' },
  { id: 28, part: 'Part G · Real Projects', title: 'Security, Monitoring & AI in DevOps', topics: 'Least privilege, audit trail, monitoring after deploy, AI-assisted DevOps' },
  { id: 29, part: 'Part H · Capstone', title: 'Capstone Build', topics: 'Build one feature end to end through Git, a pipeline and Copado' },
  { id: 30, part: 'Part H · Capstone', title: 'Capstone Demo & Interview Prep', topics: 'Present your pipeline, common interview questions, next steps' }
];
