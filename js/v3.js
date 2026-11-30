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
