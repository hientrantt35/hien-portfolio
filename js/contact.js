/* Contact: smooth scroll to the footer, then draw the eye to the two CTAs (Email me, LinkedIn). */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var foot = document.getElementById('contact');
  if (!foot) return;
  var actions = foot.querySelector('.actions');
  function ping(){
    if (!actions || reduce) return;
    actions.classList.remove('attn'); void actions.offsetWidth; actions.classList.add('attn');
    clearTimeout(ping.t); ping.t = setTimeout(function(){ actions.classList.remove('attn'); }, 2600);
  }
  function arrive(){
    // wait until the CTAs are actually on screen, then play once
    var done = false;
    var io = new IntersectionObserver(function(es){
      if (!done && es[0].isIntersecting){ done = true; io.disconnect(); setTimeout(ping, 150); }
    }, {threshold: .9});
    io.observe(actions || foot);
    setTimeout(function(){ if (!done){ done = true; io.disconnect(); ping(); } }, 1800);
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href$="#contact"]');
    if (!a) return;
    e.preventDefault();
    foot.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'end'});
    history.replaceState(null, '', '#contact');
    arrive();
  });
  if (location.hash === '#contact') arrive();
})();
