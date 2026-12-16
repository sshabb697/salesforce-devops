/**
 * Classes 15–18: GitHub Actions — basics, secrets & pull request checks,
 * deploy on merge with approvals, reusable workflows & scratch-org CI.
 * Adds slides and labs to the entries listed in classes.js.
 * Never reorder lab steps after release: student ticks are saved as c<class>-<step>.
 * The workflow files below are the exact files students create in .github/workflows/.
 */
(function () {
  const set = (id, o) => Object.assign(COURSE.classes.find(c => c.id === id), o);

  const WF_HELLO = `name: Hello Actions

on:
  push:
  workflow_dispatch:

jobs:
  hello:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - name: Say hello
        run: |
          echo "Hello from GitHub Actions!"
          echo "Branch: \${{ github.ref_name }}"
          echo "Commit: \${{ github.sha }}"
          echo "Started by: \${{ github.actor }}"

      - name: Look around the runner
        run: |
          cat /etc/os-release | head -2
          node -v
          java -version
          ls
          git log --oneline`;
  const WF_HELLO_SF = `      - name: Install the Salesforce CLI
        run: npm install --global @salesforce/cli

      - name: Use the Salesforce CLI
        run: sf --version`;
  const WF_CI_15 = `name: CI

on:
  pull_request:
    branches: [develop, main]

permissions:
  contents: read

jobs:
  lwc-checks:
    name: Jest, ESLint and Prettier
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm

      - run: npm ci
      - run: npm run lint
      - run: npm run prettier:verify
      - run: npm run test:unit:coverage

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: jest-coverage
          path: coverage/

  code-analyzer:
    name: Code Analyzer
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and Code Analyzer
        run: |
          npm install --global @salesforce/cli
          sf plugins install code-analyzer

      - name: Scan (fail on Critical or High)
        run: sf code-analyzer run --severity-threshold 2 --view table --output-file code-analyzer-results.html

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: code-analyzer-report
          path: code-analyzer-results.html`;
  const WF_CI_16 = `name: CI

on:
  pull_request:
    branches: [develop, main]

permissions:
  contents: read

jobs:
  lwc-checks:
    name: Jest, ESLint and Prettier
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm

      - run: npm ci
      - run: npm run lint
      - run: npm run prettier:verify
      - run: npm run test:unit:coverage

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: jest-coverage
          path: coverage/

  code-analyzer:
    name: Code Analyzer
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and Code Analyzer
        run: |
          npm install --global @salesforce/cli
          sf plugins install code-analyzer

      - name: Scan (fail on Critical or High)
        run: sf code-analyzer run --severity-threshold 2 --view table --output-file code-analyzer-results.html

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: code-analyzer-report
          path: code-analyzer-results.html

  validate:
    name: Validate in acme-dev
    runs-on: ubuntu-latest
    needs: lwc-checks
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and sfdx-git-delta
        run: |
          npm install --global @salesforce/cli
          echo y | sf plugins install sfdx-git-delta

      - name: Log in to acme-dev with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.DEV_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.DEV_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Find what this pull request changes
        id: delta
        env:
          BASE: origin/\${{ github.base_ref }}
        run: |
          mkdir delta
          sf sgd source delta --from "$BASE" --to HEAD --source-dir force-app --output-dir delta
          cat delta/package/package.xml
          if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
            echo "changed=true" >> "$GITHUB_OUTPUT"
          else
            echo "changed=false" >> "$GITHUB_OUTPUT"
            echo "No Salesforce changes in force-app: nothing to validate." >> "$GITHUB_STEP_SUMMARY"
          fi

      - name: Validate the changes (runs Apex tests)
        if: steps.delta.outputs.changed == 'true'
        run: sf project deploy validate --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30`;
  const WF_DEPLOY_17 = `name: Deploy

on:
  push:
    branches: [develop, main]

concurrency:
  group: deploy-\${{ github.ref_name }}
  cancel-in-progress: false

permissions:
  contents: read

jobs:
  deploy-dev:
    name: Deploy to acme-dev
    if: github.ref_name == 'develop'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and sfdx-git-delta
        run: |
          npm install --global @salesforce/cli
          echo y | sf plugins install sfdx-git-delta

      - name: Log in to acme-dev with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.DEV_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.DEV_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Find what this push changed
        id: delta
        env:
          FROM: \${{ github.event.before }}
        run: |
          mkdir delta
          sf sgd source delta --from "$FROM" --to HEAD --source-dir force-app --output-dir delta
          cat delta/package/package.xml
          if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
            echo "changed=true" >> "$GITHUB_OUTPUT"
          else
            echo "changed=false" >> "$GITHUB_OUTPUT"
            echo "No Salesforce changes: nothing to deploy." >> "$GITHUB_STEP_SUMMARY"
          fi

      - name: Deploy the changes
        if: steps.delta.outputs.changed == 'true'
        run: sf project deploy start --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30

  validate-prod:
    name: Validate in acme-prod
    if: github.ref_name == 'main'
    runs-on: ubuntu-latest
    outputs:
      changed: \${{ steps.delta.outputs.changed }}
      job-id: \${{ steps.validate.outputs.job-id }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and sfdx-git-delta
        run: |
          npm install --global @salesforce/cli
          echo y | sf plugins install sfdx-git-delta

      - name: Log in to acme-prod with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.PROD_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.PROD_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Find what changed since the last release
        id: delta
        run: |
          LAST=$(git describe --tags --abbrev=0 --match 'prod-*')
          echo "Last release: $LAST" >> "$GITHUB_STEP_SUMMARY"
          mkdir delta
          sf sgd source delta --from "$LAST" --to HEAD --source-dir force-app --output-dir delta
          cat delta/package/package.xml
          if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
            echo "changed=true" >> "$GITHUB_OUTPUT"
          else
            echo "changed=false" >> "$GITHUB_OUTPUT"
            echo "No Salesforce changes: nothing to release." >> "$GITHUB_STEP_SUMMARY"
          fi

      - name: Validate (runs Apex tests, saves nothing)
        id: validate
        if: steps.delta.outputs.changed == 'true'
        run: |
          sf project deploy validate --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30 --json | tee result.json
          echo "job-id=$(jq -r '.result.id' result.json)" >> "$GITHUB_OUTPUT"

  release-prod:
    name: Release to acme-prod
    needs: validate-prod
    if: needs.validate-prod.outputs.changed == 'true'
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI
        run: npm install --global @salesforce/cli

      - name: Log in to acme-prod with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.PROD_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.PROD_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Quick deploy what was validated
        env:
          JOB_ID: \${{ needs.validate-prod.outputs.job-id }}
        run: sf project deploy quick --job-id "$JOB_ID" --target-org ci-org --wait 30

      - name: Tag the release and write release notes
        env:
          GH_TOKEN: \${{ github.token }}
          TAG: prod-\${{ github.run_number }}
        run: |
          git tag "$TAG"
          git push origin "$TAG"
          gh release create "$TAG" --title "Release $TAG" --generate-notes`;
  const WF_REUSABLE = `name: Salesforce delta (reusable)

on:
  workflow_call:
    inputs:
      from:
        description: Commit, branch or tag to compare from (or last-release)
        type: string
        required: true
      mode:
        description: validate or deploy
        type: string
        default: validate
    secrets:
      SF_JWT_KEY:
        required: true
      SF_USERNAME:
        required: true
      SF_CLIENT_ID:
        required: true
    outputs:
      changed:
        description: true if force-app has Salesforce changes
        value: \${{ jobs.delta.outputs.changed }}
      job-id:
        description: Deploy or validation job ID
        value: \${{ jobs.delta.outputs.job-id }}

jobs:
  delta:
    name: Salesforce \${{ inputs.mode }}
    runs-on: ubuntu-latest
    outputs:
      changed: \${{ steps.delta.outputs.changed }}
      job-id: \${{ steps.sf.outputs.job-id }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and sfdx-git-delta
        run: |
          npm install --global @salesforce/cli
          echo y | sf plugins install sfdx-git-delta

      - name: Log in with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Find the changes
        id: delta
        env:
          FROM: \${{ inputs.from }}
        run: |
          if [ "$FROM" = "last-release" ]; then
            FROM=$(git describe --tags --abbrev=0 --match 'prod-*')
          fi
          echo "Comparing $FROM to HEAD" >> "$GITHUB_STEP_SUMMARY"
          mkdir delta
          sf sgd source delta --from "$FROM" --to HEAD --source-dir force-app --output-dir delta
          cat delta/package/package.xml
          if grep -q '<types>' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then
            echo "changed=true" >> "$GITHUB_OUTPUT"
          else
            echo "changed=false" >> "$GITHUB_OUTPUT"
            echo "No Salesforce changes in force-app." >> "$GITHUB_STEP_SUMMARY"
          fi

      - name: Validate or deploy
        id: sf
        if: steps.delta.outputs.changed == 'true'
        env:
          MODE: \${{ inputs.mode }}
        run: |
          if [ "$MODE" = "deploy" ]; then ACTION=start; else ACTION=validate; fi
          sf project deploy $ACTION --manifest delta/package/package.xml --post-destructive-changes delta/destructiveChanges/destructiveChanges.xml --target-org ci-org --test-level RunLocalTests --ignore-warnings --wait 30 --json | tee result.json
          echo "job-id=$(jq -r '.result.id' result.json)" >> "$GITHUB_OUTPUT"`;
  const WF_CI_18 = `name: CI

on:
  pull_request:
    branches: [develop, main]

permissions:
  contents: read

jobs:
  lwc-checks:
    name: Jest, ESLint and Prettier
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm

      - run: npm ci
      - run: npm run lint
      - run: npm run prettier:verify
      - run: npm run test:unit:coverage

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: jest-coverage
          path: coverage/

  code-analyzer:
    name: Code Analyzer
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI and Code Analyzer
        run: |
          npm install --global @salesforce/cli
          sf plugins install code-analyzer

      - name: Scan (fail on Critical or High)
        run: sf code-analyzer run --severity-threshold 2 --view table --output-file code-analyzer-results.html

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: code-analyzer-report
          path: code-analyzer-results.html

  validate:
    name: Validate in acme-dev
    needs: lwc-checks
    uses: ./.github/workflows/sf-deploy.yml
    with:
      from: origin/\${{ github.base_ref }}
      mode: validate
    secrets:
      SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
      SF_USERNAME: \${{ secrets.DEV_SF_USERNAME }}
      SF_CLIENT_ID: \${{ secrets.DEV_SF_CLIENT_ID }}`;
  const WF_DEPLOY_18 = `name: Deploy

on:
  push:
    branches: [develop, main]

concurrency:
  group: deploy-\${{ github.ref_name }}
  cancel-in-progress: false

permissions:
  contents: read

jobs:
  deploy-dev:
    name: Deploy to acme-dev
    if: github.ref_name == 'develop'
    uses: ./.github/workflows/sf-deploy.yml
    with:
      from: \${{ github.event.before }}
      mode: deploy
    secrets:
      SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
      SF_USERNAME: \${{ secrets.DEV_SF_USERNAME }}
      SF_CLIENT_ID: \${{ secrets.DEV_SF_CLIENT_ID }}

  validate-prod:
    name: Validate in acme-prod
    if: github.ref_name == 'main'
    uses: ./.github/workflows/sf-deploy.yml
    with:
      from: last-release
      mode: validate
    secrets:
      SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
      SF_USERNAME: \${{ secrets.PROD_SF_USERNAME }}
      SF_CLIENT_ID: \${{ secrets.PROD_SF_CLIENT_ID }}

  release-prod:
    name: Release to acme-prod
    needs: validate-prod
    if: needs.validate-prod.outputs.changed == 'true'
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI
        run: npm install --global @salesforce/cli

      - name: Log in to acme-prod with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.PROD_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.PROD_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Quick deploy what was validated
        env:
          JOB_ID: \${{ needs.validate-prod.outputs.job-id }}
        run: sf project deploy quick --job-id "$JOB_ID" --target-org ci-org --wait 30

      - name: Tag the release and write release notes
        env:
          GH_TOKEN: \${{ github.token }}
          TAG: prod-\${{ github.run_number }}
        run: |
          git tag "$TAG"
          git push origin "$TAG"
          gh release create "$TAG" --title "Release $TAG" --generate-notes`;
  const WF_SCRATCH = `name: Scratch org tests

on:
  pull_request:
    types: [labeled]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  scratch:
    name: Full test in a scratch org
    if: github.event_name == 'workflow_dispatch' || github.event.label.name == 'scratch-test'
    runs-on: ubuntu-latest
    timeout-minutes: 45
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI
        run: npm install --global @salesforce/cli

      - name: Log in to the Dev Hub (acme-dev)
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets.DEV_SF_USERNAME }}
          SF_CLIENT_ID: \${{ secrets.DEV_SF_CLIENT_ID }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias devhub
          rm "$RUNNER_TEMP/server.key"

      - name: Create a scratch org
        run: sf org create scratch --definition-file config/project-scratch-def.json --alias ci-scratch --duration-days 1 --target-dev-hub devhub --wait 15

      - name: Deploy all source
        run: sf project deploy start --source-dir force-app --target-org ci-scratch --wait 30

      - name: Load test data
        run: |
          sf org assign permset --name Initiative_User --target-org ci-scratch
          sf data import tree --files data/Initiative__c.json --target-org ci-scratch

      - name: Run all Apex tests
        run: sf apex run test --test-level RunLocalTests --code-coverage --result-format human --output-dir test-results --wait 20 --target-org ci-scratch

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: apex-test-results
          path: test-results/

      - name: Delete the scratch org
        if: always()
        run: sf org delete scratch --target-org ci-scratch --no-prompt || echo "No scratch org to delete"`;
  const WF_NIGHTLY = `name: Nightly Apex tests

on:
  schedule:
    - cron: '30 20 * * *' # 20:30 UTC = 02:00 IST
  workflow_dispatch:

permissions:
  contents: read

jobs:
  apex-tests:
    name: Apex tests in \${{ matrix.org }}
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        org: [DEV, PROD]
    steps:
      - uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Install Salesforce CLI
        run: npm install --global @salesforce/cli

      - name: Log in with JWT
        env:
          SF_JWT_KEY: \${{ secrets.SF_JWT_KEY }}
          SF_USERNAME: \${{ secrets[format('{0}_SF_USERNAME', matrix.org)] }}
          SF_CLIENT_ID: \${{ secrets[format('{0}_SF_CLIENT_ID', matrix.org)] }}
        run: |
          echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"
          sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org
          rm "$RUNNER_TEMP/server.key"

      - name: Run all local Apex tests
        run: sf apex run test --test-level RunLocalTests --result-format human --wait 20 --target-org ci-org`;

  // ===================== CLASS 15 =====================
  set(15, {
    mins: 120,
    topics: 'What CI/CD is, workflows, events, jobs, steps and runners, uses vs run, contexts, a first Salesforce CI pipeline without an org',
    slides: [
      { type: 'title', kicker: 'Class 15 · Part D begins', title: 'GitHub Actions Basics', sub: 'Prati push ki mee checks run chese robot — marchipodu, alasipodu', tags: ['⚙️ Workflows', '⚡ Events', '🖥️ Runners', '✅ First CI'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🤖', 'Why automate', 'Laptop checks can be skipped'], ['🧩', 'Workflow anatomy', 'Event → jobs → steps'], ['🖥️', 'Runners', 'A fresh machine every time'],
        ['🔤', 'uses vs run', 'Ready-made actions vs your commands'], ['🧮', 'Contexts', '<code>${{ github.ref_name }}</code> and friends'], ['✅', 'First CI', 'Jest, ESLint, Prettier, Code Analyzer on every PR']] },
      { type: 'compare', title: 'Why a pipeline, if we already have hooks?',
        left: { head: '💻 Pre-commit hook (Class 13)', items: ['Runs on one laptop', '<code>git commit --no-verify</code> skips it', 'Depends on that laptop’s setup', 'Nobody else sees the result'] },
        right: { head: '⚙️ GitHub Actions', kind: 'good', items: ['Runs on GitHub for every push and PR', 'Cannot be skipped once it is a required check', 'Same clean machine every time', 'Result shown on the PR for the whole team'] },
        hi: 'Hook = inti taalam. Pipeline = building security guard. Rendu kaavali.' },
      { type: 'image', title: 'Anatomy of a workflow', src: 'assets/images/actions-anatomy.svg', alt: 'An event triggers a workflow file with two jobs, each with steps on its own runner, producing a result on the pull request' },
      { type: 'table', title: 'Seven words to know', head: ['Word', 'Means', 'Example'], rows: [
        ['Workflow', 'A YAML file in <code>.github/workflows/</code>', '<code>ci.yml</code>'], ['Event', 'What starts it', '<code>pull_request</code>'], ['Job', 'A group of steps on one runner', '<code>lwc-checks</code>'],
        ['Step', 'One command or one action', '<code>run: npm ci</code>'], ['Action', 'A ready-made step someone published', '<code>actions/checkout@v7</code>'], ['Runner', 'The machine that runs a job', '<code>ubuntu-latest</code>'], ['Artifact', 'A file the run saves for you', 'Code Analyzer report']] },
      { type: 'term', title: 'Your first workflow: hello.yml', lines: 'name: Hello Actions\non:\n  push:\n  workflow_dispatch:\njobs:\n  hello:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - name: Say hello\n        run: echo "Hello from ${{ github.ref_name }}"',
        side: [['⚡', 'on', 'Push to any branch, or a button'], ['🖥️', 'runs-on', 'A fresh Ubuntu machine'], ['📥', 'checkout', 'Copies your repo onto it']], note: 'YAML lo spaces ye antha — tab eppudu vaddu, 2 spaces indent.' },
      { type: 'cards', title: 'Events: what starts a workflow', cols: 3, cards: [
        ['⬆️', 'push', 'Any push; filter with <code>branches: [develop]</code>'], ['🔀', 'pull_request', 'PR opened or updated; filter by target branch'], ['🖱️', 'workflow_dispatch', 'A “Run workflow” button (file must be on main)'],
        ['⏰', 'schedule', 'Cron, in UTC: <code>30 20 * * *</code>'], ['♻️', 'workflow_call', 'Called by another workflow (Class 18)'], ['🏷️', 'paths', 'Only when these files change: <code>paths: [force-app/**]</code>']] },
      { type: 'term', title: 'Contexts and expressions', lines: '${{ github.ref_name }}     # develop\n${{ github.actor }}        # who pushed\n${{ github.sha }}          # the commit\n${{ github.event_name }}   # push, pull_request…\n${{ github.base_ref }}     # PR target branch\n${{ runner.os }}           # Linux\n# run a step only sometimes\nif: github.ref_name == \'main\'\nif: always()               # even after a failure',
        note: '<code>${{ }}</code> ni command run avvaka munde GitHub nimputundi. Bash <code>$VAR</code> kante idi veru.' },
      { type: 'cards', title: 'Runner facts', cols: 3, cards: [
        ['🐧', 'ubuntu-latest', 'Ubuntu 26.04 today; also Windows and macOS'], ['🧼', 'Brand new', 'Every job starts empty: nothing from last time'], ['🧰', 'Already there', 'Node, Java, Python, Git, jq, gh'],
        ['🚫', 'Not there', 'The Salesforce CLI: you install it each run'], ['🆓', 'Public repos', 'Standard runners are free'], ['💰', 'Private on Free', 'About 2,000 Linux minutes a month included']] },
      { type: 'compare', title: 'uses vs run',
        left: { head: '📦 uses', items: ['Runs a published action', '<code>uses: actions/setup-node@v7</code>', 'Settings go under <code>with:</code>', 'Pin a version: <code>@v7</code>'] },
        right: { head: '⌨️ run', kind: 'good', items: ['Runs your own shell commands', '<code>run: npm ci</code>', '<code>run: |</code> for several lines', 'Bash on Linux runners'] } },

      { type: 'section', kicker: 'Part 2', title: 'Your First Salesforce CI', sub: 'Prati pull request ki: Jest, ESLint, Prettier, Code Analyzer — org avasaram ledu' },
      { type: 'term', title: 'ci.yml (short version)', lines: 'on:\n  pull_request:\n    branches: [develop, main]\njobs:\n  lwc-checks:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - uses: actions/setup-node@v7\n        with: { node-version: 24, cache: npm }\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run test:unit:coverage',
        side: [['📥', 'checkout', 'Get the code'], ['🟩', 'setup-node', 'Node 24 + npm cache'], ['📦', 'npm ci', 'Exact versions from package-lock.json']] },
      { type: 'cards', title: 'Actions you will use again and again', cols: 3, cards: [
        ['📥', 'actions/checkout@v7', 'Copies the repository'], ['🟩', 'actions/setup-node@v7', 'Installs Node, caches npm'], ['📤', 'actions/upload-artifact@v7', 'Saves reports to download'],
        ['🔍', 'forcedotcom/run-code-analyzer@v2', 'Official Code Analyzer action'], ['🗄️', 'actions/cache@v6', 'Keep files between runs'], ['🛡️', 'Trust', 'Prefer official or well-known actions']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['📄', 'Workflow does not appear', 'File must be in <code>.github/workflows/</code> and end in <code>.yml</code>.'], ['🔤', 'Invalid workflow file (YAML)', 'Wrong indent or a tab. Open the file on GitHub: it points to the line.'],
        ['🖱️', 'No “Run workflow” button', 'workflow_dispatch works only once the file is on the default branch (main).'], ['🚫', 'sf: command not found', 'The runner is empty: install the CLI in a step first.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['⚡', 'Event', 'push, pull_request, dispatch, schedule'], ['🧩', 'Workflow → jobs → steps', 'Each job on a fresh runner'], ['🔤', 'uses / run', 'Actions vs your commands'], ['✅', 'CI on every PR', 'Jest, lint, Prettier, Code Analyzer']],
        homework: ['Add <code>paths: [\'force-app/**\']</code> to ci.yml. When would that help, and when would it hurt?', 'What is the difference between a job and a step?', 'Why does every run have to install the Salesforce CLI again?', 'Interview: what does your CI pipeline check on a pull request?'] },
      { type: 'title', kicker: 'Robot on duty!', title: 'Questions?', sub: 'Ippudu prati PR daanantha adi check avutundi.', tags: ['Next class → Secrets & validating PRs in a real org'] }
    ],
    lab: {
      title: 'Your first workflows', time: 75,
      goal: 'Run a hello workflow, see what a runner has (and does not have), then add a CI workflow that checks every pull request and make it required.',
      before: ['Class 13 done: <code>package.json</code>, <code>package-lock.json</code> and your Jest tests are on the develop branch.', 'Your repository on GitHub, where you are the owner.'],
      steps: [
        { t: 'Start a branch', cmd: 'git switch develop\ngit pull\ngit switch -c feature/actions-basics', see: 'You are on <b>feature/actions-basics</b>.' },
        { t: 'Create the hello workflow', do: 'Make the folders <code>.github/workflows</code> (the <code>.github</code> folder may already exist from CODEOWNERS). In it create <code>hello.yml</code> with this. Keep the spaces exactly.', cmd: WF_HELLO,
          see: 'The file <code>.github/workflows/hello.yml</code>.' },
        { t: 'Push it', cmd: 'git add .github\ngit commit -m "Add hello workflow"\ngit push -u origin feature/actions-basics', see: 'The pre-commit hook formats the YAML, then the push succeeds.' },
        { t: 'Watch it run', do: 'On GitHub open the <b>Actions</b> tab. Click the run <b>Add hello workflow</b>, then the <b>hello</b> job.', see: 'Green ticks for each step after about 30 seconds.', fix: [['No run at all', 'Check the path: <code>.github/workflows/hello.yml</code>, not <code>.github/workflow/</code>.'], ['Invalid workflow file', 'Click the error: it names the line. Usually a wrong indent.']] },
        { t: 'Read the logs', do: 'Expand <b>Say hello</b> and <b>Look around the runner</b>.', see: 'Your branch name, commit and username; Ubuntu, Node and Java versions; your project files. <code>git log</code> shows only <b>one</b> commit: checkout fetches just the latest by default.' },
        { t: 'Ask the runner for the Salesforce CLI', do: 'Add this step at the end of the hello job (same indent as the other <code>- name:</code> lines). Commit and push.', cmd: '      - name: Use the Salesforce CLI\n        run: sf --version',
          see: 'The run fails: <b>sf: command not found</b>, exit code 127. The runner is a fresh machine.' },
        { t: 'Install it in the workflow', do: 'Replace the step you just added with these two steps. Commit and push.', cmd: WF_HELLO_SF, see: 'Green again, with <code>@salesforce/cli/2.x</code> in the log. Every run installs it (about 30–60 seconds).' },
        { t: 'Create the CI workflow', do: 'Create <code>.github/workflows/ci.yml</code> with this.', cmd: WF_CI_15, see: 'Two jobs: <b>lwc-checks</b> and <b>code-analyzer</b>.' },
        { t: 'Open a pull request', cmd: 'git add .github\ngit commit -m "Add CI workflow"\ngit push', do: 'On GitHub open a pull request from <b>feature/actions-basics</b> into <b>develop</b>.',
          see: 'At the bottom of the PR: <b>Jest, ESLint and Prettier</b> and <b>Code Analyzer</b> running, then green.', fix: [['prettier:verify failed', 'Some files are not formatted. Run <code>npm run prettier</code>, commit and push.'], ['npm ci: no package-lock.json', 'Run <code>npm install</code>, commit package-lock.json, push.']] },
        { t: 'Download the reports', do: 'Open the CI run (Checks tab → Details → Summary). Scroll to <b>Artifacts</b>.', see: '<b>code-analyzer-report</b> and <b>jest-coverage</b>. Download the report and open the HTML file.' },
        { t: 'Break a test on purpose', do: 'In <code>initiativeCard.test.js</code> change <code>toBe(\'Initiative\')</code> to <code>toBe(\'Wrong\')</code>. Your hook would stop the commit, so skip it this once, like a careless teammate.', cmd: 'git commit -am "Break a test" --no-verify\ngit push',
          see: '<b>Jest, ESLint and Prettier</b> turns red on the PR. The pipeline caught what the skipped hook would have.' },
        { t: 'Fix it', do: 'Change it back to <code>toBe(\'Initiative\')</code>.', cmd: 'git commit -am "Fix the test"\ngit push', see: 'All checks green again.' },
        { t: 'Make the checks required', do: 'Settings → Branches → <b>Add classic branch protection rule</b> for <b>develop</b> (or edit it if you have one). Tick <b>Require a pull request before merging</b> and <b>Require status checks to pass before merging</b>. Search and add <b>Jest, ESLint and Prettier</b> and <b>Code Analyzer</b>. Save.',
          see: 'The PR now lists both checks as <b>Required</b>.', fix: [['The checks are not in the search', 'They appear only after they have run once on this repository in the last 7 days. Push again, then search.']] },
        { t: 'Merge', do: 'Merge the pull request into develop.', see: 'develop has <code>hello.yml</code> and <code>ci.yml</code>. Every future PR into develop or main runs CI.' }
      ],
      finish: 'Every pull request now runs Jest, ESLint, Prettier and Code Analyzer on a clean machine — and cannot be merged until they pass.',
      challenge: 'Add a status badge to README.md: <code>![CI](https://github.com/YOUR-NAME/sf-devops-training/actions/workflows/ci.yml/badge.svg)</code>. Then delete <code>hello.yml</code> in a PR: you do not need it any more.'
    }
  });

  // ===================== CLASS 16 =====================
  set(16, {
    mins: 120,
    topics: 'Secrets and variables, keeping keys safe, JWT login in Actions, delta validation of every pull request against a real org, required checks',
    slides: [
      { type: 'title', kicker: 'Class 16 · Pipeline meets Salesforce', title: 'Secrets & Pull Request Checks', sub: 'Pipeline org lo login avutundi — password evariki kanipinchakunda', tags: ['🔐 Secrets', '🤖 JWT in Actions', '🔺 Delta validate', '✅ Required checks'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🔐', 'Secrets', 'Where keys live on GitHub'], ['🧾', 'Variables', 'Settings that are not secret'], ['🛡️', 'Safety rules', 'How secrets leak — and how not to'],
        ['🤖', 'JWT login in a job', 'The Class 12 login, run by a robot'], ['🔺', 'Delta validation', 'Only what the PR changes, with Apex tests'], ['✅', 'Required check', 'No green, no merge']] },
      { type: 'compare', title: 'Secrets vs variables',
        left: { head: '🔐 Secrets', kind: 'good', items: ['Private keys, client IDs, usernames', 'Hidden: logs show <code>***</code>', 'Cannot be read back after saving', '<code>${{ secrets.SF_JWT_KEY }}</code>'] },
        right: { head: '🧾 Variables', items: ['Things that are not secret', 'Shown in logs as normal text', 'e.g. API version, org alias', '<code>${{ vars.SF_API_VERSION }}</code>'] },
        note: 'Settings → Secrets and variables → Actions. Rendu tabs oke page lo untayi.' },
      { type: 'table', title: 'Where can a secret live?', head: ['Level', 'Who can use it', 'Use for'], rows: [
        ['Repository', 'Every workflow in this repo', 'The JWT key, the dev org login'], ['Environment', 'Only jobs that name the environment (after approval)', 'Production login (Class 17)'],
        ['Organization', 'Repos you choose in the GitHub organization', 'Shared keys for many repos']],
        hi: 'Scope entha chinnaga unte antha safe. Production key Production job ki matrame.' },
      { type: 'term', title: 'Using a secret safely', lines: '- name: Log in to acme-dev with JWT\n  env:\n    SF_JWT_KEY: ${{ secrets.SF_JWT_KEY }}\n    SF_USERNAME: ${{ secrets.DEV_SF_USERNAME }}\n    SF_CLIENT_ID: ${{ secrets.DEV_SF_CLIENT_ID }}\n  run: |\n    echo "$SF_JWT_KEY" > "$RUNNER_TEMP/server.key"\n    sf org login jwt --username "$SF_USERNAME" --client-id "$SF_CLIENT_ID" --jwt-key-file "$RUNNER_TEMP/server.key" --alias ci-org\n    rm "$RUNNER_TEMP/server.key"',
        side: [['📦', 'env:', 'Secret becomes a variable'], ['🗂️', 'RUNNER_TEMP', 'Outside the repo folder'], ['🧹', 'rm', 'Key gone after login']] },
      { type: 'cards', title: 'How secrets leak — and the rule for each', cols: 3, cards: [
        ['🖨️', 'Printing them', 'Masked as <code>***</code>, but never echo them anyway'], ['📁', 'Writing them into the repo', 'Use <code>$RUNNER_TEMP</code>, delete after'], ['🍴', 'Pull requests from forks', 'Get no secrets — by design'],
        ['⚠️', 'pull_request_target', 'Runs fork code with your secrets: avoid'], ['🔑', 'Too much power', 'CI user with only the permissions it needs'], ['🔄', 'Old keys', 'Rotate the certificate; delete unused secrets']] },
      { type: 'image', title: 'Checks on every pull request', src: 'assets/images/pr-check-flow.svg', alt: 'A pushed branch opens a pull request; Jest, Code Analyzer and an org validation run in parallel; green allows merge, red blocks it' },

      { type: 'section', kicker: 'Part 2', title: 'Validate the PR in a Real Org', sub: 'PR changes matrame — Apex tests tho — emi save avvadu' },
      { type: 'flow', title: 'The validate job', cols: 5, steps: [
        ['Checkout', '<code>fetch-depth: 0</code>: full history'], ['Install', 'sf CLI + sfdx-git-delta'], ['Log in', 'JWT from secrets'], ['Delta', 'PR branch vs <code>origin/develop</code>'], ['Validate', 'Apex tests, nothing saved']],
        hi: 'Class 9 (validate) + Class 12 (JWT) + Class 14 (delta) = oka PR check.' },
      { type: 'term', title: 'Only what this pull request changes', lines: '- uses: actions/checkout@v7\n  with:\n    fetch-depth: 0          # all history, so origin/develop exists\n- name: Find what this pull request changes\n  id: delta\n  env:\n    BASE: origin/${{ github.base_ref }}\n  run: |\n    mkdir delta\n    sf sgd source delta --from "$BASE" --to HEAD --source-dir force-app --output-dir delta',
        note: 'PR lo workflow file matrame maarinda? Delta khaali — job validate step ni skip chesi green avutundi.' },
      { type: 'term', title: 'Passing a result to the next step', lines: 'if grep -q \'<types>\' delta/package/package.xml delta/destructiveChanges/destructiveChanges.xml; then\n  echo "changed=true" >> "$GITHUB_OUTPUT"\nelse\n  echo "changed=false" >> "$GITHUB_OUTPUT"\n  echo "Nothing to validate." >> "$GITHUB_STEP_SUMMARY"\nfi\n# next step\nif: steps.delta.outputs.changed == \'true\'',
        side: [['📤', 'GITHUB_OUTPUT', 'A value for later steps'], ['📝', 'GITHUB_STEP_SUMMARY', 'Text on the run page'], ['🆔', 'id: delta', 'How later steps find it']] },
      { type: 'table', title: 'Test levels for validation', head: ['Level', 'Runs', 'Use'], rows: [
        ['<code>RunLocalTests</code>', 'All your tests (not managed packages)', 'Default for Production; our choice'], ['<code>RunSpecifiedTests</code>', 'Only the classes you name', 'Faster; each class needs 75% coverage'],
        ['<code>RunRelevantTests</code>', 'Tests Salesforce picks for the change', 'New in recent CLI versions; check your org supports it'], ['<code>NoTestRun</code>', 'Nothing', 'Not allowed for validate or Production with Apex']] },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['🔑', 'Invalid JWT key / unable to parse', 'Paste the whole server.key, including the BEGIN and END lines.'], ['🚫', 'user hasn’t approved this consumer', 'Pre-authorise the CI user in the External Client App policies (Class 12).'],
        ['🌿', 'bad revision origin/develop', 'Add <code>fetch-depth: 0</code> to checkout.'], ['🔒', 'Secrets are empty', 'Wrong name (case matters), or the PR comes from a fork.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🔐', 'Secrets', 'Hidden, write-only, smallest scope'], ['🤖', 'JWT in a job', 'Key to $RUNNER_TEMP, login, delete'], ['🔺', 'Delta validate', 'Only the PR, Apex tests run'], ['✅', 'Required checks', 'Red check = no merge']],
        homework: ['List three ways a secret could leak from a pipeline.', 'Why does the validate job need <code>fetch-depth: 0</code>?', 'When would you use RunSpecifiedTests instead of RunLocalTests?', 'Interview: how does your pipeline log in to Salesforce, and where is the key kept?'] },
      { type: 'title', kicker: 'Every PR tested in a real org!', title: 'Questions?', sub: 'Tappu code ippudu develop varaku cherane cheradu.', tags: ['Next class → Deploy on merge, approvals & releases'] }
    ],
    lab: {
      title: 'Validate every pull request in acme-dev', time: 75,
      goal: 'Store the Class 12 JWT login as GitHub secrets, add a job that validates each PR’s changes in acme-dev with Apex tests, and make it a required check.',
      before: ['Class 12 done: <code>jwt/server.key</code> on your laptop, the consumer key, and a working <code>acme-dev-ci</code> login.', 'Class 15 done: ci.yml is on develop and its checks are required.', 'Class 14 done: the sfdx-git-delta commands are familiar.'],
      steps: [
        { t: 'Check the robot login still works', cmd: 'sf org login jwt --username YOUR-USERNAME --jwt-key-file jwt/server.key --client-id YOUR-CONSUMER-KEY --alias acme-dev-ci', see: '<b>Successfully authorized</b>. If this fails on your laptop, it will fail in GitHub too: fix it first (Class 12).' },
        { t: 'Start a branch', cmd: 'git switch develop\ngit pull\ngit switch -c feature/pr-validation', see: 'You are on <b>feature/pr-validation</b>.' },
        { t: 'Add the key as a secret', do: 'Open <code>jwt/server.key</code> in VS Code, select all and copy. On GitHub: <b>Settings → Secrets and variables → Actions → New repository secret</b>. Name: <b>SF_JWT_KEY</b>. Paste the whole key, including <code>-----BEGIN</code> and <code>-----END</code> lines. Click <b>Add secret</b>.',
          see: '<b>SF_JWT_KEY</b> in the list. Click it: GitHub will never show the value again.' },
        { t: 'Add the username and client ID', do: 'Two more repository secrets: <b>DEV_SF_USERNAME</b> = your acme-dev username; <b>DEV_SF_CLIENT_ID</b> = the consumer key (starts with 3MVG9).', see: 'Three secrets. Names are case-sensitive.' },
        { t: 'Add the validate job to ci.yml', do: 'Replace everything in <code>.github/workflows/ci.yml</code> with this. The first two jobs are unchanged; <b>validate</b> is new.', cmd: WF_CI_16, see: 'Three jobs: lwc-checks, code-analyzer, validate.' },
        { t: 'Push and open a pull request', cmd: 'git add .github\ngit commit -m "Validate pull requests in acme-dev"\ngit push -u origin feature/pr-validation', do: 'Open a PR into <b>develop</b>.',
          see: '<b>Validate in acme-dev</b> starts after the Jest job. Its summary says <b>No Salesforce changes in force-app</b>: you only changed a workflow, so the validate step is skipped.', fix: [['Login step fails', 'Check the three secret names and that the key was pasted whole. Compare with step 1.']] },
        { t: 'Look at the login log', do: 'Open the run → Validate in acme-dev → <b>Log in to acme-dev with JWT</b>.', see: 'The username and client ID appear as <b>***</b>. GitHub masks secrets in logs.' },
        { t: 'Add a real Salesforce change', do: 'Generate a field on Delivery Order: label <b>Rating</b>, type <b>Number</b> (accept the default sizes).', cmd: 'sf schema generate field --label "Rating" --object force-app/main/default/objects/Delivery_Order__c\ngit add .\ngit commit -m "Add Rating field"\ngit push',
          see: 'The PR checks run again. In the validate log, <code>package.xml</code> lists <b>Delivery_Order__c.Rating__c</b>, then <b>Status: Succeeded</b> with Apex tests run.' },
        { t: 'Prove nothing was saved', cmd: 'sf org list metadata --metadata-type CustomField --target-org acme-dev', see: 'No <b>Delivery_Order__c.Rating__c</b> in the list: validation tests the change but does not deploy it. In acme-dev Setup → <b>Deployment Status</b> you can see the validation.' },
        { t: 'Break an Apex test on purpose', do: 'Open <code>InitiativeService.cls</code> and change <code>\'Planned\'</code> to <code>\'New\'</code>, exactly as in Class 9. Commit and push.', cmd: 'git commit -am "Break the status rule"\ngit push',
          see: 'Validate in acme-dev turns red. The log shows the failing test method and the assertion message.' },
        { t: 'Fix it', do: 'Change it back to <code>\'Planned\'</code>.', cmd: 'git commit -am "Fix the status rule"\ngit push', see: 'All three checks green.' },
        { t: 'Make validation required', do: 'Settings → Branches → edit the <b>develop</b> rule → in required status checks add <b>Validate in acme-dev</b>. Save.', see: 'The PR shows three required checks.' },
        { t: 'Merge', do: 'Merge the PR into develop.', see: 'develop has the validate job and the Rating field. Nothing was deployed to acme-dev yet; that is the next class.' }
      ],
      finish: 'Every pull request is now tested against a real org with Apex tests — using a key nobody can see.',
      challenge: 'Add a repository <b>variable</b> <code>SF_TEST_LEVEL</code> = <code>RunLocalTests</code> and use <code>${{ vars.SF_TEST_LEVEL }}</code> in the validate step instead of the fixed text.'
    }
  });

  // ===================== CLASS 17 =====================
  set(17, {
    mins: 120,
    topics: 'Continuous delivery vs deployment, deploy on merge, environments and required reviewers, validate then quick deploy, tags and release notes, rollback',
    slides: [
      { type: 'title', kicker: 'Class 17 · Continuous delivery', title: 'Deploy on Merge, Approvals & Release', sub: 'Merge cheyyandi — pipeline deploy chestundi. Production? Mundu approval.', tags: ['🚀 Deploy on merge', '🌍 Environments', '✋ Approvals', '🏷️ Releases'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['🚀', 'Deploy on merge', 'develop → acme-dev automatically'], ['🌍', 'Environments', 'Rules around Production'], ['✋', 'Approvals', 'A person says yes before Production'],
        ['⚡', 'Validate + quick deploy', 'Production gets exactly what was tested'], ['🏷️', 'Tags & release notes', 'Know what is live'], ['↩️', 'Rollback', 'When a release goes wrong']] },
      { type: 'compare', title: 'Continuous delivery vs continuous deployment',
        left: { head: '📦 Continuous delivery', kind: 'good', items: ['Every merge is ready to release', 'A person approves Production', 'Most Salesforce teams', 'What we build today'] },
        right: { head: '🚀 Continuous deployment', items: ['Every merge goes to Production', 'No human step', 'Needs excellent tests and monitoring', 'Rare in Salesforce'] } },
      { type: 'image', title: 'Deploy on merge, with approval for Production', src: 'assets/images/deploy-environments.svg', alt: 'Merging to develop deploys to acme-dev; merging to main validates in acme-prod, waits for approval, then quick deploys and tags the release' },
      { type: 'term', title: 'Deploy what this push changed', lines: 'on:\n  push:\n    branches: [develop, main]\njobs:\n  deploy-dev:\n    if: github.ref_name == \'develop\'\n    ...\n      - name: Find what this push changed\n        env:\n          FROM: ${{ github.event.before }}   # commit before the push\n        run: |\n          sf sgd source delta --from "$FROM" --to HEAD \\\n            --source-dir force-app --output-dir delta',
        note: '<code>github.event.before</code> = push ki mundu unna commit. Merge commit aina squash aina — correct delta vastundi.' },
      { type: 'cards', title: 'Environments', cols: 3, cards: [
        ['👀', 'Required reviewers', 'Up to 6 people or teams; one approval is enough'], ['⏳', 'Wait timer', 'Pause before the job starts'], ['🌿', 'Deployment branches', 'Only main may deploy to production'],
        ['🔐', 'Environment secrets', 'Only that job sees them'], ['📜', 'History', 'Every deployment listed on the repo page'], ['🙅', 'Prevent self-review', 'Optional: the person who pushed cannot approve']],
        note: '<code>environment: production</code> ani raayandi — job akkade aagi approval kosam wait chestundi.' },
      { type: 'table', title: 'Which GitHub plan has what?', head: ['Feature', 'Public repo', 'Private repo on Free'], rows: [
        ['Environments', '✅', '❌ (Pro or Team needed)'], ['Required reviewers', '✅', '❌ (Enterprise needed)'], ['Environment secrets', '✅', '❌ (Pro or Team needed)'], ['Repository secrets', '✅', '✅']],
        hi: 'Practice repo ni public ga unchandi — keys secrets lo unnayi, code lo kaadu. Office lo company Enterprise plan untundi.' },
      { type: 'term', title: 'Passing the job ID between jobs', lines: 'validate-prod:\n  outputs:\n    job-id: ${{ steps.validate.outputs.job-id }}\n  steps:\n    - id: validate\n      run: |\n        sf project deploy validate ... --json | tee result.json\n        echo "job-id=$(jq -r \'.result.id\' result.json)" >> "$GITHUB_OUTPUT"\nrelease-prod:\n  needs: validate-prod\n  environment: production\n  steps:\n    - run: sf project deploy quick --job-id "${{ needs.validate-prod.outputs.job-id }}" ...',
        side: [['📤', 'Step → job', '<code>outputs:</code>'], ['🔗', 'needs:', 'Wait, then read'], ['✋', 'Approval', 'Between the two jobs']] },
      { type: 'flow', title: 'A release, start to finish', cols: 5, steps: [
        ['Release PR', 'develop → main, checks green'], ['Validate', 'Delta since last <code>prod-*</code> tag'], ['Approve', 'Reviewer: Review deployments'], ['Quick deploy', 'Seconds, no tests again'], ['Tag + notes', '<code>prod-7</code>, GitHub Release']] },
      { type: 'cards', title: 'Tags tell you what is live', cols: 3, cards: [
        ['🏷️', 'prod-0', 'What Production had when you started'], ['🔢', 'prod-&lt;run number&gt;', 'Added after each release'], ['🔺', 'Next delta', 'From the newest prod-* tag to HEAD'],
        ['📝', 'Release notes', '<code>gh release create --generate-notes</code> lists the PRs'], ['🔍', 'Audit', 'Which commit is in Production? Look at the tag'], ['⚠️', 'Failed release', 'No tag, so the next run includes it again']] },
      { type: 'cards', title: 'Rollback options', cols: 2, cards: [
        ['↩️', 'Revert the PR', 'GitHub “Revert” button → new PR → same pipeline. The safest way.'], ['🗑️', 'New fields and classes', 'A revert creates destructive changes; data in deleted fields is lost.'],
        ['📦', 'Packages', 'Install the previous package version (Class 14).'], ['🩹', 'Fix forward', 'Often faster: a small hotfix PR through the pipeline.']],
        note: 'Production lo chetho maarpulu cheyakandi — tarvati deploy vaatini overwrite chestundi, Git ki teliyane teliyadu.' },
      { type: 'cards', title: 'Common errors — and the fix', cols: 2, cards: [
        ['⏳', 'Waiting for review… forever', 'Add yourself as a required reviewer, then Review deployments → Approve.'], ['⚡', 'Quick deploy: job not found / expired', 'Validated more than 10 days ago, or the org changed. Re-run the workflow.'],
        ['🏷️', 'fatal: No names found (git describe)', 'Create and push the <b>prod-0</b> tag first.'], ['🔒', '403 when pushing the tag', 'The release job needs <code>permissions: contents: write</code>.']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['🚀', 'Deploy on merge', 'develop → acme-dev, delta from event.before'], ['🌍', 'Environment', 'production + required reviewer'], ['⚡', 'Validate → approve → quick deploy', 'Tested once, released fast'], ['🏷️', 'Tags', 'prod-* marks what is live']],
        homework: ['Why validate first and quick deploy later, instead of deploying straight after approval?', 'What happens to the next release if a release fails?', 'Draw your pipeline from feature branch to Production.', 'Interview: how do you roll back a bad Salesforce release?'] },
      { type: 'title', kicker: 'Release pipeline live!', title: 'Questions?', sub: 'Ippudu Production ki pipeline nunchi matrame — tested, approved.', tags: ['Next class → Reusable workflows, scratch orgs & the Actions capstone'] }
    ],
    lab: {
      title: 'Deploy on merge and release with approval', time: 90,
      goal: 'Deploy develop to acme-dev on every merge, and release main to acme-prod through validation, a manual approval, a quick deploy and a tagged GitHub Release.',
      before: ['Class 16 done: the three secrets and the PR checks work.', 'Your repository is <b>public</b>, or on a plan that has environments (see the slide).', 'The acme-prod login from the Class 12 challenge, or 15 minutes to set it up (step 1).'],
      steps: [
        { t: 'Give acme-prod a robot login', do: 'In acme-prod repeat Class 12 steps 4–7: an External Client App <b>SF DevOps CI</b>, JWT on, upload the <b>same</b> <code>jwt/server.crt</code>, pre-authorise System Administrator, copy the consumer key. Then test it.', cmd: 'sf org login jwt --username YOUR-PROD-USERNAME --jwt-key-file jwt/server.key --client-id PROD-CONSUMER-KEY --alias acme-prod-ci',
          see: '<b>Successfully authorized</b> for acme-prod.' },
        { t: 'Add the production secrets', do: 'Repository secrets: <b>PROD_SF_USERNAME</b> and <b>PROD_SF_CLIENT_ID</b>. The key is shared, so SF_JWT_KEY stays as it is.', see: 'Five secrets: SF_JWT_KEY, DEV_… two, PROD_… two.' },
        { t: 'Create the production environment', do: 'Settings → <b>Environments → New environment</b>, name <b>production</b>. Tick <b>Required reviewers</b> and add yourself. Deployment branches and tags: <b>Selected branches and tags</b> → add <b>main</b>. Save protection rules.',
          see: 'The environment with 1 reviewer and the main branch rule.', fix: [['No Environments, or no Required reviewers', 'Private repo on GitHub Free. Settings → General → Danger Zone → <b>Change visibility</b> to public (no secrets are in the code), or remove the <code>environment:</code> line later and skip the approval.']] },
        { t: 'Bring both orgs up to date once', do: 'A delta needs a known starting point. Deploy everything once by hand: develop to acme-dev, main to acme-prod.', cmd: 'git switch develop\ngit pull\nsf project deploy start --source-dir force-app --target-org acme-dev --test-level RunLocalTests\ngit switch main\ngit pull\nsf project deploy start --source-dir force-app --target-org acme-prod --test-level RunLocalTests',
          see: 'Both deploys succeed. Now each org matches its branch.' },
        { t: 'Tag what is in Production', cmd: 'git tag prod-0\ngit push origin prod-0', see: 'On GitHub, the Tags list shows <b>prod-0</b> on the latest main commit.' },
        { t: 'Create the deploy workflow', cmd: 'git switch develop\ngit switch -c feature/deploy-pipeline', do: 'Create <code>.github/workflows/deploy.yml</code> with the file below.',
          see: 'Three jobs: deploy-dev, validate-prod and release-prod.' },
        { t: 'The deploy.yml file', do: 'Paste this into <code>deploy.yml</code> and save.', cmd: WF_DEPLOY_17, see: '<code>environment: production</code> on release-prod only.' },
        { t: 'Change something the business can see', do: 'Open <code>force-app/main/default/objects/Delivery_Order__c/fields/Rating__c.field-meta.xml</code> and change the <code>&lt;label&gt;</code> to <b>Customer Rating</b>. Save.', cmd: 'git add .\ngit commit -m "Deploy pipeline; label Customer Rating"\ngit push -u origin feature/deploy-pipeline',
          see: 'Open a PR into develop. CI is green, and Validate in acme-dev shows the Rating field.' },
        { t: 'Merge and watch acme-dev update', do: 'Merge the PR. Open <b>Actions → Deploy</b>.', see: 'Only <b>Deploy to acme-dev</b> runs (the main jobs are skipped). In acme-dev Object Manager, the field is now <b>Customer Rating</b>.', fix: [['Deploy says nothing to deploy', 'Your branch had no force-app change. Check step 8.']] },
        { t: 'Open the release pull request', do: 'On GitHub: <b>Pull requests → New</b>, base <b>main</b>, compare <b>develop</b>. Title: <b>Release: Customer Rating</b>. Create it.', see: 'CI runs on the release PR too. When green, merge it.' },
        { t: 'Watch validation in acme-prod', do: 'Open Actions → the Deploy run for main.', see: '<b>Validate in acme-prod</b> runs Apex tests; its summary says <b>Last release: prod-0</b>. Then <b>Release to acme-prod</b> shows <b>Waiting for review</b>.' },
        { t: 'Approve the release', do: 'Click <b>Review deployments</b>, tick <b>production</b>, add a comment, <b>Approve and deploy</b>.', see: 'The release job runs: quick deploy in seconds, then a tag and release.', fix: [['Quick deploy failed: job not found', 'Someone deployed to acme-prod since validation. Re-run all jobs.']] },
        { t: 'Check Production and the release notes', cmd: 'sf org open --target-org acme-prod --path lightning/setup/ObjectManager/home', see: 'Customer Rating is live in acme-prod. On GitHub: <b>Releases → prod-N</b> lists the merged PRs. <b>Code → Environments</b> shows the deployment.' },
        { t: 'Update your laptop', cmd: 'git switch develop\ngit pull --tags', see: '<code>git tag</code> lists <b>prod-0</b> and the new <b>prod-N</b>.' }
      ],
      finish: 'You now have continuous delivery: merges deploy to acme-dev, and Production gets exactly what was validated — after a person approves — with a tag and release notes.',
      challenge: 'Practise a rollback: on the merged release PR click <b>Revert</b>, then send the revert PR through develop and main. What happens to the Rating field in each org?'
    }
  });

  // ===================== CLASS 18 =====================
  set(18, {
    mins: 120,
    topics: 'Reusable workflows with inputs, secrets and outputs, matrices, schedules, scratch-org CI, speed, security hardening and troubleshooting',
    slides: [
      { type: 'title', kicker: 'Class 18 · Part D capstone', title: 'Reusable Pipelines & Actions Capstone', sub: 'Okasari raayandi, anni chotla vaadandi — tarvata pipeline antha kalipi', tags: ['♻️ Reusable', '🧮 Matrix', '🧪 Scratch CI', '🩺 Troubleshooting'] },
      { type: 'cards', title: 'Ee roju em nerchukuntam? (Today’s agenda)', cols: 3, cards: [
        ['♻️', 'Reusable workflows', 'One deploy file, three callers'], ['🧮', 'Matrix', 'Same job for many orgs'], ['⏰', 'Schedules', 'Nightly tests'],
        ['🧪', 'Scratch-org CI', 'A fresh org per pull request'], ['🛡️', 'Hardening', 'Permissions, pinning, owners'], ['🩺', 'Troubleshooting', 'Read, re-run, debug']] },
      { type: 'image', title: 'Write once, call many times', src: 'assets/images/reusable-workflows.svg', alt: 'pr.yml, deploy-dev.yml and release.yml call one reusable sf-deploy.yml; a separate scratch-org job creates, deploys, tests and deletes' },
      { type: 'term', title: 'A reusable workflow: sf-deploy.yml', lines: 'on:\n  workflow_call:\n    inputs:\n      from: { type: string, required: true }\n      mode: { type: string, default: validate }\n    secrets:\n      SF_JWT_KEY: { required: true }\n      SF_USERNAME: { required: true }\n      SF_CLIENT_ID: { required: true }\n    outputs:\n      job-id:\n        value: ${{ jobs.delta.outputs.job-id }}',
        side: [['📥', 'inputs', 'What changes per caller'], ['🔐', 'secrets', 'Passed in, never shared by default'], ['📤', 'outputs', 'Results back to the caller']] },
      { type: 'term', title: 'Calling it', lines: 'validate:\n  name: Validate in acme-dev\n  needs: lwc-checks\n  uses: ./.github/workflows/sf-deploy.yml\n  with:\n    from: origin/${{ github.base_ref }}\n    mode: validate\n  secrets:\n    SF_JWT_KEY: ${{ secrets.SF_JWT_KEY }}\n    SF_USERNAME: ${{ secrets.DEV_SF_USERNAME }}\n    SF_CLIENT_ID: ${{ secrets.DEV_SF_CLIENT_ID }}',
        note: 'Job lo <code>uses:</code> unte <code>steps:</code> raayam. Check peru ila avutundi: <b>Validate in acme-dev / Salesforce validate</b>.' },
      { type: 'compare', title: 'Reusable workflow vs composite action',
        left: { head: '♻️ Reusable workflow', kind: 'good', items: ['Whole jobs, with their own runner', '<code>on: workflow_call</code>', 'Can use environments and secrets', 'Up to 10 levels of nesting'] },
        right: { head: '🧱 Composite action', items: ['A few steps inside your job', '<code>action.yml</code> with <code>runs: composite</code>', 'Shares the caller’s runner', 'Good for “install sf + log in”'] } },
      { type: 'term', title: 'Matrix: one job, many orgs', lines: 'strategy:\n  fail-fast: false\n  matrix:\n    org: [DEV, PROD]\nsteps:\n  - name: Log in with JWT\n    env:\n      SF_USERNAME: ${{ secrets[format(\'{0}_SF_USERNAME\', matrix.org)] }}\n      SF_CLIENT_ID: ${{ secrets[format(\'{0}_SF_CLIENT_ID\', matrix.org)] }}',
        side: [['🧮', 'Two jobs', 'Run side by side'], ['🚫', 'fail-fast: false', 'One failure does not cancel the other'], ['🔑', 'format()', 'Picks DEV_… or PROD_… secrets']] },
      { type: 'cards', title: 'Schedules', cols: 3, cards: [
        ['⏰', 'cron in UTC', '<code>30 20 * * *</code> = 02:00 IST'], ['🌿', 'Default branch only', 'The file must be on main'], ['🐢', 'Not exact', 'Busy times can delay a run'],
        ['💤', 'Auto-disabled', 'Public repos: after 60 days with no activity'], ['🖱️', 'Add workflow_dispatch', 'So you can also run it by hand'], ['🌙', 'Use for', 'Nightly tests, drift checks, backups']] },
      { type: 'term', title: 'Scratch-org CI: always clean up', lines: '- name: Create a scratch org\n  run: |\n    sf org create scratch --alias ci-scratch --duration-days 1 \\\n      --definition-file config/project-scratch-def.json \\\n      --target-dev-hub devhub --wait 15\n- name: Deploy all source\n  run: sf project deploy start --source-dir force-app --target-org ci-scratch\n- name: Run all Apex tests\n  run: sf apex run test --test-level RunLocalTests --target-org ci-scratch\n- name: Delete the scratch org\n  if: always()\n  run: sf org delete scratch --target-org ci-scratch --no-prompt',
        note: 'Developer Dev Hub lo sumaru 3 active scratch orgs matrame. <code>if: always()</code> pettakapothe fail ayinappudu org alage undipothundi.' },
      { type: 'cards', title: 'Make pipelines faster', cols: 3, cards: [
        ['🔺', 'Delta', 'Deploy only what changed'], ['🗄️', 'Cache npm', '<code>cache: npm</code> in setup-node'], ['🧩', 'Fewer plugins', 'Install only what the job uses'],
        ['🛑', 'Cancel old PR runs', '<code>concurrency</code> + <code>cancel-in-progress: true</code> for PRs only'], ['⏱️', 'timeout-minutes', 'Stop stuck jobs early'], ['🏷️', 'Opt-in heavy jobs', 'Scratch CI only on a label']] },
      { type: 'cards', title: 'Harden your pipeline', cols: 3, cards: [
        ['🔐', 'permissions:', 'Read-only by default; write only where needed'], ['📌', 'Pin actions', 'Full commit SHA for third-party actions'], ['🤖', 'Dependabot', 'Keeps action versions up to date'],
        ['👥', 'CODEOWNERS', '<code>.github/workflows/</code> owned by DevOps'], ['🌍', 'Environments', 'Production secrets behind approval'], ['🚫', 'No pull_request_target', 'Unless you really know why']] },
      { type: 'cards', title: 'Troubleshooting a red run', cols: 2, cards: [
        ['👀', 'Read the first red step', 'Later failures are often caused by the first one.'], ['🔁', 'Re-run with debug logging', 'Re-run jobs → tick <b>Enable debug logging</b>.'],
        ['💻', 'Run the same command locally', 'Same sf command, same org: is it the code or the pipeline?'], ['🧾', 'Check the basics', 'Secret names, branch filters, <code>if:</code> conditions, file path.']] },
      { type: 'table', title: 'Your finished pipeline', head: ['When', 'Workflow', 'What happens'], rows: [
        ['PR opened or updated', 'ci.yml', 'Jest, ESLint, Prettier, Code Analyzer, validate in acme-dev'], ['Label <b>scratch-test</b> on a PR', 'scratch-ci.yml', 'Fresh scratch org, all tests, deleted'],
        ['Merge to develop', 'deploy.yml', 'Delta deploy to acme-dev'], ['Merge to main', 'deploy.yml', 'Validate → approval → quick deploy → tag'], ['Every night', 'nightly.yml', 'Apex tests in both orgs']] },
      { type: 'recap', title: 'Recap & homework', items: [
        ['♻️', 'workflow_call', 'inputs, secrets, outputs'], ['🧮', 'matrix', 'One job, many orgs'], ['🧪', 'Scratch CI', 'Create, test, always delete'], ['🩺', 'Debug', 'First red step, re-run with logs']],
        homework: ['Move “install sf + log in” into a composite action and use it in sf-deploy.yml.', 'Why did the required check name change after the refactor?', 'What breaks if the scratch-org delete step has no <code>if: always()</code>?', 'Interview: walk me through your GitHub Actions pipeline from PR to Production.'] },
      { type: 'title', kicker: 'Part D complete!', title: 'Questions?', sub: 'GitHub Actions pipeline ready — ippudu ade pani Azure DevOps lo.', tags: ['Next class → Azure DevOps: Boards & Repos'] }
    ],
    lab: {
      title: 'Refactor, add scratch-org CI, and run the whole pipeline', time: 90,
      goal: 'Move the deploy logic into one reusable workflow, add scratch-org and nightly matrix workflows, then take one change from a PR all the way to Production.',
      before: ['Classes 16 and 17 done: secrets, the production environment and the prod-* tags.', '<code>data/Initiative__c.json</code> in your repository (Class 11).', 'At least one free scratch org in acme-dev’s Dev Hub (<code>sf org list</code>; delete old ones).'],
      steps: [
        { t: 'Start a branch', cmd: 'git switch develop\ngit pull\ngit switch -c feature/reusable-pipeline', see: 'You are on <b>feature/reusable-pipeline</b>.' },
        { t: 'Create the reusable workflow', do: 'Create <code>.github/workflows/sf-deploy.yml</code> with this.', cmd: WF_REUSABLE, see: 'It starts with <code>on: workflow_call</code>. It cannot run on its own.' },
        { t: 'Make ci.yml call it', do: 'Replace <code>ci.yml</code> with this. Only the <b>validate</b> job changed: it is now 10 lines.', cmd: WF_CI_18, see: 'The validate job has <code>uses:</code> and no <code>steps:</code>.' },
        { t: 'Make deploy.yml call it', do: 'Replace <code>deploy.yml</code> with this. deploy-dev and validate-prod call the reusable file; release-prod is unchanged.', cmd: WF_DEPLOY_18, see: 'deploy.yml is about 40 lines shorter.' },
        { t: 'Push and open a pull request', cmd: 'git add .github\ngit commit -m "Reusable Salesforce deploy workflow"\ngit push -u origin feature/reusable-pipeline', do: 'Open a PR into develop.',
          see: 'A new check <b>Validate in acme-dev / Salesforce validate</b>, and the old required <b>Validate in acme-dev</b> stuck at “Expected — waiting”.' },
        { t: 'Fix the required check', do: 'Settings → Branches → develop rule: remove <b>Validate in acme-dev</b>, add <b>Validate in acme-dev / Salesforce validate</b>. Save.', see: 'The PR shows all required checks green.', fix: [['The new name is not in the search', 'It must have run once. Wait for the PR run to finish, then search.']] },
        { t: 'Add scratch-org CI', do: 'Create <code>.github/workflows/scratch-ci.yml</code> with this.', cmd: WF_SCRATCH, see: 'It runs only when a PR gets the <b>scratch-test</b> label, or by hand.' },
        { t: 'Add the nightly matrix', do: 'Create <code>.github/workflows/nightly.yml</code> with this.', cmd: WF_NIGHTLY, see: 'One job definition, two orgs.' },
        { t: 'Push and label the pull request', cmd: 'git add .github\ngit commit -m "Scratch-org CI and nightly tests"\ngit push', do: 'On the PR page, <b>Labels</b> (right side) → create and apply <b>scratch-test</b>.',
          see: '<b>Full test in a scratch org</b> starts. Creating the org takes 1–3 minutes.', fix: [['LIMIT_EXCEEDED', 'Too many scratch orgs. <code>sf org list</code>, delete old ones, then remove and re-add the label.']] },
        { t: 'Check the results and the clean-up', do: 'When the run finishes, download <b>apex-test-results</b>. Then ask the Dev Hub which scratch orgs are active.', cmd: 'sf data query --query "SELECT SignupUsername, Status, CreatedDate FROM ActiveScratchOrg" --target-org acme-dev',
          see: 'Test results with coverage, and <b>no</b> CI scratch org left active: the delete step ran.' },
        { t: 'Merge into develop', do: 'Merge the PR.', see: 'Actions → Deploy: <b>Deploy to acme-dev / Salesforce deploy</b> runs through the reusable workflow (nothing to deploy: only workflow files changed).' },
        { t: 'Release to Production', do: 'Open a release PR <b>develop → main</b> and merge it when green. Open the Deploy run for main.', see: 'Validate in acme-prod / Salesforce validate → approval → Release to acme-prod. No force-app changes this time, so the release job is skipped: nothing to release.' },
        { t: 'Run the nightly tests by hand', do: 'nightly.yml is on main now. Actions → <b>Nightly Apex tests → Run workflow</b> → branch main → Run.', see: 'Two jobs: <b>Apex tests in DEV</b> and <b>Apex tests in PROD</b>, both green. From tonight it also runs at 02:00 IST.' },
        { t: 'Practise debugging', do: 'Open any finished run → <b>Re-run jobs → Re-run all jobs</b>, tick <b>Enable debug logging</b>.', see: 'Extra <b>##[debug]</b> lines showing how each expression and step was evaluated. Secrets are still <b>***</b>.' }
      ],
      finish: 'Part D done: one reusable deploy workflow behind PR checks, dev deploys and approved Production releases — plus scratch-org tests on demand and nightly health checks in both orgs.',
      challenge: 'Add <code>concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }</code> to ci.yml, push twice quickly, and watch the first run get cancelled. Why must deploy.yml never do this?'
    }
  });
})();
