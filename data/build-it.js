/**
 * Build It 6 Ways: one small project, one new field per tool.
 * Steps with ready: false show on the overview as "Coming next".
 * `days` holds permanent lesson ids. A box linking to the step appears on those lessons.
 * Do not change a step's id or reorder its tasks: student ticks are saved under them.
 */
(function () {
  const picklist = (api, label, values) => `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>${api}</fullName>
    <label>${label}</label>
    <required>false</required>
    <type>Picklist</type>
    <valueSet>
        <restricted>true</restricted>
        <valueSetDefinition>
            <sorted>false</sorted>
${values.map(v => `            <value>
                <fullName>${v}</fullName>
                <default>false</default>
                <label>${v}</label>
            </value>`).join('\n')}
        </valueSetDefinition>
    </valueSet>
</CustomField>`;
  const layoutItem = api => `                <layoutItems>
                    <behavior>Edit</behavior>
                    <field>${api}</field>
                </layoutItems>`;
  const fieldAccess = api => `    <fieldPermissions>
        <editable>true</editable>
        <field>Student_Project__c.${api}</field>
        <readable>true</readable>
    </fieldPermissions>`;

  const emailField = `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Manager_Email__c</fullName>
    <label>Manager Email</label>
    <required>false</required>
    <type>Email</type>
</CustomField>`;
  const githubWorkflow = `name: Salesforce
on:
  pull_request:
    branches: [main]
    paths: ['force-app/**']
  push:
    branches: [main]
    paths: ['force-app/**']
permissions:
  contents: read
concurrency:
  group: salesforce-prod
jobs:
  prod:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
      - name: Install Salesforce CLI
        run: npm install --global @salesforce/cli
      - name: Log in to Prod
        env:
          KEY: \${{ secrets.SF_JWT_KEY_B64 }}
          CLIENT_ID: \${{ secrets.SF_CLIENT_ID }}
          USERNAME: \${{ secrets.SF_USERNAME }}
        run: |
          trap 'rm -f "$RUNNER_TEMP/server.key"' EXIT
          echo "$KEY" | base64 --decode > "$RUNNER_TEMP/server.key"
          sf org login jwt --client-id "$CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --username "$USERNAME" --instance-url https://login.salesforce.com --alias acme-prod
      - name: Check only (pull request)
        if: github.event_name == 'pull_request'
        run: sf project deploy start --source-dir force-app --target-org acme-prod --dry-run --wait 30
      - name: Deploy (after merge)
        if: github.event_name == 'push'
        run: sf project deploy start --source-dir force-app --target-org acme-prod --wait 30`;

  COURSE.buildIt = {
    title: 'Build It 6 Ways',
    intro: 'Build one small app and move it from <b>Dev</b> (where you build) to <b>Prod</b> (where people use it). Each tool adds one new field, so you can see exactly what it did.',
    steps: [
      {
        id: 'portal', icon: '🖱️', tool: 'Salesforce portal', adds: 'Student Project object, Status, Budget', learn: 'What we are building',
        days: ['metadata-deep-dive-what-actually-gets'], ready: true, time: '40 min',
        goal: 'Build the app by hand in Dev. Then build it again in Prod and feel how slow that is.',
        before: ['Two free Developer Edition orgs. We call them Dev and Prod.'],
        tasks: [
          ['Open Setup in Dev', 'Log in to your <b>Dev</b> org. Click the ⚙️ gear, then <b>Setup</b>.'],
          ['Create the object', '<b>Object Manager → Create → Custom Object</b>. Label: <b>Student Project</b>. Plural label: <b>Student Projects</b>. Check that Object Name is <code>Student_Project</code>. Record Name: <b>Project Name</b>, type <b>Text</b>. Tick <b>Launch New Custom Tab Wizard after saving this custom object</b>. Click <b>Save</b>.'],
          ['Create the tab', 'Pick any Tab Style, then click <b>Next → Next → Save</b>.'],
          ['Add Status', '<b>Object Manager → Student Project → Fields & Relationships → New</b>. Choose <b>Picklist</b>. Label: <b>Status</b>. Choose <b>Enter values, with each value separated by a new line</b>, then type Open, In Progress and Closed on separate lines. Check that Field Name is <code>Status</code>. Click <b>Next → Next → Save</b>.'],
          ['Add Budget', 'Click <b>New</b> again. Choose <b>Currency</b>. Label: <b>Budget</b>. Length <b>16</b>, Decimal Places <b>2</b>. Click <b>Next → Next → Save</b>.'],
          ['Create the permission set', '<b>Setup → Permission Sets → New</b>. Label: <b>Student Project User</b>. Check that API Name is <code>Student_Project_User</code>. Click <b>Save</b>.'],
          ['Give access', 'In the permission set: <b>Object Settings → Student Projects → Edit</b>. Under Tab Settings, tick <b>Available</b> and <b>Visible</b>. Tick <b>Read</b>, <b>Create</b> and <b>Edit</b>. Tick <b>Edit Access</b> for Status and Budget. Click <b>Save</b>.'],
          ['Assign it to yourself', '<b>Manage Assignments → Add Assignment</b>. Pick your user, then finish the wizard.'],
          ['Try it', 'App Launcher → <b>Student Projects</b> → New. Create <b>Website Refresh</b> with Status <b>Open</b> and Budget <b>25000</b>.'],
          ['Now do it all again in Prod', 'Log in to <b>Prod</b> and repeat tasks 2 to 9. Use exactly the same names. Time yourself.']
        ],
        see: 'Both orgs have a Student Projects tab and a Website Refresh record.',
        errors: [
          ['Student Projects is not in the App Launcher', 'Refresh the page. Then check the permission set is assigned and the tab is Visible.'],
          ['A name is different in Dev and Prod', 'Fix it now. Later steps find things by API name, such as <code>Status__c</code>.']
        ],
        compare: 'You did everything twice by hand. What could go wrong if you had 50 fields?'
      },
      {
        id: 'vscode', icon: '💻', tool: 'VS Code', adds: 'Region', learn: 'Clicks become files',
        days: ['vs-code-setup-salesforce-cli-dx'], ready: true, time: '45 min',
        goal: 'Bring your app into VS Code as files. Add Region as a file, then send it to Dev and Prod.',
        before: ['Step 1 is done.', 'Day 22 setup is done: VS Code, the Salesforce Extension Pack, Salesforce CLI and Git.'],
        tasks: [
          ['Make a project folder', 'Open a terminal in the folder where you keep your work. Do not do this inside the course folder.', 'sf project generate --name student-project\ncd student-project\ngit init -b main\ncode .'],
          ['Connect both orgs', 'In VS Code, open <b>Terminal → New Terminal</b>. A browser opens for each login. Pick the right org each time.', 'sf org login web --alias acme-dev --set-default\nsf org login web --alias acme-prod\nsf org list'],
          ['Bring your app from Dev into files', 'Keep each command on one line.', 'sf project retrieve start --metadata "CustomObject:Student_Project__c" --metadata "CustomTab:Student_Project__c" --metadata "PermissionSet:Student_Project_User" --metadata "Layout:Student_Project__c-Student Project Layout" --target-org acme-dev'],
          ['Look at the files', 'Open <code>force-app/main/default/objects/Student_Project__c/fields</code>. Open <code>Status__c.field-meta.xml</code> and find the words you typed in Step 1.'],
          ['Save a starting point in Git', '', 'git add .\ngit commit -m "Add Student Project from Dev"'],
          ['Create the Region field', 'In that same <code>fields</code> folder, make a new file called <code>Region__c.field-meta.xml</code>. Paste this in and save.', picklist('Region__c', 'Region', ['North', 'South', 'East', 'West'])],
          ['Show Region on the page', 'Open the file in the <code>layouts</code> folder. Find the <code>&lt;layoutItems&gt;</code> block that has <code>Budget__c</code>. Paste this right after its closing <code>&lt;/layoutItems&gt;</code>.', layoutItem('Region__c')],
          ['Let people use Region', 'Open the file in the <code>permissionsets</code> folder. Paste this right after the last <code>&lt;/fieldPermissions&gt;</code>.', fieldAccess('Region__c')],
          ['Send it to Dev', 'Right-click the <code>force-app</code> folder → <b>SFDX: Deploy This Source to Org</b>. Wait for the success message.'],
          ['Check it in Dev', 'Open Website Refresh in Dev. Edit it and set Region to <b>North</b>.'],
          ['Send the same files to Prod', 'First command: a test run that changes nothing. Second command: the real one.', 'sf project deploy start --source-dir force-app --target-org acme-prod --dry-run --wait 30\nsf project deploy start --source-dir force-app --target-org acme-prod --wait 30'],
          ['Save in Git', '', 'git add .\ngit commit -m "Add Region field"']
        ],
        see: 'Open Website Refresh in Prod. Region is there, and you did not click through Setup.',
        errors: [
          ['The layout was not found', 'In Dev, open Object Manager → Student Project → Page Layouts. Use the name you see there in the retrieve command.'],
          ['Region is not on the record', 'Check the layout and permission set files, then deploy again. Then check that Student Project User is assigned to you in that org.'],
          ['Deploy This Source to Org is missing', 'Make sure VS Code opened the <code>student-project</code> folder itself, and wait for the Salesforce extensions to load.'],
          ['No org found for acme-prod', 'Run the login command for <code>acme-prod</code> again.']
        ],
        compare: 'In Step 1 you built everything twice. This time you built it once and sent it twice.'
      },
      {
        id: 'cli', icon: '⌨️', tool: 'Salesforce CLI', adds: 'Risk Level', learn: 'Move changes with commands',
        days: ['retrieving-metadata-components-manifests-source-tracking', 'deploying-test-levels-validation-quick-deploy'], ready: true, time: '35 min',
        goal: 'Add Risk Level on a Git branch. Do every Salesforce move with commands only.',
        before: ['Step 2 is done.', 'Your terminal is open in the <code>student-project</code> folder.'],
        tasks: [
          ['Start a branch', 'A branch is a safe copy to work on.', 'git switch -c feature/risk-level'],
          ['Create the Risk Level field', 'In the <code>fields</code> folder, make <code>Risk_Level__c.field-meta.xml</code>. Paste this in and save.', picklist('Risk_Level__c', 'Risk Level', ['Low', 'Medium', 'High'])],
          ['Show it on the page', 'In the layout file, paste this right after the <code>Region__c</code> block.', layoutItem('Risk_Level__c')],
          ['Let people use it', 'In the permission set file, paste this right after the last <code>&lt;/fieldPermissions&gt;</code>.', fieldAccess('Risk_Level__c')],
          ['See what you changed', 'You should see one new file and two changed files.', 'git status'],
          ['Test run on Dev', '<code>--dry-run</code> checks everything but changes nothing.', 'sf project deploy start --source-dir force-app --target-org acme-dev --dry-run --wait 30'],
          ['Send it to Dev', 'Then open the org and set Risk Level on Website Refresh.', 'sf project deploy start --source-dir force-app --target-org acme-dev --wait 30\nsf org open --target-org acme-dev'],
          ['Save and merge in Git', '', 'git add .\ngit commit -m "Add Risk Level field"\ngit switch main\ngit merge feature/risk-level'],
          ['Test run on Prod', '', 'sf project deploy start --source-dir force-app --target-org acme-prod --dry-run --wait 30'],
          ['Send it to Prod', '', 'sf project deploy start --source-dir force-app --target-org acme-prod --wait 30\nsf org open --target-org acme-prod'],
          ['Prove it without clicking', 'Ask Prod for the field with a command.', 'sf data query --query "SELECT Name, Status__c, Region__c, Risk_Level__c FROM Student_Project__c" --target-org acme-prod']
        ],
        see: 'The last command shows a Risk_Level__c column. It can be empty, because you moved the field and not the data.',
        errors: [
          ['No such column Risk_Level__c', 'Deploy again and read the result. Then check the permission set is assigned to you in Prod.'],
          ['This command must run from inside a project', 'You are in the wrong folder. Run <code>cd student-project</code>.'],
          ['An error names a line in an XML file', 'A pasted block is in the wrong place. Compare it with the block just above it.']
        ],
        compare: 'You still typed every command and had to remember the order. In Step 4, a robot will do that for you.'
      },
      {
        id: 'github', icon: '🐙', tool: 'GitHub Actions', adds: 'Manager Email', learn: 'A robot runs the commands',
        days: ['pr-validation-pipeline-with-delta-test', 'deploy-on-merge-environments-approval-gates'], ready: true, time: '60 min',
        goal: 'Add Manager Email. GitHub checks it when you ask to merge, and sends it to Prod after you merge.',
        before: [
          'Step 3 is done.',
          'Day 27 is done for <b>acme-prod</b>. You have <code>server.key</code>, the Consumer Key and your Prod username.',
          'You have a GitHub account and can push with Git (Day 17).'
        ],
        tasks: [
          ['Make an empty GitHub repo', 'On GitHub, click <b>+ → New repository</b>. Name: <code>student-project</code>. Choose <b>Private</b>. Do not add a README. Click <b>Create repository</b>.'],
          ['Push your project', 'Run this in your <code>student-project</code> folder. Put your GitHub name in place of YOUR-NAME.', 'git switch main\ngit remote add origin https://github.com/YOUR-NAME/student-project.git\ngit push -u origin main'],
          ['Copy your key as one line of text', 'Run this in PowerShell, in the folder that has <code>server.key</code>. It copies the text for you. Never put this file or text in Git or a chat.', '[Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path server.key))) | Set-Clipboard'],
          ['Save three secrets in GitHub', 'In your repo: <b>Settings → Secrets and variables → Actions → New repository secret</b>. Add <code>SF_JWT_KEY_B64</code> (paste the key text), <code>SF_CLIENT_ID</code> (your Consumer Key) and <code>SF_USERNAME</code> (your Prod username).'],
          ['Start a branch', 'Go back to the terminal in your <code>student-project</code> folder.', 'git switch -c feature/manager-email'],
          ['Write the robot’s instructions', 'Make a new file: <code>.github/workflows/salesforce.yml</code>. Paste this in and save. Spaces matter, so do not change them.', githubWorkflow],
          ['Create the Manager Email field', 'In the <code>fields</code> folder, make <code>Manager_Email__c.field-meta.xml</code>. Paste this in and save.', emailField],
          ['Show it on the page', 'In the layout file, paste this right after the <code>Risk_Level__c</code> block.', layoutItem('Manager_Email__c')],
          ['Let people use it', 'In the permission set file, paste this right after the last <code>&lt;/fieldPermissions&gt;</code>.', fieldAccess('Manager_Email__c')],
          ['Try it in Dev', 'Open Dev and check that Manager Email is on Website Refresh.', 'sf project deploy start --source-dir force-app --target-org acme-dev --wait 30'],
          ['Push your branch', '', 'git add .\ngit commit -m "Add Manager Email and GitHub workflow"\ngit push -u origin feature/manager-email'],
          ['Open a pull request', 'On GitHub, click <b>Compare & pull request → Create pull request</b>. This asks to merge your branch into main.'],
          ['Watch the check', 'Open the <b>Actions</b> tab and click the run. <b>Check only</b> should pass and <b>Deploy</b> should be skipped. Look in Prod: the field is not there yet.'],
          ['Merge', 'When the check is green, click <b>Merge pull request → Confirm merge</b>. Open <b>Actions</b> again. This time <b>Deploy</b> runs and <b>Check only</b> is skipped.'],
          ['Update your computer', '', 'git switch main\ngit pull']
        ],
        see: 'Manager Email is on Website Refresh in Prod. You did not run a Prod deploy yourself.',
        errors: [
          ['No run appears', 'Check the file is at <code>.github/workflows/salesforce.yml</code> and that you changed something inside <code>force-app</code>.'],
          ['user hasn’t approved this consumer', 'In Prod, open your Day 27 app and give your user access to it.'],
          ['invalid_client_id or invalid_grant', 'Check the Consumer Key and username. Make sure the app is in Prod, and that its certificate matches <code>server.key</code>.'],
          ['Error reading the key', 'Copy the key text again and replace the <code>SF_JWT_KEY_B64</code> secret.'],
          ['Invalid workflow file', 'A space is missing or extra. Paste the whole file again.'],
          ['The Salesforce check fails', 'Read the last red step. Fix the file, commit and push. The check runs again by itself.']
        ],
        compare: 'In Step 3 you typed each command. What did GitHub do for you? What did you still do yourself?'
      },
      { id: 'azure', icon: '🔷', tool: 'Azure DevOps', adds: 'Department', learn: 'Same job, different robot', ready: false, when: 'Days 52–53' },
      { id: 'copado', icon: '🧭', tool: 'Copado', adds: 'Priority', learn: 'Same job, using clicks', ready: false, when: 'Day 60' }
    ]
  };
})();
