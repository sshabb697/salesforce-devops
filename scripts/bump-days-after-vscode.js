/**
 * Module 3 gains 1 worked-example day at the end.
 * Shift "Day N" (>=30) and "#day-N" (>=30) by +1, highest first.
 */
const fs = require('fs');
const files = [
  'data/module1-foundations.js',
  'data/module2-git.js',
  'data/module3-sfcli.js',
  'data/module4-quality.js',
  'data/module5-github-actions.js',
  'data/module6-azure-devops.js',
  'data/module7-copado-devopscenter.js',
  'data/module8-advanced-capstone.js',
  'data/glossary.js',
  'data/class1-style.js',
  'README.md',
  'acme-salesforce/README.md'
];

const nums = [];
for (let n = 90; n >= 30; n--) nums.push(n);

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let t = fs.readFileSync(f, 'utf8');
  let count = 0;
  for (const from of nums) {
    const reDay = new RegExp('Day ' + from + '(?!\\d)', 'g');
    const m1 = t.match(reDay);
    if (m1) { t = t.replace(reDay, 'Day ' + (from + 1)); count += m1.length; }
    const reHash = new RegExp('#day-' + from + '(?!\\d)', 'g');
    const m2 = t.match(reHash);
    if (m2) { t = t.replace(reHash, '#day-' + (from + 1)); count += m2.length; }
  }
  if (count) {
    fs.writeFileSync(f, t);
    console.log(f, count);
  }
}
console.log('done');
