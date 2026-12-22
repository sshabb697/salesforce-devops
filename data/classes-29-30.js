/**
 * Classes 29–30: the capstone. Class 29 builds one feature end to end through Git,
 * the GitHub Actions pipeline from Classes 15–18 and Copado from Classes 23–24.
 * Class 30 turns it into a demo, a portfolio and interview practice.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);
  const D = 'force-app/main/default';

  const FIELD_DISTANCE = `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Distance_Km__c</fullName>
    <externalId>false</externalId>
    <inlineHelpText>Road distance from the restaurant. Sets the Delivery Fee.</inlineHelpText>
    <label>Distance (km)</label>
    <precision>5</precision>
    <required>false</required>
    <scale>1</scale>
    <type>Number</type>
    <unique>false</unique>
</CustomField>`;

  const APEX_FEE = `public with sharing class DeliveryFee {
    public static final Decimal BASE_FEE = 30;
    public static final Decimal FREE_KM = 3;
    public static final Decimal PER_EXTRA_KM = 8;

    // 30 up to 3 km, then 8 for every extra km. Part of a km counts as a whole km.
    public static Decimal forDistance(Decimal distanceKm) {
        Decimal extraKm = 0;
        if (distanceKm > FREE_KM) {
            extraKm = (distanceKm - FREE_KM).round(System.RoundingMode.CEILING);
        }
        return BASE_FEE + extraKm * PER_EXTRA_KM;
    }

    // Called by DeliveryOrderTrigger before insert and before update.
    public static void apply(List<Delivery_Order__c> deliveries) {
        for (Delivery_Order__c delivery : deliveries) {
            if (delivery.Distance_Km__c == null) {
                continue;
            }
            if (delivery.Distance_Km__c < 0) {
                delivery.Distance_Km__c.addError('Distance cannot be negative.');
            } else {
                delivery.Delivery_Fee__c = forDistance(delivery.Distance_Km__c);
            }
        }
    }
}`;

  const APEX_TRIGGER = `trigger DeliveryOrderTrigger on Delivery_Order__c (before insert, before update) {
    DeliveryFee.apply(Trigger.new);
}`;

  const APEX_TEST = `@IsTest
private class DeliveryFeeTest {
    @IsTest
    static void shortTripPaysTheBaseFee() {
        Assert.areEqual(30, DeliveryFee.forDistance(2.5).intValue(), 'Up to 3 km costs the base fee');
    }

    @IsTest
    static void partKmCountsAsAWholeKm() {
        Assert.areEqual(54, DeliveryFee.forDistance(5.2).intValue(), '5.2 km = 30 + 3 extra km x 8');
    }

    @IsTest
    static void triggerFillsTheFee() {
        Delivery_Order__c delivery = new Delivery_Order__c(Name = 'DO-TEST-1', Distance_Km__c = 4);
        insert delivery;
        delivery = [SELECT Delivery_Fee__c FROM Delivery_Order__c WHERE Id = :delivery.Id];
        Assert.areEqual(38, delivery.Delivery_Fee__c.intValue(), '4 km = 30 + 1 extra km x 8');
    }

    @IsTest
    static void emptyDistanceKeepsTheFee() {
        Delivery_Order__c delivery = new Delivery_Order__c(Name = 'DO-TEST-2', Delivery_Fee__c = 99);
        insert delivery;
        delivery = [SELECT Delivery_Fee__c FROM Delivery_Order__c WHERE Id = :delivery.Id];
        Assert.areEqual(99, delivery.Delivery_Fee__c.intValue(), 'No distance: the fee typed in stays');
    }

    @IsTest
    static void negativeDistanceIsRejected() {
        Database.SaveResult result = Database.insert(
            new Delivery_Order__c(Name = 'DO-TEST-3', Distance_Km__c = -1),
            false
        );
        Assert.isFalse(result.isSuccess(), 'A negative distance must not save');
    }
}`;

  const PERMSET = `<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <fieldPermissions>
        <editable>true</editable>
        <field>Delivery_Order__c.Delivery_Fee__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>true</editable>
        <field>Delivery_Order__c.Distance_Km__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <hasActivationRequired>false</hasActivationRequired>
    <label>Delivery User</label>
    <objectPermissions>
        <allowCreate>true</allowCreate>
        <allowDelete>false</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>Delivery_Order__c</object>
        <viewAllRecords>false</viewAllRecords>
    </objectPermissions>
</PermissionSet>`;

  const FEATURE_DIRS = ' --source-dir ' + D + '/objects/Delivery_Order__c --source-dir ' + D + '/classes/DeliveryFee.cls --source-dir ' + D + '/classes/DeliveryFeeTest.cls --source-dir ' + D + '/triggers/DeliveryOrderTrigger.trigger --source-dir ' + D + '/permissionsets/Delivery_User.permissionset-meta.xml';

  // ===================== CLASS 29 =====================
  set(29, {
    mins: 120,
    topics: 'A capstone brief with acceptance criteria and a definition of done, building in a fresh scratch org, local checks, pull request checks, deploy on merge, approved release to Production, then the same feature through a Copado user story and promotions',
    slides: [
      { type: 'title', kicker: 'Class 29 · Part H begins', title: 'Capstone Build', sub: 'Ippati varaku nerchukunnadi anni kalipi — oka feature ni idea nundi Production varaku', tags: ['📋 Brief', '🌿 Branch', '🧪 Test', '🚦 Pipeline', '🚀 Release', '🧩 Copado'] },
      { type: 'cards', title: 'Ee roju em chestham? (Today’s plan)', cols: 3, cards: [
        ['📋', 'Read the brief', 'What the business wants, in plain words'], ['✅', 'Definition of done', 'How we know the job is finished'], ['🧪', 'Build in a scratch org', 'A clean kitchen, made from Git'],
        ['🚦', 'Through the pipeline', 'PR checks, deploy to acme-dev, approved release'], ['🧩', 'Again in Copado', 'User story, commit, promotions'], ['🎤', 'Get ready to demo', 'Class 30: show it and explain it']] },
      { type: 'cards', title: 'The brief: delivery fee by distance', cols: 2, cards: [
        ['🛵', 'The problem', 'Every order pays the same fee, so far-away deliveries lose money'], ['📏', 'The idea', 'Store the distance on each Delivery Order and work the fee out from it'],
        ['🤖', 'Automatic', 'Nobody types the fee: it is set when the order is saved'], ['🔐', 'Access', 'Delivery staff can read and edit the distance and the fee']],
        hi: 'Restaurant nundi dooram ekkuva aithe delivery fee ekkuva. Ee chinna rule ni manam pipeline lo Production varaku teesukeltham.' },
      { type: 'table', title: 'The fee rule', head: ['Distance', 'Fee', 'Why'], rows: [
        ['2.5 km', '30', 'Up to 3 km is the base fee'], ['4 km', '38', '30 + 1 extra km × 8'], ['5.2 km', '54', '30 + 3 extra km × 8 (part of a km counts as a whole km)'],
        ['empty', 'unchanged', 'No distance yet: keep whatever fee is there'], ['−1 km', 'error', 'A negative distance cannot be saved']],
        note: 'These five rows are also your five Apex tests. Write the examples first, and the tests almost write themselves.' },
      { type: 'flow', title: 'The journey of one feature', cols: 6, steps: [
        ['Story', 'Issue with acceptance criteria'], ['Branch', 'feature/delivery-fee from develop'], ['Build', 'In a fresh scratch org'], ['Check', 'Tests, Prettier, Code Analyzer'], ['PR', 'Checks and a review'], ['Release', 'acme-dev, then approved acme-prod']] },

      { type: 'section', kicker: 'Part 1', title: 'Plan the Work', sub: 'Code raayadaniki mundu — “ayipoyindi” ante enti ani decide cheyyandi' },
      { type: 'term', title: 'A user story with acceptance criteria', lines: 'Title: Delivery fee by distance\n\nAs a delivery manager\nI want the fee worked out from the distance\nSo that far-away orders pay their way\n\nAcceptance criteria\n- Up to 3 km the fee is 30\n- Each extra km (or part of one) adds 8\n- No distance: the fee does not change\n- A negative distance cannot be saved\n- Delivery User can read and edit both fields',
        side: [['🙋', 'Who and why', 'Not only what'], ['🧾', 'Testable', 'Each line becomes a test'], ['🔗', 'Linked', 'Branch, commits and PR point to it']] },
      { type: 'cards', title: 'Definition of done', cols: 3, cards: [
        ['🧪', 'Tests', 'Every acceptance line has a test; all pass'], ['📈', 'Coverage', 'The new class is fully covered'], ['🧹', 'Clean', 'Prettier and Code Analyzer pass'],
        ['👀', 'Reviewed', 'Someone else approved the PR'], ['🚀', 'Released', 'In acme-prod, tagged prod-N'], ['🔐', 'Access', 'Permission set in Git, not clicked in Production']],
        hi: 'Definition of done anedi team antha oppukunna checklist. Okka box miss aina, story inka open lo ne undi.' },
      { type: 'table', title: 'What we will build', head: ['File', 'Type', 'Job'], rows: [
        ['<code>Distance_Km__c</code>', 'CustomField', 'Stores the distance'], ['<code>DeliveryFee.cls</code>', 'ApexClass', 'The fee rule'], ['<code>DeliveryOrderTrigger.trigger</code>', 'ApexTrigger', 'Calls the rule on every save'],
        ['<code>DeliveryFeeTest.cls</code>', 'ApexClass', 'Five tests, one per example'], ['<code>Delivery_User</code>', 'PermissionSet', 'Access to the two fields']],
        note: 'Food-delivery words: these five files are the order bill (package.xml) your pipeline will carry from the kitchen to the customer’s home.' },

      { type: 'section', kicker: 'Part 2', title: 'Build and Ship with GitHub', sub: 'Scratch org lo vandandi, pipeline lo serve cheyyandi' },
      { type: 'compare', title: 'Why build in a fresh scratch org?',
        left: { head: '😬 Straight in acme-dev', items: ['Other people’s half-done changes', 'Clicks nobody committed', '“It works in my org”', 'Hard to start again'] },
        right: { head: '✅ Fresh scratch org', kind: 'good', items: ['Built only from Git', 'Proves the project deploys from zero', 'Source tracking shows your changes', 'Delete it when done'] } },
      { type: 'term', title: 'The rule in Apex', lines: 'public static Decimal forDistance(Decimal distanceKm) {\n    Decimal extraKm = 0;\n    if (distanceKm > FREE_KM) {\n        extraKm = (distanceKm - FREE_KM)\n            .round(System.RoundingMode.CEILING);\n    }\n    return BASE_FEE + extraKm * PER_EXTRA_KM;\n}\n\ntrigger DeliveryOrderTrigger on Delivery_Order__c\n    (before insert, before update) {\n    DeliveryFee.apply(Trigger.new);\n}',
        side: [['🪶', 'Thin trigger', 'One line: logic lives in a class'], ['⬆️', 'CEILING', '0.2 km extra counts as 1 km'], ['💾', 'Before save', 'No extra DML needed']] },
      { type: 'table', title: 'Where each check runs', head: ['Where', 'What runs', 'Stops'], rows: [
        ['Your laptop', 'Apex tests in the scratch org, Prettier, ESLint, Code Analyzer', 'Mistakes before anyone sees them'], ['Pull request → develop', 'Jest, ESLint and Prettier · Code Analyzer · Validate in acme-dev', 'Broken code reaching develop'],
        ['Merge to develop', 'Deploy to acme-dev', 'acme-dev drifting from develop'], ['Release PR → main', 'The same PR checks', 'A broken develop reaching main'],
        ['Merge to main (release)', 'Validate in acme-prod, then approval, then Release to acme-prod', 'Unapproved or untested Production changes']],
        hi: 'Prati gate okka rakamaina tappuni aaputhundi. Laptop lo pattukunte chaala chavaka — Production lo pattukunte chaala kharidu.' },

      { type: 'section', kicker: 'Part 3', title: 'The Same Feature in Copado', sub: 'Tool maaruthundi, aalochana maaradu' },
      { type: 'compare', title: 'GitHub Actions vs Copado for the same feature',
        left: { head: '🐙 GitHub Actions', items: ['You make the branch and commits', 'You write the YAML', 'A pull request is the review', 'Environment approval before acme-prod'] },
        right: { head: '🧩 Copado', kind: 'good', items: ['A user story makes the branch', 'Commit by ticking metadata from Dev1', 'Promotions move stories Dev1 → UAT → Production', 'Quality gates and approvals on connections'] },
        note: 'Interviewers love this question: same steps underneath (branch, commit, validate, deploy), different buttons on top.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🧱', 'Scratch org deploy fails on an old lab', 'Something in develop only works in acme-dev. Fix it in Git: that is exactly what the scratch org is for.'], ['🔍', 'Variable does not exist: Distance_Km__c', 'The field file name or fullName differs from the Apex. Make them match exactly.'],
        ['🙈', 'Field missing in a query or the UI', 'Field-level access: assign Delivery_User to yourself.'], ['🧩', 'Copado: test class not found in UAT', 'The test was not in the commit. Commit it to the same user story and promote again.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['📋', 'Brief first', 'Story, examples, definition of done'], ['🧪', 'Scratch org', 'Prove it builds from Git'], ['🚦', 'Pipeline', 'PR checks → acme-dev → approved acme-prod'], ['🧩', 'Copado', 'Same feature, user story and promotions']],
        homework: ['Write a 3-minute demo script for your feature: the problem, one live save, the pipeline run, the prod-N tag.', 'Screenshot each check of your release run and note what each one would have stopped.', 'Add one more acceptance line (for example a fee cap) and say which files would change.', 'Interview: walk me through how one change reaches Production in your team.'] },
      { type: 'title', kicker: 'Built, tested and released!', title: 'Questions?', sub: 'Next class lo meeru chesinadi chupisthaaru — interview ki ready avvandi.', tags: ['Next class → Capstone demo & interview prep'] }
    ],
    lab: {
      title: 'Delivery fee by distance: from story to Production, twice', time: 120,
      goal: 'Take one real feature from a user story to Production through a scratch org, the GitHub Actions pipeline and an approved release, then promote the same feature through Copado.',
      before: ['Your <code>sf-devops-training</code> project with the pipeline from Classes 15–18 working: PR checks, deploy to acme-dev and approved releases to acme-prod.', 'Dev Hub in <b>acme-dev</b> (Class 11) with a free scratch org (<code>sf org list</code>; delete old ones).', 'For steps 22–26: your Copado playground from Classes 23–24. If it has expired, request a new one and redo Class 23 steps 1–10 and Class 24 step 10 (the approval gate).', 'Copado updates its screens often: if a button has a slightly different name, look for the nearest match.'],
      steps: [
        { t: 'Write the story', do: 'On GitHub open your repository → <b>Issues → New issue</b>. Title <b>Delivery fee by distance</b>. Paste the story and acceptance criteria from the slides as the description. Submit.', see: 'An issue with a number, for example <b>#12</b>. Write the number down.' },
        { t: 'Start a feature branch', cmd: 'git switch develop\ngit pull\ngit switch -c feature/delivery-fee', see: 'You are on <b>feature/delivery-fee</b>.' },
        { t: 'Create a fresh scratch org', cmd: 'sf org create scratch --definition-file config/project-scratch-def.json --alias acme-scratch --duration-days 3 --target-dev-hub acme-dev', see: 'After 1–3 minutes: <b>Your scratch org is ready</b>.', fix: [['LIMIT_EXCEEDED', 'Too many active scratch orgs. <code>sf org list</code>, then <code>sf org delete scratch --target-org &lt;alias&gt;</code> for old ones.']] },
        { t: 'Deploy the project as it is', do: 'Before adding anything, prove that develop builds from zero.', cmd: 'sf project deploy start --target-org acme-scratch',
          see: '<b>Status: Succeeded</b>. Everything in Git deployed into an empty org.', fix: [['A component from an earlier lab fails', 'Something in develop depends on a click made only in acme-dev. Fix it in Git (or ask your trainer), commit it on this branch and deploy again.']] },
        { t: 'Add the Distance field', do: 'Create <code>' + D + '/objects/Delivery_Order__c/fields/Distance_Km__c.field-meta.xml</code>:', cmd: FIELD_DISTANCE, see: 'A Number field with one decimal place, up to 9999.9 km.' },
        { t: 'Generate the Apex files', cmd: 'sf apex generate class --name DeliveryFee --output-dir ' + D + '/classes\nsf apex generate class --name DeliveryFeeTest --output-dir ' + D + '/classes\nsf apex generate trigger --name DeliveryOrderTrigger --sobject Delivery_Order__c --event "before insert" --event "before update" --output-dir ' + D + '/triggers',
          see: 'Six new files: two classes and a trigger, each with its <code>-meta.xml</code>.', fix: [['A yellow warning that the command is deprecated', 'Only a notice: the files are still created. Check the <code>classes</code> and <code>triggers</code> folders.']] },
        { t: 'Write the fee rule', do: 'Replace everything in <code>DeliveryFee.cls</code> with:', cmd: APEX_FEE, see: 'One method for the rule, one for the trigger to call.' },
        { t: 'Write the trigger', do: 'Replace everything in <code>DeliveryOrderTrigger.trigger</code> with:', cmd: APEX_TRIGGER, see: 'Three lines. All logic stays in DeliveryFee.' },
        { t: 'Write the tests', do: 'Replace everything in <code>DeliveryFeeTest.cls</code> with the five tests: one per row of the fee table.', cmd: APEX_TEST, see: 'Five test methods, each with an assert message.' },
        { t: 'Write the permission set', do: 'Create <code>' + D + '/permissionsets/Delivery_User.permissionset-meta.xml</code>:', cmd: PERMSET, see: 'Read and edit on Delivery Order and on both fee fields. No delete.' },
        { t: 'Deploy your changes', do: 'Source tracking knows what changed since step 4, so no folder is needed.', cmd: 'sf project deploy start --target-org acme-scratch',
          see: '<b>Status: Succeeded</b> with only the new items: the field, two classes, the trigger and the permission set.', fix: [['Variable does not exist: Distance_Km__c', 'The field file name or its <code>&lt;fullName&gt;</code> differs from the Apex. They must match exactly.']] },
        { t: 'Assign access and run all tests', cmd: 'sf org assign permset --name Delivery_User --target-org acme-scratch\nsf apex run test --test-level RunLocalTests --code-coverage --result-format human --wait 10 --target-org acme-scratch',
          see: '<b>Outcome: Passed</b>, including the five DeliveryFeeTest methods, and <b>100%</b> coverage for DeliveryFee and DeliveryOrderTrigger.', fix: [['A DeliveryFeeTest method fails', 'Read its assert message, compare with the fee table, fix the code or the test, deploy and run again.']] },
        { t: 'Try it like a user', cmd: 'sf data create record --sobject Delivery_Order__c --values "Name=\'DO-2001\' Distance_Km__c=5.2" --target-org acme-scratch\nsf data query --query "SELECT Name, Distance_Km__c, Delivery_Fee__c FROM Delivery_Order__c WHERE Name = \'DO-2001\'" --target-org acme-scratch',
          see: '<b>DO-2001 · 5.2 · 54</b>. You typed the distance; the trigger worked out the fee.' },
        { t: 'Run the checks CI will run', do: 'Format first, then check exactly like the pipeline does. If Prettier changed any file, run <code>sf project deploy start --target-org acme-scratch</code> again so the org has what you will commit.', cmd: 'npm run prettier\nnpm run prettier:verify\nnpm run lint\nsf code-analyzer run --severity-threshold 2 --view table',
          see: 'Prettier: <b>All matched files use Prettier code style!</b> Lint prints no errors. Code Analyzer finds nothing at severity 1 or 2.', fix: [['Code Analyzer reports severity 3 or lower', 'The pipeline does not fail on those, but read them: fix the ones that are quick.']] },
        { t: 'Commit and push', do: 'Use your issue number from step 1 instead of 12.', cmd: 'git add force-app\ngit commit -m "Delivery fee by distance (closes #12)"\ngit push -u origin feature/delivery-fee',
          see: 'GitHub offers <b>Compare & pull request</b>. The issue will close by itself when the change reaches <b>main</b>.' },
        { t: 'Open the pull request', do: 'Open a PR into <b>develop</b>. In the description, paste the definition-of-done list and tick what is already true. Ask a classmate (or your trainer) to review.',
          see: 'The checks start: <b>Jest, ESLint and Prettier</b>, <b>Code Analyzer</b> and <b>Validate in acme-dev / Salesforce validate</b>. All green, and the reviewer approves.', fix: [['Validate in acme-dev fails on a test you did not write', 'acme-dev has data or settings your scratch org did not. Read the failing assert, fix it on this branch and push again.']] },
        { t: 'Merge and check acme-dev', do: 'Merge the PR. When <b>Actions → Deploy</b> is green, give yourself access and try it.', cmd: 'sf org assign permset --name Delivery_User --target-org acme-dev\nsf data create record --sobject Delivery_Order__c --values "Name=\'DO-2002\' Distance_Km__c=4" --target-org acme-dev\nsf data query --query "SELECT Name, Delivery_Fee__c FROM Delivery_Order__c WHERE Name = \'DO-2002\'" --target-org acme-dev',
          see: '<b>Deploy to acme-dev</b> succeeded and the query shows <b>DO-2002 · 38</b>.' },
        { t: 'Open the release pull request', do: 'On GitHub: <b>Pull requests → New</b>, base <b>main</b>, compare <b>develop</b>. Title <b>Release: delivery fee by distance</b>. Create it and merge it when the checks are green.',
          see: 'Actions → Deploy for main: <b>Validate in acme-prod</b> runs with all local tests, then waits for approval.' },
        { t: 'Approve the release', do: 'Click <b>Review deployments</b>, tick <b>production</b>, comment “Capstone: delivery fee”, <b>Approve and deploy</b>.', see: '<b>Release to acme-prod</b> quick-deploys in seconds, then tags and publishes a release.', fix: [['Quick deploy failed: job not found', 'Someone deployed to acme-prod after validation. Re-run all jobs.']] },
        { t: 'Smoke-test Production', do: 'Check the trigger is active, save one test order, then delete it.', cmd: 'sf data query --query "SELECT Name, Status FROM ApexTrigger WHERE Name = \'DeliveryOrderTrigger\'" --target-org acme-prod\nsf org assign permset --name Delivery_User --target-org acme-prod\nsf data create record --sobject Delivery_Order__c --values "Name=\'SMOKE-1\' Distance_Km__c=2" --target-org acme-prod\nsf data query --query "SELECT Name, Delivery_Fee__c FROM Delivery_Order__c WHERE Name = \'SMOKE-1\'" --target-org acme-prod\nsf data delete record --sobject Delivery_Order__c --where "Name=\'SMOKE-1\'" --target-org acme-prod',
          see: 'DeliveryOrderTrigger is <b>Active</b>, SMOKE-1 got fee <b>30</b>, and it is deleted again.' },
        { t: 'Tidy up the GitHub side', cmd: 'git switch develop\ngit pull --tags\ngit tag --list "prod-*" --sort=creatordate\nsf org delete scratch --target-org acme-scratch --no-prompt',
          see: 'A new <b>prod-N</b> tag at the end of the list, the scratch org deleted, and on GitHub your issue is <b>Closed</b> by the release.' },
        { t: 'Log in to Copado’s Dev1 with the CLI', do: 'Now the same feature through Copado. Find the Dev1 username on its org credential in Copado.', cmd: 'sf org login web --alias copado-dev1 --instance-url https://login.salesforce.com',
          see: 'The browser logs in to Dev1 and the terminal says <b>Successfully authorized</b>.', fix: [['You don’t know the Dev1 password', 'In Copado click <b>Open Org</b> on the Dev1 credential, then Setup → <b>Users</b> → your user → <b>Reset Password</b>, and use the emailed link.']] },
        { t: 'Put the feature in Dev1', do: 'Dev1 has no Delivery Order yet, so send the whole object with the new files.', cmd: 'sf project deploy start' + FEATURE_DIRS + ' --target-org copado-dev1 --test-level RunSpecifiedTests --tests DeliveryFeeTest',
          see: '<b>Status: Succeeded</b> and five DeliveryFeeTest methods passed in Dev1. In real projects people build in Dev1 by clicks; Apex comes from VS Code like this.', fix: [['A Delivery Order field fails', 'A field from an earlier lab points to something Dev1 lacks. Deploy without that field file, and leave it out of the commit too.']] },
        { t: 'Create the user story and commit', do: 'In Copado: <b>User Stories → New</b>. Title <b>Delivery fee by distance</b>, your project and sprint, credential <b>Dev1</b>. Paste the acceptance criteria. Save, then <b>Commit Changes</b>. Refresh the metadata, tick the <b>CustomObject</b> and every <b>CustomField</b> of Delivery_Order__c, <b>ApexClass</b> DeliveryFee and DeliveryFeeTest, <b>ApexTrigger</b> DeliveryOrderTrigger and <b>PermissionSet</b> Delivery_User. Message “Delivery fee by distance”. Commit.',
          see: 'The commit succeeds. In the Git repository a new <code>feature/US-…</code> branch holds these files.' },
        { t: 'Promote to UAT', do: 'Tick <b>Ready to Promote</b> on the story and save, then <b>Promote & Deploy</b> to UAT. If your version asks, choose to run the specified test <b>DeliveryFeeTest</b>.',
          see: 'The deployment to UAT completes and the story’s environment is now <b>UAT</b>.', fix: [['Test class not found in UAT', 'DeliveryFeeTest was not in the commit. Commit it to the same story and promote again.']] },
        { t: 'Release to Production through the gate', do: 'Create a <b>Promotion</b> from <b>UAT</b> to <b>Production</b> with this story. Click <b>Validate</b> first, then <b>Deploy</b>, and approve the gate from Class 24 when it reaches you.',
          see: 'The story shows Dev1 → UAT → Production in its promotions, and Copado merged its branch into <code>main</code> of the playground repository.' },
        { t: 'Compare and get ready for Class 30', do: 'Write a table with two columns, <b>GitHub Actions</b> and <b>Copado</b>, and one row for each step you did: story, branch, build, commit, checks, review, deploy to the first org, approval, Production, proof. Then write your 3-minute demo script (homework 1).',
          see: 'A one-page comparison you can explain in an interview, and a demo plan for next class.' }
      ],
      finish: 'You took one feature from a written story to Production twice: through a scratch org and your own GitHub Actions pipeline with an approved, tagged release, and through Copado with a user story and promotions.',
      challenge: 'Add a rule that the fee never goes above 100 (a <b>MAX_FEE</b> constant and a sixth test), and take it through the whole GitHub pipeline as a second, smaller story. How long did it take from first commit to prod-N this time?'
    }
  });

  const README = `# sf-devops-training

A Salesforce DX project with a full CI/CD pipeline, built in the Salesforce DevOps Mastery course.

![CI](https://github.com/YOUR-USER/sf-devops-training/actions/workflows/ci.yml/badge.svg)

## What it shows
- Feature branches, protected develop and main, pull request reviews
- PR checks: Jest, ESLint, Prettier, Code Analyzer, validate in a Developer org
- Delta deploys with sfdx-git-delta, deploy on merge to develop
- Approved Production releases with quick deploy, tagged prod-N
- Scratch-org CI and nightly Apex tests
- The same feature released through Copado (user story and promotions)

## Capstone: delivery fee by distance
Distance_Km__c on Delivery_Order__c, DeliveryFee (Apex), DeliveryOrderTrigger,
five tests, and the Delivery_User permission set.

## Run it
1. sf org login web --alias acme-dev
2. sf project deploy start --source-dir force-app --target-org acme-dev
3. sf org assign permset --name Delivery_User --target-org acme-dev
4. sf apex run test --test-level RunLocalTests --result-format human --wait 10 --target-org acme-dev`;

  const DEMO = `0:00  Problem   Far-away orders lose money: fee by distance
0:20  Story     The issue and its acceptance criteria
0:40  Code      DeliveryFee in 3 lines, thin trigger, five tests
1:10  Live      Push a small change, open a PR, checks start
1:40  Pipeline  A finished run: checks, deploy to acme-dev,
                validate in acme-prod, approval, release
2:20  Proof     prod-N tag and release notes; a saved order shows its fee
2:40  Copado    Same story Dev1 → UAT → Production
2:55  Close     One thing I would add next`;

  // ===================== CLASS 30 =====================
  set(30, {
    mins: 120,
    topics: 'A three-minute demo of your capstone, a portfolio README with a status badge, safe screenshots, the interview questions every Salesforce DevOps role asks, answering with STAR, resume lines, and a plan for the next 90 days',
    slides: [
      { type: 'title', kicker: 'Class 30 · The finish line', title: 'Capstone Demo & Interview Prep', sub: 'Meeru build chesindi chupinchandi — interview lo nammakam tho cheppandi', tags: ['🎤 Demo', '📁 Portfolio', '❓ Interview', '🧭 Next steps'] },
      { type: 'cards', title: 'Ee roju em chestham? (Today’s plan)', cols: 3, cards: [
        ['🎤', 'Demo', 'Three minutes, one story, real proof'], ['📁', 'Portfolio', 'A README and a badge recruiters can open'], ['📸', 'Safe screenshots', 'Proof without secrets'],
        ['❓', 'Interview questions', 'The ones every DevOps role asks'], ['⭐', 'STAR answers', 'Tell a failure story well'], ['🧭', 'Next 90 days', 'Certifications, practice, community']] },

      { type: 'section', kicker: 'Part 1', title: 'Demo Your Capstone', sub: 'Slides kaadu — pani chese pipeline ni chupinchandi' },
      { type: 'flow', title: 'A three-minute demo', cols: 6, steps: [
        ['Problem', 'One sentence the business cares about'], ['Story', 'Acceptance criteria'], ['Code', 'Only the key lines'], ['Pipeline', 'Checks, deploy, approval'], ['Proof', 'prod-N tag, a saved record'], ['Next', 'What you would add']] },
      { type: 'term', title: 'Demo script with timings', lines: DEMO,
        side: [['⏱️', 'Time it', 'Practise with a timer twice'], ['🎬', 'Live + backup', 'Start a live PR, show a finished run'], ['🗣️', 'Say why', 'Each gate: what it stops']] },
      { type: 'compare', title: 'Demos that land vs demos that sink',
        left: { head: '😬 Sinks', items: ['Starting with how you installed VS Code', 'Waiting 6 minutes for a deploy', 'Scrolling through YAML line by line', 'A secret visible on screen'] },
        right: { head: '✅ Lands', kind: 'good', items: ['Starts with the business problem', 'A finished run ready in another tab', 'Points at three lines that matter', 'Tabs opened and checked beforehand'] },
        hi: 'Demo lo network or org slow avvachu. Anduke mundhe aipoyina pipeline run ni backup ga tab lo ready ga unchandi.' },
      { type: 'table', title: 'How the demo is scored', head: ['Area', 'Points', 'Looks for'], rows: [
        ['Problem and story', '2', 'Clear business reason, testable criteria'], ['Pipeline', '3', 'PR checks, deploy to acme-dev, approved release, tag'], ['Code and tests', '2', 'Thin trigger, a test per rule, asserts with messages'],
        ['Copado', '1', 'Same story through promotions'], ['Explaining', '2', 'Says what each gate stops; answers one question']],
        note: '10 points. Anyone with 7 or more is ready to talk about this project in an interview.' },

      { type: 'section', kicker: 'Part 2', title: 'Your Portfolio', sub: 'Recruiter mee repo open chesthe, 30 seconds lo ardham avvali' },
      { type: 'cards', title: 'What a recruiter opens', cols: 3, cards: [
        ['📄', 'README', 'What it is, what it shows, how to run it'], ['🟢', 'Status badge', 'The pipeline is green right now'], ['🏷️', 'Releases', 'prod-N tags with notes'],
        ['🔀', 'Pull requests', 'Reviews and checks on real changes'], ['📸', 'Screenshots', 'Run, approval, release, Copado story'], ['🧹', 'Clean history', 'Clear commit messages, no secrets']] },
      { type: 'cards', title: 'Screenshots without secrets', cols: 2, cards: [
        ['🙈', 'Never show', 'Access tokens, auth URLs, keys, consumer secrets, passwords'], ['🧾', 'Avoid', '<code>sf org display</code> output: it prints an access token'],
        ['✂️', 'Crop', 'Your email and usernames if the repo is public'], ['🔍', 'Check twice', 'Zoom in before you upload: tokens hide in long lines']],
        hi: 'Token unna screenshot public lo pedithe, adi password ivvadam laantidi. Upload cheyadaniki mundu okasari zoom chesi choodandi.' },

      { type: 'section', kicker: 'Part 3', title: 'Interview Prep', sub: 'Prashna adigithe — meeru chesina lab nundi udaaharana ivvandi' },
      { type: 'table', title: 'Questions you will be asked (1)', head: ['Question', 'A short, strong answer', 'Class'], rows: [
        ['Change sets or the CLI?', 'Change sets: only between orgs connected to the same Production, no history, can’t delete. CLI with Git: versioned, reviewable, automated, can delete.', '5, 7'],
        ['How does your pipeline log in?', 'JWT bearer flow: an External Client App with a certificate, the private key stored as a CI secret, the user pre-authorised. No browser, no password.', '12, 16'],
        ['What is a delta deploy?', 'Deploy only what changed between two commits, using sfdx-git-delta. It also builds destructiveChanges.xml for deletions.', '14'],
        ['Validate vs quick deploy?', 'Validate runs the tests without saving and returns a job id. Quick deploy reuses it within 10 days, without rerunning tests.', '9, 17'],
        ['Which test level for Production?', 'RunLocalTests: the Production default when the deploy includes Apex. Every test must pass, with 75% coverage overall and some coverage for every trigger.', '9, 16']] },
      { type: 'table', title: 'Questions you will be asked (2)', head: ['Question', 'A short, strong answer', 'Class'], rows: [
        ['Sandbox or scratch org?', 'Sandboxes copy Production and last; scratch orgs are built from Git and expire. Scratch for features and CI, sandboxes for UAT and data.', '7, 11'],
        ['How do you handle a merge conflict in XML?', 'Pull the target branch in, keep both changes where they are different items, check the XML still deploys, then commit.', '10'],
        ['A release broke Production. What now?', 'Flag off, or redeploy the last good tag with a reverse delta, or fix forward with a hotfix branch merged back.', '27'],
        ['Copado or GitHub Actions?', 'Same steps underneath. Copado gives admins clicks, user stories and back-promotions; Actions gives full control for teams who write YAML.', '24, 26, 29'],
        ['How do you measure DevOps?', 'DORA: deployment frequency, lead time, change failure rate, recovery time, rework rate.', '27']] },
      { type: 'term', title: 'Answer a “tell me about a time” with STAR', lines: 'S  Situation  A release to acme-prod failed validation\nT  Task       Release the fix the same day\nA  Action     Read the failing assert, found test data\n              that relied on an org setting, made the\n              test create its own data, re-ran the PR\nR  Result     Released that afternoon; added a\n              scratch-org check so it can’t recur',
        side: [['🎯', 'Real', 'From your labs: you have plenty'], ['🧑', '“I”, not “we”', 'Say what you did'], ['📏', 'Result', 'A number or a change that stuck']] },
      { type: 'cards', title: 'Lines for your resume', cols: 1, cards: [
        ['🚦', 'Pipeline', 'Built a GitHub Actions CI/CD pipeline for Salesforce with PR validation, delta deploys and approved Production releases using quick deploy'],
        ['🛡️', 'Quality', 'Added Jest, ESLint, Prettier and Code Analyzer gates that block Critical and High findings before merge'],
        ['🧩', 'Tools', 'Delivered user stories through Copado promotions (Dev → UAT → Production) and compared DevOps Center and Gearset'],
        ['🩹', 'Operations', 'Practised hotfix, rollback with reverse deltas, feature flags and DORA metrics']],
        note: 'Write only what you actually did, and be ready to demo it.' },
      { type: 'cards', title: 'Your next 90 days', cols: 3, cards: [
        ['📜', 'Certify', 'Platform Administrator or Platform Developer first; later Development Lifecycle and Deployment Architect'], ['🧩', 'Tool badges', 'Free vendor courses: Copado, Gearset, Trailhead DevOps trails'], ['🔁', 'Keep the pipeline alive', 'A small change every week keeps it green'],
        ['🤝', 'Community', 'Trailblazer Community, local user groups, DevOps Dreamin'], ['✍️', 'Write', 'One post about one problem you solved'], ['🎯', 'Apply', 'Match the job’s tools to a lab you did']],
        note: 'Certification names and vendor courses change: check the official sites before you book.' },
      { type: 'recap', title: 'Course recap', items: [
        ['🧱', 'Foundations', 'Orgs, metadata, change sets, CLI'], ['🌿', 'Git', 'Branches, PRs, conflicts, scratch orgs'], ['🚦', 'Pipelines', 'GitHub Actions and Azure DevOps'], ['🧩', 'Tools and real life', 'Copado, Flosum, DevOps Center, Gearset, releases, security']],
        homework: ['Finish your README and add the badge.', 'Record a 3-minute video of your demo and watch it once.', 'Answer every interview question on the last two tables out loud, using your own lab examples.', 'Pick one certification and one date to book it.'] },
      { type: 'title', kicker: 'Course complete!', title: 'Congratulations!', sub: 'Order bill nundi customer intiki — meeru ippudu Salesforce DevOps engineer laaga aalochisthunnaru.', tags: ['🎓 30 classes', '🚀 One feature in Production', '➡️ Keep shipping'] }
    ],
    lab: {
      title: 'Demo day: portfolio, live pipeline and mock interview', time: 100,
      goal: 'Turn your capstone into a portfolio a recruiter can open, demo it live in three minutes, and practise the interview questions with a partner.',
      before: ['Class 29 done: the delivery fee feature released to acme-prod with a prod-N tag.', 'A classmate to pair with for steps 9–11 (or your trainer).', 'A timer on your phone.'],
      steps: [
        { t: 'Check your orgs still work', cmd: 'git switch develop\ngit pull --tags\nsf org list', see: '<b>acme-dev</b> and <b>acme-prod</b> listed as Connected.', fix: [['An org shows as expired or not connected', 'Log in again: <code>sf org login web --alias acme-dev</code> (or acme-prod). Do not use <code>sf org display</code> on screen: it prints an access token.']] },
        { t: 'Collect your proof', cmd: 'git tag --list "prod-*" --sort=creatordate\ngit log --oneline --graph -15', see: 'Your prod-N tags, and the graph showing feature branches merged into develop and develop released into main.' },
        { t: 'Write the README', do: 'Replace <code>README.md</code> at the root of your project with this, then change <b>YOUR-USER</b> to your GitHub username and edit the lists to match what you really built.', cmd: README, see: 'A README that says what the project is, what it shows and how to run it.' },
        { t: 'Check the badge', do: 'Commit on a branch and open a PR into develop, like every other change.', cmd: 'git switch -c docs/portfolio-readme\ngit add README.md\ngit commit -m "Portfolio README with CI badge"\ngit push -u origin docs/portfolio-readme',
          see: 'On the branch page on GitHub the README shows a green <b>CI passing</b> badge.', fix: [['The badge is broken or says “no status”', 'The file name in the URL must match yours exactly (for example <code>ci.yml</code>), and the workflow must have run at least once.']] },
        { t: 'Merge it through the pipeline', do: 'Wait for the checks, merge into develop, then open a release PR from develop into main and merge it.', see: 'The README is on main. No Salesforce files changed, so Deploy to acme-dev and Validate in acme-prod find nothing to deploy, and Release to acme-prod is skipped: no approval and no new prod-N tag. That is correct.' },
        { t: 'Take safe screenshots', do: 'Capture four: a green PR with its checks, the Deploy run with the approval, the <b>prod-N</b> release page, and the Copado story with its promotions. Zoom in on each before saving.', see: 'Four images with no token, key, password, auth URL or consumer secret visible. Crop your email if the repo is public.' },
        { t: 'Prepare a live change', do: 'For the live part of the demo, run the first three lines. Then change the help text of <code>Distance_Km__c</code> (in its <code>&lt;inlineHelpText&gt;</code>) to “Road distance in km. Part of a km counts as a whole km.”, save, and run the last line. Do not push yet.', cmd: 'git switch develop\ngit pull\ngit switch -c feature/fee-help-text\ngit commit -am "Explain how part km is charged"',
          see: '<code>git log --oneline -1</code> shows your commit on feature/fee-help-text. It is not on GitHub yet: you will push it during the demo.' },
        { t: 'Rehearse with a timer', do: 'Open these tabs in order: the issue, <code>DeliveryFee.cls</code>, a finished Deploy run, the prod-N release, the Copado story. Run through the demo script on the slides twice, out loud, with a timer.',
          see: 'You finish within <b>3 minutes</b> both times. If not, cut words, not proof.' },
        { t: 'Give the demo', do: 'In class, start by pushing the live change and opening its PR, then talk through your tabs while the checks run.', cmd: 'git push -u origin feature/fee-help-text',
          see: 'The PR checks are running or green by the time you finish. Your partner scores you with the table on the slides.' },
        { t: 'Mock interview', do: 'Your partner asks five questions from the two interview tables, in any order. Answer each in under a minute, with an example from a lab. Then swap.', see: 'For each answer your partner notes: was it correct, was there a real example, was it short.' },
        { t: 'Tell one STAR story', do: 'Pick a real failure from your labs (a failing test, a merge conflict, a rollback). Write it in four lines, Situation, Task, Action, Result, then tell it to your partner.', see: 'A story under 90 seconds that says what <b>you</b> did and what changed afterwards.' },
        { t: 'Update your resume', do: 'Add two or three lines from the resume slide, rewritten in your own words, only for things you actually did. Add the repository link.', see: 'Resume lines you can back up with a demo.' },
        { t: 'Clean up', do: 'Merge or close the live-change PR. Remove expired scratch orgs from your list.', cmd: 'sf org list --clean --no-prompt\nsf org list', see: 'Only orgs you still use are listed. Keep acme-dev and acme-prod: your pipeline needs them.' },
        { t: 'Plan the next 90 days', do: 'Write three dates in your calendar: one certification exam, one new feature for your pipeline, one community meetup or blog post.', see: 'Three dates. The course ends; your pipeline keeps running.' }
      ],
      finish: 'You have a public portfolio with a green pipeline badge, a rehearsed three-minute demo, practised answers to the common interview questions, and a plan for what comes next.',
      challenge: 'Record your demo as a video, watch it with the sound off, and check that the screens alone tell the story. Then add a link to it in your README.'
    }
  });
})();
