/* Mobile auto-fit: on phone-sized screens show the 390px mobile screen full-bleed;
   documentation pages are scaled down to fit the width. Desktop is untouched. */
(function () {
  var MAX = 820, applied = false, timer;
  var css = document.createElement('style');
  css.textContent =
    '@media (max-width:' + MAX + 'px){html,body{margin:0;overflow-x:hidden;background:#fff}}' +
    '.af-phone{width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important;overflow-x:hidden!important;overflow-y:auto!important;box-sizing:border-box!important}' +
    '.af-reset{width:auto!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;gap:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;display:block!important;overflow:visible!important}' +
    '.af-hide{display:none!important}';
  document.head.appendChild(css);

  function reset() {
    document.querySelectorAll('.af-hide,.af-reset,.af-phone').forEach(function (n) {
      n.classList.remove('af-hide', 'af-reset', 'af-phone');
    });
    document.querySelectorAll('[data-af-scaled]').forEach(function (n) {
      n.style.transform = ''; n.style.transformOrigin = ''; n.removeAttribute('data-af-scaled');
    });
    document.body.style.height = '';
    applied = false;
  }

  function fit() {
    if (window.innerWidth > MAX) { if (applied) reset(); return; }
    if (applied) return;
    var frame = null, all = document.body.querySelectorAll('div');
    for (var i = 0; i < all.length; i++) { if (all[i].offsetWidth === 390 && all[i].offsetHeight === 860) { frame = all[i]; break; } }
    if (frame) {
      var node = frame;
      while (node.parentElement && node.parentElement !== document.body) {
        var p = node.parentElement;
        Array.prototype.forEach.call(p.children, function (s) {
          if (s !== node && s.tagName !== 'SCRIPT' && s.tagName !== 'STYLE' && s.tagName !== 'HELMET') s.classList.add('af-hide');
        });
        if (p.tagName !== 'X-DC') p.classList.add('af-reset');
        node = p;
      }
      frame.classList.add('af-phone');
      applied = true; return;
    }
    var root = null;
    for (var j = 0; j < all.length; j++) { if (all[j].offsetWidth >= 1000) { root = all[j]; break; } }
    if (root) {
      var w = root.offsetWidth, h = root.offsetHeight;
      if (!w) return;
      var s = window.innerWidth / w;
      root.style.transformOrigin = 'top left';
      root.style.transform = 'scale(' + s + ')';
      root.setAttribute('data-af-scaled', '1');
      document.body.style.height = Math.ceil(h * s) + 'px';
      applied = true;
    }
  }

  function schedule() { clearTimeout(timer); timer = setTimeout(fit, 30); }
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', function () { reset(); schedule(); });
  window.addEventListener('load', schedule);
  schedule();
})();
