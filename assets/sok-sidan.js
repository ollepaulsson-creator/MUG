/*
 * Söksidan (Olle 2026-12-02)
 * 1. Kategoriknappar: kategori- och märkessidor för de vanligaste produkttyperna
 *    och märkena bland träffarna ("telecaster" → Elgitarrer, Fender …).
 *    Tabellerna kommer från shop-metafältet mug.sok_kartor (nattjobb i Bakhuvudet).
 * 2. "Menade du …?" vid noll träffar: jämför sökorden med våra märkesnamn och
 *    några vanliga ord ("grets" → Gretsch, "tayler" → Taylor, "trymma" → trumma).
 */
(function () {
  // Tabellerna räknas fram varje natt av Bakhuvudet (cron sok-kartor) ur kollektionernas regler och
  // ligger i shop-metafältet mug.sok_kartor: typ/marke → [handle, titel], ord → ord för "Menade du".
  var KARTOR = { typ: {}, marke: {}, ord: [] };
  try {
    var el = document.getElementById('sok-kartor');
    if (el) KARTOR = JSON.parse(el.textContent) || KARTOR;
  } catch (e) {}
  var TYP = KARTOR.typ || {};
  var MARKE = KARTOR.marke || {};

  function kategorier() {
    var nav = document.querySelector('[data-sok-kategorier]');
    var data = document.getElementById('sok-traffar');
    if (!nav || !data) return;
    var rader = [];
    try { rader = JSON.parse(data.textContent) || []; } catch (e) { return; }
    var typer = {}, marken = {};
    rader.forEach(function (r) {
      var t = (r[0] || '').toLowerCase(), v = (r[1] || '').toLowerCase();
      if (TYP[t]) typer[t] = (typer[t] || 0) + 1;
      if (MARKE[v]) marken[v] = (marken[v] || 0) + 1;
    });
    var efter = function (o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); };
    var lankar = [], sett = {};
    efter(typer).slice(0, 4).forEach(function (t) { lankar.push(TYP[t]); });
    efter(marken).filter(function (v) { return marken[v] >= 2; }).slice(0, 2).forEach(function (v) { lankar.push(MARKE[v]); });
    lankar = lankar.filter(function (l) { if (sett[l[0]]) return false; sett[l[0]] = 1; return true; });
    if (!lankar.length) return;
    var lbl = document.createElement('span');
    lbl.className = 'sok-kategorier__etikett';
    lbl.textContent = 'Visa alla i:';
    nav.appendChild(lbl);
    lankar.forEach(function (l) {
      var a = document.createElement('a');
      a.href = '/collections/' + l[0];
      a.textContent = l[1];
      nav.appendChild(a);
    });
    nav.hidden = false;
  }

  // Vanliga ord (utöver märkena) som kunder stavar fel på.
  var ORD = ['gitarr', 'gitarrer', 'elgitarr', 'akustisk', 'trumma', 'trummor', 'trumset', 'ocarina',
    'stämgaffel', 'ukulele', 'mandolin', 'banjo', 'munspel', 'kalimba', 'cajon', 'djembe', 'synth',
    'förstärkare', 'mikrofon', 'hörlurar', 'pedalbord', 'plektrum', 'strängar', 'capo', 'stämapparat',
    'keyboard', 'piano', 'Pioneer', 'digitalpiano', 'ljudkort', 'sliderör', 'axelband', 'trumstockar', 'cymbal'];
  // Ord som inte liknar rätt ord men betyder samma sak.
  var RATTA = {
    notgaffel: 'stämgaffel', okarina: 'ocarina', giltarr: 'gitarr', gittar: 'gitarr', gitar: 'gitarr',
    trymma: 'trumma', trumor: 'trummor', kapo: 'capo', kappo: 'capo', plektra: 'plektrum', plektron: 'plektrum', plock: 'plektrum',
    stränger: 'strängar', strängarna: 'strängar', hörlur: 'hörlurar', lurar: 'hörlurar',
    förstärkar: 'förstärkare', fästärkare: 'förstärkare', sladd: 'kabel', sladdar: 'kablar',
    stämmare: 'stämapparat', tuner: 'stämapparat'
  };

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
    var delar = [];
    marken.forEach(function (m) { m.split(/\s+/).forEach(function (d) { if (d.length >= 4) delar.push(d); }); });
    var kand = marken.concat(ORD, delar, KARTOR.ord || []);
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
