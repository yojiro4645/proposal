(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd = document.querySelector('header'), fc = document.querySelector('.fcall');
  function onScroll(){ var y = scrollY; hd.classList.toggle('sh2', y > 10); if(fc) fc.classList.toggle('on', y > 300); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.sh,.fade,.pop,.stg,.tilt,.two').forEach(function(el){ io.observe(el); });

  var burger = document.querySelector('.burger');
  if(burger) burger.addEventListener('click', function(){ document.body.classList.toggle('open'); });
  document.querySelectorAll('.drawer a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('open'); }); });

  document.querySelectorAll('a[href]').forEach(function(a){
    var href = a.getAttribute('href');
    if(!href || href.charAt(0)==='#' || /^(tel:|mailto:|https?:)/.test(href) || a.target) return;
    a.addEventListener('click', function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||reduce) return;
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(function(){ location.href = a.href; }, 430);
    });
  });
  addEventListener('pageshow', function(e){ if(e.persisted) document.body.classList.remove('leaving'); });
})();
