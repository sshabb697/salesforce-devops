const fs = require('fs');

let t = fs.readFileSync('assets/images/salesforce-building-blocks.svg', 'utf8');
t = t
  .replace(/Apex\.\.\.<\/\/text>/g, 'Apex...</text>')
  .replace(/emails\.\.\.<\/\/text>/g, 'emails...</text>')
  .replace(/sandbox . production/g, 'sandbox to production');
fs.writeFileSync('assets/images/salesforce-building-blocks.svg', t);

let u = fs.readFileSync('assets/images/salesforce-use-cases.svg', 'utf8');
u = u
  .replace('Example: "Case #1024 -', 'Example: Case 1024 -')
  .replace('login issue - High priority."', 'login issue - High priority.')
  .replace('Proposal - next step: demo."', 'Proposal - next step: demo.')
  .replace('Example: "Acme deal is in', 'Example: Acme deal is in');
fs.writeFileSync('assets/images/salesforce-use-cases.svg', u);

// Verify parse-ish: no non-ascii, no broken tags
for (const f of [
  'assets/images/acme-data-model.svg',
  'assets/images/salesforce-building-blocks.svg',
  'assets/images/salesforce-use-cases.svg',
  'assets/images/acme-create-paths.svg',
  'assets/images/salesforce-hub.svg',
  'assets/images/git-workflow.svg'
]) {
  const b = fs.readFileSync(f);
  const nonAscii = [...b].filter((x) => x > 127).length;
  const s = b.toString('utf8');
  const bad = (s.match(/<\/\//g) || []).length;
  console.log(f, 'nonAscii=', nonAscii, 'brokenClose=', bad);
}
