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
  const departmentField = `<?xml version="1.0" encoding="UTF-8"?>
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Department__c</fullName>
    <label>Department</label>
    <length>80</length>
    <required>false</required>
    <type>Text</type>
</CustomField>`;
  const azurePipeline = `trigger:
  branches:
    include: [main]
  paths:
    include: [force-app]
pool:
  vmImage: ubuntu-latest
variables:
  - group: sf-prod
steps:
  - task: UseNode@1
    inputs:
      version: 24.x
  - script: npm install --global @salesforce/cli
    displayName: Install Salesforce CLI
  - task: DownloadSecureFile@1
    name: jwtKey
    displayName: Get the key
    inputs:
      secureFile: server-prod.key
  - script: sf org login jwt --client-id "$CLIENT_ID" --jwt-key-file "$KEY_FILE" --username "$SF_USER" --instance-url https://login.salesforce.com --alias acme-prod
    displayName: Log in to Prod
    env:
      CLIENT_ID: $(SF_CLIENT_ID)
      SF_USER: $(SF_USERNAME)
      KEY_FILE: $(jwtKey.secureFilePath)
  - script: sf project deploy start --source-dir force-app --target-org acme-prod --dry-run --wait 30
    displayName: Check only
    condition: and(succeeded(), ne(variables['Build.Reason'], 'IndividualCI'))
  - script: sf project deploy start --source-dir force-app --target-org acme-prod --wait 30
    displayName: Deploy
    condition: and(succeeded(), eq(variables['Build.Reason'], 'IndividualCI'), eq(variables['Build.SourceBranch'], 'refs/heads/main'))`;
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
    compare: [
      ['Salesforce portal', 'Nobody', 'You, by looking', 'You, again in each org', 'Learning and quick tries'],
      ['VS Code', 'You', 'Dry run', 'You, with a click or command', 'Building and editing files'],
      ['Salesforce CLI', 'You', 'Dry run', 'You, with a command', 'Fast, repeatable work'],
      ['GitHub Actions', 'You', 'GitHub, on a pull request', 'GitHub, after merge', 'Teams that use GitHub'],
      ['Azure DevOps', 'You', 'Azure, and it must pass', 'Azure, after merge', 'Teams that use Azure'],
      ['Copado', 'Copado', 'Copado, when you ask', 'Copado, when you promote', 'Teams that prefer clicks']
    ],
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
      {
        id: 'azure', icon: '🔷', tool: 'Azure DevOps', adds: 'Department', learn: 'Same job, different robot',
        days: ['pr-validation-pipeline-in-ado-delta', 'multi-stage-cd-with-environments-approvals'], ready: true, time: '70 min',
        goal: 'Add Department. Azure checks it when you ask to merge, and sends it to Prod after you merge.',
        before: [
          'Step 4 is done. You still have <code>server.key</code>, the Consumer Key and your Prod username.',
          'You have an Azure DevOps organization that can run pipelines (Day 47). A new one may wait 2–3 business days for its free grant, so ask early.'
        ],
        tasks: [
          ['Turn off the GitHub robot', 'On GitHub: <b>Actions → Salesforce → ••• → Disable workflow</b>. Now only Azure can deploy to Prod.'],
          ['Make an Azure project', 'At <code>dev.azure.com</code>, open your organization. Click <b>New project</b>. Name: <code>student-project</code>. Choose <b>Private</b>. Click <b>Create</b>.'],
          ['Push your project to Azure', 'Run this in your <code>student-project</code> folder. Put your organization name in place of YOUR-ORG. Sign in if a window opens.', 'git switch main\ngit pull\ngit remote add azure https://dev.azure.com/YOUR-ORG/student-project/_git/student-project\ngit push azure main'],
          ['Make a copy of your key with a clear name', 'In the folder that has <code>server.key</code>, run this in PowerShell. Keep this folder outside your project.', 'Copy-Item server.key server-prod.key'],
          ['Save the key in Azure', 'In Azure: <b>Pipelines → Library → Secure files → + Secure file</b>. Upload <code>server-prod.key</code>.'],
          ['Save your login details in Azure', '<b>Pipelines → Library → + Variable group</b>. Name: <code>sf-prod</code>. Add <code>SF_CLIENT_ID</code> (your Consumer Key) and <code>SF_USERNAME</code> (your Prod username). Click the lock next to each value, then <b>Save</b>.'],
          ['Write the robot’s instructions', 'In your <code>student-project</code> folder, make a file called <code>azure-pipelines.yml</code>. Paste this in and save. Spaces matter, so do not change them.', azurePipeline],
          ['Push the instructions', '', 'git add .\ngit commit -m "Add Azure pipeline"\ngit push azure main'],
          ['Create the pipeline', '<b>Pipelines → New pipeline</b> (or <b>Create Pipeline</b>) <b>→ Azure Repos Git → student-project</b>. If Azure asks, choose <b>Existing Azure Pipelines YAML file</b>, branch <b>main</b>, path <code>/azure-pipelines.yml</code>. Click <b>Run</b>.'],
          ['Allow the first run', 'Open the run. If it waits for permission, click <b>View → Permit</b> for the variable group and the key. This run only checks. <b>Deploy</b> should be skipped.'],
          ['Make the check required', '<b>Repos → Branches</b>. Next to main: <b>⋮ → Branch policies → Build Validation → +</b>. Choose your pipeline. Keep <b>Automatic</b> and <b>Required</b>. Click <b>Save</b>.'],
          ['Start a branch', '', 'git switch -c feature/department'],
          ['Create the Department field', 'In the <code>fields</code> folder, make <code>Department__c.field-meta.xml</code>. Paste this in and save.', departmentField],
          ['Show it on the page', 'In the layout file, paste this right after the <code>Manager_Email__c</code> block.', layoutItem('Department__c')],
          ['Let people use it', 'In the permission set file, paste this right after the last <code>&lt;/fieldPermissions&gt;</code>.', fieldAccess('Department__c')],
          ['Try it in Dev', 'Open Dev and check that Department is on Website Refresh.', 'sf project deploy start --source-dir force-app --target-org acme-dev --wait 30'],
          ['Push your branch to Azure', '', 'git add .\ngit commit -m "Add Department field"\ngit push -u azure feature/department'],
          ['Open a pull request', '<b>Repos → Pull requests → New pull request</b>. From <code>feature/department</code> into <code>main</code>. Click <b>Create</b>.'],
          ['Watch the check', 'Open the build from the pull request. <b>Check only</b> should pass and <b>Deploy</b> should be skipped. Look in Prod: the field is not there yet.'],
          ['Merge', 'When the check is green, click <b>Complete → Complete merge</b>. Open <b>Pipelines</b>. This time <b>Deploy</b> runs and <b>Check only</b> is skipped.'],
          ['Update your computer and GitHub', 'The GitHub robot is off, so this only saves a copy of your files there.', 'git switch main\ngit pull azure main\ngit push origin main']
        ],
        see: 'Department is on Website Refresh in Prod, and Azure sent it there.',
        errors: [
          ['No hosted parallelism has been purchased or granted', 'Your organization is waiting for its free grant. Ask for it, or watch your teacher’s demo.'],
          ['The run waits and nothing happens', 'Open the run and look for a <b>Permit</b> button.'],
          ['Variable group or secure file could not be found', 'The names must be exactly <code>sf-prod</code> and <code>server-prod.key</code>.'],
          ['Login fails', 'Check the Consumer Key, username and key. They are the same ones that worked in Step 4.'],
          ['The pull request has no check', 'Look at Build Validation on main again. Azure Repos starts pull request checks from that policy, not from the file.'],
          ['Push to main is rejected', 'Main is now protected. Push a branch and open a pull request.'],
          ['Deploy did not start after merging', 'Check that your change is inside <code>force-app</code>.'],
          ['Remote azure already exists', 'Run <code>git remote set-url azure</code> followed by the correct address.']
        ],
        compare: 'GitHub and Azure ran the same Salesforce commands. Which steps looked the same? In Step 4 you could merge before the check passed. What stopped you this time?'
      },
      {
        id: 'copado', icon: '🧭', tool: 'Copado', adds: 'Priority', learn: 'Same job, using clicks',
        days: ['copado-user-stories-commits-promotions-back'], ready: true, time: '75 min',
        goal: 'Add Priority with clicks. Copado saves it in Git and sends it to Prod.',
        before: [
          'Step 5 is done, so GitHub has your newest files.',
          'You have Copado and know its main parts (Day 59).',
          '<b>No Copado?</b> Watch your teacher’s demo. Then add Priority with the Step 3 commands.'
        ],
        tasks: [
          ['Check the GitHub robot is off', 'On GitHub: <b>Actions → Salesforce</b>. It should say the workflow is disabled. Copado will save to GitHub, and only Copado should deploy.'],
          ['Make a dev branch', 'Copado uses one branch for each org: <code>dev</code> for Dev and <code>main</code> for Prod.', 'git switch main\ngit pull origin main\ngit switch -c dev\ngit push -u origin dev\ngit switch main'],
          ['Connect Dev and Prod', 'In Copado, create a <b>Credential</b> and an <b>Environment</b> for each org. Name the environments <b>Student Dev</b> and <b>Student Prod</b>. Log in to the right org each time.'],
          ['Connect GitHub', 'In Copado, create a <b>Git Repository</b> for <code>student-project</code>. Follow the screen to let Copado read and write to it.'],
          ['Make the pipeline', 'Create a <b>Pipeline</b> called <b>Student Pipeline</b> that uses this repository. Set its main branch to <code>main</code>. Connect <b>Student Dev</b> (branch <code>dev</code>) to <b>Student Prod</b> (branch <code>main</code>).'],
          ['Make the project', 'Create a Copado <b>Project</b> called <b>Student Project</b> and choose Student Pipeline.'],
          ['Write the user story', 'Create a <b>User Story</b>. Title: <b>Add Priority to Student Project</b>. Choose your project and the Student Dev credential.'],
          ['Build Priority in Dev', 'In Dev: <b>Object Manager → Student Project → Fields & Relationships → New → Picklist</b>. Label: <b>Priority</b>. Values: Low, Medium and High. Check that Field Name is <code>Priority</code>. Click <b>Next → Next → Save</b>.'],
          ['Let people use it', 'In Dev: <b>Permission Sets → Student Project User → Object Settings → Student Projects → Edit</b>. Tick <b>Edit Access</b> for Priority. Save.'],
          ['Try it in Dev', 'Open Website Refresh and set Priority to <b>High</b>.'],
          ['Commit with Copado', 'Open your story and choose <b>Commit Changes</b>. Refresh the list if needed. Pick only these three: the <code>Student_Project__c.Priority__c</code> field, the <b>Student Project Layout</b> and the <b>Student_Project_User</b> permission set. Write a message and commit.'],
          ['See it in Git', 'On GitHub, open <b>Branches</b>. Find the new branch for your story and look at the changed files.'],
          ['Check it', 'In Copado, validate the story against Student Prod. This checks it but changes nothing. Wait for success.'],
          ['Send it to Prod', 'Mark the story <b>Ready to Promote</b>, then choose <b>Promote and Deploy</b>. Wait for success.'],
          ['Update your computer', 'Look for Priority in the list of changes.', 'git pull origin main\ngit log --oneline -5']
        ],
        see: 'Priority is on Website Refresh in Prod, and GitHub main has the change.',
        errors: [
          ['A button has a different name', 'Copado screens change between versions. Look for the same action, or ask your teacher.'],
          ['Priority is not in the commit list', 'Refresh the list. Check that the story uses the Student Dev credential.'],
          ['Copado cannot open the repository', 'Check that Copado has permission to read and write to <code>student-project</code>.'],
          ['Copado cannot find a branch', 'Check the pipeline uses <code>dev</code> and <code>main</code>, spelled exactly like that.'],
          ['The deploy says a field is missing', 'Dev has something Prod does not. Check that Steps 1 to 5 reached Prod.'],
          ['Merge conflict', 'Two changes touched the same lines. Read both, keep the lines you need, and try again.']
        ],
        compare: 'You used no commands to deploy. What did Copado do for you? Find the branch, the check and the deploy that you did yourself in Step 3.'
      }
    ]
  };
})();
