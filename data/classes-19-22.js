/**
 * Classes 19–22: Azure DevOps — Boards & Repos, YAML pipelines & secure files,
 * PR checks & multi-stage deploy, templates & build-once releases.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 * The pipeline files below are the exact files students create in pipelines/.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);

  const AZ_CI = `# CI: Jest, ESLint, Prettier and Code Analyzer. No org needed.
trigger:
  branches:
    include: [develop, main]

pool:
  vmImage: ubuntu-latest

steps:
  - checkout: self

  - task: UseNode@1
    displayName: Use Node.js 24
    inputs:
      version: '24.x'

  - bash: npm ci
    displayName: Install project tools

  - bash: npm run lint
    displayName: ESLint

  - bash: npm run prettier:verify
    displayName: Prettier

  - bash: npm run test:unit:coverage
    displayName: Jest tests

  - bash: |
      set -eo pipefail
      npm install --global @salesforce/cli
      sf plugins install code-analyzer
    displayName: Install Salesforce CLI and Code Analyzer

  - bash: sf code-analyzer run --severity-threshold 2 --view table --output-file "$(Build.ArtifactStagingDirectory)/code-analyzer-results.html"
    displayName: Code Analyzer (fail on Critical or High)

  - publish: $(Build.ArtifactStagingDirectory)
    artifact: reports
    displayName: Save the reports
    condition: always()`;
  const AZ_ORG_CHECK = `# Manual check: can the pipeline log in to acme-dev?
trigger: none

pool:
  vmImage: ubuntu-latest

variables:
  - group: salesforce-dev

steps:
  - checkout: none

  - task: UseNode@1
    displayName: Use Node.js 24
    inputs:
      version: '24.x'

  - task: DownloadSecureFile@1
    name: jwtKey
    displayName: Download the JWT key
    inputs:
      secureFile: server.key

  - bash: npm install --global @salesforce/cli
    displayName: Install Salesforce CLI

  - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
    displayName: Log in to acme-dev with JWT

  - bash: sf data query --query "SELECT Name, OrganizationType FROM Organization" --target-org ci-org
    displayName: Ask the org who it is`;
  const AZ_PR_21 = `# Pull request check: validate only the PR's changes in acme-dev.
# Started by a branch policy (Build validation), not by a trigger.
trigger: none

pool:
  vmImage: ubuntu-latest

variables:
  - group: salesforce-dev
  - name: targetBranch
    value: $[ replace(variables['System.PullRequest.TargetBranch'], 'refs/heads/', '') ]

steps:
  - checkout: self
    fetchDepth: 0

  - task: UseNode@1
    displayName: Use Node.js 24
    inputs:
      version: '24.x'

  - task: DownloadSecureFile@1
    name: jwtKey
    displayName: Download the JWT key
    inputs:
      secureFile: server.key

  - bash: |
      set -eo pipefail
      npm install --global @salesforce/cli
      echo y | sf plugins install sfdx-git-delta
    displayName: Install Salesforce CLI and sfdx-git-delta

  - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
    displayName: Log in to acme-dev with JWT

  - bash: |
      set -eo pipefail
      mkdir delta
      sf sgd source delta --from "origin/$(targetBranch)" --to HEAD --source-dir force-app --output-dir delta
      cat delta/package/package.xml
      if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
        echo "##vso[task.setvariable variable=changed]true"
      else
        echo "No Salesforce changes in force-app: nothing to validate."
      fi
    displayName: Find what this pull request changes

  - bash: sf project deploy validate --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30
    displayName: Validate the changes (runs Apex tests)
    condition: and(succeeded(), eq(variables['changed'], 'true'))`;
  const AZ_DEPLOY_21 = `# Deploy: develop → acme-dev. main → validate in acme-prod, approve, quick deploy, tag.
trigger:
  branches:
    include: [develop, main]

pool:
  vmImage: ubuntu-latest

stages:
  - stage: Deploy_Dev
    displayName: Deploy to acme-dev
    condition: eq(variables['Build.SourceBranch'], 'refs/heads/develop')
    variables:
      - group: salesforce-dev
    jobs:
      - job: deploy
        steps:
          - checkout: self
            fetchDepth: 0

          - task: UseNode@1
            inputs:
              version: '24.x'

          - task: DownloadSecureFile@1
            name: jwtKey
            inputs:
              secureFile: server.key

          - bash: |
              set -eo pipefail
              npm install --global @salesforce/cli
              echo y | sf plugins install sfdx-git-delta
            displayName: Install Salesforce CLI and sfdx-git-delta

          - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
            displayName: Log in to acme-dev with JWT

          - bash: |
              set -eo pipefail
              mkdir delta
              sf sgd source delta --from HEAD~1 --to HEAD --source-dir force-app --output-dir delta
              cat delta/package/package.xml
              if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
                echo "##vso[task.setvariable variable=changed]true"
              else
                echo "No Salesforce changes: nothing to deploy."
              fi
            displayName: Find what this merge changed

          - bash: sf project deploy start --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30
            displayName: Deploy the changes
            condition: and(succeeded(), eq(variables['changed'], 'true'))

  - stage: Validate_Prod
    displayName: Validate in acme-prod
    dependsOn: []
    condition: eq(variables['Build.SourceBranch'], 'refs/heads/main')
    variables:
      - group: salesforce-prod
    jobs:
      - job: validate
        steps:
          - checkout: self
            fetchDepth: 0
            fetchTags: true

          - task: UseNode@1
            inputs:
              version: '24.x'

          - task: DownloadSecureFile@1
            name: jwtKey
            inputs:
              secureFile: server.key

          - bash: |
              set -eo pipefail
              npm install --global @salesforce/cli
              echo y | sf plugins install sfdx-git-delta
            displayName: Install Salesforce CLI and sfdx-git-delta

          - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
            displayName: Log in to acme-prod with JWT

          - bash: |
              set -eo pipefail
              LAST=$(git describe --tags --abbrev=0 --match 'prod-*')
              echo "Last release: $LAST"
              mkdir delta
              sf sgd source delta --from "$LAST" --to HEAD --source-dir force-app --output-dir delta
              cat delta/package/package.xml
              if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
                echo "##vso[task.setvariable variable=changed;isOutput=true]true"
              else
                echo "No Salesforce changes: nothing to release."
              fi
            name: delta
            displayName: Find what changed since the last release

          - bash: |
              set -eo pipefail
              sf project deploy validate --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30 --json | tee result.json
              JOB_ID=$(node -p "require('./result.json').result.id")
              echo "Validated job: $JOB_ID"
              echo "##vso[task.setvariable variable=jobId;isOutput=true]$JOB_ID"
            name: sfValidate
            displayName: Validate (runs Apex tests, saves nothing)
            condition: and(succeeded(), eq(variables['delta.changed'], 'true'))

  - stage: Release_Prod
    displayName: Release to acme-prod
    dependsOn: Validate_Prod
    condition: and(succeeded(), eq(dependencies.Validate_Prod.outputs['validate.delta.changed'], 'true'))
    variables:
      - group: salesforce-prod
    jobs:
      - deployment: release
        environment: production
        variables:
          jobId: $[ stageDependencies.Validate_Prod.validate.outputs['sfValidate.jobId'] ]
        strategy:
          runOnce:
            deploy:
              steps:
                - checkout: self
                  persistCredentials: true

                - task: UseNode@1
                  inputs:
                    version: '24.x'

                - task: DownloadSecureFile@1
                  name: jwtKey
                  inputs:
                    secureFile: server.key

                - bash: npm install --global @salesforce/cli
                  displayName: Install Salesforce CLI

                - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
                  displayName: Log in to acme-prod with JWT

                - bash: sf project deploy quick --job-id "$(jobId)" --target-org ci-org --wait 30
                  displayName: Quick deploy what was validated

                - bash: |
                    set -eo pipefail
                    TAG="prod-$(Build.BuildNumber)"
                    git tag "$TAG"
                    git push origin "$TAG"
                  displayName: Tag the release`;
  const AZ_SETUP = `# Steps every Salesforce job needs: Node, the CLI and a JWT login.
# The job must load a variable group with SF_USERNAME and SF_CLIENT_ID.
parameters:
  - name: installDelta
    type: boolean
    default: false
  - name: login
    type: boolean
    default: true

steps:
  - task: UseNode@1
    displayName: Use Node.js 24
    inputs:
      version: '24.x'

  - bash: npm install --global @salesforce/cli
    displayName: Install Salesforce CLI

  - \${{ if eq(parameters.installDelta, true) }}:
      - bash: echo y | sf plugins install sfdx-git-delta
        displayName: Install sfdx-git-delta

  - \${{ if eq(parameters.login, true) }}:
      - task: DownloadSecureFile@1
        name: jwtKey
        displayName: Download the JWT key
        inputs:
          secureFile: server.key

      - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org
        displayName: Log in with JWT as $(SF_USERNAME)`;
  const AZ_DELTA = `# Works out what changed in force-app. Sets the output variable delta.changed.
parameters:
  - name: from
    type: string
  - name: outputDir
    type: string
    default: delta

steps:
  - bash: |
      set -eo pipefail
      FROM="\${{ parameters.from }}"
      if [ "$FROM" = "last-release" ]; then
        FROM=$(git describe --tags --abbrev=0 --match 'prod-*')
      fi
      echo "Comparing $FROM to HEAD"
      mkdir -p "\${{ parameters.outputDir }}"
      sf sgd source delta --from "$FROM" --to HEAD --source-dir force-app --output-dir "\${{ parameters.outputDir }}"
      cat "\${{ parameters.outputDir }}/package/package.xml"
      if grep -q '<types>' "\${{ parameters.outputDir }}/package/package.xml" "\${{ parameters.outputDir }}/destructiveChanges/destructiveChanges.xml"; then
        echo "##vso[task.setvariable variable=changed;isOutput=true]true"
      else
        echo "No Salesforce changes in force-app."
      fi
    name: delta
    displayName: Find the changes (from \${{ parameters.from }})`;
  const AZ_PR_22 = `# Pull request check, now built from templates.
trigger: none

pool:
  vmImage: ubuntu-latest

variables:
  - group: salesforce-dev
  - name: targetBranch
    value: $[ replace(variables['System.PullRequest.TargetBranch'], 'refs/heads/', '') ]

steps:
  - checkout: self
    fetchDepth: 0

  - template: templates/sf-setup.yml
    parameters:
      installDelta: true

  - template: templates/sf-delta.yml
    parameters:
      from: origin/$(targetBranch)

  - bash: sf project deploy validate --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30
    displayName: Validate the changes (runs Apex tests)
    condition: and(succeeded(), eq(variables['delta.changed'], 'true'))`;
  const AZ_DEPLOY_22 = `# Build once, deploy many: the delta is worked out once and every stage uses it.
trigger:
  branches:
    include: [develop, main]

pool:
  vmImage: ubuntu-latest

variables:
  \${{ if eq(variables['Build.SourceBranch'], 'refs/heads/main') }}:
    deltaFrom: last-release
  \${{ else }}:
    deltaFrom: HEAD~1

stages:
  - stage: Build
    displayName: Build the delta (once)
    jobs:
      - job: build
        steps:
          - checkout: self
            fetchDepth: 0
            fetchTags: true

          - template: templates/sf-setup.yml
            parameters:
              installDelta: true
              login: false

          - template: templates/sf-delta.yml
            parameters:
              from: \${{ variables.deltaFrom }}
              outputDir: $(Build.ArtifactStagingDirectory)/delta

          - publish: $(Build.ArtifactStagingDirectory)/delta
            artifact: delta
            displayName: Save the delta as an artifact

  - stage: Deploy_Dev
    displayName: Deploy to acme-dev
    dependsOn: Build
    condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/develop'), eq(dependencies.Build.outputs['build.delta.changed'], 'true'))
    variables:
      - group: salesforce-dev
    jobs:
      - deployment: deploy
        environment: acme-dev
        strategy:
          runOnce:
            deploy:
              steps:
                - checkout: self
                - download: current
                  artifact: delta
                - template: templates/sf-setup.yml
                - bash: sf project deploy start --manifest "$(Pipeline.Workspace)/delta/package/package.xml" --post-destructive-changes "$(Pipeline.Workspace)/delta/destructiveChanges/destructiveChanges.xml" --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30
                  displayName: Deploy the artifact

  - stage: Validate_Prod
    displayName: Validate in acme-prod
    dependsOn: Build
    condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'), eq(dependencies.Build.outputs['build.delta.changed'], 'true'))
    variables:
      - group: salesforce-prod
    jobs:
      - job: validate
        steps:
          - checkout: self
          - download: current
            artifact: delta
          - template: templates/sf-setup.yml
          - bash: |
              set -eo pipefail
              sf project deploy validate --manifest "$(Pipeline.Workspace)/delta/package/package.xml" --post-destructive-changes "$(Pipeline.Workspace)/delta/destructiveChanges/destructiveChanges.xml" --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30 --json | tee result.json
              JOB_ID=$(node -p "require('./result.json').result.id")
              echo "Validated job: $JOB_ID"
              echo "##vso[task.setvariable variable=jobId;isOutput=true]$JOB_ID"
            name: sfValidate
            displayName: Validate the artifact (runs Apex tests)

  - stage: Release_Prod
    displayName: Release to acme-prod
    dependsOn: Validate_Prod
    condition: succeeded()
    variables:
      - group: salesforce-prod
    jobs:
      - deployment: release
        environment: production
        variables:
          jobId: $[ stageDependencies.Validate_Prod.validate.outputs['sfValidate.jobId'] ]
        strategy:
          runOnce:
            deploy:
              steps:
                - checkout: self
                  persistCredentials: true
                - template: templates/sf-setup.yml
                - bash: sf project deploy quick --job-id "$(jobId)" --target-org ci-org --wait 30
                  displayName: Quick deploy what was validated
                - bash: |
                    set -eo pipefail
                    TAG="prod-$(Build.BuildNumber)"
                    git tag "$TAG"
                    git push origin "$TAG"
                  displayName: Tag the release`;
  const RATING = 'force-app/main/default/objects/Delivery_Order__c/fields/Rating__c.field-meta.xml';

  // ===================== CLASS 19 =====================
  set(19, {
    mins: 120,
    topics: 'Organizations and projects, Agile work items, backlogs and sprints, importing a repo into Azure Repos, branch policies, linking commits and PRs to work items',
    slides: [
      { type: 'title', kicker: 'Class 19 · Part E begins', title: 'Azure DevOps Tour: Boards & Repos', sub: 'Pani planning, code — oke chota, okadaanitho okati link ayi', tags: ['📋 Boards', '🏃 Sprints', '🌿 Repos', '🛡️ Policies'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🏢', 'Organization & project', 'Where everything lives'], ['📋', 'Work items', 'Epic → Feature → Story → Task'], ['🏃', 'Sprints', 'Two-week plans and the taskboard'],
        ['🌿', 'Azure Repos', 'Bring your GitHub repo across'], ['🛡️', 'Branch policies', 'Rules every pull request must meet'], ['🔗', 'Traceability', 'Story ↔ branch ↔ commit ↔ PR']] },
      { type: 'image', title: 'Azure DevOps at a glance', src: 'assets/images/azure-devops-map.svg', alt: 'An organization holds projects; each project has Boards, Repos, Pipelines, Test Plans and Artifacts',
        hi: 'GitHub = code illu. Azure DevOps = code + planning + pipelines unna poorthi office. Chaala Salesforce companies ide vaadatayi.' },
      { type: 'table', title: 'GitHub words → Azure DevOps words', head: ['GitHub', 'Azure DevOps', 'Note'], rows: [
        ['Repository', 'Repo (in a project)', 'Many repos per project'], ['Issues / Projects', 'Boards: work items', 'Much richer planning'], ['Branch protection', 'Branch policies', 'Set per branch'],
        ['Merge pull request', 'Complete', 'Choose the merge type'], ['Required status check', 'Build validation', 'Class 21'], ['Actions workflow', 'YAML pipeline', 'Class 20']] },
      { type: 'cards', title: 'What is free?', cols: 3, cards: [
        ['👥', '5 Basic users', 'Full access: Boards, Repos, Pipelines'], ['👀', 'Stakeholders', 'Unlimited, free: view and update work items'], ['🌿', 'Repos', 'Unlimited private Git repositories'],
        ['🚀', 'Pipelines', '1 hosted job, 1,800 min/month — after linking an Azure subscription'], ['🖥️', 'Self-hosted', '1 free job on your own machine'], ['🔒', 'Public projects', 'Retired: every new project is private']] },

      { type: 'section', kicker: 'Part 1', title: 'Azure Boards', sub: 'Em cheyali, evaru chestunnaru, eppati varaku' },
      { type: 'table', title: 'Pick a process when you create the project', head: ['Process', 'Work item types', 'Used by'], rows: [
        ['Basic', 'Epic → Issue → Task', 'Small teams, learning'], ['<b>Agile</b>', 'Epic → Feature → <b>User Story</b> → Task, Bug', 'Most Salesforce teams; our choice'],
        ['Scrum', 'Epic → Feature → Product Backlog Item → Task', 'Strict Scrum teams'], ['CMMI', 'Epic → Feature → Requirement → Task', 'Regulated industries']] },
      { type: 'flow', title: 'Work item hierarchy (Agile)', cols: 5, steps: [
        ['Epic', 'Delivery tracking'], ['Feature', 'Delivery orders'], ['User Story', 'As a dispatcher I can rate a delivery'], ['Task', 'Add help text to Rating'], ['Bug', 'Rating accepts 7']],
        hi: 'Epic = pedda kala. Feature = oka bhaagam. Story = user avasaram. Task = developer pani.' },
      { type: 'cards', title: 'Sprints in Azure Boards', cols: 3, cards: [
        ['📅', 'Iterations', 'Sprint 1, Sprint 2… with dates'], ['📥', 'Sprint backlog', 'Stories the team commits to'], ['🗂️', 'Taskboard', 'To Do → In Progress → Done'],
        ['⏱️', 'Remaining work', 'Hours left on each task'], ['📉', 'Burndown', 'Are we on track?'], ['👤', 'Capacity', 'Hours each person has this sprint']] },

      { type: 'section', kicker: 'Part 2', title: 'Azure Repos & Branch Policies', sub: 'Ade Git — kotta illu, konni strict rules' },
      { type: 'term', title: 'Move your laptop to Azure Repos', lines: '# GitHub stays as a remote called github\n$ git remote rename origin github\n$ git remote add origin https://dev.azure.com/ORG/Acme%20Salesforce/_git/sf-devops-training\n$ git fetch origin\n$ git branch -u origin/develop develop\n$ git branch -u origin/main main\n$ git remote -v',
        note: 'Modati saari push/fetch chesinappudu Git Credential Manager browser lo sign-in terustundi. Password leda token type cheyalsina pani ledu.' },
      { type: 'table', title: 'Branch policies we use', head: ['Policy', 'Setting', 'Why'], rows: [
        ['Minimum reviewers', '1 (allow own approval when practising alone)', 'Four eyes on every change'], ['Linked work items', 'Required', 'Every change has a story or bug'],
        ['Comment resolution', 'Required', 'No ignored review comments'], ['Limit merge types', 'Merge (no fast-forward) or squash', 'Clean history; the pipeline relies on it'], ['Build validation', 'Class 21', 'Pipeline must pass']] },
      { type: 'term', title: 'Link code to work: #ID', lines: '# story 42 is linked when this commit reaches Azure Repos\n$ git commit -m "Add help text to Rating #42"\n# or create the branch from the work item:\n#   Work item → Development → Create branch\n# in the pull request:\n#   ☑ Complete associated work items after merging',
        side: [['🔗', '#42', 'Links the commit'], ['🌿', 'Branch from story', 'Linked automatically'], ['✅', 'On complete', 'Story moves to Closed']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔗', '#ID in commits does not link', 'Imported repos have <b>Commit mention linking</b> off: Repo settings → turn it on.'], ['⛔', 'TF402455: Pushes to this branch are not permitted', 'The branch has policies: push a feature branch and open a PR.'],
        ['🔑', 'Authentication failed on push', 'Sign in again through Git Credential Manager, or check you are in the project.'], ['🧾', 'Policy: work items must be linked', 'Add the story in the PR’s Work items section.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🏢', 'Org → project', 'Boards, Repos, Pipelines…'], ['📋', 'Agile work items', 'Epic → Feature → Story → Task'], ['🌿', 'Azure Repos', 'Import, remotes, #ID linking'], ['🛡️', 'Branch policies', 'Reviewers, work items, comments, merge types']],
        homework: ['Write three user stories for the Delivery app with acceptance criteria.', 'Why might a company require a linked work item on every PR?', 'Compare GitHub branch protection with Azure branch policies.', 'Interview: how do you trace a Production change back to its requirement?'] },
      { type: 'title', kicker: 'Welcome to Azure DevOps!', title: 'Questions?', sub: 'Story nunchi Production varaku — prati adugu ki record.', tags: ['Next class → Azure Pipelines: YAML & secure files'] }
    ],
    lab: {
      title: 'Plan a sprint and ship a story through Azure Repos', time: 80,
      goal: 'Create an Azure DevOps project, plan a sprint, move your repository to Azure Repos, protect develop and main, and take one story from branch to completed pull request.',
      before: ['Your <code>sf-devops-training</code> repository on GitHub (public since Class 17), with develop and main.', 'A Microsoft account (Outlook, Hotmail, or your work account).'],
      steps: [
        { t: 'Create an organization', do: 'Go to <b>dev.azure.com</b> and sign in. Create a new organization, for example <b>acme-training-yourname</b>, in the region nearest you.', see: 'An empty organization page at <code>dev.azure.com/acme-training-yourname</code>.' },
        { t: 'Create the project', do: '<b>+ New project</b>. Name: <b>Acme Salesforce</b>. Visibility: <b>Private</b>. Advanced: Version control <b>Git</b>, Work item process <b>Agile</b>. Create.', see: 'The project home page with Boards, Repos, Pipelines in the left menu.' },
        { t: 'Build the backlog', do: 'Boards → <b>Backlogs</b>. Use the level switcher to create an <b>Epic</b> “Delivery tracking”, a <b>Feature</b> “Delivery orders” under it, and two <b>User Stories</b> under the Feature: “As a dispatcher I can rate a delivery” and “As a manager I can see fragile deliveries”. Give each story 3 story points and acceptance criteria.',
          see: 'A tree: Epic → Feature → 2 stories. Note the story IDs (for example 3 and 4).' },
        { t: 'Plan Sprint 1', do: 'Project settings → Boards → <b>Team configuration → Iterations</b>: set dates for Sprint 1 (two weeks from today). Back in Boards → Backlogs, drag both stories onto <b>Sprint 1</b>. Open Boards → <b>Sprints → Taskboard</b> and add a Task “Add help text to Rating” with 2 hours remaining work.',
          see: 'Sprint 1 with two stories and one task on the taskboard.' },
        { t: 'Import your repository', do: 'Repos → the repo dropdown at the top → <b>Import repository</b>. Clone URL: <code>https://github.com/YOUR-NAME/sf-devops-training.git</code>. Name: <b>sf-devops-training</b>. Import.', see: 'All your files, branches (develop, main) and tags (prod-…) in Azure Repos.', fix: [['Requires authentication', 'The GitHub repo is private: tick Requires Authorization and use a GitHub token, or make it public.']] },
        { t: 'Turn on commit mention linking', do: 'Project settings → Repos → <b>Repositories → sf-devops-training → Settings</b>. Turn on <b>Commit mention linking</b> and <b>Commit mention work item resolution</b>.', see: 'Both switches on. Importing a repository turns them off.' },
        { t: 'Point your laptop at Azure Repos', do: 'Copy the clone URL from Repos → <b>Clone</b>. In VS Code’s terminal:', cmd: 'git remote rename origin github\ngit remote add origin PASTE-AZURE-CLONE-URL\ngit fetch origin\ngit switch develop\ngit branch -u origin/develop develop\ngit branch -u origin/main main\ngit remote -v',
          see: '<b>origin</b> is Azure, <b>github</b> is GitHub. A browser sign-in may open the first time.', fix: [['Authentication failed', 'Make sure you sign in with the same Microsoft account that owns the organization.']] },
        { t: 'Protect develop', do: 'Repos → <b>Branches</b> → develop → ⋯ → <b>Branch policies</b>. Turn on: Require a minimum number of reviewers = 1 (tick <b>Allow requestors to approve their own changes</b>), Check for linked work items = <b>Required</b>, Check for comment resolution = <b>Required</b>, Limit merge types = <b>Basic merge (no fast-forward)</b> and <b>Squash merge</b> only.',
          see: 'develop shows a policy icon in the branch list.' },
        { t: 'Protect main the same way', do: 'Repeat step 8 for <b>main</b>.', see: 'Both branches have policies. Direct pushes are now refused.' },
        { t: 'Create a branch from the story', do: 'Open the story “As a dispatcher I can rate a delivery”. In <b>Development</b> click <b>Create branch</b>: name <b>feature/STORYID-rating-help</b>, based on <b>develop</b>. Then on your laptop:', cmd: 'git fetch origin\ngit switch feature/STORYID-rating-help',
          see: 'You are on the new branch, and the story’s Development section lists it.' },
        { t: 'Change something and link it', do: 'Open <code>' + RATING + '</code> and add this line just above <code>&lt;label&gt;</code>. Use your story ID in the commit message.', cmd: '    <inlineHelpText>1 = poor, 5 = excellent</inlineHelpText>\n\ngit add .\ngit commit -m "Add help text to Rating #STORYID"\ngit push',
          see: 'The push succeeds. The story’s Development section now shows the commit.' },
        { t: 'Open the pull request', do: 'Repos → <b>Pull requests → New pull request</b>: from your branch into <b>develop</b>. The story appears under Work items. Create it. Then add a comment on the changed line, for example “Is 5 the maximum?”.', see: 'The PR shows the policies: reviewer, work item ✓, comments ✗ (one is active).' },
        { t: 'Resolve, approve, complete', do: 'Reply to your comment and click <b>Resolve</b>. Click <b>Approve</b>. Click <b>Complete</b>: merge type <b>Merge (no fast-forward)</b>, tick <b>Complete associated work items after merging</b> and <b>Delete branch</b>. Complete merge.', see: 'The PR is Completed.' },
        { t: 'See the whole trail', do: 'Open the story again. Then update your laptop.', cmd: 'git switch develop\ngit pull', see: 'The story is <b>Closed</b>, and its Development section links the branch, the commit and the pull request.' }
      ],
      finish: 'You planned a sprint and shipped a story: work item → branch → linked commit → reviewed PR → closed story, all in Azure DevOps.',
      challenge: 'Add a <b>Bug</b> “Rating accepts 7”, fix it with a validation rule on Rating (1–5), and take it through the same branch → PR → complete flow.'
    }
  });

  // ===================== CLASS 20 =====================
  set(20, {
    mins: 120,
    topics: 'Agents and parallel jobs, YAML pipeline anatomy, tasks vs scripts, predefined variables, variable groups, secure files, Key Vault, first CI and a JWT login pipeline',
    slides: [
      { type: 'title', kicker: 'Class 20 · Azure Pipelines', title: 'Azure Pipelines: YAML & Secure Files', sub: 'GitHub lo chesina ade CI — ippudu Azure paddhati lo', tags: ['🧩 YAML', '🖥️ Agents', '📚 Library', '🔐 Secure files'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🖥️', 'Agents', 'Microsoft-hosted or your own'], ['🧩', 'YAML anatomy', 'Trigger → stages → jobs → steps'], ['🔧', 'Tasks vs bash', 'Ready-made vs your commands'],
        ['🧮', 'Variables', 'Three syntaxes, one idea'], ['📚', 'Library', 'Variable groups and secure files'], ['🤖', 'JWT login', 'The pipeline logs in to acme-dev']] },
      { type: 'image', title: 'Anatomy of an Azure YAML pipeline', src: 'assets/images/azure-yaml-anatomy.svg', alt: 'A trigger starts a pipeline with stages, jobs and steps; the Library holds variable groups and secure files' },
      { type: 'table', title: 'GitHub Actions → Azure Pipelines', head: ['GitHub Actions', 'Azure Pipelines'], rows: [
        ['<code>.github/workflows/ci.yml</code>', 'Any YAML file you choose: <code>pipelines/ci.yml</code>'], ['<code>on: push</code>', '<code>trigger:</code>'], ['<code>runs-on: ubuntu-latest</code>', '<code>pool: { vmImage: ubuntu-latest }</code>'],
        ['<code>uses: actions/setup-node@v7</code>', '<code>task: UseNode@1</code>'], ['<code>run: npm ci</code>', '<code>bash: npm ci</code>'], ['Secrets', 'Secret variables, variable groups, secure files'], ['Runner', 'Agent']] },
      { type: 'term', title: 'Your first pipeline: ci.yml (short)', lines: 'trigger:\n  branches:\n    include: [develop, main]\npool:\n  vmImage: ubuntu-latest\nsteps:\n  - checkout: self\n  - task: UseNode@1\n    inputs:\n      version: \'24.x\'\n  - bash: npm ci\n    displayName: Install project tools\n  - bash: npm run test:unit:coverage\n    displayName: Jest tests',
        side: [['⚡', 'trigger', 'Push to develop or main'], ['🖥️', 'pool', 'A fresh Microsoft VM'], ['🏷️', 'displayName', 'The name you see in logs']] },
      { type: 'cards', title: 'Getting an agent to run on', cols: 3, cards: [
        ['☁️', 'Microsoft-hosted', 'Free tier after you link an Azure subscription (Organization settings → Billing)'], ['⏱️', 'Free tier limits', '1 job at a time, 60 min per run, 1,800 min a month'], ['🖥️', 'Self-hosted', 'Your laptop or a server as agent: free, 1 job at a time'],
        ['🚫', 'No hosted parallelism', 'Error until the free tier is on'], ['🐧', 'ubuntu-latest', 'Same images as GitHub runners'], ['🧰', 'Pre-installed', 'Node, Java, Python, Git; not the sf CLI']] },
      { type: 'compare', title: 'Tasks vs script steps',
        left: { head: '🔧 task:', items: ['Ready-made, with a form of inputs', '<code>UseNode@1</code>, <code>DownloadSecureFile@1</code>', '<code>@1</code> = major version', 'From Microsoft or the Marketplace'] },
        right: { head: '⌨️ bash: / pwsh: / script:', kind: 'good', items: ['Your own commands', '<code>bash</code> on Linux agents', 'Does <b>not</b> stop on the first error…', '…so start long scripts with <code>set -eo pipefail</code>'] } },
      { type: 'table', title: 'Three ways to read a variable', head: ['Syntax', 'Filled in', 'Use for'], rows: [
        ['<code>$(SF_USERNAME)</code>', 'Just before the step runs', 'Most of the time'], ['<code>${{ variables.x }}</code>', 'When the YAML is read (compile time)', 'Templates, conditions on structure (Class 22)'],
        ['<code>$[ variables.x ]</code>', 'At run time, as an expression', 'Values from earlier stages (Class 21)']],
        hi: 'Modatlo <code>$(peru)</code> matrame gurtu pettukondi. Migilina rendu Class 21–22 lo vastayi.' },
      { type: 'table', title: 'Predefined variables you will use', head: ['Variable', 'Example or use'], rows: [
        ['<code>$(Build.SourceBranch)</code>', '<code>refs/heads/develop</code>'], ['<code>$(Build.BuildNumber)</code>', '<code>20261209.1</code>'], ['<code>$(System.PullRequest.TargetBranch)</code>', 'The PR target (build validation runs only)'],
        ['<code>$(Build.ArtifactStagingDirectory)</code>', 'Put files to publish here'], ['<code>$(Pipeline.Workspace)</code>', 'Where artifacts are downloaded'], ['<code>$(Build.Reason)</code>', 'IndividualCI, PullRequest, Manual…']] },

      { type: 'section', kicker: 'Part 2', title: 'Secrets in Azure DevOps', sub: 'Library: variable groups + secure files' },
      { type: 'image', title: 'Where pipeline secrets live', src: 'assets/images/ado-secrets-keyvault.jpg', alt: 'Variable groups, secure files and Azure Key Vault feed the pipeline, which logs in to Salesforce with JWT',
        note: 'Key Vault optional — Azure subscription unte variable group ni Key Vault ki link cheyochu.' },
      { type: 'term', title: 'Using the Library in YAML', lines: 'variables:\n  - group: salesforce-dev        # SF_USERNAME, SF_CLIENT_ID\nsteps:\n  - task: DownloadSecureFile@1\n    name: jwtKey\n    inputs:\n      secureFile: server.key\n  - bash: sf org login jwt --username "$(SF_USERNAME)" --client-id "$(SF_CLIENT_ID)" --jwt-key-file "$(jwtKey.secureFilePath)" --alias ci-org',
        side: [['📚', 'group:', 'Loads the variables'], ['🔐', 'Secure file', 'Deleted after the job'], ['🔒', 'Lock icon', 'Makes a value secret: ***']] },
      { type: 'cards', title: 'First run: “needs permission”', cols: 3, cards: [
        ['✋', 'What you see', 'This pipeline needs permission to access 2 resources'], ['✅', 'What to do', 'View → <b>Permit</b> → Permit'], ['🛡️', 'Why', 'Not every pipeline may read every secret'],
        ['📚', 'Variable group', 'Pipeline permissions in Library'], ['🔐', 'Secure file', 'Pipeline permissions on the file'], ['🌍', 'Environment', 'Same idea (Class 21)']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🚫', 'No hosted parallelism has been purchased or granted', 'Link an Azure subscription (Organization settings → Billing), or use a self-hosted agent.'], ['🔐', 'Secure file server.key could not be found', 'The name must match the uploaded file name exactly, and be permitted.'],
        ['📚', 'Variable group was not found or is not authorized', 'Check the group name, then Permit the pipeline.'], ['😶', 'A step failed but the job is green', 'Add <code>set -eo pipefail</code> to multi-line bash scripts.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧩', 'trigger · pool · steps', 'The skeleton of every pipeline'], ['🔧', 'task vs bash', 'Ready-made vs your commands'], ['📚', 'Library', 'Variable groups + secure files'], ['🤖', 'JWT login', 'Pipeline in acme-dev, no password']],
        homework: ['Translate your GitHub ci.yml into Azure YAML from memory, then compare.', 'When would you choose a self-hosted agent?', 'Why should SF_CLIENT_ID be marked secret even though it is not a password?', 'Interview: where do you keep pipeline secrets in Azure DevOps?'] },
      { type: 'title', kicker: 'Azure pipeline running!', title: 'Questions?', sub: 'Ippudu Azure kuda org lo login avvagaladu.', tags: ['Next class → PR checks & multi-stage deploy'] }
    ],
    lab: {
      title: 'Your first Azure pipelines', time: 80,
      goal: 'Turn on hosted agents, run the CI checks in Azure Pipelines, store the JWT key and login in the Library, and run a pipeline that logs in to acme-dev.',
      before: ['Class 19 done: your project, the repo in Azure Repos, and policies on develop and main.', 'From Class 12: <code>jwt/server.key</code>, the acme-dev consumer key and username.'],
      steps: [
        { t: 'Turn on the free hosted agent', do: 'Organization settings → <b>Billing</b> → <b>Set up billing</b> and choose an Azure subscription. No subscription? Create a free one at azure.microsoft.com/free first. Then open Organization settings → <b>Parallel jobs</b>.',
          see: 'Microsoft-hosted: <b>1 free</b> parallel job, 1,800 minutes.', fix: [['You cannot add an Azure subscription', 'Use your laptop as a self-hosted agent: Organization settings → Agent pools → Default → <b>New agent</b> and follow the steps. In every pipeline change <code>vmImage: ubuntu-latest</code> to <code>name: Default</code>. On Windows, add <code>C:\\Program Files\\Git\\bin</code> to PATH first so <code>bash</code> steps work.']] },
        { t: 'Create the story and branch', do: 'Boards: add a User Story “Azure CI pipeline” to Sprint 1. In its Development section create the branch <b>feature/STORYID-azure-ci</b> from develop.', cmd: 'git fetch origin\ngit switch feature/STORYID-azure-ci', see: 'You are on the new branch.' },
        { t: 'Write the CI pipeline', do: 'Create the folder <code>pipelines</code> and the file <code>pipelines/ci.yml</code> with this.', cmd: AZ_CI, see: 'Seven steps after checkout, ending with publishing the reports.' },
        { t: 'Push it', cmd: 'git add pipelines\ngit commit -m "Azure CI pipeline #STORYID"\ngit push', see: 'The branch on Azure Repos with the new file.' },
        { t: 'Create the pipeline in Azure', do: 'Pipelines → <b>New pipeline</b> → <b>Azure Repos Git</b> → sf-devops-training → <b>Existing Azure Pipelines YAML file</b>. Branch: your feature branch. Path: <code>/pipelines/ci.yml</code>. Continue → <b>Run</b>.',
          see: 'The run starts. Click the job to watch each step live.', fix: [['No hosted parallelism has been purchased or granted', 'Step 1 is not done yet (it can take a few minutes after linking billing).']] },
        { t: 'Name it and read the results', do: 'When it finishes: Pipelines → ⋯ on the pipeline → <b>Rename/move</b> → <b>CI</b>. In the run summary click <b>1 published</b> and download <b>reports</b>.', see: 'All steps green and <code>code-analyzer-results.html</code> in the artifact.', fix: [['Prettier failed', 'Run <code>npm run prettier</code>, commit, push.']] },
        { t: 'Upload the JWT key', do: 'Pipelines → <b>Library → Secure files → + Secure file</b>. Upload <code>jwt/server.key</code> from your project folder.', see: '<b>server.key</b> in the Secure files list.' },
        { t: 'Create the dev variable group', do: 'Library → <b>+ Variable group</b>. Name: <b>salesforce-dev</b>. Add <b>SF_USERNAME</b> (your acme-dev username) and <b>SF_CLIENT_ID</b> (the consumer key). Click the lock on SF_CLIENT_ID. Save.', see: 'The group with two variables; the client ID shows as ******.' },
        { t: 'Write the login check pipeline', do: 'Create <code>pipelines/org-check.yml</code> with this.', cmd: AZ_ORG_CHECK, see: 'A manual pipeline: <code>trigger: none</code>.' },
        { t: 'Run it and permit access', do: 'Commit and push, then create a new pipeline from <code>/pipelines/org-check.yml</code> on your branch and Run. It stops with <b>needs permission to access 2 resources</b>: View → <b>Permit</b> each.', cmd: 'git add pipelines\ngit commit -m "Org login check pipeline #STORYID"\ngit push',
          see: 'The run continues after you permit.' },
        { t: 'Read the login log', do: 'Open the steps <b>Log in to acme-dev with JWT</b> and <b>Ask the org who it is</b>.', see: 'The client ID is <b>***</b>. The query shows your org name and <b>Developer Edition</b>. Rename this pipeline <b>Org check</b>.', fix: [['user hasn’t approved this consumer', 'Pre-authorise the user in the External Client App (Class 12, step 6).']] },
        { t: 'Merge through a pull request', do: 'Open a PR into develop. The story is linked. Approve and complete (no fast-forward, complete the work item).', see: 'After the merge, the <b>CI</b> pipeline runs again on develop by itself (its trigger).' }
      ],
      finish: 'Azure Pipelines now runs your quality checks on every push, and a pipeline can log in to acme-dev using a key from the Library.',
      challenge: 'Add <code>- bash: env | sort</code> to org-check.yml and run it. Which predefined variables do you recognise? Is SF_CLIENT_ID in the list? (It should not be: secrets are not environment variables unless you map them.)'
    }
  });

  // ===================== CLASS 21 =====================
  set(21, {
    mins: 120,
    topics: 'Build validation policies, delta PR validation in Azure, multi-stage YAML, conditions, output variables across stages, environments with approvals and checks, tagging releases',
    slides: [
      { type: 'title', kicker: 'Class 21 · Gates and stages', title: 'Azure PR Checks & Multi-Stage Deploy', sub: 'PR ki validate, merge ki deploy, Production ki approval', tags: ['🛡️ Build validation', '🏗️ Stages', '🌍 Environments', '✋ Approvals'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🛡️', 'Build validation', 'A pipeline every PR must pass'], ['🔺', 'Delta validate', 'Only the PR’s changes, in acme-dev'], ['🏗️', 'Stages', 'Dev, validate, release in one file'],
        ['📤', 'Output variables', 'Pass the job ID between stages'], ['🌍', 'Environments', 'Approvals and checks'], ['🏷️', 'Tags', 'Mark what is in Production']] },
      { type: 'image', title: 'Branch policies guard every pull request', src: 'assets/images/azure-pr-policies.svg', alt: 'A pull request into develop must satisfy reviewers, linked work items, two build validations and comment resolution before it can be completed' },
      { type: 'compare', title: 'Where PR checks come from',
        left: { head: '🐙 GitHub', items: ['<code>on: pull_request</code> in the workflow', 'Then mark the check required', 'Lives in the YAML'] },
        right: { head: '🔷 Azure Repos', kind: 'good', items: ['A <b>Build validation</b> branch policy', '<code>pr:</code> in YAML is <b>ignored</b> for Azure Repos', 'Lives in the branch settings', 'Use <code>trigger: none</code> for PR-only pipelines'] } },
      { type: 'term', title: 'pr-validate.yml: the important lines', lines: 'trigger: none        # started by the branch policy\nvariables:\n  - group: salesforce-dev\n  - name: targetBranch\n    value: $[ replace(variables[\'System.PullRequest.TargetBranch\'], \'refs/heads/\', \'\') ]\nsteps:\n  - checkout: self\n    fetchDepth: 0    # new pipelines fetch only 1 commit!\n  ...\n  - bash: sf sgd source delta --from "origin/$(targetBranch)" --to HEAD ...',
        note: '<code>$[ ]</code> = runtime expression. <code>refs/heads/develop</code> ni <code>develop</code> ga maarchindi.' },
      { type: 'cards', title: 'Build validation settings', cols: 3, cards: [
        ['🔧', 'Build pipeline', 'Which pipeline to run'], ['⚡', 'Trigger: Automatic', 'Runs when the PR is opened or updated'], ['❗', 'Required', 'Complete is blocked until it passes'],
        ['⏳', 'Build expiration', 'Re-run when develop changes'], ['📁', 'Path filter', 'e.g. only <code>/force-app/*</code>'], ['🏷️', 'Display name', 'What reviewers see on the PR']] },

      { type: 'section', kicker: 'Part 2', title: 'Multi-Stage Deploy', sub: 'Oke YAML: develop → acme-dev, main → approval → acme-prod' },
      { type: 'term', title: 'Stages with conditions', lines: 'stages:\n  - stage: Deploy_Dev\n    condition: eq(variables[\'Build.SourceBranch\'], \'refs/heads/develop\')\n  - stage: Validate_Prod\n    dependsOn: []      # do not wait for Deploy_Dev\n    condition: eq(variables[\'Build.SourceBranch\'], \'refs/heads/main\')\n  - stage: Release_Prod\n    dependsOn: Validate_Prod\n    jobs:\n      - deployment: release\n        environment: production',
        side: [['🌿', 'condition', 'Which branch runs which stage'], ['🔗', 'dependsOn', 'Order between stages'], ['🌍', 'deployment job', 'Waits for the environment checks']] },
      { type: 'term', title: 'Passing the job ID to the next stage', lines: '# Validate_Prod, job validate\n- bash: |\n    echo "##vso[task.setvariable variable=jobId;isOutput=true]$JOB_ID"\n  name: sfValidate\n# Release_Prod, deployment job\nvariables:\n  jobId: $[ stageDependencies.Validate_Prod.validate.outputs[\'sfValidate.jobId\'] ]\n# later step\n- bash: sf project deploy quick --job-id "$(jobId)" --target-org ci-org',
        side: [['📤', '##vso[…]', 'A logging command sets the variable'], ['🏷️', 'name:', 'Needed to find the step'], ['🧭', 'Stage.Job.Step', 'The full path']] },
      { type: 'cards', title: 'Environments: approvals and checks', cols: 3, cards: [
        ['✋', 'Approvals', 'Named people must approve'], ['🌿', 'Branch control', 'Only <code>refs/heads/main</code> may deploy'], ['🕘', 'Business hours', 'Deploy only in a time window'],
        ['🔒', 'Exclusive lock', 'One run at a time'], ['📜', 'Deployment history', 'Which run, which commits, which work items'], ['🆓', 'Free', 'Works in private projects']] },
      { type: 'cards', title: 'Deployment jobs: three surprises', cols: 3, cards: [
        ['📥', 'No checkout by default', 'Add <code>- checkout: self</code>'], ['🏷️', 'No tags by default', 'New pipelines: add <code>fetchTags: true</code>'], ['🌊', 'Shallow by default', 'Add <code>fetchDepth: 0</code> for history'],
        ['🔑', 'Push a tag', '<code>persistCredentials: true</code> on checkout'], ['🛡️', 'Build Service permission', 'Repo security → <b>Create tag: Allow</b>'], ['🔁', 'HEAD~1', 'Works because merges are no-ff or squash']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🌿', 'fatal: bad revision origin/develop', 'Add <code>fetchDepth: 0</code> to checkout.'], ['🏷️', 'fatal: No names found (git describe)', 'Add <code>fetchTags: true</code>; make sure a prod-* tag exists.'],
        ['🔒', 'TF401027: You need the Git \'GenericContribute\' / CreateTag permission', 'Give the project Build Service <b>Create tag</b> on the repo.'], ['⏳', 'Release stage never starts', 'Open the run and approve: Review → Approve.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🛡️', 'Build validation', 'The Azure way to require checks'], ['🏗️', 'Stages + conditions', 'One file, many targets'], ['📤', 'Output variables', 'stageDependencies…outputs[…]'], ['🌍', 'Environments', 'Approvals and branch control']],
        homework: ['Why does Azure ignore <code>pr:</code> triggers for Azure Repos?', 'Write the expression that reads <code>changed</code> from Validate_Prod at stage level.', 'What extra checks would you add to the production environment?', 'Interview: describe your Azure DevOps release pipeline.'] },
      { type: 'title', kicker: 'Gated releases in Azure!', title: 'Questions?', sub: 'Prati PR validate, prati release approve.', tags: ['Next class → Templates, artifacts & releases'] }
    ],
    lab: {
      title: 'PR validation and a gated release in Azure', time: 90,
      goal: 'Validate every PR’s changes in acme-dev through branch policies, deploy develop to acme-dev on merge, and release main to acme-prod after an approval.',
      before: ['Class 20 done: CI pipeline, the secure file and the salesforce-dev group.', 'The acme-prod External Client App and username from Class 17.', 'prod-* tags in your repository (imported from GitHub in Class 19).'],
      steps: [
        { t: 'Create the prod variable group', do: 'Library → <b>+ Variable group</b> <b>salesforce-prod</b>: SF_USERNAME (acme-prod username) and SF_CLIENT_ID (acme-prod consumer key, locked). Save.', see: 'Two groups: salesforce-dev and salesforce-prod.' },
        { t: 'Create the production environment', do: 'Pipelines → <b>Environments → New environment</b>: name <b>production</b>, Resource: None. Then ⋯ → <b>Approvals and checks</b> → + <b>Approvals</b>: add yourself, keep “Allow approvers to approve their own runs” ticked. Add a second check: <b>Branch control</b>, allowed branches <code>refs/heads/main</code>.',
          see: 'production with two checks.' },
        { t: 'Let pipelines push tags', do: 'Project settings → Repos → <b>Repositories → sf-devops-training → Security</b>. Select <b>Acme Salesforce Build Service (your-org)</b> and set <b>Create tag</b> to <b>Allow</b>.', see: 'Create tag: Allow for the Build Service user.' },
        { t: 'Story, branch and the two pipeline files', do: 'Create a story “Azure deploy pipeline” and a branch <b>feature/STORYID-azure-deploy</b> from develop (as before). Create <code>pipelines/pr-validate.yml</code>:', cmd: AZ_PR_21, see: 'The file saved. Next step adds the deploy file.' },
        { t: 'The deploy pipeline', do: 'Create <code>pipelines/deploy.yml</code> with this.', cmd: AZ_DEPLOY_21, see: 'Three stages: Deploy_Dev, Validate_Prod, Release_Prod.' },
        { t: 'Push and register both pipelines', cmd: 'git add pipelines\ngit commit -m "Azure PR validation and deploy pipelines #STORYID"\ngit push', do: 'After pushing: Pipelines → New pipeline → Azure Repos Git → sf-devops-training → Existing YAML → your branch → <code>/pipelines/pr-validate.yml</code> → ⌄ next to Run → <b>Save</b>. Rename it <b>PR validate</b>. Do the same for <code>/pipelines/deploy.yml</code> and name it <b>Deploy</b>.', see: 'Four pipelines: CI, Org check, PR validate, Deploy.' },
        { t: 'Add build validation to develop', do: 'Repos → Branches → develop → <b>Branch policies → Build validation +</b>: pipeline <b>PR validate</b>, Trigger Automatic, Policy requirement <b>Required</b>, Build expiration <b>Immediately when develop is updated</b>, Display name <b>Validate in acme-dev</b>. Add a second one for <b>CI</b> named <b>Quality checks</b>.', see: 'Two build validation policies on develop.' },
        { t: 'Open the pull request', do: 'Open a PR from your branch into develop.', see: 'Both validations queue. PR validate stops on <b>needs permission</b> the first time: Permit. Its log says <b>No Salesforce changes in force-app</b>.', fix: [['bad revision origin/develop', 'Check <code>fetchDepth: 0</code> in the checkout step.']] },
        { t: 'Complete it and watch Deploy', do: 'Approve and complete (no fast-forward). Open Pipelines → <b>Deploy</b>.', see: 'A run on develop: <b>Deploy_Dev</b> runs (permit the resources), finds nothing to deploy; Validate_Prod and Release_Prod are skipped.' },
        { t: 'Ship a real change to acme-dev', do: 'New story “Fragile deliveries”, branch from it. Generate a Checkbox field <b>Fragile</b> on Delivery Order, commit with <b>#STORYID</b>, push, open a PR into develop.', cmd: 'sf schema generate field --label "Fragile" --object force-app/main/default/objects/Delivery_Order__c\ngit add .\ngit commit -m "Add Fragile checkbox #STORYID"\ngit push',
          see: 'Validate in acme-dev lists <b>Delivery_Order__c.Fragile__c</b> and runs Apex tests. Complete the PR: Deploy_Dev deploys Fragile to acme-dev.' },
        { t: 'Protect main the same way', do: 'Add the same two build validation policies to <b>main</b>.', see: 'main: reviewers, work items, comments, merge types, two validations.' },
        { t: 'Open the release pull request', do: 'New PR: <b>develop → main</b>, title “Release: Fragile deliveries”, link the story. When all policies pass, complete it.', see: 'A Deploy run on main: <b>Validate in acme-prod</b> finds the changes since the last prod-* tag and validates with Apex tests.' },
        { t: 'Approve the release', do: 'The run shows <b>Release to acme-prod: Waiting</b>. Click <b>Review → Approve</b>.', see: 'Quick deploy in seconds, then <b>Tag the release</b> pushes <code>prod-YYYYMMDD.N</code>.', fix: [['TF401027 … CreateTag', 'Step 3: Create tag for the Build Service.'], ['No names found', 'No prod-* tag yet: <code>git tag prod-0 origin/main</code> and <code>git push origin prod-0</code> before the release.']] },
        { t: 'Check everything', do: 'Look in three places.', cmd: 'sf org open --target-org acme-prod --path lightning/setup/ObjectManager/home', see: 'Fragile is live in acme-prod; Repos → <b>Tags</b> shows the new prod tag; Pipelines → Environments → <b>production</b> lists the deployment with its commits and work items.' }
      ],
      finish: 'Azure DevOps now gives you the full release flow: policies on every PR, automatic dev deploys, and approved, tagged Production releases.',
      challenge: 'Add a <b>Business hours</b> check to the production environment so releases can only run on weekdays between 10:00 and 17:00 IST. What happens to a release started at 20:00?'
    }
  });

  // ===================== CLASS 22 =====================
  set(22, {
    mins: 120,
    topics: 'Step, job and stage templates with parameters, template expressions, extends, build once deploy many with pipeline artifacts, environments history, dashboards and badges',
    slides: [
      { type: 'title', kicker: 'Class 22 · Part E capstone', title: 'Azure Templates, Artifacts & Releases', sub: 'Copy-paste vaddu — oke template, anni pipelines', tags: ['🧩 Templates', '📦 Artifacts', '🏗️ Build once', '📊 Dashboards'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🧩', 'Templates', 'Steps you write once'], ['🎛️', 'Parameters', 'Make a template flexible'], ['🧠', 'Template expressions', '<code>${{ if }}</code> at compile time'],
        ['📦', 'Pipeline artifacts', 'Save files between stages'], ['🏗️', 'Build once, deploy many', 'Same delta everywhere'], ['📊', 'Dashboards', 'The release at a glance']] },
      { type: 'compare', title: 'Copy-paste vs templates',
        left: { head: '📋 Copy-paste (Class 21)', items: ['Install + login written 4 times', 'Fix a bug in 4 places', 'Files drift apart', 'deploy.yml ~140 lines'] },
        right: { head: '🧩 Templates', kind: 'good', items: ['<code>templates/sf-setup.yml</code> once', 'Fix it once, every pipeline gets it', 'Same behaviour everywhere', 'deploy.yml reads like a plan'] } },
      { type: 'term', title: 'A steps template with parameters', lines: '# pipelines/templates/sf-setup.yml\nparameters:\n  - name: installDelta\n    type: boolean\n    default: false\nsteps:\n  - task: UseNode@1\n    inputs: { version: \'24.x\' }\n  - bash: npm install --global @salesforce/cli\n  - ${{ if eq(parameters.installDelta, true) }}:\n      - bash: echo y | sf plugins install sfdx-git-delta',
        side: [['🎛️', 'parameters', 'Typed: boolean, string, object…'], ['🧠', '${{ if }}', 'Adds steps only when true'], ['📁', 'Path', 'Relative to the calling file']] },
      { type: 'term', title: 'Using it', lines: 'steps:\n  - checkout: self\n    fetchDepth: 0\n  - template: templates/sf-setup.yml\n    parameters:\n      installDelta: true\n  - template: templates/sf-delta.yml\n    parameters:\n      from: origin/$(targetBranch)',
        note: 'Pipeline → Edit → ⋯ → <b>Download full YAML</b>: templates nimpi poorthi file chupistundi.' },
      { type: 'table', title: 'Kinds of templates', head: ['Kind', 'Contains', 'Example'], rows: [
        ['Steps', 'A list of steps', 'Install sf + JWT login'], ['Jobs', 'One or more jobs', 'A standard test job'], ['Stages', 'Whole stages', 'A full “deploy to an org” stage'],
        ['Variables', 'Shared variables', 'API version, test level'], ['<code>extends</code>', 'The pipeline must start from this template', 'Security: enforce required steps']],
        hi: '<code>extends</code> tho company ila cheppochu: “prati pipeline lo security scan tappakunda undali”.' },
      { type: 'image', title: 'Build once, deploy many', src: 'assets/images/azure-build-once.svg', alt: 'A Build stage creates a delta artifact; Deploy_Dev, Validate_Prod and Release_Prod all use the same artifact' },
      { type: 'term', title: 'Publish once, download everywhere', lines: '# Build stage\n- publish: $(Build.ArtifactStagingDirectory)/delta\n  artifact: delta\n# any later stage\n- download: current\n  artifact: delta\n- bash: sf project deploy start --manifest "$(Pipeline.Workspace)/delta/package/package.xml" ...',
        side: [['📦', 'publish', 'Saved with the run'], ['📥', 'download: current', 'From this same run'], ['🗂️', 'Pipeline.Workspace', 'Where it lands']] },
      { type: 'cards', title: 'Pipeline artifacts vs Azure Artifacts', cols: 2, cards: [
        ['📦', 'Pipeline artifacts', 'Files saved by a run (our delta, reports). Kept with the run.'], ['🏪', 'Azure Artifacts', 'Package feeds: npm, NuGet, Maven. Share libraries between teams.'],
        ['🧾', 'Classic release pipelines', 'Older click-based releases. Still seen at work; new work uses YAML stages.'], ['🌍', 'Environments', 'YAML’s replacement for release stages, with history and checks.']] },
      { type: 'cards', title: 'Dashboards and badges', cols: 3, cards: [
        ['📊', 'Dashboard', 'Overview → Dashboards → New'], ['🏗️', 'Build history', 'Last runs of Deploy'], ['🌍', 'Deployment status', 'Which stage is where'],
        ['📉', 'Sprint burndown', 'Work left this sprint'], ['🐞', 'Query tile', 'Number of open bugs'], ['🏷️', 'Status badge', 'Pipeline ⋯ → Status badge → README']] },
      { type: 'table', title: 'GitHub Actions or Azure DevOps?', head: ['', 'GitHub Actions', 'Azure DevOps'], rows: [
        ['Planning', 'Issues, Projects', 'Boards: full Agile/Scrum'], ['PR checks', 'In the workflow + required checks', 'Branch policies + build validation'], ['Secrets', 'Secrets, environments', 'Library, secure files, Key Vault'],
        ['Approvals', 'Environments (public repo on Free)', 'Environments: free in private projects'], ['Reuse', 'Reusable workflows, composite actions', 'Templates, extends'], ['Common in', 'Product companies, open source', 'Enterprises, Microsoft shops, many SIs']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🧩', 'Templates', 'steps · jobs · stages · extends'], ['🎛️', 'Parameters', '${{ parameters.x }}'], ['📦', 'Artifacts', 'publish / download: current'], ['🏗️', 'Build once', 'Same delta to every org']],
        homework: ['Turn the Validate_Prod stage into a <b>stage template</b> with an org parameter.', 'Why is “build once, deploy many” safer than building in each stage?', 'Design a dashboard for your release manager: which 4 widgets?', 'Interview: how do you reuse pipeline logic across many projects in Azure DevOps?'] },
      { type: 'title', kicker: 'Part E complete!', title: 'Questions?', sub: 'GitHub, Azure rendu — ippudu interview lo rendinti gurinchi maatladagalaru.', tags: ['Next class → Copado: credentials, environments & pipelines'] }
    ],
    lab: {
      title: 'Templates and a build-once release', time: 90,
      goal: 'Move the repeated steps into templates, build the delta once as an artifact, deploy it to acme-dev and acme-prod, and show the release on a dashboard.',
      before: ['Class 21 done: four pipelines, both variable groups, the production environment and tag permission.'],
      steps: [
        { t: 'Story and branch', do: 'Create a story “Pipeline templates” and a branch <b>feature/STORYID-templates</b> from develop.', cmd: 'git fetch origin\ngit switch feature/STORYID-templates', see: 'You are on the new branch.' },
        { t: 'The setup template', do: 'Create <code>pipelines/templates/sf-setup.yml</code>.', cmd: AZ_SETUP, see: 'Two parameters: installDelta and login.' },
        { t: 'The delta template', do: 'Create <code>pipelines/templates/sf-delta.yml</code>.', cmd: AZ_DELTA, see: 'One step named <b>delta</b> that sets <code>delta.changed</code>.' },
        { t: 'Rewrite PR validation', do: 'Replace <code>pipelines/pr-validate.yml</code> with this.', cmd: AZ_PR_22, see: 'About 25 lines instead of 50.' },
        { t: 'Rewrite the deploy pipeline', do: 'Replace <code>pipelines/deploy.yml</code> with this.', cmd: AZ_DEPLOY_22, see: 'Four stages: Build, Deploy_Dev, Validate_Prod, Release_Prod.' },
        { t: 'Add a Salesforce change', do: 'So the release has something to ship: generate a Text Area field <b>Delivery Notes</b> on Delivery Order.', cmd: 'sf schema generate field --label "Delivery Notes" --object force-app/main/default/objects/Delivery_Order__c\ngit add .\ngit commit -m "Pipeline templates and Delivery Notes field #STORYID"\ngit push',
          see: 'One commit with the templates, two rewritten pipelines and the new field.' },
        { t: 'Open the pull request', do: 'Open a PR into develop.', see: '<b>Validate in acme-dev</b> runs the template version and validates Delivery_Notes__c.', fix: [['Could not find template', 'The path is relative to the pipeline file: <code>templates/sf-setup.yml</code> inside <code>pipelines/</code>.']] },
        { t: 'See the expanded YAML', do: 'Pipelines → PR validate → <b>Edit</b> (choose your branch) → ⋯ at the top right → <b>Download full YAML</b>.', see: 'One long file: the templates’ steps pasted in, parameters filled in.' },
        { t: 'Complete and watch build-once', do: 'Approve and complete the PR. Open the <b>Deploy</b> run on develop.', see: '<b>Build</b> publishes the artifact <b>delta</b> (1 published), then <b>Deploy_Dev</b> deploys it. Permit the new <b>acme-dev</b> environment if asked.' },
        { t: 'Look at environment history', do: 'Pipelines → <b>Environments → acme-dev</b>.', see: 'The deployment with its run, commits and linked work items. (Azure created this environment automatically.)' },
        { t: 'Release to Production', do: 'Open a PR develop → main, complete it, then approve the <b>production</b> stage.', see: 'Build (from the last prod tag) → Validate_Prod with the <b>same</b> artifact → approval → Release_Prod quick deploy and a new prod tag.' },
        { t: 'Build a release dashboard', do: 'Overview → <b>Dashboards → New dashboard</b> “Acme release”. Add widgets: <b>Build History</b> (Deploy), <b>Deployment status</b> (Deploy), <b>Sprint Burndown</b>, and a <b>Query Tile</b> for active bugs.', see: 'One page showing builds, stage status per branch, sprint progress and open bugs.' },
        { t: 'Add a status badge', do: 'Pipelines → Deploy → ⋯ → <b>Status badge</b>. Copy the Markdown, add it to the top of <code>README.md</code> on a new branch, and merge it with a PR.', see: 'The README in Azure Repos shows the Deploy badge (succeeded).' }
      ],
      finish: 'Part E done: your Azure DevOps setup has templates instead of copy-paste, one artifact deployed everywhere, approvals for Production and a dashboard for the team.',
      challenge: 'Create <code>pipelines/templates/org-stage.yml</code>, a <b>stage template</b> with parameters <code>orgName</code>, <code>variableGroup</code> and <code>environment</code>, and use it for Deploy_Dev.'
    }
  });
})();
