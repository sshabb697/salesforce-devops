/**
 * Classes 6–9: metadata & package.xml, sandboxes & Change Sets, Workbench & ANT, deploying safely.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);
  const D = 'force-app/main/default';

  const deliveryXml = `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Delivery_Order__c</members>
        <name>CustomObject</name>
    </types>
    <types>
        <members>Delivery_Order__c.Delivery_Date__c</members>
        <members>Delivery_Order__c.Delivery_Fee__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>Delivery_Order__c.Fee_Not_Negative</members>
        <name>ValidationRule</name>
    </types>
    <types>
        <members>Delivery_Order__c-Delivery Order Layout</members>
        <name>Layout</name>
    </types>
    <version>62.0</version>
</Package>`;

  // ===================== CLASS 6 =====================
  set(6, {
    mins: 120,
    topics: 'Metadata types and exact names, package.xml rules and wildcards, source vs metadata format, profiles, what cannot be deployed',
    slides: [
      { type: 'title', kicker: 'Class 6 · Metadata in depth', title: 'Metadata & package.xml', sub: 'Har cheez ka ek type aur ek exact naam hai — naam sahi, to deploy sahi', tags: ['🧱 Types', '🧾 package.xml', '🔄 Source vs metadata format'] },
      { type: 'cards', title: 'Aaj kya seekhenge? (Today’s agenda)', cols: 3, cards: [
        ['🧱', 'Metadata types', 'CustomObject, ApexClass, Layout…'], ['🔤', 'Exact names', 'Type:Name, parent.child, layouts with spaces'], ['🧾', 'package.xml rules', 'types, members, *, version'],
        ['🔄', 'Two file formats', 'Source format vs metadata format'], ['⚠️', 'Gotchas', 'Profiles, standard objects, folders'], ['🚫', 'What cannot move', 'And what needs manual steps']],
        hi: 'Class 4 aur 5 me commands chalayi. Aaj samjhenge ki andar kya ho raha hai — taaki error aaye to khud fix kar sako.' },
      { type: 'compare', title: 'Quick reminder: metadata vs data',
        left: { head: '🧱 Metadata (deploy moves it)', kind: 'good', items: ['The <b>shape</b> of the org', 'Objects, fields, layouts, Apex, flows', 'Lives in files in <code>force-app</code>', 'Saved in Git'] },
        right: { head: '📄 Data (deploy does NOT move it)', items: ['The <b>records</b> in the org', 'Accounts, contacts, Delivery Orders', 'Moved with data tools (Class 11)', 'Not in Git'] },
        note: 'Restaurant ka menu card = metadata. Aaj ke orders = data.' },

      { type: 'section', kicker: 'Part 1', title: 'Metadata Types & Exact Names', sub: 'Salesforce ko har cheez ka type aur poora naam chahiye' },
      { type: 'table', title: 'The types you will use most', head: ['Type (exact spelling)', 'What it is', 'Folder in force-app/main/default', 'Example member'], rows: [
        ['<code>CustomObject</code>', 'Object', '<code>objects/</code>', '<code>Delivery_Order__c</code>'], ['<code>CustomField</code>', 'Field', '<code>objects/X/fields/</code>', '<code>Account.Delivery_Rating__c</code>'],
        ['<code>ValidationRule</code>', 'Validation rule', '<code>objects/X/validationRules/</code>', '<code>Delivery_Order__c.Fee_Not_Negative</code>'], ['<code>Layout</code>', 'Page layout', '<code>layouts/</code>', '<code>Account-Account Layout</code>'],
        ['<code>ApexClass</code>', 'Apex class', '<code>classes/</code>', '<code>InitiativeService</code>'], ['<code>ApexTrigger</code>', 'Trigger', '<code>triggers/</code>', '<code>InitiativeTrigger</code>'],
        ['<code>Flow</code>', 'Flow', '<code>flows/</code>', '<code>Order_Approval</code>'], ['<code>PermissionSet</code>', 'Permission set', '<code>permissionsets/</code>', '<code>Initiative_User</code>'],
        ['<code>LightningComponentBundle</code>', 'LWC', '<code>lwc/</code>', '<code>initiativeCard</code>']] },
      { type: 'flow', title: 'Parent and child types', cols: 4, steps: [
        ['CustomObject', 'The parent'], ['CustomField', '<code>Object.Field__c</code>'], ['ValidationRule', '<code>Object.RuleName</code>'], ['ListView, RecordType…', '<code>Object.Name</code> too']],
        en: 'A child’s name is <b>Parent.Child</b> with a dot: <code>Delivery_Order__c.Delivery_Fee__c</code>. A layout is different: <b>Object-Layout Name</b> with a dash, and it can contain spaces.',
        hi: 'Field akela nahi rehta — wo kisi object ka hai. Isliye naam me object ka naam pehle, phir dot, phir field.' },
      { type: 'term', title: 'Never guess a name — ask the org', lines: '$ sf org list metadata --metadata-type ValidationRule\nFull Name: Delivery_Order__c.Fee_Not_Negative\n$ sf org list metadata --metadata-type Layout\nFull Name: Delivery_Order__c-Delivery Order Layout\n# folder-based types need the folder\n$ sf org list metadata --metadata-type Report --folder unfiled$public\n# spaces? put the whole thing in quotes\n$ sf project retrieve start --metadata "Layout:Delivery_Order__c-Delivery Order Layout"',
        note: '<b>Full Name</b> column ko copy-paste karo. Typing se galti hoti hai.' },

      { type: 'section', kicker: 'Part 2', title: 'package.xml in Depth', sub: 'Order bill — kya pack karna hai, kitna, kaunsa version' },
      { type: 'image', title: 'package.xml = the order bill', src: 'assets/images/package-xml-bill.svg', alt: 'package.xml compared to a food order bill',
        side: [['📦', '&lt;types&gt;', 'One block per type'], ['🍛', '&lt;members&gt;', 'Each item you want'], ['🏷️', '&lt;name&gt;', 'The exact type name'], ['🔢', '&lt;version&gt;', 'API version, e.g. 62.0']] },
      { type: 'term', title: 'Reading a package.xml', lines: '<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n    <types>\n        <members>Delivery_Order__c</members>\n        <name>CustomObject</name>\n    </types>\n    <types>\n        <members>Delivery_Order__c.Delivery_Fee__c</members>\n        <members>Delivery_Order__c.Delivery_Date__c</members>\n        <name>CustomField</name>\n    </types>\n    <types>\n        <members>*</members>\n        <name>ApexClass</name>\n    </types>\n    <version>62.0</version>\n</Package>',
        note: '<code>*</code> = is type ke sab items. Ek <code>&lt;types&gt;</code> block me kai <code>&lt;members&gt;</code> ho sakte hain.' },
      { type: 'table', title: 'Wildcard * — where it works and where it does not', head: ['Type', '* works?', 'What to do'], rows: [
        ['ApexClass, ApexTrigger, Flow, LWC, PermissionSet', '✅ Yes', 'Gets all of them'], ['CustomObject', '⚠️ Custom only', 'Name standard objects: <code>Account</code>, <code>Case</code>'],
        ['Report, Dashboard, EmailTemplate, Document', '❌ No (folders)', 'Name each: <code>FolderName/ReportName</code>'], ['Profile', '⚠️ Careful', 'Only permissions for items in the same package come back'],
        ['Standard fields', '❌ No', 'Name them: <code>Account.Industry</code>']] },
      { type: 'term', title: 'Four ways to get a package.xml', lines: '# 1. write it by hand (today’s lab)\n# 2. from the files you already have\n$ sf project generate manifest --source-dir force-app --output-dir manifest --name from-source\n# 3. from chosen types\n$ sf project generate manifest --metadata ApexClass --metadata CustomObject:Delivery_Order__c\n# 4. from the whole org (big!)\n$ sf project generate manifest --from-org acme-dev --output-dir manifest --name full-org',
        note: 'Real projects me har release ka apna manifest hota hai: <code>manifest/release-1.xml</code>.' },

      { type: 'section', kicker: 'Part 3', title: 'Source Format vs Metadata Format', sub: 'Ek hi cheez, do tarah ki files' },
      { type: 'compare', title: 'Same object, two formats',
        left: { head: '📂 Source format (sf CLI, Git)', kind: 'good', items: ['<code>force-app/main/default/…</code>', 'An object is a <b>folder</b>: one file per field', '<code>Delivery_Fee__c.field-meta.xml</code>', 'Small files → easy Git diffs and merges'] },
        right: { head: '🗜️ Metadata format (Metadata API)', items: ['Used by Workbench, ANT, Change Sets', 'An object is <b>one big file</b>', '<code>objects/Delivery_Order__c.object</code>', 'Needs <code>package.xml</code> in the same zip'] },
        hi: 'Source format = tiffin ke alag alag dabbe. Metadata format = sab ek bade dabbe me. Git ko alag dabbe pasand hain.' },
      { type: 'term', title: 'Convert between the two', lines: '# source → metadata format (for Workbench / ANT)\n$ sf project convert source --root-dir force-app --output-dir mdapi-out\nmdapi-out/\n  package.xml\n  objects/Delivery_Order__c.object   ← one file, all fields inside\n  classes/InitiativeService.cls\n# metadata → source format (from an old project)\n$ sf project convert mdapi --root-dir mdapi-out --output-dir force-app-copy',
        note: 'Class 8 me Workbench aur ANT isi metadata format ke zip ke saath kaam karenge.' },

      { type: 'section', kicker: 'Part 4', title: 'Gotchas from Real Projects', sub: 'Ye galtiyan sab karte hain — aap mat karna' },
      { type: 'image', title: 'Profiles are tricky — prefer permission sets', src: 'assets/images/sf-permsets-vs-profiles.jpg', alt: 'Permission sets vs profiles',
        side: [['🧩', 'Profile retrieve', 'Brings only permissions for items in the same package.xml'], ['💥', 'Profile deploy', 'Can overwrite access in the target org'], ['✅', 'Team rule', 'Give access with permission sets; keep profiles small']] },
      { type: 'image', title: 'Bring the dependencies', src: 'assets/images/sf-dependencies.jpg', alt: 'An object with its dependent fields, layout, permission set, tests and flow',
        side: [['🔗', 'Field needs its object', 'Object must exist first, or deploy together'], ['📐', 'Layout needs its fields', 'Missing field → layout fails'], ['🧪', 'Class needs its test', 'Production checks coverage']] },
      { type: 'cards', title: 'What deploy cannot (or should not) move', cols: 3, cards: [
        ['📄', 'Data and users', 'Records, users and passwords are not metadata'], ['🗺️', 'Some Setup items', 'Not everything is in the Metadata API — check the Metadata Coverage Report'], ['🔑', 'Secrets', 'Passwords in Named Credentials, connected app secrets: set them per org'],
        ['🗑️', 'Deletes', 'Removing a file does not delete it in the org — use destructiveChanges (Class 9)'], ['💤', 'Activation', 'Some items arrive inactive, such as flows in Production'], ['📝', 'Manual steps', 'Keep a pre/post deployment checklist for the rest']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔍', 'Entity of type \'ValidationRule\' named \'…\' cannot be found', 'Name is wrong or not in that org. Copy it from <code>sf org list metadata</code>.'], ['❓', 'X is not a valid metadata type', 'Spelling of the type: <code>CustomObject</code>, not <code>CustomObjects</code>.'],
        ['🧩', 'Field … does not exist / Invalid field in layout', 'A dependency is missing. Add the field, or deploy it first.'], ['🗜️', 'No package.xml found', 'A metadata-format zip needs package.xml at the top.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧱', 'Type:Name', 'Exact type, exact full name — copy from the org'], ['🧾', 'package.xml', 'types → members + name, then version'], ['🔄', 'Two formats', 'Source for Git; metadata for Workbench/ANT/Change Sets'], ['⚠️', 'Gotchas', 'Wildcards, standard objects, profiles, dependencies']],
        homework: ['Write a package.xml with 2 classes, 1 object and its layout.', 'Why does <code>*</code> not bring Account?', 'Name 3 things a deploy cannot move.', 'Interview: what is the difference between source and metadata format?'] },
      { type: 'title', kicker: 'Well done!', title: 'Questions?', sub: 'Naam sahi = aadha deployment sahi.', tags: ['Next class → Environments, sandboxes & Change Sets'] }
    ],
    lab: {
      title: 'Write package.xml by hand and see both formats', time: 70,
      goal: 'Add a validation rule by clicks, find exact metadata names, write a package.xml yourself, retrieve with it, and convert your project to metadata format.',
      before: ['Class 4 done: the <b>Delivery Order</b> object with <b>Delivery Fee</b> and <b>Delivery Date</b> is in acme-dev.', 'The <code>sf-devops-training</code> project open in VS Code, with a terminal in that folder.'],
      steps: [
        { t: 'Start a branch', cmd: 'git switch main\ngit pull\ngit switch -c feature/package-xml', see: 'The bottom bar shows <b>feature/package-xml</b>.' },
        { t: 'Add a validation rule by clicks', do: 'Open Object Manager. Click <b>Delivery Order → Validation Rules → New</b>. Rule Name: <b>Fee_Not_Negative</b>. Formula: <code>Delivery_Fee__c &lt; 0</code>. Error Message: <b>Delivery fee cannot be negative</b>. Click <b>Save</b>.', cmd: 'sf org open --path lightning/setup/ObjectManager/home',
          see: 'Fee_Not_Negative in the Validation Rules list, Active.', fix: [['Field Delivery_Fee__c does not exist', 'Click <b>Insert Field</b> and pick Delivery Charge (its API name is still Delivery_Fee__c).']] },
        { t: 'Find the exact names', do: 'Ask the org for the full names. Copy them into a notepad.', cmd: 'sf org list metadata --metadata-type ValidationRule\nsf org list metadata --metadata-type Layout',
          see: '<code>Delivery_Order__c.Fee_Not_Negative</code> and <code>Delivery_Order__c-Delivery Order Layout</code> in the Full Name column.', fix: [['The layout has another name', 'Use the name you see, in the next step too.']] },
        { t: 'Write a package.xml by hand', do: 'In Explorer, right-click <code>manifest</code> → <b>New File</b> → <code>delivery.xml</code>. Paste this and save. Check each name against your notepad.', cmd: deliveryXml,
          see: 'A new file <code>manifest/delivery.xml</code> with 4 <code>&lt;types&gt;</code> blocks.' },
        { t: 'Retrieve with your package.xml', cmd: 'sf project retrieve start --manifest manifest/delivery.xml',
          see: 'A table that includes <code>validationRules/Fee_Not_Negative.validationRule-meta.xml</code> and <code>layouts/Delivery_Order__c-Delivery Order Layout.layout-meta.xml</code>.' },
        { t: 'Read the new files', do: 'Open <code>objects/Delivery_Order__c/validationRules/Fee_Not_Negative.validationRule-meta.xml</code>. Find the formula and the error message. Then open the layout file and find <code>Delivery_Fee__c</code>.', see: 'Your clicks are now XML: <code>&lt;errorConditionFormula&gt;Delivery_Fee__c &amp;lt; 0&lt;/errorConditionFormula&gt;</code>.' },
        { t: 'Make a mistake on purpose', do: 'In <code>delivery.xml</code>, change <code>Fee_Not_Negative</code> to <code>Fee_Not_Negativ</code>, save, and retrieve again.', cmd: 'sf project retrieve start --manifest manifest/delivery.xml',
          see: 'A warning like <b>Entity of type ValidationRule named Delivery_Order__c.Fee_Not_Negativ cannot be found</b>. Now fix the name back and save.' },
        { t: 'Generate a manifest from your files', cmd: 'sf project generate manifest --source-dir force-app --output-dir manifest --name from-source',
          see: '<code>manifest/from-source.xml</code> listing everything in your project, including CustomObject, CustomField, Layout and ValidationRule.' },
        { t: 'Convert to metadata format', cmd: 'sf project convert source --root-dir force-app --output-dir mdapi-out',
          see: 'A new folder <code>mdapi-out</code> with its own <code>package.xml</code>, and <code>objects/Delivery_Order__c.object</code> as <b>one</b> file.' },
        { t: 'Compare the two formats', do: 'Open <code>mdapi-out/objects/Delivery_Order__c.object</code>. Press <b>Ctrl+F</b> and search <code>&lt;fields&gt;</code>. Then look at <code>force-app/main/default/objects/Delivery_Order__c/fields</code>.', see: 'The same fields: inside one big file in metadata format, one file each in source format.' },
        { t: 'Keep generated files out of Git', do: 'Open <code>.gitignore</code>, add this line at the end and save.', cmd: 'mdapi-out/', see: 'In the Source Control panel, the <code>mdapi-out</code> files disappear from the changes list.' },
        { t: 'Change the rule and deploy only it', do: 'In <code>Fee_Not_Negative.validationRule-meta.xml</code>, change the error message to <b>Delivery fee must be 0 or more</b>. Save and deploy just this rule.', cmd: 'sf project deploy start --metadata ValidationRule:Delivery_Order__c.Fee_Not_Negative',
          see: 'One row deployed. In Setup, the rule shows the new message.' },
        { t: 'Commit and push', cmd: 'git add .\ngit commit -m "Add validation rule, delivery manifest and layout"\ngit push -u origin feature/package-xml', see: 'The branch on GitHub. Open a pull request, review <b>Files changed</b>, and merge it.' }
      ],
      finish: 'You can find any exact metadata name, write a package.xml yourself, and you have seen the same object in both file formats.',
      challenge: 'Add a <code>&lt;types&gt;</code> block for <code>CustomObject</code> with member <b>Account</b> to a new manifest and retrieve it. How many fields does <code>Account.object-meta.xml</code> bring back compared with the fields folder?'
    }
  });

  // ===================== CLASS 7 =====================
  set(7, {
    mins: 120,
    topics: 'Sandbox types and refresh, Dev → QA → UAT → Prod, deployment connections, outbound and inbound Change Sets, limits, a two-org practice',
    slides: [
      { type: 'title', kicker: 'Class 7 · Environments', title: 'Sandboxes & Change Sets', sub: 'Kitchen kahan hai, aur khana ek kitchen se doosre tak kaise jaata hai', tags: ['🧪 Sandboxes', '🚚 Change Sets', '🔗 Deployment connections'] },
      { type: 'cards', title: 'Aaj kya seekhenge? (Today’s agenda)', cols: 3, cards: [
        ['🏢', 'Environments', 'Dev, QA, UAT, Production'], ['🧪', 'Sandbox types', 'Developer, Dev Pro, Partial, Full'], ['🔄', 'Refresh', 'What happens and when'],
        ['🔗', 'Deployment connection', 'Who may send to whom'], ['🚚', 'Change Sets', 'Outbound → upload → inbound → deploy'], ['⚖️', 'Limits', 'Why teams move to Git and pipelines']],
        hi: 'Bahut companies aaj bhi Change Sets use karti hain. Interview aur job dono me ye aana chahiye.' },

      { type: 'section', kicker: 'Part 1', title: 'Environments & Sandboxes', sub: 'Production ko kabhi seedha mat chhuo' },
      { type: 'image', title: 'Sandboxes = kitchens of different sizes', src: 'assets/images/sandbox-kitchen.svg', alt: 'Sandbox types explained as kitchen sizes',
        note: 'Sandbox = Production ki copy, testing ke liye. Production = asli restaurant jahan customer khana kha raha hai.' },
      { type: 'table', title: 'The four sandbox types', head: ['Type', 'What it copies', 'Data storage', 'Refresh every', 'Best for'], rows: [
        ['Developer', 'Metadata only', '200 MB', '1 day', 'One developer building'], ['Developer Pro', 'Metadata only', '1 GB', '1 day', 'Bigger builds, QA'],
        ['Partial Copy', 'Metadata + sample data (template)', '5 GB', '5 days', 'QA and testing'], ['Full', 'Metadata + all data', 'Same as Production', '29 days', 'UAT, staging, performance']],
        note: 'Kitne sandboxes milenge ye edition aur licence par depend karta hai — Setup → Sandboxes me dekho.' },
      { type: 'flow', title: 'A typical path to Production', cols: 4, steps: [
        ['🧑‍💻 Dev sandboxes', 'Developer / Dev Pro — build'], ['🧪 QA', 'Dev Pro / Partial — testers'], ['👔 UAT', 'Partial / Full — business users'], ['🏭 Production', 'Real users, real data']],
        hi: 'Har step ek checkpoint hai. Bug jitna pehle pakdo, utna sasta.' },
      { type: 'cards', title: 'Sandbox facts you must know', cols: 3, cards: [
        ['🔐', 'Login', '<b>test.salesforce.com</b>, or the sandbox’s My Domain URL'], ['👤', 'Username', 'Gets a suffix: <code>ravi@acme.com.qa</code>'], ['✉️', 'Emails', 'User emails get <code>.invalid</code> so customers are not emailed'],
        ['♻️', 'Refresh', 'Replaces everything in the sandbox — commit your work first!'], ['📅', 'Refresh limits', 'Developer: daily · Full: every 29 days'], ['🧪', 'CLI', '<code>sf org login web --instance-url https://test.salesforce.com</code>']] },

      { type: 'section', kicker: 'Part 2', title: 'Change Sets Step by Step', sub: 'Salesforce ka built-in delivery system — sirf clicks' },
      { type: 'flow', title: 'The Change Set journey', cols: 6, steps: [
        ['1. Connection', 'Target allows inbound'], ['2. Outbound', 'Create in source'], ['3. Add', 'Components + dependencies'], ['4. Upload', 'Send to target'], ['5. Validate', 'In target, with tests'], ['6. Deploy', 'Or Quick Deploy']],
        en: 'Change Sets only work between orgs connected to the same Production org: Production and its sandboxes.',
        hi: 'Sirf ek hi company ke orgs ke beech. Free Developer org me Change Sets nahi milte — isliye lab me CLI track bhi hai.' },
      { type: 'compare', title: 'Outbound vs inbound',
        left: { head: '📤 Outbound (in the source org)', items: ['Setup → <b>Outbound Change Sets</b>', 'New → name + description', 'Add components → View/Add Dependencies', 'Upload → choose the target'] },
        right: { head: '📥 Inbound (in the target org)', kind: 'good', items: ['Setup → <b>Inbound Change Sets</b>', 'Can take a few minutes to arrive', '<b>Validate</b> first, choose a test option', '<b>Deploy</b>, then check Deployment Status'] } },
      { type: 'cards', title: 'Deployment connection — permission to deliver', cols: 3, cards: [
        ['🎯', 'Set in the TARGET org', 'Setup → Deployment Settings'], ['✏️', 'Edit the source org row', 'Tick <b>Allow Inbound Changes</b> → Save'], ['➡️', 'One direction', 'QA → UAT allowed does not mean UAT → QA']],
        note: 'Jis restaurant me khana pahunchna hai, wahi gate kholta hai.' },
      { type: 'image', title: 'Do not forget the dependencies', src: 'assets/images/sf-dependencies.jpg', alt: 'Object with its dependent components',
        side: [['🔗', 'View/Add Dependencies', 'Shows what your components need'], ['📐', 'Layouts, permission sets', 'Often forgotten'], ['❌', 'Missing one?', 'The deploy fails in the target']] },
      { type: 'table', title: 'Test options when you deploy', head: ['Option', 'What runs', 'When'], rows: [
        ['Default', 'Production: local tests if Apex is included. Sandbox: none', 'Most of the time'], ['Run local tests', 'All tests except managed packages', 'Production releases'],
        ['Run all tests', 'Every test, managed too', 'Rarely: slow'], ['Run specified tests', 'Only the tests you name; each class needs 75%', 'Small, quick releases']],
        note: 'Production me Apex hai to 75% coverage chahiye, aur saare tests pass hone chahiye.' },
      { type: 'compare', title: 'Change Sets: good and bad',
        left: { head: '👍 Good', kind: 'good', items: ['No tools to install', 'Admins already know clicks', 'Validate + Quick Deploy', 'History in Deployment Status'] },
        right: { head: '👎 Limits', kind: 'bad', items: ['Only related orgs, no Developer orgs', 'Cannot delete components', 'Max 10,000 files; locked after upload (clone it)', 'No Git history, no automation, no easy rollback'] } },
      { type: 'table', title: 'Change Sets vs CLI + Git', head: ['', 'Change Sets', 'CLI + Git'], rows: [
        ['Who', 'Admins, clicks', 'Developers and pipelines'], ['Repeat for next org', 'Build again or clone', 'Same command, new <code>--target-org</code>'],
        ['History', 'Only in the org', 'Every change in Git'], ['Deletes', '❌ Manual', '✅ destructiveChanges'], ['Any two orgs', '❌ Related only', '✅ Yes']] },

      { type: 'section', kicker: 'Part 3', title: 'Real Project Tips', sub: 'Jo kitaab me nahi likha' },
      { type: 'cards', title: 'How teams use Change Sets well', cols: 3, cards: [
        ['🏷️', 'Clear names', '<code>REL-1.2 Delivery Order</code> + a description'], ['📋', 'Component list', 'Keep a sheet of what goes in, and why'], ['✅', 'Validate early', 'Validate days before, Quick Deploy in the release window'],
        ['🕘', 'Quiet hours', 'Deploy when users are not busy'], ['🧾', 'Manual steps', 'Write the pre and post steps down'], ['🌿', 'Still use Git', 'Retrieve and commit, so you have history']] },
      { type: 'cards', title: 'Common Change Set errors', cols: 3, cards: [
        ['🚫', 'Target not in the upload list', 'The target has not allowed inbound changes from you'], ['⏳', 'Inbound list is empty', 'Wait a few minutes after upload, then refresh'], ['🔗', 'Dependent component missing', 'Clone the change set, add it, upload again'],
        ['🧪', 'Code coverage below 75%', 'Add or fix tests in the source, upload again'], ['🔒', 'Cannot edit an uploaded set', 'Clone it'], ['❓', 'Component type not listed', 'Not supported by Change Sets: do it by hand or with the CLI']] },
      { type: 'flow', title: 'No sandbox? Today’s lab does the same move with the CLI', cols: 4, steps: [
        ['acme-dev', 'Your first Developer org'], ['manifest/delivery.xml', 'The “change set” list'], ['--dry-run', 'Like Validate'], ['acme-prod', 'Your second Developer org']],
        hi: 'Logic same hai: kya bhejna hai (list), pehle check (validate), phir deploy.' },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧪', '4 sandbox types', 'Developer, Dev Pro, Partial, Full'], ['🔗', 'Target allows inbound', 'Deployment Settings'], ['🚚', 'Outbound → inbound', 'Add dependencies, validate, deploy'], ['⚖️', 'Limits', 'No deletes, related orgs only, no Git']],
        homework: ['Which sandbox would you pick for UAT, and why?', 'Why can a Developer org not use Change Sets?', 'What do you do when you forgot a field in an uploaded change set?', 'Interview: Change Sets vs CLI — when would you use each?'] },
      { type: 'title', kicker: 'Great!', title: 'Questions?', sub: 'Change Sets samajh gaye — ab dekhte hain Workbench aur ANT.', tags: ['Next class → Workbench & ANT Migration Tool'] }
    ],
    lab: {
      title: 'Move Delivery Order from one org to another', time: 70,
      goal: 'Plan a release, then move the Delivery Order object to a second org: with a Change Set if you have sandboxes, or with the CLI between two Developer orgs.',
      before: ['Class 6 done: <code>manifest/delivery.xml</code> in your project.', '<b>Two tracks.</b> Sandbox track: you have access to a company Production org and its sandboxes. CLI track: everyone else. Do the steps for your track and skip the others.', 'CLI track: a second Developer org (sign up again at developer.salesforce.com/signup with a new username).'],
      steps: [
        { t: 'Plan the release', do: 'Write a short plan in a new file <code>RELEASES.md</code>: release name <b>REL-1 Delivery Order</b>, the components (object, 2 fields, validation rule, layout), source org, target org.', see: 'A list of 5 components. This list is what goes in a Change Set or a manifest.' },
        { t: 'Check dependencies', do: 'In acme-dev Setup, open <b>Delivery Order → Fields & Relationships → Delivery Charge</b> and click <b>Where is this used?</b>', cmd: 'sf org open --path lightning/setup/ObjectManager/home', see: 'The validation rule and the layout use the field. They must travel together.' },
        { t: 'Connect the second org', do: 'CLI track: log in to your second Developer org. Sandbox track: log in to your target sandbox (add <code>--instance-url https://test.salesforce.com</code>). Do <b>not</b> make it the default.', cmd: 'sf org login web --alias acme-prod\nsf org list',
          see: 'Two orgs in the list. acme-dev still has the default marker.', fix: [['acme-prod became the default', 'Run <code>sf config set target-org=acme-dev</code>.']] },
        { t: 'Prove the target is empty', cmd: 'sf org list metadata --metadata-type CustomObject --target-org acme-prod', see: 'No <code>Delivery_Order__c</code> in the list.' },
        { t: '[Sandbox track] Allow inbound changes', do: 'In the <b>target</b> org: Setup → <b>Deployment Settings</b> → <b>Edit</b> next to the source org → tick <b>Allow Inbound Changes</b> → <b>Save</b>.', see: 'The arrow from the source to this org is shown as allowed.' },
        { t: '[Sandbox track] Create the outbound change set', do: 'In the <b>source</b> org: Setup → <b>Outbound Change Sets</b> → <b>New</b>. Name: <b>REL-1 Delivery Order</b>. Save. Click <b>Add</b> and add the object, the 2 fields, the validation rule and the layout. Then click <b>View/Add Dependencies</b>.', see: '5 components in the change set, and a list of dependencies to review.' },
        { t: '[Sandbox track] Upload', do: 'Click <b>Upload</b>, pick the target org, and click <b>Upload</b>.', see: 'Status “Upload completed” and an email from Salesforce.', fix: [['Target org not listed', 'Do the “Allow inbound changes” step in the target first.']] },
        { t: '[Sandbox track] Validate and deploy', do: 'In the <b>target</b>: Setup → <b>Inbound Change Sets</b> → REL-1 → <b>Validate</b> (Default tests). When it succeeds, click <b>Deploy</b> (or <b>Quick Deploy</b> from Deployment Status).', see: 'Setup → Deployment Status shows <b>Succeeded</b>.', fix: [['Not in the inbound list yet', 'Wait 5–10 minutes and refresh.']] },
        { t: '[CLI track] Validate with a dry run', do: 'Like Validate in a Change Set: checks everything, saves nothing.', cmd: 'sf project deploy start --manifest manifest/delivery.xml --target-org acme-prod --dry-run',
          see: '<b>Status: Succeeded</b> and “Dry-run complete”. The target still has no Delivery Order.', fix: [['Layout fails: field does not exist', 'The fields must be in the same deploy. Check <code>delivery.xml</code> lists both fields.']] },
        { t: '[CLI track] Deploy', cmd: 'sf project deploy start --manifest manifest/delivery.xml --target-org acme-prod', see: '<b>Status: Succeeded</b> with 5 components.' },
        { t: 'Verify in the target org', cmd: 'sf org list metadata --metadata-type CustomObject --target-org acme-prod\nsf org open --target-org acme-prod --path lightning/setup/DeployStatus/home',
          see: '<code>Delivery_Order__c</code> in the list, and your deployment in <b>Deployment Status</b>.' },
        { t: 'Record the release in Git', do: 'Add the date, target, result and any manual steps to <code>RELEASES.md</code>.', cmd: 'git switch main\ngit pull\ngit switch -c release/rel-1\ngit add RELEASES.md\ngit commit -m "Record REL-1 Delivery Order release"\ngit push -u origin release/rel-1', see: 'Your release notes on GitHub. Merge them with a pull request.' }
      ],
      finish: 'You planned a release, checked its dependencies and moved it to another org. Change Sets and the CLI do the same job; the CLI can repeat it with one command.',
      challenge: 'Delete the validation rule in acme-prod by hand in Setup. Then think: how would you delete it with a Change Set? (Answer in Class 9: you cannot — but the CLI can.)'
    }
  });

  // ===================== CLASS 8 =====================
  const buildXml = `<project name="ant-lab" default="retrieve" basedir="." xmlns:sf="antlib:com.salesforce">
    <property file="build.properties"/>
    <taskdef resource="com/salesforce/antlib.xml" uri="antlib:com.salesforce">
        <classpath>
            <pathelement location="lib/ant-salesforce.jar"/>
        </classpath>
    </taskdef>

    <!-- 1. acme-dev to files -->
    <target name="retrieve">
        <mkdir dir="retrieved"/>
        <sf:retrieve sessionId="\${sf.dev.sessionId}" serverurl="\${sf.dev.serverurl}"
                     retrieveTarget="retrieved" unpackaged="package.xml"/>
    </target>

    <!-- 2. check only: nothing is saved in acme-prod -->
    <target name="validate">
        <sf:deploy sessionId="\${sf.prod.sessionId}" serverurl="\${sf.prod.serverurl}"
                   deployRoot="retrieved" checkOnly="true" testLevel="NoTestRun"/>
    </target>

    <!-- 3. the real deploy -->
    <target name="deploy">
        <sf:deploy sessionId="\${sf.prod.sessionId}" serverurl="\${sf.prod.serverurl}"
                   deployRoot="retrieved" testLevel="NoTestRun" rollbackOnError="true"/>
    </target>
</project>`;
  const buildProps = `# NEVER commit this file. Tokens expire: refresh with sf org display.
sf.dev.serverurl = paste the Instance Url of acme-dev
sf.dev.sessionId = paste the Access Token of acme-dev
sf.prod.serverurl = paste the Instance Url of acme-prod
sf.prod.sessionId = paste the Access Token of acme-prod`;

  set(8, {
    mins: 120,
    topics: 'Workbench login, explore, SOQL, retrieve and deploy zips; ANT build.xml, build.properties, retrieve, validate, deploy; choosing a tool',
    slides: [
      { type: 'title', kicker: 'Class 8 · The classic tools', title: 'Workbench & ANT', sub: 'Purane projects me ye tools milenge — samajhna zaroori hai', tags: ['🧰 Workbench', '🐜 ANT', '🗜️ Metadata zip'] },
      { type: 'cards', title: 'Where these tools fit', cols: 4, cards: [
        ['🚚', 'Change Sets', 'Clicks, related orgs only (Class 7)'], ['🧰', 'Workbench', 'Browser, any org, zip files'], ['🐜', 'ANT Migration Tool', 'Scripts, retired in Spring ’24'], ['⌨️', 'Salesforce CLI', 'Modern, Git, pipelines (Classes 4–5)']],
        hi: 'Sab tools andar se ek hi cheez use karte hain: Metadata API. Bas tareeka alag hai.' },

      { type: 'section', kicker: 'Part 1', title: 'Workbench', sub: 'Browser me Salesforce ka Swiss army knife' },
      { type: 'cards', title: 'What is Workbench?', cols: 3, cards: [
        ['🌐', 'A website', '<b>workbench.developerforce.com</b> — nothing to install'], ['🔌', 'Uses Salesforce APIs', 'Metadata, SOAP, REST, Bulk'], ['⚠️', 'Not an official product', 'Community tool, no Salesforce support'],
        ['🚚', 'Any two orgs', 'Retrieve from one, deploy to another'], ['🔎', 'Query and explore', 'SOQL, objects, fields, REST Explorer'], ['🛑', 'Careful in Production', 'It can change and delete data']] },
      { type: 'flow', title: 'Log in to Workbench', cols: 5, steps: [
        ['Environment', 'Production (Developer orgs too) or Sandbox'], ['API version', 'The newest in the list'], ['Agree', 'Tick the terms'], ['Login with Salesforce', 'Log in as acme-dev'], ['Allow', 'Back in Workbench']] },
      { type: 'table', title: 'The Workbench menus', head: ['Menu', 'What you can do'], rows: [
        ['<b>info</b>', 'Standard & Custom Objects, Metadata Types & Components, session info'], ['<b>queries</b>', 'SOQL and SOSL queries'], ['<b>data</b>', 'Insert, update, upsert, delete records (CSV)'],
        ['<b>migration</b>', 'Retrieve and Deploy metadata zips'], ['<b>utilities</b>', 'REST Explorer, Apex Execute, password reset']] },
      { type: 'flow', title: 'Retrieve: package.xml in, zip out', cols: 5, steps: [
        ['migration → Retrieve', ''], ['Unpackaged Manifest', 'Choose your package.xml'], ['Single Package ✔', 'Files at the top of the zip'], ['Next → Retrieve', 'Wait for it'], ['Download ZIP', 'Save the file']] },
      { type: 'term', title: 'Inside the zip: metadata format', lines: 'delivery.zip\n  package.xml\n  objects/\n    Delivery_Order__c.object        ← fields + rule inside\n  layouts/\n    Delivery_Order__c-Delivery Order Layout.layout',
        note: 'Class 6 yaad karo: Workbench <b>metadata format</b> deta hai — ek object = ek badi file.' },
      { type: 'table', title: 'Deploy options in Workbench', head: ['Option', 'Means'], rows: [
        ['<b>Check Only</b>', 'Validate: run everything, save nothing'], ['<b>Rollback On Error</b>', 'One failure = nothing is saved (always on in Production)'], ['<b>Single Package</b>', 'package.xml is at the top of the zip'],
        ['<b>Test Level</b>', 'NoTestRun (not Production with Apex), RunSpecifiedTests, RunLocalTests, RunAllTestsInOrg'], ['<b>Purge On Delete</b>', 'Deleted items skip the Recycle Bin']] },
      { type: 'cards', title: 'Common Workbench errors', cols: 3, cards: [
        ['🗜️', 'No package.xml found', 'package.xml is inside a folder: tick/untick Single Package to match the zip'], ['🔑', 'INVALID_SESSION_ID', 'Session expired: log out and log in again'], ['🧩', 'Field does not exist', 'A dependency is missing from the zip']] },

      { type: 'section', kicker: 'Part 2', title: 'ANT Migration Tool', sub: 'Scripts se deployment — pipelines ka purana roop' },
      { type: 'cards', title: 'ANT in one slide', cols: 3, cards: [
        ['☕', 'Java + Apache Ant', 'Plus <code>ant-salesforce.jar</code> from Salesforce'], ['📜', 'build.xml', 'Targets: retrieve, validate, deploy'], ['🔑', 'build.properties', 'Where to log in — keep it secret'],
        ['🪦', 'Retired in Spring ’24', 'Still runs, no updates after API 59, no support'], ['🏚️', 'Why learn it?', 'Old projects and CI jobs still use it'], ['➡️', 'Move to the CLI', 'Salesforce’s advice for every team']] },
      { type: 'term', title: 'build.xml — the recipe', lines: buildXml.split('\n').slice(0, 18).join('\n') + '\n    …',
        note: '<code>sf:retrieve</code> aur <code>sf:deploy</code> = ANT ke Salesforce tasks. Har <code>target</code> = ek command.' },
      { type: 'term', title: 'Log in safely: use the CLI’s token', lines: '# get the access token and URL of an org you are logged in to\n$ sf org display --target-org acme-dev\nAccess Token   00Dxx0000001gPL!AQ4AQ…\nInstance Url   https://acme-dev.develop.my.salesforce.com\n# paste them into build.properties as sessionId + serverurl\n# old way: password + security token (being retired)',
        side: [['🙈', 'Secret', 'Add build.properties to .gitignore'], ['⏰', 'Tokens expire', 'Run sf org display again'], ['🚫', 'Password login', 'Salesforce retires SOAP login() in Summer ’27']] },
      { type: 'term', title: 'Run it', lines: '$ ant retrieve\nretrieve:\n[sf:retrieve] Request Status: Succeeded\nBUILD SUCCESSFUL\n$ ant validate\n[sf:deploy] Request Status: Succeeded\nBUILD SUCCESSFUL\n$ ant deploy\nBUILD SUCCESSFUL   Total time: 14 seconds',
        note: 'Pehle Jenkins jaise CI tools yahi <code>ant deploy</code> chalate the. Aaj pipeline <code>sf project deploy start</code> chalati hai.' },
      { type: 'table', title: 'ANT → CLI translation', head: ['ANT', 'Salesforce CLI'], rows: [
        ['<code>&lt;sf:retrieve unpackaged="package.xml"&gt;</code>', '<code>sf project retrieve start --manifest package.xml</code>'], ['<code>&lt;sf:deploy checkOnly="true"&gt;</code>', '<code>sf project deploy validate</code> or <code>--dry-run</code>'],
        ['<code>&lt;sf:deploy&gt;</code>', '<code>sf project deploy start</code>'], ['<code>testLevel="RunLocalTests"</code>', '<code>--test-level RunLocalTests</code>'], ['<code>&lt;sf:deployRecentValidation&gt;</code>', '<code>sf project deploy quick --job-id</code>']] },

      { type: 'section', kicker: 'Part 3', title: 'Choosing a Tool', sub: 'Kaunsa tool, kab' },
      { type: 'table', title: 'Four ways to deploy', head: ['', 'Change Sets', 'Workbench', 'ANT', 'Salesforce CLI'], rows: [
        ['Any two orgs', '❌', '✅', '✅', '✅'], ['Scripts / pipelines', '❌', '❌', '⚠️ Legacy', '✅'], ['Deletes', '❌', '✅ zip', '✅', '✅'],
        ['Files in Git', '❌', '❌', '✅', '✅ source format'], ['Supported', '✅ Salesforce', '⚠️ Community', '❌ Retired', '✅ Salesforce']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧰', 'Workbench', 'Browser, any org, metadata zip, Check Only'], ['🐜', 'ANT', 'build.xml targets, retired, still found at work'], ['🔑', 'Secrets', 'Tokens in build.properties, never in Git'], ['⌨️', 'Today’s choice', 'The CLI for anything new']],
        homework: ['Retrieve your Class 5 Apex classes with Workbench and look at the zip.', 'Which Workbench option makes a deploy a validation?', 'Why did Salesforce retire ANT, and what replaces it?', 'Interview: how would you move a project from ANT to the CLI?'] },
      { type: 'title', kicker: 'Nice work!', title: 'Questions?', sub: 'Ab aap purana aur naya — dono tareeke jaante ho.', tags: ['Next class → Deploy safely: tests, validate & quick deploy'] }
    ],
    lab: {
      title: 'Same release, two classic tools', time: 80,
      goal: 'Move Delivery Order from acme-dev to acme-prod with Workbench, then retrieve, validate and deploy it again with ANT.',
      before: ['Class 6 done: <code>manifest/delivery.xml</code>.', 'Class 7 done: <code>acme-prod</code> connected to the CLI. (CLI track students already deployed Delivery Order there; deploying it again is fine.)', 'Java from Class 4 (<code>java -version</code> works).'],
      steps: [
        { t: 'Log in to Workbench as acme-dev', do: 'Open <b>workbench.developerforce.com</b>. Environment: <b>Production</b>. API Version: the newest. Tick <b>I agree</b>. Click <b>Login with Salesforce</b>, log in with your acme-dev username and click <b>Allow</b>.', see: 'The Workbench page with your username at the top.', fix: [['Already logged in as someone else in the browser', 'Use a private/incognito window.']] },
        { t: 'Explore your object', do: 'Click <b>info → Standard & Custom Objects</b>. Pick <b>Delivery_Order__c</b> and click <b>Select</b>. Expand <b>Fields</b>.', see: 'Delivery_Fee__c and Delivery_Date__c with their types.' },
        { t: 'Run a SOQL query', do: 'Click <b>queries → SOQL Query</b>. Object: <b>Account</b>. Fields: <b>Name</b>. Click <b>Query</b>.', see: 'Swiggy Foods and Zomato Foods in the results.' },
        { t: 'Retrieve with your package.xml', do: 'Click <b>migration → Retrieve</b>. Unpackaged Manifest: choose <code>manifest/delivery.xml</code> from your project. Tick <b>Single Package</b>. Click <b>Next → Retrieve</b>, then <b>Download ZIP File</b>.', see: 'A zip file in your Downloads folder.' },
        { t: 'Look inside the zip', do: 'Right-click the zip → <b>Extract All</b> (Mac: double-click). Open the folder.', see: '<code>package.xml</code>, <code>objects/Delivery_Order__c.object</code> and a <code>layouts</code> folder: metadata format.' },
        { t: 'Switch Workbench to acme-prod', do: 'Click your username → <b>Logout</b>. Log in again, this time with your <b>acme-prod</b> username.', see: 'The acme-prod username at the top. Always check this before you deploy!' },
        { t: 'Validate with Check Only', do: 'Click <b>migration → Deploy</b>. Choose the <b>zip</b> you downloaded. Tick <b>Check Only</b>, <b>Rollback On Error</b> and <b>Single Package</b>. Test Level: <b>NoTestRun</b>. Click <b>Next → Deploy</b>.', see: 'Results with <b>success: true</b> and <b>checkOnly: true</b>. Nothing changed yet.',
          fix: [['No package.xml found', 'Untick Single Package, or zip the files again so package.xml is at the top.']] },
        { t: 'Deploy for real', do: 'Repeat the last step with <b>Check Only</b> unticked.', see: '<b>success: true</b>. Setup → Deployment Status in acme-prod lists it.' },
        { t: 'Install Apache Ant', do: 'Download the binary zip from <b>ant.apache.org</b> (Download → Binary Distributions) and extract it to <code>C:\\tools\\apache-ant</code>. Add <code>C:\\tools\\apache-ant\\bin</code> to Path (Start → “Edit the system environment variables” → Environment Variables → Path → New). Mac: <code>brew install ant</code>. Open a new terminal.', cmd: 'ant -version',
          see: '<code>Apache Ant(TM) version 1.10…</code>', fix: [['ant is not recognized', 'Path must point to the <b>bin</b> folder. Close and reopen VS Code.']] },
        { t: 'Make the ANT folder and get the jar', do: 'Make a folder <code>Documents/ant-lab</code> with a <code>lib</code> folder inside. On the Salesforce <b>Ant Migration Tool</b> guide, open <b>Install the Ant Migration Tool</b>, download the zip and copy <code>ant-salesforce.jar</code> into <code>ant-lab/lib</code>. Copy <code>manifest/delivery.xml</code> into <code>ant-lab</code> and rename it <code>package.xml</code>. Open <code>ant-lab</code> in VS Code.', see: '<code>ant-lab/lib/ant-salesforce.jar</code> and <code>ant-lab/package.xml</code>.', fix: [['The download link is gone', 'The tool is retired. Ask your trainer for the jar.']] },
        { t: 'Write build.xml', do: 'In <code>ant-lab</code>, make <code>build.xml</code>, paste this and save.', cmd: buildXml, see: 'Three targets: retrieve, validate, deploy.' },
        { t: 'Write build.properties with tokens', do: 'Run the two commands. Make <code>build.properties</code>, paste the template and replace each line’s value with the <b>Instance Url</b> and <b>Access Token</b> from the output.', cmd: 'sf org display --target-org acme-dev\nsf org display --target-org acme-prod\n\n' + buildProps,
          see: 'Four filled-in lines. Never share or commit this file.', fix: [['No Access Token in the output', 'Add <code>--verbose</code> to the command. It also shows an Sfdx Auth Url: never share that either.']] },
        { t: 'Retrieve with ANT', cmd: 'ant retrieve', see: '<b>BUILD SUCCESSFUL</b> and a <code>retrieved</code> folder with package.xml, objects and layouts.', fix: [['INVALID_SESSION_ID', 'The token expired. Run sf org display again and update build.properties.'], ['Cannot find antlib', 'Check that <code>lib/ant-salesforce.jar</code> exists.']] },
        { t: 'Validate and deploy with ANT', cmd: 'ant validate\nant deploy', see: '<b>Request Status: Succeeded</b> and <b>BUILD SUCCESSFUL</b> for both.' },
        { t: 'Compare with the CLI', do: 'Back in <code>sf-devops-training</code>, one line does the same as all of the ANT setup.', cmd: 'sf project deploy start --manifest manifest/delivery.xml --target-org acme-prod --dry-run', see: 'Status: Succeeded. Write in <code>RELEASES.md</code> which tool you would choose and why.' }
      ],
      finish: 'You deployed the same release with Workbench and with ANT. You can now read any legacy Salesforce deployment setup and explain how to move it to the CLI.',
      challenge: 'Add a <code>&lt;target name="deployWithTests"&gt;</code> to build.xml that deploys with <code>testLevel="RunLocalTests"</code>. Which ANT attribute matches <code>--dry-run</code>?'
    }
  });

  // ===================== CLASS 9 =====================
  const release1 = `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Initiative__c</members>
        <name>CustomObject</name>
    </types>
    <types>
        <members>Initiative__c.Start_Date__c</members>
        <members>Initiative__c.Status__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>Initiative__c</members>
        <name>CustomTab</name>
    </types>
    <types>
        <members>Initiative_User</members>
        <name>PermissionSet</name>
    </types>
    <types>
        <members>InitiativeService</members>
        <members>InitiativeServiceTest</members>
        <name>ApexClass</name>
    </types>
    <types>
        <members>InitiativeTrigger</members>
        <name>ApexTrigger</name>
    </types>
    <types>
        <members>initiativeCard</members>
        <name>LightningComponentBundle</name>
    </types>
    <version>62.0</version>
</Package>`;

  set(9, {
    mins: 120,
    topics: 'Apex and Flow for DevOps, test levels and 75% coverage, validate and quick deploy, dry run, deploy jobs, destructive changes',
    slides: [
      { type: 'title', kicker: 'Class 9 · Safe releases', title: 'Deploy Safely', sub: 'Tests, validate, quick deploy aur safe delete — Production ko bachao', tags: ['🧪 Tests', '✅ Validate', '⚡ Quick deploy', '🗑️ Destructive changes'] },
      { type: 'cards', title: 'Aaj kya seekhenge? (Today’s agenda)', cols: 3, cards: [
        ['⚙️', 'Apex & Flow', 'What DevOps needs to know'], ['🧪', 'Tests & coverage', '75% rule, test levels'], ['✅', 'Validate', 'Check everything, save nothing'],
        ['⚡', 'Quick deploy', 'Release in seconds'], ['📋', 'Deploy jobs', 'report, resume, cancel'], ['🗑️', 'Delete safely', 'destructiveChanges.xml']] },
      { type: 'image', title: 'Why: find problems early', src: 'assets/images/sf-shift-left.jpg', alt: 'Cost of a bug from laptop to production',
        hi: 'Laptop par bug = 5 minute. Production me bug = customer naraz, manager naraz, raat ko call.' },

      { type: 'section', kicker: 'Part 1', title: 'Apex, Flows & Tests', sub: 'Code aur automation — dono metadata hain' },
      { type: 'image', title: 'Apex vs Flow for DevOps', src: 'assets/images/sf-apex-flow-devops.jpg', alt: 'Flow vs Apex for DevOps learners',
        side: [['⚙️', 'Apex', 'Code: classes and triggers. Needs tests.'], ['🔀', 'Flow', 'Automation by clicks. Saved as a <code>Flow</code> file with versions.'], ['📦', 'Both', 'Metadata: retrieve, commit, deploy']] },
      { type: 'cards', title: 'The test rules for Production', cols: 3, cards: [
        ['📊', '75% coverage', 'At least 75% of all Apex lines run by tests'], ['⚡', 'Every trigger', 'Needs some coverage too'], ['✅', 'All pass', 'One failing test = the deploy fails'],
        ['🧹', 'No data left', 'Test data is rolled back after each test'], ['🏷️', '@IsTest', 'Marks test classes; they do not count as code'], ['🧪', 'Sandboxes', 'Do not force tests, but you should still run them']] },
      { type: 'table', title: 'Test levels', head: ['Level', 'What runs', 'Use it for'], rows: [
        ['<code>NoTestRun</code>', 'Nothing', 'Sandboxes and Developer orgs only'], ['<code>RunSpecifiedTests</code>', 'Tests you name; each class in the deploy needs 75%', 'Small, fast releases'],
        ['<code>RunLocalTests</code>', 'All your tests (not managed packages)', 'Production — the default there when Apex is included'], ['<code>RunAllTestsInOrg</code>', 'Every test in the org', 'Rarely: slow']] },
      { type: 'term', title: 'Run tests from the CLI', lines: '$ sf apex run test --test-level RunLocalTests --code-coverage --result-format human --wait 10\nOutcome           Passed\nTests Ran         2\nPass Rate         100%\nOrg Wide Coverage 100%\n# just one class\n$ sf apex run test --class-names InitiativeServiceTest --result-format human --wait 10',
        note: 'Deploy se pehle khud test chalao. Pipeline bhi yahi karegi (Class 16).' },
      { type: 'cards', title: 'Flows in deployments', cols: 3, cards: [
        ['🔢', 'Versions', 'Each save makes a new version; deploy sends the one in your file'], ['💤', 'Inactive in Production', 'Flows arrive inactive unless “Deploy processes and flows as active” is on'], ['🧪', 'That setting', 'Then Salesforce also checks flow test coverage'],
        ['🔁', 'Retrieve after editing', 'Flows are often changed by admins in Setup'], ['🗑️', 'Old versions', 'Clean up inactive versions in Setup'], ['📋', 'Post step', 'Activate the flow if it arrived inactive']] },

      { type: 'section', kicker: 'Part 2', title: 'Validate & Quick Deploy', sub: 'Pehle check, phir seconds me release' },
      { type: 'flow', title: 'The safe path to Production', cols: 6, steps: [
        ['Preview', 'What will go?'], ['Validate', 'Tests run, nothing saved'], ['Read', 'Fix every failure'], ['Quick deploy', 'Same job, seconds'], ['Verify', 'Smoke test the org'], ['Monitor', 'Watch errors and users']] },
      { type: 'term', title: 'Validate, then quick deploy', lines: '$ sf project deploy validate --manifest manifest/release-1.xml --target-org acme-prod --test-level RunLocalTests\nStatus: Succeeded\nSuccessfully validated the deployment (0Afxx00000ABCDE).\nRun "sf project deploy quick --job-id 0Afxx00000ABCDE" to execute this deploy.\n$ sf project deploy quick --job-id 0Afxx00000ABCDE --target-org acme-prod\nStatus: Succeeded',
        side: [['✅', 'validate', 'Runs tests, saves nothing'], ['⚡', 'quick', 'No tests again — the validation counts'], ['⏳', '10 days', 'A validation can be quick-deployed for 10 days']] },
      { type: 'image', title: 'Reading a failed validation', src: 'assets/images/vscode-deploy-error-trigger.jpg', alt: 'Failed validation showing an ApexTrigger failure',
        side: [['📋', 'Type + Name', 'Which file failed'], ['💬', 'Problem', 'The real reason — read it fully'], ['🔢', 'Line', 'Where to look'], ['🛡️', 'Nothing saved', 'A failed validation changes nothing']] },
      { type: 'compare', title: '--dry-run vs validate',
        left: { head: 'sf project deploy start --dry-run', items: ['Check-only deploy', 'Any test level, even NoTestRun', 'Quick check while you work', 'No quick deploy afterwards'] },
        right: { head: 'sf project deploy validate', kind: 'good', items: ['Check-only deploy', 'Must run tests', 'Before a release', 'Gives a job ID for quick deploy'] } },
      { type: 'term', title: 'Long deploys: work with the job', lines: '# start and get the job ID back straight away\n$ sf project deploy start --manifest manifest/release-1.xml --async\nJob ID: 0Afxx00000FGHIJ\n$ sf project deploy report --job-id 0Afxx00000FGHIJ\n$ sf project deploy resume --job-id 0Afxx00000FGHIJ\n$ sf project deploy cancel --job-id 0Afxx00000FGHIJ',
        note: 'Production deploy 30 minute bhi le sakta hai. Terminal band ho gaya? <code>resume</code> se wapas judo.' },

      { type: 'section', kicker: 'Part 3', title: 'Delete Safely', sub: 'File delete karne se org me delete nahi hota' },
      { type: 'cards', title: 'Why deleting is special', cols: 3, cards: [
        ['📁', 'Delete a file locally', 'The org still has it'], ['🧾', 'destructiveChanges.xml', 'A package.xml that lists what to delete'], ['🔍', 'Check first', '“Where is this used?” — delete references first'],
        ['💥', 'Fields = data', 'Deleting a field deletes its data'], ['♻️', 'Undo window', 'Deleted fields can be restored for 15 days'], ['🧪', 'Try it in a sandbox first', 'Never test deletes in Production']] },
      { type: 'term', title: 'Delete a class with the CLI', lines: '# manifest/delete/destructiveChanges.xml\n<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n    <types>\n        <members>OldHelper</members>\n        <name>ApexClass</name>\n    </types>\n</Package>\n# manifest/delete/package.xml has only <version>62.0</version>\n$ sf project deploy start --manifest manifest/delete/package.xml --post-destructive-changes manifest/delete/destructiveChanges.xml\nDeleted  OldHelper  ApexClass',
        note: 'Shortcut: <code>sf project delete source --metadata ApexClass:OldHelper</code> — org aur laptop dono se delete.' },
      { type: 'compare', title: 'Pre or post destructive changes?',
        left: { head: '⬅️ --pre-destructive-changes', items: ['Delete first, then deploy', 'When the old item blocks the new one', 'Example: remove a field before adding one with the same name'] },
        right: { head: '➡️ --post-destructive-changes', kind: 'good', items: ['Deploy first, then delete', 'Most common', 'Example: deploy a trigger that no longer calls OldHelper, then delete OldHelper'] } },
      { type: 'cards', title: 'Release day checklist', cols: 3, cards: [
        ['💾', 'Back up', 'Retrieve Production into a branch first'], ['✅', 'Validated', 'Days before, with RunLocalTests'], ['📣', 'Told people', 'Users and support know the time'],
        ['⚡', 'Quick deploy', 'In the release window'], ['🔎', 'Smoke test', 'Check the main screens and flows'], ['↩️', 'Rollback plan', 'Redeploy the last good Git version']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧪', '75% + all pass', 'RunLocalTests for Production'], ['✅', 'validate → quick', 'Tests once, release in seconds'], ['📋', 'Jobs', 'report, resume, cancel with --job-id'], ['🗑️', 'destructiveChanges', 'Pre or post, check usage first']],
        homework: ['What is the difference between --dry-run and validate?', 'Which test level would you use for a Production release, and why?', 'How do you delete an Apex class from Production?', 'Interview: your validation passed yesterday. Can you quick deploy today? What could stop you?'] },
      { type: 'title', kicker: 'Safe release done!', title: 'Questions?', sub: 'Ab aap Production me safely deploy kar sakte ho.', tags: ['Next class → Branching strategy & merge conflicts'] }
    ],
    lab: {
      title: 'A safe release: validate, quick deploy, delete', time: 75,
      goal: 'Release the Class 5 Initiative app to acme-prod the safe way: run tests, catch a broken test in validation, quick deploy, then delete a class properly.',
      before: ['Class 5 done: the Initiative app is in your project and in acme-dev.', 'Class 7 done: <code>acme-prod</code> connected.'],
      steps: [
        { t: 'Start a branch', cmd: 'git switch main\ngit pull\ngit switch -c release/rel-2-initiative', see: 'The bottom bar shows <b>release/rel-2-initiative</b>.' },
        { t: 'Run all tests in acme-dev', cmd: 'sf apex run test --test-level RunLocalTests --code-coverage --result-format human --wait 10 --target-org acme-dev', see: '<b>Outcome: Passed</b> and the coverage table.' },
        { t: 'Write the release manifest', do: 'Make <code>manifest/release-1.xml</code>, paste this and save.', cmd: release1, see: '7 <code>&lt;types&gt;</code> blocks: the whole Initiative app.' },
        { t: 'Break the code on purpose', do: 'In <code>InitiativeService.cls</code>, change <code>\'Planned\'</code> to <code>\'New\'</code> and save. (“New” is not a Status value, so the test will fail.)', see: 'One changed line. Do not deploy it to acme-dev.' },
        { t: 'Validate against acme-prod', cmd: 'sf project deploy validate --manifest manifest/release-1.xml --target-org acme-prod --test-level RunLocalTests',
          see: '<b>Status: Failed</b> with a test failure in <code>InitiativeServiceTest.newInitiativeIsPlanned</code> (bad value for restricted picklist field: New).' },
        { t: 'Prove nothing was saved', cmd: 'sf org list metadata --metadata-type ApexClass --target-org acme-prod', see: 'No InitiativeService in acme-prod. A failed validation changes nothing.' },
        { t: 'Fix and validate again', do: 'Change <code>\'New\'</code> back to <code>\'Planned\'</code> and save. Validate again and copy the <b>job ID</b> from the output.', cmd: 'sf project deploy validate --manifest manifest/release-1.xml --target-org acme-prod --test-level RunLocalTests',
          see: '<b>Successfully validated the deployment (0Af…)</b> and the quick deploy command to run.', img: 'assets/images/vscode-deploy-validated.jpg' },
        { t: 'Quick deploy', do: 'Paste your job ID.', cmd: 'sf project deploy quick --job-id PASTE_JOB_ID --target-org acme-prod', see: '<b>Status: Succeeded</b> in seconds. No tests ran again.', fix: [['Job not found / not validated', 'Use the ID from the last successful validation, with the same target org.']] },
        { t: 'Smoke test the release', cmd: 'sf org assign permset --name Initiative_User --target-org acme-prod\nsf apex run test --class-names InitiativeServiceTest --result-format human --wait 10 --target-org acme-prod\nsf org open --target-org acme-prod', see: 'Tests pass in acme-prod, and the <b>Initiatives</b> tab is in the App Launcher.' },
        { t: 'Create a class to delete later', cmd: 'sf apex generate class --name OldHelper --output-dir ' + D + '/classes\nsf project deploy start --metadata ApexClass:OldHelper --target-org acme-dev', see: 'OldHelper deployed to acme-dev.' },
        { t: 'Delete the files and check the org', do: 'In Explorer, delete <code>OldHelper.cls</code> and <code>OldHelper.cls-meta.xml</code>. Then ask the org.', cmd: 'sf org list metadata --metadata-type ApexClass --target-org acme-dev', see: 'OldHelper is <b>still</b> in the org. Deleting a file deletes nothing in Salesforce.' },
        { t: 'Write the destructive manifests', do: 'Make a folder <code>manifest/delete</code>. In it make <code>package.xml</code> with the first part below and <code>destructiveChanges.xml</code> with the second part.', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <version>62.0</version>
</Package>

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>OldHelper</members>
        <name>ApexClass</name>
    </types>
</Package>`, see: 'Two files in <code>manifest/delete</code>.' },
        { t: 'Delete OldHelper from the org', cmd: 'sf project deploy start --manifest manifest/delete/package.xml --post-destructive-changes manifest/delete/destructiveChanges.xml --target-org acme-dev\nsf org list metadata --metadata-type ApexClass --target-org acme-dev',
          see: 'A <b>Deleted</b> row for OldHelper, and it is gone from the list.', fix: [['No source-backed components', 'Retrieve OldHelper back (<code>sf project retrieve start --metadata ApexClass:OldHelper</code>), then run <code>sf project delete source --metadata ApexClass:OldHelper --target-org acme-dev</code>.']] },
        { t: 'Record, commit and push', do: 'Add REL-2 to <code>RELEASES.md</code>: what you released, the validation job ID, and the delete.', cmd: 'git add .\ngit commit -m "Release REL-2 Initiative app with validation and quick deploy"\ngit push -u origin release/rel-2-initiative', see: 'Your branch on GitHub. Open a pull request and merge it.' }
      ],
      finish: 'You released like a professional: tests first, a validation that caught a bug without harm, a quick deploy, and a proper delete.',
      challenge: 'Run <code>sf project deploy start --manifest manifest/release-1.xml --target-org acme-prod --async</code>, then follow it with <code>sf project deploy report</code> and <code>resume</code> using the job ID.'
    }
  });
})();
