/* =========================================================
   OHANA GROUP トップページ
   スマホ用メニュー（ハンバーガーメニュー）の開閉
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  var button = document.querySelector('.menu-button');
  var menu = document.getElementById('site-menu');

  if (!button || !menu) return;

  function openMenu() {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'メニューを閉じる');
  }

  function closeMenu() {
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'メニューを開く');
  }

  // メニューボタンで開閉
  button.addEventListener('click', function () {
    if (menu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  // メニュー内のリンクを押したら閉じる
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu();
  });

  // メニューの外側を押したら閉じる
  document.addEventListener('click', function (event) {
    if (menu.hidden) return;
    if (menu.contains(event.target) || button.contains(event.target)) return;
    closeMenu();
  });

  // Escキーで閉じる
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !menu.hidden) closeMenu();
  });
});


/* =========================================================
   スクロールしたときに、要素を下からふわっと表示する
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  // 動きを減らす設定の端末、または古いブラウザでは何もしない
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // 表示したい要素（グループごとに、少しずつタイミングをずらす）
  var groups = [
    '.band',
    '.about__photo',
    '.about__text p',
    '.biz-card',
    '.biz-notes',
    '.company-card',
    '.site-footer__brand, .site-footer__nav'
  ];

  var targets = [];
  groups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, index) {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', (index % 4) * 0.12 + 's');
      targets.push(el);
    });
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // 一度表示したら終わり
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  targets.forEach(function (el) {
    observer.observe(el);
  });
});
