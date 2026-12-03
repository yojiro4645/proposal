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
