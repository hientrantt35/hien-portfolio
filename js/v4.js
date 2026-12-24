// v4: one gentle reveal for content blocks (fade + 24px rise, same ease as the CSS).
(function(){
  var els=document.querySelectorAll('.rise');
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){
    els.forEach(function(e){e.classList.add('in')});return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}});
  },{rootMargin:'0px 0px -10% 0px',threshold:.05});
  els.forEach(function(e){io.observe(e)});
})();

// v4: footer key visual plays its entrance once the footer scrolls into view (stays static without JS or under reduced motion).
(function(){
  var f=document.querySelector('.footer');
  if(!f||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  f.classList.add('kv-armed');
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ f.classList.add('kv-in'); io.disconnect(); } }); },{threshold:.25});
  io.observe(f);
})();

// v4: home work list scrolls sideways on wide screens: the section pins while the track moves left with the page scroll.
(function(){
  var w=document.querySelector('.work'), pin=w&&w.querySelector('.hs-pin'), tr=w&&w.querySelector('.hs-track');
  if(!pin||!tr) return;
  var mq=matchMedia('(min-width:1101px) and (prefers-reduced-motion: no-preference)'), dist=0, tick=false;
  function move(){ tick=false; if(!w.classList.contains('hs-on')) return;
    var p=Math.min(Math.max(-w.getBoundingClientRect().top,0),dist);
    tr.style.transform='translate3d('+(-p)+'px,0,0)'; }
  function size(){
    if(!mq.matches){ w.classList.remove('hs-on'); w.style.height=''; tr.style.transform=''; return; }
    w.classList.add('hs-on');
    dist=Math.max(0,tr.offsetWidth-document.documentElement.clientWidth);
    w.style.height=(innerHeight+dist)+'px'; move();
  }
  addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(move); } },{passive:true});
  addEventListener('resize',size);
  if(mq.addEventListener) mq.addEventListener('change',size);
  size();
})();

// v4: screen sequences — one phone plays a flow: screens slide in, a tap dot shows where to press,
// and the step list beside it lights up in sync. Plays only while on screen; static under reduced motion.
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.seq').forEach(function(seq){
    var steps; try{steps=JSON.parse(seq.getAttribute('data-steps'))}catch(e){return}
    var scr=seq.querySelector('.scr'), list=document.getElementById(seq.getAttribute('data-list'));
    var items=list?list.querySelectorAll('[data-i]'):[];
    var cache={}, imgs=steps.map(function(s){
      if(cache[s.src]) return cache[s.src];
      var im=new Image(); im.src=s.src; im.alt=s.alt||''; im.decoding='async'; scr.appendChild(im); cache[s.src]=im; return im;
    });
    var tap=document.createElement('span'); tap.className='tap'; tap.setAttribute('aria-hidden','true'); scr.appendChild(tap);
    var i=0, timer=null, running=false;
    function mark(k){ items.forEach(function(li){ li.classList.toggle('on', +li.getAttribute('data-i')===steps[k].li); }); }
    function show(k,first){
      imgs.forEach(function(im){ if(im!==imgs[k]) im.classList.remove('on','in'); });
      var im=imgs[k]; im.classList.remove('in'); void im.offsetWidth;
      im.classList.add('on'); if(!first) im.classList.add('in');
      tap.classList.remove('go'); mark(k);
    }
    function step(){
      var s=steps[i], hold=s.hold||1700;
      timer=setTimeout(function(){
        if(s.tap){ tap.style.left=s.tap[0]+'%'; tap.style.top=s.tap[1]+'%'; tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go'); }
        timer=setTimeout(function(){ i=(i+1)%steps.length; show(i); if(running) step(); }, s.tap?650:0);
      }, hold);
    }
    show(0,true);
    if(reduce||!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting&&!running){ running=true; step(); }
      else if(!e.isIntersecting&&running){ running=false; clearTimeout(timer); }
    }); },{threshold:.35}).observe(seq);
  });
  // hero clips: play only while visible; never under reduced motion
  document.querySelectorAll('video.clip').forEach(function(v){
    if(reduce){ v.removeAttribute('autoplay'); v.pause(); return; }
    new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) v.play().catch(function(){}); else v.pause(); }); }).observe(v);
  });
})();

// v4: flow player — a phone plays a whole flow from data-flow. Consecutive steps with the same src scroll that
// screen to y; a new src moves to the next screen (push, or to:"up"/"fade"). y and tap are px on a 375px-wide screen.
// toast shows an image over the screen for that step; bar:0 = no status bar to pin.
// Plays only while on screen; the original still stays in place under reduced motion or without JS.
(function(){
  // numbered pins (give a pin a src when the flow has several screens): placed for everyone, moved with the screen by the player below
  document.querySelectorAll('.flow-play[data-pins]').forEach(function(ph){
    var pins; try{pins=JSON.parse(ph.getAttribute('data-pins'))}catch(e){return}
    var c=document.createElement('div'), sets={}; c.className='pinclip'; c.setAttribute('aria-hidden','true');
    pins.forEach(function(p){ var n=document.createElement('span'); n.textContent=p.n; n.style.setProperty('--y',p.y); if(p.s==='l') n.className='l';
      var k=p.src||'', m=sets[k]; if(!m){ m=sets[k]=document.createElement('div'); m.className='pinmove'; if(k) m.setAttribute('data-src',k); if(Object.keys(sets).length>1) m.classList.add('off'); c.appendChild(m); }
      m.appendChild(n); });
    ph.appendChild(c);
  });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)||!Element.prototype.animate) return;
  var EASE='cubic-bezier(.22,.7,.2,1)', FROM={push:'translateX(100%)',up:'translateY(100%)',fade:'none'};
  document.querySelectorAll('.flow-play').forEach(function(ph){
    var steps; try{steps=JSON.parse(ph.getAttribute('data-flow'))}catch(e){return}
    var pms=[].slice.call(ph.querySelectorAll('.pinmove')), pm=null, scr=ph.querySelector('.scr'), still=scr.querySelector('img'), lays={}, toasts={}, i=0, timer=null, running=false, built=false, tap;
    function build(){
      built=true;
      steps.forEach(function(s){
        if(lays[s.src]) return;
        var d=document.createElement('div'); d.className='lay'; d.setAttribute('aria-hidden','true');
        var im=new Image(); im.alt=''; im.src=s.src; d.appendChild(im);
        (s.bar===0?[]:['sb']).concat(s.nav?['nb']:[]).forEach(function(c){ var b=document.createElement('i'); b.className=c; b.style.backgroundImage='url("'+s.src+'")'; d.appendChild(b); });
        scr.appendChild(d); lays[s.src]={el:d,im:im,y:0};
      });
      steps.forEach(function(s){
        if(!s.toast||toasts[s.toast]) return;
        var t=new Image(); t.className='ftoast'; t.alt=''; t.src=s.toast; scr.appendChild(t); toasts[s.toast]=t;
      });
      tap=document.createElement('span'); tap.className='tap'; tap.setAttribute('aria-hidden','true'); scr.appendChild(tap);
      return Promise.all(Object.keys(lays).map(function(k){ return lays[k].im.decode().catch(function(){}); }));
    }
    function pos(y){ return 'translateY('+(-y*scr.clientWidth/375)+'px)'; }
    // returns how long the move into step k takes
    function go(k,prev){
      var s=steps[k], L=lays[s.src], y=s.y||0, ms=0;
      pm=null; pms.forEach(function(m){ var d=m.getAttribute('data-src'), on=!d||d===s.src; m.classList.toggle('off',!on); if(on) pm=m; });
      Object.keys(toasts).forEach(function(n){ toasts[n].classList.toggle('on',n===s.toast); });
      if(prev&&prev.src===s.src&&k>0){
        ms=Math.min(1900,600+Math.abs(y-L.y)*1.1);
        [L.im,pm].forEach(function(n){ if(n) n.animate([{transform:pos(L.y)},{transform:pos(y)}],{duration:ms,easing:'cubic-bezier(.45,.05,.2,1)'}); });
      } else {
        Object.keys(lays).forEach(function(n){ lays[n].el.classList.remove('was'); });
        if(prev&&prev.src!==s.src){ lays[prev.src].el.classList.remove('on'); lays[prev.src].el.classList.add('was'); }
        L.el.classList.add('on');
        if(prev){
          var to=k===0?'fade':(s.to||'push'); ms=to==='fade'?350:480;
          L.el.animate([{transform:FROM[to],opacity:to==='fade'?0:1},{transform:'none',opacity:1}],{duration:ms,easing:EASE});
        }
      }
      L.y=y; L.im.style.transform=pos(y); if(pm) pm.style.transform=pos(y); return ms;
    }
    function run(ms){
      var s=steps[i];
      timer=setTimeout(function(){
        if(s.tap){ var u=scr.clientWidth/375; tap.style.left=s.tap[0]*u+'px'; tap.style.top=(s.tap[1]-(s.y||0))*u+'px'; tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go'); }
        timer=setTimeout(function(){ var p=s; i=(i+1)%steps.length; run(go(i,p)); }, s.tap?520:0);
      }, ms+(s.hold||1400));
    }
    new IntersectionObserver(function(es){
      var on=es[es.length-1].isIntersecting;
      if(on&&!running){
        running=true;
        if(!built) build().then(function(){ go(0,null); still.style.opacity=0; ph.ready=true; if(running) run(0); });
        else if(ph.ready) run(0);
      } else if(!on&&running){ running=false; clearTimeout(timer); }
    },{threshold:.35}).observe(ph);
  });
})();
