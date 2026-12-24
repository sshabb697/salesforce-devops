(function () {
  const COURSE = window.COURSE;
  const OLD_STORE_KEY = 'sfdo-course-v1'; // progress by day number; kept as a backup
  const STORE_KEY = 'sfdo-course-v2'; // progress by permanent lesson ID
  const readStore = key => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } };
  // Old keys look like d12 (done, quiz, notes) or d12-3 (lab step 3); setup-0 keys stay as they are.
  function migrate(old) {
    if (!old) return {};
    const rename = obj => Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [
      k.replace(/^d(\d+)(?=-|$)/, (all, n) => window.LEGACY_DAY_IDS[n - 1] || all), v]));
    return Object.assign({}, old, { done: rename(old.done), quiz: rename(old.quiz), lab: rename(old.lab), notes: rename(old.notes) });
  }
  const state = Object.assign({ done: {}, quiz: {}, lab: {}, notes: {}, iq: {}, trainer: false, theme: 'light', open: {} },
    readStore(STORE_KEY) || migrate(readStore(OLD_STORE_KEY)));
  const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state));

  const days = [];
  const class1 = COURSE.class1Style || {};
  COURSE.modules.forEach((m, mi) => {
    m.index = mi + 1;
    m.days.forEach(d => {
      d.module = m;
      d.n = days.length + 1;
      d.key = d.id; // permanent: never change a lesson's id
      // Class 1 overlays: Roman Telugu + recap on every day (day-local values win)
      const overlay = class1[d.t];
      if (overlay) {
        if (d.analogy && overlay.hinglish && !d.analogy.hinglish) d.analogy.hinglish = overlay.hinglish;
        if (overlay.recap && !d.recap) d.recap = overlay.recap;
      }
      days.push(d);
    });
  });

  const core = days.filter(d => !d.optional); // optional days do not affect progress

  const $ = (s, el = document) => el.querySelector(s);
  const main = $('#main');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ---------- theme / trainer ----------
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
  }
  applyTheme();
  $('#themeBtn').onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); location.reload(); };
  const tt = $('#trainerToggle');
  tt.checked = state.trainer;
  document.body.classList.toggle('trainer-on', state.trainer);
  tt.onchange = () => { state.trainer = tt.checked; document.body.classList.toggle('trainer-on', tt.checked); save(); };
  $('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');

  // ---------- sidebar ----------
  function renderNav(activeN) {
    const nav = $('#moduleNav');
    nav.innerHTML = COURSE.modules.map(m => {
      const done = m.days.filter(d => state.done[d.key]).length;
      const isOpen = state.open[m.index] || (activeN && m.days.some(d => d.n === activeN));
      return `<div class="mod ${isOpen ? 'open' : ''}" data-mod="${m.index}">
        <button class="mod-head">${m.icon} ${esc(m.title)} <small>${done}/${m.days.length}</small></button>
        <div class="mod-days">${m.days.map(d => `
          <a class="day-link ${d.n === activeN ? 'active' : ''}" href="#day-${d.n}" data-search="${esc((d.t + ' ' + (d.tags || []).join(' ')).toLowerCase())}">
            <span class="dot">${state.done[d.key] ? '✅' : d.n}</span><span>${esc(d.t)}</span></a>`).join('')}
        </div></div>`;
    }).join('');
    nav.querySelectorAll('.mod-head').forEach(b => b.onclick = () => {
      const el = b.parentElement; el.classList.toggle('open');
      state.open[el.dataset.mod] = el.classList.contains('open'); save();
    });
    const pct = Math.round(core.filter(d => state.done[d.key]).length / core.length * 100);
    $('#progressPct').textContent = pct + '%';
    $('#progressFill').style.width = pct + '%';
    applySearch();
  }

  function applySearch() {
    const q = $('#search').value.trim().toLowerCase();
    document.querySelectorAll('.day-link').forEach(a => a.classList.toggle('hidden', q && !a.dataset.search.includes(q)));
    if (q) document.querySelectorAll('.mod').forEach(m => m.classList.add('open'));
  }
  $('#search').oninput = applySearch;

  // ---------- helpers ----------
  const codeBlock = (c) => `<div class="code-wrap">${c.title ? `<div class="code-title">📄 ${esc(c.title)}</div>` : '<div class="code-title">&nbsp;</div>'}
    <button class="copy-btn">Copy</button><pre class="code">${esc(c.src.trim())}</pre></div>`;

  function wireCopy(root) {
    root.querySelectorAll('.copy-btn').forEach(b => b.onclick = () => {
      navigator.clipboard.writeText(b.nextElementSibling.textContent);
      b.textContent = 'Copied!'; setTimeout(() => b.textContent = 'Copy', 1200);
    });
  }

  function renderDiagrams() {
    const nodes = main.querySelectorAll('pre.mermaid:not([data-processed])');
    if (!nodes.length) return;
    if (window.mermaid) window.mermaid.run({ nodes }).catch(() => {});
  }
  window.addEventListener('mermaid-ready', renderDiagrams);
  window.addEventListener('mermaid-failed', () => {
    main.querySelectorAll('pre.mermaid').forEach(n => n.insertAdjacentHTML('afterend',
      '<div class="callout warn">Diagram needs an internet connection (Mermaid CDN). The source is shown above.</div>'));
  });

  // ---------- views ----------
  function home() {
    const totalLabs = days.filter(d => d.lab).length;
    const totalQ = days.reduce((a, d) => a + (d.quiz || []).length, 0);
    const next = core.find(d => !state.done[d.key]) || days[0];
    main.innerHTML = `
      <section class="hero">
        <div class="eyebrow" style="color:#cfe6ff">For professionals with ~5 years of Salesforce experience</div>
        <h1>Salesforce DevOps Mastery in ${days.length} Days</h1>
        <p>Start with what Salesforce is (even if you are non-IT), then go from change sets to fully automated, governed release pipelines.
        Every day across <b>all 8 modules</b> has a plain-English analogy, Roman Telugu helper, Class-1-style recap/interview Qs, visuals, a quiz and a lab. You will build real pipelines with <b>Salesforce CLI</b>, <b>GitHub Actions</b>,
        <b>Azure DevOps</b>, <b>Copado</b> and <b>DevOps Center</b>.</p>
        <a class="btn" href="#day-${next.n}">${state.done[days[0].key] ? '▶ Continue: Day ' + next.n : '▶ Start Day 1'}</a>
        <a class="btn" style="margin-left:8px" href="#setup">🧰 Setup checklist</a>
        <div class="callout info" style="margin-top:16px;background:rgba(255,255,255,.12);border-left-color:#fff;color:#fff">
          📤 <b>Students:</b> bookmark this page — no install needed. Progress stays in your browser.
          Instructors: push to <code>main</code> and share the GitHub Pages URL (see README).
          Hands-on app: deploy the sample project in <code>acme-salesforce/</code> (see <a href="#setup" style="color:#fff;text-decoration:underline">Setup</a>).
        </div>
        <div class="stats">
          <div class="stat"><b>${days.length}</b>Daily sessions</div>
          <div class="stat"><b>${COURSE.modules.length}</b>Modules</div>
          <div class="stat"><b>${totalLabs}</b>Hands-on labs</div>
          <div class="stat"><b>${totalQ}</b>Quiz questions</div>
        </div>
      </section>
      <div class="card">
        <h2>🧭 How each day works</h2>
        <div class="grid">
          <div class="concept"><h4>🎯 Objectives</h4><p>What you will be able to do by the end of the session.</p></div>
          <div class="concept"><h4>💡 Explain it simply</h4><p>Everyday analogies (Swiggy delivery, kitchens, order bills) + optional Roman Telugu — Class 1 style.</p></div>
          <div class="concept"><h4>🖼️ Visual diagram</h4><p>A picture of the flow, so students can see it before they type it.</p></div>
          <div class="concept"><h4>🧠 Key concepts + code</h4><p>The real detail for experienced professionals, with copy-paste snippets.</p></div>
          <div class="concept"><h4>❓ Quick quiz</h4><p>Instant feedback with explanations.</p></div>
          <div class="concept"><h4>🧪 Lab</h4><p>Step-by-step practice with a checklist, a way to verify it and a stretch challenge.</p></div>
        </div>
        <div class="callout ok">🎓 <b>New: classes with slides and step-by-step labs.</b> All 30 classes are ready: foundations, VS Code & CLI, Change Sets, Workbench, ANT, safe deploys, branching, scratch orgs, JWT, quality gates, delta deploys, GitHub Actions and Azure DevOps pipelines, Copado, Flosum, DevOps Center, Gearset, release management, security and AI in DevOps, and a capstone with demo and interview prep. <a href="#classes"><b>Open the classes →</b></a></div>
        <div class="callout info">🧩 <b>New: Concept Cards.</b> Objects, fields, permission sets, Git, deploys and pipelines explained in one picture each. <a href="#concepts"><b>Open the cards →</b></a></div>
        <div class="callout ok">🎤 <b>New: Interview Cards.</b> ${(COURSE.interview || { cards: [] }).cards.length} common Salesforce DevOps interview questions, each with a short answer and a picture. Practise and mark the ones you know. <a href="#interview"><b>Start practising →</b></a></div>
        <div class="callout info">🛠️ <b>New here? Start small:</b> build one tiny app with six tools. <a href="#build"><b>Build It 6 Ways →</b></a></div>
        <div class="callout ok">📦 <b>Shared sample app:</b> <code>acme-salesforce/</code> is a ready DX project (Project__c, Apex, LWC, Flow, CI starters).
          Use one app across CLI → GitHub → Azure DevOps → Copado.
          <a href="#project"><b>See the visual guide →</b></a> (what it is + how to create it in Salesforce with pictures).</div>
        <div class="card">
          <h2>🗺️ Learn Salesforce DevOps the easy way</h2>
          <p>Research-backed order: understand Salesforce → Git → CLI → quality gates → automate (GitHub/Azure) → promote (Copado / DevOps Center).</p>
          <img class="lesson-img" src="assets/images/sf-devops-learning-path.jpg" alt="Salesforce DevOps learning path" loading="lazy"/>
          <div class="diagram-caption">New Module 1 topics: roles · three ways of working · shift-left quality gates — with posters.</div>
          <div class="concepts" style="margin-top:12px">
            <div class="concept"><h4>👥 Roles</h4><p>Admin, developer, release manager, business — one Git process for clicks and code.</p></div>
            <div class="concept"><h4>🗺️ Three models</h4><p>Org-based → source-driven (start here) → packages when you scale.</p></div>
            <div class="concept"><h4>🧯 Shift-left</h4><p>Catch Flow/Apex mistakes in a PR, not after customers feel them.</p></div>
            <div class="concept"><h4>📦 Acme app</h4><p>Practice on one sample Project Portfolio instead of reinventing metadata.</p></div>
          </div>
          <p style="margin-top:12px">Companion Excel tracker topics (Apex/Flow, Hello YAML, Key Vault, JWT vs web login) are now woven into Module 1 &amp; 6.
            Official links live under <a href="#resources"><b>Resources</b></a>.</p>
        </div>
        <div class="callout info">👩‍🏫 Turn on <b>Trainer mode</b> (top right) to see timings, talking points and discussion prompts for teaching each session.</div>
      </div>
      <h2>📚 Modules</h2>
      <div class="grid">${COURSE.modules.map(m => {
        const done = m.days.filter(d => state.done[d.key]).length;
        return `<div class="card mod-card" style="border-left-color:${m.color}" data-go="${m.days[0].n}">
          <div class="eyebrow">Module ${m.index} · Days ${m.days[0].n}–${m.days[m.days.length - 1].n}</div>
          <h3>${m.icon} ${esc(m.title)}</h3><p>${esc(m.summary)}</p>
          <div class="mini-bar"><div style="width:${done / m.days.length * 100}%"></div></div></div>`;
      }).join('')}</div>`;
    main.querySelectorAll('[data-go]').forEach(c => c.onclick = () => location.hash = 'day-' + c.dataset.go);
    renderNav(0);
  }

  function glossary() {
    main.innerHTML = `<div class="card"><h1>📖 Glossary</h1><p>Plain-English definitions you can share with non-technical learners.</p>
      <input id="gsearch" type="search" placeholder="Filter terms…" style="padding:8px 12px;border-radius:8px;border:1px solid var(--border);width:100%;margin-bottom:10px;background:var(--bg);color:var(--text)">
      <table class="gloss"><tbody>${COURSE.glossary.map(([t, d]) =>
        `<tr data-s="${esc((t + ' ' + d).toLowerCase())}"><td>${esc(t)}</td><td>${d}</td></tr>`).join('')}</tbody></table></div>`;
    $('#gsearch').oninput = e => main.querySelectorAll('tr[data-s]').forEach(r =>
      r.style.display = r.dataset.s.includes(e.target.value.toLowerCase()) ? '' : 'none');
    renderNav(0);
  }

  function setup() {
    const s = COURSE.setup;
    main.innerHTML = `<div class="card"><h1>🧰 Setup checklist (do this before Day 1)</h1>
      <p>${s.intro}</p>
      <div class="callout info">📦 New here? Read the visual guide first: <a href="#project"><b>Acme Project Portfolio</b></a> — what it is and how to create it in Salesforce with pictures.</div>
      ${s.items.map((it, i) => `<div class="lab-step ${state.lab['setup-' + i] ? 'checked' : ''}">
        <input type="checkbox" data-k="setup-${i}" ${state.lab['setup-' + i] ? 'checked' : ''}/>
        <div><b>${esc(it[0])}</b><br>${it[1]}${it[2] ? codeBlock({ src: it[2] }) : ''}</div></div>`).join('')}
      </div>
      ${(s.gallery || []).length ? `<div class="card"><h2>📸 VS Code + Salesforce CLI in pictures</h2>
        <p>Classroom screenshots: install <code>sf</code> v2, add the Extension Pack, generate a project, authorize an org, then preview → validate → deploy.</p>
        ${s.gallery.map(img => `
          <h3>🖼️ ${esc(img.title || 'Screenshot')}</h3>
          ${img.text ? `<p>${img.text}</p>` : ''}
          <img class="lesson-img" src="${esc(img.src)}" alt="${esc(img.alt || img.title || 'VS Code screenshot')}" loading="lazy"/>
          ${img.caption ? `<div class="diagram-caption">${img.caption}</div>` : ''}
          ${img.credit ? `<div class="img-credit">${img.credit}</div>` : ''}`).join('')}
        <div class="callout warn">⚠️ Screenshots can show local paths/usernames from the demo machine. Never share your own access tokens, <code>sf org display --verbose</code> output, or <code>server.key</code>.</div>
      </div>` : ''}`;
    wireChecks(); wireCopy(main); renderNav(0);
  }

  function resources() {
    const r = COURSE.resources;
    if (!r) return home();
    main.innerHTML = `
      <div class="eyebrow">From the Learning Tracker Excel + official docs</div>
      <h1>${esc(r.title)}</h1>
      <div class="card"><p>${r.intro}</p>
        <a class="btn" href="#cheatsheet">🧾 Cheatsheet</a>
        <a class="btn secondary" style="margin-left:8px" href="#setup">🧰 Setup</a>
      </div>
      ${r.groups.map(gr => `
        <div class="card">
          <h2>${esc(gr.title)}</h2>
          <ul>${gr.items.map(([name, href, note]) => {
            const isHash = String(href).startsWith('#');
            const a = isHash
              ? `<a href="${esc(href)}">${esc(name)}</a>`
              : `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}</a>`;
            return `<li>${a}${note ? ` — <span style="color:var(--muted)">${esc(note)}</span>` : ''}</li>`;
          }).join('')}</ul>
        </div>`).join('')}`;
    renderNav(0);
  }

  function cheatsheet() {
    const c = COURSE.cheatsheet;
    if (!c) return home();
    main.innerHTML = `
      <div class="eyebrow">Quick reference · sourced from Salesforce Help, Well-Architected, Lifecycle Center</div>
      <h1>${esc(c.title)}</h1>
      <div class="card"><p>${c.intro}</p>
        <a class="btn" href="#project">📦 Acme visual guide</a>
        <a class="btn secondary" style="margin-left:8px" href="#day-1">▶ Start Day 1</a>
      </div>
      ${c.groups.map(gr => `
        <div class="card">
          <h2>${esc(gr.title)}</h2>
          <div class="concepts">${gr.items.map(([h, p]) =>
            `<div class="concept"><h4>${esc(h)}</h4><p>${p}</p></div>`).join('')}</div>
        </div>`).join('')}
      <div class="card">
        <h2>🖼️ Keep these posters handy</h2>
        <img class="lesson-img" src="assets/images/sf-devops-learning-path.jpg" alt="Learning path" loading="lazy"/>
        <div class="diagram-caption">Learning order</div>
        <img class="lesson-img" src="assets/images/sf-dependencies.jpg" alt="Dependencies" loading="lazy"/>
        <div class="diagram-caption">Bring the dependencies</div>
        <img class="lesson-img" src="assets/images/sf-permsets-vs-profiles.jpg" alt="Permission sets vs profiles" loading="lazy"/>
        <div class="diagram-caption">Safer access in Git</div>
      </div>`;
    renderNav(0);
  }

  function projectGuide() {
    const g = COURSE.projectGuide;
    if (!g) return home();
    const media = (img) => {
      if (!img) return '';
      return `<img class="lesson-img" src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy"/>${
        img.caption ? `<div class="diagram-caption">${img.caption}</div>` : ''}`;
    };
    main.innerHTML = `
      <div class="eyebrow">Shared sample app · used in every DevOps module</div>
      <h1>${esc(g.title)}</h1>
      <div class="card"><p>${g.intro}</p>
        <a class="btn" href="#setup">🧰 Go to Setup checklist</a>
        <a class="btn secondary" style="margin-left:8px" href="#day-1">▶ Start Day 1</a>
      </div>
      ${g.sections.map((sec, si) => `
        <div class="card">
          <h2>${si + 1}. ${esc(sec.title)}</h2>
          ${sec.text ? `<p>${sec.text}</p>` : ''}
          ${media(sec.image)}
          ${media(sec.image2)}
          ${sec.bullets ? `<div class="concepts">${sec.bullets.map(([h, p]) =>
            `<div class="concept"><h4>${esc(h)}</h4><p>${p}</p></div>`).join('')}</div>` : ''}
          ${sec.steps ? sec.steps.map((st, i) => {
            const [t, c] = Array.isArray(st) ? st : [st];
            const isCmd = c && /^(sf |cd |mkdir |\.\\)/.test(c);
            return `<div class="wt-step"><h3>Step ${i + 1}. ${esc(t)}</h3>${c
              ? (isCmd ? codeBlock({ src: c }) : `<p>${esc(c)}</p>`)
              : ''}</div>`;
          }).join('') : ''}
          ${sec.diagram ? `<h3>🖼️ ${esc(sec.diagramTitle || 'Diagram')}</h3>
            <div class="diagram"><pre class="mermaid">${esc(sec.diagram.trim())}</pre></div>` : ''}
        </div>`).join('')}
      <div class="card callout ok">
        ✅ <b>Success check:</b> In your Dev org, App Launcher shows <b>Acme Projects</b>, you can create a Project,
        and (if you deployed the sample) a Kickoff milestone appears. Then continue with Git / CLI / pipelines using the same folder.
      </div>`;
    wireCopy(main);
    renderNav(0);
    renderDiagrams();
  }

  // ---------- Build It 6 Ways ----------
  const buildSteps = COURSE.buildIt.steps;
  const buildDays = s => (s.days || []).map(id => days.find(d => d.id === id)).filter(Boolean);
  const buildWhen = s => s.when || buildDays(s).map(d => `<a href="#day-${d.n}">Day ${d.n}</a>`).join(', ');
  const buildDone = s => s.tasks.filter((_, i) => state.lab[`build-${s.id}-${i}`]).length;

  function buildBox(d) {
    const i = buildSteps.findIndex(s => s.ready && s.days.includes(d.id));
    if (i < 0) return '';
    const s = buildSteps[i];
    return `<div class="card"><h2>🛠️ Today on our project: ${esc(s.tool)}</h2>
      <p>You will add: <b>${esc(s.adds)}</b>. ${esc(s.learn)}.</p>
      <a class="btn" href="#build-${s.id}">Open Step ${i + 1}</a></div>`;
  }

  function buildHome() {
    const b = COURSE.buildIt;
    main.innerHTML = `<h1>🛠️ ${esc(b.title)}</h1>
      <div class="card"><p>${b.intro}</p>
        <div style="overflow-x:auto"><table class="gloss"><thead><tr><th>Step</th><th>Tool</th><th>You add</th><th>You learn</th><th>When</th><th>Start</th></tr></thead>
        <tbody>${b.steps.map((s, i) => `<tr><td>${i + 1}</td><td>${s.icon} ${esc(s.tool)}</td><td>${esc(s.adds)}</td><td>${esc(s.learn)}</td><td>${buildWhen(s)}</td>
          <td>${s.ready ? `<a class="btn" href="#build-${s.id}">Open</a><br><small>${buildDone(s)}/${s.tasks.length} done</small>` : 'Coming next'}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="card"><h2>How every step works</h2><ol><li><b>Build</b> one small change.</li><li><b>Save</b> it in Git (from Step 2).</li><li><b>Check</b> it before you send it.</li><li><b>Deploy</b> it: send it to Dev, then Prod.</li><li><b>See</b> it in Prod.</li><li><b>Compare</b> it with the last tool.</li></ol></div>
      <div class="card"><h2>⚖️ Compare the six tools</h2><p>Fill this in from memory first, then check. It shows how you used each tool in these steps.</p>
        <details><summary><b>Show the answers</b></summary><div style="overflow-x:auto"><table class="gloss"><thead><tr><th>Tool</th><th>Who saves to Git?</th><th>Who checks?</th><th>Who deploys?</th><th>Good for</th></tr></thead>
        <tbody>${b.compare.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></div>
      <div class="callout info">This small app is called <b>Student Project</b>. It is separate from the bigger <a href="#project">Acme app</a>, so the two cannot overwrite each other.</div>`;
    renderNav(0);
  }

  function buildStep(id) {
    const i = buildSteps.findIndex(s => s.id === id && s.ready);
    if (i < 0) return buildHome();
    const s = buildSteps[i], prev = buildSteps[i - 1], next = buildSteps[i + 1];
    main.innerHTML = `<div class="eyebrow">Build It 6 Ways · Step ${i + 1} of ${buildSteps.length} · ${buildWhen(s)}</div>
      <h1>${s.icon} ${esc(s.tool)}</h1>
      <span class="pill">⏱️ ${s.time}</span><span class="pill">Adds: ${esc(s.adds)}</span>
      <div class="card"><h2>🎯 Goal</h2><p>${s.goal}</p><b>Before you start</b><ul>${s.before.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="card lab"><h2>👣 Do this</h2>${s.tasks.map(([t, text, code], k) => {
        const key = `build-${s.id}-${k}`;
        return `<div class="lab-step ${state.lab[key] ? 'checked' : ''}"><input type="checkbox" data-k="${key}" aria-label="Done: ${esc(t)}" ${state.lab[key] ? 'checked' : ''}/>
          <div style="min-width:0;flex:1"><b>${k + 1}. ${esc(t)}</b>${text ? `<br>${text}` : ''}${code ? codeBlock({ src: code }) : ''}</div></div>`;
      }).join('')}
      <div class="callout ok">✅ <b>You should see:</b> ${s.see}</div></div>
      <div class="card"><h2>🔧 If something goes wrong</h2><ul>${s.errors.map(([e, f]) => `<li><b>${esc(e)}:</b> ${f}</li>`).join('')}</ul></div>
      <div class="callout info">💬 <b>Compare:</b> ${s.compare}</div>
      <div class="nav-row">${prev ? `<a class="btn secondary" href="#build-${prev.id}">← Step ${i}</a>` : '<span></span>'}
        <a class="btn secondary" href="#build">All steps</a>
        ${next && next.ready ? `<a class="btn secondary" href="#build-${next.id}">Step ${i + 2} →</a>` : '<span></span>'}</div>`;
    wireChecks(); wireCopy(main); renderNav(0);
  }

  // ---------- Classes: slides + step-by-step labs ----------
  const classes = COURSE.classes || [];
  let deckState = null; // { cls, i } while a slide deck is on screen

  const lang = s => (s.en || s.hi) ? `<div class="s-lang">${s.en ? `<div class="en"><small>ENGLISH</small>${s.en}</div>` : ''}${s.hi ? `<div class="hi"><small>ROMAN TELUGU</small>${s.hi}</div>` : ''}</div>` : '';
  const note = s => s.note ? `<div class="s-note">💡 ${s.note}</div>` : '';
  const head = s => `<h2>${s.title}</h2>${s.sub ? `<p class="s-sub">${s.sub}</p>` : ''}`;
  const term = lines => `<div class="s-term">${lines.split('\n').map(l =>
    l.startsWith('$ ') ? `<span class="p">$</span> ${esc(l.slice(2))}` : l.startsWith('#') ? `<span class="c">${esc(l)}</span>` : `<span class="o">${esc(l)}</span>`).join('\n')}</div>`;
  const cardsHTML = (cards, cols) => `<div class="s-cards" style="--cols:${cols || Math.min(cards.length, 4)}">${cards.map(([ic, h, t]) =>
    `<div class="s-card">${ic ? `<span class="s-ic">${ic}</span>` : ''}<b>${h}</b>${t ? `<span>${t}</span>` : ''}</div>`).join('')}</div>`;

  function slideHTML(s, i, total) {
    const num = `<div class="s-num">${i + 1} / ${total}</div>`;
    switch (s.type) {
      case 'title':
      case 'section':
        return `<div class="slide s-${s.type}">${s.kicker ? `<div class="s-kicker">${s.kicker}</div>` : ''}<h2>${s.title}</h2>
          ${s.sub ? `<p class="s-sub">${s.sub}</p>` : ''}${s.tags ? `<div class="s-tags">${s.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}${num}</div>`;
      case 'cards':
        return `<div class="slide">${head(s)}<div class="s-body">${cardsHTML(s.cards, s.cols)}${lang(s)}${note(s)}</div>${num}</div>`;
      case 'flow':
        return `<div class="slide">${head(s)}<div class="s-body"><div class="s-flow" style="--cols:${s.cols || s.steps.length}">${s.steps.map(([h, t]) =>
          `<div><b>${h}</b>${t ? `<span>${t}</span>` : ''}</div>`).join('')}</div>${lang(s)}${note(s)}</div>${num}</div>`;
      case 'compare':
        return `<div class="slide">${head(s)}<div class="s-body"><div class="s-cols">${[s.left, s.right].map(c =>
          `<div class="s-col ${c.kind || ''}"><h3>${c.head}</h3><ul>${c.items.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>${lang(s)}${note(s)}</div>${num}</div>`;
      case 'table':
        return `<div class="slide">${head(s)}<div class="s-body"><table><thead><tr>${s.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${s.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${lang(s)}${note(s)}</div>${num}</div>`;
      case 'term':
        return `<div class="slide">${head(s)}<div class="s-body">${s.side ? `<div class="s-split"><div>${term(s.lines)}</div><div>${cardsHTML(s.side, 1)}</div></div>` : term(s.lines)}${lang(s)}${note(s)}</div>${num}</div>`;
      case 'image':
        return `<div class="slide">${head(s)}<div class="s-body">${s.side ? `<div class="s-split"><div><img class="s-img" src="${esc(s.src)}" alt="${esc(s.alt || '')}"/></div><div>${cardsHTML(s.side, 1)}</div></div>`
          : `<img class="s-img" src="${esc(s.src)}" alt="${esc(s.alt || '')}"/>`}${lang(s)}${note(s)}</div>${num}</div>`;
      case 'recap':
        return `<div class="slide">${head(s)}<div class="s-body">${cardsHTML(s.items, 2)}
          ${s.homework ? `<div class="s-hw"><b>📝 Homework / interview questions</b><ol>${s.homework.map(h => `<li>${h}</li>`).join('')}</ol></div>` : ''}${note(s)}</div>${num}</div>`;
      default:
        return `<div class="slide">${head(s)}${num}</div>`;
    }
  }

  const classDone = c => !!state.done['class-' + c.id];
  const labKey = (c, i) => `c${c.id}-${i}`;

  function classesHome() {
    deckState = null;
    const ready = classes.filter(c => c.slides);
    main.innerHTML = `<h1>🎓 Classes</h1>
      <div class="card"><p>Each class has <b>slides</b> for teaching (about 1 hour) and a <b>step-by-step lab</b> for practice (about 1 hour).
        Present the slides with the arrow keys, or press <b>F</b> for full screen.</p>
        <div class="callout info">${ready.length === classes.length ? `All ${classes.length} classes are ready.` : `${ready.length} of ${classes.length} classes are ready. The others will be added in batches. Until then, use the matching lessons in the side menu.`}</div></div>
      ${[...new Set(classes.map(c => c.part))].map(p => `<div class="card class-list"><h2>${esc(p)}</h2>${classes.filter(c => c.part === p).map(c => `
        <div class="class-row ${c.slides ? 'ready' : ''} ${classDone(c) ? 'done' : ''}"><span class="n">${classDone(c) ? '✓' : c.id}</span>
          <div><b>${c.slides ? `<a href="#class-${c.id}">Class ${c.id}: ${esc(c.title)}</a>` : `Class ${c.id}: ${esc(c.title)}`}</b><br><small>${esc(c.topics)}</small></div>
          ${c.slides ? `<a class="btn secondary" href="#class-${c.id}-lab">Lab</a>` : '<small>Coming soon</small>'}</div>`).join('')}</div>`).join('')}`;
    renderNav(0);
  }

  function classView(id, tab) {
    const c = classes.find(x => String(x.id) === id && x.slides);
    if (!c) return classesHome();
    const idx = classes.indexOf(c), prev = classes[idx - 1], next = classes[idx + 1];
    main.innerHTML = `<div class="eyebrow"><a href="#classes">Classes</a> · ${esc(c.part)} · about ${c.mins || 120} min</div>
      <h1>Class ${c.id}: ${esc(c.title)}</h1>
      <div class="class-tabs"><a href="#class-${c.id}" class="${tab === 'lab' ? '' : 'on'}">📽️ Slides (${c.slides.length})</a>
        <a href="#class-${c.id}-lab" class="${tab === 'lab' ? 'on' : ''}">🧪 Lab (${c.lab.steps.length} steps)</a></div>
      <div id="classBody"></div>
      <div class="nav-row">${prev && prev.slides ? `<a class="btn secondary" href="#class-${prev.id}">← Class ${prev.id}</a>` : '<span></span>'}
        <button class="btn ${classDone(c) ? 'done' : ''}" id="classDoneBtn">${classDone(c) ? '✅ Class complete' : 'Mark class complete'}</button>
        ${next && next.slides ? `<a class="btn secondary" href="#class-${next.id}">Class ${next.id} →</a>` : '<span></span>'}</div>`;
    $('#classDoneBtn').onclick = () => { state.done['class-' + c.id] = !classDone(c); save(); classView(id, tab); };
    if (tab === 'lab') { deckState = null; renderLab(c); }
    else { deckState = { c, i: /^\d+$/.test(tab || '') ? Math.min(Math.max(+tab - 1, 0), c.slides.length - 1) : 0 }; renderDeck(); }
    renderNav(0);
  }

  function renderDeck() {
    const { c, i } = deckState, s = c.slides[i], body = $('#classBody');
    if (!body) return;
    body.innerHTML = `<div class="deck" id="deck"><div class="slide-frame">${slideHTML(s, i, c.slides.length)}</div>
      <div class="deck-bar"><button class="btn secondary" id="sPrev" ${i ? '' : 'disabled'}>← Back</button>
        <div class="dots">${c.slides.map((_, k) => `<button class="${k === i ? 'on' : ''}" data-k="${k}" aria-label="Slide ${k + 1}"></button>`).join('')}</div>
        <button class="btn secondary" id="sFull">⛶ Full screen</button>
        <button class="btn" id="sNext">${i < c.slides.length - 1 ? 'Next →' : 'Start the lab →'}</button></div></div>
      ${s.notes ? `<div class="card trainer trainer-only slide-notes"><h2>👩‍🏫 Trainer notes</h2><ul>${s.notes.map(n => `<li>${n}</li>`).join('')}</ul></div>` : ''}`;
    $('#sPrev').onclick = () => goSlide(-1);
    $('#sNext').onclick = () => i < c.slides.length - 1 ? goSlide(1) : (location.hash = `class-${c.id}-lab`);
    $('#sFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : $('#deck').requestFullscreen && $('#deck').requestFullscreen();
    body.querySelectorAll('.dots button').forEach(b => b.onclick = () => { deckState.i = +b.dataset.k; renderDeck(); });
  }

  function goSlide(d) {
    if (!deckState) return;
    const n = deckState.i + d;
    if (n < 0 || n >= deckState.c.slides.length) return;
    const full = !!document.fullscreenElement;
    deckState.i = n;
    if (full) { // keep full screen: only swap the slide inside the deck
      const { c, i } = deckState;
      $('#deck .slide-frame').innerHTML = slideHTML(c.slides[i], i, c.slides.length);
      $('#deck').querySelectorAll('.dots button').forEach((b, k) => b.classList.toggle('on', k === i));
      $('#sPrev').disabled = !i;
    } else renderDeck();
  }

  document.addEventListener('keydown', e => {
    if (!deckState || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); goSlide(1); }
    if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); goSlide(-1); }
    if (e.key === 'f' || e.key === 'F') $('#sFull') && $('#sFull').click();
  });

  function renderLab(c) {
    const L = c.lab, body = $('#classBody');
    const count = () => L.steps.filter((_, i) => state.lab[labKey(c, i)]).length;
    body.innerHTML = `<div class="card"><h2>🎯 ${esc(L.title)}</h2><p>${L.goal}</p>
        <p><b>⏱️ About ${L.time || 60} minutes.</b> Do one step at a time. Tick it when you see the result described in the green box.</p>
        <b>Before you start</b><ul>${L.before.map(b => `<li>${b}</li>`).join('')}</ul></div>
      <div class="lab-progress"><b id="labDone">${count()} / ${L.steps.length}</b><div class="progress-bar"><div id="labFill" style="height:100%;background:linear-gradient(90deg,var(--ok),var(--brand-2));width:${count() / L.steps.length * 100}%"></div></div></div>
      ${L.steps.map((s, i) => `<div class="lab-card ${state.lab[labKey(c, i)] ? 'done' : ''}" data-i="${i}">
        <div class="lab-head"><span class="n">${i + 1}</span><h3>${s.t}</h3>
          <label><input type="checkbox" ${state.lab[labKey(c, i)] ? 'checked' : ''}/> Done</label></div>
        ${s.do ? `<p>${s.do}</p>` : ''}${s.cmd ? codeBlock({ src: s.cmd }) : ''}
        ${s.img ? `<img class="lesson-img" src="${esc(s.img)}" alt="${esc(s.t)}" loading="lazy"/>` : ''}
        ${s.see ? `<div class="see">✅ <b>You should see:</b> ${s.see}</div>` : ''}
        ${s.fix ? `<details><summary>🔧 Not working?</summary><ul>${s.fix.map(([p, f]) => `<li><b>${p}:</b> ${f}</li>`).join('')}</ul></details>` : ''}
      </div>`).join('')}
      <div class="card callout ok">🏁 <b>Finished?</b> ${L.finish}</div>
      ${L.challenge ? `<div class="callout info">🏆 <b>Extra challenge:</b> ${L.challenge}</div>` : ''}`;
    body.querySelectorAll('.lab-card input').forEach(cb => cb.onchange = () => {
      const card = cb.closest('.lab-card'), i = +card.dataset.i;
      state.lab[labKey(c, i)] = cb.checked; save();
      card.classList.toggle('done', cb.checked);
      $('#labDone').textContent = `${count()} / ${L.steps.length}`;
      $('#labFill').style.width = count() / L.steps.length * 100 + '%';
    });
    wireCopy(body);
  }

  // ---------- Generate with the CLI ----------
  const guideLink = ([label, href]) => {
    const d = href.startsWith('day:') && days.find(x => x.id === href.slice(4));
    return `<a class="btn secondary" style="margin:4px 8px 4px 0" href="${d ? '#day-' + d.n : esc(href)}">${esc(label)}</a>`;
  };

  function cliGuide() {
    const g = COURSE.cliGuide;
    const day22 = days.find(d => d.id === 'vs-code-setup-salesforce-cli-dx');
    main.innerHTML = `<div class="eyebrow">Practice for <a href="#day-${day22.n}">Day ${day22.n}</a> · works in any Dev org</div>
      <h1>⌨️ ${esc(g.title)}</h1>
      <div class="card"><p>${g.intro}</p>
        <h2>Which command makes which file?</h2>
        <div style="overflow-x:auto"><table class="gloss"><thead><tr><th>What</th><th>Command</th><th>Where the files go</th></tr></thead>
        <tbody>${g.map.map(([cmd, path, what]) => `<tr><td><b>${esc(what)}</b></td><td><code>${esc(cmd)}</code></td><td><code>${esc(path)}</code></td></tr>`).join('')}</tbody></table></div></div>
      ${g.sections.map((s, i) => `<div class="card"><h2>${i + 1}. ${esc(s.title)}</h2>
        <p>${s.text}</p>
        ${s.image ? `<img class="lesson-img" src="${esc(s.image)}" alt="${esc(s.title)} in the VS Code terminal" loading="lazy"/>` : ''}
        ${s.code ? codeBlock({ src: s.code }) : ''}
        ${s.text2 ? `<p>${s.text2}</p>` : ''}
        ${s.code2 ? codeBlock({ src: s.code2 }) : ''}
        ${s.files ? `<p style="margin-bottom:0"><b>📁 Your files now</b></p><pre class="code">${esc(s.files.join('\n'))}</pre>` : ''}
        ${s.diagram ? `<div class="diagram"><pre class="mermaid">${esc(s.diagram)}</pre></div>` : ''}
        ${s.tip ? `<div class="callout info">💡 ${s.tip}</div>` : ''}
        ${s.warn ? `<div class="callout warn">⚠️ ${s.warn}</div>` : ''}
        ${s.links ? `<div style="margin-top:10px">${s.links.map(guideLink).join('')}</div>` : ''}
      </div>`).join('')}
      <div class="card"><h2>🔧 If something goes wrong</h2><ul>${g.errors.map(([e, f]) => `<li><b>${esc(e)}:</b> ${f}</li>`).join('')}</ul></div>`;
    wireCopy(main); renderNav(0); renderDiagrams();
  }

  function wireChecks() {
    main.querySelectorAll('input[data-k]').forEach(cb => cb.onchange = () => {
      state.lab[cb.dataset.k] = cb.checked; save();
      cb.closest('.lab-step').classList.toggle('checked', cb.checked);
      const c = $('#labCount'); if (c) c.textContent = labProgress(c.dataset.day);
    });
  }

  function labProgress(n) {
    const d = days[n - 1]; const total = d.lab.steps.length;
    const done = d.lab.steps.filter((_, i) => state.lab[d.key + '-' + i]).length;
    return `${done}/${total} steps`;
  }

  function step(s, d, i) {
    const k = d.key + '-' + i;
    const [text, code] = Array.isArray(s) ? s : [s];
    return `<div class="lab-step ${state.lab[k] ? 'checked' : ''}"><input type="checkbox" data-k="${k}" ${state.lab[k] ? 'checked' : ''}/>
      <div><b>Step ${i + 1}.</b> ${text}${code ? codeBlock({ src: code }) : ''}</div></div>`;
  }

  function lesson(n) {
    const d = days[n - 1];
    if (!d) return home();
    const m = d.module;
    const prev = days[n - 2], next = days[n];
    const isDone = !!state.done[d.key];
    main.innerHTML = `
      <div class="eyebrow">Day ${d.n} of ${days.length} · Module ${m.index}: ${esc(m.title)}</div>
      <h1>${esc(d.t)}</h1>
      <div style="margin-bottom:16px">
        <span class="pill">⏱️ ${d.mins || 90} min</span><span class="pill">🎚️ ${d.level || 'Intermediate'}</span>
        ${d.optional ? '<span class="pill">Optional</span>' : ''}
        ${(d.tags || []).map(t => `<span class="pill">#${esc(t)}</span>`).join('')}
      </div>
      ${d.optional ? '<div class="callout info">This day is optional. You can skip it and go to the next day.</div>' : ''}

      <div class="card"><h2>🎯 Learning objectives</h2><ul>${d.obj.map(o => `<li>${o}</li>`).join('')}</ul></div>

      ${buildBox(d)}

      <div class="card analogy"><div class="big">${d.analogy.icon}</div>
        <div><div class="eyebrow">💡 Explain it simply (for non-technical learners)</div>
          <p>${d.analogy.text}</p>
          ${d.analogy.hinglish ? `<p class="hinglish"><span class="hinglish-label">Roman Telugu</span> ${d.analogy.hinglish}</p>` : ''}
        </div></div>

      ${d.diagram ? `<div class="card"><h2>🖼️ Visual: ${esc(d.diagramTitle || 'How it fits together')}</h2>
        <div class="diagram"><pre class="mermaid">${esc(d.diagram.trim())}</pre></div>
        ${d.diagramCaption ? `<div class="diagram-caption">${d.diagramCaption}</div>` : ''}</div>` : ''}

      ${(d.images || []).map(img => `<div class="card"><h2>🖼️ ${esc(img.title || 'Visual guide')}</h2>
        ${img.text ? `<p>${img.text}</p>` : ''}
        <img class="lesson-img" src="${esc(img.src)}" alt="${esc(img.alt || img.title || 'Lesson illustration')}" loading="lazy"/>
        ${img.caption ? `<div class="diagram-caption">${img.caption}</div>` : ''}
        ${img.credit ? `<div class="img-credit">${img.credit}</div>` : ''}
      </div>`).join('')}

      ${(d.diagrams || []).map(dg => `<div class="card"><h2>🖼️ ${esc(dg.title || 'Visual')}</h2>
        ${dg.image ? `<img class="lesson-img" src="${esc(dg.image)}" alt="${esc(dg.title || 'Diagram')}" loading="lazy"/>` : ''}
        ${dg.src ? `<div class="diagram"><pre class="mermaid">${esc(dg.src.trim())}</pre></div>` : ''}
        ${dg.caption ? `<div class="diagram-caption">${dg.caption}</div>` : ''}
        ${dg.credit ? `<div class="img-credit">${dg.credit}</div>` : ''}
      </div>`).join('')}

      ${d.walkthrough ? `<div class="card walkthrough"><h2>👣 Step-by-step walkthrough</h2>
        <p style="color:var(--muted);margin-top:0">Follow each step in order. Diagrams show what should look true after the step.</p>
        ${d.walkthrough.map(w => `<div class="wt-step">
          <h3>${w.title}</h3>
          ${w.text ? `<p>${w.text}</p>` : ''}
          ${w.image ? `<img class="lesson-img" src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy"/>` : ''}
          ${w.diagram ? `<div class="diagram"><pre class="mermaid">${esc(w.diagram.trim())}</pre></div>` : ''}
          ${w.code ? codeBlock(typeof w.code === 'string' ? { src: w.code } : w.code) : ''}
          ${w.tip ? `<div class="callout info">💡 ${w.tip}</div>` : ''}
          ${w.tip2 ? `<div class="callout ok">➡️ ${w.tip2}</div>` : ''}
          ${w.warn ? `<div class="callout warn">⚠️ ${w.warn}</div>` : ''}
        </div>`).join('')}</div>` : ''}

      <div class="card"><h2>🧠 Key concepts</h2><div class="concepts">
        ${d.concepts.map(([h, p]) => `<div class="concept"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>
        ${(d.code || []).map(codeBlock).join('')}
        ${d.pitfall ? `<div class="callout warn">⚠️ <b>Real-world pitfall:</b> ${d.pitfall}</div>` : ''}
      </div>

      ${(d.links || []).length ? `<div class="card"><h2>🔗 Learn more (official links)</h2>
        <ul>${d.links.map(([label, href]) =>
          `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a></li>`).join('')}</ul>
        <div class="diagram-caption">Curated from Trailhead, Salesforce Help/DX docs, and Microsoft Learn (also listed in the Learning Tracker Excel).</div>
      </div>` : ''}

      ${d.quiz ? `<div class="card"><h2>❓ Quick check <span class="score" id="score"></span></h2>
        ${d.quiz.map((q, qi) => `<div class="quiz-q" data-qi="${qi}"><p>${qi + 1}. ${q[0]}</p>
          ${q[1].map((o, oi) => `<button class="opt" data-oi="${oi}">${o}</button>`).join('')}
          <div class="why" style="display:none"></div></div>`).join('')}</div>` : ''}

      ${d.lab ? `<div class="card lab"><h2>🧪 Lab: ${esc(d.lab.title)} <span class="pill" id="labCount" data-day="${d.n}">${labProgress(d.n)}</span></h2>
        <p><b>Goal:</b> ${d.lab.goal}</p>
        ${d.lab.steps.map((s, i) => step(s, d, i)).join('')}
        <div class="callout ok">✅ <b>Verify:</b> ${d.lab.verify}</div>
        ${d.lab.challenge ? `<div class="callout info">🏆 <b>Stretch challenge:</b> ${d.lab.challenge}</div>` : ''}
      </div>` : ''}

      ${d.recap ? `<div class="card recap"><h2>📌 Quick recap — Gurtu pettukondi</h2>
        <div class="concepts">${(d.recap.remember || []).map(([h, p]) =>
          `<div class="concept"><h4>${h}</h4><p>${p}</p></div>`).join('')}</div>
        ${(d.recap.interview || []).length ? `<div class="callout info" style="margin-top:14px"><b>Homework / Interview Qs</b><ol style="margin:8px 0 0;padding-left:20px">${
          d.recap.interview.map(q => `<li>${q}</li>`).join('')}</ol></div>` : ''}
        ${d.recap.next ? `<div class="diagram-caption" style="margin-top:10px">Next → ${d.recap.next}</div>` : ''}
      </div>` : ''}

      ${d.teach ? `<div class="card trainer trainer-only"><h2>👩‍🏫 Trainer notes</h2>
        <ul>${d.teach.map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}

      <div class="card"><h2>📝 My notes</h2>
        <textarea class="notes" placeholder="Questions, insights, things to try at work… (saved in your browser)">${esc(state.notes[d.key] || '')}</textarea></div>

      <div class="nav-row">
        ${prev ? `<a class="btn secondary" href="#day-${prev.n}">← Day ${prev.n}</a>` : '<span></span>'}
        <button class="btn ${isDone ? 'done' : ''}" id="doneBtn">${isDone ? '✅ Completed' : 'Mark day complete'}</button>
        ${next ? `<a class="btn secondary" href="#day-${next.n}">Day ${next.n} →</a>` : '<span></span>'}
      </div>`;

    // quiz
    const qs = state.quiz[d.key] || {};
    const updateScore = () => {
      const answered = Object.keys(qs).length;
      if (!answered) return;
      const right = Object.entries(qs).filter(([qi, oi]) => d.quiz[qi][2] === oi).length;
      $('#score').textContent = `· ${right}/${d.quiz.length} correct`;
    };
    main.querySelectorAll('.quiz-q').forEach(qEl => {
      const qi = +qEl.dataset.qi; const q = d.quiz[qi];
      const reveal = (oi) => {
        qEl.querySelectorAll('.opt').forEach((b, bi) => {
          b.disabled = true;
          if (bi === q[2]) b.classList.add('correct');
          else if (bi === oi) b.classList.add('wrong');
        });
        const w = qEl.querySelector('.why');
        w.style.display = 'block';
        w.innerHTML = (oi === q[2] ? '✅ Correct. ' : '❌ Not quite. ') + q[3];
      };
      if (qs[qi] !== undefined) reveal(qs[qi]);
      qEl.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const oi = +b.dataset.oi; qs[qi] = oi; state.quiz[d.key] = qs; save(); reveal(oi); updateScore();
      });
    });
    updateScore();

    wireChecks(); wireCopy(main);
    const ta = $('textarea.notes', main);
    ta.oninput = () => { state.notes[d.key] = ta.value; save(); };
    $('#doneBtn').onclick = () => { state.done[d.key] = !state.done[d.key]; save(); lesson(n); };
    renderNav(n);
    renderDiagrams();
  }

  // ---------- concept cards (data/concepts.js) ----------
  function conceptsHome() {
    const cc = COURSE.concepts;
    if (!cc) return home();
    const byId = id => cc.cards.find(c => c.id === id);
    main.innerHTML = `<div class="eyebrow">Explained in pictures</div><h1>🧩 Concept Cards</h1>
      <div class="card"><p>${cc.intro}</p></div>
      ${cc.sections.map(s => `<h2>${esc(s.title)}</h2><div class="cc-index">${s.ids.map(byId).filter(Boolean).map(c => `
        <a class="cc-tile" href="#concept-${c.id}"><span class="cc-tile-icon">${c.icon}</span><b>${esc(c.title)}</b><small>${esc(c.sub)}</small>
          <span class="cc-dots">${c.groups.map(([, , col]) => `<i style="background:${col}"></i>`).join('')}</span></a>`).join('')}</div>`).join('')}`;
    renderNav(0);
  }

  function conceptView(id) {
    const cc = COURSE.concepts;
    const c = cc && cc.cards.find(x => x.id === id);
    if (!c) return conceptsHome();
    const order = cc.sections.flatMap(s => s.ids);
    const i = order.indexOf(id), prev = cc.cards.find(x => x.id === order[i - 1]), next = cc.cards.find(x => x.id === order[i + 1]);
    const groups = Object.fromEntries(c.groups.map(([k, label, col]) => [k, { label, col }]));
    const items = [...c.flow, ...c.chips];
    const g = it => groups[it.g] || { label: '', col: 'var(--brand)' };
    main.innerHTML = `<div class="cc">
      <div class="cc-kicker">${esc(c.kicker)}</div>
      <h1 class="cc-title">${esc(c.title)}</h1>
      <p class="cc-sub">${esc(c.sub)}</p>
      <section class="cc-panel">
        <div class="cc-label">${esc(c.flowTitle)}</div>
        <div class="cc-flow" style="--n:${c.flow.length}">${c.flow.map((it, k) => `
          <button class="cc-box" data-i="${k}" style="--c:${g(it).col}"><span class="cc-ic">${it.i}</span><b>${esc(it.t)}</b><small>${esc(it.s)}</small></button>`).join('')}</div>
        <div class="cc-rail"><span class="cc-pill">${esc(c.pill)}</span></div>
        <div class="cc-legend">${c.groups.map(([, label, col]) => `<span><i style="background:${col}"></i>${esc(label)}</span>`).join('')}</div>
      </section>
      <section class="cc-panel cc-detail" id="ccDetail" aria-live="polite"></section>
      <div class="cc-label cc-label-out">${esc(c.chipsTitle)}</div>
      <div class="cc-chips">${c.chips.map((it, k) => `
        <button class="cc-chip" data-i="${c.flow.length + k}" style="--c:${g(it).col}"><b>${esc(it.t)}</b><small>${esc(g(it).label)}</small></button>`).join('')}</div>
      <p class="cc-foot">💡 ${esc(c.tip)}</p>
      <div class="cc-nav">${prev ? `<a class="btn secondary" href="#concept-${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
        <a class="btn secondary" href="#concepts">All cards</a>
        ${next ? `<a class="btn" href="#concept-${next.id}">${esc(next.title)} →</a>` : '<span></span>'}</div>
    </div>`;
    const detail = $('#ccDetail', main);
    const show = k => {
      const it = items[k], gr = g(it);
      main.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === k));
      detail.style.setProperty('--c', gr.col);
      detail.innerHTML = `<div class="cc-dhead">${it.i ? `<span class="cc-dic">${it.i}</span>` : ''}<div><h2>${esc(it.t)}</h2>
          <span class="cc-tag">${esc(gr.label)}</span></div></div>
        <p class="cc-d">${it.d}</p>
        ${it.a ? `<div class="cc-a">🛵 <b>Like this:</b> ${it.a}</div>` : ''}
        ${it.ex ? codeBlock({ src: it.ex, title: 'Example' }) : ''}
        ${c.hi ? `<div class="cc-hi"><small>ROMAN TELUGU</small>${c.hi}</div>` : ''}
        <p class="cc-hint">Click any box above or below to explain it here.</p>`;
      wireCopy(detail);
    };
    main.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { show(+b.dataset.i); if (b.classList.contains('cc-chip')) detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
    show(0);
    renderNav(0);
  }

  // ---------- interview cards (data/interview.js) ----------
  // Marks are saved by card id in state.iq: 1 = I know this, 2 = practise again.
  let ivState = null; // { id, reveal } while one interview card is on screen
  const ivFilter = { lvl: 'All', status: 'All' };
  const ivMark = id => (state.iq || {})[id] || 0;
  const ivOrder = () => COURSE.interview.sections.flatMap(s => s.ids).filter(id => COURSE.interview.cards.some(c => c.id === id));
  const ivCard = id => COURSE.interview.cards.find(c => c.id === id);
  const ivStatusOk = id => ivFilter.status === 'All' || (ivFilter.status === 'New' && !ivMark(id)) ||
    (ivFilter.status === 'Known' && ivMark(id) === 1) || (ivFilter.status === 'Again' && ivMark(id) === 2);
  const ivShown = () => ivOrder().filter(id => (ivFilter.lvl === 'All' || ivCard(id).lvl === ivFilter.lvl) && ivStatusOk(id));

  function ivLearn(ref) {
    const [kind, id] = ref.split(':');
    if (kind === 'day') { const d = days.find(x => x.key === id); return d && `<a href="#day-${d.n}">📘 Day ${d.n}: ${esc(d.t)}</a>`; }
    if (kind === 'class') { const c = COURSE.classes.find(x => String(x.id) === id); return c && `<a href="#class-${c.id}">🎓 Class ${c.id}: ${esc(c.title)}</a>`; }
    if (kind === 'concept') { const c = COURSE.concepts && COURSE.concepts.cards.find(x => x.id === id); return c && `<a href="#concept-${c.id}">🧩 Concept card: ${esc(c.title)}</a>`; }
    return '';
  }

  function ivVisual(v) {
    const box = ([i, t, s], cls = 'iv-box') => `<div class="${cls}"><span class="iv-ic">${i}</span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    if (v.type === 'flow') return `<div class="iv-flow${v.steps.length > 5 ? ' many' : ''}">${v.steps.map(s => box(s)).join('<span class="iv-arrow" aria-hidden="true">➜</span>')}</div>`;
    if (v.type === 'grid') return `<div class="iv-grid" style="--cols:${v.items.length % 3 === 0 ? 3 : Math.min(v.items.length, 4)}">${v.items.map(s => box(s)).join('')}</div>`;
    if (v.type === 'stack') return `<div class="iv-stack${v.pyramid ? ' pyramid' : ''}">${v.layers.map((s, k) => `<div class="iv-layer" style="--k:${k};--n:${v.layers.length}">${box(s)}</div>`).join('')}</div>`;
    if (v.type === 'compare') {
      const side = ([i, t, lines], cls) => `<div class="iv-side ${cls}"><div class="iv-side-h"><span class="iv-ic">${i}</span><b>${t}</b></div><ul>${lines.map(l => `<li>${l}</li>`).join('')}</ul></div>`;
      return `<div class="iv-compare">${side(v.left, 'l')}<div class="iv-vs">${esc(v.vs || 'vs')}</div>${side(v.right, 'r')}</div>`;
    }
    return '';
  }

  function interviewHome() {
    const iv = COURSE.interview;
    if (!iv) return home();
    ivState = null;
    const all = ivOrder(), known = all.filter(id => ivMark(id) === 1).length, again = all.filter(id => ivMark(id) === 2).length;
    const shown = new Set(ivShown());
    const chip = (group, val, label) => `<button class="iv-chip ${ivFilter[group] === val ? 'on' : ''}" data-g="${group}" data-v="${val}">${label}</button>`;
    main.innerHTML = `<div class="eyebrow">Get ready for the job</div><h1>🎤 Interview Cards</h1>
      <div class="card"><p>${iv.intro}</p>
        <div class="iv-progress"><div class="iv-bar"><i style="width:${all.length ? known / all.length * 100 : 0}%"></i><i class="again" style="width:${all.length ? again / all.length * 100 : 0}%"></i></div>
          <span><b>${known}</b> of ${all.length} known · <b>${again}</b> to practise</span></div>
        <div class="iv-filters"><span>Level</span>${chip('lvl', 'All', 'All')}${chip('lvl', 'Basic', '🟢 Basic')}${chip('lvl', 'Mid', '🟡 Mid')}${chip('lvl', 'Senior', '🔴 Senior')}</div>
        <div class="iv-filters"><span>Show</span>${chip('status', 'All', 'All')}${chip('status', 'New', 'Not tried')}${chip('status', 'Again', '🔁 Practise again')}${chip('status', 'Known', '✅ Known')}</div>
        <div class="iv-actions"><button class="btn" id="ivRandom">🔀 Practise a random card</button>
          ${known + again ? '<button class="btn secondary" id="ivReset">Clear my marks</button>' : ''}</div></div>
      ${shown.size ? iv.sections.map(s => {
        const ids = s.ids.filter(id => shown.has(id));
        return ids.length ? `<h2>${esc(s.title)}</h2><div class="iv-index">${ids.map(id => {
          const c = ivCard(id), m = ivMark(id);
          return `<a class="iv-tile lvl-${c.lvl} ${m === 1 ? 'known' : m === 2 ? 'again' : ''}" href="#interview-${c.id}">
            <span class="iv-tile-top"><span class="iv-lvl">${c.lvl}</span><span class="iv-state">${m === 1 ? '✅' : m === 2 ? '🔁' : '❔'}</span></span>
            <b>${esc(c.q)}</b><small>Tap to answer →</small></a>`;
        }).join('')}</div>` : '';
      }).join('') : '<div class="card"><p>No cards match these filters.</p></div>'}`;
    main.querySelectorAll('.iv-chip').forEach(b => b.onclick = () => { ivFilter[b.dataset.g] = b.dataset.v; interviewHome(); });
    $('#ivRandom').onclick = () => ivRandom();
    const r = $('#ivReset'); if (r) r.onclick = () => { if (confirm('Clear all your “known” and “practise again” marks?')) { state.iq = {}; save(); interviewHome(); } };
    renderNav(0);
  }

  function ivRandom(skip) {
    const pool = ivShown().filter(id => id !== skip);
    const fresh = pool.filter(id => ivMark(id) !== 1);
    const from = fresh.length ? fresh : pool;
    if (!from.length) return interviewHome();
    location.hash = 'interview-' + from[Math.floor(Math.random() * from.length)];
  }

  function interviewView(id, reveal) {
    const iv = COURSE.interview, c = iv && ivCard(id);
    if (!c) return interviewHome();
    ivState = { id, reveal: !!reveal };
    const order = ivShown().includes(id) ? ivShown() : ivOrder();
    const i = order.indexOf(id), prev = order[i - 1], next = order[i + 1];
    const sec = iv.sections.find(s => s.ids.includes(id));
    const m = ivMark(id);
    const learn = (c.learn || []).map(ivLearn).filter(Boolean);
    main.innerHTML = `<div class="iv">
      <div class="iv-crumb"><a href="#interview">🎤 Interview Cards</a> · ${esc(sec ? sec.title : '')} · card ${i + 1} of ${order.length}</div>
      <section class="iv-q lvl-${c.lvl}">
        <span class="iv-lvl">${c.lvl}</span>
        <h1>${esc(c.q)}</h1>
        ${reveal ? '' : `<p class="iv-think">🤔 Answer it out loud first, in two or three sentences. Then open the card.</p>
          <button class="btn iv-reveal" id="ivReveal">Show answer <kbd>Space</kbd></button>`}
      </section>
      ${reveal ? `<section class="iv-ans">
        <div class="iv-label">The short answer</div>
        <p class="iv-a">${c.a}</p>
        <div class="iv-label">In one picture</div>
        <div class="iv-vis">${ivVisual(c.vis)}</div>
        <div class="iv-cols">
          <div><div class="iv-label">Say this to stand out</div><ul class="iv-say">${c.say.map(s => `<li>${s}</li>`).join('')}</ul></div>
          <div>${c.like ? `<div class="iv-like">🛵 <b>Like this:</b> ${c.like}</div>` : ''}
            ${c.hi ? `<div class="cc-hi"><small>ROMAN TELUGU</small>${c.hi}</div>` : ''}
            ${c.trap ? `<div class="callout warn">⚠️ <b>Watch out:</b> ${c.trap}</div>` : ''}</div>
        </div>
        ${c.ex ? codeBlock({ src: c.ex, title: 'Example' }) : ''}
        ${learn.length ? `<div class="iv-learn"><div class="iv-label">Learn it properly</div>${learn.join('')}</div>` : ''}
        <div class="iv-markrow"><span>Did you know it?</span>
          <button class="btn ${m === 1 ? 'done' : 'secondary'}" data-mark="1">✅ I knew this</button>
          <button class="btn ${m === 2 ? 'again' : 'secondary'}" data-mark="2">🔁 Practise again</button></div>
      </section>` : ''}
      <div class="cc-nav">${prev ? `<a class="btn secondary" href="#interview-${prev}">← Previous</a>` : '<span></span>'}
        <button class="btn secondary" id="ivRand">🔀 Random</button>
        ${next ? `<a class="btn" href="#interview-${next}">Next →</a>` : '<a class="btn secondary" href="#interview">All cards</a>'}</div>
    </div>`;
    const rv = $('#ivReveal'); if (rv) rv.onclick = () => interviewView(id, true);
    $('#ivRand').onclick = () => ivRandom(id);
    main.querySelectorAll('[data-mark]').forEach(b => b.onclick = () => {
      state.iq = state.iq || {};
      const v = +b.dataset.mark;
      if (state.iq[id] === v) delete state.iq[id]; else state.iq[id] = v;
      save();
      if (state.iq[id] && next) location.hash = 'interview-' + next; else interviewView(id, true);
    });
    wireCopy(main);
    renderNav(0);
  }

  document.addEventListener('keydown', e => {
    if (!ivState || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if ((e.key === ' ' || e.key === 'Enter') && !ivState.reveal) { e.preventDefault(); interviewView(ivState.id, true); }
    const order = ivShown().includes(ivState.id) ? ivShown() : ivOrder(), i = order.indexOf(ivState.id);
    if (e.key === 'ArrowRight' && order[i + 1]) location.hash = 'interview-' + order[i + 1];
    if (e.key === 'ArrowLeft' && order[i - 1]) location.hash = 'interview-' + order[i - 1];
  });

  function route() {
    const h = location.hash.slice(1);
    $('#sidebar').classList.remove('open');
    window.scrollTo(0, 0);
    deckState = null;
    ivState = null;
    if (h.startsWith('day-')) lesson(parseInt(h.slice(4), 10));
    else if (h === 'classes') classesHome();
    else if (h.startsWith('class-')) { const [, id, tab] = h.match(/^class-(\d+)(?:-(lab|\d+))?$/) || []; classView(id, tab); }
    else if (h === 'concepts') conceptsHome();
    else if (h.startsWith('concept-')) conceptView(h.slice(8));
    else if (h === 'interview') interviewHome();
    else if (h.startsWith('interview-')) interviewView(h.slice(10));
    else if (h === 'glossary') glossary();
    else if (h === 'setup') setup();
    else if (h === 'generate') cliGuide();
    else if (h === 'build') buildHome();
    else if (h.startsWith('build-')) buildStep(h.slice(6));
    else if (h === 'project') projectGuide();
    else if (h === 'cheatsheet') cheatsheet();
    else if (h === 'resources') resources();
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
