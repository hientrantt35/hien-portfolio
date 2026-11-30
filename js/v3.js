// Phone viewport: each screen sits in a 375x812 window. The status bar (and a fixed
// bottom bar, set with data-bot = its height in 375px units) stay put while the rest scrolls.
(function(){
  document.querySelectorAll('.field img.phone').forEach(function(img){
    var w = document.createElement('div'); w.className = 'screen';
    img.parentNode.insertBefore(w, img); w.appendChild(img);
    // Pages marked .devices get a real phone body around the screen: rim, bezel, island, side buttons.
    if (document.body.classList.contains('devices')) {
      var d = document.createElement('div'); d.className = 'device';
      w.parentNode.insertBefore(d, w); d.appendChild(w);
      ['b1','b2','b3','b4'].forEach(function(b){ var i = document.createElement('i'); i.className = 'btn ' + b; i.setAttribute('aria-hidden','true'); d.appendChild(i); });
    }
    function layer(cls){
      var c = document.createElement('img'); c.src = img.getAttribute('src'); c.alt = '';
      c.setAttribute('aria-hidden', 'true'); c.className = 's-fix ' + cls; w.appendChild(c); return c;
    }
    layer('s-top');
    if (img.dataset.bot) layer('s-bot').style.aspectRatio = '375 / ' + img.dataset.bot;
    function check(){
      if (!img.hasAttribute('data-still') && img.naturalHeight / img.naturalWidth > 812 / 375 + 0.02) w.classList.add('long');
    }
    if (img.complete) check(); else img.addEventListener('load', check);
  });
})();

// Home: a reload always opens on the hero. (Clicking "my works" used to leave #work in the URL,
// and the browser also restores the last scroll spot, so a reload landed on the projects.)
// Arriving from a case study via index.html#work still jumps to the projects as intended.
(function(){
  if (!document.querySelector('.hook')) return;
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && nav.type === 'reload') {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
    // the browser restores the old spot around the load event, so reset once more after it
    window.addEventListener('load', function(){ setTimeout(function(){ window.scrollTo(0, 0); }, 0); });
  }
  // in-page links scroll smoothly without writing the #hash into the URL
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

// Home hook: words rise one by one out of their own line, then "listening?" gets a joy underline.
(function(){
  var h = document.querySelector('.hook');
  if (!h || h.children.length) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var text = h.textContent.trim(), words = text.split(/\s+/);
  h.setAttribute('aria-label', text);
  // accent on the last word: it leans into a slant and warms to olive (option D)
  h.innerHTML = words.map(function(w, i){
    var s = '<span class="w' + (i === words.length - 1 ? ' last' : '') + '" aria-hidden="true" style="--d:' + (i * 0.07).toFixed(2) + 's"><span>' + w + '</span></span>';
    return i === words.length - 1 ? '<span class="lw">' + s + '</span>' : s;
  }).join(' ');
  h.dataset.u = 'd';
  document.documentElement.classList.add('js-hook');
  document.documentElement.style.setProperty('--hook-end', (words.length * 0.07 + 0.5).toFixed(2) + 's');
  // "listening?" leans only after everything else has landed: last word up (~1.5s),
  // statement and buttons faded in (~1.9s), then a short breath
  document.documentElement.style.setProperty('--lean-at', (words.length * 0.07 + 0.5 + 0.95).toFixed(2) + 's');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ h.classList.add('in'); }); });
})();

// Marker highlight for other pages: wrap words in <mark class="mark">…</mark>.
// The stroke paints in when it scrolls into view (shows at once without JS or with reduced motion).
(function(){
  var marks = document.querySelectorAll('.mark');
  if (!marks.length) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) { marks.forEach(function(m){ m.classList.add('in'); }); return; }
  document.documentElement.classList.add('js-mark');
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -15% 0px' });
  marks.forEach(function(m){ io.observe(m); });
})();

// Scroll reveal: the color block rises first, then the screens inside it.
// Never leaves content hidden: anything inside the viewport shows at once, the rest
// shows as it scrolls in. Uses plain scroll checks (not IntersectionObserver), so in
// embedded viewers that grow the page to full height, everything simply shows.
(function(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = Array.prototype.slice.call(document.querySelectorAll('.field, .hero-field, .card .media'));
  if (!els.length) return;
  document.documentElement.classList.add('js-reveal');
  els.forEach(function(el){
    el.classList.add('rv');
    Array.prototype.forEach.call(el.children, function(c, i){ c.style.setProperty('--i', i); });
  });
  var ticking = false;
  function check(){
    ticking = false;
    var h = window.innerHeight || document.documentElement.clientHeight;
    els = els.filter(function(el){
      var r = el.getBoundingClientRect();
      if (r.top < h * 0.92 && r.bottom > 0) { el.classList.add('in'); return false; }
      return true;
    });
    if (!els.length) { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
  }
  function onScroll(){ if (!ticking) { ticking = true; requestAnimationFrame(check); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  check();
  // last safety net: if the page never scrolls (e.g. a preview frame), show everything after a moment
  setTimeout(function(){ if (window.scrollY === 0 && els.length) els.forEach(function(el){ el.classList.add('in'); }); }, 2500);
})();

// Case study menu: the active item follows the section on screen.
(function(){
  var links = document.querySelectorAll('.cs-menu a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
  var current = null;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) {
        if (current) current.classList.remove('on');
        current = map[e.target.id]; if (current) current.classList.add('on');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  Object.keys(map).forEach(function(id){ var el = document.getElementById(id); if (el) io.observe(el); });
})();
