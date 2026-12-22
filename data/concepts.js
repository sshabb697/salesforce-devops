/**
 * Concept Cards (#concepts, #concept-<id>): one-page picture explainers of Salesforce and
 * DevOps ideas, in the style of a debugging poster. Each card has
 *   flow:  where it fits, left to right  { i: icon, t, s: small line, g: group, d: plain words, a: food analogy, ex: example }
 *   chips: the ones you will meet        { t, g, d, ex }
 *   groups: [key, label, colour]
 * d and a are HTML; ex is shown as copyable code (escaped for you).
 * No progress is saved for these pages, so items can be reordered freely. Card ids appear in links.
 */
(function () {
  const C = { blue: '#2563eb', purple: '#7c3aed', orange: '#e8820c', red: '#dc2626', green: '#16a34a', teal: '#0891b2' };

  COURSE.concepts = {
    intro: 'One page per idea. Click any box to see it in simple words, with a food-delivery comparison and a real example.',
    sections: [
      { title: '☁️ Salesforce basics', ids: ['clouds', 'objects-fields', 'access', 'screens', 'reports', 'orgs'] },
      { title: '🧑‍💻 Building on Salesforce', ids: ['automation', 'apex-soql', 'lwc', 'config', 'metadata', 'packages'] },
      { title: '🔌 Data & integration', ids: ['data-tools', 'integrations'] },
      { title: '🚀 DevOps concepts', ids: ['git', 'cli', 'deploy', 'pipeline', 'tools', 'deploy-errors'] }
    ],
    cards: [

      // ---------------------------------------------------------------- OBJECTS & FIELDS
      { id: 'objects-fields', icon: '🗂️', kicker: 'Salesforce basics · in pictures', title: 'Objects & Fields', sub: 'How Salesforce stores information: tables, columns and rows',
        flowTitle: 'From the org down to one value', pill: 'Setup → Object Manager',
        groups: [['obj', 'Objects', C.blue], ['type', 'Field types', C.purple], ['rel', 'Relationships', C.orange], ['rule', 'Field rules', C.red]],
        flow: [
          { i: '🏢', t: 'Org', s: 'your Salesforce', g: 'obj', d: 'Your company’s own private space in Salesforce. Everything below lives inside one org.', a: 'The whole restaurant.' },
          { i: '🗂️', t: 'Object', s: 'a table', g: 'obj', d: 'A table for one kind of thing: Accounts, Orders, Projects. Custom ones end in <code>__c</code>.', a: 'One register in the restaurant: the orders register.', ex: 'Delivery_Order__c   (a custom object)\nAccount             (a standard object)' },
          { i: '🏷️', t: 'Field', s: 'a column', g: 'type', d: 'One piece of information every record has, such as Name, Delivery Date or Fee. Custom fields also end in <code>__c</code>.', a: 'A column in the register: date, address, bill amount.', ex: 'Delivery_Order__c.Delivery_Fee__c' },
          { i: '📄', t: 'Record', s: 'a row', g: 'obj', d: 'One real entry, for example order DO-1001. Records are <b>data</b>, not metadata: they are not deployed with the CLI deploy.', a: 'One line in the register: one customer’s order.' },
          { i: '🔗', t: 'Relationship', s: 'links tables', g: 'rel', d: 'A field that points to a record in another object, like an Order pointing to its Account.', a: 'The order slip says which customer it belongs to.' },
          { i: '🖼️', t: 'Page layout', s: 'what users see', g: 'rule', d: 'Which fields appear on the record page, in which order, and which are read-only on screen.', a: 'How the bill is printed for the customer.' }
        ],
        chipsTitle: 'The ones you will see every day',
        chips: [
          { t: 'Standard object', g: 'obj', d: 'Comes with Salesforce: Account, Contact, Opportunity, Case. No <code>__c</code> at the end.' },
          { t: 'Custom object', g: 'obj', d: 'One you create. API name ends in <code>__c</code>. In Git it is a folder under <code>objects/</code>.', ex: 'force-app/main/default/objects/Delivery_Order__c/\n  Delivery_Order__c.object-meta.xml\n  fields/Delivery_Fee__c.field-meta.xml' },
          { t: 'Text', g: 'type', d: 'Letters and numbers, up to 255 characters. Long Text Area for more.' },
          { t: 'Number', g: 'type', d: 'A number with a set number of digits and decimals (precision and scale).' },
          { t: 'Currency', g: 'type', d: 'Money, shown with the org’s currency symbol.' },
          { t: 'Picklist', g: 'type', d: 'Choose one value from a fixed list, like Placed, Out for delivery, Delivered.' },
          { t: 'Checkbox', g: 'type', d: 'True or false. Always has a default value.' },
          { t: 'Date', g: 'type', d: 'A calendar date. Date/Time adds the time.' },
          { t: 'Formula', g: 'type', d: 'Calculated by Salesforce from other fields. Read-only, nothing stored.', ex: 'Delivery_Fee__c * 1.18   /* fee with 18% tax */' },
          { t: 'Lookup', g: 'rel', d: 'A loose link to another record. The child can exist alone and has its own owner.' },
          { t: 'Master-detail', g: 'rel', d: 'A tight link: the child is deleted with the parent and shares its owner and sharing.' },
          { t: 'Roll-up summary', g: 'rel', d: 'On the master: COUNT, SUM, MIN or MAX of its detail records. Needs master-detail.' },
          { t: 'Required', g: 'rule', d: 'The record cannot be saved without this field. Careful: test data in Apex must fill it too.' },
          { t: 'Unique / External ID', g: 'rule', d: 'No two records may share the value. External ID lets imports match records by your own code.' },
          { t: 'API name', g: 'rule', d: 'The name code and Git use, like <code>Delivery_Fee__c</code>. The label can change; the API name should not.' }
        ],
        hi: 'Object ante table, field ante column, record ante okka row. Ee moodu ardham aithe Salesforce lo sagam ardham ainatte.',
        tip: 'Labels are for people, API names are for code and Git.' },

      // ---------------------------------------------------------------- ACCESS
      { id: 'access', icon: '🔐', kicker: 'Salesforce basics · in pictures', title: 'Who Can See What', sub: 'Profiles, permission sets, roles and sharing, in plain words',
        flowTitle: 'Layers of access for one user', pill: 'Login',
        groups: [['do', 'What you can do', C.blue], ['rec', 'Which records', C.purple], ['bundle', 'Bundles', C.orange], ['special', 'Special', C.red]],
        flow: [
          { i: '🙋', t: 'User', s: 'one login', g: 'do', d: 'A person (or a robot, like your CI user) who logs in. Every user has exactly one profile.', a: 'A delivery partner with an ID card.' },
          { i: '🪪', t: 'Profile', s: 'the minimum', g: 'do', d: 'The base settings every user must have: licence, login hours, default app. Keep it small; give the rest with permission sets.', a: 'The basic ID card: you may enter the building.' },
          { i: '🎟️', t: 'Permission set', s: 'extra access', g: 'do', d: 'Adds access on top of the profile: objects, fields, Apex classes, tabs. A user can have many. Easy to deploy from Git.', a: 'Extra passes: one for the kitchen, one for the cash counter.', ex: 'sf org assign permset --name Delivery_User --target-org acme-dev' },
          { i: '🌍', t: 'Org-wide default', s: 'baseline sharing', g: 'rec', d: 'For each object: are other people’s records Private, Public Read Only or Public Read/Write?', a: 'Can one delivery partner see another partner’s orders?' },
          { i: '🪜', t: 'Role hierarchy', s: 'managers see more', g: 'rec', d: 'Managers can see the records owned by people below them in the role tree.', a: 'The area manager sees all orders of their team.' },
          { i: '🤝', t: 'Sharing rules', s: 'open up more', g: 'rec', d: 'Give a group access to records they would not see otherwise, by owner or by criteria.', a: 'Share all “Bulk order” tickets with the catering team.' }
        ],
        chipsTitle: 'The ones you will see in projects',
        chips: [
          { t: 'Object permissions', g: 'do', d: 'Create, Read, Edit, Delete on an object. Plus View All and Modify All, which ignore sharing.' },
          { t: 'Field-level security', g: 'do', d: 'Read or Edit per field. A field without FLS is invisible, even to Apex in user mode and in reports.' },
          { t: 'Apex class access', g: 'do', d: 'Which users may run an Apex class from the UI, like a controller for an LWC.' },
          { t: 'Tab settings', g: 'do', d: 'Whether a tab is visible in the app for this user.' },
          { t: 'Permission set group', g: 'bundle', d: 'Many permission sets bundled into one, for a job role like “Dispatcher”.' },
          { t: 'Muting permission set', g: 'bundle', d: 'Inside a group: switches off chosen permissions that the other sets turned on.' },
          { t: 'Manual sharing', g: 'rec', d: 'An owner shares one record with one person or group, by clicking Share.' },
          { t: 'Custom permission', g: 'special', d: 'Your own on/off switch, checked in Apex, Flow or validation rules. Great for feature flags per user.', ex: 'if (FeatureManagement.checkPermission(\'Can_Waive_Fee\')) { ... }' },
          { t: 'Integration user', g: 'special', d: 'A separate API-only user for pipelines and integrations, with only the permissions it needs (least privilege).' },
          { t: 'Profiles in Git', g: 'special', d: 'Profiles are huge XML files that change when anything changes. Teams prefer permission sets in Git and keep profiles minimal.' }
        ],
        hi: 'Profile tho lopaliki ravachu, permission set tho em cheyochu, sharing tho evari records chudochu.',
        tip: 'Give access with permission sets, not profiles: they are small, clear and easy to deploy.' },

      // ---------------------------------------------------------------- AUTOMATION
      { id: 'automation', icon: '⚙️', kicker: 'Salesforce basics · in pictures', title: 'What Happens When You Click Save', sub: 'Flows, triggers and validation rules, in the order they run',
        flowTitle: 'Simplified order of execution', pill: 'Save',
        groups: [['click', 'No-code', C.blue], ['code', 'Code', C.purple], ['time', 'When it runs', C.orange], ['test', 'Testing & limits', C.red]],
        flow: [
          { i: '⚡', t: 'Before-save flow', s: 'fast field updates', g: 'click', d: 'A record-triggered flow that changes fields on the same record before it is saved. Very fast, no extra save.', a: 'The cashier adds the packing charge before printing the bill.' },
          { i: '🧩', t: 'Before trigger', s: 'Apex, before save', g: 'code', d: 'Apex that runs before the save. Used to set or check fields with logic too complex for a flow.', ex: 'trigger DeliveryOrderTrigger on Delivery_Order__c (before insert, before update) {\n    DeliveryFee.apply(Trigger.new);\n}' },
          { i: '🛑', t: 'Validation rules', s: 'stop bad data', g: 'click', d: 'Formulas that block the save with an error message when the data is wrong.', a: 'No order without an address.', ex: 'Delivery_Fee__c < 0   /* error: Fee cannot be negative */' },
          { i: '💾', t: 'Saved', s: 'not yet final', g: 'time', d: 'The record is written, but the transaction can still be rolled back if something later fails.' },
          { i: '🧩', t: 'After trigger', s: 'Apex, after save', g: 'code', d: 'Apex that runs after the save, when the record has an Id. Used to create or update <b>other</b> records.' },
          { i: '🌊', t: 'After-save flow', s: 'other records', g: 'click', d: 'A record-triggered flow that creates related records, sends emails or calls subflows. Then everything is committed.', a: 'After the order is placed, send the rider an SMS.' }
        ],
        chipsTitle: 'The ones you will see in projects',
        chips: [
          { t: 'Record-triggered flow', g: 'click', d: 'Runs when a record is created, updated or deleted. The first choice for most automation today.' },
          { t: 'Screen flow', g: 'click', d: 'A step-by-step wizard users click through, like a guided form.' },
          { t: 'Scheduled flow', g: 'time', d: 'Runs at a set time on a batch of records, for example every night.' },
          { t: 'Autolaunched flow', g: 'click', d: 'No screens; started by another flow, Apex, or a button. Good for reusable subflows.' },
          { t: 'Apex class', g: 'code', d: 'Code that holds the business logic. Keep triggers thin and put logic in classes.' },
          { t: 'Invocable method', g: 'code', d: 'An Apex method a flow can call, so admins and developers share logic.', ex: '@InvocableMethod(label=\'Work out delivery fee\')\npublic static List<Decimal> fees(List<Decimal> distancesKm) { ... }' },
          { t: 'Async Apex', g: 'time', d: 'Work that runs later in the background: Queueable, Batch, Future and Scheduled Apex. For big or slow jobs.' },
          { t: 'Test class', g: 'test', d: 'Apex marked <code>@IsTest</code> that creates its own data and checks results with asserts.' },
          { t: '75% coverage', g: 'test', d: 'To deploy Apex to Production, tests must cover at least 75% of all Apex lines, and every trigger must have some coverage.' },
          { t: 'Governor limits', g: 'test', d: 'Per-transaction limits, like 100 SOQL queries and 150 DML statements. Bulkify: never query or save inside a loop.' }
        ],
        hi: 'Save click chesaka Salesforce oka fixed order lo pani chestundi. Aa order telisthe bugs twaraga dorukutayi.',
        tip: 'One object, one trigger, logic in a class. Prefer flows for simple field updates.' },

      // ---------------------------------------------------------------- SCREENS
      { id: 'screens', icon: '🖥️', kicker: 'Salesforce basics · in pictures', title: 'Apps, Tabs & Pages', sub: 'What users actually see, and what it is called in Git',
        flowTitle: 'From the App Launcher to one component', pill: 'App Launcher',
        groups: [['nav', 'Navigation', C.blue], ['page', 'Pages', C.purple], ['action', 'Actions', C.orange], ['code', 'Code on the page', C.red]],
        flow: [
          { i: '🧭', t: 'App', s: 'CustomApplication', g: 'nav', d: 'A set of tabs for one team, like “Delivery Ops”. Picked from the App Launcher.', a: 'The menu card for one counter.' },
          { i: '📑', t: 'Tab', s: 'CustomTab', g: 'nav', d: 'Opens an object’s records (or a web page or component) from the app’s navigation bar.' },
          { i: '📋', t: 'List view', s: 'ListView', g: 'nav', d: 'A filtered list of records, like “My orders today”. Saved inside the object.' },
          { i: '🖼️', t: 'Record page', s: 'FlexiPage', g: 'page', d: 'The Lightning page for one record, built in Lightning App Builder from components.', a: 'The full order screen at the counter.' },
          { i: '📐', t: 'Page layout', s: 'Layout', g: 'page', d: 'The fields, sections and related lists in the record details area.' },
          { i: '⚡', t: 'Component', s: 'LWC', g: 'code', d: 'A Lightning Web Component: HTML, JavaScript and CSS you write and drop on a page.', ex: 'force-app/main/default/lwc/deliveryCard/\n  deliveryCard.html\n  deliveryCard.js\n  deliveryCard.js-meta.xml' }
        ],
        chipsTitle: 'The ones you will see in projects',
        chips: [
          { t: 'Compact layout', g: 'page', d: 'The few key fields shown in the highlights panel at the top of a record.' },
          { t: 'Record type', g: 'page', d: 'Different picklist values and layouts for different kinds of record, like Food and Grocery orders.' },
          { t: 'Dynamic forms', g: 'page', d: 'Place fields straight on the Lightning page and show them only when a rule matches.' },
          { t: 'Quick action', g: 'action', d: 'A button that opens a small form or flow, like “Assign rider”.' },
          { t: 'Utility bar', g: 'nav', d: 'A footer bar in an app with always-open tools, like notes or a phone.' },
          { t: 'Lightning App Builder', g: 'page', d: 'The drag-and-drop editor for app, home and record pages.' },
          { t: 'Aura component', g: 'code', d: 'The older component model. New work uses LWC.' },
          { t: 'Jest test', g: 'code', d: 'Unit tests for LWC that run on your laptop and in CI, without an org.', ex: 'npm run test:unit' }
        ],
        hi: 'User ki kanipinche prati screen ki Git lo oka metadata peru undi: App, Tab, FlexiPage, Layout, LWC.',
        tip: 'Changed a page by clicks? Retrieve it, or your next deploy will put the old page back.' },

      // ---------------------------------------------------------------- ORGS
      { id: 'orgs', icon: '🏗️', kicker: 'Salesforce basics · in pictures', title: 'Orgs & Environments', sub: 'Where you build, where you test, where customers live',
        flowTitle: 'From the first idea to the customer', pill: 'Dev Hub',
        groups: [['build', 'Build', C.blue], ['test', 'Test', C.purple], ['live', 'Live', C.red], ['tool', 'Tools', C.orange]],
        flow: [
          { i: '🧪', t: 'Scratch org', s: 'from Git, expires', g: 'build', d: 'A brand-new, empty org created from a recipe file and your Git source. Lives 1–30 days (7 by default).', a: 'A pop-up kitchen built for one dish, then removed.', ex: 'sf org create scratch --definition-file config/project-scratch-def.json --alias acme-scratch --target-dev-hub acme-dev' },
          { i: '🔧', t: 'Developer sandbox', s: 'metadata only', g: 'build', d: 'A copy of Production’s setup with no records. Small storage, can refresh daily.', a: 'Your own practice kitchen.' },
          { i: '🧰', t: 'Developer Pro', s: 'more storage', g: 'build', d: 'Like a Developer sandbox, with more storage for bigger test data.' },
          { i: '🧫', t: 'Partial Copy', s: 'sample of data', g: 'test', d: 'Setup plus a sample of real records chosen by a template. Good for testing with realistic data.' },
          { i: '🏭', t: 'Full sandbox', s: 'full copy', g: 'test', d: 'An exact copy of Production with all data. Used for UAT, performance and final checks. Slow to refresh.', a: 'A full rehearsal of the restaurant before opening.' },
          { i: '🏠', t: 'Production', s: 'real customers', g: 'live', d: 'The live org your company uses. Changes arrive only through tested, approved deploys.', a: 'The customer’s home: deliver only what was checked.' }
        ],
        chipsTitle: 'The ones you will hear about',
        chips: [
          { t: 'Dev Hub', g: 'tool', d: 'The org that creates and tracks scratch orgs. In this course: acme-dev.' },
          { t: 'Developer Edition', g: 'build', d: 'A free org anyone can sign up for. Our acme-dev and acme-prod are these.' },
          { t: 'Trailhead Playground', g: 'build', d: 'A free practice org linked to Trailhead for badges.' },
          { t: 'Refresh', g: 'test', d: 'Recreate a sandbox from Production. Its own changes are lost, so commit them to Git first.' },
          { t: 'Org alias', g: 'tool', d: 'A short name for an org in the CLI, like <code>acme-dev</code>, instead of a long username.', ex: 'sf org list' },
          { t: 'Source tracking', g: 'tool', d: 'Scratch orgs and some sandboxes remember what changed, so deploy and retrieve move only your changes.' },
          { t: 'UAT', g: 'test', d: 'User Acceptance Testing: business users try the change in a sandbox before Production.' },
          { t: 'Hotfix org', g: 'live', d: 'A sandbox kept matching Production, for urgent fixes that cannot wait for the release train.' }
        ],
        hi: 'Sandbox ante vantagadi, Production ante customer illu. Vantagadi lo test chesi, approve aina tarvate intiki pampandi.',
        tip: 'Never build in Production. Build in a scratch org or sandbox, test, then deploy.' },

      // ---------------------------------------------------------------- METADATA
      { id: 'metadata', icon: '🧾', kicker: 'Salesforce DevOps · in pictures', title: 'Metadata vs Data', sub: 'What you deploy, what you don’t, and how it travels',
        flowTitle: 'How a change travels', pill: 'Setup click',
        groups: [['type', 'Metadata types', C.blue], ['file', 'Files', C.purple], ['move', 'Moving it', C.orange], ['not', 'Not metadata', C.red]],
        flow: [
          { i: '🛠️', t: 'Metadata', s: 'the setup', g: 'type', d: 'How the org is built: objects, fields, flows, Apex, pages, permissions. Deployable.', a: 'The recipe and the kitchen layout.' },
          { i: '📄', t: 'Data', s: 'the records', g: 'not', d: 'The records people create: accounts, orders, cases. Moved with data tools, not deploys.', a: 'The actual food orders of the day.' },
          { i: '📁', t: 'Source format', s: 'XML in Git', g: 'file', d: 'Each item is its own small XML file under <code>force-app</code>, so Git can track every change.', ex: 'force-app/main/default/classes/DeliveryFee.cls\nforce-app/main/default/classes/DeliveryFee.cls-meta.xml' },
          { i: '🧾', t: 'package.xml', s: 'the order bill', g: 'file', d: 'A list of metadata types and names to retrieve or deploy.', a: 'The order bill: exactly what goes in the bag.', ex: '<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n    <types>\n        <members>Delivery_Order__c</members>\n        <name>CustomObject</name>\n    </types>\n    <version>62.0</version>\n</Package>' },
          { i: '⬇️', t: 'Retrieve', s: 'org → files', g: 'move', d: 'Copy metadata from an org into your project files.', ex: 'sf project retrieve start --metadata CustomObject:Delivery_Order__c --target-org acme-dev' },
          { i: '⬆️', t: 'Deploy', s: 'files → org', g: 'move', d: 'Send metadata from your files to an org. All or nothing in Production.', ex: 'sf project deploy start --manifest manifest/package.xml --target-org acme-dev' }
        ],
        chipsTitle: 'The metadata types you will deploy most',
        chips: [
          { t: 'CustomObject', g: 'type', d: 'An object and its settings. Fields are separate items: CustomField.' },
          { t: 'CustomField', g: 'type', d: 'One field, named Object.Field, like <code>Delivery_Order__c.Rating__c</code>.' },
          { t: 'ApexClass', g: 'type', d: 'A class and its meta file. Needs tests to reach Production.' },
          { t: 'ApexTrigger', g: 'type', d: 'A trigger and its meta file. Needs some test coverage.' },
          { t: 'Flow', g: 'type', d: 'One flow, saved by version. Deploying can create a new version.' },
          { t: 'PermissionSet', g: 'type', d: 'Access settings in one file. The safe way to move access between orgs.' },
          { t: 'Layout / FlexiPage', g: 'type', d: 'Page layouts and Lightning pages.' },
          { t: 'LightningComponentBundle', g: 'type', d: 'An LWC folder: html, js, css and meta file.' },
          { t: 'Custom metadata records', g: 'type', d: 'Settings records (<code>__mdt</code>) that deploy like metadata. Good for feature flags and config.' },
          { t: 'destructiveChanges.xml', g: 'file', d: 'A list of items to delete during a deploy, before or after the rest.' },
          { t: 'Records', g: 'not', d: 'Move with <code>sf data</code> commands, Data Loader or a tool, never with a metadata deploy.', ex: 'sf data import tree --files data/Initiative__c.json --target-org acme-dev' },
          { t: 'Users & passwords', g: 'not', d: 'Users are data, and secrets never go in Git.' }
        ],
        hi: 'Metadata ante restaurant ela kattaro, data ante roju vachhe orders. Deploy metadata ni matrame teesukeltundi.',
        tip: 'If a change is not in Git, it is not in the release.' },

      // ---------------------------------------------------------------- GIT
      { id: 'git', icon: '🌿', kicker: 'Salesforce DevOps · in pictures', title: 'Git in One Picture', sub: 'From a saved file to a reviewed change on GitHub',
        flowTitle: 'The life of one change', pill: 'git status',
        groups: [['local', 'On your laptop', C.blue], ['branch', 'Branches', C.purple], ['remote', 'GitHub', C.orange], ['undo', 'Fix & undo', C.red]],
        flow: [
          { i: '📝', t: 'Working folder', s: 'files you edit', g: 'local', d: 'The files on your laptop. Git notices changes but has not saved them yet.', a: 'The cook is still preparing the dish.' },
          { i: '📥', t: 'Staging', s: 'git add', g: 'local', d: 'Pick which changes go into the next snapshot.', a: 'Putting items on the tray.', ex: 'git add force-app' },
          { i: '📸', t: 'Commit', s: 'git commit', g: 'local', d: 'A saved snapshot with a message, so you can always go back.', a: 'Sealing the bag and writing the order number on it.', ex: 'git commit -m "Delivery fee by distance"' },
          { i: '🌿', t: 'Branch', s: 'git switch -c', g: 'branch', d: 'A separate line of work, so your change does not disturb others until it is ready.', ex: 'git switch -c feature/delivery-fee' },
          { i: '☁️', t: 'Push', s: 'git push', g: 'remote', d: 'Send your commits to GitHub so others and the pipeline can see them.', ex: 'git push -u origin feature/delivery-fee' },
          { i: '🔀', t: 'Pull request', s: 'review + checks', g: 'remote', d: 'Ask to merge your branch. Teammates review and the pipeline runs checks before it is merged.', a: 'The manager checks the bag before it leaves.' }
        ],
        chipsTitle: 'The commands you will type every day',
        chips: [
          { t: 'clone', g: 'remote', d: 'Copy a repository from GitHub to your laptop, once.', ex: 'git clone https://github.com/YOUR-USER/sf-devops-training.git' },
          { t: 'status', g: 'local', d: 'What changed, what is staged, which branch you are on. Run it often.', ex: 'git status' },
          { t: 'diff', g: 'local', d: 'Show exactly which lines changed.', ex: 'git diff' },
          { t: 'pull', g: 'remote', d: 'Bring the latest commits from GitHub into your branch.', ex: 'git pull' },
          { t: 'merge', g: 'branch', d: 'Join one branch into another.', ex: 'git merge develop' },
          { t: 'Conflict', g: 'branch', d: 'Two branches changed the same lines. Git marks them; you choose what stays, then commit.' },
          { t: 'tag', g: 'branch', d: 'A name pinned to one commit, like <code>prod-12</code> for a release.', ex: 'git tag --list "prod-*"' },
          { t: 'log', g: 'local', d: 'The history of commits.', ex: 'git log --oneline --graph -10' },
          { t: 'revert', g: 'undo', d: 'Make a new commit that undoes an old one. Safe on shared branches.', ex: 'git revert --no-edit <commit>' },
          { t: 'restore', g: 'undo', d: 'Throw away unsaved changes to a file.', ex: 'git restore path/to/file' },
          { t: '.gitignore', g: 'undo', d: 'Files Git must never track: keys, <code>.env</code>, <code>.sf/</code>, <code>node_modules/</code>.' }
        ],
        hi: 'Commit ante photo teesukovadam. Tappu jarigina, mundu teesina photo ki tirigi vellochu.',
        tip: 'Small commits with clear messages make reviews and rollbacks easy.' },

      // ---------------------------------------------------------------- CLI
      { id: 'cli', icon: '⌨️', kicker: 'Salesforce DevOps · in pictures', title: 'Salesforce CLI', sub: 'The sf commands behind every pipeline',
        flowTitle: 'A day with the CLI', pill: 'sf',
        groups: [['org', 'Orgs', C.blue], ['make', 'Create files', C.purple], ['move', 'Deploy & retrieve', C.orange], ['check', 'Tests & data', C.red]],
        flow: [
          { i: '🔑', t: 'Log in', s: 'sf org login', g: 'org', d: 'Connect the CLI to an org once and give it a short alias.', ex: 'sf org login web --alias acme-dev' },
          { i: '✨', t: 'Generate', s: 'sf … generate', g: 'make', d: 'Create correct starter files for a project, object, field, class or component.', ex: 'sf apex generate class --name DeliveryFee --output-dir force-app/main/default/classes' },
          { i: '⬆️', t: 'Deploy', s: 'files → org', g: 'move', d: 'Send your files to an org.', ex: 'sf project deploy start --source-dir force-app --target-org acme-dev' },
          { i: '⬇️', t: 'Retrieve', s: 'org → files', g: 'move', d: 'Bring changes made by clicks back into your files.', ex: 'sf project retrieve start --metadata CustomObject:Delivery_Order__c --target-org acme-dev' },
          { i: '🧪', t: 'Test', s: 'sf apex run test', g: 'check', d: 'Run Apex tests in an org and see coverage.', ex: 'sf apex run test --test-level RunLocalTests --code-coverage --result-format human --wait 10 --target-org acme-dev' },
          { i: '📊', t: 'Data', s: 'sf data', g: 'check', d: 'Query, create, import and export records.', ex: 'sf data query --query "SELECT Name, Delivery_Fee__c FROM Delivery_Order__c LIMIT 5" --target-org acme-dev' }
        ],
        chipsTitle: 'The commands you will use most',
        chips: [
          { t: 'org list', g: 'org', d: 'All orgs the CLI knows, with aliases.', ex: 'sf org list' },
          { t: 'org open', g: 'org', d: 'Open an org in the browser, already logged in.', ex: 'sf org open --target-org acme-dev' },
          { t: 'org create scratch', g: 'org', d: 'Make a fresh scratch org from the Dev Hub.', ex: 'sf org create scratch --definition-file config/project-scratch-def.json --alias acme-scratch --target-dev-hub acme-dev' },
          { t: 'project generate', g: 'make', d: 'Create a new Salesforce DX project folder.', ex: 'sf project generate --name sf-devops-training' },
          { t: 'schema generate field', g: 'make', d: 'Create a field file by answering questions.', ex: 'sf schema generate field --label "Distance" --object force-app/main/default/objects/Delivery_Order__c' },
          { t: 'deploy preview', g: 'move', d: 'Show what a deploy would send, without sending it.', ex: 'sf project deploy preview --target-org acme-dev' },
          { t: 'deploy validate', g: 'move', d: 'A full trial deploy with tests that saves nothing. Returns a job id.', ex: 'sf project deploy validate --source-dir force-app --test-level RunLocalTests --target-org acme-prod' },
          { t: 'deploy quick', g: 'move', d: 'Deploy a validation that passed, without running tests again.', ex: 'sf project deploy quick --job-id 0Af... --target-org acme-prod' },
          { t: 'org assign permset', g: 'org', d: 'Give a permission set to the logged-in user.', ex: 'sf org assign permset --name Delivery_User --target-org acme-dev' },
          { t: 'data import tree', g: 'check', d: 'Load test records from JSON files.', ex: 'sf data import tree --files data/Initiative__c.json --target-org acme-dev' },
          { t: 'code-analyzer run', g: 'check', d: 'Scan code for security and quality problems.', ex: 'sf code-analyzer run --severity-threshold 2 --view table' },
          { t: '--help', g: 'check', d: 'Every command explains its own flags.', ex: 'sf project deploy start --help' }
        ],
        hi: 'Prati pipeline lopala jarigedi ee sf commands e. Meeru laptop lo type chesedi, robot CI lo type chestundi.',
        tip: 'Always pass --target-org so you never deploy to the wrong org.' },

      // ---------------------------------------------------------------- DEPLOY
      { id: 'deploy', icon: '🚚', kicker: 'Salesforce DevOps · in pictures', title: 'A Safe Deploy, Step by Step', sub: 'Validate, test, then deploy in seconds',
        flowTitle: 'From the order bill to the customer’s home', pill: 'package.xml',
        groups: [['check', 'Checks', C.blue], ['test', 'Test levels', C.purple], ['speed', 'Speed', C.orange], ['del', 'Deletes & safety', C.red]],
        flow: [
          { i: '🧾', t: 'Pick changes', s: 'package.xml / delta', g: 'speed', d: 'Decide exactly what goes: a package.xml, a folder, or only what changed since the last release (delta).', a: 'Write the order bill.' },
          { i: '🔍', t: 'Validate', s: 'check only', g: 'check', d: 'A full trial deploy that compiles and runs tests, then saves nothing.', a: 'Taste the dish before it leaves the kitchen.', ex: 'sf project deploy validate --manifest delta/package/package.xml --test-level RunLocalTests --target-org acme-prod' },
          { i: '🧪', t: 'Run tests', s: 'test level', g: 'test', d: 'Apex tests run in the target org. Any failure stops the deploy.' },
          { i: '📈', t: 'Coverage', s: '75% rule', g: 'test', d: 'Production needs at least 75% coverage across Apex and some coverage for every trigger.' },
          { i: '✅', t: 'Approve', s: 'a person says yes', g: 'check', d: 'A release manager approves, usually in the pipeline.' },
          { i: '⚡', t: 'Quick deploy', s: 'seconds', g: 'speed', d: 'Deploy the validated job without running tests again, within 10 days of validation.', a: 'The tasted dish goes straight into the bag.', ex: 'sf project deploy quick --job-id 0Af... --target-org acme-prod' }
        ],
        chipsTitle: 'The ones you will see in production',
        chips: [
          { t: 'NoTestRun', g: 'test', d: 'No tests. Fine for sandboxes; Production only allows it when no Apex is deployed.' },
          { t: 'RunSpecifiedTests', g: 'test', d: 'Only the test classes you name. Each changed class and trigger needs 75% from those tests.', ex: '--test-level RunSpecifiedTests --tests DeliveryFeeTest' },
          { t: 'RunLocalTests', g: 'test', d: 'All your tests, not managed packages. The Production default when Apex is included.' },
          { t: 'RunAllTestsInOrg', g: 'test', d: 'Every test, including managed packages. Slow; rarely needed.' },
          { t: 'Delta deploy', g: 'speed', d: 'Only what changed between two commits, made with sfdx-git-delta.', ex: 'sf sgd source delta --from prod-11 --to HEAD --source-dir force-app --output-dir delta' },
          { t: 'Destructive changes', g: 'del', d: 'Delete items as part of a deploy, before (pre) or after (post) the rest.', ex: '--post-destructive-changes delta/destructiveChanges/destructiveChanges.xml' },
          { t: 'All or nothing', g: 'del', d: 'In Production one failure rolls back the whole deploy. Nothing half-done.' },
          { t: 'Deployment Status', g: 'check', d: 'Setup page with every deploy, its errors and test results.' },
          { t: 'Rollback', g: 'del', d: 'No undo button: redeploy the last good version, or switch a feature flag off.' }
        ],
        hi: 'Validate ante ruchi chudadam, quick deploy ante ruchi chusina vantakam ni ventane pack cheyyadam.',
        tip: 'Validate during the day, quick deploy in the release window.' },

      // ---------------------------------------------------------------- PIPELINE
      { id: 'pipeline', icon: '🚦', kicker: 'Salesforce DevOps · in pictures', title: 'A CI/CD Pipeline', sub: 'What the robot does after you push',
        flowTitle: 'One push, start to finish', pill: 'git push',
        groups: [['words', 'Pipeline words', C.blue], ['login', 'Secrets & login', C.purple], ['gate', 'Gates', C.orange], ['rel', 'Release', C.red]],
        flow: [
          { i: '🔔', t: 'Trigger', s: 'push or PR', g: 'words', d: 'An event starts the pipeline: a pull request, a push to develop, a schedule, or a button.', a: 'An order comes in.' },
          { i: '🖥️', t: 'Runner', s: 'a fresh machine', g: 'words', d: 'A clean computer in the cloud that installs the CLI and checks out your code.' },
          { i: '🔑', t: 'Login', s: 'JWT, no browser', g: 'login', d: 'The robot logs in with a certificate and a key stored as a secret. No password, no browser.', a: 'The rider shows a digital pass at the gate.' },
          { i: '🧹', t: 'Checks', s: 'lint, scan, test', g: 'gate', d: 'Jest, ESLint, Prettier, Code Analyzer and a validate deploy. Any red check blocks the merge.' },
          { i: '🚚', t: 'Deploy', s: 'to the next org', g: 'rel', d: 'After merge, deploy what changed to the next org, like acme-dev.' },
          { i: '✅', t: 'Approve & release', s: 'to Production', g: 'gate', d: 'A person approves, the pipeline quick-deploys to Production and tags the release.', ex: 'prod-12   ← tag on the released commit' }
        ],
        chipsTitle: 'The words you will hear in every team',
        chips: [
          { t: 'Workflow / pipeline', g: 'words', d: 'The YAML file that describes the whole process. GitHub: <code>.github/workflows/*.yml</code>.' },
          { t: 'Job', g: 'words', d: 'A group of steps that runs on one runner. Jobs can depend on other jobs.' },
          { t: 'Step', g: 'words', d: 'One command or action inside a job.', ex: '- run: sf project deploy validate --manifest delta/package/package.xml --target-org ci-org' },
          { t: 'Secret', g: 'login', d: 'A hidden value like the JWT key. Shown as *** in logs. Never in Git.' },
          { t: 'Environment', g: 'gate', d: 'A named target like production, with required reviewers and its own secrets.' },
          { t: 'Required check', g: 'gate', d: 'A branch rule: the PR cannot merge until this check is green.' },
          { t: 'Artifact', g: 'words', d: 'A file the pipeline keeps, like test results or a scan report.' },
          { t: 'Matrix', g: 'words', d: 'One job definition run several times, for example once per org.' },
          { t: 'Reusable workflow', g: 'words', d: 'One shared YAML called by many pipelines, so logic lives in one place.' },
          { t: 'Release tag', g: 'rel', d: 'A Git tag like prod-12 marking what is in Production. The start of the next delta.' }
        ],
        hi: 'Meeru push chesaka migathadi antha robot chestundi: login, check, deploy. Production ki matram manishi approve cheyyali.',
        tip: 'Same steps in GitHub Actions, Azure DevOps or Copado: only the buttons differ.' },

      // ---------------------------------------------------------------- TOOLS
      { id: 'tools', icon: '🧰', kicker: 'Salesforce DevOps · in pictures', title: 'The DevOps Tools Map', sub: 'Which tool does what, from free to enterprise',
        flowTitle: 'From clicks to full pipelines', pill: 'Choose',
        groups: [['free', 'Free from Salesforce', C.blue], ['diy', 'Build your own', C.purple], ['paid', 'Paid platforms', C.orange], ['old', 'Older ways', C.red]],
        flow: [
          { i: '📦', t: 'Change sets', s: 'clicks, org to org', g: 'old', d: 'Move metadata between connected orgs with clicks. No Git, no history, no deletes.', a: 'Carrying food by hand to the neighbour.' },
          { i: '⌨️', t: 'Salesforce CLI', s: 'the engine', g: 'free', d: 'The command line that every modern tool uses underneath.' },
          { i: '🐙', t: 'GitHub Actions', s: 'YAML pipelines', g: 'diy', d: 'Pipelines you write yourself next to your code. Free for public repos, with free minutes for private ones.' },
          { i: '🔷', t: 'Azure DevOps', s: 'Boards + Pipelines', g: 'diy', d: 'Microsoft’s suite: work items, Git repos and YAML pipelines in one place.' },
          { i: '🧭', t: 'DevOps Center', s: 'free, click-based', g: 'free', d: 'Salesforce’s free tool for admins: work items, Git branches and promotions with clicks.' },
          { i: '🏢', t: 'Copado · Gearset · Flosum', s: 'paid platforms', g: 'paid', d: 'Ready-made DevOps platforms with user stories, compare, rollback, approvals and support.' }
        ],
        chipsTitle: 'The names you will meet in job posts',
        chips: [
          { t: 'Workbench', g: 'old', d: 'A web tool for queries, deploys from a zip and REST calls. Handy for quick checks.' },
          { t: 'ANT Migration Tool', g: 'old', d: 'The older Java-based deploy tool with build.xml. Replaced by the CLI.' },
          { t: 'sfdx-git-delta', g: 'diy', d: 'A CLI plugin that builds a package.xml of only what changed between commits.' },
          { t: 'Code Analyzer', g: 'free', d: 'Salesforce’s scanner for Apex, LWC and Flow: security and quality rules.' },
          { t: 'Copado', g: 'paid', d: 'Built on Salesforce. User stories, promotions, back-promotions and quality gates.' },
          { t: 'Gearset', g: 'paid', d: 'Runs outside Salesforce. Strong compare, deploy, rollback and backups.' },
          { t: 'Flosum', g: 'paid', d: 'Native on Salesforce: everything, including version control, inside the org.' },
          { t: 'Jenkins / GitLab CI', g: 'diy', d: 'Other build servers. Same idea: run sf commands in a pipeline.' }
        ],
        hi: 'Tool emaina lopala jarigedi okate: Git, validate, test, deploy. Tool ni kaadu, aalochana ni nerchukondi.',
        tip: 'Pick the tool your team can run every day, not the one with the most features.' },

      // ---------------------------------------------------------------- DEPLOY ERRORS
      { id: 'deploy-errors', icon: '🩺', kicker: 'Debug like a pro', title: 'Why Did My Deploy Fail?', sub: 'Where the error comes from, and how to fix it',
        flowTitle: 'Where deploy errors come from', pill: 'Deployment Status',
        groups: [['missing', 'Missing pieces', C.blue], ['test', 'Tests', C.purple], ['access', 'Access', C.orange], ['org', 'Org differences', C.red]],
        flow: [
          { i: '🔔', t: 'Deploy failed', s: 'read the first error', g: 'missing', d: 'Start with the first error in the list: later errors are often caused by the first.', ex: 'sf project deploy report --job-id 0Af... --target-org acme-dev' },
          { i: '🧩', t: 'Missing item', s: 'dependency', g: 'missing', d: 'Something you deploy points to something not in the deploy and not in the target org.' },
          { i: '🧪', t: 'Test failed', s: 'assert or error', g: 'test', d: 'An Apex test failed in the target org, often because its data or settings differ.' },
          { i: '📉', t: 'Coverage', s: 'under 75%', g: 'test', d: 'Tests passed, but they do not cover enough of the Apex.' },
          { i: '🔐', t: 'Access', s: 'CI user rights', g: 'access', d: 'The deploying user lacks a permission, or the feature is not visible to it.' },
          { i: '🌫️', t: 'Org differs', s: 'drift', g: 'org', d: 'The target org has something your Git does not: a feature off, a click change, a validation rule.' }
        ],
        chipsTitle: 'The ones you will see in production',
        chips: [
          { t: 'Variable does not exist', g: 'missing', d: 'Apex uses a field or class that is not in the deploy or the org. Add it, or fix the spelling.' },
          { t: 'Invalid type', g: 'missing', d: 'Apex uses an object or class that is missing. Deploy it in the same package.' },
          { t: 'No such column', g: 'missing', d: 'A SOQL query names a field that is missing or hidden from the user.' },
          { t: 'Cannot delete: in use', g: 'missing', d: 'A field or class you delete is still used by a flow, layout or Apex. Remove the use first.' },
          { t: 'Assertion failed', g: 'test', d: 'The test ran and got the wrong answer. Read the assert message.' },
          { t: 'Validation exception', g: 'test', d: '<code>FIELD_CUSTOM_VALIDATION_EXCEPTION</code>: a validation rule in the target org rejects your test data.' },
          { t: 'Required field missing', g: 'test', d: '<code>REQUIRED_FIELD_MISSING</code>: test data does not fill a field the target org requires.' },
          { t: 'Duplicate value', g: 'test', d: '<code>DUPLICATE_VALUE</code>: test data clashes with a unique field. Make test values unique.' },
          { t: 'Low coverage', g: 'test', d: 'Fewer than 75% of lines covered. Write tests for the untested branches, not empty tests.' },
          { t: 'Insufficient access', g: 'access', d: '<code>INSUFFICIENT_ACCESS</code>: the deploy user needs a permission. Add it to its permission set.' },
          { t: 'Not available in this org', g: 'org', d: 'The metadata needs a feature or licence the target org does not have switched on.' },
          { t: 'Overwrote a click change', g: 'org', d: 'Not an error, a surprise: the org had a change that was not in Git. Retrieve and commit first.' }
        ],
        hi: 'Modati error ni jagrattha ga chadavandi. Chala sarlu migatha errors anni daani valle vastayi.',
        tip: 'Validate in an org like the target before release day, and most of these never reach Production.' },

      // ---------------------------------------------------------------- CLOUDS
      { id: 'clouds', icon: '☁️', kicker: 'Salesforce basics · in pictures', title: 'The Salesforce Clouds', sub: 'What each product is for, in one line each',
        flowTitle: 'One customer, many clouds', pill: 'One platform',
        groups: [['core', 'Core CRM', C.blue], ['reach', 'Reach customers', C.purple], ['data', 'Data & AI', C.orange], ['build', 'Build & connect', C.red]],
        flow: [
          { i: '💼', t: 'Sales Cloud', s: 'win deals', g: 'core', d: 'Leads, accounts, contacts and opportunities: everything a sales team needs to find and close deals.', a: 'Getting a new restaurant to join the app.' },
          { i: '🎧', t: 'Service Cloud', s: 'help customers', g: 'core', d: 'Cases, queues, knowledge articles and omni-channel routing for support teams.', a: 'The help desk when a delivery is late.' },
          { i: '🌐', t: 'Experience Cloud', s: 'portals & sites', g: 'reach', d: 'Websites and portals where customers or partners log in and see their own Salesforce data.', a: 'The restaurant-partner portal to see their orders.' },
          { i: '📣', t: 'Marketing Cloud', s: 'campaigns', g: 'reach', d: 'Email, SMS and journeys that send the right message at the right time. Mostly a separate platform with its own setup.' },
          { i: '📊', t: 'Data Cloud', s: 'one customer view', g: 'data', d: 'Brings customer data from many systems into one profile that other clouds and AI can use. Salesforce now calls it Data 360.' },
          { i: '🤖', t: 'Agentforce', s: 'AI agents', g: 'data', d: 'AI agents that answer customers and do tasks inside Salesforce, using your data and your automation.' }
        ],
        chipsTitle: 'Other names you will see in job posts',
        chips: [
          { t: 'Platform', g: 'build', d: 'The base under every cloud: objects, flows, Apex and LWC. Custom apps are built here.' },
          { t: 'Commerce Cloud', g: 'reach', d: 'Online shops for B2C and B2B selling.' },
          { t: 'Field Service', g: 'core', d: 'Scheduling and sending technicians, with a mobile app.' },
          { t: 'Industry clouds', g: 'core', d: 'Ready-made data models for one industry: Financial Services, Health, Manufacturing and more.' },
          { t: 'CPQ / Revenue', g: 'core', d: 'Configure, price and quote: build complex quotes and contracts.' },
          { t: 'Tableau', g: 'data', d: 'Analytics and dashboards across all your data, not only Salesforce.' },
          { t: 'MuleSoft', g: 'build', d: 'An integration platform that connects Salesforce to other systems through APIs.' },
          { t: 'Slack', g: 'build', d: 'Team chat, owned by Salesforce, with apps and workflows linked to Salesforce records.' },
          { t: 'AppExchange', g: 'build', d: 'Salesforce’s app store: ready-made apps and components you install into your org.' }
        ],
        hi: 'Anni clouds okate platform paina nadustayi. Objects, flows, permissions anni chotla okate, anduke DevOps kuda okate.',
        tip: 'Every cloud runs on the same platform, so the same DevOps process works for all of them.' },

      // ---------------------------------------------------------------- REPORTS
      { id: 'reports', icon: '📊', kicker: 'Salesforce basics · in pictures', title: 'Reports & Dashboards', sub: 'From records to a chart your manager opens every Monday',
        flowTitle: 'From records to a dashboard', pill: 'Reports tab',
        groups: [['src', 'Source', C.blue], ['shape', 'Report formats', C.purple], ['show', 'Show & share', C.orange], ['git', 'In Git', C.red]],
        flow: [
          { i: '🧭', t: 'Report type', s: 'which records', g: 'src', d: 'Decides which object and related objects a report can use, like “Delivery Orders with Riders”.', a: 'Which registers you are allowed to read.' },
          { i: '🔎', t: 'Filters', s: 'which rows', g: 'src', d: 'Narrow the records: this month, my team, status is Delivered.' },
          { i: '🧮', t: 'Report', s: 'rows & totals', g: 'shape', d: 'A saved question about your data, with groups and totals.', a: '“How many orders did each area deliver this week?”' },
          { i: '📈', t: 'Chart', s: 'picture of a report', g: 'show', d: 'A bar, line, donut or gauge chart on top of a report’s groups.' },
          { i: '🖥️', t: 'Dashboard', s: 'many charts', g: 'show', d: 'A page of components, each showing one report, viewed as a chosen running user.', a: 'The screen on the manager’s wall.' },
          { i: '📬', t: 'Subscribe', s: 'by email', g: 'show', d: 'Get a report or dashboard emailed on a schedule.' }
        ],
        chipsTitle: 'The ones you will build',
        chips: [
          { t: 'Tabular', g: 'shape', d: 'A simple list of rows, like a spreadsheet. Good for exports.' },
          { t: 'Summary', g: 'shape', d: 'Rows grouped with subtotals, like orders by area.' },
          { t: 'Matrix', g: 'shape', d: 'Grouped by rows and columns, like orders by area and by week.' },
          { t: 'Joined', g: 'shape', d: 'Several report blocks side by side, even from different report types.' },
          { t: 'Summary formula', g: 'shape', d: 'A calculation on totals, like average fee per order.' },
          { t: 'Report folder', g: 'show', d: 'Folders control who can see and edit reports and dashboards.' },
          { t: 'Dynamic dashboard', g: 'show', d: 'Shows each viewer their own data, instead of one running user’s view.' },
          { t: 'Report & Dashboard metadata', g: 'git', d: 'Reports, dashboards, report types and folders are metadata. Deploy the folder too, or the deploy fails.', ex: 'sf project retrieve start --metadata "Report:Delivery_Reports/Orders_by_Area" --target-org acme-dev' },
          { t: 'Custom report type', g: 'git', d: 'The ReportType metadata. Deploy it before the reports that use it.' }
        ],
        hi: 'Report anedi data ki adige prashna, dashboard aa samadhanalanu bommala ga chupistundi.',
        tip: 'Reports live in folders: always deploy the folder with the report.' },

      // ---------------------------------------------------------------- APEX & SOQL
      { id: 'apex-soql', icon: '🧑‍💻', kicker: 'Building on Salesforce · in pictures', title: 'Apex & SOQL', sub: 'Salesforce’s own code and query language, in plain words',
        flowTitle: 'A typical piece of Apex', pill: 'Trigger or button',
        groups: [['query', 'Queries', C.blue], ['dml', 'Saving data', C.purple], ['safe', 'Safety', C.orange], ['limit', 'Limits & tests', C.red]],
        flow: [
          { i: '🔍', t: 'SOQL query', s: 'read records', g: 'query', d: 'Ask the database for records, like SQL but for Salesforce objects.', a: 'Pull today’s orders from the register.', ex: 'List<Delivery_Order__c> orders = [\n    SELECT Id, Name, Delivery_Fee__c\n    FROM Delivery_Order__c\n    WHERE Delivery_Date__c = TODAY\n];' },
          { i: '📋', t: 'List of records', s: 'in memory', g: 'query', d: 'The result is a list of sObjects you can loop over and change.' },
          { i: '🔁', t: 'Logic', s: 'loops & rules', g: 'safe', d: 'Loop over the whole list and change fields. Never query or save inside the loop.', ex: 'for (Delivery_Order__c o : orders) {\n    o.Delivery_Fee__c = DeliveryFee.forDistance(o.Distance_Km__c);\n}' },
          { i: '💾', t: 'DML', s: 'save records', g: 'dml', d: 'Save the whole list with one statement: insert, update, upsert or delete.', a: 'Write all the changes in the register at once.', ex: 'update orders;' },
          { i: '🛡️', t: 'Sharing & access', s: 'who is running', g: 'safe', d: '<code>with sharing</code> respects record sharing; <code>WITH USER_MODE</code> also respects object and field access.' },
          { i: '🧪', t: 'Test', s: '@IsTest', g: 'limit', d: 'A test class makes its own data, runs the code and checks results with asserts.' }
        ],
        chipsTitle: 'The ones you will use every week',
        chips: [
          { t: 'Bind variable', g: 'query', d: 'Put an Apex variable in a query with a colon. Safe from injection.', ex: 'WHERE Name = :orderName' },
          { t: 'Parent fields', g: 'query', d: 'Read fields of a related parent with a dot. Custom relationships end in <code>__r</code>.', ex: 'SELECT LastName, Account.Name FROM Contact' },
          { t: 'Child subquery', g: 'query', d: 'Read related child records in the same query.', ex: 'SELECT Name, (SELECT Name FROM Contacts) FROM Account' },
          { t: 'Aggregate', g: 'query', d: 'COUNT, SUM, AVG, MIN, MAX with GROUP BY.', ex: 'SELECT COUNT() FROM Delivery_Order__c' },
          { t: 'SOSL', g: 'query', d: 'Text search across several objects at once, like the global search box.' },
          { t: 'upsert', g: 'dml', d: 'Insert new records and update existing ones in one go, matched by Id or an External ID.' },
          { t: 'Database methods', g: 'dml', d: 'Like DML but can save the good records and report the bad ones.', ex: 'Database.insert(records, false);' },
          { t: 'try / catch', g: 'safe', d: 'Handle an exception so the user sees a clear message instead of a crash.' },
          { t: 'Bulkify', g: 'limit', d: 'Write code for 200 records at a time, because triggers receive records in batches.' },
          { t: 'Governor limits', g: 'limit', d: 'Per transaction, for example 100 SOQL queries and 150 DML statements (synchronous). Hit one and everything rolls back.' },
          { t: 'Async Apex', g: 'limit', d: 'Queueable, Batch and Scheduled Apex run later with higher limits, for big jobs.' }
        ],
        hi: 'SOQL tho chadavandi, loop lo maarchandi, okkasare save cheyyandi. Loop lopala query or save chesthe limits daatutaru.',
        tip: 'Query once, loop, save once: that is bulkified Apex.' },

      // ---------------------------------------------------------------- LWC
      { id: 'lwc', icon: '⚡', kicker: 'Building on Salesforce · in pictures', title: 'Lightning Web Components', sub: 'The building blocks of modern Salesforce screens',
        flowTitle: 'One component, four files', pill: 'lwc/',
        groups: [['file', 'Files', C.blue], ['data', 'Getting data', C.purple], ['talk', 'Talking to others', C.orange], ['test', 'Testing & deploy', C.red]],
        flow: [
          { i: '📄', t: 'HTML', s: 'what it shows', g: 'file', d: 'The template: what appears on screen, using Lightning base components.', ex: '<template>\n    <lightning-card title="Delivery fee">\n        <p class="slds-p-around_medium">{fee}</p>\n    </lightning-card>\n</template>' },
          { i: '🟨', t: 'JavaScript', s: 'how it behaves', g: 'file', d: 'A class with the component’s properties and logic.', ex: 'import { LightningElement, api } from \'lwc\';\n\nexport default class DeliveryCard extends LightningElement {\n    @api fee;\n}' },
          { i: '🧾', t: 'js-meta.xml', s: 'where it can go', g: 'file', d: 'Says whether the component is exposed and on which pages it can be placed (targets).', a: 'The label saying which counters may serve this dish.' },
          { i: '📥', t: '@api', s: 'values in', g: 'talk', d: 'A public property the parent or the page can set.', a: 'The order slip handed to the cook.' },
          { i: '🔌', t: '@wire / Apex', s: 'get data', g: 'data', d: 'Read Salesforce data with <code>@wire</code>, Lightning Data Service, or by calling an Apex method.' },
          { i: '📣', t: 'Events', s: 'values out', g: 'talk', d: 'A child tells its parent something happened by dispatching an event.', ex: 'this.dispatchEvent(new CustomEvent(\'feechange\', { detail: this.fee }));' }
        ],
        chipsTitle: 'The ones you will meet in projects',
        chips: [
          { t: 'Base components', g: 'file', d: 'Ready-made <code>lightning-*</code> tags: card, button, input, datatable, record-form.' },
          { t: 'CSS file', g: 'file', d: 'Optional styles for this component only.' },
          { t: 'lightning-record-form', g: 'data', d: 'View or edit a record with almost no code, respecting field access.' },
          { t: 'Imperative Apex', g: 'data', d: 'Call an <code>@AuraEnabled</code> Apex method when a button is clicked.' },
          { t: 'Lightning Message Service', g: 'talk', d: 'Lets components that are not parent and child talk across the page.' },
          { t: 'NavigationMixin', g: 'talk', d: 'Open a record, list or page from your component.' },
          { t: 'isExposed + targets', g: 'test', d: 'Must be set in js-meta.xml before the component appears in App Builder.' },
          { t: 'Jest', g: 'test', d: 'Unit tests that run on your laptop and in CI without an org.', ex: 'npm run test:unit' },
          { t: 'ESLint', g: 'test', d: 'Checks the JavaScript for mistakes and LWC rules.', ex: 'npm run lint' },
          { t: 'LightningComponentBundle', g: 'test', d: 'The metadata type: the whole folder deploys together.' }
        ],
        hi: 'Prati LWC ki moodu mukhyamaina files: HTML chupistundi, JS panichestundi, meta file ekkada pettochu cheptundi.',
        tip: 'Keep components small: data comes in with @api, news goes out with events.' },

      // ---------------------------------------------------------------- CONFIG
      { id: 'config', icon: '🎛️', kicker: 'Building on Salesforce · in pictures', title: 'Settings Without Code Changes', sub: 'Custom metadata, custom settings, labels and credentials',
        flowTitle: 'Where to keep a value that may change', pill: 'Not in code',
        groups: [['deploy', 'Deploys with metadata', C.blue], ['data', 'Data, set per org', C.purple], ['text', 'Text', C.orange], ['secret', 'Secrets', C.red]],
        flow: [
          { i: '🧾', t: 'Custom metadata', s: '__mdt records', g: 'deploy', d: 'Settings records that deploy like metadata, so every org gets the same values from Git.', a: 'The printed price list sent to every branch.', ex: 'Feature_Flag__mdt flag = Feature_Flag__mdt.getInstance(\'Loyalty_Discount\');' },
          { i: '⚙️', t: 'Custom setting', s: 'per org or user', g: 'data', d: 'Settings stored as data. Values are set in each org and are not deployed with metadata.', a: 'The branch manager’s own note on the wall.', ex: 'Delivery_Settings__c s = Delivery_Settings__c.getInstance();' },
          { i: '🏷️', t: 'Custom label', s: 'translatable text', g: 'text', d: 'Text shown to users, kept out of code and translatable into other languages.', ex: 'String msg = System.Label.Fee_Too_High;' },
          { i: '🔐', t: 'Named credential', s: 'safe callouts', g: 'secret', d: 'Stores an external URL and its login, so Apex calls an API without passwords in code.', ex: 'req.setEndpoint(\'callout:Maps_API/distance\');' },
          { i: '🚩', t: 'Feature flag', s: 'on / off switch', g: 'deploy', d: 'A custom metadata record or custom permission that turns a feature on without a deploy.' },
          { i: '📦', t: 'Static resource', s: 'files', g: 'text', d: 'Images, JavaScript libraries or documents uploaded once and used by components.' }
        ],
        chipsTitle: 'How to choose',
        chips: [
          { t: 'Same in every org?', g: 'deploy', d: 'Use custom metadata: the values travel with your release.' },
          { t: 'Different per org?', g: 'data', d: 'Use a custom setting or an environment-specific custom metadata record, set after deploy.' },
          { t: 'Different per user?', g: 'data', d: 'Use a hierarchy custom setting or a custom permission.' },
          { t: 'Shown to users?', g: 'text', d: 'Use a custom label, so it can be translated and changed without code.' },
          { t: 'A password or token?', g: 'secret', d: 'Use a named credential with an external credential. Never in code, labels or Git.' },
          { t: 'No SOQL limit', g: 'deploy', d: '<code>getInstance()</code> on custom metadata and custom settings does not count against SOQL limits.' },
          { t: 'Protected', g: 'deploy', d: 'In a managed package, protected records and labels are hidden from the subscriber org.' },
          { t: 'Post-deploy step', g: 'data', d: 'Custom setting values must be loaded in each org: add it to the release checklist.' }
        ],
        hi: 'Maare values ni code lo raayakandi. Anni orgs lo okelaga unte custom metadata, org ki oka laaga unte custom setting.',
        tip: 'If the value travels with the release, use custom metadata. If it differs per org, it is data.' },

      // ---------------------------------------------------------------- PACKAGES
      { id: 'packages', icon: '📦', kicker: 'Building on Salesforce · in pictures', title: 'Packages', sub: 'Shipping a set of metadata as one versioned unit',
        flowTitle: 'From loose files to an installable version', pill: 'Dev Hub',
        groups: [['kind', 'Kinds', C.blue], ['steps', 'Steps', C.purple], ['ship', 'Shipping', C.orange], ['careful', 'Watch out', C.red]],
        flow: [
          { i: '🗃️', t: 'Unpackaged', s: 'org-based', g: 'kind', d: 'Metadata deployed straight into the org. Simple, but nobody can tell which items belong together.', a: 'Loose items thrown in the bag.' },
          { i: '📁', t: 'Package directory', s: 'in sfdx-project.json', g: 'steps', d: 'A folder of source that belongs to one package.', ex: '"packageDirectories": [\n  { "path": "force-app", "package": "Delivery", "versionNumber": "1.0.0.NEXT", "default": true }\n]' },
          { i: '🆕', t: 'Create package', s: 'once', g: 'steps', d: 'Register the package in the Dev Hub. You get an id starting with 0Ho.', ex: 'sf package create --name Delivery --package-type Unlocked --path force-app --target-dev-hub acme-dev' },
          { i: '🏷️', t: 'Version', s: 'a snapshot', g: 'steps', d: 'Build an installable version. You get an id starting with 04t.', a: 'A sealed meal box with a batch number.', ex: 'sf package version create --package Delivery --installation-key-bypass --code-coverage --wait 20 --target-dev-hub acme-dev' },
          { i: '⬇️', t: 'Install', s: 'into an org', g: 'ship', d: 'Install the version into a sandbox or Production.', ex: 'sf package install --package 04t... --target-org acme-dev --wait 10' },
          { i: '⬆️', t: 'Upgrade', s: 'next version', g: 'ship', d: 'Install a newer version over the old one. Items removed from the package can be deprecated or deleted.' }
        ],
        chipsTitle: 'The words you will hear',
        chips: [
          { t: 'package.xml', g: 'careful', d: 'Not a package! Just a list of what to deploy or retrieve.' },
          { t: 'Unlocked package', g: 'kind', d: 'For your own company. Modular and versioned; admins can still change items in the org.' },
          { t: 'Managed package', g: 'kind', d: 'For selling on AppExchange. Has a namespace, protects code, supports upgrades.' },
          { t: 'Namespace', g: 'kind', d: 'A prefix added to every item, like <code>acme__Fee__c</code>, so names never clash.' },
          { t: 'Org-dependent', g: 'kind', d: 'An unlocked package that can use items already in the org instead of declaring dependencies.' },
          { t: 'Dependencies', g: 'steps', d: 'One package can need another. Install them in order.' },
          { t: 'Promote', g: 'ship', d: 'Mark a version as released. Only promoted versions can go into Production.', ex: 'sf package version promote --package 04t... --target-dev-hub acme-dev' },
          { t: '75% coverage', g: 'careful', d: 'A version must be built with --code-coverage and reach 75% before it can be promoted.' },
          { t: 'Installed packages', g: 'ship', d: 'Setup page listing every package in the org, with its version.' },
          { t: 'AppExchange', g: 'ship', d: 'Where companies list managed packages for others to install.' }
        ],
        hi: 'package.xml anedi order bill. Package anedi seal chesina, version number unna meal box.',
        tip: 'Start with source deploys; move to unlocked packages when the org has clear modules.' },

      // ---------------------------------------------------------------- DATA TOOLS
      { id: 'data-tools', icon: '🗄️', kicker: 'Data & integration · in pictures', title: 'Moving Data In and Out', sub: 'Imports, exports, backups and the tools for each',
        flowTitle: 'From a spreadsheet to records', pill: 'CSV file',
        groups: [['tool', 'Tools', C.blue], ['op', 'Operations', C.purple], ['safe', 'Safety', C.orange], ['dev', 'For developers', C.red]],
        flow: [
          { i: '📑', t: 'CSV file', s: 'rows to load', g: 'op', d: 'A spreadsheet saved as CSV, one column per field, one row per record.', a: 'A list of tomorrow’s pre-orders.' },
          { i: '🧙', t: 'Data Import Wizard', s: 'in Setup', g: 'tool', d: 'Clicks in the browser for up to 50,000 records, for common objects and custom objects.' },
          { i: '🚛', t: 'Data Loader', s: 'desktop app', g: 'tool', d: 'An app for large loads (millions of records), exports and deletes. Uses the Bulk API.' },
          { i: '⌨️', t: 'sf data', s: 'CLI', g: 'dev', d: 'Load, export and query records from the terminal, in scripts and pipelines.', ex: 'sf data upsert bulk --sobject Project__c --file data/projects.csv --external-id Project_Code__c --target-org acme-dev --wait 10' },
          { i: '🔁', t: 'Match records', s: 'Id or External ID', g: 'op', d: 'Updates find the right record by its Salesforce Id or by your own External ID field.' },
          { i: '💾', t: 'Back up', s: 'before & after', g: 'safe', d: 'Export the data before a big load or delete, so you can put it back.', a: 'Photograph the register before rewriting it.' }
        ],
        chipsTitle: 'The ones you will see in projects',
        chips: [
          { t: 'Insert', g: 'op', d: 'Create new records.' },
          { t: 'Update', g: 'op', d: 'Change existing records, matched by Id.' },
          { t: 'Upsert', g: 'op', d: 'Update if a match exists, insert if not. Needs an Id or External ID column.' },
          { t: 'Export', g: 'op', d: 'Download records to CSV. Export All also includes deleted and archived ones.' },
          { t: 'Delete / Hard delete', g: 'safe', d: 'Delete sends records to the Recycle Bin; hard delete skips it and needs a special permission.' },
          { t: 'Recycle Bin', g: 'safe', d: 'Deleted records stay restorable for 15 days.' },
          { t: 'Duplicate rules', g: 'safe', d: 'Warn or block when a new record looks like an existing one.' },
          { t: 'Data Export service', g: 'safe', d: 'Setup → Data Export: a weekly or monthly zip of all your data.' },
          { t: 'Data Import tree', g: 'dev', d: 'Load related test records from JSON files, for scratch orgs and sandboxes.', ex: 'sf data import tree --files data/Initiative__c.json --target-org acme-scratch' },
          { t: 'Sandbox seeding', g: 'dev', d: 'Fill a new sandbox or scratch org with safe sample data, never real customer data you do not need.' }
        ],
        hi: 'Pedda data load mundu backup teesukondi. Upsert kosam External ID unte, record ni sarigga match chestundi.',
        tip: 'Test a load with 10 rows in a sandbox first.' },

      // ---------------------------------------------------------------- INTEGRATIONS
      { id: 'integrations', icon: '🔌', kicker: 'Data & integration · in pictures', title: 'Connecting Salesforce to Other Systems', sub: 'APIs, events and safe logins between apps',
        flowTitle: 'Two ways data flows', pill: 'API',
        groups: [['in', 'Into Salesforce', C.blue], ['out', 'Out of Salesforce', C.purple], ['event', 'Events', C.orange], ['login', 'Login & safety', C.red]],
        flow: [
          { i: '🏢', t: 'Other system', s: 'ERP, website, app', g: 'in', d: 'Another application that needs Salesforce data, or has data Salesforce needs.', a: 'The restaurant’s own billing machine.' },
          { i: '🔑', t: 'App + OAuth', s: 'safe login', g: 'login', d: 'An External Client App (or connected app) lets the other system log in with OAuth tokens, not a shared password.' },
          { i: '🌐', t: 'REST API', s: 'records over HTTP', g: 'in', d: 'Read and write records with simple web requests and JSON.', ex: 'GET /services/data/v62.0/sobjects/Delivery_Order__c/a01...' },
          { i: '📤', t: 'Apex callout', s: 'Salesforce calls out', g: 'out', d: 'Apex sends a request to another system, for example to get a distance from a maps service.', ex: 'HttpRequest req = new HttpRequest();\nreq.setEndpoint(\'callout:Maps_API/distance\');\nreq.setMethod(\'GET\');\nHttpResponse res = new Http().send(req);' },
          { i: '📣', t: 'Platform event', s: 'publish & subscribe', g: 'event', d: 'Announce that something happened; any number of systems can listen.', a: 'The kitchen bell: everyone who cares hears it.' },
          { i: '🔄', t: 'Change Data Capture', s: 'record changes', g: 'event', d: 'Salesforce publishes an event every time chosen records change, so other systems stay in sync.' }
        ],
        chipsTitle: 'The ones you will see in projects',
        chips: [
          { t: 'SOAP API', g: 'in', d: 'The older XML-based API, still used by many enterprise tools.' },
          { t: 'Bulk API 2.0', g: 'in', d: 'Load or query millions of records in the background. Data Loader and sf data bulk use it.' },
          { t: 'Composite API', g: 'in', d: 'Several REST calls in one request, to save API calls.' },
          { t: 'Pub/Sub API', g: 'event', d: 'Subscribe to platform events and Change Data Capture from outside Salesforce.' },
          { t: 'Named credential', g: 'login', d: 'Stores the endpoint and login for callouts, so no secrets live in Apex.' },
          { t: 'Remote site setting', g: 'login', d: 'The older way to allow a callout URL. Named credentials replace it.' },
          { t: 'API limits', g: 'login', d: 'Each org has a daily API request allowance. Check it before a big integration.', ex: 'sf limits api display --target-org acme-dev' },
          { t: 'Salesforce Connect', g: 'out', d: 'Shows data from another system as external objects (<code>__x</code>) without copying it.' },
          { t: 'MuleSoft', g: 'out', d: 'A platform for building and managing many integrations in one place.' },
          { t: 'Outbound message', g: 'out', d: 'An older no-code way to send a record to a web service when it changes.' }
        ],
        hi: 'Bayati system ki password ivvakandi. OAuth app, named credential tho surakshitam ga connect cheyyandi.',
        tip: 'No passwords in code: use OAuth apps for calls in and named credentials for calls out.' }
    ]
  };
})();
