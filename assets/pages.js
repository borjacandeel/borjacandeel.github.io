(function () {
  'use strict';
  var d = document, html = d.documentElement;
  var btn = d.querySelector('[data-theme-toggle]');
  var isDark = function () { var t = html.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
  var paint = function () {
    var k = isDark();
    btn.setAttribute('aria-label', k ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    d.querySelector('meta[name="theme-color"]').content = k ? '#000000' : '#ffffff';
  };
  paint();
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', paint);
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    var apply = function () { html.setAttribute('data-theme', next); try { localStorage.setItem('bc-theme', next); } catch (e) {} paint(); };
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !d.startViewTransition) { apply(); return; }
    var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    html.classList.add('theming');
    var vt = d.startViewTransition(apply);
    vt.ready.then(function () {
      html.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
    vt.finished.finally(function () { html.classList.remove('theming'); });
  });
  d.querySelectorAll('[data-copy]').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () { b.textContent = 'Copiado'; setTimeout(function () { b.textContent = label; }, 1600); }).catch(function () {});
    });
  });
})();
