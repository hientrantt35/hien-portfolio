{
const P = [
 {key:'honda', href:'work/honda-case-study.html', idx:'MY HONDA+', lines:['My','Honda+'], tagLine:1, tag:'Client project',
  intro:'Owners knew what each feature was, but couldn’t predict what it would do. I led the UX work to make every outcome predictable, starting with how owners add their vehicle.',
  attrs:[['Role','UX design, project coordination'],['Team','1 senior UX designer, 1 UX designer (me), 1 UI designer'],['Timeline','9/2023 – 12/2023 (Shipped 4/2024)'],['Platform','Mobile app']],
  dev:{type:'phone',x:233,y:186,w:212,h:443}, q:{type:'phone'},
  ovals:[['#fe9efe',611,4,245,419],['#347bfd',-55,256,245,419]]},
 {key:'aeon', href:'work/aeon-case-study.html', idx:'AEON BETA', lines:['Aeon Beta','Cinema'], tagLine:1, tag:'Client project',
  intro:'Designing Aeon Beta’s first cinema website for the Vietnam market.',
  attrs:[['Role','UX design, project coordination'],['Team','1 service design consultant, 1 UX designer (me), 2 UI designers'],['Timeline','6/2025 – 7/2025 (Shipped 10/2025)'],['Platform','Website']],
  dev:{type:'laptop',x:60,y:223,w:526,h:323}, q:{type:'laptop',w:110},
  ovals:[['#f7c4ff',373,390,521,273],['#bbfb4c',-70,203,382,173]]},
 {key:'upwell', href:'work/upwell-case-study.html', idx:'UPWELL', lines:['Upwell'], tagLine:1, tag:'Course-based project',
  intro:'Turning the evening scroll into time with real people. An iOS app concept for young adults who lose their evenings to the feed.',
  attrs:[['Role','Research, UX and UI design, prototyping, testing'],['Team','Solo project'],['Timeline','October – December 2026'],['Platform','iOS concept']],
  dev:{type:'phone',x:206,y:202,w:217,h:447}, q:{type:'phone'},
  ovals:[['#fe9efe',607,11,249,442],['#347bfd',-46,285,249,442]]},
 {key:'sky', idx:'SKYSCRAPER', lines:['Skyscraper','Museum'], tagLine:1, tag:'Course-based project', small:true, cta:'Coming soon',
  intro:'A research-led redesign of the museum’s navigation. I found where users got lost, tested new structures, and built a design system that can grow with the content.',
  attrs:[['Role','Research, information architecture, UX design'],['Team','Solo project'],['Timeline','11/2025 – 1/2026'],['Platform','Website']],
  dev:{type:'laptop',x:-9,y:144,w:664,h:480}, q:{type:'laptop',w:88},
  ovals:[['#f7c4ff',373,390,521,273],['#bbfb4c',-70,203,382,173]]},
];
const N = P.length;
const S = 492/648; /* card art shown at 76 % */
const DUR = 4.2;            /* seconds per project */
const R_END = .78, T0 = 1 - .5/DUR; /* turn ends at 78 %, wipe takes the last 0.5 s, same as the heading reveal */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };

P.forEach((p,i)=>{
  /* index + bars */
  const li = el('li'); const b = el('button'); b.type='button';
  b.innerHTML = `<span class="n">${String(i+1).padStart(2,'0')}</span><span class="l">${p.idx}</span><span class="dot"></span>`;
  b.addEventListener('click', ()=> go(i)); li.appendChild(b); $('#idx').appendChild(li);
  const bar = el('i'); bar.appendChild(el('b')); $('#bars').appendChild(bar);
  /* panel */
  const pn = el('div','panel'); pn.setAttribute('aria-hidden', i ? 'true' : 'false');
  const mk = cls => {
    const t = el(cls==='ink'?'h2':'div','title '+cls+(p.small?' s':''));
    p.lines.forEach((ln,j)=>{
      const row = el('div','row'+(p.lines.length===1?' solo':'')); row.appendChild(el('span','',ln));
      if (j+1===p.tagLine) row.appendChild(el('span','tag',p.tag));
      t.appendChild(row);
    });
    if (p.tagLine==='below'){ const row = el('div','row tagrow'); row.appendChild(el('span','tag',p.tag)); t.appendChild(row); }
    return t;
  };
  const ph = mk('ph'); ph.setAttribute('aria-hidden','true'); const t = mk('ink');
  pn.append(ph, t);
  const col = el('div','col');
  col.appendChild(el('p','intro',p.intro));
  const a = el('div','attrs');
  p.attrs.forEach(([l,v],k)=>{ const d = el('div','attr'); d.innerHTML = `<span class="dot"></span><span class="cap lbl" style="--d:${(.28+k*.08).toFixed(2)}s"><i class="blk"></i><span class="txt">${l}</span></span><p>${v}</p>`; a.appendChild(d); });
  const c = p.cta ? el('span','pill soon',p.cta) : el('a','pill','View case study'); if (!p.cta) c.href = p.href || '#'; a.appendChild(el('i','blob fblob'));
  col.append(a, c); pn.appendChild(col); $('#panels').appendChild(pn);
  p.panel = pn; p.title = t; p.attrEls = [...a.querySelectorAll('.attr')]; p.fblob = a.querySelector('.fblob');
  /* ovals */
  p.ovEls = p.ovals.map(([col,x,y,w,h])=>{ const o = el('div','ov'); Object.assign(o.style,{background:col,left:x+'rem',top:y+'rem',width:w+'rem',height:h+'rem',opacity:0}); $('#ovals').appendChild(o); return o; });
  /* stage layer + turning device */
  const L = el('div','layer'); L.style.backgroundImage = `url(img/home/${p.key}_field.jpg)`;
  const d = p.dev, D = el('div','dev '+d.type);
  Object.assign(D.style,{left:d.x*S+'rem',top:d.y*S+'rem',width:d.w*S+'rem',height:d.h*S+'rem'});
  const sp = el('div','spin'); const f = el('div','face front'); f.style.backgroundImage = `url(img/home/${p.key}_device.png)`;
  sp.append(el('div','slab'), f, el('div','face back','<img src="img/home/logo.png" alt="">'));
  D.appendChild(sp); L.appendChild(D); $('#stage').appendChild(L);
  p.layer = L; p.spin = sp;
});
const iblob = el('i','blob iblob'); $('#sec').appendChild(iblob);
const edge = el('div','edge'); $('#stage').appendChild(edge);

function queueFor(a){
  const q = $('#queue'); q.innerHTML=''; let x = 0; const ops=[.55,.4,.28];
  for (let k=1;k<N;k++){
    const p = P[(a+k)%N]; const e = el('div','q'); e.style.backgroundImage = `url(img/home/${p.key}_device.png)`;
    let w,h; if (p.q.type==='phone'){ h=100; w=h*p.dev.w/p.dev.h; } else { w=p.q.w; h=w*p.dev.h/p.dev.w; }
    Object.assign(e.style,{left:x+'rem',width:w+'rem',height:h+'rem'}); e.dataset.op = ops[k-1];
    q.appendChild(e); x += w + 18;
  }
}
let qFor = -1;
const clamp = (v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth = t => t*t*(3-2*t);
const easeOut = t => 1-Math.pow(1-t,3);
const easeInOut = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
function mix(c1,c2,t){ const a=c1.match(/\w\w/g).map(h=>parseInt(h,16)), b=c2.match(/\w\w/g).map(h=>parseInt(h,16)); return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')'; }

function render(p){
  const i = Math.floor(p) % N, t = p - Math.floor(p), n = (i+1) % N;
  const step = clamp(t/R_END);              /* facts step through the first 78 % */
  const rot = 0;                              /* devices stay still */
  let w = clamp((t-T0)/(1-T0));
  if (reduce){ w = 0; }
  const ew = easeInOut(w);
  const active = w < .5 ? i : n;
  P.forEach((q,k)=>{
    const L = q.layer;
    if (k===i){ L.style.display='block'; L.style.clipPath='none'; L.style.zIndex=1; q.spin.style.transform=`rotateY(${rot}deg)`; }
    else if (k===n && w>0){ L.style.display='block'; L.style.zIndex=2; L.style.clipPath=`inset(0 ${(1-ew)*100}% 0 0)`; q.spin.style.transform='rotateY(0deg)'; }
    else L.style.display='none';
    /* ovals crossfade with the wipe */
    const ov = k===i ? 1-ew : (k===n ? ew : 0);
    q.ovEls.forEach(o=>{ o.style.opacity = ov.toFixed(3); });
    /* text panels */
    let op = 0, dy = 0, grey = 0;
    if (k===i){ op = 1 - smooth(clamp(w*2)); grey = smooth(clamp(w*2.4)); }
    if (k===n && w>=.5){ const e = smooth(clamp((w-.5)*2)); op = e; dy = (1-e)*18; }
    if (k===i && w===0) op = 1;
    q.panel.style.opacity = op.toFixed(3);
    q.panel.style.transform = `translateY(${dy}rem)`;
    q.panel.classList.toggle('live', op>.5);
    q.panel.setAttribute('aria-hidden', op>.5 ? 'false' : 'true');
    const inNow = revealed && ((k===i && w===0 && t*DUR > .18) || (reduce && k===i));
    q.title.classList.toggle('show', inNow);
    q.panel.classList.toggle('in', inNow);
  });
  edge.style.left = `calc(${ew*100}% - 1rem)`;
  edge.style.opacity = w>0 ? Math.sin(Math.PI*w).toFixed(3) : 0;
  const quad = Math.min(3, Math.floor(step*4 + 1e-6));
  P[i].attrEls.forEach((a,k)=>a.classList.toggle('on', k===quad));
  P[i].fblob.style.transform = `translateY(${P[i].attrEls[quad].offsetTop}px) rotate(-135deg)`;
  if (n!==i) P[n].fblob.style.transform = 'rotate(-135deg)';
  P[n].attrEls.forEach((a,k)=>{ if (n!==i) a.classList.toggle('on', k===0); });
  [...$('#idx').children].forEach((li,k)=>li.classList.toggle('on', k===active));
  iblob.style.setProperty('--k', active);
  if (qFor !== active){ queueFor(active); qFor = active; }
  const qd = w>0 ? Math.abs(Math.cos(Math.PI*w)) : 1;
  [...$('#queue').children].forEach(e=>{ e.style.opacity = (e.dataset.op*qd).toFixed(3); });
  [...$('#bars').children].forEach((h,k)=>{ const v = k===i ? (w>0 ? 1 : clamp(t/T0)) : 0; h.firstChild.style.transform=`scaleX(${v})`; });
}

/* autoplay: runs while the section is on screen, pauses off screen or when the tab is hidden */
let pos = 0, playing = !reduce, visible = false, last = 0, raf = 0, revealed = false, revealT = 0;
function loop(now){
  const dt = last ? Math.min(.06,(now-last)/1000) : 0; last = now;
  if (playing && visible && !document.hidden){ pos = (pos + dt/DUR) % N; render(pos); raf = requestAnimationFrame(loop); }
  else { raf = 0; last = 0; }
}
function kick(){ if (!raf && playing && visible) { last = 0; raf = requestAnimationFrame(loop); } }
function go(k){ pos = k; render(pos); kick(); }
new IntersectionObserver(es=>{
  visible = es[0].isIntersecting;
  if (visible && !revealed){ clearTimeout(revealT); revealT = setTimeout(()=>{ revealed = true; render(pos); }, 220); }
  if (!visible){ clearTimeout(revealT); revealed = false; render(pos); }
  kick();
}, {threshold:.35}).observe($('.cs'));
document.addEventListener('visibilitychange', kick);

function fit(){
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const s = Math.min(1, innerHeight/(1078*rem), innerWidth/(1512*rem));
  $('#sec').style.transform = `scale(${s})`;
}
addEventListener('resize', fit);
fit(); render(0);
window.__render = render;
}
