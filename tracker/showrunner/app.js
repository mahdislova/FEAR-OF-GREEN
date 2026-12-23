(function(){
'use strict';
const D=JSON.parse(document.getElementById('data').textContent);
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const TH=Object.fromEntries(D.threads.map(t=>[t[0],{name:t[1],desc:t[2]}]));
const CH=Object.fromEntries(D.chars.map(c=>[c[0],c[1]])), SH=Object.fromEntries(D.chars.map(c=>[c[0],c[2]]));
const ALL=D.eps.flatMap(e=>e.scenes), byId=new Map(ALL.map(s=>[s.id,s]));
ALL.forEach((s,i)=>{s.i=i});
const tc=id=>`var(--t-${id})`, M=$('#main');
const store={get(k){try{return localStorage.getItem('ggs.'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('ggs.'+k,v);return true}catch(e){return false}}};
const PAST=new Set(['1.1','1.5','2.0','3.1','4.1','7.1','8.0','10.1']);
let focus=new Set(), query='', charFilter='';
const cur={v:'season',ep:1,sec:+(store.get('sec')||10)};
const PIN='<svg viewBox="0 0 11 13" aria-hidden="true"><path d="M5.5 12s4.2-4 4.2-7A4.2 4.2 0 0 0 1.3 5c0 3 4.2 7 4.2 7z"/><circle cx="5.5" cy="5" r="1.4"/></svg>';
const link=id=>{const s=byId.get(id);return `<a class="ref-a" href="#ep${s.ep}/${id}" title="${esc(s.title)}">${id}</a>`};

/* theme */
const root=document.documentElement, saved=store.get('theme'); if(saved) root.dataset.theme=saved;
$('#theme').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;root.dataset.theme=dark?'light':'dark';store.set('theme',root.dataset.theme)};

/* writing status and notes, kept in this browser */
const ST=['Outline','Pages begun','Drafted','Locked'];
let work={};try{work=JSON.parse(store.get('work')||'{}')||{}}catch(e){}
const stat=id=>work[id]&&work[id].s!=null?work[id].s:(D.pages[id]?D.pages[id][0]:0);
const setWork=(id,k,v)=>{work[id]=Object.assign({},work[id],{[k]:v});store.set('work',JSON.stringify(work))};
const statSel=id=>`<select class="st" data-st="${id}" aria-label="Page status for scene ${id}">${ST.map((t,i)=>`<option value="${i}"${stat(id)===i?' selected':''}>${t}</option>`).join('')}</select>`;
const badge=id=>stat(id)?`<span class="badge s${stat(id)}">${ST[stat(id)]}</span>`:'';

/* who knows what */
const at=x=>x==='start'?-1:byId.get(x).i;
function know(sec,c,i){let r=null;for(const g of [sec.who,sec.more||{}]){const v=g[c];if(v&&at(v[0])<=i)r={lvl:v[1],how:v[2],at:v[0]}}if(sec.pub&&at(sec.pub)<=i&&(!r||r.lvl==='part'))r={lvl:'knows',how:'It is public now',at:sec.pub};return r}
const endOf=n=>D.eps[n-1].scenes[D.eps[n-1].scenes.length-1].i;
const startOf=n=>D.eps[n-1].scenes[0].i;

/* legend and filters */
function drawLegend(){
  const L=$('#legend');
  L.innerHTML='<span class="hint">Storylines</span>'+D.threads.map(t=>`<button class="tchip" type="button" data-t="${t[0]}" style="--c:${tc(t[0])}" aria-pressed="${focus.has(t[0])}" title="${esc(t[2])}"><i></i>${esc(t[1])}</button>`).join('')+(focus.size?'<button class="clear" type="button" id="clearf">Show all</button>':'');
  $$('.tchip',L).forEach(b=>b.onclick=()=>toggleFocus(b.dataset.t));
  const c=$('#clearf');if(c)c.onclick=()=>{focus.clear();applyFilters()};
}
function toggleFocus(t){focus.has(t)?focus.delete(t):focus.add(t);applyFilters()}
const matches=s=>!(focus.size&&!(focus.has(s.th)||s.also.some(a=>focus.has(a))))&&!(charFilter&&cur.v==='episode'&&!s.ch.includes(charFilter));
function applyFilters(){
  drawLegend();
  $$('[data-sid]').forEach(el=>el.classList.toggle('dim',!matches(byId.get(el.dataset.sid))));
  $$('.tcount button').forEach(b=>b.setAttribute('aria-pressed',focus.has(b.dataset.t)));
  $$('tr[data-th]').forEach(r=>r.style.opacity=!focus.size||focus.has(r.dataset.th)?'':'.3');
  const n=$('#vis-count');if(n){const sc=D.eps[cur.ep-1].scenes,v=sc.filter(matches).length;n.textContent=v===sc.length?`${sc.length} scenes`:`${v} of ${sc.length} scenes match`}
}
const braid=(ep,big)=>`<div class="braid${big?' big':''}">`+ep.scenes.map(s=>`<button type="button" data-sid="${s.id}" data-go="${s.id}" style="--c:${tc(s.th)};--w:${Math.max(big?260:120,Math.min(s.w,1800))}" title="${esc(s.id+' '+s.title+' ('+TH[s.th].name+')')}" aria-label="${esc('Scene '+s.id+', '+s.title)}">${big?s.num:''}</button>`).join('')+'</div>';

/* season */
function drawSeason(){
  const counts={};ALL.forEach(s=>counts[s.th]=(counts[s.th]||0)+1);
  M.innerHTML=`<div class="season-head"><div><h2>Ten episodes, from the Exhibition to the dark</h2><div class="promise">${D.promise.split('</p>')[0]}</p></div><p>${ALL.length} scenes. Each strip is one episode in scene order. The colour is the storyline that scene moves; the width is how much is on the page. Pick a storyline above to light it up across the season.</p></div>
  <div><div class="count" aria-label="Days of light left, by episode">${D.eps.map(e=>`<a href="#ep${e.n}" title="Episode ${e.n}: the light has ${e.card} days"><b>${e.card}</b><i style="height:${(e.card/49*6.4).toFixed(2)}rem"></i><span>Ep ${e.n}</span></a>`).join('')}</div><p class="cap2">The light has this many days left when each episode opens.</p></div></div>
  <div class="loom">${D.eps.map(e=>`<a class="lrow" href="#ep${e.n}"><div class="ln">${e.n}</div><div><div class="lt">${esc(e.title)}</div><div class="lg">${esc(e.log)}</div></div><div class="bwrap">${braid(e)}<div class="bmeta">${e.scenes.length} scenes${pageCount(e)}</div></div><div class="tn"><b>Ends on</b><br>${esc(e.tag)}</div></a>`).join('')}</div>
  <div class="thread-key">${D.threads.map(t=>`<div style="--c:${tc(t[0])}"><i></i><div><b>${esc(t[1])}</b><span>${esc(t[2])}</span> <em>${counts[t[0]]||0} scenes</em></div></div>`).join('')}</div>
  <h3 class="sect">The weave</h3><p class="lede">Every storyline against every episode, from the season plan. Read across for one story, down for one hour of television. A blank means that story rests.</p>
  <div class="scroll"><table class="weave"><thead><tr><th></th>${D.eps.map(e=>`<th><a href="#ep${e.n}" style="text-decoration:none">${e.n}</a></th>`).join('')}</tr></thead><tbody>${D.weave.map(r=>`<tr data-th="${r[0]}" style="--c:${tc(r[0])}"><th>${esc(r[1])}</th>${r.slice(2).map(c=>c==='—'?'<td class="off">·</td>':`<td class="on">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="doc"><h3>The five changes</h3>${D.changes}</div>`;
  wireGo(M);
}
const pageCount=e=>{const n=e.scenes.filter(s=>stat(s.id)>0).length;return n?`, ${n} with pages`:''};

/* episode */
function room(s){
  if(PAST.has(s.id))return '';
  const rows=[];
  D.secrets.forEach(x=>{
    const audNow=byId.get(x.aud).i<=s.i, k=s.ch.map(c=>[c,know(x,c,s.i)]);
    const yes=k.filter(a=>a[1]), no=k.filter(a=>!a[1]&&SC.includes(a[0])), fresh=yes.filter(a=>a[1].at===s.id);
    if(!yes.length||(!no.length&&!fresh.length)||(!audNow&&!fresh.length))return;
    rows.push([fresh.length?0:1,`<li>${esc(x.t)}. ${fresh.length?`<span class="new">Learns it here: ${fresh.map(a=>SH[a[0]]+(a[1].lvl==='part'?' (in part)':'')).join(', ')}.</span> `:''}${yes.length>fresh.length?`<span class="k">Knows: ${yes.filter(a=>a[1].at!==s.id).map(a=>SH[a[0]]+(a[1].lvl==='part'?' (in part)':'')).join(', ')}.</span> `:''}${no.length?`<span class="k">No sign they know: ${no.map(a=>SH[a[0]]).join(', ')}.</span>`:''}</li>`]);
  });
  const it=D.items.flatMap(o=>o.s.filter(q=>q[0]===s.id).map(q=>`<li>${esc(o.t)}: <span class="k">${esc(q[1])}</span></li>`));
  const A=rows.filter(r=>!r[0]),B=rows.filter(r=>r[0]);
  return (A.length?`<h5>What somebody learns here</h5><ul>${A.map(r=>r[1]).join('')}</ul>`:'')+(B.length?`<details><summary>Who here knows what, and who doesn't (${B.length})</summary><ul>${B.map(r=>r[1]).join('')}</ul></details>`:'')+(it.length?`<h5>Objects, wounds and echoes here</h5><ul>${it.join('')}</ul>`:'');
}
function card(s){
  return `<article class="card" id="s-${s.id.replace('.','-')}" data-sid="${s.id}" style="--c:${tc(s.th)}">
   <div class="top"><span class="seq">${s.num}</span><div><h4>${esc(s.title)}</h4><div class="badges" style="margin-top:.2rem">${s.tag?`<span class="badge">${s.tag}</span>`:''}<span data-badge="${s.id}">${badge(s.id)}</span></div></div></div>
   <div class="where">${PIN}<span>${esc(s.loc)}${s.when?`, <span class="when">${esc(s.when)}</span>`:''}</span></div>
   <p class="sum">${esc(s.sum)}</p><p class="turn"><b>Changes:</b> ${esc(s.turn)}</p>
   <div class="foot">${s.ch.map(c=>`<button type="button" class="cchip" data-char="${c}" title="Show ${esc(CH[c])}'s scenes">${esc(SH[c])}</button>`).join('')}${s.also.length?`<span class="also" title="Also touches: ${esc(s.also.map(a=>TH[a].name).join(', '))}">${s.also.map(a=>`<i style="--c:${tc(a)}"></i>`).join('')}</span>`:''}<button type="button" class="readbtn" aria-expanded="false">Read the scene</button></div>
   <div class="full" data-full="${s.id}"></div></article>`;
}
function fill(el){
  if(el.dataset.done)return;el.dataset.done=1;const id=el.dataset.full,s=byId.get(id),p=D.pages[id];
  el.innerHTML=`<div class="txt">${s.html}</div><div class="room">${room(s)}<h5>Your pages</h5>${p?`<p class="k" style="margin:.1rem 0">${esc(p[1])}. Draft, not canon: <code>drafts/claude/${esc(p[2])}</code></p>`:''}<div class="pen">${statSel(id)}<textarea data-note="${id}" aria-label="Notes on scene ${id}" placeholder="Notes to yourself">${esc(work[id]&&work[id].n||'')}</textarea></div></div>`;
  wireWork(el);
}
function wireWork(r){
  $$('[data-st]',r).forEach(x=>x.onchange=()=>{setWork(x.dataset.st,'s',+x.value);$$(`[data-badge="${x.dataset.st}"]`).forEach(b=>b.innerHTML=badge(x.dataset.st));if(cur.v==='pages')drawProg()});
  $$('[data-note]',r).forEach(x=>x.oninput=()=>setWork(x.dataset.note,'n',x.value));
}
function drawEpisode(n,to){
  const e=D.eps[n-1],sc=e.scenes,t={};sc.forEach(s=>t[s.th]=(t[s.th]||0)+1);
  const order=Object.keys(t).sort((a,b)=>t[b]-t[a]),present=D.chars.map(c=>c[0]).filter(c=>sc.some(s=>s.ch.includes(c)));
  if(charFilter&&!present.includes(charFilter))charFilter='';
  const F=[['Foreground',e.fore],['Background',e.back],['Cold open',e.cold],['Not in this episode',e.not]].filter(x=>x[1]);
  M.innerHTML=`<div class="epnav">${D.eps.map(x=>`<a href="#ep${x.n}" ${x.n===n?'aria-current="page"':''} title="${esc(x.title)}">${x.n}</a>`).join('')}<span class="sp"></span>${n>1?`<a class="step" href="#ep${n-1}">Previous</a>`:''}${n<10?`<a class="step" href="#ep${n+1}">Next episode</a>`:''}</div>
  <div class="ephead"><div><div class="num">Episode ${n} of 10. The light has ${e.card} days.</div><h2>${esc(e.title)}</h2><p class="log">${esc(e.log)}</p></div>
  <aside><h3>What changes</h3><p>${esc(e.change)}</p><h3>Storylines in this episode</h3><div class="tcount">${order.map(x=>`<button type="button" data-t="${x}" style="--c:${tc(x)}" aria-pressed="false"><i></i><span>${esc(TH[x].name)}</span><span>${t[x]}</span></button>`).join('')}</div></aside></div>
  <div class="epfacts">${F.map(x=>`<div><b>${x[0]}</b><span>${esc(x[1])}</span></div>`).join('')}</div>
  <div class="stripwrap">${braid(e,true)}<div class="cap"><span>Opening</span><span>Scene order, coloured by storyline</span><span>Final image</span></div></div>
  <div class="filters"><label>Character <select id="charsel"><option value="">Everyone</option>${present.map(c=>`<option value="${c}" ${c===charFilter?'selected':''}>${esc(CH[c])}</option>`).join('')}</select></label><button type="button" class="iconbtn" id="openall">Open every scene</button><span class="count" style="display:block" id="vis-count"></span></div>
  <div class="grid">${sc.map(card).join('')}</div>
  <div class="refs"><details class="ref"><summary>Episode notes <span>the full beat list, from the episode file</span></summary><div class="full">${e.frame}</div></details></div>`;
  $$('.tcount button').forEach(b=>b.onclick=()=>toggleFocus(b.dataset.t));
  $('#charsel').onchange=ev=>{charFilter=ev.target.value;applyFilters()};
  $('#openall').onclick=ev=>{const o=ev.target.textContent.startsWith('Open');$$('.card').forEach(c=>setOpen(c,o));ev.target.textContent=o?'Close every scene':'Open every scene'};
  $$('.readbtn').forEach(b=>b.onclick=()=>{const c=b.closest('.card');setOpen(c,!c.classList.contains('open'));if(c.classList.contains('open'))c.scrollIntoView({block:'nearest'})});
  $$('.cchip').forEach(b=>b.onclick=()=>{charFilter=charFilter===b.dataset.char?'':b.dataset.char;$('#charsel').value=charFilter;applyFilters()});
  wireGo(M);applyFilters();
  const el=to&&$('#s-'+to.replace('.','-'));
  if(el){setOpen(el,true);requestAnimationFrame(()=>{el.scrollIntoView({block:'start'});el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1800)})}
}
function setOpen(c,o){if(o)fill($('.full',c));c.classList.toggle('open',o);const b=$('.readbtn',c);b.textContent=o?'Close':'Read the scene';b.setAttribute('aria-expanded',o)}
function wireGo(V){$$('[data-go]',V).forEach(b=>b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();go(`ep${byId.get(b.dataset.go).ep}/${b.dataset.go}`)})}

/* characters */
function drawCharacters(sel){
  const list=D.chars.map(c=>c[0]),cnt=(id,n)=>D.eps[n-1].scenes.filter(s=>s.ch.includes(id)).length;
  const max=Math.max(...list.flatMap(id=>D.eps.map(e=>cnt(id,e.n))));
  sel=list.includes(sel)?sel:(list.includes(store.get('char'))?store.get('char'):'nathaniel');store.set('char',sel);
  const arc=D.arcs[sel]||{},total=ALL.filter(s=>s.ch.includes(sel)).length;
  const learned=n=>D.secrets.flatMap(x=>[x.who[sel],(x.more||{})[sel]].filter(v=>v&&v[0]!=='start'&&byId.get(v[0]).ep===n).map(v=>[x,v]));
  const start=D.secrets.filter(x=>x.who[sel]&&x.who[sel][0]==='start');
  const dark=D.secrets.filter(x=>!know(x,sel,ALL.length));
  M.innerHTML=`<div class="picker"><label class="lab">Character <select class="st" id="cpick" style="font-size:.95rem;padding:.35rem">${list.map(c=>`<option value="${c}"${c===sel?' selected':''}>${esc(CH[c])}</option>`).join('')}</select></label></div>
  <div class="journey"><h2>${esc(CH[sel])}</h2><p class="sub">${total} scene${total===1?'':'s'}. Each card shows where they end the episode, their scenes in storyline colours, and anything they learn.${start.length?` <br>Knows from the start: ${start.map(x=>esc(x.t.charAt(0).toLowerCase()+x.t.slice(1))).join('; ')}.`:''}</p>
  <div class="jlist">${D.eps.map(e=>{const a=arc[e.n],ss=e.scenes.filter(s=>s.ch.includes(sel)),L=learned(e.n);return `<div class="jcard${ss.length?'':' off'}"><div class="h"><b>${e.n}. ${esc(e.title)}</b><span>${ss.length} scene${ss.length===1?'':'s'}</span></div>${a?`<div class="st">${esc(a[0])}</div><p>${esc(a[1])}</p>`:`<p style="color:var(--muted)">${ss.length?'':'Not in this episode.'}</p>`}${ss.length?`<div class="sc">${ss.map(s=>`<a href="#ep${e.n}/${s.id}" style="--c:${tc(s.th)}" title="${esc(s.id+' '+s.title)}">${s.num}</a>`).join('')}</div>`:''}${L.map(([x,v])=>`<div class="kn"><b>${v[1]==='part'?'Half learns':'Learns'}</b> ${esc(x.t)} ${link(v[0])}</div>`).join('')}</div>`}).join('')}</div>
  ${dark.length&&total>3?`<details class="dossier"><summary>What they never find out on the page (${dark.length})</summary><ul>${dark.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul><p class="cap2">Based on the reveals table. Silence there means canon doesn't say they know.</p></details>`:''}
  ${D.dossiers[sel]?`<details class="dossier"><summary>Full dossier</summary><div class="doc">${D.dossiers[sel]}</div></details>`:''}</div>
  <h3 class="sect">Who is in which episode</h3><p class="lede">Bar length is how many scenes they have. The note is where they end that episode. Pick a name to open their journey.</p>
  <div class="matrix-wrap"><table class="matrix"><thead><tr><th style="text-align:left;font-family:var(--ui);font-size:.8rem;padding-left:.7rem">Character</th>${D.eps.map(e=>`<th title="${esc(e.title)}">${e.n}</th>`).join('')}</tr></thead><tbody>${list.map(id=>`<tr data-c="${id}" aria-selected="${id===sel}" tabindex="0"><th>${esc(CH[id])}</th>${D.eps.map(e=>{const k=cnt(id,e.n),a=(D.arcs[id]||{})[e.n];return k?`<td title="${esc(k+' scenes. '+(a?a[1]:''))}"><span class="pip" style="--v:${(k/max).toFixed(2)}"></span>${a?`<small>${esc(a[0])}</small>`:''}</td>`:'<td class="none">·</td>'}).join('')}</tr>`).join('')}</tbody></table></div>`;
  $('#cpick').onchange=ev=>go('characters/'+ev.target.value);
  $$('tbody tr[data-c]').forEach(r=>{const o=()=>go('characters/'+r.dataset.c);r.onclick=o;r.onkeydown=ev=>{if(ev.key==='Enter')o()}});
}

/* secrets */
const SC=['nathaniel','alice','lostone','nixon','tamara','eldgard','josephine','jennie','hector','grise','byron','ada'];
function drawSecrets(){
  const n=cur.sec,i=endOf(n),st=startOf(n);store.set('sec',n);
  const cell=(k,name,t)=>{const cls=k?k.lvl+(k.at!=='start'&&at(k.at)>=st?' fresh':''):'none';const say=k?`${name}: ${k.lvl==='part'?'half knows':'knows'}${k.at==='start'?' from the start':' from '+k.at}. ${k.how}`:`${name}: no sign they know`;return `<td title="${esc(say)}"><span class="dot ${cls}" role="img" aria-label="${esc(say)}"></span></td>`};
  const aud=x=>byId.get(x.aud).i<=i;
  const rows=D.secrets.map((x,j)=>{const a=aud(x);return `<tr><th><button type="button" data-j="${j}" aria-expanded="false">${esc(x.t)}</button></th><td class="aud" title="${a?'The audience has it from '+x.aud:'The audience doesn\'t have it yet'}"><span class="dot ${a?'knows'+(byId.get(x.aud).i>=st?' fresh':''):'none'}" role="img" aria-label="${a?'Audience knows':'Audience does not know yet'}"></span></td>${SC.map(c=>cell(know(x,c,i),SH[c])).join('')}</tr><tr class="det" hidden><td colspan="${SC.length+2}"><ul class="learn"><li><b>Audience</b> ${link(x.aud)}</li>${learnList(x)}</ul>${x.never?`<p class="cap2">${esc(x.never)}</p>`:''}</td></tr>`}).join('');
  const gap=c=>D.secrets.filter(x=>aud(x)&&!know(x,c,i)).length;
  M.innerHTML=`<h2 class="vtitle">Who knows what</h2><p class="lede">Pick an episode to see what everyone knows when it ends. Ringed dots were learned during that episode. Select a secret for who learns it, where, and how.</p>
  <div class="picker"><span class="lab">At the end of episode</span>${D.eps.map(e=>`<button type="button" data-n="${e.n}" aria-pressed="${e.n===n}" title="${esc(e.title)}">${e.n}</button>`).join('')}</div>
  <div class="keyrow"><span><span class="dot knows"></span>Knows</span><span><span class="dot part"></span>Half knows or suspects</span><span><span class="dot knows fresh"></span>Learned this episode</span><span><span class="dot none"></span>No sign they know</span></div>
  <div class="scroll"><table class="sec"><thead><tr><th style="text-align:left;padding-left:.7rem">Secret</th><th class="aud">Audience</th>${SC.map(c=>`<th>${esc(SH[c])}</th>`).join('')}</tr></thead><tbody>${rows}</tbody><tfoot><tr><th>Things the audience knows and they don't</th><td></td>${SC.map(c=>`<td><b>${gap(c)}</b></td>`).join('')}</tr></tfoot></table></div>
  <details class="dossier"><summary>The full reveals table, from canon</summary><div class="doc" style="max-width:none">${D.reveals}</div></details>`;
  $$('.picker button').forEach(b=>b.onclick=()=>{cur.sec=+b.dataset.n;const y=scrollY;drawSecrets();scrollTo(0,y);$(`.picker button[data-n="${cur.sec}"]`).focus({preventScroll:true})});
  $$('[data-j]').forEach(b=>b.onclick=()=>{const r=b.closest('tr').nextElementSibling;r.hidden=!r.hidden;b.setAttribute('aria-expanded',!r.hidden)});
}
function learnList(x){
  const L=[];for(const g of [x.who,x.more||{}])for(const c in g)L.push([at(g[c][0]),c,g[c]]);
  return L.sort((a,b)=>a[0]-b[0]).map(([,c,v])=>`<li><b>${esc(SH[c])}</b> ${v[0]==='start'?'from the start':link(v[0])}${v[1]==='part'?' (in part)':''}: ${esc(v[2])}</li>`).join('');
}

/* objects */
function drawObjects(){
  const pos=id=>{const s=byId.get(id),e=D.eps[s.ep-1].scenes;return (s.ep-1)*10+(e.indexOf(s)+.5)/e.length*10};
  const G=[['Object','Objects','Who holds it, and when it changes hands.'],['Wound','Wounds','Damage that has to stay consistent from scene to scene.'],['Echo','Echoes','A gesture or line that comes back meaning something else.']];
  M.innerHTML=`<h2 class="vtitle">Objects, wounds and echoes</h2><p class="lede">Follow one thing through the season. Each dot is a scene it matters in, coloured by that scene's storyline. Select a dot or a scene number to read it there.</p>
  <div class="epaxis"><div></div><div>${D.eps.map(e=>`<span>${e.n}</span>`).join('')}</div></div>
  ${G.map(g=>`<h3 class="sect">${g[1]}</h3><p class="lede" style="margin-bottom:.4rem">${g[2]}</p>${D.items.filter(o=>o.k===g[0]).map(o=>{const p=o.s.map(q=>pos(q[0]));return `<div class="lane"><div><b>${esc(o.t)}</b><span class="d">${esc(o.d)}</span></div><div><div class="track" style="--a:${p[0].toFixed(2)}%;--b:${(100-p[p.length-1]).toFixed(2)}%">${o.s.map((q,i)=>`<button type="button" data-go="${q[0]}" style="left:${p[i].toFixed(2)}%;--c:${tc(byId.get(q[0]).th)}" title="${esc(q[0]+' '+q[1])}" aria-label="${esc(q[0]+', '+q[1])}"></button>`).join('')}</div><ol class="steps">${o.s.map(q=>`<li>${link(q[0])} ${esc(q[1])}</li>`).join('')}</ol></div></div>`}).join('')}`).join('')}`;
  wireGo(M);
}

/* bonds */
function drawBonds(){
  M.innerHTML=`<h2 class="vtitle">Bonds</h2><p class="lede">Where each pair stands when the episode ends. This is a reading of the scenes, not canon: argue with it. A thin line means nothing on screen changed between them.</p>
  <div class="keyrow">${[[2,'Close'],[1,'Warm'],[0,'Uneasy or level'],[-1,'Strained'],[-2,'Broken']].map(x=>`<span><i class="sw lv${x[0]}"></i>${x[1]}</span>`).join('')}</div>
  <div class="scroll"><table class="bond"><thead><tr><th></th>${D.eps.map(e=>`<th title="${esc(e.title)}">${e.n}</th>`).join('')}</tr></thead><tbody>${D.bonds.map(b=>{const k=Object.keys(b[2]).map(Number),a=Math.min(...k),z=Math.max(...k);return `<tr><th>${esc(SH[b[0]])} and ${esc(SH[b[1]])}</th>${D.eps.map(e=>{const v=b[2][e.n];return v?`<td class="lv${v[0]}">${esc(v[1])}</td>`:`<td class="${e.n>a&&e.n<z?'carry':''}"></td>`}).join('')}</tr>`}).join('')}</tbody></table></div>`;
}

/* ledger */
let ledEp=0;
function drawLedger(){
  const W=1000,H=330,x=n=>50+(n-1)*100,R=D.ledger.map((r,i)=>({r,i,a:r.a.length?r.a[0]:null,b:r.b.length?r.b[r.b.length-1]:null}));
  const show=o=>!ledEp||o.r.a.includes(ledEp)||o.r.b.includes(ledEp);
  const paths=R.filter(o=>o.a&&o.b&&o.a!==o.b).map(o=>{const x1=x(o.a)+(o.i*7%40-20),x2=x(o.b)+(o.i*11%40-20),h=Math.abs(x2-x1)*.36+14;return `<path data-i="${o.i}" class="${show(o)?'':'out'}" d="M${x1} 290 Q${(x1+x2)/2} ${290-h*1.62} ${x2} 290"><title>${esc(strip(o.r.s))} → ${esc(strip(o.r.p))}</title></path>`}).join('');
  const rows=R.filter(show);
  M.innerHTML=`<h2 class="vtitle">Setup and payoff</h2><p class="lede">${R.length} setups from the continuity file. Each arc runs from the episode that plants something to the last episode that pays it. Pick an episode to see only what it plants or pays, or select an arc.</p>
  <div class="picker"><button type="button" class="txt" data-n="0" aria-pressed="${!ledEp}">All</button>${D.eps.map(e=>`<button type="button" data-n="${e.n}" aria-pressed="${ledEp===e.n}">${e.n}</button>`).join('')}</div>
  <svg class="arcs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Arcs from setups to payoffs across ten episodes"><line x1="30" x2="970" y1="290" y2="290" stroke="currentColor" opacity=".5"/>${paths}${D.eps.map(e=>`<text x="${x(e.n)}" y="317">${e.n}</text>`).join('')}</svg>
  <div class="arcsay" id="arcsay" aria-live="polite"><span style="color:var(--muted)">Select an arc to read it here.</span></div>
  <p class="cap2" style="margin-bottom:.5rem">${ledEp?`${rows.length} setups touch Episode ${ledEp}.`:`${rows.length} setups.`}</p>
  <table class="led"><thead><tr><th>Eps</th><th>Planted</th><th>Paid off</th></tr></thead><tbody>${rows.map(o=>`<tr data-r="${o.i}"><td>${o.a||'?'} → ${o.b||'?'}</td><td>${o.r.s}</td><td>${o.r.p}</td></tr>`).join('')}</tbody></table>`;
  $$('.picker button').forEach(b=>b.onclick=()=>{ledEp=+b.dataset.n;const y=scrollY;drawLedger();scrollTo(0,y)});
  $$('svg.arcs path').forEach(p=>p.onclick=()=>{$$('.hot').forEach(h=>h.classList.remove('hot'));p.classList.add('hot');const r=D.ledger[p.dataset.i],t=$(`tr[data-r="${p.dataset.i}"]`);if(t)t.classList.add('hot');$('#arcsay').innerHTML=`<b>Planted.</b> ${r.s}<br><b>Paid.</b> ${r.p}`});
}

/* world */
function drawWorld(){M.innerHTML=`<div class="doc"><h2>The world and its rules</h2>${D.world}<h2 style="margin-top:2.5rem">Timeline</h2>${D.timeline}<h2 style="margin-top:2.5rem">Cold opens</h2>${D.cold}<h2 style="margin-top:2.5rem">The ending</h2>${D.ending}</div>`}

/* pages */
function drawProg(){const c=[0,0,0,0];ALL.forEach(s=>c[stat(s.id)]++);$('#prog').innerHTML=`<div class="prog">${[3,2,1].map(i=>`<i class="s${i}" style="width:${c[i]/ALL.length*100}%"></i>`).join('')}</div><p class="cap2">${c[3]} locked, ${c[2]} drafted, ${c[1]} begun, ${c[0]} still outline.</p>`}
function drawPages(msg){
  M.innerHTML=`<h2 class="vtitle">Pages</h2><p class="lede">Track the script scene by scene. Status and notes are saved in this browser only, so save a copy before you change computers or replace this file.</p><div id="prog"></div>
  <div class="btns"><button type="button" id="exp">Save a copy</button><label>Load a copy<input type="file" id="imp" accept="application/json,.json" class="vh"></label><span id="wmsg" class="cap2" role="status">${esc(msg||'')}</span></div>
  <div class="dossier"><b>Open questions</b>${D.open}</div>
  ${D.eps.map(e=>`<div class="wep"><h3>${e.n}. ${esc(e.title)}</h3>${e.scenes.map(s=>`<div class="wrow"><span>${link(s.id)}</span><span>${esc(s.title)}</span>${statSel(s.id)}<span class="n">${esc(work[s.id]&&work[s.id].n||(D.pages[s.id]?D.pages[s.id][1]:''))}</span></div>`).join('')}</div>`).join('')}`;
  drawProg();wireWork(M);
  $('#exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(work,null,1)],{type:'application/json'}));a.download='green-gallows-pages.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  $('#imp').onchange=async ev=>{let m='That file couldn\'t be read, so nothing changed.';try{const j=JSON.parse(await ev.target.files[0].text()),w={};if(j&&typeof j==='object'&&!Array.isArray(j)){for(const k in j)if(byId.has(k)&&j[k]){w[k]={};if([0,1,2,3].includes(j[k].s))w[k].s=j[k].s;if(typeof j[k].n==='string')w[k].n=j[k].n}work=w;store.set('work',JSON.stringify(work));m='Loaded.'}}catch(e){}drawPages(m)};
}

/* search */
function drawSearch(){
  const W=query.split(/\s+/),hit=t=>{t=t.toLowerCase();return W.every(w=>t.includes(w))};
  const S=ALL.filter(s=>{if(!s._t)s._t=[s.id,s.title,s.sum,s.turn,s.loc,s.when,s.ch.map(c=>CH[c]).join(' '),strip(s.html)].join(' ');return hit(s._t)});
  const X=D.secrets.filter(x=>hit(x.t)),O=D.items.filter(o=>hit(o.t+' '+o.d+' '+o.s.map(q=>q[1]).join(' ')));
  const snip=s=>{const t=strip(s.html),i=t.toLowerCase().indexOf(W[0]);return i<0?s.sum:(i>70?'…':'')+t.slice(Math.max(0,i-70),i+130).trim()+'…'};
  M.innerHTML=`<div class="hits"><h2 class="vtitle">${S.length} scene${S.length===1?'':'s'} for “${esc(query)}”</h2>${X.length?`<h3 class="sect">Secrets</h3>${X.map(x=>`<p><b>${esc(x.t)}</b></p><ul class="learn"><li><b>Audience</b> ${link(x.aud)}</li>${learnList(x)}</ul>`).join('')}`:''}${O.length?`<h3 class="sect">Objects, wounds and echoes</h3>${O.map(o=>`<p style="margin:.4rem 0"><b>${esc(o.t)}</b> ${o.s.map(q=>link(q[0])).join(' ')}</p>`).join('')}`:''}<h3 class="sect">Scenes</h3>${S.map(s=>`<a class="h" href="#ep${s.ep}/${s.id}" style="--c:${tc(s.th)}"><b>${s.id} ${esc(s.title)}</b><span class="s">${esc(snip(s))}</span></a>`).join('')||'<p class="empty">Nothing matches. Try one word from the scene.</p>'}</div>`;
}

/* router */
const readHash=()=>{try{return decodeURIComponent((location.hash||'').slice(1))}catch(e){return ''}};
let now='';
function go(h){try{if(readHash()!==h)history.pushState(null,'','#'+h)}catch(e){}route(h)}
const VIEWS={season:drawSeason,secrets:drawSecrets,objects:drawObjects,bonds:drawBonds,ledger:drawLedger,world:drawWorld,pages:()=>drawPages()};
function route(f){
  const h=(typeof f==='string'&&f)||readHash()||store.get('hash')||'season';let m;
  if(query){query='';$('#q').value=''}
  now=h;scrollTo(0,0);
  if((m=h.match(/^ep(\d+)(?:\/(\d+\.\w+))?$/))){cur.v='episode';cur.ep=Math.min(10,Math.max(1,+m[1]));drawEpisode(cur.ep,m[2]&&byId.has(m[2])?m[2]:null)}
  else if((m=h.match(/^characters(?:\/(\w+))?$/))){cur.v='characters';drawCharacters(m[1])}
  else {cur.v=VIEWS[h]?h:'season';VIEWS[cur.v]()}
  chrome();store.set('hash',h);applyFilters();
}
function chrome(){
  $('#legend').hidden=!['season','episode'].includes(cur.v);
  $$('nav.tabs a').forEach(a=>{a.dataset.v===cur.v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(a.dataset.v==='episode')a.href='#ep'+cur.ep});
  document.documentElement.style.setProperty('--barh',getComputedStyle($('#bar')).position==='sticky'?$('#bar').offsetHeight+'px':'0px');
}
addEventListener('popstate',()=>route());
addEventListener('hashchange',()=>{if(readHash()!==now)route()});
addEventListener('resize',chrome);
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a||ev.defaultPrevented||ev.metaKey||ev.ctrlKey)return;ev.preventDefault();go(a.getAttribute('href').slice(1))});
$('#q').addEventListener('input',ev=>{query=ev.target.value.trim().toLowerCase();if(query){cur.v='search';drawSearch();chrome()}else route(now)});
document.addEventListener('keydown',ev=>{if(cur.v!=='episode'||ev.ctrlKey||ev.metaKey||ev.altKey||ev.target.closest('input,select,textarea'))return;if(ev.key==='ArrowRight'&&cur.ep<10)go('ep'+(cur.ep+1));if(ev.key==='ArrowLeft'&&cur.ep>1)go('ep'+(cur.ep-1))});
route();
})();
