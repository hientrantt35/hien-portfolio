// Mobile: full-screen menu, and position dots under the swipe rails (css/mobile.css, css/home-mobile.css).
(function(){
  var root=document.documentElement, btn=document.querySelector('.menu-btn'), nav=document.querySelector('.links');
  if(btn&&nav){
    var set=function(open){
      root.classList.toggle('menu-open',open);
      btn.setAttribute('aria-expanded',open); btn.setAttribute('aria-label',open?'Close menu':'Menu');
    };
    btn.addEventListener('click',function(){ set(!root.classList.contains('menu-open')); });
    // capture: unlock scrolling before contact.js scrolls to the footer
    nav.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); },true);
    document.addEventListener('keydown',function(e){
      if(!root.classList.contains('menu-open')) return;
      if(e.key==='Escape'){ set(false); btn.focus(); }
      if(e.key==='Tab'){
        var f=[btn].concat([].slice.call(nav.querySelectorAll('a'))), i=f.indexOf(document.activeElement);
        e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();
      }
    });
    addEventListener('resize',function(){ if(getComputedStyle(btn).display==='none') set(false); });
    addEventListener('pageshow',function(e){ if(e.persisted) set(false); });
  }
  document.querySelectorAll('.rail-m,.imp .figrow').forEach(function(r){
    var items=r.classList.contains('rail-m')?r.querySelectorAll('.phone'):r.children, n=items.length;
    if(n<2) return;
    if(matchMedia('(max-width:640px)').matches){ r.tabIndex=0; r.setAttribute('role','group'); r.setAttribute('aria-label','Screens, swipe sideways'); }
    var d=document.createElement('div'); d.className='rail-dots'; d.setAttribute('aria-hidden','true');
    for(var i=0;i<n;i++) d.appendChild(document.createElement('i'));
    r.after(d);
    var tick=false, mark=function(){ tick=false;
      var max=r.scrollWidth-r.clientWidth, k=max>0?Math.round(r.scrollLeft/max*(n-1)):0;
      for(var j=0;j<n;j++) d.children[j].classList.toggle('on',j===k); };
    r.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(mark); } },{passive:true});
    mark();
  });
})();
