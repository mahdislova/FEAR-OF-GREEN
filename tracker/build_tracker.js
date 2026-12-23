// Build the season tracker HTML from canon. Run from anywhere:  node tracker/build_tracker.js
// Node port of build_tracker.py (same output), so it runs on machines without Python.
// The tracker is a view of canon; it holds no facts of its own.
const fs = require('fs'), path = require('path');

const ROOT = path.dirname(__dirname);
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function inline(s) {
  s = esc(s);
  s = s.replace(/`(.+?)`/g, '<code>$1</code>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  s = s.replace(/(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])/g, '<i>$1</i>');
  return s;
}

function md(text) {
  const out = [], lines = text.trim().split('\n');
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        const cells = lines[i].trim().replace(/^\|+|\|+$/g, '').split('|').map(c => c.trim());
        if (!cells.every(c => /^-+$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      out.push('<div class="wide"><table><thead><tr>' + head.map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        body.map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (l.trimStart().startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].trimStart().startsWith('- ')) { items.push(lines[i].trimStart().slice(2)); i++; }
      out.push('<ul>' + items.map(x => `<li>${inline(x)}</li>`).join('') + '</ul>');
      continue;
    }
    if (l.startsWith('#')) { i++; continue; }
    const para = [l]; i++;
    while (i < lines.length && lines[i].trim() && !/^(\||- |#)/.test(lines[i])) { para.push(lines[i]); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

function section(text, heading) {
  const m = text.match(new RegExp(`^## ${reEsc(heading)}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'));
  return m ? m[1].trim() : '';
}

const season = read('canon/season-one.md');
const world = read('canon/world-and-rules.md');
const project = read('PROJECT.md');
const promise = section(season, 'The promise');

const grab = (re, s) => { const m = s.match(re); return m ? m[1].trim() : ''; };
const eps = fs.readdirSync(path.join(ROOT, 'episodes')).filter(f => /^episode-.*\.md$/.test(f)).sort().map(f => {
  const t = read(path.join('episodes', f));
  const head = t.split('## Scenes')[0];
  const scenes = t.includes('## Scenes') ? t.split('## Scenes').slice(1).join('## Scenes').trim() : '';
  return {
    title: t.match(/^# (.+)$/m)[1],
    cold: grab(/\*\*Cold open:\*\*\s*(.+)/, head),
    change: grab(/\*\*Change:\*\*\s*(.+?)\n/, head).replace(/\.+$/, ''),
    fg: grab(/\*\*Foreground:\*\*\s*(.+)/, head),
    bg: grab(/\*\*Background:\*\*\s*(.+)/, head),
    short: grab(/\*\*In short:\*\*\s*(.+)/, head),
    absent: grab(/\*\*Not in this episode:\*\*\s*(.+)/, head),
    beats: head.split('\n').filter(l => l.startsWith('- ') || l.startsWith('  - ')).map(l => l.startsWith('- ') ? l.slice(2) : '↳ ' + l.trim().slice(2)),
    hasScenes: /^### /m.test(scenes),
  };
});

const cast = fs.readdirSync(path.join(ROOT, 'characters')).filter(f => f.endsWith('.md')).sort().map(f => {
  const t = read(path.join('characters', f));
  return [t.match(/^# (.+)$/m)[1], t.split('\n').slice(1).find(l => l.startsWith('**')) || ''];
});

// Same stylesheet as build_tracker.py.
const pyCss = fs.readFileSync(path.join(__dirname, 'build_tracker.py'), 'utf8').replace(/\r\n/g, '\n').match(/CSS = """([\s\S]*?)"""/)[1];

const epHtml = eps.map((e, k) => `<article class="ep" id="ep${k + 1}"><div class="num">Episode ${k + 1}</div><h3>${inline(e.title.split(' — ').slice(-1)[0])}${e.hasScenes ? '<span class="tag">scenes in progress</span>' : ''}</h3>
<p>${inline(e.short)}</p><p class="meta"><b>Change:</b> ${inline(e.change)}</p><p class="meta"><b>Foreground:</b> ${inline(e.fg)}</p><p class="meta"><b>Background:</b> ${inline(e.bg)}</p><p class="meta"><b>Not in this episode:</b> ${inline(e.absent)}</p><p class="meta"><b>Cold open:</b> ${inline(e.cold)}</p>
<ul>${e.beats.map(b => `<li>${inline(b)}</li>`).join('')}</ul></article>`).join('');
const castHtml = cast.map(([n, f]) => `<div><b>${inline(n)}</b>${inline(f)}</div>`).join('');
const today = new Date().toISOString().slice(0, 10);

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Green Gallows Season Tracker</title><style>${pyCss}</style></head><body>
<header><div class="eyebrow">The Green Gallows · Season one</div><h1>Season Tracker</h1>
<div class="promise">${md(promise)}</div>
<span class="pill">Generated from canon · ${today}</span><span class="pill">Structure locked</span><span class="pill">Development branch, not main</span><span class="pill">Only writer-finalized work is canon</span></header>
<nav><a href="#secret">The secret</a><a href="#episodes">Episodes</a><a href="#grid">Thread grid</a><a href="#threads">Threads</a><a href="#changes">Five changes</a><a href="#coldopens">Cold opens</a><a href="#cast">Cast</a><a href="#ending">Ending</a><a href="#open">Open questions</a></nav>
<main>
<section id="secret" class="prose"><div class="eyebrow">The secret</div><h2>The light is a living thing in a freezer.</h2>${md(section(world, 'The engine'))}</section>
<section id="episodes"><div class="eyebrow">Ten episodes</div><h2>Episode by episode</h2><p class="lead">The current beats for each episode, straight from the episode files.</p><div class="eps">${epHtml}</div></section>
<section id="grid"><div class="eyebrow">Thread grid</div><h2>Every thread, every episode</h2><p class="lead">Scroll sideways. A dash means the thread rests that week.</p>${md(section(season, 'Thread grid'))}</section>
<section id="threads" class="prose"><div class="eyebrow">The threads</div><h2>How each line runs</h2>${md(section(season, 'The threads'))}</section>
<section id="changes"><div class="eyebrow">Structure</div><h2>The five changes</h2>${md(section(season, 'The five changes'))}</section>
<section id="coldopens"><div class="eyebrow">History</div><h2>Told in cold opens</h2>${md(section(season, 'Cold opens'))}</section>
<section id="cast"><div class="eyebrow">Cast</div><h2>Who's who</h2><div class="cast">${castHtml}</div></section>
<section id="ending" class="prose"><div class="eyebrow">The ending</div><h2>Lights out</h2>${md(section(season, 'The ending'))}</section>
<section id="open" class="prose"><div class="eyebrow">Still open</div><h2>Open questions</h2>${md(section(project, 'Open questions'))}</section>
<footer>Built by <code>tracker/build_tracker.js</code> (or <code>build_tracker.py</code>) from <code>canon/</code>, <code>episodes/</code>, <code>characters/</code> and <code>PROJECT.md</code>. Change the canon files, then rebuild. Never edit this page by hand.</footer>
</main></body></html>`;
const out = path.join(ROOT, 'tracker', 'green-gallows-season-tracker.html');
fs.writeFileSync(out, page, 'utf8');
console.log('wrote', out, eps.length, 'episodes', cast.length, 'characters');
