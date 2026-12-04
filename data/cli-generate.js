/**
 * "Generate with the CLI" page (#generate): make each kind of Salesforce file
 * with sf commands, deploy it, test it and retrieve it. Linked from Day 22.
 * Uses the same initiative-tracker folder and names as Day 22 and Day 30.
 */
(function () {
  const D = 'force-app/main/default';
  COURSE.cliGuide = {
    title: 'Generate with the CLI',
    intro: 'Salesforce CLI can create the files for objects, fields, Apex classes, tests, triggers and components. Each command puts its files in the right folder. In this guide you build a small <b>Initiative</b> app, send it to your Dev org, test it and get it back. Later, GitHub Actions and Azure DevOps run the same commands for you.',
    map: [
      ['sf project generate --name initiative-tracker', 'initiative-tracker/ (the whole project)', 'Project'],
      ['sf schema generate sobject --label "Initiative"', `${D}/objects/Initiative__c/Initiative__c.object-meta.xml`, 'Object'],
      ['sf schema generate field --label "Start Date" --object …', `${D}/objects/Initiative__c/fields/Start_Date__c.field-meta.xml`, 'Field'],
      ['sf schema generate tab --object Initiative__c …', `${D}/tabs/Initiative__c.tab-meta.xml`, 'Tab'],
      ['No command: you write the file', `${D}/permissionsets/Initiative_User.permissionset-meta.xml`, 'Permission set'],
      ['sf apex generate class --name InitiativeService …', `${D}/classes/InitiativeService.cls (+ .cls-meta.xml)`, 'Apex class'],
      ['sf apex generate class --name InitiativeServiceTest --template ApexUnitTest …', `${D}/classes/InitiativeServiceTest.cls (+ .cls-meta.xml)`, 'Apex test'],
      ['sf apex generate trigger --name InitiativeTrigger …', `${D}/triggers/InitiativeTrigger.trigger (+ .trigger-meta.xml)`, 'Trigger'],
      ['sf lightning generate component --type lwc --name initiativeCard …', `${D}/lwc/initiativeCard/ (4 files)`, 'Lightning web component']
    ],
    sections: [
      {
        title: 'Make the project and connect your org',
        text: 'Do this in a new folder, not inside the course folder or <code>acme-salesforce</code>. Did the Day 22 practice? Open that <code>initiative-tracker</code> folder and skip to the section you have not done yet.',
        code: 'sf project generate --name initiative-tracker\ncd initiative-tracker\ncode .\nsf org login web --alias acme-dev --set-default\nsf config set target-org=acme-dev',
        files: ['initiative-tracker/', '  sfdx-project.json      ← says “this is a Salesforce project”', '  .gitignore             ← files Git should skip', '  .forceignore           ← files Salesforce should skip', '  force-app/main/default/  ← all your Salesforce files go here'],
        tip: '<code>set target-org</code> makes acme-dev the default, so you can leave out <code>--target-org</code>. The examples below still show it, so you always know where a command goes.'
      },
      {
        title: 'Create the object',
        text: 'The command asks questions. Press Enter to accept a suggestion, or type your own answer. Check the spelling of the label first: it becomes the API name.',
        image: 'assets/images/vscode-cli-generate-object-field.jpg',
        code: 'sf schema generate sobject --label "Initiative"',
        files: [`${D}/objects/Initiative__c/`, '  Initiative__c.object-meta.xml   ← NEW'],
        tip: 'Nothing is in Salesforce yet. The command only wrote a file on your computer.'
      },
      {
        title: 'Add fields',
        text: '<b>Start Date</b> with a command: API name <code>Start_Date__c</code>, type <b>Date</b>, and <b>No</b> when it asks if the field is required.',
        code: `sf schema generate field --label "Start Date" --object ${D}/objects/Initiative__c`,
        text2: '<b>Status</b> by writing the file yourself. A field is just a text file, so you can also create one by hand. Make <code>Status__c.field-meta.xml</code> in the same <code>fields</code> folder and paste this in.',
        code2: `<?xml version="1.0" encoding="UTF-8"?>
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
</CustomField>`,
        files: [`${D}/objects/Initiative__c/`, '  Initiative__c.object-meta.xml', '  fields/', '    Start_Date__c.field-meta.xml   ← NEW (command)', '    Status__c.field-meta.xml       ← NEW (you wrote it)'],
        warn: 'Use these exact names. The Apex code below and Day 30 both use <code>Start_Date__c</code> and <code>Status__c</code>.'
      },
      {
        title: 'Add a tab',
        text: 'A tab lets people find the object in the App Launcher. The number picks the icon (1 to 100).',
        code: `sf schema generate tab --object Initiative__c --directory ${D}/tabs --icon 1`,
        files: [`${D}/tabs/`, '  Initiative__c.tab-meta.xml   ← NEW']
      },
      {
        title: 'Add a permission set',
        text: 'There is no command for this one. Make the folder <code>permissionsets</code> inside <code>force-app/main/default</code>, then make <code>Initiative_User.permissionset-meta.xml</code> and paste this in. It lets people see the tab and use the object and fields.',
        code: `<?xml version="1.0" encoding="UTF-8"?>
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
</PermissionSet>`,
        files: [`${D}/permissionsets/`, '  Initiative_User.permissionset-meta.xml   ← NEW (you wrote it)']
      },
      {
        title: 'Create an Apex class',
        text: 'The command makes an empty class and a small <code>-meta.xml</code> file that tells Salesforce the API version. Open <code>InitiativeService.cls</code> and replace everything with this code. It sets Status to <b>Planned</b> when it is empty, and stops <b>Done</b> without a Start Date.',
        code: `sf apex generate class --name InitiativeService --output-dir ${D}/classes`,
        code2: `public with sharing class InitiativeService {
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
}`,
        files: [`${D}/classes/`, '  InitiativeService.cls            ← NEW (your code)', '  InitiativeService.cls-meta.xml   ← NEW (API version)']
      },
      {
        title: 'Create an Apex test class',
        text: 'A test proves your code works. <code>--template ApexUnitTest</code> starts the class as a test. Replace everything in <code>InitiativeServiceTest.cls</code> with this. Each test inserts a record, which also runs the trigger you make next.',
        code: `sf apex generate class --name InitiativeServiceTest --template ApexUnitTest --output-dir ${D}/classes`,
        code2: `@IsTest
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
}`,
        files: [`${D}/classes/`, '  InitiativeService.cls', '  InitiativeService.cls-meta.xml', '  InitiativeServiceTest.cls            ← NEW', '  InitiativeServiceTest.cls-meta.xml   ← NEW'],
        tip: 'Production orgs need at least 75% of your Apex code covered by tests before they accept a deploy. These two tests cover all of InitiativeService.'
      },
      {
        title: 'Create a trigger',
        text: 'A trigger runs your class when records are saved. Replace everything in <code>InitiativeTrigger.trigger</code> with this. Keep triggers short and put the logic in a class.',
        code: `sf apex generate trigger --name InitiativeTrigger --sobject Initiative__c --event "before insert,before update" --output-dir ${D}/triggers`,
        code2: `trigger InitiativeTrigger on Initiative__c (before insert, before update) {
    InitiativeService.applyDefaults(Trigger.new);
    InitiativeService.validate(Trigger.new);
}`,
        files: [`${D}/triggers/`, '  InitiativeTrigger.trigger            ← NEW', '  InitiativeTrigger.trigger-meta.xml   ← NEW']
      },
      {
        title: 'Create a Lightning web component',
        text: 'The command makes a folder with four files. Replace the HTML and the <code>-meta.xml</code> file with these, so the card shows text and can go on a page.',
        code: `sf lightning generate component --type lwc --name initiativeCard --output-dir ${D}/lwc`,
        code2: `<!-- initiativeCard.html -->
<template>
    <lightning-card title="Initiative">
        <p class="slds-p-around_medium">Plan it, start it, finish it.</p>
    </lightning-card>
</template>

<!-- initiativeCard.js-meta.xml (keep the apiVersion line from your file) -->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>62.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
</LightningComponentBundle>`,
        files: [`${D}/lwc/initiativeCard/`, '  initiativeCard.html            ← what you see', '  initiativeCard.js              ← what it does', '  initiativeCard.js-meta.xml     ← where it can be used', '  __tests__/initiativeCard.test.js   ← Jest test, never deployed'],
        tip: '<code>.forceignore</code> lists <code>__tests__</code>, so Salesforce skips that folder. Jest runs those tests on your computer (Day 33).'
      },
      {
        title: 'Look at everything you made',
        text: 'Open <code>force-app/main/default</code> in VS Code Explorer. Then ask the CLI what it would send. Preview changes nothing.',
        code: 'sf project deploy preview --target-org acme-dev',
        files: [`${D}/`, '  classes/          InitiativeService, InitiativeServiceTest', '  lwc/              initiativeCard', '  objects/          Initiative__c + fields/', '  permissionsets/   Initiative_User', '  tabs/             Initiative__c', '  triggers/         InitiativeTrigger']
      },
      {
        title: 'Deploy, give access and run the tests',
        text: 'Send everything to Dev, give yourself the permission set, then run the tests in the org.',
        image: 'assets/images/vscode-cli-deploy-retrieve.jpg',
        code: 'sf project deploy start --source-dir force-app --target-org acme-dev\nsf org assign permset --name Initiative_User --target-org acme-dev\nsf apex run test --class-names InitiativeServiceTest --code-coverage --result-format human --wait 10 --target-org acme-dev\nsf org open --target-org acme-dev',
        tip: 'You should see <b>Status: Succeeded</b>, then <b>Outcome: Passed</b> with 2 tests passing. In the org, App Launcher → <b>Initiatives</b> → New: save one without a Status, and it becomes Planned.'
      },
      {
        title: 'Retrieve: get the org’s version back',
        text: 'Retrieve copies what is in the org into your files. Do it after your first deploy of a new object, because Salesforce adds a few default settings. Also do it when someone changed something in Setup.',
        code: 'sf project retrieve start --metadata CustomObject:Initiative__c --target-org acme-dev\nsf project retrieve start --metadata ApexClass:InitiativeService --metadata ApexClass:InitiativeServiceTest --target-org acme-dev\nsf project retrieve start --source-dir force-app --target-org acme-dev',
        tip: 'The last command gets everything in <code>force-app</code> in one go. <b>Changed</b> in the result table means your file was updated.'
      },
      {
        title: 'Next: Git, GitHub and pipelines',
        text: 'Your work is now a folder of text files, so Git can save every change. Later, GitHub Actions and Azure DevOps run the <b>same</b> deploy and test commands for you, after every merge.',
        code: 'git init -b main\ngit add .\ngit commit -m "Add Initiative app made with the CLI"',
        diagram: `flowchart LR
  A["💻 sf generate<br/>files on your computer"] --> B["🌿 Git<br/>commit"]
  B --> C["🐙 GitHub / 🔷 Azure Repos<br/>push"]
  C --> D["🤖 Pipeline<br/>sf project deploy start<br/>sf apex run test"]
  D --> E["☁️ Salesforce org"]`,
        links: [['Day 15: save work in Git', 'day:create-a-local-git-repository-step'], ['Day 17: push to GitHub', 'day:working-on-github-create-repo-credentials'], ['Build It Step 4: GitHub Actions', '#build-github'], ['Build It Step 5: Azure DevOps', '#build-azure']]
      }
    ],
    errors: [
      ['… is not a sf command', 'A typo, such as <code>filed</code> or <code>retrive</code>. Read the suggestion the CLI gives you.'],
      ['This command must run in a Salesforce DX project', 'Run <code>cd initiative-tracker</code> first.'],
      ['Flag --metadata expects a value', 'Put a name after it, for example <code>--metadata CustomObject:Initiative__c</code>.'],
      ['Invalid type: Initiative__c or Variable does not exist', 'The object or a field is not in the org yet, or a name is spelled differently. Deploy everything together, and check the spelling.'],
      ['The tests fail', 'Read the message and the line number. Fix the file, deploy again, then run the tests again.'],
      ['The Initiatives tab is missing', 'Run the <code>assign permset</code> command, then refresh the page.']
    ]
  };
})();
