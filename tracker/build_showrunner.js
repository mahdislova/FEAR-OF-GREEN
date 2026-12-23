// Build the showrunner tracker (the richer one) from canon.  Run:  node tracker/build_showrunner.js
// Scene text, episode headers, dossiers, world, timeline and ledger are read straight from canon.
// Short summaries, tags, secrets, objects and bonds come from tracker/showrunner/ and are notes, not canon.
const fs = require('fs'), path = require('path');
const ROOT = path.dirname(__dirname), SR = path.join(__dirname, 'showrunner');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = require('./showrunner/tracks.js');
const errors = [], warn = [];

function inline(s) {
  return esc(s).replace(/`(.+?)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])/g, '<em>$1</em>');
}
function md(text) {
  const out = [], L = text.trim().split('\n'); let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('|')) {
      const rows = []; while (i < L.length && L[i].startsWith('|')) { rows.push(cells(L[i])); i++; }
      const b = rows.filter(r => !r.every(c => /^:?-+:?$/.test(c)));
      out.push('<table><thead><tr>' + b[0].map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' + b.slice(1).map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>'); continue;
    }
    const li = l.match(/^\s*(?:-|\d+\.)\s+/);
    if (li) {
      const tag = /^\s*-/.test(l) ? 'ul' : 'ol', re = tag === 'ul' ? /^\s*-\s+/ : /^\s*\d+\.\s+/, it = [];
      while (i < L.length && re.test(L[i])) { it.push(L[i].replace(re, '')); i++; }
      out.push(`<${tag}>` + it.map(x => `<li>${inline(x)}</li>`).join('') + `</${tag}>`); continue;
    }
    const h = l.match(/^(#+)\s+(.*)/); if (h) { out.push(h[1].length === 1 ? '' : `<h3>${inline(h[2])}</h3>`); i++; continue; }
    if (/^---+$/.test(l)) { i++; continue; }
    out.push(`<p>${inline(l)}</p>`); i++;
  }
  return out.join('\n');
}
const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
const section = (t, h) => { const p = t.split(/^## /m).find(x => x.split('\n')[0].trim() === h); if (!p) errors.push('missing section: ' + h); return p ? p.slice(p.indexOf('\n') + 1).trim() : ''; };
const table = t => t.split('\n').filter(l => l.startsWith('|')).map(cells).filter(r => !r.every(c => /^:?-+:?$/.test(c))).slice(1);
const plain = s => s.replace(/\*\*|`|~~/g, '').replace(/(?<![\w*])\*(.+?)\*(?![\w*])/g, '$1');
function epsIn(s) {
  const out = [];
  for (const m of s.matchAll(/\bEps?\s+(\d+(?:\s*(?:,|and|–|-|to)\s*\d+)*)/g)) {
    let prev = null; for (const x of m[1].matchAll(/(–|-|to)?\s*(\d+)/g)) { const n = +x[2]; if (x[1] && prev) for (let k = prev + 1; k < n; k++) out.push(k); out.push(n); prev = n; }
  }
  return [...new Set(out)].filter(n => n >= 1 && n <= 10).sort((a, b) => a - b);
}

const season = read('canon/season-one.md'), cont = read('canon/continuity-and-reveals.md'), world = read('canon/world-and-rules.md'), project = read('PROJECT.md');

const notes = {};
for (const l of fs.readFileSync(path.join(SR, 'scenes.txt'), 'utf8').split(/\r?\n/)) {
  if (!l.trim() || l.startsWith('#')) continue;
  const f = l.split('~').map(x => x.trim()); if (f.length !== 8) { errors.push('bad line: ' + l.slice(0, 60)); continue; }
  notes[f[0]] = { th: f[1], also: f[2].split(/\s+/).filter(Boolean), ch: f[3].split(/\s+/).filter(Boolean), loc: f[4], when: f[5], sum: f[6], turn: f[7] };
}
const threadIds = T.threads.map(t => t[0]), charIds = T.chars.map(c => c[0]);
const card = [...world.match(/`Ep 1: 49[^`]*`/)[0].matchAll(/Ep (\d+): (\d+)/g)].map(m => +m[2]);
const glance = table(section(season, 'Episodes at a glance'));

const eps = [];
for (let n = 1; n <= 10; n++) {
  const [head, body] = read(`episodes/episode-${String(n).padStart(2, '0')}.md`).split(/^## Scenes.*$/m);
  const field = k => { const m = head.match(new RegExp(`^\\*\\*${k}:\\*\\*\\s*(.+)$`, 'm')); return m ? plain(m[1]) : ''; };
  const scenes = body.split(/^### /m).slice(1).map(s => {
    const nl = s.indexOf('\n'), h = s.slice(0, nl).trim(), m = h.match(/^(\w+)\.\s+(.*)$/);
    if (!m) { errors.push(`ep ${n}: unreadable heading "${h}"`); return null; }
    const id = `${n}.${m[1]}`, k = notes[id]; if (!k) { errors.push('no tracker note for ' + id); return null; }
    k.used = 1;
    const tag = /\(cold open\)/i.test(h) ? 'Cold open' : /\(tag\)/i.test(h) ? 'Tag' : '';
    const title = plain(m[2].replace(/\*\(.*?\)\*/g, '').replace(/\((cold open|tag)\)/i, '')).trim();
    if (!threadIds.includes(k.th)) errors.push(id + ' thread ' + k.th);
    k.also.forEach(a => threadIds.includes(a) || errors.push(id + ' also ' + a)); k.ch.forEach(c => charIds.includes(c) || errors.push(id + ' char ' + c));
    const text = s.slice(nl + 1).trim();
    return { id, ep: n, num: m[1], title, tag, th: k.th, also: k.also, ch: k.ch, loc: k.loc, when: k.when, sum: k.sum, turn: k.turn, w: text.length, html: md(text) };
  }).filter(Boolean);
  const not = field('Not in this episode').toLowerCase();
  for (const [id, , short] of T.chars) {
    const first = not.split('(')[0]; const nm = { silas: 'chief engineer' }[id] || short.toLowerCase();
    if (new RegExp(`\\b${nm}\\b`).test(first)) { const hit = scenes.filter(s => s.ch.includes(id)).map(s => s.id); if (hit.length) warn.push(`${short} is tagged in ${hit} but the Ep ${n} header says not in this episode`); }
  }
  eps.push({ n, title: plain(head.match(/^# Episode \d+ — (.*)$/m)[1]).replace(/\s*\(.*\)$/, ''), card: card[n - 1], log: field('In short'), change: field('Change'), fore: field('Foreground'), back: field('Background'), cold: field('Cold open'), not: field('Not in this episode'), tag: plain(glance[n - 1][4]), frame: md(head.replace(/^# .*$/m, '')), scenes });
}
for (const k in notes) if (!notes[k].used) errors.push('tracker note for a scene that does not exist: ' + k);

const has = new Set(eps.flatMap(e => e.scenes.map(s => s.id)));
const need = (id, where) => { if (!has.has(id)) errors.push(`${where}: no scene ${id}`); };
T.secrets.forEach(s => { need(s.aud, s.t); for (const g of [s.who, s.more || {}]) for (const [c, v] of Object.entries(g)) { if (!charIds.includes(c)) errors.push(s.t + ': ' + c); if (v[0] !== 'start') need(v[0], s.t); } });
T.items.forEach(i => i.s.forEach(x => need(x[0], i.t)));
Object.keys(T.pages).forEach(k => { need(k, 'pages'); if (!fs.existsSync(path.join(ROOT, 'drafts/claude', T.pages[k][2]))) errors.push('no draft file for ' + k); });
T.bonds.forEach(b => [b[0], b[1]].forEach(c => charIds.includes(c) || errors.push('bond ' + c)));
for (const [c, a] of Object.entries(T.arcs)) for (const n in a) if (!eps[n - 1].scenes.some(s => s.ch.includes(c))) warn.push(`${c} has an Ep ${n} arc note but no scene`);
for (const e of eps) for (const c of new Set(e.scenes.flatMap(s => s.ch))) if (!(T.arcs[c] || {})[e.n]) warn.push(`${c} is in Ep ${e.n} with no arc note`);
if (errors.length) { console.error('NOT BUILT\n' + errors.join('\n')); process.exit(1); }

const gridMap = { 'The light': 'light', 'Nathaniel and Nixon': 'brothers', 'The 1873 night': 'lock', 'The sisters': 'sisters', 'The killer': 'killer', 'Tamara': 'tamara', 'The Hargraves': 'hargrave' };
const D = {
  threads: T.threads, eps, chars: T.chars.map(c => [c[0], c[1], c[2]]), arcs: T.arcs, secrets: T.secrets, items: T.items, bonds: T.bonds, pages: T.pages,
  dossiers: Object.fromEntries(T.chars.filter(c => c[3]).map(c => [c[0], md(read(`characters/${c[3]}.md`))])),
  promise: md(section(season, 'The promise')), changes: md(section(season, 'The five changes')), cold: md(section(season, 'Cold opens')), ending: md(section(season, 'The ending')),
  weave: table(section(season, 'Thread grid')).map(r => [gridMap[r[0]] || 'light', plain(r[0]), ...r.slice(1).map(plain)]),
  timeline: md(section(cont, 'Timeline')), reveals: md(section(cont, 'Who knows what, and when')),
  ledger: table(section(cont, 'Setups and payoffs')).map(r => { const a = epsIn(r[0]), b = epsIn(r[1]); return { s: inline(r[0]), p: inline(r[1]), a, b }; }),
  world: md(world), open: md(section(project, 'Open questions')),
};
const js = fs.readFileSync(path.join(SR, 'app.js'), 'utf8'), css = fs.readFileSync(path.join(SR, 'style.css'), 'utf8'), page = fs.readFileSync(path.join(SR, 'page.html'), 'utf8');
const html = page.replace('/*CSS*/', () => css).replace('/*DATA*/', () => JSON.stringify(D).replace(/</g, '\\u003c')).replace('/*JS*/', () => js);
const out = path.join(__dirname, 'green-gallows-showrunner-tracker.html');
fs.writeFileSync(out, html);
console.log(`wrote ${path.basename(out)}: ${eps.length} episodes, ${has.size} scenes, ${D.secrets.length} secrets, ${D.items.length} objects/wounds/echoes, ${D.bonds.length} relationships, ${D.ledger.length} setups, ${html.length} bytes`);
if (warn.length) console.log('check:\n  ' + warn.join('\n  '));
