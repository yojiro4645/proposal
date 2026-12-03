(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.querySelector('header'), fc = document.querySelector('.fcall'), prog = document.querySelector('.prog');
  var par = [].slice.call(document.querySelectorAll('[data-par]'));
  function onScroll(){
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if(hd) hd.classList.toggle('scrolled', y > 40);
    if(fc) fc.classList.toggle('on', y > 300);
    if(prog) prog.style.transform = 'scaleX(' + (h>0 ? y/h : 0) + ')';
    if(!reduce) par.forEach(function(el){
      var r = el.parentNode.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = 'translate3d(0,' + (r.top * -parseFloat(el.dataset.par)).toFixed(1) + 'px,0)';
    });
  }
  addEventListener('scroll', function(){ requestAnimationFrame(onScroll); }, {passive:true}); onScroll();
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);
      if(e.target.dataset.count!==undefined) count(e.target); } });
  }, {threshold:.15, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('[data-r],[data-count]').forEach(function(el){ io.observe(el); });
  function count(el){
    var to = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec||0), t0 = null;
    if(reduce){ el.textContent = to.toFixed(dec); return; }
    function f(t){ if(!t0) t0 = t; var p = Math.min(1,(t-t0)/1600); p = 1-Math.pow(1-p,3);
      el.textContent = (to*p).toFixed(dec); if(p<1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  var burger = document.querySelector('.burger');
  if(burger) burger.addEventListener('click', function(){ document.body.classList.toggle('open'); });
  document.querySelectorAll('.drawer a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('open'); }); });
  document.querySelectorAll('a[href]').forEach(function(a){
    var href = a.getAttribute('href');
    if(!href || href.charAt(0)==='#' || /^(tel:|mailto:|https?:)/.test(href) || a.target) return;
    a.addEventListener('click', function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||reduce) return;
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(function(){ location.href = a.href; }, 480);
    });
  });
  addEventListener('pageshow', function(e){ if(e.persisted) document.body.classList.remove('leaving'); });
})();

// pinned horizontal scroll
(function(){
  var hs = document.querySelector('.hs'); if(!hs || matchMedia('(max-width:860px)').matches) return;
  var track = hs.querySelector('.hs-track');
  function size(){ hs.style.height = (track.scrollWidth - innerWidth + innerHeight + 200) + 'px'; }
  function move(){ var r = hs.getBoundingClientRect(), max = track.scrollWidth - innerWidth + 80;
    var p = Math.min(1, Math.max(0, -r.top / (hs.offsetHeight - innerHeight))); track.style.transform = 'translateX(' + (-p*max) + 'px)'; }
  size(); move(); addEventListener('resize', size); addEventListener('scroll', function(){ requestAnimationFrame(move); }, {passive:true});
})();
