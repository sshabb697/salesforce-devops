const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'assets', 'images');

for (const name of fs.readdirSync(dir).filter((f) => f.endsWith('.svg'))) {
  let t = fs.readFileSync(path.join(dir, name), 'utf8');
  t = t
    .replace(/\uFFFD/g, '-')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019\u0092]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u00B7\u2022]/g, '/')
    .replace(/[\u2192\u2190]/g, '->')
    .replace(/[\u2026]/g, '...')
    .replace(/\u0014/g, '-')
    .replace(/Apex&</g, 'Apex...</')
    .replace(/emails&</g, 'emails...</')
    .replace(/sandbox ['’] production/g, 'sandbox to production');

  if (!t.startsWith('<?xml')) {
    t = '<?xml version="1.0" encoding="UTF-8"?>\n' + t;
  }

  const cleaned = [...t].map((ch) => (ch.charCodeAt(0) > 127 ? '-' : ch)).join('');
  fs.writeFileSync(path.join(dir, name), cleaned);
  const b = fs.readFileSync(path.join(dir, name));
  const nonAscii = [...b].filter((x) => x > 127).length;
  console.log(name, 'nonAscii=', nonAscii);
}
