/**
 * Classes 27–28: release management, hotfixes and rollback; security, monitoring and AI in DevOps.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 * The metadata and Apex below are the exact files students create; they were checked with
 * sf project convert source, sfdx-git-delta and Code Analyzer.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);
  const D = 'force-app/main/default';

  // ===================== CLASS 27 =====================
  set(27, {
    mins: 120,
    topics: 'Release trains and calendars, Salesforce seasonal releases, hotfix flow, rollback options and reverse deltas, feature flags with custom metadata, environment drift, the five DORA metrics',
    slides: [
      { type: 'title', kicker: 'Class 27 · Part G begins', title: 'Release Management, Hotfix & Rollback', sub: 'Deploy cheyadam vacchu — ippudu eppudu, ela, tappu jarigithe em cheyalo nerchukondi', tags: ['🚂 Release trains', '🩹 Hotfix', '↩️ Rollback', '🚩 Feature flags', '📊 DORA'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🚂', 'Release trains', 'A calendar everyone can plan around'], ['🩹', 'Hotfix', 'An urgent fix without the whole train'], ['↩️', 'Rollback', 'Five ways back, fastest first'],
        ['🚩', 'Feature flags', 'Deploy now, switch on later'], ['🌫️', 'Drift', 'When the org and Git disagree'], ['📊', 'DORA metrics', 'Measure how well you deliver']] },
      { type: 'cards', title: 'Kinds of release', cols: 2, cards: [
        ['🚂', 'Scheduled release', 'Every 2 or 4 weeks, from develop through UAT to Production'], ['🔧', 'Minor release', 'Small, low-risk changes between trains'],
        ['🩹', 'Hotfix', 'Production is broken: fix only that, today'], ['🌦️', 'Salesforce seasonal release', 'Spring, Summer, Winter: Salesforce upgrades your orgs three times a year']] },
      { type: 'image', title: 'Release train with a hotfix', src: 'assets/images/release-hotfix-flow.svg', alt: 'develop merges into main for each release; a hotfix branch starts from main, is released and is merged back into develop' },
      { type: 'table', title: 'A two-week release calendar', head: ['When', 'What happens', 'Who'], rows: [
        ['Days 1–7', 'Build and merge stories into develop', 'Developers, admins'], ['Day 8', 'Code freeze: only fixes after this', 'Release manager'], ['Days 8–10', 'UAT and regression tests', 'Testers, business'],
        ['Day 11', 'Go / no-go meeting', 'Everyone'], ['Day 12', 'Release to Production, tag it', 'Release manager'], ['Days 12–14', 'Hypercare: watch errors and users', 'Whole team']],
        hi: 'Code freeze tarvata kotta feature ledu — bug fix matrame. Deenitho UAT test vruthaa avvadu.' },
      { type: 'cards', title: 'Salesforce’s own releases', cols: 3, cards: [
        ['🌦️', 'Three a year', 'Spring, Summer, Winter'], ['🧪', 'Sandbox preview', 'Some sandboxes get the release weeks early'], ['📖', 'Release notes', 'Read what changes, especially retirements'],
        ['🔁', 'Regression test', 'Run your tests in a preview sandbox'], ['🔢', 'API version', 'Each release adds one: sourceApiVersion in sfdx-project.json'], ['🚫', 'No release then', 'Avoid your own big release on upgrade weekend']] },

      { type: 'section', kicker: 'Part 1', title: 'Hotfixes', sub: 'Production paadayyindi — train antha kosam wait cheyalem' },
      { type: 'flow', title: 'Hotfix flow', cols: 5, steps: [
        ['Branch', 'From main or the last prod tag'], ['Fix', 'Only the bug, nothing else'], ['Review', 'A fast PR, all checks still run'], ['Release', 'Deploy and tag prod-x.y.1'], ['Merge back', 'Into develop, so the bug can’t return']] },
      { type: 'term', title: 'Hotfix in Git', lines: '# start from what Production runs\n$ git switch -c hotfix/rating-label prod-20261208.1\n# …fix, test, commit…\n$ git push -u origin hotfix/rating-label\n# PR into main → pipeline validates, approve, release\n# then bring the fix home\n$ git switch develop\n$ git pull\n$ git merge --no-ff hotfix/rating-label\n$ git push',
        side: [['🏷️', 'Start at the tag', 'Not at develop'], ['🔬', 'Small', 'One fix only'], ['🔁', 'Merge back', 'Or the next release undoes it']] },

      { type: 'section', kicker: 'Part 2', title: 'Rollback & Feature Flags', sub: 'Tappu jariginda? Venakki velle daarulu' },
      { type: 'image', title: 'The rollback ladder', src: 'assets/images/rollback-ladder.svg', alt: 'Five rollback options from fastest to slowest: flag off, redeploy last good version, tool rollback, fix forward, restore data' },
      { type: 'term', title: 'Reverse delta: back to the last good tag', lines: '# delta FROM the bad release TO the good one\n$ sf sgd source delta --from lab-v3 --to lab-v2 --source-dir force-app --output-dir rollback\n#  package.xml            → old versions to redeploy\n#  destructiveChanges.xml → things the bad release added\n$ git switch --detach lab-v2\n$ sf project deploy start --manifest rollback/package/package.xml --post-destructive-changes rollback/destructiveChanges/destructiveChanges.xml --target-org acme-dev\n$ git switch release-lab',
        note: 'Reverse delta: --from chedda release, --to manchi release. Delete ayina field data tirigi raadu.' },
      { type: 'cards', title: 'Feature flags', cols: 3, cards: [
        ['🚩', 'What', 'A switch in Setup that turns a feature on or off'], ['🚚', 'Deploy ≠ release', 'Code reaches Production switched off'], ['🧯', 'Kill switch', 'Turn it off in seconds if it misbehaves'],
        ['🧾', 'Custom metadata', 'A Feature_Flag__mdt record per feature'], ['🔑', 'Custom permission', 'On for some users only'], ['🧹', 'Clean up', 'Remove a flag once the feature is safe']] },
      { type: 'term', title: 'Reading a flag in Apex', lines: 'public with sharing class FeatureFlags {\n    public static Boolean isOn(String flagName) {\n        Feature_Flag__mdt flag = Feature_Flag__mdt.getInstance(flagName);\n        return flag != null && flag.Enabled__c;\n    }\n}\n\n// anywhere in your code\nif (FeatureFlags.isOn(\'Loyalty_Discount\')) {\n    applyDiscount(order);\n}',
        side: [['⚡', 'getInstance', 'No SOQL query used'], ['🛡️', 'Missing = off', 'Safe default'], ['🧾', 'Flow too', 'Flows can read custom metadata']] },

      { type: 'section', kicker: 'Part 3', title: 'Drift & Metrics', sub: 'Org, Git okela unnaya? Team entha baaga pani chestondi?' },
      { type: 'cards', title: 'Environment drift', cols: 3, cards: [
        ['🌫️', 'What', 'The org no longer matches its Git branch'], ['🖱️', 'Causes', 'Changes in Setup, direct deploys, Salesforce upgrades'], ['💥', 'Why it hurts', 'The next deploy overwrites the change, or fails'],
        ['🔍', 'Detect', 'Retrieve, then git diff (the nightly check from Class 18)'], ['🔄', 'Fix', 'Commit the change to Git, or redeploy Git'], ['🔒', 'Prevent', 'No Setup changes in Production for most users']] },
      { type: 'table', title: 'The five DORA metrics', head: ['Metric', 'Question', 'Salesforce example'], rows: [
        ['Deployment frequency', 'How often do we release?', 'Count prod-* tags per week'], ['Change lead time', 'Commit → Production, how long?', 'Commit date vs prod tag date'],
        ['Change failure rate', 'What share of releases break something?', '1 bad release out of 10 = 10%'], ['Failed deployment recovery time', 'How fast do we recover?', 'Incident start → rollback done'], ['Rework rate', 'What share of deploys were unplanned?', 'Hotfixes + rollbacks ÷ all deploys']],
        note: 'DORA 2025 added rework rate as the fifth metric and replaced elite/high/low tiers with team profiles.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔁', 'The bug came back next release', 'The hotfix was never merged into develop. Merge it back.'], ['🗑️', 'Rollback can’t delete a field: it is in use', 'Remove it from layouts, flows and Apex first, or include those in the rollback.'],
        ['🌫️', 'Deploy overwrote a Setup change', 'That was drift. Retrieve and commit Setup changes before deploying.'], ['🚩', 'Flag change does nothing', 'Check the record’s DeveloperName matches the name in code exactly.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🚂', 'Release train', 'Calendar, freeze, go/no-go'], ['🩹', 'Hotfix', 'From the prod tag, merge back'], ['↩️', 'Rollback ladder', 'Flag → redeploy → tool → fix forward → data'], ['📊', 'DORA', 'Five numbers, tracked monthly']],
        homework: ['Write a release calendar for a team that releases every four weeks.', 'Which changes can’t be rolled back by redeploying metadata? Give three.', 'Pick a feature in your org that should have had a feature flag, and explain why.', 'Interview: walk through your hotfix process from incident to merge-back.'] },
      { type: 'title', kicker: 'Releases under control!', title: 'Questions?', sub: 'Manchi team tappulu cheyadani kaadu — twaraga sarididdukuntundi.', tags: ['Next class → Security, monitoring & AI in DevOps'] }
    ],
    lab: {
      title: 'Feature flag, bad release, rollback, hotfix and drift', time: 90,
      goal: 'Ship a feature flag, ship a bad release and roll it back with a reverse delta, make a hotfix and merge it back, catch drift, and work out DORA numbers for what you did.',
      before: ['Your <code>sf-devops-training</code> project in VS Code, logged in to <b>acme-dev</b>, with sfdx-git-delta installed (Class 14).', 'Everything happens on a practice branch and in acme-dev. You do not need to push.'],
      steps: [
        { t: 'Start a practice branch', cmd: 'git switch develop\ngit pull\ngit switch -c release-lab\ngit tag lab-v1', see: '<code>git tag</code> lists <b>lab-v1</b>: your starting release.' },
        { t: 'Create the flag type', do: 'Create the folder <code>' + D + '/objects/Feature_Flag__mdt</code> and in it the file <code>Feature_Flag__mdt.object-meta.xml</code>:', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Feature Flag</label>
    <pluralLabel>Feature Flags</pluralLabel>
    <visibility>Public</visibility>
</CustomObject>`,
          see: 'A custom metadata type: the <code>__mdt</code> ending tells Salesforce.' },
        { t: 'Add its Enabled field', do: 'Create <code>' + D + '/objects/Feature_Flag__mdt/fields/Enabled__c.field-meta.xml</code>:', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Enabled__c</fullName>
    <defaultValue>false</defaultValue>
    <externalId>false</externalId>
    <fieldManageability>SubscriberControlled</fieldManageability>
    <label>Enabled</label>
    <type>Checkbox</type>
</CustomField>`, see: 'A checkbox, off by default.' },
        { t: 'Add the Loyalty Discount flag', do: 'Create the folder <code>' + D + '/customMetadata</code> and in it <code>Feature_Flag.Loyalty_Discount.md-meta.xml</code>:', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <label>Loyalty Discount</label>
    <protected>false</protected>
    <values>
        <field>Enabled__c</field>
        <value xsi:type="xsd:boolean">false</value>
    </values>
</CustomMetadata>`,
          see: 'One flag record, switched off. The file name is <code>Type.RecordName</code>.' },
        { t: 'Generate two Apex classes', cmd: 'sf apex generate class --name FeatureFlags --output-dir ' + D + '/classes\nsf apex generate class --name FeatureFlagsTest --output-dir ' + D + '/classes', see: 'Four new files in <code>classes</code>: two <code>.cls</code> and two <code>.cls-meta.xml</code>.' },
        { t: 'Write FeatureFlags', do: 'Replace everything in <code>FeatureFlags.cls</code> with:', cmd: `public with sharing class FeatureFlags {
    // True only when the flag exists and is switched on in Setup.
    public static Boolean isOn(String flagName) {
        Feature_Flag__mdt flag = Feature_Flag__mdt.getInstance(flagName);
        return flag != null && flag.Enabled__c;
    }
}`, see: 'A missing flag counts as off: a safe default.' },
        { t: 'Write its test', do: 'Replace everything in <code>FeatureFlagsTest.cls</code> with:', cmd: `@IsTest
private class FeatureFlagsTest {
    @IsTest
    static void unknownFlagIsOff() {
        Assert.isFalse(FeatureFlags.isOn('Does_Not_Exist'), 'A missing flag must count as off');
    }
}`, see: 'One test that covers every line of FeatureFlags.' },
        { t: 'Deploy with tests', cmd: 'sf project deploy start --source-dir ' + D + '/objects/Feature_Flag__mdt --source-dir ' + D + '/customMetadata --source-dir ' + D + '/classes/FeatureFlags.cls --source-dir ' + D + '/classes/FeatureFlagsTest.cls --target-org acme-dev --test-level RunSpecifiedTests --tests FeatureFlagsTest',
          see: '<b>Status: Succeeded</b>, 1 test passed.', fix: [['Invalid type: Feature_Flag__mdt', 'The object folder or file name is wrong: it must be <code>objects/Feature_Flag__mdt/Feature_Flag__mdt.object-meta.xml</code>.']] },
        { t: 'Ask the org about the flag', do: 'Create <code>scripts/apex/flag.apex</code> with the first line below, then run the second line.', cmd: `System.debug('Loyalty_Discount is on: ' + FeatureFlags.isOn('Loyalty_Discount'));` + '\nsf apex run --file scripts/apex/flag.apex --target-org acme-dev',
          see: 'A <code>USER_DEBUG</code> line: <b>Loyalty_Discount is on: false</b>.' },
        { t: 'Release without deploying', do: 'In acme-dev: Setup → <b>Custom Metadata Types</b> → Feature Flag → <b>Manage Feature Flags</b> → Loyalty Discount → <b>Edit</b>. Tick <b>Enabled</b> and save. Run the script from step 9 again.',
          see: '<b>Loyalty_Discount is on: true</b>. The feature went live with no deployment: deploy and release are separate.' },
        { t: 'Tag the good release', cmd: 'git add .\ngit commit -m "Add feature flags"\ngit tag lab-v2', see: '<b>lab-v2</b> is the last good release.' },
        { t: 'Prepare a bad release', do: 'Open <code>' + D + '/objects/Delivery_Order__c/fields/Rating__c.field-meta.xml</code> and change the <code>&lt;label&gt;</code> to <b>Ratng</b> (a typo). Then create <code>' + D + '/objects/Delivery_Order__c/fields/Promo_Code__c.field-meta.xml</code>:', cmd: `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Promo_Code__c</fullName>
    <label>Promo Code</label>
    <length>20</length>
    <required>false</required>
    <type>Text</type>
    <unique>false</unique>
</CustomField>`,
          see: 'Two changes: one edited field, one new field.' },
        { t: 'Ship it', cmd: 'git add .\ngit commit -m "Release 3: promo codes"\ngit tag lab-v3\nsf project deploy start --source-dir ' + D + '/objects/Delivery_Order__c --target-org acme-dev',
          see: 'The deploy succeeds. In acme-dev the field now reads <b>Ratng</b>, and Delivery Order has a <b>Promo Code</b> field. Users complain!' },
        { t: 'Build the rollback', do: 'A reverse delta: <b>from</b> the bad release <b>to</b> the good one.', cmd: 'mkdir rollback\nsf sgd source delta --from lab-v3 --to lab-v2 --source-dir force-app --output-dir rollback',
          see: '<code>rollback/package/package.xml</code> lists <b>Delivery_Order__c.Rating__c</b> (to put back). <code>rollback/destructiveChanges/destructiveChanges.xml</code> lists <b>Delivery_Order__c.Promo_Code__c</b> (to delete).' },
        { t: 'Roll the org back', do: 'Check out the good version so the old files get deployed, deploy, then return to your branch.', cmd: 'git switch --detach lab-v2\nsf project deploy start --manifest rollback/package/package.xml --post-destructive-changes rollback/destructiveChanges/destructiveChanges.xml --target-org acme-dev\ngit switch release-lab',
          see: 'In acme-dev the label is right again and Promo Code is gone (Setup keeps it under <b>Deleted Fields</b> for 15 days, but any data typed into it is lost).' },
        { t: 'Make Git match the org', cmd: 'git revert --no-edit lab-v3\ngit diff --stat lab-v2 HEAD', see: '<code>git diff</code> prints nothing: the branch is back to lab-v2, and the history still shows what happened.' },
        { t: 'Make a hotfix', do: 'Start from the good release. Open <code>' + D + '/objects/Feature_Flag__mdt/fields/Enabled__c.field-meta.xml</code> and add this line just above <code>&lt;label&gt;</code>, then commit, tag and deploy.',
          cmd: 'git switch -c hotfix/flag-help lab-v2\n    <inlineHelpText>Tick to turn the feature on for everyone.</inlineHelpText>\ngit commit -am "Hotfix: explain the Enabled flag"\ngit tag lab-v2.1\nsf project deploy start --source-dir ' + D + '/objects/Feature_Flag__mdt --target-org acme-dev',
          see: 'The Enabled field shows help text in acme-dev.' },
        { t: 'Merge the hotfix back', cmd: 'git switch release-lab\ngit merge --no-ff hotfix/flag-help -m "Merge hotfix/flag-help back"\ngit log --oneline --graph -8', see: 'The graph shows the hotfix branch joining release-lab. The next release can’t lose the fix.' },
        { t: 'Catch the drift', do: 'In step 10 you switched the flag on in Setup, but Git still says <b>false</b>. Pull the org’s version and compare.', cmd: 'sf project retrieve start --metadata CustomMetadata:Feature_Flag.Loyalty_Discount --target-org acme-dev\ngit diff',
          see: '<code>git diff</code> shows <b>false</b> changing to <b>true</b>. Decide: commit it (Git agrees with the org), or deploy Git’s version (the org agrees with Git). Here, commit it: <code>git commit -am "Record flag state"</code>.' },
        { t: 'Work out the DORA numbers', do: 'In this lab you deployed 4 times: lab-v2, lab-v3, the rollback, the hotfix. Write down: <b>change failure rate</b> (failed releases ÷ planned releases), <b>rework rate</b> (unplanned deploys ÷ all deploys) and <b>recovery time</b> (from Setup → <b>Deployment Status</b>: the lab-v3 deploy time to the rollback time). Then list your real pipeline releases:', cmd: 'git fetch --all --tags\ngit tag --list "prod-*" --sort=creatordate',
          see: 'For example: failure rate 1 of 2 = 50%, rework 2 of 4 = 50%, recovery in minutes. Count the prod-* tags per week for deployment frequency.' },
        { t: 'Clean up', do: 'Delete the <code>rollback</code> folder. Keep the branch if you like: you don’t need to push it.', see: 'A clean working tree: <code>git status</code> shows nothing to commit.' }
      ],
      finish: 'You separated deploy from release with a feature flag, rolled back a bad release with a reverse delta, hotfixed from a tag and merged back, caught drift, and measured it all with DORA.',
      challenge: 'Add a second flag, <b>Promo_Codes</b>, and use it in an Apex method so the promo feature could ship switched off. Which rollback rung would you use now if it misbehaved?'
    }
  });

  // ===================== CLASS 28 =====================
  set(28, {
    mins: 120,
    topics: 'Least privilege for CI users, secret hygiene and push protection, Apex security scanning, Setup Audit Trail and other audit tools, Health Check, monitoring after a deploy, AI coding assistants and guardrails',
    slides: [
      { type: 'title', kicker: 'Class 28 · Running it safely', title: 'Security, Monitoring & AI in DevOps', sub: 'Pipeline fast ga undi — ippudu daanni safe ga, gamanisthu, smart ga cheyyandi', tags: ['🔐 Least privilege', '🕵️ Audit', '📈 Monitoring', '🤖 AI'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🔐', 'Least privilege', 'The CI user gets only what it needs'], ['🗝️', 'Secrets', 'Never in Git, and what to do if they are'], ['🛡️', 'Secure Apex', 'Code Analyzer’s security rules'],
        ['🕵️', 'Audit', 'Who changed what, and when'], ['📈', 'Monitoring', 'Is everything fine after the deploy?'], ['🤖', 'AI', 'Faster work, with guardrails']] },

      { type: 'section', kicker: 'Part 1', title: 'Security in the Pipeline', sub: 'Takkuva access, takkuva pramaadam' },
      { type: 'cards', title: 'Least privilege for CI/CD', cols: 3, cards: [
        ['🤖', 'Its own user', 'One integration user per org, not a person’s login'], ['🪪', 'Integration licence', 'API-only Salesforce Integration user where you can'], ['🧩', 'Permission sets', 'Grant what deploys need, nothing more'],
        ['🔑', 'App access', 'Only users with the permission set may use the app (Class 12)'], ['🔄', 'Rotate', 'New certificate and key every year'], ['🚫', 'No MFA bypass for people', 'Humans log in with MFA, only the robot uses JWT']],
        hi: 'Pipeline user hack aithe attacker org antha maarchagaladu. Anduke avasaramainanta access matrame ivvandi.' },
      { type: 'term', title: 'Keep secrets out of Git', lines: '# .gitignore\n*.key\n*.pem\n.env\n.sf/\n.sfdx/\n\n# was a key ever committed? (empty = good)\n$ git log --all --oneline -S "PRIVATE KEY"\n\n# leaked? deleting it is not enough\n#  1. make a new certificate + key, update the app\n#  2. update the CI secrets\n#  3. then remove the file from Git',
        side: [['🙈', '.gitignore', 'Before the first commit'], ['🛑', 'Push protection', 'GitHub blocks pushes that contain secrets'], ['🔄', 'Rotate first', 'History keeps the old copy']] },
      { type: 'compare', title: 'Unsafe vs safe Apex query',
        left: { head: '❌ String building', items: ['<code>Database.query(\'… Name = \\\'\' + name + \'\\\'\')</code>', 'Input can rewrite the query', 'Ignores field and object access', 'Code Analyzer: <b>ApexSOQLInjection, High</b>'] },
        right: { head: '✅ Bind variable + user mode', kind: 'good', items: ['<code>[SELECT … WHERE Name = :name WITH USER_MODE]</code>', 'Input is only ever a value', 'Respects the user’s permissions', 'Code Analyzer: no security findings'] } },
      { type: 'table', title: 'Security tools in Salesforce', head: ['Tool', 'What it does', 'Cost'], rows: [
        ['Code Analyzer (Security rules)', 'Finds injection and sharing problems in code', 'Free'], ['Health Check', 'Scores security settings against a baseline', 'Free'],
        ['GitHub secret scanning', 'Finds keys and tokens pushed to a repo', 'Free for public repos'], ['Security Center', 'Security settings across many orgs', 'Paid add-on'], ['Shield', 'Event Monitoring, Field Audit Trail, encryption', 'Paid add-on']] },

      { type: 'section', kicker: 'Part 2', title: 'Audit & Monitoring', sub: 'Evaru em maarcharu — deploy tarvata antha baagunda?' },
      { type: 'table', title: 'Who changed what?', head: ['Tool', 'Records', 'Keeps'], rows: [
        ['Setup Audit Trail', 'Setup changes: who, what, when', '180 days (page shows the last 20; download a CSV)'], ['Field History Tracking', 'Old and new values of chosen fields', 'Up to 18 months, 20 fields per object'],
        ['Field Audit Trail (Shield)', 'Field history for longer', 'Up to 10 years'], ['Login History', 'Who logged in, from where', '6 months'], ['Deployment Status', 'Every deploy and its result', 'Recent deploys']] },
      { type: 'term', title: 'Query the audit trail', lines: '$ sf data query --target-org acme-dev --query "SELECT CreatedDate, CreatedBy.Name, Section, Display FROM SetupAuditTrail ORDER BY CreatedDate DESC LIMIT 5"\n\nCREATEDDATE   CREATEDBY.NAME  SECTION          DISPLAY\n2026-12-10…   Asha Verma      Permission Sets  Created permission set CI Deployer\n2026-12-10…   Asha Verma      Apex Class       Changed class OrderSearch\n2026-12-10…   Asha Verma      Custom Metadata  Changed Feature Flag: Loyalty Discount',
        note: '180 rojula tarvata entries shaashvathamga potayi. Audit kaavalante prati nela CSV leda query save cheyyandi.' },
      { type: 'cards', title: 'After every deploy', cols: 3, cards: [
        ['✅', 'Deployment Status', 'Succeeded? Any warnings?'], ['🧪', 'Smoke test', 'Click through the changed feature in the org'], ['📧', 'Apex exception emails', 'Setup → Apex Exception Email'],
        ['🌊', 'Flow errors', 'Process Automation Settings: who gets flow error emails'], ['📉', 'Limits', '<code>sf limits api display</code>: API calls and storage'], ['🩺', 'Health Check', 'Did the release change a security setting?']] },

      { type: 'section', kicker: 'Part 3', title: 'AI in DevOps', sub: 'AI modati draft raastundi — nirnayam manushulu, pipeline teesukuntayi' },
      { type: 'cards', title: 'AI tools for Salesforce (December 2026)', cols: 3, cards: [
        ['🧑‍💻', 'Agentforce Vibes', 'Salesforce’s AI coding agent: VS Code extension and a cloud IDE. Free with Developer Edition'], ['🧰', 'Salesforce skills', 'Instructions that teach any AI tool Salesforce: forcedotcom/sf-skills'], ['⌛', 'DX MCP server', 'The local server ended on 2 Nov 2026: Salesforce moved to skills'],
        ['🤖', 'General assistants', 'Claude, Copilot, Cursor, Codex, with Salesforce skills'], ['🧠', 'Copado Agentia', 'AI agents inside Copado pipelines'], ['🛡️', 'Code Analyzer', 'Checks AI code the same way as yours']],
        note: 'AI tools change every few months. Learn the habits on the next slides: they stay the same.' },
      { type: 'image', title: 'AI with guardrails', src: 'assets/images/ai-guardrails.svg', alt: 'An AI assistant writes code in a dev org; a person reviews; CI gates and an approval stand before Production' },
      { type: 'compare', title: 'Give AI the draft, keep the decision',
        left: { head: '🤖 Good jobs for AI', kind: 'good', items: ['First draft of Apex tests', 'Explaining a deploy error', 'Writing package.xml or YAML', 'Summarising a pull request'] },
        right: { head: '🧑 Keep with people', items: ['Approving a Production release', 'Handling secrets and keys', 'Access to real customer data', 'Deciding whether a test is good enough'] },
        hi: 'DORA 2025: AI tho speed perigindi, kaani instability kuda perigindi. Tests, review ye speed ni safe ga unchutayi.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🚫', 'INSUFFICIENT_ACCESS in the pipeline', 'The CI user lacks a permission: add it to the CI permission set, not to a profile.'], ['🔑', 'user hasn’t approved this consumer', 'Pre-authorise the app for the CI permission set, or assign the set to the user.'],
        ['🧨', 'A key was pushed to GitHub', 'Rotate the certificate and secrets first, then remove the file.'], ['🤖', 'AI test passes but tests nothing', 'Look for real asserts. Tests without asserts only buy coverage.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🔐', 'Least privilege', 'Own user, permission set, rotate keys'], ['🛡️', 'Secure code', 'Bind variables, USER_MODE, scans'], ['🕵️', 'Audit', 'Setup Audit Trail: 180 days, save it'], ['🤖', 'AI', 'Draft fast, review hard, gates always']],
        homework: ['List every permission your CI user has today. Which could you remove?', 'Write the steps your team follows if a key is leaked.', 'Ask an AI tool to explain a deploy error from your labs and judge its answer.', 'Interview: how do you keep AI-written code safe in a Salesforce pipeline?'] },
      { type: 'title', kicker: 'Safe, watched and smart!', title: 'Questions?', sub: 'Ippudu capstone — anni kalipi.', tags: ['Next class → Capstone build'] }
    ],
    lab: {
      title: 'Lock down, scan, audit and use AI safely', time: 85,
      goal: 'Build a least-privilege CI permission set, check your repo for secrets, find and fix an injection bug with Code Analyzer, get an AI-written test and review it, then audit and monitor acme-dev.',
      before: ['Your <code>sf-devops-training</code> project in VS Code, logged in to <b>acme-dev</b>, with Code Analyzer installed (Class 13).', 'An AI coding assistant: Agentforce Vibes (in the Salesforce Extension Pack, free with a Developer Edition org) or another one your company allows.'],
      steps: [
        { t: 'Start a branch', cmd: 'git switch develop\ngit pull\ngit switch -c feature/security-review', see: 'You are on <b>feature/security-review</b>.' },
        { t: 'Build a CI permission set', do: 'In acme-dev: Setup → <b>Permission Sets → New</b>. Label <b>CI Deployer</b>, licence <b>--None--</b>. Save. Open <b>System Permissions → Edit</b> and tick <b>API Enabled</b> and <b>Modify Metadata Through Metadata API Functions</b>. Save.',
          see: 'Salesforce lists other permissions these need and turns them on too. Write down which ones: those are the real minimum for deploys.' },
        { t: 'Put it in Git', cmd: 'sf project retrieve start --metadata PermissionSet:CI_Deployer --target-org acme-dev', see: '<code>permissionsets/CI_Deployer.permissionset-meta.xml</code> with a few <code>&lt;userPermissions&gt;</code>. In a company you would assign it to a dedicated integration user.' },
        { t: 'Check for committed keys', cmd: 'git log --all --oneline -S "PRIVATE KEY"\ngit ls-files "*.key"', see: 'Both print nothing.', fix: [['Something is listed', 'Treat the key as leaked: make a new certificate and key (Class 12), update the app and every CI secret, then remove the file and add <code>*.key</code> to .gitignore.']] },
        { t: 'Turn on push protection', do: 'On GitHub open your repository → <b>Settings → Advanced Security</b> (older name: Code security). Turn on <b>Secret Protection</b> and <b>Push protection</b>.', see: 'Both on. GitHub now blocks pushes that contain known key or token formats.' },
        { t: 'Write an unsafe class', do: 'Generate a class, then replace everything in <code>OrderSearch.cls</code> with the code below. It is unsafe on purpose.', cmd: 'sf apex generate class --name OrderSearch --output-dir ' + D + '/classes\n\n' + `public with sharing class OrderSearch {
    // Finds delivery orders by name. Unsafe on purpose: do not copy this version.
    @AuraEnabled(cacheable=true)
    public static List<Delivery_Order__c> byName(String name) {
        String soql = 'SELECT Id, Name FROM Delivery_Order__c WHERE Name = \\'' + name + '\\'';
        return Database.query(soql);
    }
}`,
          see: 'The query is built by joining strings with the user’s input.' },
        { t: 'Scan it', cmd: 'sf code-analyzer run --rule-selector Security --target ' + D + '/classes/OrderSearch.cls --view table', see: '<b>pmd:ApexSOQLInjection</b>, severity <b>2 (High)</b>. Your pipelines fail on High, so this PR would be blocked.' },
        { t: 'Fix it', do: 'Replace everything in <code>OrderSearch.cls</code> with the safe version, then scan again with the command from step 7.', cmd: `public with sharing class OrderSearch {
    // Finds delivery orders by name, as the running user is allowed to see them.
    @AuraEnabled(cacheable=true)
    public static List<Delivery_Order__c> byName(String name) {
        return [SELECT Id, Name FROM Delivery_Order__c WHERE Name = :name WITH USER_MODE];
    }
}`,
          see: '<b>Found 0 violations.</b> The bind variable <code>:name</code> can only be a value, and <code>WITH USER_MODE</code> respects the user’s access.' },
        { t: 'Ask AI for a test', do: 'Generate the test class file, then give your AI assistant this prompt and paste its answer into <code>OrderSearchTest.cls</code>.', cmd: 'sf apex generate class --name OrderSearchTest --output-dir ' + D + '/classes\n\nWrite an Apex test class OrderSearchTest for OrderSearch.byName.\nCreate its own Delivery_Order__c test data in a @TestSetup method.\nTest an exact match, no match, and a name containing a single quote.\nUse Assert class methods with a message on every assert.',
          see: 'A test class with three test methods.' },
        { t: 'Review the AI’s test', do: 'Check every point: no <code>SeeAllData=true</code>; it makes its own data; every test has a real assert; the quote test expects <b>0</b> results; it uses only fields that exist. Fix anything that fails.',
          see: 'A test you would sign your name under.', fix: [['Want to compare?', 'One good answer: <pre>' + `@IsTest
private class OrderSearchTest {
    @TestSetup
    static void makeData() {
        insert new Delivery_Order__c(Name = 'DO-1001');
    }

    @IsTest
    static void findsAnExactMatch() {
        Assert.areEqual(1, OrderSearch.byName('DO-1001').size(), 'The order should be found');
    }

    @IsTest
    static void returnsNothingWhenNoMatch() {
        Assert.areEqual(0, OrderSearch.byName('DO-9999').size(), 'No order has this name');
    }

    @IsTest
    static void quoteInNameCannotChangeTheQuery() {
        Assert.areEqual(0, OrderSearch.byName('x\\' OR Name != \\'').size(), 'Injection text must match nothing');
    }
}`.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</pre>']] },
        { t: 'Deploy and run the tests', cmd: 'sf project deploy start --source-dir ' + D + '/classes/OrderSearch.cls --source-dir ' + D + '/classes/OrderSearchTest.cls --target-org acme-dev --test-level RunSpecifiedTests --tests OrderSearchTest',
          see: '<b>Status: Succeeded</b> and all OrderSearchTest methods passed.', fix: [['A test fails', 'Read the assert message: that is why you write one. Fix the test or the code, then deploy again.']] },
        { t: 'Read the audit trail', cmd: 'sf data query --target-org acme-dev --query "SELECT CreatedDate, CreatedBy.Name, Section, Display FROM SetupAuditTrail ORDER BY CreatedDate DESC LIMIT 10"',
          see: 'Rows for the CI Deployer permission set and the OrderSearch classes. Then open Setup → <b>View Setup Audit Trail</b> and click <b>Download</b> for the 180-day CSV.' },
        { t: 'Run Health Check', do: 'Setup → <b>Health Check</b>. Note the score and one <b>High-Risk</b> setting. Use <b>Fix Risks</b> on one setting that is safe to change in a practice org (for example a password policy).', see: 'The score goes up. The change also appears in the Setup Audit Trail.' },
        { t: 'Get told about errors', do: 'Setup → <b>Apex Exception Email</b>: add your email address. Setup → <b>Process Automation Settings</b>: set flow and process error emails to go to <b>Apex Exception Email Recipients</b>.', see: 'Unhandled Apex errors and flow failures now reach you by email.' },
        { t: 'Check the limits', cmd: 'sf limits api display --target-org acme-dev', see: 'Find <b>DailyApiRequests</b> (every CI login and deploy uses some) and <b>DataStorageMB</b>.' },
        { t: 'Ship it through the pipeline', cmd: 'git add .\ngit commit -m "Safe order search, AI-assisted test, CI permission set"\ngit push -u origin feature/security-review',
          see: 'Open a pull request into <b>develop</b> and say in the description that the test was AI-assisted and reviewed. The PR checks pass, including Code Analyzer.' }
      ],
      finish: 'You built a least-privilege CI permission set, proved no keys are in Git, blocked an injection bug with Code Analyzer, reviewed an AI-written test, and checked the org with the audit trail, Health Check and limits.',
      challenge: 'Put the unsafe version of OrderSearch on a new branch and open a PR. Watch your pipeline block it, then close the PR without merging.'
    }
  });
})();
