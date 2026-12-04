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
      { type: 'title', kicker: 'Class 1 · Foundation from scratch', title: 'Salesforce DevOps Training', sub: 'Zero se shuru, step by step — simple English + Roman Hindi', tags: ['☁️ Salesforce', '🧾 package.xml', '🚀 Deploy'] },
      { type: 'cards', title: 'Aaj kya seekhenge? (Today’s agenda)', cols: 3, cards: [
        ['☁️', '1. Salesforce & CRM', 'Salesforce kya hai, CRM kya hai'],
        ['🔁', '2. DevOps basics', 'Dev + Ops = fast & safe release'],
        ['🛵', '3. Swiggy example', 'Food delivery = code delivery'],
        ['🏠', '4. Environments', 'Sandbox se Production tak'],
        ['🧰', '5. Tools', 'Change Sets, CLI, Git, Copado…'],
        ['🗺️', '6. Flow & roadmap', 'Deployment flow + course plan']] },
      { type: 'section', kicker: 'Part 1', title: 'Salesforce Basics', sub: 'Salesforce, CRM, aur kyun companies ise use karti hain' },
      { type: 'cards', title: '1. What is Salesforce?', cols: 4, cards: [
        ['☁️', 'Salesforce Cloud', 'Nothing to install'], ['💻', 'Laptop', 'Open a browser'], ['📱', 'Mobile', 'Salesforce app'], ['👥', 'Team', 'Everyone sees the same data']],
        en: 'Salesforce is the world’s No. 1 cloud CRM. Companies manage customers, sales, service and marketing in one place. No software to install — just open a browser and log in from anywhere.',
        hi: 'Salesforce ek cloud-based CRM platform hai. Companies apne customers, sales, service aur business process ek hi jagah manage karti hain. Kuch install nahi karna — internet se kahin se bhi login karo.' },
      { type: 'cards', title: '2. What is CRM?', sub: 'Customer Relationship Management', cols: 4, cards: [
        ['🙋', 'Lead', 'New interested person'], ['💰', 'Opportunity', 'Possible deal / sale'], ['🎧', 'Case', 'Customer complaint'], ['🗂️', 'History', 'All calls & emails']],
        en: 'CRM stores all customer details and tracks leads, opportunities, cases and every interaction.',
        hi: 'CRM ka matlab Customer Relationship Management. Customer ki poori kundli — leads, opportunities, complaints (cases) aur har baat-cheet — ek jagah store hoti hai.' },
      { type: 'cards', title: '3. Why Salesforce?', cols: 4, cards: [
        ['☁️', 'Cloud-based', 'Kahin se bhi access'], ['🔒', 'Secure', 'Data safe rehta hai'], ['📈', 'Scalable', '10 users ya 10,000'], ['🎨', 'Customizable', 'Apne hisaab se badlo'],
        ['⚡', 'Flows', 'Kaam automatic'], ['📊', 'Reports', 'Dashboards me numbers'], ['🛒', 'AppExchange', 'Ready-made apps'], ['📱', 'Mobile', 'Phone pe bhi chalta hai']],
        note: 'Salesforce isliye use hota hai kyunki ye secure, scalable aur customize karne me easy hai.' },
      { type: 'section', kicker: 'Part 2', title: 'DevOps Basics', sub: 'Development + Operations = fast, safe aur automatic release' },
      { type: 'flow', title: '4. What is DevOps?', sub: 'DEV: plan, code, build · OPS: test, deploy, monitor', cols: 6, steps: [
        ['Plan', 'What to build'], ['Code', 'Build it'], ['Build', 'Package it'], ['Test', 'Check it'], ['Deploy', 'Send it'], ['Monitor', 'Watch it']],
        en: 'DevOps joins Development and Operations. Teams build, test, deploy and release faster, with better quality, using automation.',
        hi: 'DevOps ka matlab Development aur Operations ko ek saath lana. Deployment fast hota hai, errors kam hote hain aur automation badhta hai.' },
      { type: 'compare', title: '5. Why DevOps in Salesforce?',
        left: { head: '❌ Without DevOps', kind: 'bad', items: ['Manual Change Sets, slow releases', 'Developers overwrite each other’s work', 'No history — kisne kya badla, pata nahi', 'Rollback mushkil, Production me errors'] },
        right: { head: '✅ With DevOps', kind: 'good', items: ['Faster deployments', 'Version control (Git) + team collaboration', 'Automated checks before deploy', 'Easy rollback + better release management'] },
        note: 'Jab multiple developers ek project par kaam karte hain, DevOps unka code safely manage karta hai aur deployment easy banata hai.' },
      { type: 'cards', title: '6. Salesforce building blocks', cols: 5, cards: [
        ['🗃️', 'Customization', 'Objects · Fields · Validation rules'], ['⚙️', 'Automation & code', 'Flows · Apex · LWC'], ['📊', 'Analytics', 'Reports · Dashboards'], ['🔐', 'Security', 'Profiles · Permission sets'], ['📇', 'Data', 'Accounts · Contacts · Cases']],
        note: 'Pehle 4 boxes ko <b>metadata</b> bolte hain — DevOps me hum yahi cheezein ek org se doosre org me bhejte hain.' },
      { type: 'compare', title: 'Metadata vs data — the most important idea today',
        left: { head: '📐 Metadata = the blueprint', items: ['The shape of the app', 'A new field, a Flow, an Apex class', 'Built in Dev, <b>moved by DevOps</b>', 'Saved as files in Git'] },
        right: { head: '📇 Data = what people type in', items: ['The records', '“Swiggy Foods” account, a customer case', 'Usually stays in its own org', 'Moved only for testing, with care'] },
        en: 'DevOps moves metadata from org to org. Data usually stays where it is.',
        hi: 'Metadata = building ka naksha. Data = building ke andar ka saamaan. DevOps naksha bhejta hai, saamaan nahi.' },
      { type: 'section', kicker: 'Part 3', title: 'DevOps = Swiggy / Zomato Delivery', sub: 'Food packet deliver karna = code package deliver karna' },
      { type: 'table', title: 'Swiggy order vs Salesforce deployment', head: ['Swiggy / Zomato', 'Salesforce DevOps', 'Step'], rows: [
        ['Customer places order', 'Business gives requirement', 'Requirement'], ['Restaurant cooks food', 'Developer builds in Sandbox', 'Development'],
        ['Packet + bill (item list)', 'package.xml (component list)', 'Packaging'], ['Delivery partner picks packet', 'CLI / pipeline / Copado picks package', 'Pickup'],
        ['Checkpoints on the route', 'QA → UAT checks', 'Testing'], ['Delivered to customer’s home', 'Deployed to Production', 'Go-live'], ['Rating & help desk', 'Support & feedback', 'Support']] },
      { type: 'flow', title: 'The delivery journey — step by step', cols: 6, steps: [
        ['Kitchen', 'Dev sandbox'], ['Pack', 'package.xml'], ['Pickup', 'Git + CLI'], ['Check 1', 'QA sandbox'], ['Check 2', 'UAT sandbox'], ['Delivered', 'Production']],
        en: 'Like a delivery partner, DevOps picks the package and drops it in each environment in order. No stop is skipped.',
        hi: 'Jaise delivery boy packet uthata hai, waise DevOps package.xml uthata hai aur sequence me har environment me deploy karta hai.' },
      { type: 'term', title: 'package.xml = the order bill', lines: '<Package>\n  <types>\n    <members>Invoice__c</members>\n    <name>CustomObject</name>\n  </types>\n  <types>\n    <members>InvoiceHelper</members>\n    <name>ApexClass</name>\n  </types>\n  <version>62.0</version>\n</Package>',
        side: [['🧾', 'Swiggy bill', '2 × Paneer Butter Masala<br>4 × Butter Naan<br>1 × Gulab Jamun'], ['📦', 'Only these go in the packet', 'Ye list batati hai kaunse components deploy honge.']] },
      { type: 'section', kicker: 'Part 4', title: 'Environments & Tools', sub: 'Kitchen kahan hai, route kya hai, aur delivery kis gaadi se hogi' },
      { type: 'table', title: '7. Salesforce environments', head: ['Environment', 'Used for', 'Swiggy view'], rows: [
        ['Developer Edition', 'Free org for learning & practice', 'Practice kitchen'], ['Developer sandbox', 'Development work', 'Main kitchen'],
        ['Developer Pro sandbox', 'Development + more storage', 'Bigger kitchen'], ['Partial Copy sandbox', 'Testing with sample prod data', 'Taste test'],
        ['Full sandbox', 'Full prod copy: UAT & performance', 'Final quality check'], ['Production', 'Live org used by end users', 'Customer’s home']],
        note: 'Sandbox = Production ki copy jahan safely kaam karte hain. Production me kabhi direct change nahi!' },
      { type: 'cards', title: '8. Sandbox limits (general)', cols: 4, cards: [
        ['200 MB', 'Developer', 'Data 200 MB + files 200 MB · refresh every 1 day'], ['1 GB', 'Developer Pro', 'Data 1 GB + files 1 GB · refresh every 1 day'],
        ['5 GB', 'Partial Copy', 'Selected sample data · refresh every 5 days'], ['100%', 'Full', 'Complete production copy · refresh every 29 days']],
        note: 'Kitne sandboxes milenge, ye Salesforce edition aur licenses par depend karta hai. Exact limits apni org me <b>Setup → Sandboxes</b> me check karo.' },
      { type: 'cards', title: '9. Manual deployment tools', cols: 3, cards: [
        ['🖱️', 'Change Sets', 'Click-based, inside Setup. Simple but slow.'], ['🐜', 'ANT Migration Tool', 'Older script tool using package.xml. Seen in legacy projects.'],
        ['🧪', 'Workbench', 'Web tool to deploy, retrieve & run queries.'], ['⌨️', 'Salesforce CLI (sf)', 'Modern command-line tool. Base of all CI/CD.'],
        ['💻', 'VS Code', 'Code editor + Salesforce extensions.'], ['🧾', 'package.xml', 'The manifest — list of what to deploy.']],
        note: 'Manual tools = khud cycle chala ke delivery karna. DevOps tools = automatic delivery fleet!' },
      { type: 'cards', title: '10. DevOps tools in this course', cols: 4, cards: [
        ['🌿', 'Git', 'Har change ka record'], ['🐙', 'GitHub', 'Code online + pull requests'], ['💻', 'VS Code', 'Code likhne ki jagah'], ['⌨️', 'Salesforce CLI', 'Retrieve & deploy commands'],
        ['🤖', 'GitHub Actions', 'CI/CD automation'], ['🔷', 'Azure DevOps', 'Boards + pipelines'], ['🧭', 'Copado', 'Salesforce DevOps platform'], ['🌀', 'Flosum', 'Native Salesforce DevOps tool']],
        note: 'Swiggy ki tarah: Git = order history, GitHub Actions / Copado = automatic delivery system.' },
      { type: 'section', kicker: 'Part 5', title: 'End-to-End Flow & Roadmap', sub: 'Requirement se Production tak — aur poore course ka plan' },
      { type: 'flow', title: '11. End-to-end deployment flow', cols: 4, steps: [
        ['Requirement', 'Order placed'], ['Development', 'Food cooked'], ['Git commit', 'Packed & sealed'], ['Code review', 'Packet checked'],
        ['QA', 'Checkpoint 1'], ['UAT', 'Checkpoint 2'], ['Production', 'Delivered'], ['Support', 'Rating & help']],
        note: 'Row 1 khatam → Row 2 shuru. Har step ek checkpoint hai — koi step skip nahi.' },
      { type: 'flow', title: '12. Real-time example: a new custom object', cols: 5, steps: [
        ['Create', 'Developer builds Invoice__c in Dev sandbox'], ['Commit', 'Retrieve with CLI, commit to Git, raise a pull request'], ['QA', 'Deployed to QA, testers check'], ['UAT', 'Business users check'], ['Prod', 'Pipeline deploys safely']],
        note: 'Naya dish banaya (object) → pack kiya (Git) → 2 checkpoints (QA, UAT) → customer ke ghar (Production). Har change ka record Git me hai.' },
      { type: 'cards', title: '13. Course roadmap — 30 classes', cols: 4, cards: [
        ['🏗️', 'Foundations', 'Classes 1–6: Salesforce, Git, GitHub, metadata, Change Sets, Workbench, ANT'], ['⌨️', 'Salesforce CLI', 'Classes 7–12: generate, deploy, tests, branches, scratch orgs, JWT'],
        ['🛡️', 'Quality', 'Classes 13–14: code checks, delta deploys, packages'], ['🐙', 'GitHub Actions', 'Classes 15–18: pipelines'],
        ['🔷', 'Azure DevOps', 'Classes 19–22: boards, repos, pipelines'], ['🧭', 'Copado & Flosum', 'Classes 23–26: click-based DevOps'],
        ['🚑', 'Real projects', 'Classes 27–28: releases, hotfix, rollback, security'], ['🎓', 'Capstone', 'Classes 29–30: build, demo, interview prep']],
        note: 'Aaj hum Class 1 par hain. Har class = slides + ek step-by-step lab.' },
      { type: 'flow', title: 'Today’s lab: your first Salesforce org', cols: 5, steps: [
        ['Sign up', 'Free Developer org'], ['Log in', 'Set your password'], ['Add data', 'An account + contact'], ['Add metadata', 'A new field by clicks'], ['Sort it', 'Metadata or data?']],
        notes: ['Students sign up now: the email can take a few minutes.', 'Ask everyone to write their username down. It is not their email address.'] },
      { type: 'recap', title: 'Quick recap — yaad rakho', items: [
        ['☁️', 'Salesforce = cloud CRM', 'Customers, sales, service ek jagah'], ['🔁', 'DevOps = Dev + Ops', 'Fast + safe + automatic release'],
        ['🧾', 'package.xml = order bill', 'Sirf listed components deploy hote hain'], ['🛵', 'DevOps engineer = delivery partner', 'Dev → QA → UAT → Prod']],
        homework: ['What is the difference between Sandbox and Production?', 'What is package.xml?', 'Name 4 sandbox types and their use.', 'Is a new field metadata or data? Is a new account?'] },
      { type: 'title', kicker: 'Thank you!', title: 'Questions?', sub: 'Poochho, koi doubt chhota nahi hota.', tags: ['Next class → Git basics: version control from zero'] }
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
      { type: 'title', kicker: 'Class 2 · Git basics', title: 'Version Control from Zero', sub: 'Har change ka record — kisne, kab, kya badla', tags: ['🌿 Git', '📸 Commit', '🔀 Branch'] },
      { type: 'cards', title: 'Aaj kya seekhenge? (Today’s agenda)', cols: 3, cards: [
        ['😵', '1. The problem', 'final_v2_FINAL.docx'], ['🌿', '2. What Git is', 'A time machine for files'], ['🐙', '3. Git vs GitHub', 'Laptop vs online'],
        ['📸', '4. Add & commit', 'Save a snapshot'], ['🔀', '5. Branch & merge', 'Work safely side by side'], ['☁️', '6. Why Salesforce needs it', 'Metadata is files']] },
      { type: 'compare', title: 'The problem without version control',
        left: { head: '😵 Without Git', kind: 'bad', items: ['<code>report_final_v2_FINAL_real.docx</code>', 'Two people edit the same file — one loses work', 'No idea who changed what, or why', 'Cannot go back to last week’s version'] },
        right: { head: '✅ With Git', kind: 'good', items: ['One file, full history inside Git', 'Everyone works on their own copy, then merges', 'Every change has a name, date and message', 'Go back to any saved version'] },
        hi: 'Git ek time machine hai — har save (commit) ki photo rakhta hai, aur aap kabhi bhi purani photo pe wapas ja sakte ho.' },
      { type: 'compare', title: 'Git vs GitHub',
        left: { head: '🌿 Git', items: ['A program on your laptop', 'Saves history in a hidden <code>.git</code> folder', 'Works offline', 'Commands: <code>git add</code>, <code>git commit</code>'] },
        right: { head: '🐙 GitHub', items: ['A website that stores Git projects online', 'Team shares one copy', 'Pull requests and reviews', 'Also: GitLab, Bitbucket, Azure Repos'] },
        note: 'Git = aapki diary. GitHub = diary ki online copy jo team dekh sakti hai. Aaj sirf Git — GitHub next class me.' },
      { type: 'image', title: 'How Git moves your work', src: 'assets/images/git-workflow.svg', alt: 'Working folder, staging area, local repository and remote',
        side: [['✏️', 'Working folder', 'You edit files'], ['📥', 'Staging area', '<code>git add</code> — ready to save'], ['📸', 'Local repo', '<code>git commit</code> — saved on laptop'], ['☁️', 'Remote', '<code>git push</code> — next class']] },
      { type: 'term', title: 'Start a project with Git', lines: '# make a folder and start Git in it\n$ mkdir my-first-repo\n$ cd my-first-repo\n$ git init -b main\nInitialized empty Git repository in .../my-first-repo/.git/\n$ git status\nOn branch main\nNo commits yet',
        side: [['📁', 'git init', 'Turns a folder into a Git project'], ['🔎', 'git status', 'What changed? Run it all the time']] },
      { type: 'term', title: 'Save a snapshot: add + commit', lines: '$ echo "# My first repo" > README.md\n$ git status\nUntracked files: README.md\n$ git add README.md\n$ git commit -m "Add README"\n[main (root-commit) 3f2a1c9] Add README\n$ git log --oneline\n3f2a1c9 (HEAD -> main) Add README',
        side: [['📥', 'git add', 'Put the change in the box'], ['📸', 'git commit -m', 'Seal the box with a message'], ['📜', 'git log --oneline', 'See all saved snapshots']],
        hi: 'add = packing counter pe rakhna. commit = packet seal karna, upar label (message) ke saath.' },
      { type: 'compare', title: 'Good commit messages',
        left: { head: '❌ Unclear', kind: 'bad', items: ['done', 'fix', 'changes', 'asdf'] },
        right: { head: '✅ Clear', kind: 'good', items: ['Add Delivery Rating field to Account', 'Fix discount rule for Gold customers', 'Remove unused InvoiceHelper class', 'Update README with setup steps'] },
        note: 'Message padh ke team ko samajh aana chahiye ki kya badla — bina file khole.' },
      { type: 'term', title: 'See what changed: git diff', lines: '$ git diff\n # My first repo\n+Salesforce DevOps practice\n$ git add .\n$ git commit -m "Describe the repo in README"',
        side: [['🔴', 'Lines starting with -', 'Removed'], ['🟢', 'Lines starting with +', 'Added'], ['🧺', 'git add .', 'Add every changed file']] },
      { type: 'flow', title: 'Branches: work without breaking main', cols: 4, steps: [
        ['main', 'The safe, working version'], ['git switch -c feature/x', 'Make your own branch'], ['Commit on the branch', 'main stays untouched'], ['git merge', 'Bring the work back to main']],
        en: 'A branch is a separate line of work. You can try things without risk, then merge when it is ready.',
        hi: 'Branch = alag raasta. main safe rehta hai, aap apni branch pe kaam karke baad me merge karte ho.' },
      { type: 'term', title: 'Branch and merge — live demo', lines: '$ git switch -c feature/contact-info\n$ echo "Contact: team@example.com" >> README.md\n$ git commit -am "Add contact info"\n$ git switch main\n$ git merge feature/contact-info\nFast-forward\n$ git log --oneline --graph' },
      { type: 'cards', title: 'Why Salesforce teams need Git', cols: 3, cards: [
        ['📄', 'Metadata is files', 'A field, a Flow and an Apex class are all text files'], ['👀', 'See every change', 'Who changed the discount rule, and when?'], ['↩️', 'Undo safely', 'Go back to the version that worked'],
        ['🤝', 'Team work', 'Admins and developers on one project'], ['✅', 'Checks before deploy', 'Review and test before Production'], ['🤖', 'Automation', 'Pipelines start from Git']] },
      { type: 'table', title: 'Commands to remember', head: ['Command', 'What it does', 'Roman Hindi'], rows: [
        ['<code>git init -b main</code>', 'Start Git in a folder', 'Git shuru karo'], ['<code>git status</code>', 'Show what changed', 'Kya badla?'], ['<code>git add .</code>', 'Stage all changes', 'Sab pack karo'],
        ['<code>git commit -m "msg"</code>', 'Save a snapshot', 'Seal karo'], ['<code>git log --oneline</code>', 'Show history', 'Purane commits dekho'], ['<code>git diff</code>', 'Show changed lines', 'Kaunsi line badli'],
        ['<code>git switch -c name</code>', 'New branch + switch', 'Nayi branch banao'], ['<code>git merge name</code>', 'Bring a branch into this one', 'Branches milao']] },
      { type: 'cards', title: 'Common mistakes', cols: 2, cards: [
        ['🙈', 'Forgot git add', 'Commit says “nothing to commit”. Run <code>git add</code> first.'], ['👤', 'No name or email set', 'Run the two <code>git config</code> commands from the lab.'],
        ['📂', 'Wrong folder', '“not a git repository”: <code>cd</code> into your project first.'], ['📝', 'Editor opens on commit', 'You forgot <code>-m "message"</code>. Close it, or add the message.']] },
      { type: 'recap', title: 'Quick recap — yaad rakho', items: [
        ['🌿', 'Git = time machine', 'Every commit is a saved snapshot'], ['🔁', 'add → commit', 'Pack, then seal with a message'], ['🔀', 'Branch → merge', 'Work safely, then bring it back'], ['🐙', 'GitHub', 'Online copy for the team — next class']],
        homework: ['What is the difference between Git and GitHub?', 'What does git add do? And git commit?', 'Why use a branch instead of working on main?', 'Make 3 commits in a new folder and show git log --oneline.'] },
      { type: 'title', kicker: 'Great job!', title: 'Questions?', sub: 'Git me doubt normal hai — poochte raho.', tags: ['Next class → Hands-on: project, GitHub & pull request'] }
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
      { type: 'title', kicker: 'Class 3 · Hands-on day', title: 'Project, Git & Pull Request', sub: 'Dev org → VS Code project → Git → PR · aaj sirf theory nahi — sab khud karke dekhenge', tags: ['☁️ Dev org', '💻 VS Code', '🐙 GitHub', '🔍 Pull request'] },
      { type: 'cards', title: 'Class objective', cols: 4, cards: [
        ['☁️', 'Developer org', 'Free Salesforce org'], ['💻', 'VS Code project', 'Project with manifest'], ['🌿', 'Git operations', 'add, commit, push, pull'], ['🔍', 'Pull request', 'Review, then merge']],
        en: 'Do the complete hands-on: use your Developer org, create a Salesforce project in VS Code, put it on GitHub and raise a pull request.',
        hi: 'Aaj complete practical karenge. Developer org use karenge, VS Code project banayenge, GitHub pe daalenge aur pull request raise karenge.' },
      { type: 'section', kicker: 'Part 1', title: 'Dev Org & VS Code Project', sub: 'Kitchen ready karo — project banao, org connect karo' },
      { type: 'image', title: 'Setup: VS Code + Salesforce Extension Pack', src: 'assets/images/vscode-extension-pack.jpg', alt: 'Salesforce Extension Pack in VS Code',
        side: [['1️⃣', 'Install VS Code', 'code.visualstudio.com'], ['2️⃣', 'Install Salesforce CLI', '<code>npm install --global @salesforce/cli</code>'], ['3️⃣', 'Extension Pack', 'Ctrl+Shift+X → “Salesforce Extension Pack”']] },
      { type: 'flow', title: 'Create a Salesforce project in VS Code', cols: 5, steps: [
        ['Ctrl+Shift+P', 'Opens the Command Palette'], ['Create Project with Manifest', 'Type “SFDX: Create Project with Manifest”'], ['Template', 'Standard'], ['Name', 'sf-devops-training'], ['Folder', 'Pick one → Create Project']],
        en: 'Command line option: <code>sf project generate --name sf-devops-training --manifest</code>',
        hi: 'VS Code me Command Palette open karke “Create Project with Manifest” select karo aur project create karo.' },
      { type: 'term', title: 'Connect VS Code to your org', lines: '# log in and make this the default org\n$ sf org login web --alias acme-dev --set-default\nSuccessfully authorized you@example.com\n# check it is connected\n$ sf org list',
        side: [['🔑', 'Or use the Command Palette', 'SFDX: Authorize an Org → Project Default'], ['🏷️', 'Alias = nickname', 'Type <code>acme-dev</code> instead of the long username'], ['🌐', 'Browser opens', 'Log in → Allow → back to VS Code']] },
      { type: 'image', title: 'Project structure — what is each file?', src: 'assets/images/vscode-project-structure.jpg', alt: 'Salesforce DX project folders',
        side: [['🍳', 'force-app', 'All your metadata — jahan khana banta hai'], ['🧾', 'manifest/package.xml', 'Order bill — kya pack karna hai'], ['🪪', 'sfdx-project.json', 'Project ka ID card'], ['🚫', '.gitignore', '“Packet me mat daalo” list']] },
      { type: 'section', kicker: 'Part 2', title: 'Put the Project on GitHub', sub: 'Laptop se online — team ke saath share karo' },
      { type: 'term', title: 'Connect your project to GitHub', lines: '# 1. On github.com: New repository → sf-devops-training\n#    (empty: no README)\n$ git init -b main\n$ git add .\n$ git commit -m "Initial project"\n$ git remote add origin https://github.com/<you>/sf-devops-training.git\n$ git push -u origin main',
        note: 'Pehle GitHub par <b>empty</b> repo banao (README ke bina), phir uska URL copy karke remote add karo.' },
      { type: 'flow', title: 'How Git moves your code — 4 places', cols: 4, steps: [
        ['Working folder', 'You edit files · khana ban raha hai'], ['Staging area', '<code>git add .</code> · packing counter'], ['Local repo', '<code>git commit -m</code> · packet sealed'], ['GitHub', '<code>git push</code> · delivered!']],
        note: '<code>git pull</code> = GitHub se latest code wapas laptop par. <code>git status</code> har waqt batata hai ki file kis jagah hai.' },
      { type: 'table', title: 'Daily Git commands', head: ['Command', 'What it does', 'Roman Hindi'], rows: [
        ['<code>git status</code>', 'Shows changed files', 'Kya change hua'], ['<code>git add .</code>', 'Stages all changes', 'Sab changes ready'], ['<code>git commit -m "msg"</code>', 'Creates a local commit', 'Laptop par save'],
        ['<code>git push</code>', 'Uploads to GitHub', 'Online bhejo'], ['<code>git pull</code>', 'Downloads the latest', 'Naya code lao'], ['<code>git log --oneline</code>', 'Shows history', 'Purane commits dekho']],
        note: 'Ye 6 commands roz use honge — inhe yaad kar lo!' },
      { type: 'table', title: 'Branch & fix commands', head: ['Command', 'What it does', 'Roman Hindi'], rows: [
        ['<code>git branch</code>', 'Shows branches', 'Kaunsi branches hain'], ['<code>git switch -c &lt;new&gt;</code>', 'Creates + switches', 'Nayi branch banao'], ['<code>git switch &lt;branch&gt;</code>', 'Switches branch', 'Doosri branch par jao'],
        ['<code>git merge &lt;branch&gt;</code>', 'Merges branches', 'Do branches milao'], ['<code>git cherry-pick &lt;id&gt;</code>', 'Copies one commit', 'Ek hi commit uthao'], ['<code>git revert &lt;id&gt;</code>', 'Undoes a commit safely', 'Galti safely undo']],
        note: '&lt;id&gt; = commit ka short code, jo <code>git log --oneline</code> me dikhta hai (jaise 3f2a1c9). Older guides use <code>git checkout -b</code> — same thing.' },
      { type: 'section', kicker: 'Part 3', title: 'Pull Request & Daily Workflow', sub: 'Merge se pehle code review — quality check' },
      { type: 'flow', title: 'What is a pull request (PR)?', cols: 5, steps: [
        ['Feature branch', 'Developer ka kaam'], ['Raise PR', '“Please review karo”'], ['Review', 'Lead checks the code'], ['Approve', 'Sab sahi hai'], ['Merge to main', 'Code main me aa gaya']],
        en: 'A pull request asks for a review before one branch is merged into another.',
        hi: 'Pull Request code review ke liye raise kiya jata hai. Approve hone ke baad merge hota hai.',
        note: 'Swiggy: rider ko dene se pehle manager packet check karta hai — galat item ho to wapas kitchen.' },
      { type: 'term', title: 'Raise a PR on GitHub — step by step', lines: '$ git switch -c feature/readme\n# make changes, then\n$ git add .\n$ git commit -m "Describe the project in README"\n$ git push -u origin feature/readme',
        side: [['1', 'On GitHub', 'Click “Compare & pull request”'], ['2', 'Base: main ← compare: feature/readme', 'Clear title + what you changed'], ['3', 'Review → merge', '“Merge pull request” → delete branch']] },
      { type: 'flow', title: 'Real-time workflow — a developer’s day', cols: 4, steps: [
        ['Requirement', 'Jira story'], ['Branch', '<code>git switch -c</code>'], ['Development', 'VS Code / org'], ['Commit', 'add + commit'], ['Push', '<code>git push</code>'], ['Pull request', 'On GitHub'], ['Review', 'Lead checks'], ['Merge', 'Into main']],
        hi: 'Ye developer ka daily project workflow hota hai.' },
      { type: 'cards', title: 'Common mistakes — avoid these', cols: 3, cards: [
        ['🚫', 'Pushing directly to main', 'Work in a feature branch and raise a PR.'], ['⬇️', 'Forgetting git pull', 'Pull before you start work — avoids conflicts.'], ['💬', 'Message “done” / “fix”', 'Write what changed: “Add Amount field to Invoice”.'],
        ['⛔', 'Push rejected (fetch first)', 'Someone pushed before you: <code>git pull</code>, then <code>git push</code>.'], ['⚔️', 'Merge conflict', 'Open the file in VS Code, keep the right lines, then add + commit.'], ['🔑', 'Password rejected', 'GitHub needs a browser login or a token, not your account password.']],
        note: 'Merge conflict se daro mat — matlab bas itna hai ki do logon ne same line badli hai.' },
      { type: 'recap', title: 'Recap & homework', items: [
        ['💻', 'Project with manifest', 'force-app + package.xml ready'], ['🔁', 'add → commit → push → pull', 'Daily Git cycle'], ['🔀', 'Branch, merge, cherry-pick, revert', 'Team me safe kaam'], ['🔍', 'Pull request = review gate', 'Approve ke baad merge']],
        homework: ['Create a new GitHub repository.', 'Create a Salesforce project and push it.', 'Make one change, commit and push it.', 'Bonus: raise and merge one pull request.'] },
      { type: 'title', kicker: 'Great job today!', title: 'Questions?', sub: 'Git me doubt normal hai — poochte raho.', tags: ['Next class → Salesforce metadata & package.xml in depth'] }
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

  // ===================== CLASSES 4–30 (coming in batches) =====================
  { id: 4, part: 'Part A · Foundations', title: 'Metadata & package.xml in Depth', topics: 'Metadata types, source vs metadata format, writing package.xml, what can and cannot be deployed' },
  { id: 5, part: 'Part A · Foundations', title: 'Environments, Sandboxes & Change Sets', topics: 'Sandbox strategy, deployment connections, outbound and inbound Change Sets, their limits' },
  { id: 6, part: 'Part A · Foundations', title: 'Workbench & ANT Migration Tool', topics: 'Retrieve and deploy with Workbench, build.xml and ANT, why teams moved to the CLI' },
  { id: 7, part: 'Part B · Salesforce CLI', title: 'Generate, Deploy & Retrieve with the CLI', topics: 'sf schema/apex/lightning generate, deploy, retrieve, folders' },
  { id: 8, part: 'Part B · Salesforce CLI', title: 'Deploy Safely: Validate, Test & Quick Deploy', topics: 'Preview, dry run, test levels, quick deploy, destructive changes' },
  { id: 9, part: 'Part B · Salesforce CLI', title: 'Apex, Flows & Test Classes for DevOps', topics: 'What admins and DevOps need to know about Apex, Flows and 75% coverage' },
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
