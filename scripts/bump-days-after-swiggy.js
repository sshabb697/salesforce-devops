/**
 * Module 1 inserted 1 day after Day 4 (Swiggy metaphor).
 * Shift all "Day N" references where N >= 5 by +1 (highest first).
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
  'README.md'
];

const nums = [];
for (let n = 90; n >= 5; n--) nums.push(n);

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let t = fs.readFileSync(f, 'utf8');
  let count = 0;
  for (const from of nums) {
    const re = new RegExp('Day ' + from + '(?!\\d)', 'g');
    const m = t.match(re);
    if (m) {
      t = t.replace(re, 'Day ' + (from + 1));
      count += m.length;
    }
  }
  if (count) {
    fs.writeFileSync(f, t);
    console.log(f, count);
  }
}
console.log('done');
