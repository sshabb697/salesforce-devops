COURSE.modules.push({
  title: 'Salesforce CLI Hands-On',
  icon: '⌨️',
  color: '#032d60',
  summary: 'Projects, authentication, retrieve/deploy, manifests, destructive changes, scratch orgs, JWT, data and tests from the command line.',
  days: [
    {
      id: 'vs-code-setup-salesforce-cli-dx',
      t: 'VS Code Setup, Salesforce CLI & DX Projects',
      mins: 120, level: 'Beginner', tags: ['vscode', 'sf-cli', 'sfdx-project', 'auth', 'setup'],
      obj: [
        'Install VS Code + Salesforce Extension Pack and the sf CLI (v2 only)',
        'Create/open a DX project and explain sfdx-project.json + force-app structure',
        'Authorize orgs from VS Code/terminal with aliases and set a default org'
      ],
      analogy: {
        icon: '🎮',
        text: 'Setup menus in Salesforce are like using a TV with its buttons. VS Code is your workbench, and the CLI is the universal remote: one editor + short commands that can control every org you own, generate files, and deploy them repeatably.',
        hinglish: 'VS Code = workbench. CLI = universal remote. sf v2 only — paatha sfdx nerchukokandi. Project folder open cheyyandi, org authorize cheyyandi, tarvata deploy.'
      },
      diagramTitle: 'Your workbench: VS Code + sf CLI + DX project + orgs',
      diagram: `
flowchart LR
  VS["🧰 VS Code<br/>Extension Pack"] --> CLI["⌨️ sf CLI v2"]
  CLI -- "org login web" --> DEV["🧪 Dev org<br/>alias: acme-dev"]
  CLI -- "org login web" --> PROD["🌍 Prod / Dev Hub<br/>alias: acme-prod"]
  CLI --> PRJ["📁 DX Project<br/>sfdx-project.json<br/>force-app/"]
  PRJ <-- "retrieve / deploy" --> DEV`,
      images: [
        {
          title: 'Start with the DX mindset (photo)',
          text: 'Git repo is the source of truth — not the org. Every deployment should be repeatable and scriptable.',
          src: 'assets/images/vscode-foundations-dx.jpg',
          alt: 'Salesforce DX foundations comparing org-driven and source-driven development',
          caption: 'Old way: Change Sets · manual · org is truth. DX way: sf project deploy · Git is truth · CI/CD-ready.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Extension Pack: what to install in VS Code (photo)',
          text: 'Open Extensions (<code>Ctrl+Shift+X</code>) → search <b>Salesforce Extension Pack</b> → Install. Core gives Apex IntelliSense, SOQL Builder, Org Auth and Deploy/Retrieve.',
          src: 'assets/images/vscode-extension-pack.jpg',
          alt: 'VS Code Setup for Salesforce Extension Pack table',
          caption: 'Also install JDK 21+ (adoptium.net), set salesforcedx-vscode-apex.java.home if needed, then restart VS Code (1.90+).',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Project structure after generate (photo)',
          text: 'Memorise <code>force-app/main/default/</code>: <code>classes/</code>, <code>lwc/</code>, <code>objects/</code>, <code>flows/</code>, <code>triggers/</code>, <code>staticresources/</code>. Local state (<code>.sf/</code>, <code>.sfdx/</code>) goes in <code>.gitignore</code>.',
          src: 'assets/images/vscode-project-structure.jpg',
          alt: 'DX project structure tree with force-app main default folders',
          caption: 'sf project generate --name MyProject creates this shape.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Explore the project in VS Code Explorer (photo)',
          text: 'Open the <b>folder</b>, not a single file. You should see <code>config/</code>, <code>manifest/</code>, <code>.forceignore</code>, <code>package.json</code> and <code>sfdx-project.json</code>.',
          src: 'assets/images/vscode-explore-project.jpg',
          alt: 'VS Code Explorer showing DX project files and scratch definition',
          caption: 'config/project-scratch-def.json = scratch-org recipe (features + settings).',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Authorize an org and see success (photo)',
          text: 'Use Command Palette → <b>SFDX: Authorize an Org</b> or the terminal command below. Check the OUTPUT panel and the org alias in the VS Code status bar.',
          src: 'assets/images/vscode-authorize-org.jpg',
          alt: 'VS Code project Explorer with successful Salesforce org authorization output',
          caption: 'Never screenshot/share access tokens — aliases are safe, tokens are secrets.',
          credit: 'Classroom screenshot supplied by the instructor.'
        }
      ],
      walkthrough: [
        {
          title: '1 · Install everything (terminal first)',
          text: 'Install Node.js LTS (20+ recommended), then the CLI. Prove it worked before opening VS Code.',
          image: 'assets/images/vscode-install-cli.jpg',
          code: `# Windows PowerShell or macOS Terminal
node -v
npm -v
npm install --global @salesforce/cli
sf --version
sf update stable`,
          tip: 'If <code>sf</code> is not recognised on Windows, close/reopen the terminal so PATH refreshes.'
        },
        {
          title: '2 · Translate old sfdx commands (do not learn the left column)',
          text: 'If you find an old blog/script, convert it: <code>sfdx force:source:deploy</code> → <code>sf project deploy start</code>; <code>sfdx force:auth:web:login</code> → <code>sf org login web</code>.',
          image: 'assets/images/vscode-cli-v2-migration.jpg',
          tip: 'Built-in helper on current CLI: <code>sf dev convert script --script your-old-script.sh</code> (check <code>sf dev convert script --help</code> on your version).'
        },
        {
          title: '3 · Install the VS Code Extension Pack',
          text: 'VS Code → Extensions (<code>Ctrl+Shift+X</code> / <code>Cmd+Shift+X</code>) → <b>Salesforce Extension Pack</b> → Install. Install <b>JDK 21+</b> for Apex language support, set <code>salesforcedx-vscode-apex.java.home</code> only if VS Code asks, then restart.',
          warn: 'Do <b>not</b> turn on “Deploy on Save” for shared sandboxes or production. It is only safe against your personal scratch/dev org.'
        },
        {
          title: '4 · Create or open a DX project',
          text: 'For a brand-new practice project use generate. For this course, opening <code>acme-salesforce/</code> is faster and already contains objects/Apex/LWC/Flow.',
          code: `# New empty project
sf project generate --name MyProject
cd MyProject
code .

# This course (recommended)
cd path/to/salesforce-devops/acme-salesforce
code .`
        },
        {
          title: '5 · Authorize orgs (aliases are your friend)',
          text: 'Via Command Palette: <code>Ctrl+Shift+P</code> → <b>SFDX: Authorize an Org</b> → Project Default / Sandbox / Production. Via terminal:',
          code: `sf org login web --alias acme-dev --set-default
sf org login web --alias acme-prod --set-default-dev-hub
sf org list
sf org display --target-org acme-dev
sf org open --target-org acme-dev`,
          tip: 'Sandbox login uses the sandbox My Domain / test.salesforce.com flow in the browser — still start from the same <code>sf org login web</code> command and choose the right org in the browser.'
        },
        {
          title: '6 · Set a default org (so you stop typing --target-org)',
          text: 'Local (project) config affects only this folder; global affects every project.',
          image: 'assets/images/vscode-config-target-org.jpg',
          code: `sf config set target-org=acme-dev
sf config set target-org=acme-dev --global
sf config list`
        },
        {
          title: '7 · Deploy & retrieve from VS Code (three safe ways)',
          text: '<b>Right-click</b> a file/folder in Explorer → <b>SFDX: Deploy This Source to Org</b> (or Retrieve). Or use the terminal — the terminal is what CI will use, so learn it: <code>sf project deploy start --source-dir force-app</code>.',
          warn: 'Right-click deploy is great for your Dev/scratch org. For QA/UAT/Prod, use preview → validate → deploy with tests (next days).'
        },
        {
          title: '8 · Make an object with a command (photo)',
          tip2: 'More examples: <a href="#generate"><b>Generate with the CLI</b></a> shows every command, which folder its files go in, and Apex tests.',
          text: 'You can create objects and fields without opening Setup. Use a <b>new folder</b>, so you do not change the Acme sample. Each command asks you questions, so read every prompt before you press Enter.',
          image: 'assets/images/vscode-cli-generate-object-field.jpg',
          code: `sf project generate --name initiative-tracker
cd initiative-tracker
code .
sf config set target-org=acme-dev
sf schema generate sobject --label "Initiative"`,
          tip: 'The command writes the file <code>force-app/main/default/objects/Initiative__c/Initiative__c.object-meta.xml</code>. Nothing is in Salesforce yet.',
          warn: 'In the photo, the label was typed as "Intiative". The API name became <code>Intiative__c</code>, and that is hard to change later. Check your spelling before you press Enter.'
        },
        {
          title: '9 · Add a field and an Apex class',
          text: 'For the field, answer the questions like this: API name <code>Start_Date__c</code>, type <b>Date</b>, and <b>No</b> when it asks if the field is required. Day 30 uses these same names. Then make an Apex class.',
          code: `sf schema generate field --label "Start Date" --object force-app/main/default/objects/Initiative__c
sf apex generate class --name InitiativeService --output-dir force-app/main/default/classes`,
          tip: 'The photo used <code>filed</code> instead of <code>field</code>. The CLI says it is not a command and suggests the right one. Small typos like this are normal: read the message.'
        },
        {
          title: '10 · Send it to your org, then get it back (photo)',
          text: '<b>Deploy</b> sends your files to the org. <b>Retrieve</b> copies the org’s version back into your files. After you deploy a new object, retrieve it once: Salesforce adds a few default settings, and you want those in your files too.',
          image: 'assets/images/vscode-cli-deploy-retrieve.jpg',
          code: `sf project deploy start --source-dir force-app --target-org acme-dev
sf project retrieve start --metadata CustomObject:Initiative__c --target-org acme-dev
sf project retrieve start --metadata ApexClass:InitiativeService --target-org acme-dev`,
          tip: 'Success shows <b>Status: Succeeded</b> and a table of files. <b>Created</b> means new in the org. <b>Changed</b> means the files were updated.',
          warn: 'The photo also shows three wrong tries: <code>deploy retrive</code>, <code>deploy retrieve</code>, and <code>--metadata</code> with no name after it. Remember: deploy is <code>sf project deploy start</code>, and retrieve is <code>sf project retrieve start</code>.'
        },
        {
          title: '11 · Everyday org commands (keep this list open)',
          text: 'These answer the daily questions: which orgs do I have, which one am I using, what is inside it, how close am I to a limit?<br><b>Roman Telugu:</b> Nenu ye org lo unnanu? Andulo em undi? Ee commands ade cheptayi.',
          code: `# Which orgs am I logged in to? (--all also shows expired and deleted scratch orgs)
sf org list --all

# Details of one org: username, org ID, instance URL, API version
sf org display --target-org acme-dev

# Open one page directly, or print only the link
sf org open --path /lightning/setup/DeployStatus/home --target-org acme-dev
sf org open --url-only --target-org acme-dev

# Limits: API calls left today, storage, scratch orgs left
sf org list limits --target-org acme-dev

# Every metadata type, then every component of one type
sf org list metadata-types --target-org acme-dev
sf org list metadata --metadata-type ApexClass --target-org acme-dev

# Short names for usernames
sf alias list

# Log out of one org
sf org logout --target-org acme-dev`,
          tip: 'After <code>org logout</code>, log in again with <code>sf org login web --alias acme-dev</code>. Logging out removes only the saved login on your laptop. The org and its data stay.',
          warn: 'The link from <code>--url-only</code> can log in whoever opens it, so never paste it in chat. <code>sf org display</code> can also show an access token: hide it in screenshots.'
        }
      ],
      concepts: [
        ['sf v2 only', '<code>sf</code> is the current CLI. Old <code>sfdx force:*</code> commands are deprecated — translate them, do not memorise them.'],
        ['Extension Pack', 'Salesforce Core (Apex IntelliSense, SOQL Builder, Org Auth, Deploy/Retrieve), Apex Replay Debugger, plus current Agentforce tooling in newer packs.'],
        ['sfdx-project.json', 'Defines package directories, the default path, <code>sourceApiVersion</code> and the namespace.'],
        ['force-app structure', '<code>classes/</code> (Apex), <code>triggers/</code>, <code>lwc/</code>, <code>objects/</code>, <code>flows/</code>, <code>staticresources/</code> — this is where deployable files live.'],
        ['Aliases & defaults', 'Use <code>--alias</code> and <code>--set-default</code>, or <code>sf config set target-org=acme-dev</code>. Aliases prevent “deployed to the wrong org”.'],
        ['Auth storage', 'Tokens are stored encrypted in your home directory. Never commit them. <code>sf org display --verbose</code> reveals the token, so treat it as a secret.']
      ],
      code: [{ title: 'Getting started (copy/paste)', src: `
# 1) Verify installs
node -v && npm -v
sf --version

# 2) Create a project (or open acme-salesforce/ instead)
sf project generate --name acme-salesforce --template standard
cd acme-salesforce
code .

# 3) Authorize orgs
sf org login web --alias acme-dev --set-default
sf org login web --alias acme-prod --set-default-dev-hub
sf org list
sf org open --target-org acme-dev

# 4) First deploy (Dev/scratch only)
sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30` }],
      pitfall: 'Turning on Deploy on Save against a shared sandbox/production, or deploying with the wrong default org. Always read the alias in the terminal/status bar before you press Enter.',
      quiz: [
        ['Which file defines package directories in a DX project?', ['package.xml', 'sfdx-project.json', '.forceignore', 'project-scratch-def.json'], 1, 'sfdx-project.json is the project config. package.xml is a manifest.'],
        ['Modern equivalent of `sfdx force:source:deploy`?', ['sf deploy', 'sf project deploy start', 'sf org deploy', 'sf push'], 1, 'Commands are now grouped under topics such as project, org and data.'],
        ['Safest place to use Deploy on Save?', ['Production', 'Shared UAT sandbox', 'Your personal scratch/dev org', 'Any org'], 2, 'Deploy on Save can surprise teammates — personal orgs only.']
      ],
      lab: {
        title: 'Set up VS Code + CLI and connect your orgs',
        goal: 'Finish with VS Code open on a DX project, Extension Pack installed, and <code>sf org list</code> showing acme-dev + acme-prod connected.',
        steps: [
          'Install/verify Node LTS + Salesforce CLI: <code>sf --version</code> shows sf/2.x. Run <code>sf update stable</code>.',
          'In VS Code: install <b>Salesforce Extension Pack</b> (Ctrl+Shift+X), install JDK 21+ if prompted for Apex, restart VS Code.',
          '<b>Recommended:</b> open the course folder <code>acme-salesforce/</code>. Alternative practice: <code>sf project generate --name MyProject</code> and open that folder.',
          'Open <code>sfdx-project.json</code> and find <code>sourceApiVersion</code> (Acme sample uses 62.0; your generated project may use newer).',
          'Authorize: <code>sf org login web --alias acme-dev --set-default</code> and a second org as <code>acme-prod</code> (set Dev Hub there if you will create scratch orgs).',
          'Run <code>sf org list</code> and take a screenshot (hide tokens/usernames you do not want to share).',
          'Deploy Acme to Dev only: <code>sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30</code>, then <code>sf org assign permset --name Project_User --target-org acme-dev</code>.',
          'Open the app: <code>sf org open --path /lightning/app/c__Acme_Projects --target-org acme-dev</code>.',
          ['Practice: make the Initiative object, a Start Date field and an Apex class with commands (walkthrough 8 and 9).', 'sf project generate --name initiative-tracker\ncd initiative-tracker\nsf config set target-org=acme-dev\nsf schema generate sobject --label "Initiative"\nsf schema generate field --label "Start Date" --object force-app/main/default/objects/Initiative__c\nsf apex generate class --name InitiativeService --output-dir force-app/main/default/classes'],
          ['Deploy them to acme-dev.', 'sf project deploy start --source-dir force-app --target-org acme-dev'],
          'In acme-dev, open <b>Setup → Object Manager → Initiative</b> and find the Start Date field. Then open <b>Setup → Apex Classes</b> and find InitiativeService.',
          'Go further on the <a href="#generate">Generate with the CLI</a> page: add a tab, permission set, test class, trigger and component, then deploy and run the tests.',
          ['Retrieve the object and the class back into your files.', 'sf project retrieve start --metadata CustomObject:Initiative__c --target-org acme-dev\nsf project retrieve start --metadata ApexClass:InitiativeService --target-org acme-dev'],
          ['Practice the everyday org commands (walkthrough 11). Find two things: how many API calls are left today (<b>DailyApiRequests</b>), and whether InitiativeService is in the class list.', 'sf org list --all\nsf org display --target-org acme-dev\nsf org list limits --target-org acme-dev\nsf org list metadata --metadata-type ApexClass --target-org acme-dev']
        ],
        verify: '<code>sf org list</code> shows both aliases as Connected, VS Code status bar shows acme-dev, and App Launcher shows <b>Acme Projects</b>. The Initiative object, its Start Date field and InitiativeService are in acme-dev, and the retrieve says <b>Succeeded</b>.',
        challenge: 'Try Command Palette → SFDX: Authorize an Org, SFDX: Open Default Org, and right-click Deploy/Retrieve on one file in your Dev org.'
      },
      teach: [
        'Check setup before class — corporate laptop CLI/JDK issues eat time.',
        'Project the Extension Pack + project-structure photos; learners copy the folder shape on paper.',
        'Say aliases out loud before every deploy: “Target is acme-dev, not prod.”'
      ]
    },
    {
      id: 'retrieving-metadata-components-manifests-source-tracking',
      t: 'Retrieving Metadata: Components, Manifests & Source Tracking',
      mins: 90, level: 'Intermediate', tags: ['retrieve', 'package.xml', 'source-tracking'],
      obj: ['Retrieve specific components, folders or manifests', 'Generate a package.xml from an org', 'Understand source tracking'],
      analogy: {
        icon: '🧾',
        text: 'Retrieving is grocery shopping from your org — and package.xml is the order bill from Class 1. You can grab one item ("just the Account Rating field"), use a shopping list / bill (package.xml), or, with source tracking, have the shop remember what changed since your last visit and bag only that. Only billed items go in the packet.',
        hinglish: 'package.xml = order bill. List lo unna components matrame retrieve/deploy avutayi — extra dishes porapaatuna raavu.'
      },
      diagram: `
flowchart LR
  ORG["☁️ acme-dev"] -- "--metadata CustomObject:Project__c" --> LOCAL["📁 force-app"]
  ORG -- "--manifest manifest/package.xml" --> LOCAL
  ORG -- "source tracking<br/>(only changes)" --> LOCAL
  ORG -- "manifest generate --from-org" --> PKG["📝 package.xml"]`,
      images: [
        {
          title: 'Reminder — package.xml is the order bill',
          text: 'Same Class 1 poster: only listed components are retrieved or deployed. Write the bill carefully before you call the rider (CLI).',
          src: 'assets/images/package-xml-bill.svg',
          alt: 'package.xml compared to a food order bill',
          caption: 'Ye components deploy/retrieve avutayo ee list cheptundi.'
        }
      ],
      walkthrough: [
        {
          title: '1 · Preview before you retrieve',
          text: 'A retrieve overwrites your local files. Preview shows what would come down, and any conflicts, without changing anything. It works in scratch orgs and in sandboxes with source tracking turned on.<br><b>Roman Telugu:</b> Retrieve cheste local files overwrite avutayi. Anduke mundu preview chudandi.',
          code: `sf project retrieve preview --target-org acme-scratch

# Happy with the list? Now bring it down
sf project retrieve start --target-org acme-scratch`,
          tip: 'A <b>conflict</b> in the list means the same item changed in the org and on your laptop.',
          warn: 'A free Developer Edition org such as <code>acme-dev</code> has no source tracking, so preview fails there with <code>NonSourceTrackedOrgError</code>. Use step 2 for those orgs.'
        },
        {
          title: '2 · No source tracking? Let Git show you the changes',
          text: 'Commit first, then retrieve. Git compares the org’s version with your last commit, so you can keep or undo each file.',
          code: `# 1) Start clean: commit your own work first
git status

# 2) Retrieve what you want to check
sf project retrieve start --metadata CustomObject:Project__c --target-org acme-dev

# 3) What is different in the org?
git diff --stat
git diff

# 4) Keep it (commit), or undo one file
git restore force-app/main/default/objects/Project__c/Project__c.object-meta.xml`,
          warn: 'If you skip step 1, your uncommitted work can be overwritten. Git cannot bring back what was never committed.'
        },
        {
          title: '3 · Retrieve everything from an org with one script',
          text: 'Useful for a backup, or the first time an old org goes into Git. The script makes a separate project, writes a manifest of everything in the org, retrieves it, and commits only if something changed. Save it in a folder that is <b>not</b> a Git repo, for example Documents.',
          code: { title: 'retrieve-all.sh (Mac, Linux, Git Bash)', src: `
#!/usr/bin/env bash
set -euo pipefail
ORG=\${1:-acme-dev}
FOLDER=\${2:-org-backup}

[ -f "$FOLDER/sfdx-project.json" ] || sf project generate --name "$FOLDER"
cd "$FOLDER"
[ -d .git ] || git init -b main

echo "1/3 Listing everything in $ORG"
sf project generate manifest --from-org "$ORG" --output-dir manifest --name full-org.xml

echo "2/3 Retrieving (this can take several minutes)"
sf project retrieve start --manifest manifest/full-org.xml --target-org "$ORG" --wait 60

echo "3/3 Saving to Git"
git add .
if git diff --cached --quiet; then
  echo "Nothing changed since the last backup"
else
  git commit -m "Backup of $ORG on $(date +%F)"
fi` },
          tip: 'Run it: <code>bash retrieve-all.sh acme-dev</code>. After the first run, each new commit shows exactly what changed in the org since the last one.'
        },
        {
          title: '4 · The same script for Windows PowerShell',
          text: 'PowerShell does not stop when <code>sf</code> fails, so the script checks <code>$LASTEXITCODE</code> after each important command.',
          code: { title: 'retrieve-all.ps1', src: `
param([string]$Org = "acme-dev", [string]$Folder = "org-backup")

function Stop-IfFailed($Step) {
  if ($LASTEXITCODE -ne 0) { Write-Host "Failed: $Step"; exit 1 }
}

if (-not (Test-Path "$Folder/sfdx-project.json")) {
  sf project generate --name $Folder
  Stop-IfFailed "create project"
}
Push-Location $Folder
try {
  if (-not (Test-Path .git)) { git init -b main }

  Write-Host "1/3 Listing everything in $Org"
  sf project generate manifest --from-org $Org --output-dir manifest --name full-org.xml
  Stop-IfFailed "manifest"

  Write-Host "2/3 Retrieving (this can take several minutes)"
  sf project retrieve start --manifest manifest/full-org.xml --target-org $Org --wait 60
  Stop-IfFailed "retrieve"

  Write-Host "3/3 Saving to Git"
  git add .
  git diff --cached --quiet
  if ($LASTEXITCODE -eq 0) {
    Write-Host "Nothing changed since the last backup"
  } else {
    git commit -m "Backup of $Org on $(Get-Date -Format yyyy-MM-dd)"
    Stop-IfFailed "commit"
  }
} finally { Pop-Location }` },
          tip: 'Run it: <code>powershell -ExecutionPolicy Bypass -File retrieve-all.ps1 -Org acme-dev</code>',
          warn: 'One retrieve can hold at most 10,000 files. For a big org, leave types out by adding <code>--excluded-metadata Report --excluded-metadata Dashboard</code> to the manifest command, and retrieve those separately. This is a backup of metadata only: records are not included.'
        }
      ],
      concepts: [
        ['package.xml = order bill', 'The manifest lists exactly which components travel. No accidental extra dishes.'],
        ['Retrieve by metadata', '<code>--metadata ApexClass:AccountService</code>. Wildcards work: <code>--metadata "CustomField:Project__c.*"</code>.'],
        ['Retrieve by manifest', 'Repeatable and reviewable, and ideal for onboarding an existing org into Git.'],
        ['Source tracking', 'Available in scratch orgs and in sandboxes with tracking enabled. <code>sf project retrieve preview</code> shows changes before you retrieve them.'],
        ['Onboarding an existing org', 'Generate a manifest from the org, prune it, retrieve, then commit in logical chunks.']
      ],
      code: [{ title: 'Retrieve commands', src: `
sf project retrieve start --metadata CustomObject:Project__c --target-org acme-dev
sf project retrieve start --metadata "ApexClass:*" "LightningComponentBundle:*"
sf project manifest generate --from-org acme-dev --output-dir manifest --name full-package.xml
sf project retrieve start --manifest manifest/package.xml
sf project retrieve preview          # source-tracked orgs
sf project retrieve start            # retrieve tracked changes` }],
      pitfall: 'Retrieving with a wildcard on Profiles pulls in permissions for everything in the org, which bloats your repo.',
      quiz: [
        ['Which flag retrieves using a package.xml?', ['--metadata', '--manifest', '--source-dir', '--package'], 1, '--manifest points to a package.xml file.'],
        ['Source tracking is available in…', ['All orgs incl. production', 'Scratch orgs & tracking-enabled sandboxes', 'Only production', 'Only Full sandboxes'], 1, 'Production does not support source tracking.']
      ],
      lab: {
        title: 'Bring Project__c into Git',
        goal: 'Retrieve the metadata you built on Day 10 and commit it.',
        steps: [
          'Retrieve <code>CustomObject:Project__c</code> and <code>PermissionSet:Project_User</code>.',
          'Inspect the decomposed folder structure in VS Code.',
          ['Create <code>manifest/package.xml</code> that lists them, then retrieve again using the manifest.', `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types><members>Project__c</members><name>CustomObject</name></types>
    <types><members>Project_User</members><name>PermissionSet</name></types>
    <version>62.0</version>
</Package>`],
          'Generate a full manifest from the org with <code>manifest generate --from-org</code> and note how many types it contains.',
          'Commit the metadata on <code>feature/PROJ-10-project-object</code> and open a PR.',
          ['Extra: in acme-dev, edit the description of the Project object in Setup. Retrieve it and read what changed in Git (walkthrough 2).', 'sf project retrieve start --metadata CustomObject:Project__c --target-org acme-dev\ngit diff'],
          ['Extra: outside this project, save <code>retrieve-all.sh</code> or <code>retrieve-all.ps1</code> (walkthrough 3 and 4) and run it twice. The second run should say nothing changed, or commit only what did.', '# Mac, Linux, Git Bash\nbash retrieve-all.sh acme-dev\n\n# Windows PowerShell\npowershell -ExecutionPolicy Bypass -File retrieve-all.ps1 -Org acme-dev']
        ],
        verify: 'The PR shows Project__c files in source format.',
        challenge: 'Enable source tracking on a Developer sandbox (Setup → Dev Hub → Enable Source Tracking in Developer and Developer Pro Sandboxes) and try <code>retrieve preview</code>.'
      },
      recap: {
        remember: [
          ['package.xml = order bill', 'Only listed members are retrieved/deployed.'],
          ['--manifest vs --metadata', 'Bill file vs naming one dish at the counter.'],
          ['Version matters', 'Match API version in the bill to your project.']
        ],
        interview: [
          'What is package.xml?',
          'When would you use --manifest instead of --metadata?',
          'Why can a wildcard retrieve of Profiles hurt your repo?'
        ],
        next: 'Validate and deploy — pre-flight checklist before takeoff'
      },
      teach: [
        'Remind learners that the <code>version</code> in package.xml should match the API version.',
        'Re-show the Class 1 order-bill poster for 60 seconds before the first retrieve command.'
      ]
    },
    {
      id: 'deploying-test-levels-validation-quick-deploy',
      t: 'Deploying: Test Levels, Validation & Quick Deploy',
      mins: 120, level: 'Intermediate', tags: ['deploy', 'validate', 'quick-deploy', 'test-level'],
      obj: ['Deploy with the correct test level', 'Validate (check-only) and quick deploy', 'Read deploy reports and errors'],
      analogy: { icon: '✈️', text: 'Validation is the pre-flight checklist: the pilot checks everything without taking off. Quick deploy is taking off right after a successful check, because you do not need to repeat it. Test levels decide how many checks to run: a few critical ones (RunSpecifiedTests) or every single one (RunLocalTests).' },
      diagram: `
flowchart TB
  A["📦 Deploy package"] --> V{"validate?"}
  V -- "sf project deploy validate" --> T["🧪 Run tests<br/>no changes saved"]
  T --> OK{"Passed & ≥75% coverage?"}
  OK -- yes --> JOB["🆔 Job ID (valid 10 days)"]
  JOB -- "sf project deploy quick" --> PROD["🚀 Production in minutes"]
  OK -- no --> FIX["🔧 Fix & retry"]
  V -- "sf project deploy start" --> FULL["Deploy + tests in one go"]`,
      walkthrough: [
        {
          title: 'After the deploy · Give people access',
          text: 'A new object or field is often invisible after a successful deploy, because nobody has permission to see it yet. Deploy the permission set, then assign it.<br><b>Roman Telugu:</b> Deploy ayindi kaani kanipinchatledu? Permission set assign cheyyandi.',
          code: `# To yourself (the user logged in as acme-dev)
sf org assign permset --name Project_User --target-org acme-dev

# To another user in the same org (use their username)
sf org assign permset --name Project_User --on-behalf-of maya@acme.com.dev --target-org acme-dev

# Two permission sets at once (Project_Admin is an example name)
sf org assign permset --name Project_User --name Project_Admin --target-org acme-dev

# Some features need a permission set license first. See which ones your org has, then assign one
sf data query --query "SELECT DeveloperName, TotalLicenses, UsedLicenses FROM PermissionSetLicense" --target-org acme-dev
sf org assign permsetlicense --name <DeveloperName> --target-org acme-dev`,
          tip: 'Use the API name (<code>Project_User</code>), not the label you see in Setup.'
        },
        {
          title: 'Check who has the permission set',
          text: 'Ask the org instead of guessing. This lists every user who has Project_User.',
          code: `sf data query --query "SELECT Assignee.Username, PermissionSet.Name FROM PermissionSetAssignment WHERE PermissionSet.Name = 'Project_User'" --target-org acme-dev`,
          tip: 'Who has a permission set is data, not metadata, so a deploy never does it for you. Put the assign command in your script or pipeline, after the deploy step.'
        }
      ],
      concepts: [
        ['Test levels', '<code>NoTestRun</code> (not allowed in production for Apex), <code>RunSpecifiedTests</code>, <code>RunLocalTests</code> (the production default) and <code>RunAllTestsInOrg</code>.'],
        ['RunSpecifiedTests coverage', 'Each Apex class and trigger in the package needs at least 75% coverage from the specified tests. This is stricter per class than RunLocalTests.'],
        ['Validate + quick deploy', 'Validate during the day and quick deploy in the release window. The validation stays valid for 10 days, or until any other Apex deploy happens.'],
        ['Async & reports', 'Use <code>--async</code>, then <code>sf project deploy report --job-id</code>, or <code>resume</code>.']
      ],
      code: [{ title: 'Deploy commands', src: `
sf project deploy start --source-dir force-app --target-org acme-dev
sf project deploy start --manifest manifest/package.xml --test-level RunLocalTests --target-org acme-prod
sf project deploy validate --manifest manifest/package.xml --test-level RunSpecifiedTests \\
   --tests ProjectServiceTest --target-org acme-prod
sf project deploy quick --job-id 0Af... --target-org acme-prod
sf project deploy report --job-id 0Af...
sf project deploy start --source-dir force-app --dry-run   # same as validate` }],
      pitfall: 'Using RunSpecifiedTests with only a "happy path" test. The deploy passes, but you have weak tests in production.',
      quiz: [
        ['How long is a validated deployment eligible for quick deploy?', ['1 hour', '24 hours', '10 days', 'Forever'], 2, 'Up to 10 days, provided no other Apex changes are deployed in the meantime.'],
        ['Default test level for production deploys containing Apex?', ['NoTestRun', 'RunLocalTests', 'RunAllTestsInOrg', 'RunSpecifiedTests'], 1, 'Production defaults to RunLocalTests.']
      ],
      lab: {
        title: 'Deploy Project__c to "Prod" with validation',
        goal: 'Write an Apex service with a test, validate it against acme-prod and quick deploy it.',
        steps: [
          ['Create an Apex class.', 'sf apex generate class --name ProjectService --output-dir force-app/main/default/classes'],
          ['Implement it.', `public with sharing class ProjectService {
    public static void validateBudgets(List<Project__c> projects) {
        for (Project__c p : projects) {
            if (p.Budget__c != null && p.Budget__c < 0) {
                p.Budget__c.addError('Budget cannot be negative');
            }
        }
    }
}`],
          ['Create <code>ProjectServiceTest</code>.', `@IsTest
private class ProjectServiceTest {
    @IsTest static void rejectsNegativeBudget() {
        Project__c p = new Project__c(Name = 'Test', Budget__c = -5);
        ProjectService.validateBudgets(new List<Project__c>{ p });
        System.assert(p.hasErrors(), 'Expected an error');
    }
}`],
          'Deploy to acme-dev and run the test there.',
          'Validate against acme-prod with RunSpecifiedTests, and note the Job ID.',
          'Quick deploy using the Job ID, then check Setup → Deployment Status in acme-prod.',
          ['Extra: assign Project_User in acme-dev, then prove it with a query.', 'sf org assign permset --name Project_User --target-org acme-dev\nsf data query --query "SELECT Assignee.Username, PermissionSet.Name FROM PermissionSetAssignment WHERE PermissionSet.Name = \'Project_User\'" --target-org acme-dev']
        ],
        verify: 'Deployment Status in acme-prod shows a validation and a quick deploy that both succeeded.',
        challenge: 'Make the validation fail deliberately (remove the test) and read the coverage error.'
      },
      teach: ['Show the Deployment Status page side by side with CLI output.', 'Explain why quick deploy matters for release nights: it saves the 1–3 hours that tests can take in big orgs.']
    },
    {
      id: 'manifest-deployments-destructive-changes',
      t: 'Manifest Deployments & Destructive Changes',
      mins: 90, level: 'Intermediate', tags: ['destructive-changes', 'package.xml', 'delete'],
      obj: ['Delete metadata with destructiveChanges (pre and post)', 'Build release manifests', 'Compare a CLI deploy against the Day 11 change set'],
      analogy: { icon: '🗑️', text: 'A normal deploy says "add or update these things". Destructive changes are a removal list: "take these things out". Pre-destructive removes things before the new things arrive, like clearing a shelf before restocking. Post-destructive removes them after, like taking away old signs once new ones are up.' },
      diagram: `
flowchart LR
  PRE["🗑️ destructiveChangesPre.xml<br/>delete first"] --> DEP["📦 package.xml<br/>add / update"] --> POST["🗑️ destructiveChangesPost.xml<br/>delete after"]`,
      walkthrough: [
        {
          title: 'String replacement 1 · The problem it solves',
          text: 'Some values must differ per org: a support email, a banner text, an endpoint URL. Editing the file before every deploy is slow and easy to get wrong. Instead, keep a <b>placeholder</b> in Git and let the CLI swap in the right value while it deploys. Your file on disk does not change.<br><b>Roman Telugu:</b> Ade recipe, prati kitchen ki veru label. Git lo placeholder untundi; deploy chesetappudu CLI correct value pedutundi.',
          diagram: `
flowchart LR
  GIT["📁 Git<br/>placeholder"] --> CLI["⌨️ sf project deploy start<br/>replaces while deploying"]
  CLI -- "dev values" --> DEV["🧪 acme-dev"]
  CLI -- "prod values" --> PROD["🌍 acme-prod"]`
        },
        {
          title: 'String replacement 2 · Make a small project with placeholders',
          text: 'Use a new project for this, so the Acme project keeps deploying without extra settings. Run <code>sf project generate --name replace-demo</code>, then <code>cd replace-demo</code>, and create this labels file.',
          code: { title: 'force-app/main/default/labels/CustomLabels.labels-meta.xml', src: `
<?xml version="1.0" encoding="UTF-8"?>
<CustomLabels xmlns="http://soap.sforce.com/2006/04/metadata">
    <labels>
        <fullName>Support_Email</fullName>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Support Email</shortDescription>
        <value>__SUPPORT_EMAIL__</value>
    </labels>
    <labels>
        <fullName>Banner_Text</fullName>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Banner Text</shortDescription>
        <value>__BANNER_TEXT__</value>
    </labels>
</CustomLabels>` },
          tip: 'The two underscores on each side are only a habit. They make the placeholder easy to find and hard to match by accident.'
        },
        {
          title: 'String replacement 3 · Tell the CLI what to replace',
          text: 'Add <code>replacements</code> to <code>sfdx-project.json</code>. The first rule takes the value from an environment variable. The other two take it from a file, and <code>replaceWhenEnv</code> decides which file. Create those files too: <code>config/values/banner-dev.txt</code> with the text <code>Acme DEV - test data only</code>, and <code>config/values/banner-prod.txt</code> with <code>Acme Projects</code>.',
          code: { title: 'sfdx-project.json', src: `
{
  "packageDirectories": [{ "path": "force-app", "default": true }],
  "sourceApiVersion": "62.0",
  "replacements": [
    {
      "filename": "force-app/main/default/labels/CustomLabels.labels-meta.xml",
      "stringToReplace": "__SUPPORT_EMAIL__",
      "replaceWithEnv": "SUPPORT_EMAIL"
    },
    {
      "filename": "force-app/main/default/labels/CustomLabels.labels-meta.xml",
      "stringToReplace": "__BANNER_TEXT__",
      "replaceWithFile": "config/values/banner-dev.txt",
      "replaceWhenEnv": [{ "env": "DEPLOY_ENV", "value": "dev" }]
    },
    {
      "filename": "force-app/main/default/labels/CustomLabels.labels-meta.xml",
      "stringToReplace": "__BANNER_TEXT__",
      "replaceWithFile": "config/values/banner-prod.txt",
      "replaceWhenEnv": [{ "env": "DEPLOY_ENV", "value": "prod" }]
    }
  ]
}` },
          tip: 'To cover many files, use <code>glob</code> instead of <code>filename</code>. To match a pattern instead of fixed text, use <code>regexToReplace</code> instead of <code>stringToReplace</code>.'
        },
        {
          title: 'String replacement 4 · Preview the result on your laptop',
          text: 'You can see the final file without any org. Setting <code>SF_APPLY_REPLACEMENTS_ON_CONVERT</code> makes the convert command do the same swap that a deploy does.',
          code: `# Git Bash, Mac, Linux
export SUPPORT_EMAIL="dev-support@acme.example" DEPLOY_ENV="dev"
SF_APPLY_REPLACEMENTS_ON_CONVERT=true sf project convert source --output-dir preview-dev
cat preview-dev/labels/CustomLabels.labels

# Windows PowerShell
$env:SUPPORT_EMAIL = "dev-support@acme.example"; $env:DEPLOY_ENV = "dev"
$env:SF_APPLY_REPLACEMENTS_ON_CONVERT = "true"
sf project convert source --output-dir preview-dev
Get-Content preview-dev/labels/CustomLabels.labels`,
          tip: 'Forgot <code>SUPPORT_EMAIL</code>? The CLI stops and tells you it is “not set in your environment”. That is good: a half-filled file never reaches the org.',
          warn: 'A missing or misspelled <code>DEPLOY_ENV</code> gives <b>no</b> error. No rule matches, so the label keeps the text <code>__BANNER_TEXT__</code>. This is why you preview first.'
        },
        {
          title: 'String replacement 5 · Same code, two orgs',
          text: 'Now deploy. Only the variables change between orgs. The files in Git stay the same.',
          code: `# Git Bash, Mac, Linux
SUPPORT_EMAIL="dev-support@acme.example" DEPLOY_ENV=dev sf project deploy start --source-dir force-app --target-org acme-dev
SUPPORT_EMAIL="prod-support@acme.example" DEPLOY_ENV=prod sf project deploy start --source-dir force-app --target-org acme-prod

# Windows PowerShell
$env:SUPPORT_EMAIL = "dev-support@acme.example"; $env:DEPLOY_ENV = "dev"
sf project deploy start --source-dir force-app --target-org acme-dev
$env:SUPPORT_EMAIL = "prod-support@acme.example"; $env:DEPLOY_ENV = "prod"
sf project deploy start --source-dir force-app --target-org acme-prod`,
          tip: 'Check it: <b>Setup → Custom Labels → Support_Email</b> shows a different value in each org.',
          warn: 'Two traps. (1) Retrieving the file later brings the <b>real value</b> back and overwrites your placeholder: read <code>git diff</code> and restore it. (2) Do not put passwords or keys in labels this way, because people in the org can read labels. Use Named Credentials for secrets.'
        },
        {
          title: 'String replacement 6 · In a pipeline',
          text: 'In CI, give each environment its own variables. The same job then deploys the right values everywhere. This is one step of a GitHub Actions file (Module 5 explains the rest).',
          code: { title: 'One step in a GitHub Actions workflow', src: `
- name: Deploy
  env:
    SUPPORT_EMAIL: \${{ vars.SUPPORT_EMAIL }}
    DEPLOY_ENV: prod
  run: sf project deploy start --source-dir force-app --target-org acme-prod` }
        }
      ],
      concepts: [
        ['When to use pre vs post', 'Use <b>Pre</b> when the new version conflicts with the old component (for example, deleting a field that a replacement depends on being gone). Use <b>Post</b> when you remove references first and then delete, which is the most common case (for example, removing a field after updating the Apex that used it).'],
        ['CLI flags', '<code>--pre-destructive-changes</code> and <code>--post-destructive-changes</code> alongside <code>--manifest</code>. You can also use <code>sf project delete source</code>.'],
        ['Purge on delete', '<code>--purge-on-delete</code> skips the recycle bin in sandboxes and Developer orgs.'],
        ['Release manifest', 'Each release has its own reviewed package.xml stored in Git (e.g., <code>releases/2026.11/package.xml</code>).']
      ],
      code: [{ title: 'Delete a field after removing its reference', src: `
# destructiveChangesPost.xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types><members>Project__c.Legacy_Code__c</members><name>CustomField</name></types>
    <version>62.0</version>
</Package>

sf project deploy start --manifest manifest/package.xml \\
  --post-destructive-changes manifest/destructiveChangesPost.xml \\
  --target-org acme-prod --test-level RunLocalTests` }],
      quiz: [
        ['You need to delete a field still referenced by Apex that you are updating in the same deploy. Which file?', ['destructiveChangesPre', 'destructiveChangesPost', 'package.xml', '.forceignore'], 1, 'Post runs after the Apex update removes the reference.'],
        ['Can change sets delete components?', ['Yes', 'No'], 1, 'Only the Metadata API, CLI or tools built on them can delete components.']
      ],
      lab: {
        title: 'Add, then remove a field via CLI',
        goal: 'Deploy a field, use it in Apex, then remove both safely.',
        steps: [
          'Create <code>Legacy_Code__c</code> (Text) on Project__c in acme-dev, retrieve it, reference it in ProjectService, and deploy to acme-prod.',
          'Remove the reference from Apex.',
          'Create <code>destructiveChangesPost.xml</code> that lists the field.',
          'Validate, then deploy to acme-prod with the post-destructive manifest.',
          'Time the whole flow and compare it with your Day 11 change set timing.',
          ['Extra: try string replacement in a separate project. Create the labels file, the two banner files and the <code>replacements</code> settings from the walkthrough.', 'sf project generate --name replace-demo\ncd replace-demo'],
          ['Extra: preview the result for dev. Change the two variables and preview again into <code>preview-prod</code>. The two outputs should differ, and your own labels file should still show the placeholders.', '# Git Bash, Mac, Linux (the PowerShell version is in the walkthrough)\nexport SUPPORT_EMAIL="dev-support@acme.example" DEPLOY_ENV="dev"\nSF_APPLY_REPLACEMENTS_ON_CONVERT=true sf project convert source --output-dir preview-dev\ncat preview-dev/labels/CustomLabels.labels'],
          ['Extra: set the variables back to the dev values, deploy to acme-dev, then open <b>Setup → Custom Labels</b> and check both values.', 'sf project deploy start --source-dir force-app --target-org acme-dev']
        ],
        verify: 'The field is gone from acme-prod (check the Object Manager and Deleted Fields).',
        challenge: 'Try the same with pre-destructive and explain the error you get.'
      },
      teach: ['Write the Day 11 vs Day 25 times on the board. The comparison is a strong motivator.']
    },
    {
      id: 'scratch-orgs-dev-hub',
      t: 'Scratch Orgs & Dev Hub',
      mins: 120, level: 'Intermediate', tags: ['scratch-org', 'dev-hub', 'source-tracking'],
      obj: ['Create scratch orgs from a definition file', 'Use source tracking to push and pull changes', 'Script a one-command developer setup'],
      analogy: { icon: '🧫', text: 'A scratch org is a fresh Petri dish in a lab. Every experiment starts on a clean, identical dish made from the same recipe (the definition file). When you are done, you throw it away and start the next one fresh, so nothing left over from yesterday spoils today\'s results.' },
      diagram: `
flowchart LR
  HUB["🏛️ Dev Hub<br/>(acme-prod)"] -- "org create scratch" --> SO["🧫 Scratch org<br/>7–30 days"]
  DEF["📄 project-scratch-def.json"] --> SO
  REPO["📁 Git source"] -- "deploy start (tracked)" --> SO
  SO -- "retrieve start (tracked)" --> REPO
  SO -- "org delete scratch" --> BIN["🗑️"]`,
      walkthrough: [
        {
          title: '1 · Connect your Dev Hub',
          text: 'Turn it on once in acme-prod: <b>Setup → Dev Hub → Enable Dev Hub</b>. You cannot turn it off later, but it does not change your data. Then log in and make it the default hub.',
          code: `sf org login web --alias acme-prod --set-default-dev-hub
sf org list

# How many scratch orgs may I still create?
sf org list limits --target-org acme-prod`,
          tip: 'In the limits list, read <b>ActiveScratchOrgs</b> (how many can exist at once) and <b>DailyScratchOrgs</b> (how many you can create per day).'
        },
        {
          title: '2 · Create a scratch org without waiting',
          text: 'Creating one takes a few minutes. With <code>--async</code> you get a job ID and your terminal back. Come back later with <code>resume</code>.<br><b>Roman Telugu:</b> Order petti vere pani chesukondi. Tarvata <code>resume</code> tho status chudandi.',
          code: `sf org create scratch --definition-file config/project-scratch-def.json --alias acme-scratch --duration-days 7 --set-default --target-dev-hub acme-prod --async

# Later: continue the last one you started
sf org resume scratch --use-most-recent --wait 10`
        },
        {
          title: '3 · Use it every day',
          text: 'Scratch orgs track changes, so deploy and retrieve need no file names: they send or bring only what changed.',
          code: `# Laptop to org, changes only
sf project deploy start --target-org acme-scratch

# Work in the browser
sf org open --target-org acme-scratch

# What did I change there? Then bring it to the laptop
sf project retrieve preview --target-org acme-scratch
sf project retrieve start --target-org acme-scratch

# Need a password, for example to log in on a phone?
sf org generate password --target-org acme-scratch
sf org display user --target-org acme-scratch`,
          warn: 'A scratch org disappears on its expiry date with everything in it. Retrieve and commit your work every day.'
        },
        {
          title: '4 · Delete it, or let one script do everything',
          text: 'Delete scratch orgs you no longer need, to free a place in your limit. The Acme project already has the full setup in one script.',
          code: `sf org delete scratch --target-org acme-scratch --no-prompt

# Mac, Linux, Git Bash
bash scripts/setup-scratch.sh

# Windows PowerShell
powershell -ExecutionPolicy Bypass -File scripts/setup-scratch.ps1`
        }
      ],
      concepts: [
        ['Definition file', 'Sets the edition, features (e.g., <code>Communities</code>, <code>PersonAccounts</code>) and settings (e.g., <code>lightningExperienceSettings</code>).'],
        ['Limits', 'Active and daily scratch org limits depend on your Dev Hub edition. Delete orgs you no longer need.'],
        ['Scratch org snapshots & org shapes', 'Snapshots capture a configured org for fast re-creation. Org shape copies the features and settings of an existing org.'],
        ['Setup script', 'A single command that creates the org, deploys source, assigns permission sets and imports data. Onboarding drops from days to minutes.']
      ],
      code: [
        { title: 'config/project-scratch-def.json', src: `
{
  "orgName": "Acme Dev",
  "edition": "Developer",
  "features": ["EnableSetPasswordInApi"],
  "settings": {
    "lightningExperienceSettings": { "enableS1DesktopEnabled": true },
    "mobileSettings": { "enableS1EncryptedStoragePref2": false }
  }
}` },
        { title: 'scripts/setup-scratch.sh', src: `
#!/usr/bin/env bash
set -euo pipefail
ALIAS=\${1:-acme-scratch}
sf org create scratch --definition-file config/project-scratch-def.json \\
  --alias "$ALIAS" --duration-days 7 --set-default --target-dev-hub acme-prod
sf project deploy start --target-org "$ALIAS"
sf org assign permset --name Project_User --target-org "$ALIAS"
sf org open --target-org "$ALIAS"` }
      ],
      quiz: [
        ['Which org creates scratch orgs?', ['Any sandbox', 'The Dev Hub', 'The scratch org itself', 'Trailhead'], 1, 'Dev Hub owns scratch orgs and tracks limits.'],
        ['Maximum scratch org duration?', ['7 days', '30 days', '90 days', 'Unlimited'], 1, '1 to 30 days, with a default of 7.']
      ],
      lab: {
        title: 'One-command developer environment',
        goal: 'Build and run a setup script that creates a working scratch org with your project.',
        steps: [
          'Enable Dev Hub in acme-prod (Setup → Dev Hub).',
          'Create <code>config/project-scratch-def.json</code>.',
          'Create <code>scripts/setup-scratch.sh</code> (or a .ps1 equivalent) and run it.',
          'Create a field in the scratch org by clicks, then run <code>sf project retrieve preview</code> and <code>retrieve start</code>.',
          'Commit, then delete the scratch org with <code>sf org delete scratch</code>.',
          ['Extra: create one more scratch org with <code>--async</code>, finish it with <code>resume</code>, then delete it. Check the scratch org limits before and after.', 'sf org list limits --target-org acme-prod\nsf org create scratch --definition-file config/project-scratch-def.json --alias acme-scratch --duration-days 1 --target-dev-hub acme-prod --async\nsf org resume scratch --use-most-recent --wait 10\nsf org delete scratch --target-org acme-scratch --no-prompt']
        ],
        verify: 'Running the script on a clean machine gives a working org with Project__c and the permission set assigned.',
        challenge: 'Write the PowerShell version for Windows users.'
      },
      teach: ['Show <code>sf org list --all</code> to inspect scratch org limits.']
    },
    {
      id: 'jwt-authentication-for-automation',
      t: 'JWT Authentication for Automation',
      mins: 120, level: 'Advanced', tags: ['jwt', 'connected-app', 'security', 'ci'],
      obj: ['Create a certificate and private key', 'Configure a Connected App or External Client App for the JWT bearer flow', 'Log in headlessly, as a pipeline will'],
      analogy: { icon: '🪪', text: 'A pipeline is a robot and cannot type a password or approve a phone notification. JWT is like giving the robot a tamper-proof employee badge. Salesforce holds the matching badge reader (the certificate) and trusts any request signed by that badge. You can deactivate it at any time without changing anyone\'s password.' },
      diagram: `
sequenceDiagram
  participant P as 🤖 Pipeline
  participant SF as ☁️ Salesforce
  Note over P: Holds server.key (secret)
  P->>P: Build JWT (client id, user, audience) & sign with server.key
  P->>SF: POST /services/oauth2/token (JWT)
  SF->>SF: Verify signature with uploaded server.crt
  SF-->>P: Access token
  P->>SF: sf project deploy ... (uses token)`,
      walkthrough: [
        {
          title: '1 · Create the External Client App for JWT',
          text: 'New Connected Apps are turned off by default since Spring ’26, so make an External Client App. First create <code>server.key</code> and <code>server.crt</code> (commands under Key concepts). Then, in the org you want to log in to:<ol><li><b>Setup → External Client App Manager → New External Client App</b>.</li><li>Name <code>Acme CI</code>, your email, Distribution State <b>Local</b>.</li><li>Open <b>API (Enable OAuth Settings)</b> and tick <b>Enable OAuth</b>. Callback URL: <code>http://localhost:1717/OauthRedirect</code>.</li><li>Scopes: <b>Manage user data via APIs (api)</b> and <b>Perform requests at any time (refresh_token, offline_access)</b>.</li><li>Under Flow Enablement, tick <b>Enable JWT Bearer Flow</b>, upload <code>server.crt</code>, and create the app.</li><li>On the <b>Policies</b> tab, click Edit. Set Permitted Users to <b>Admin approved users are pre-authorized</b>, and add the profile or permission set of your CI user.</li><li>On the <b>Settings</b> tab, under OAuth Settings, open <b>Consumer Key and Secret</b> and copy the <b>Consumer Key</b>. JWT does not need the secret.</li></ol>',
          tip: 'Wait 2–10 minutes before the first login, because a new app needs time to become ready.'
        },
        {
          title: '2 · Log in with JWT and check it',
          text: 'No browser opens. That is the point: a pipeline can do the same.',
          code: `sf org login jwt --client-id <CONSUMER_KEY> --jwt-key-file server.key --username ci.user@acme.com.prod --alias acme-prod-ci --instance-url https://login.salesforce.com
sf org display --target-org acme-prod-ci`
        },
        {
          title: '3 · The other headless way: an SFDX auth URL',
          text: 'You log in once in the browser, then copy that login as one line of text (<code>force://…</code>). Another machine can use the line to log in. You do not create an app or a certificate.<br><b>Roman Telugu:</b> Auth URL ante inti duplicate key laantidi. Adi evari daggara unte vaallu lopaliki raagalaru.',
          code: `# 1) Log in normally, once
sf org login web --alias acme-dev

# 2) Save the auth URL to a file. Git Bash, Mac, Linux:
sf org auth show-sfdx-auth-url --target-org acme-dev --json > authFile.json
#    Windows PowerShell:
sf org auth show-sfdx-auth-url --target-org acme-dev --json | Out-File -Encoding ascii authFile.json

# 3) On the other machine: log in with the file
sf org login sfdx-url --sfdx-url-file authFile.json --alias acme-dev-url
sf org display --target-org acme-dev-url

# 4) Delete the file
rm authFile.json`,
          tip: 'The command works only for an org you logged in to with the browser. A JWT login has no refresh token, so it has no auth URL.',
          warn: 'The auth URL contains a refresh token. Anyone who has it can enter the org as you, with no password. Add <code>authFile.json</code> to <code>.gitignore</code>, store the value only in a secret store, and never show it on screen in class. To cancel it, revoke it in <b>Setup → Connected Apps OAuth Usage</b>.'
        },
        {
          title: '4 · Which login should I use?',
          text: '<b>Your laptop:</b> <code>sf org login web</code>. A person clicks Allow.<br><b>A company pipeline:</b> <code>sf org login jwt</code>. Best choice: the key stays in your secret store, and an admin controls which users may use it.<br><b>A small practice pipeline or a demo:</b> <code>sf org login sfdx-url</code>. Quick to set up, but the URL is a full login for one person, and it stops working if that login is revoked.'
        }
      ],
      concepts: [
        ['Web login (Auth URL) vs JWT', '<b>Web login</b> (<code>sf org login web</code>): a human opens a browser — perfect for laptops. <b>JWT</b> (<code>sf org login jwt</code>): a robot signs a token with <code>server.key</code> — required for CI because pipelines cannot click "Allow". (Tracker Week 7.)'],
        ['Pieces you need for JWT', 'A private key (<code>server.key</code>, which stays secret), a certificate (<code>server.crt</code>, uploaded to the app), the consumer key (client ID) and an integration username.'],
        ['Connected App vs External Client App', 'External Client Apps are the newer model. Connected Apps still work widely — and are still required when the app must create scratch orgs from a Dev Hub. Enable OAuth, upload the cert, scopes <code>api</code>, <code>refresh_token</code>, <code>web</code>.'],
        ['Pre-authorise', 'Set "Admin approved users are pre-authorized" and assign a profile or permission set to the integration user.'],
        ['My Domain / instance URL', 'Prefer My Domain URLs ending in <code>my.salesforce.com</code> (or sandbox My Domain). Set <code>sfdcLoginUrl</code> in <code>sfdx-project.json</code> or pass <code>--instance-url</code>.'],
        ['Least privilege', 'Use a dedicated integration user per environment with only the permissions it needs to deploy.'],
        ['When JWT will not work', 'High-assurance / stepped-up auth that forces interactive verification blocks headless JWT — plan an exception process.']
      ],
      links: [
        ['Authorize an Org Using the JWT Flow (DX Guide)', 'https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-jwt-flow.html'],
        ['Help: OAuth JWT bearer flow', 'https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_jwt_flow.htm&type=5'],
        ['Authorize an org: web login', 'https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_web_flow.htm']
      ],
      code: [{ title: 'Create the key & log in', src: `
openssl genrsa -out server.key 2048
openssl req -new -key server.key -out server.csr -subj "/CN=acme-ci"
openssl x509 -req -sha256 -days 365 -in server.csr -signkey server.key -out server.crt

sf org login jwt --client-id <CONSUMER_KEY> --jwt-key-file server.key \\
  --username ci.user@acme.com.prod --alias acme-prod-ci \\
  --instance-url https://login.salesforce.com      # test.salesforce.com for sandboxes` }],
      pitfall: 'Committing server.key to Git. Add <code>*.key</code> to .gitignore NOW. If a key leaks, replace the certificate immediately.',
      quiz: [
        ['Which file is uploaded to Salesforce?', ['server.key', 'server.crt', 'server.csr', '.env'], 1, 'The certificate (public part) is uploaded. The key never leaves your secret store.'],
        ['Instance URL for a sandbox JWT login?', ['login.salesforce.com', 'test.salesforce.com (or My Domain)', 'dev.azure.com', 'github.com'], 1, 'Use test.salesforce.com or the sandbox My Domain URL.']
      ],
      lab: {
        title: 'Headless login to acme-prod',
        goal: 'Authenticate with JWT, exactly as CI will from Day 39 onward.',
        steps: [
          'Generate server.key and server.crt with OpenSSL (outside your repo folder).',
          'Create the app as an <b>External Client App</b> (walkthrough 1 shows every click). In an older org you can still use Setup → App Manager → New Connected App. Enable OAuth with callback <code>http://localhost:1717/OauthRedirect</code>, select "Use digital signatures", upload server.crt and add the scopes.',
          'Manage → Edit Policies: set "Admin approved users are pre-authorized" and add your System Administrator profile (later, a dedicated permission set).',
          'Copy the Consumer Key.',
          'Log out of the web alias, then log in with <code>sf org login jwt</code>.',
          'Run <code>sf org display --target-org acme-prod-ci</code>.',
          ['Extra: log in to acme-dev with an SFDX auth URL (walkthrough 3). Add the file to .gitignore <b>before</b> you create it, and delete it at the end. These commands are for Git Bash, Mac and Linux. In PowerShell, use the <code>Out-File</code> version from the walkthrough, and add the .gitignore line in VS Code.', 'echo "authFile.json" >> .gitignore\nsf org auth show-sfdx-auth-url --target-org acme-dev --json > authFile.json\nsf org login sfdx-url --sfdx-url-file authFile.json --alias acme-dev-url\nsf org display --target-org acme-dev-url\nrm authFile.json']
        ],
        verify: 'JWT login succeeds without a browser popup.',
        challenge: 'Repeat for acme-dev, and base64-encode the key (<code>base64 -w0 server.key</code>) ready for CI secrets.'
      },
      teach: ['This is the number one CI blocker. Allow extra time and troubleshoot "user hasn\'t approved this consumer" together.', 'Common errors: wrong login URL, the app not yet propagated (wait 2–10 minutes), or the user not pre-authorised.']
    },
    {
      id: 'data-management-with-the-cli',
      t: 'Data Management with the CLI',
      mins: 90, level: 'Intermediate', tags: ['data', 'bulk', 'seed', 'soql'],
      obj: ['Query and export data with SOQL', 'Seed scratch orgs with related records using data tree', 'Bulk upsert with external IDs'],
      analogy: { icon: '🧳', text: 'Metadata builds the empty hotel; data are the guests. To test properly, you need realistic guests in the rooms. Data tree commands pack guests together with their family relationships (an Account with its Contacts), so they arrive together in any new hotel (org).' },
      diagram: `
flowchart LR
  SRC["☁️ Source org"] -- "data export tree --plan" --> FILES["📄 JSON files + plan"]
  FILES -- "data import tree --plan" --> SO["🧫 Scratch / QA org"]
  CSV["📊 CSV (10k+ rows)"] -- "data upsert bulk<br/>--external-id" --> QA["🧪 QA org"]`,
      walkthrough: [
        {
          title: '1 · SOQL: ask one object, and save the answer',
          text: 'Use SOQL when you know which object to read. Show the answer on screen, or save it to a CSV that opens in Excel.',
          code: `# On screen
sf data query --query "SELECT Name, Status__c, Budget__c FROM Project__c WHERE Status__c = 'In Progress' ORDER BY Name" --target-org acme-dev

# Into a file
sf data query --query "SELECT Name, Status__c, Budget__c FROM Project__c" --result-format csv --output-file projects-report.csv --target-org acme-dev

# Long query? Save it in a file first, then run the file
sf data query --file queries/open-projects.soql --target-org acme-dev

# Information about code, such as Apex classes, comes from the Tooling API
sf data query --query "SELECT Name, ApiVersion FROM ApexClass ORDER BY Name LIMIT 10" --use-tooling-api --target-org acme-dev`
        },
        {
          title: '2 · SOSL: search for a word in many objects',
          text: 'Use SOSL when you know a word but not where it is. One search looks in several objects.<br><b>Roman Telugu:</b> SOQL = oke shelf lo vetakadam. SOSL = shop antha oka padam tho vetakadam.',
          code: `sf data search --query "FIND {Website} IN ALL FIELDS RETURNING Project__c(Name, Status__c), Account(Name)" --target-org acme-dev

# Only name fields, and any word that starts with Web
sf data search --query "FIND {Web*} IN NAME FIELDS RETURNING Project__c(Name)" --target-org acme-dev`,
          tip: 'New records can take a little while to appear in search. If SOSL finds nothing, check with SOQL first. <code>--result-format csv</code> writes one CSV file per object.'
        },
        {
          title: '3 · Bulk import: many new records from a CSV',
          text: 'Bulk commands are made for thousands of rows, but practise with three. Create this file. The first row holds field API names.',
          code: { title: 'bulk-accounts.csv', src: `
Name,Industry
Bulk Demo 1,Technology
Bulk Demo 2,Retail
Bulk Demo 3,Banking` }
        },
        {
          title: '4 · Run the import',
          text: 'Salesforce works through the file in the background. <code>--wait 10</code> waits up to 10 minutes for the result.',
          code: `sf data import bulk --sobject Account --file bulk-accounts.csv --wait 10 --target-org acme-dev`,
          tip: 'Error about line endings? Look at the bottom right of VS Code: it says <b>LF</b> or <b>CRLF</b>. Add <code>--line-ending LF</code> or <code>--line-ending CRLF</code> to match your file. On Windows the CLI expects CRLF.'
        },
        {
          title: '5 · Bulk export: records out to a CSV',
          text: 'The same idea in the other direction. Use it for a data backup, or to get the Ids you need for an update.',
          code: `sf data export bulk --query "SELECT Id, Name, Industry FROM Account WHERE Name LIKE 'Bulk Demo%'" --output-file bulk-update.csv --result-format csv --wait 10 --target-org acme-dev`
        },
        {
          title: '6 · Bulk update: change many records',
          text: 'Open <code>bulk-update.csv</code>, change the Industry values (for example, all to <code>Energy</code>), and save. The <b>Id</b> column tells Salesforce which record each row belongs to.',
          code: `sf data update bulk --sobject Account --file bulk-update.csv --wait 10 --target-org acme-dev

# Check the result
sf data query --query "SELECT Name, Industry FROM Account WHERE Name LIKE 'Bulk Demo%'" --target-org acme-dev`
        },
        {
          title: '7 · Bulk delete: export the Ids, check, then delete',
          text: 'The delete file must have only one column: <code>Id</code>. Run the export, then open the file and count the rows. Only then run the delete.',
          code: `sf data export bulk --query "SELECT Id FROM Account WHERE Name LIKE 'Bulk Demo%'" --output-file bulk-ids.csv --result-format csv --wait 10 --target-org acme-dev

# STOP: open bulk-ids.csv. Are there exactly 3 rows?
sf data delete bulk --sobject Account --file bulk-ids.csv --wait 10 --target-org acme-dev`,
          warn: 'Deleted records go to the Recycle Bin, so you can restore them for 15 days. <code>--hard-delete</code> skips the bin, and there is no undo. Read the org alias out loud before any bulk delete.'
        },
        {
          title: '8 · Which data command should I use?',
          text: '<b>Look at data:</b> <code>data query</code> or <code>data search</code>.<br><b>One record:</b> <code>data create record</code>, <code>data update record</code>, <code>data delete record</code>.<br><b>A few related records for tests, kept in Git:</b> <code>data export tree</code> and <code>data import tree</code>.<br><b>Many new records:</b> <code>data import bulk</code>.<br><b>Many records, some already there:</b> <code>data upsert bulk</code> with an external ID, so running it twice makes no duplicates.'
        }
      ],
      concepts: [
        ['data query', 'Ad-hoc SOQL, output as human-readable, CSV or JSON.'],
        ['data tree', 'Exports or imports up to about 200 records per file, preserving relationships with reference IDs. Ideal for seed data in Git.'],
        ['Bulk API 2.0', '<code>sf data upsert bulk</code> handles large volumes. Use external IDs so the load can be re-run safely.'],
        ['Reference data', 'Records that configure behaviour (e.g., tax rates) often belong in Custom Metadata Types instead, because those are deployable as metadata.']
      ],
      code: [{ title: 'Data commands', src: `
sf data query --query "SELECT Id, Name, Budget__c FROM Project__c" --target-org acme-dev
sf data export tree --query "SELECT Name, (SELECT Name, Budget__c FROM Projects__r) FROM Account" \\
   --plan --output-dir data --target-org acme-dev
sf data import tree --plan data/Account-Project__c-plan.json --target-org acme-scratch
sf data upsert bulk --sobject Project__c --file data/projects.csv --external-id Project_Code__c --wait 10` }],
      quiz: [
        ['Best way to keep config-like reference data deployable?', ['CSV in Git', 'Custom Metadata Types', 'Manual entry', 'Data tree'], 1, 'Custom Metadata records are metadata, so they travel with deployments.'],
        ['Why use an external ID for bulk upserts?', ['Faster queries', 'Idempotent loads without knowing Salesforce IDs', 'Required by Salesforce', 'Encrypts data'], 1, 'Re-running the load updates existing records instead of creating duplicates.']
      ],
      lab: {
        title: 'Seed your scratch org',
        goal: 'Add realistic seed data to the setup script.',
        steps: [
          'Add a lookup from Project__c to Account (relationship name: Projects), then create 3 Accounts with 2 Projects each in acme-dev.',
          'Export them with <code>data export tree --plan</code> into <code>data/</code>.',
          'Add <code>sf data import tree --plan ...</code> to scripts/setup-scratch.sh.',
          'Create a fresh scratch org with the script and confirm the data is present.',
          'Commit the data files and script.',
          ['Extra: search for a project by word, and save all projects to a CSV.', 'sf data search --query "FIND {Website} IN ALL FIELDS RETURNING Project__c(Name), Account(Name)" --target-org acme-dev\nsf data query --query "SELECT Name, Status__c, Budget__c FROM Project__c" --result-format csv --output-file projects-report.csv --target-org acme-dev'],
          ['Extra: create <code>bulk-accounts.csv</code> (walkthrough 3) and import it.', 'sf data import bulk --sobject Account --file bulk-accounts.csv --wait 10 --target-org acme-dev'],
          ['Extra: export the Ids of those accounts, and open the file to check it has exactly 3 rows.', 'sf data export bulk --query "SELECT Id FROM Account WHERE Name LIKE \'Bulk Demo%\'" --output-file bulk-ids.csv --result-format csv --wait 10 --target-org acme-dev'],
          ['Extra: now delete them. Do not commit these practice CSV files.', 'sf data delete bulk --sobject Account --file bulk-ids.csv --wait 10 --target-org acme-dev']
        ],
        verify: 'A new scratch org shows 3 Accounts each with 2 related Projects.',
        challenge: 'Look into Snowfakery or the sfdmu plugin for complex data sets and masking.'
      },
      teach: ['Discuss GDPR: never copy production personal data into lower environments without masking it.']
    },
    {
      id: 'running-apex-tests-scripting-a-deployment',
      t: 'Running Apex Tests & Scripting a Deployment',
      mins: 120, level: 'Intermediate', tags: ['apex-tests', 'coverage', 'junit', 'scripting'],
      obj: ['Run tests and capture coverage from the CLI', 'Produce JUnit results for CI dashboards', 'Use --json output in scripts'],
      analogy: { icon: '🔬', text: 'Tests are the safety inspections on a production line. Running them from the CLI means a machine can do the inspection every time and print an official report (JUnit) that the pipeline dashboard can read, so nobody has to say "I tested it" from memory.' },
      diagram: `
flowchart LR
  RUN["sf apex run test"] --> RES["📊 Results"]
  RES --> HUM["👀 human output"]
  RES --> JU["🧾 junit.xml<br/>→ CI test tab"]
  RES --> COV["📈 coverage json<br/>→ quality gate"]
  RES --> JSON["🤖 --json<br/>→ scripts (jq)"]`,
      walkthrough: [
        {
          title: '1 · Run a piece of Apex from a file',
          text: '<code>sf apex run</code> runs Apex once in the org, like the Execute Anonymous window in the Developer Console. Nothing is saved as a class. Use it for a quick check or a one-time data fix. Create this file:',
          code: { title: 'scripts/apex/open-projects.apex', src: `
List<Project__c> projects = [
    SELECT Name, Status__c, Health__c
    FROM Project__c
    WHERE Status__c != 'Closed'
    ORDER BY Name
];
System.debug('Open projects: ' + projects.size());
for (Project__c p : projects) {
    System.debug(p.Name + ' | ' + p.Status__c + ' | ' + p.Health__c);
}` }
        },
        {
          title: '2 · Run it and read only your own lines',
          text: 'The command prints the whole debug log, which is long. Filter for <code>USER_DEBUG</code> to see only your <code>System.debug</code> lines.<br><b>Roman Telugu:</b> Log chaala pedda ga untundi. <code>USER_DEBUG</code> tho filter cheste mee lines matrame kanipistayi.',
          code: `sf apex run --file scripts/apex/open-projects.apex --target-org acme-dev

# Git Bash, Mac, Linux
sf apex run --file scripts/apex/open-projects.apex --target-org acme-dev | grep USER_DEBUG

# Windows PowerShell
sf apex run --file scripts/apex/open-projects.apex --target-org acme-dev | Select-String USER_DEBUG`,
          tip: 'Error “sObject type Project__c is not supported”? The object is not in this org, or you have no access to it yet. Assign the Project_User permission set.',
          warn: 'Anonymous Apex really changes data if it contains <code>insert</code>, <code>update</code> or <code>delete</code>. Run the script in acme-dev first, and have someone review it before Production. It is not the same as <code>sf apex run test</code>, which runs tests and undoes their data changes.'
        }
      ],
      concepts: [
        ['Test commands', '<code>sf apex run test --test-level RunLocalTests --code-coverage --result-format junit --output-dir test-results --wait 20</code>.'],
        ['--json everywhere', 'Every sf command supports <code>--json</code>. Parse it with <code>jq</code> to build scripts that make decisions.'],
        ['Exit codes', 'A failed command returns a non-zero exit code, which fails the CI step. That is what you want.'],
        ['Test data best practice', 'Use <code>@TestSetup</code>, test data factories, <code>System.runAs</code>, and never <code>SeeAllData=true</code>.']
      ],
      code: [{ title: 'scripts/validate.sh', src: `
#!/usr/bin/env bash
set -euo pipefail
ORG=\${1:?target org alias required}
sf project deploy validate --source-dir force-app --target-org "$ORG" \\
  --test-level RunLocalTests --coverage-formatters cobertura --junit \\
  --results-dir test-results --wait 60 --json > deploy-result.json
STATUS=$(jq -r '.result.status' deploy-result.json)
echo "Validation status: $STATUS"
[ "$STATUS" = "Succeeded" ]` }],
      quiz: [
        ['Which output format is read by CI test dashboards?', ['CSV', 'JUnit XML', 'PDF', 'Markdown'], 1, 'GitHub Actions and Azure DevOps both ingest JUnit XML.'],
        ['Why avoid SeeAllData=true?', ['It is slower and depends on org data, so tests are not repeatable', 'It is deprecated', 'It increases coverage', 'It is required for triggers'], 0, 'Tests must create their own data so they pass in every org.']
      ],
      lab: {
        title: 'A reusable validation script',
        goal: 'Write the script that the pipelines will call in Modules 5 and 6.',
        steps: [
          'Create a <code>ProjectTestDataFactory</code> class and refactor ProjectServiceTest to use @TestSetup.',
          'Run tests in acme-dev with coverage and JUnit output.',
          'Create <code>scripts/validate.sh</code> as shown above.',
          'Run it against acme-prod and open the JUnit XML.',
          'Add <code>test-results/</code> and <code>deploy-result.json</code> to .gitignore and commit the script.',
          'Module 3 wrap-up: merge to main and tag <code>v0.3.0</code>.',
          ['Extra: create <code>scripts/apex/open-projects.apex</code> (walkthrough 1), run it in acme-dev, and compare the count with the records you see in the app.', 'sf apex run --file scripts/apex/open-projects.apex --target-org acme-dev']
        ],
        verify: 'The script exits 0 on success and non-zero when you break a test.',
        challenge: 'Print the Apex class with the lowest coverage using jq.'
      },
      teach: ['Module 3 assessment: learners deploy a new feature end to end using only the CLI, timed.']
    },
    {
      id: 'worked-example-create-deploy-initiative-tracker',
      optional: true,
      t: 'Worked Example: Create & Deploy Initiative Tracker (Object → Trigger → LWC → Records)',
      mins: 150, level: 'Intermediate', tags: ['worked-example', 'initiative', 'custom-object', 'trigger', 'lwc', 'static-resource', 'records', 'deploy', 'vscode'],
      obj: [
        'Generate a DX project and authorize a Dev org from VS Code',
        'Create Initiative__c + fields, Apex class/trigger/test, LWC and a static-resource file with sf generate commands',
        'Preview → validate → deploy to a Salesforce org, then create records and verify them'
      ],
      analogy: {
        icon: '🛵',
        text: 'This is the full Swiggy journey with your own hands: build the kitchen project, cook a new dish (Initiative__c), write the recipe rules (Apex + trigger), plate it (LWC), pack the bill (preview/manifest), check it (validate), deliver it (deploy), then serve real customers (records).',
        hinglish: 'Ee roju theory matrame kaadu — project cheyyandi, object/trigger/LWC cheyyandi, validate cheyyandi, org ki deploy cheyyandi, tarvata records vesi proof chudandi.'
      },
      diagramTitle: 'Initiative Tracker — end-to-end build & deploy map',
      diagram: `
flowchart LR
  GEN["1 Generate project<br/>initiative-tracker"] --> AUTH["2 Authorize<br/>acme-dev"]
  AUTH --> OBJ["3 Object + fields<br/>Initiative__c"]
  OBJ --> APEX["4 Apex + Trigger<br/>+ test"]
  APEX --> LWC["5 LWC + static file<br/>initiativeCard"]
  LWC --> PREV["6 Preview<br/>what will deploy?"]
  PREV --> VAL["7 Validate<br/>tests, no save"]
  VAL --> DEP["8 Deploy start<br/>or quick deploy"]
  DEP --> REC["9 Records + Files<br/>UI / CLI / CSV"]
  REC --> VER["10 Verify<br/>SOQL + org UI"]`,
      diagramCaption: 'Do not skip Preview/Validate. They are QA checkpoints before the customer home (your target org).',
      images: [
        {
          title: 'Photo — sf schema generate options',
          text: 'Run <code>sf schema generate --help</code> first. You will use <code>sobject</code>, <code>field</code> and <code>tab</code> today.',
          src: 'assets/images/vscode-schema-generate.jpg',
          alt: 'Terminal showing sf schema generate sobject field tab commands',
          caption: 'Generate metadata files locally first — deploy later.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — generating Initiative__c (interactive prompts)',
          text: 'Label <b>Initiative</b> → API name <b>Initiative__c</b> → Name field <b>Project Name</b> (Text). Accept features (Sharing/Bulk/Streaming, History, Activities, Search, Feeds, Reports) and pick a sharing model.',
          src: 'assets/images/vscode-generate-object.jpg',
          alt: 'Interactive sf schema generate sobject prompts for Initiative',
          caption: 'Read every prompt. API names ending in __c are forever-ish — choose carefully.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — object file created + next field command',
          text: 'Success looks like: <code>Created force-app/main/default/objects/Initiative__c/Initiative__c.object-meta.xml</code>. The CLI even suggests the field command to run next.',
          src: 'assets/images/vscode-object-created.jpg',
          alt: 'Terminal showing Initiative object-meta.xml created',
          caption: 'After first deploy to a source-tracking org, retrieve the object again so org defaults are captured.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — inspect the object XML in VS Code Explorer',
          text: 'Left: <code>lwc/</code>, <code>objects/Initiative__c</code>, <code>triggers/</code>. Right: the generated <code>CustomObject</code> XML. Clicks become files — files become deploys.',
          src: 'assets/images/vscode-object-xml-explorer.jpg',
          alt: 'VS Code Explorer and Initiative object XML with LWC and triggers folders',
          caption: 'If Explorer does not show a new file, re-run the generate command from the project root.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — preview lists exactly what will deploy (11 files)',
          text: '<code>sf project deploy preview</code> is the order bill check: Type / Full Name / Path. Read it before validate/deploy.',
          src: 'assets/images/vscode-deploy-preview.jpg',
          alt: 'Deploy preview table listing Apex classes LWC custom object fields and triggers',
          caption: 'No conflicts found + Will Deploy [n] files = you understand the packet.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — failed validation is a lesson, not a disaster',
          text: 'Read the Component Failures table: <b>Type · Name · Problem · Line:Column</b>. Here a trigger failed — fix that line, then validate again.',
          src: 'assets/images/vscode-deploy-error-trigger.jpg',
          alt: 'Failed validation showing ApexTrigger component failure',
          caption: 'Fail in validate (nothing saved) is cheaper than fail in production.',
          credit: 'Classroom screenshot supplied by the instructor.'
        },
        {
          title: 'Photo — deploy command family (sf project deploy --help)',
          text: 'Discover commands instead of guessing: <code>preview</code>, <code>validate</code>, <code>start</code>, <code>quick</code>, <code>report</code>, <code>resume</code>, <code>cancel</code>.',
          src: 'assets/images/vscode-deploy-help.jpg',
          alt: 'Terminal help for sf project deploy commands',
          caption: 'Any sf command + --help is your built-in teacher.',
          credit: 'Classroom screenshot supplied by the instructor.'
        }
      ],
      walkthrough: [
        {
          title: 'Step 1 · Generate a fresh project, open VS Code, authorize',
          text: 'Use a <b>new folder</b> for this worked example so you do not overwrite Acme. Then authorize your personal Dev/scratch org as <code>acme-dev</code>.',
          code: `sf project generate --name initiative-tracker --template standard
cd initiative-tracker
code .
sf org login web --alias acme-dev --set-default
sf org list
sf config set target-org=acme-dev`,
          tip: 'Did the Day 22 practice? Open that same <code>initiative-tracker</code> folder instead, and skip making the object and the Start Date field.'
        },
        {
          title: 'Step 2 · Create the custom object Initiative__c',
          text: 'Interactive generator — answer like the photo: directory <code>force-app/main/default/objects</code>, plural <b>Initiatives</b>, API <b>Initiative__c</b>, Name label <b>Project Name</b>, type <b>Text</b>.',
          code: `sf schema generate sobject --label "Initiative"`,
          warn: 'Object/field API names are hard to rename later. Use Initiative__c exactly so the code snippets below work.'
        },
        {
          title: 'Step 3 · Add fields + a tab',
          text: 'Add <b>Start Date</b> (Date), <b>Status</b> (Picklist: Planned, In Progress, Done) and <b>Initiative Code</b> (Text, External ID, Unique — needed for CSV upsert). Then generate a tab so users can find the object.',
          code: `sf schema generate field --label "Start Date" --object force-app/main/default/objects/Initiative__c
sf schema generate field --label "Status" --object force-app/main/default/objects/Initiative__c
sf schema generate field --label "Initiative Code" --object force-app/main/default/objects/Initiative__c
sf schema generate tab --object Initiative__c --directory force-app/main/default/tabs --icon 1`,
          tip: 'Picklist values: Planned · In Progress · Done. External ID on Initiative Code lets CSV loads update instead of duplicate.'
        },
        {
          title: 'Step 4 · Generate the Apex service class + test',
          text: 'Generate two classes, then replace their bodies with the <b>InitiativeService / InitiativeServiceTest</b> code in Key concepts below. The photo shows the same generate pattern for <code>AccountService</code>.',
          image: 'assets/images/vscode-generate-apex-class.jpg',
          code: `sf apex generate class --name InitiativeService --output-dir force-app/main/default/classes
sf apex generate class --name InitiativeServiceTest --output-dir force-app/main/default/classes`
        },
        {
          title: 'Step 5 · Generate the trigger (replace any SOBJECT placeholder)',
          text: 'Generate a before insert/update trigger on <code>Initiative__c</code>, then replace its body with the <b>InitiativeTrigger</b> snippet below (it just calls the service).',
          code: `sf apex generate trigger --name InitiativeTrigger --sobject Initiative__c --event "before insert,before update" --output-dir force-app/main/default/triggers`,
          warn: 'Screenshot lesson: “Invalid type: Schema.SOBJECT” means a template placeholder was left in code. Replace SOBJECT with the real object/API name and validate again.'
        },
        {
          title: 'Step 6 · Generate the LWC + a deployable file (static resource)',
          text: 'LWC: <code>initiativeCard</code>. File example: create <code>staticresources/initiativeHelp.txt</code> + <code>initiativeHelp.resource-meta.xml</code> (snippets below). Static resources <b>deploy as metadata</b>; Salesforce <b>Files</b> on a record are data (Step 10).',
          code: `sf lightning generate component --name initiativeCard --type lwc --output-dir force-app/main/default/lwc`,
          tip: 'After deploy, add initiativeCard to the Initiative Record Page in Lightning App Builder (Setup → Lightning App Builder) — page edits are also metadata you can retrieve.'
        },
        {
          title: 'Step 7 · Add access: Initiative_User permission set',
          text: 'Create <code>force-app/main/default/permissionsets/Initiative_User.permissionset-meta.xml</code> from the snippet below and deploy it with the rest. Then assign it after deploy.',
          code: `sf org assign permset --name Initiative_User --target-org acme-dev`
        },
        {
          title: 'Step 8 · Preview — read the bill before you call the rider',
          text: 'Preview costs nothing and catches conflicts/ignored files.',
          image: 'assets/images/vscode-deploy-preview.jpg',
          code: `sf project deploy preview --target-org acme-dev`
        },
        {
          title: 'Step 9 · Validate (check-only), read failures like a pro',
          text: 'Validation runs tests without saving. In the gallery above: validate in-progress, a real trigger failure (Type / Name / Problem / Line), and the final success line (“Successfully validated… Run sf project deploy quick --job-id …”).',
          image: 'assets/images/vscode-deploy-validate.jpg',
          code: `sf project deploy validate --source-dir force-app --target-org acme-dev --test-level RunSpecifiedTests --tests InitiativeServiceTest --wait 30`
        },
        {
          title: 'Step 10 · Deploy for real + assign access + open the org',
          text: 'Either deploy directly, or quick-deploy the validation you just passed. Success photo shows Status: Succeeded + Deployed Source table.',
          image: 'assets/images/vscode-deploy-succeeded.jpg',
          code: `# Option A: deploy now
sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30

# Option B: quick deploy a successful validation
sf project deploy quick --job-id 0Af... --target-org acme-dev

sf org assign permset --name Initiative_User --target-org acme-dev
sf org open --target-org acme-dev`
        },
        {
          title: 'Step 11 · Deploy only some components (when you do not want everything)',
          text: 'Name the dishes instead of sending the whole kitchen. Type names must be exact — <code>CustomObject</code>, not the screenshot typo <code>CustomObejct</code>.',
          image: 'assets/images/vscode-deploy-typo.jpg',
          code: `# By metadata type:name
sf project deploy start --target-org acme-dev --metadata CustomObject:Initiative__c --metadata ApexClass:InitiativeService --metadata ApexTrigger:InitiativeTrigger

# By folder/file
sf project deploy start --target-org acme-dev --source-dir force-app/main/default/objects/Initiative__c --source-dir force-app/main/default/triggers

# By manifest (package.xml snippet below)
sf project deploy start --target-org acme-dev --manifest manifest/package.xml --test-level RunLocalTests --wait 30`
        },
        {
          title: 'Step 12 · Fix conflicts without panicking',
          text: '“There are changes in the org that conflict…” means the org kitchen changed the same recipe. Safest: retrieve first, merge, redeploy. Use <code>--ignore-conflicts</code> only when you are 100% sure your local files should overwrite the org.',
          image: 'assets/images/vscode-deploy-conflicts.jpg',
          code: `sf project retrieve start --source-dir force-app --target-org acme-dev
# review diff in VS Code / Git, then deploy again`
        },
        {
          title: 'Step 13 · Create records: UI, one CLI record, and CSV bulk',
          text: '<b>UI:</b> App Launcher → Initiatives → New. <b>CLI one record:</b> command below. <b>Bulk:</b> create <code>data/initiatives.csv</code> (snippet below) and upsert by <code>Initiative_Code__c</code> so re-runs update. <b>Salesforce File:</b> open a record → Files related list → Upload (ContentDocument is data, not metadata).',
          code: `sf data create record --sobject Initiative__c --values "Name='Website Refresh' Initiative_Code__c='INIT-001' Status__c='In Progress' Start_Date__c=2026-01-15" --target-org acme-dev

sf data upsert bulk --sobject Initiative__c --file data/initiatives.csv --external-id Initiative_Code__c --wait 10 --target-org acme-dev

sf data query --query "SELECT Id, Name, Status__c, Start_Date__c, Initiative_Code__c FROM Initiative__c ORDER BY Name" --target-org acme-dev`
        },
        {
          title: 'Step 14 · Verify in the org + save your work',
          text: 'Check Setup → Object Manager → Initiative, Lightning Record Page with initiativeCard, Deployment Status, and your SOQL results. Then commit the files (Module 2 skill).',
          image: 'assets/images/vscode-deploy-validated.jpg',
          code: `git status
git add force-app manifest data
git commit -m "feat: Initiative Tracker object, trigger, LWC and seed data"`,
          tip: 'Take a before/after screenshot set: preview table → validated Job ID → Succeeded table → record in org. That is your interview portfolio evidence.'
        }
      ],
      concepts: [
        ['Metadata files vs records vs Files', '<b>Metadata</b> (object/Apex/LWC/static resource) deploys with <code>sf project deploy</code>. <b>Records</b> (rows) are created with UI, <code>sf data create record</code> or bulk CSV. <b>Salesforce Files</b> attached to records are data too — they do not travel in package.xml.'],
        ['Generate, then edit', 'Generators create safe file names + <code>*-meta.xml</code> partners. You edit the logic. Never rename files by hand without updating meta files.'],
        ['Preview → Validate → Deploy', 'Preview = read the bill. Validate = pre-flight with tests, nothing saved. Deploy/Quick = take-off. Skipping validate on shared orgs is how release nights burn.'],
        ['Tests are part of the deploy', 'Apex triggers/classes need tests. <code>RunSpecifiedTests</code> runs named tests; <code>RunLocalTests</code> is the safer default for org deploys in this course.'],
        ['Conflicts & typos are normal lessons', 'Exact metadata type spelling matters (<code>CustomObject</code>). Conflicts mean retrieve/merge first — do not blindly ignore.'],
        ['Access is a separate deployable', 'Object deployed ≠ users can see it. Tab + permission set + App Builder page complete the story.']
      ],
      code: [
        { title: 'InitiativeService.cls (defaults + validation)', src: `
public with sharing class InitiativeService {
    public static void applyDefaults(List<Initiative__c> records) {
        if (records == null) {
            return;
        }
        for (Initiative__c record : records) {
            if (String.isBlank(record.Status__c)) {
                record.Status__c = 'Planned';
            }
        }
    }

    public static void validate(List<Initiative__c> records) {
        if (records == null) {
            return;
        }
        for (Initiative__c record : records) {
            if (record.Status__c == 'Done' && record.Start_Date__c == null) {
                record.Start_Date__c.addError('Start Date is required before marking an Initiative Done.');
            }
        }
    }
}` },
        { title: 'InitiativeTrigger.trigger (thin trigger, logic in service)', src: `
trigger InitiativeTrigger on Initiative__c (before insert, before update) {
    if (Trigger.isBefore) {
        InitiativeService.applyDefaults(Trigger.new);
        InitiativeService.validate(Trigger.new);
    }
}` },
        { title: 'InitiativeServiceTest.cls', src: `
@IsTest
private class InitiativeServiceTest {
    @IsTest
    static void defaultsStatusOnInsert() {
        Initiative__c record = new Initiative__c(
            Name = 'Website Refresh',
            Initiative_Code__c = 'INIT-001',
            Start_Date__c = Date.today()
        );
        insert record;
        record = [SELECT Status__c FROM Initiative__c WHERE Id = :record.Id];
        System.assertEquals('Planned', record.Status__c);
    }

    @IsTest
    static void doneNeedsStartDate() {
        try {
            insert new Initiative__c(
                Name = 'Bad Done',
                Initiative_Code__c = 'INIT-BAD',
                Status__c = 'Done'
            );
            System.assert(false, 'Expected DmlException');
        } catch (DmlException ex) {
            System.assert(ex.getMessage().contains('Start Date is required'));
        }
    }
}` },
        { title: 'initiativeCard LWC (js + html + js-meta.xml)', src: `
// initiativeCard.js
import { LightningElement, api } from 'lwc';

export default class InitiativeCard extends LightningElement {
    @api initiativeName = 'Initiative';
    @api status = 'Planned';
    @api startDate;

    get summary() {
        return this.initiativeName + ' - ' + this.status;
    }
}

<!-- initiativeCard.html -->
<template>
    <lightning-card title="Initiative" icon-name="standard:task">
        <div class="slds-p-around_medium">
            <p class="slds-text-heading_small">{summary}</p>
            <p>Status: {status}</p>
            <p>Start Date: {startDate}</p>
        </div>
    </lightning-card>
</template>

<!-- initiativeCard.js-meta.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>62.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Initiative Card</masterLabel>
    <targets>
        <target>lightning__RecordPage</target>
        <target>lightning__AppPage</target>
        <target>lightning__HomePage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__RecordPage,lightning__AppPage,lightning__HomePage">
            <property name="initiativeName" type="String" default="Initiative" label="Initiative Name"/>
            <property name="status" type="String" default="Planned" label="Status"/>
            <property name="startDate" type="String" label="Start Date"/>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>` },
        { title: 'Static resource file + Initiative_User permission set', src: `
<!-- force-app/main/default/staticresources/initiativeHelp.resource-meta.xml -->
<!-- Put plain text in initiativeHelp.txt next to it. -->
<?xml version="1.0" encoding="UTF-8"?>
<StaticResource xmlns="http://soap.sforce.com/2006/04/metadata">
    <cacheControl>Private</cacheControl>
    <contentType>text/plain</contentType>
    <description>Help text for Initiative Tracker (course worked example).</description>
</StaticResource>

<!-- force-app/main/default/permissionsets/Initiative_User.permissionset-meta.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Initiative User</label>
    <hasActivationRequired>false</hasActivationRequired>
    <objectPermissions>
        <allowCreate>true</allowCreate>
        <allowDelete>true</allowDelete>
        <allowEdit>true</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>Initiative__c</object>
        <viewAllRecords>false</viewAllRecords>
    </objectPermissions>
    <fieldPermissions>
        <editable>true</editable>
        <field>Initiative__c.Initiative_Code__c</field>
        <readable>true</readable>
    </fieldPermissions>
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
    <tabSettings>
        <tab>Initiative__c</tab>
        <visibility>Visible</visibility>
    </tabSettings>
</PermissionSet>` },
        { title: 'manifest/package.xml + data/initiatives.csv', src: `
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types><members>Initiative__c</members><name>CustomObject</name></types>
    <types>
        <members>Initiative__c.Start_Date__c</members>
        <members>Initiative__c.Status__c</members>
        <members>Initiative__c.Initiative_Code__c</members>
        <name>CustomField</name>
    </types>
    <types><members>InitiativeService</members><members>InitiativeServiceTest</members><name>ApexClass</name></types>
    <types><members>InitiativeTrigger</members><name>ApexTrigger</name></types>
    <types><members>initiativeCard</members><name>LightningComponentBundle</name></types>
    <types><members>initiativeHelp</members><name>StaticResource</name></types>
    <types><members>Initiative__c</members><name>CustomTab</name></types>
    <types><members>Initiative_User</members><name>PermissionSet</name></types>
    <version>62.0</version>
</Package>

Name,Initiative_Code__c,Status__c,Start_Date__c
Website Refresh,INIT-001,In Progress,2026-01-15
Mobile App Launch,INIT-002,Planned,2026-03-01
Data Cleanse,INIT-003,Done,2026-02-01` },
        { title: 'Deploy help — discover commands (photo: vscode-deploy-help.jpg)', src: `
sf project deploy --help
sf project deploy preview --target-org acme-dev
sf project deploy validate --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30
sf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests --wait 30
sf project deploy report --job-id 0Af...
sf project deploy quick --job-id 0Af... --target-org acme-dev` }
      ],
      pitfall: 'Deploying everything with --ignore-conflicts, Deploy on Save to a shared org, or marking Status = Done with no Start Date and then blaming the trigger. The trigger is doing exactly what the service told it to do.',
      quiz: [
        ['What does sf project deploy preview tell you?', ['That tests passed in production', 'Which files will deploy, conflicts and ignored files — without deploying', 'Your org limits', 'Which records exist'], 1, 'Preview is the bill check before validate/deploy.'],
        ['A Salesforce File attached to a record will travel in package.xml if you list it. True or false?', ['True', 'False — Files/records are data, not metadata'], 1, 'Metadata deploys shape; records and Files are content loaded separately.'],
        ['Validation fails with “Invalid type: Schema.SOBJECT”. Best first fix?', ['Use --ignore-conflicts', 'Replace the SOBJECT placeholder with the real object/API name and re-validate', 'Delete the trigger', 'Deploy to production anyway'], 1, 'Generated templates can contain placeholders. Fix code, then validate again.']
      ],
      lab: {
        title: 'Ship Initiative Tracker to your Dev org (portfolio lab)',
        goal: 'Produce screenshot evidence: preview → validated Job ID → Succeeded deploy → Initiative records visible in the org.',
        steps: [
          'Generate <code>initiative-tracker</code>, open it in VS Code, authorize <code>acme-dev</code> and set it as target-org.',
          'Generate <code>Initiative__c</code> + Start Date / Status / Initiative Code fields + tab. Inspect the object XML in Explorer.',
          ['Generate InitiativeService + test, replace with the course snippets, then generate InitiativeTrigger.', 'sf apex generate class --name InitiativeService --output-dir force-app/main/default/classes\nsf apex generate trigger --name InitiativeTrigger --sobject Initiative__c --event "before insert,before update" --output-dir force-app/main/default/triggers'],
          'Generate <code>initiativeCard</code> LWC and replace js/html/meta with the course snippets. Add <code>initiativeHelp</code> static resource + <code>Initiative_User</code> permission set.',
          ['Preview, then validate with the named test.', 'sf project deploy preview --target-org acme-dev\nsf project deploy validate --source-dir force-app --target-org acme-dev --test-level RunSpecifiedTests --tests InitiativeServiceTest --wait 30'],
          'Fix any failure from the Component Failures table (Type/Name/Line), re-validate, then deploy or quick deploy. Assign <code>Initiative_User</code>.',
          'Add initiativeCard to the Initiative Record Page in Lightning App Builder.',
          ['Create records three ways: UI New, one sf data create record, and CSV bulk upsert. Upload a Salesforce File to one record from its Files related list.', 'sf data upsert bulk --sobject Initiative__c --file data/initiatives.csv --external-id Initiative_Code__c --wait 10 --target-org acme-dev'],
          ['Verify with SOQL and commit.', 'sf data query --query "SELECT Name, Status__c, Initiative_Code__c FROM Initiative__c ORDER BY Name" --target-org acme-dev']
        ],
        verify: 'Org shows Initiatives tab + 3 CSV records (+ your UI/CLI records), trigger defaults Status to Planned, Done without Start Date is blocked, and your screenshots show Preview/Validated/Succeeded.',
        challenge: 'Add End_Date__c + a service rule “End Date cannot be before Start Date”, a failing-then-passing test, and redeploy only the object field + ApexClass + trigger with --metadata.'
      },
      recap: {
        remember: [
          ['Generate → edit → preview → validate → deploy', 'Same order every time.'],
          ['Object/Trigger/LWC = metadata', 'Records/Files = data loaded after.'],
          ['Read the failure table', 'Type, Name, Problem, Line — fix, do not ignore.']
        ],
        interview: [
          'Walk me through deploying a custom object + trigger + LWC to Salesforce with sf CLI.',
          'Preview vs validate vs deploy — what is the difference?',
          'How do you load records after metadata is deployed?'
        ],
        next: 'Module 4 — test strategy and quality gates (Day 31)'
      },
      teach: [
        'Run this as a live coding demo first (slowly), then learners repeat in pairs — one “driver”, one “preview reader”.',
        'Stop at the trigger-failure photo and ask the class to diagnose before revealing the fix.',
        'Require the 4-screenshot evidence set; it becomes interview portfolio material.'
      ]
    }
  ]
});
