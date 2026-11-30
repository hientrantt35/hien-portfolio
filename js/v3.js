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
