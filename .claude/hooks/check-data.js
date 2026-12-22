// Loads every data script from index.html (the same way the browser does) and checks
// that lesson ids are intact. Same check as in CLAUDE.md.
//
//   node .claude/hooks/check-data.js          -> prints the report (used by /check-data)
//   as a PostToolUse hook (JSON on stdin)     -> runs only when a file in data/ or assets/ changed,
//                                                exits 2 with the problem so Claude fixes it.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..', '..');

function check() {
  const w = {};
  w.window = w;
  vm.createContext(w);
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const m of html.matchAll(/<script src="([^"]+)"/g)) {
    if (m[1] === 'assets/app.js') continue;
    vm.runInContext(fs.readFileSync(path.join(root, m[1]), 'utf8'), w, { filename: m[1] });
  }
  const days = w.COURSE.modules.flatMap(m => m.days);
  const ids = days.map(x => x.id);
  const titles = days.map(x => x.t);
  const result = {
    days: days.length,
    classesReady: w.COURSE.classes.filter(c => c.slides).length,
    duplicateIds: ids.filter((x, i) => ids.indexOf(x) !== i),
    lostIds: w.LEGACY_DAY_IDS.filter(x => !ids.includes(x)),
    orphanOverlays: Object.keys(w.COURSE.class1Style).filter(x => !titles.includes(x)),
  };
  result.ok = !result.duplicateIds.length && !result.lostIds.length && !result.orphanOverlays.length;
  return result;
}

function report(r) {
  return [
    `${r.days} days, ${r.classesReady} classes ready`,
    `duplicate ids: ${JSON.stringify(r.duplicateIds)}`,
    `lost ids: ${JSON.stringify(r.lostIds)}`,
    `overlays matching no lesson: ${JSON.stringify(r.orphanOverlays)}`,
  ].join('\n');
}

function run() {
  try {
    const r = check();
    return { ok: r.ok, text: report(r) };
  } catch (e) {
    return { ok: false, text: `Course data failed to load: ${e.stack || e}` };
  }
}

if (process.stdin.isTTY) {
  const { ok, text } = run();
  console.log(text);
  process.exit(ok ? 0 : 1);
} else {
  let input = '';
  process.stdin.on('data', d => (input += d));
  process.stdin.on('end', () => {
    let file = '';
    try {
      file = (JSON.parse(input).tool_input || {}).file_path || '';
    } catch {
      // not hook input: just run the check
      const { ok, text } = run();
      console.log(text);
      process.exit(ok ? 0 : 1);
    }
    const rel = path.relative(root, path.resolve(file)).replace(/\\/g, '/');
    if (file && !/^(data|assets)\/.*\.js$/.test(rel)) process.exit(0);
    const { ok, text } = run();
    if (ok) process.exit(0);
    console.error(`Course data check failed after editing ${rel}:\n${text}`);
    process.exit(2);
  });
}
