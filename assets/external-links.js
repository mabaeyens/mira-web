// Open links to other sites in a new tab. Same-site, mailto:, tel: and in-page links are left alone.
(function () {
  function fix(a) {
    var h = a.getAttribute('href');
    if (!h || a.target || a.hasAttribute('download')) return;
    if (!/^https?:\/\//i.test(h) && h.indexOf('//') !== 0) return;
    try { if (new URL(a.href).host === location.host) return; } catch (e) { return; }
    a.target = '_blank';
    a.rel = ((a.rel || '') + ' noopener noreferrer').trim();
  }
  document.querySelectorAll('a[href]').forEach(fix);
})();
