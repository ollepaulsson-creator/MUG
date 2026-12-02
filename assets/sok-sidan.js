/*
 * Söksidan (Olle 2026-12-02)
 * 1. Kategoriknappar: kollektioner som matchar sökningen visas ovanför träffarna
 *    ("telecaster" → Elgitarrer, Fender …). Hämtas från Shopifys sökförslag.
 * 2. "Menade du …?" vid noll träffar: jämför sökorden med våra märkesnamn och
 *    några vanliga ord ("grets" → Gretsch, "tayler" → Taylor, "trymma" → trumma).
 */
(function () {
  // Interna eller säsongsbundna kollektioner som inte ska visas som knappar.
  var DOLJ = /^(jul:|meta\b|meta –)|\[hidden\]|kampanj|deal|%|erbjudanden|sale$|nyheter$|best selling|newest products|alla produkter|julens storsäljare|x-mas|personalens favoriter/i;
  var DOLJ_HANDLE = /hidden|^meta-|^jul-|best-sell|newest|new-collection|^all$|^january$|^sale$|^senaste$|^x-mas$/;

  function kategorier() {
    var nav = document.querySelector('[data-sok-kategorier]');
    if (!nav) return;
    var q = nav.getAttribute('data-q');
    if (!q) return;
    var url = '/search/suggest.json?q=' + encodeURIComponent(q) +
      '&resources[type]=collection&resources[limit]=10&resources[limit_scope]=each';
    fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var cs = ((j.resources || {}).results || {}).collections || [];
      var sett = {};
      cs = cs.filter(function (c) {
        var h = (c.handle || '');
        if (DOLJ.test(c.title) || DOLJ_HANDLE.test(h) || sett[c.title]) return false;
        sett[c.title] = 1;
        return true;
      }).slice(0, 6);
      if (!cs.length) return;
      var lbl = document.createElement('span');
      lbl.className = 'sok-kategorier__etikett';
      lbl.textContent = 'Kategorier:';
      nav.appendChild(lbl);
      cs.forEach(function (c) {
        var a = document.createElement('a');
        a.href = c.url.split('?')[0];
        a.textContent = c.title;
        nav.appendChild(a);
      });
      nav.hidden = false;
    }).catch(function () {});
  }

  // Vanliga ord (utöver märkena) som kunder stavar fel på.
  var ORD = ['gitarr', 'gitarrer', 'elgitarr', 'akustisk', 'trumma', 'trummor', 'trumset', 'ocarina',
    'stämgaffel', 'ukulele', 'mandolin', 'banjo', 'munspel', 'kalimba', 'cajon', 'djembe', 'synth',
    'förstärkare', 'mikrofon', 'hörlurar', 'pedalbord', 'plektrum', 'strängar', 'capo', 'stämapparat',
    'keyboard', 'piano', 'digitalpiano', 'ljudkort', 'sliderör', 'axelband', 'trumstockar', 'cymbal'];
  // Ord som inte liknar rätt ord men betyder samma sak.
  var RATTA = { notgaffel: 'stämgaffel', okarina: 'ocarina', giltarr: 'gitarr', gittar: 'gitarr', trymma: 'trumma' };

  function avstand(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  function basta(ord, kandidater) {
    var bast = null, bastD = 9;
    var tillat = ord.length >= 7 ? 2 : 1;
    kandidater.forEach(function (k) {
      var kl = k.toLowerCase();
      if (kl === ord) { bast = k; bastD = 0; return; }
      var d = avstand(ord, kl);
      // "grets" → "gretsch": början av ett märke räcker om ordet är minst 4 tecken
      if (d > tillat && ord.length >= 4 && kl.indexOf(ord) === 0) d = 1;
      if (d <= tillat && d < bastD) { bast = k; bastD = d; }
    });
    return bastD > 0 ? bast : null;
  }

  function menadeDu() {
    var el = document.querySelector('[data-sok-menade-du]');
    if (!el) return;
    var q = (el.getAttribute('data-q') || '').toLowerCase().trim();
    if (!q) return;
    var marken = [];
    try { marken = JSON.parse(document.getElementById('sok-marken').textContent) || []; } catch (e) {}
    var kand = marken.concat(ORD);
    var forslag;
    // Hela frågan mot märken med flera ord ("austrian ausio" → Austrian Audio)
    var hel = basta(q, marken.filter(function (m) { return m.indexOf(' ') > 0; }));
    if (hel) forslag = hel;
    else {
      var andrat = false;
      forslag = q.split(/\s+/).map(function (o) {
        if (RATTA[o]) { andrat = true; return RATTA[o]; }
        if (o.length < 4 || /\d/.test(o)) return o;
        var b = basta(o, kand);
        if (b) { andrat = true; return b; }
        return o;
      }).join(' ');
      if (!andrat) return;
    }
    el.innerHTML = '';
    el.appendChild(document.createTextNode('Menade du '));
    var a = document.createElement('a');
    a.href = '/search?q=' + encodeURIComponent(forslag.toLowerCase());
    a.textContent = forslag;
    el.appendChild(a);
    el.appendChild(document.createTextNode('?'));
    el.hidden = false;
  }

  function start() { kategorier(); menadeDu(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
