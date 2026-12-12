/* Тема до отрисовки + переключатель. Без внешних запросов. */
(function () {
  var d = document.documentElement, k = 'mys-theme', s = null;
  try { s = localStorage.getItem(k); } catch (e) {}
  if (s !== 'light' && s !== 'dark') {
    s = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  d.setAttribute('data-theme', s);
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('theme-toggle');
    if (!b) return;
    var sync = function () {
      var light = d.getAttribute('data-theme') === 'light';
      b.setAttribute('aria-pressed', String(light));
      b.setAttribute('aria-label', light ? 'Включить тёмную тему' : 'Включить светлую тему');
    };
    sync();
    b.addEventListener('click', function () {
      var t = d.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      d.setAttribute('data-theme', t);
      try { localStorage.setItem(k, t); } catch (e) {}
      sync();
    });
  });
})();
