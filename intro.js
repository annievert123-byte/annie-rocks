/* annie.rocks intro: pixel loading bar, then the logo drops in. Once per visit; click or any key skips. */
(function () {
  try {
    var ext = false;
    try { ext = !!document.referrer && new URL(document.referrer).host !== location.host; } catch (e) {}
    if (sessionStorage.getItem('av-intro') && !ext) return;
    if (location.hash) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('av-intro', '1');
  } catch (e) { return; }

  var K = '#111111', CR = '#F4F3EF', OR = '#FF4F1F', MU = '#8C8A83';
  var SPEED = 1.35;
  var ov = document.createElement('div');
  ov.id = 'av-intro';
  ov.setAttribute('aria-hidden', 'true');
  ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#111111;display:flex;align-items:center;justify-content:center;transition:opacity .35s ease;cursor:pointer';
  var cv = document.createElement('canvas');
  cv.width = 620; cv.height = 380;
  cv.style.cssText = 'display:block;width:min(720px,92vw);height:auto;image-rendering:pixelated';
  ov.appendChild(cv);
  (document.body || document.documentElement).appendChild(ov);
  var html = document.documentElement, prevOverflow = html.style.overflow;
  html.style.overflow = 'hidden';

  var GL = {
    a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'], n: ['00000', '00000', '10110', '11001', '10001', '10001', '10001'],
    i: ['00100', '00000', '01100', '00100', '00100', '00100', '01110'], e: ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
    v: ['00000', '00000', '10001', '10001', '10001', '01010', '00100'], r: ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
    t: ['01000', '01000', '11100', '01000', '01000', '01001', '00110'], ' ': ['000', '000', '000', '000', '000', '000', '000']
  };
  var LOGO = [], lx = 0;
  'annie vert'.split('').forEach(function (ch, li) {
    var g = GL[ch];
    g.forEach(function (row, r) { row.split('').forEach(function (v, c) { if (v === '1') LOGO.push({ c: lx + c, r: r, li: li, dot: ch === 'i' && r === 0, d: Math.random() * 0.2 }); }); });
    lx += g[0].length + 1;
  });
  var LOGO_W = lx - 1;
  var clamp = function (x) { return Math.max(0, Math.min(1, x)); };
  var bounce = function (t) { var n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; };

  var lo = document.createElement('canvas'); lo.width = 155; lo.height = 95;
  var g = cv.getContext('2d'), lg = lo.getContext('2d');
  var barEnd = 1.7, logoStart = barEnd + 0.25, END = logoStart + 1.35, t0 = null, raf, done = false;

  function frame(now) {
    if (done) return;
    if (t0 === null) t0 = now;
    var t = ((now - t0) / 1000) * SPEED;
    var W = cv.width, H = cv.height;
    g.fillStyle = K; g.fillRect(0, 0, W, H);
    if (t < logoStart) {
      var q = clamp(t / barEnd);
      var prog = clamp(q < 0.35 ? q * 1.4 : q < 0.55 ? 0.49 + (q - 0.35) * 0.3 : 0.55 + (q - 0.55) * 1.0);
      var cells = 24, cw = 14, gap = 4, bw = cells * (cw + gap) - gap + 12, bh = 34;
      var x0 = Math.round((W - bw) / 2), y0 = Math.round(H / 2 - bh / 2);
      var flash = t > barEnd && Math.floor((t - barEnd) * 12) % 2 === 0;
      g.strokeStyle = flash ? OR : CR; g.lineWidth = 3; g.strokeRect(x0 + 1.5, y0 + 1.5, bw - 3, bh - 3);
      var on = Math.floor(prog * cells + 0.0001);
      for (var i = 0; i < on; i++) { g.fillStyle = (i === on - 1 && prog < 1) ? OR : CR; g.fillRect(x0 + 6 + i * (cw + gap), y0 + 7, cw, bh - 14); }
      g.font = '24px VT323, "JetBrains Mono", monospace'; g.textBaseline = 'top';
      g.fillStyle = MU; g.fillText('LOADING', x0, y0 - 30);
      var pct = ('00' + Math.round(prog * 100)).slice(-3) + '%';
      g.fillStyle = prog >= 1 ? OR : CR; g.fillText(pct, x0 + bw - g.measureText(pct).width, y0 - 30);
    } else {
      var lt = t - logoStart, cell = 2, ox = Math.round((155 - LOGO_W * cell) / 2), oy = 40;
      lg.fillStyle = K; lg.fillRect(0, 0, 155, 95);
      for (var k = 0; k < LOGO.length; k++) {
        var p = LOGO[k], st = 0.08 * p.li + (6 - p.r) * 0.025 + p.d, kk = clamp((lt - st) / 0.45);
        if (kk <= 0) continue;
        var ty = oy + p.r * cell, y = ty - (1 - bounce(kk)) * (ty + cell);
        lg.fillStyle = p.dot ? OR : CR; lg.fillRect(ox + p.c * cell, Math.round(y), cell, cell);
      }
      g.imageSmoothingEnabled = false; g.drawImage(lo, 0, 0, W, H);
    }
    if (t >= END) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }
  function finish() {
    if (done) return; done = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', finish, true);
    ov.style.opacity = '0';
    html.style.overflow = prevOverflow;
    setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 400);
  }
  ov.addEventListener('pointerdown', finish);
  window.addEventListener('keydown', finish, true);
  var start = function () { raf = requestAnimationFrame(frame); };
  if (document.fonts && document.fonts.load) {
    var timer = setTimeout(start, 400);
    document.fonts.load('24px VT323').then(function () { clearTimeout(timer); if (t0 === null && !done) { cancelAnimationFrame(raf); start(); } }, function () {});
  } else start();
  setTimeout(finish, 6000);
})();
