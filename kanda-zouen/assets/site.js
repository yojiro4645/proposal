(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.querySelector('header'), prog = document.querySelector('.progress');
  var callbar = document.querySelector('.callbar'), totop = document.querySelector('.totop');
  var heroH = (document.querySelector('.hero,.phero')||{offsetHeight:300}).offsetHeight;
  var par = [].slice.call(document.querySelectorAll('[data-par]'));
  var ticking = false;
  function onScroll(){
    ticking = false;
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    hd.classList.toggle('solid', y > heroH - 90);
    if(prog) prog.style.width = (h>0 ? y/h*100 : 0) + '%';
    if(callbar) callbar.classList.toggle('on', y > 200);
    if(totop) totop.classList.toggle('on', y > innerHeight);
    if(!reduce) par.forEach(function(el){
      var r = el.parentNode.getBoundingClientRect();
      if(r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = 'translate3d(0,' + (r.top * -parseFloat(el.dataset.par)).toFixed(1) + 'px,0)';
    });
  }
  addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
  onScroll();

  // reveal on view
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); if(e.target.dataset.count!==undefined) count(e.target); } });
  }, {threshold:.15, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv,.mask,.stagger,.steps,.kawara,[data-count]').forEach(function(el){ io.observe(el); });

  // counters
  function count(el){
    var to = parseFloat(el.dataset.count), dur = 1600, t0 = null, from = parseFloat(el.dataset.from||0);
    if(reduce){ el.textContent = el.dataset.count; return; }
    function f(t){ if(!t0) t0 = t; var p = Math.min(1,(t-t0)/dur); p = 1-Math.pow(1-p,3);
      var dec = parseInt(el.dataset.dec||0); el.textContent = (from + (to-from)*p).toFixed(dec); if(p<1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }

  // mobile menu
  var burger = document.querySelector('.burger');
  if(burger) burger.addEventListener('click', function(){ document.body.classList.toggle('open'); });
  document.querySelectorAll('.drawer a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('open'); }); });

  // page transition for internal links
  document.querySelectorAll('a[href]').forEach(function(a){
    var href = a.getAttribute('href');
    if(!href || href.charAt(0)==='#' || /^(tel:|mailto:|https?:)/.test(href) || a.target) return;
    a.addEventListener('click', function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||reduce) return;
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(function(){ location.href = a.href; }, 520);
    });
  });
  addEventListener('pageshow', function(e){ if(e.persisted) document.body.classList.remove('leaving'); });
})();

// area map: link list chips and map polygons
(function(){
  var chips = document.querySelectorAll('.arealist li[data-name]');
  if(!chips.length) return;
  function set(name, on){
    document.querySelectorAll('.areamap .m[data-name="'+name+'"], .arealist li[data-name="'+name+'"]').forEach(function(el){ el.classList.toggle('hl', on); });
  }
  chips.forEach(function(c){
    c.addEventListener('mouseenter', function(){ set(c.dataset.name, true); });
    c.addEventListener('mouseleave', function(){ set(c.dataset.name, false); });
  });
  document.querySelectorAll('.areamap .m.area, .areamap .m.home').forEach(function(p){
    p.addEventListener('mouseenter', function(){ set(p.dataset.name, true); });
    p.addEventListener('mouseleave', function(){ set(p.dataset.name, false); });
  });
})();
