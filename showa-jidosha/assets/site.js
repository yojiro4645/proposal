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

// tabs
document.querySelectorAll('.tabs').forEach(function(t){
  var bs = t.querySelectorAll('.tb button'), ps = t.querySelectorAll('.tp'), ind = t.querySelector('.ind');
  function go(b){ bs.forEach(function(x){ x.classList.toggle('on', x===b); }); ps.forEach(function(p){ p.classList.toggle('on', p.dataset.t===b.dataset.t); });
    ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)'; }
  bs.forEach(function(b){ b.addEventListener('click', function(){ go(b); }); }); go(bs[0]); addEventListener('resize', function(){ go(t.querySelector('.tb button.on')); });
});
// open status (Mon-Sat 8:30-20:00, Sun closed; Japan time)
(function(){
  var s = document.querySelector('.status'); if(!s) return;
  var now = new Date(new Date().toLocaleString('en-US', {timeZone:'Asia/Tokyo'})), d = now.getDay(), m = now.getHours()*60 + now.getMinutes();
  var open = d !== 0 && m >= 510 && m < 1200;
  s.classList.add(open ? 'open' : 'closed');
  s.querySelector('em').textContent = open ? 'ただいま営業中・20:00まで' : (d === 0 ? '本日は定休日です' : '営業時間外（8:30〜20:00）');
})();
