/* annie.rocks intro: a playable pixel loading bar. Once per visit. Plays itself if you don't touch it. */
(function () {
  try {
    if (sessionStorage.getItem('av-intro')) return;
    if (location.hash) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('av-intro', '1');
  } catch (e) { return; }
  var ov = document.createElement('div');
  ov.id = 'av-intro';
  ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#111111;display:flex;align-items:center;justify-content:center;transition:opacity .35s ease;touch-action:manipulation;-webkit-user-select:none;user-select:none';
  var cv = document.createElement('canvas');
  cv.width = 620; cv.height = 380;
  cv.setAttribute('aria-label', 'Loading. Press space to jump, Enter to go to the site.');
  cv.style.cssText = 'display:block;width:min(860px,94vw);height:auto;image-rendering:pixelated;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent';
  var skip = document.createElement('button');
  skip.type = 'button'; skip.textContent = 'Skip intro \u2192';
  skip.style.cssText = 'position:absolute;right:20px;bottom:20px;background:transparent;border:0;color:#8C8A83;font:500 12px/1 "JetBrains Mono",monospace;letter-spacing:.06em;cursor:pointer;padding:12px';
  ov.appendChild(cv); ov.appendChild(skip);
  (document.body || document.documentElement).appendChild(ov);
  var html = document.documentElement, prevOverflow = html.style.overflow;
  html.style.overflow = 'hidden';
  var DONE = false, RAF = null, KEY = null;
  function finish() {
    if (DONE) return; DONE = true;
    if (RAF) cancelAnimationFrame(RAF);
    if (KEY) window.removeEventListener('keydown', KEY, true);
    ov.style.opacity = '0'; html.style.overflow = prevOverflow;
    setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 400);
  }
  skip.addEventListener('click', function (e) { e.stopPropagation(); finish(); });
    const K = '#111111', CR = '#F4F3EF', OR = '#FF4F1F', MU = '#8C8A83', DK = '#2A2A27';
    const LW = 155, LH = 95;
    const buf = document.createElement('canvas'); buf.width = LW; buf.height = LH; const g = buf.getContext('2d');
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const bounce = (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; };
    const F = {
      '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001', '5': '111100111001111', '6': '111100111101111', '7': '111001001001001', '8': '111101111101111', '9': '111101111001111',
      A: '010101111101101', B: '110101110101110', C: '111100100100111', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '111100101101111', H: '101101111101101', I: '111010010010111', J: '001001001101111', K: '101101110101101', L: '100100100100111', M: '101111111101101',
      N: '110101101101101', O: '111101101101111', P: '111101111100100', R: '110101110101101', S: '111100111001111', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', Y: '101101010010010', '%': '101001010100101', '>': '100010001010100', ' ': '000000000000000', '/': '001001010100100', '.': '000000000000010'
    };
    const tx = (s, x, y, col) => { g.fillStyle = col; for (let i = 0; i < s.length; i++) { const f = F[s[i]] || F[' ']; for (let k = 0; k < 15; k++) if (f[k] === '1') g.fillRect(x + i * 4 + (k % 3), y + ((k / 3) | 0), 1, 1); } };
    const twid = (s) => s.length * 4 - 1;
    const spr = (rows) => ({ rows, w: rows[0].length, h: rows.length });
    const top = ['..KKK..', '.KKKKK.', '.OOKOO.', '.KKKKK.', 'KK.K.KK', 'K.KKK.K', '..KKK..', '..KKK..'];
    // on a dark screen the character is cream with black hair
    const RUN = [spr(top.concat(['.K...K.', 'K.....K'])), spr(top.concat(['..K.K..', '..K.K..'])), spr(top.concat(['.K..K..', '.K...K.']))];
    const OBS = {
      cone: spr(['..O..', '..O..', '.OOO.', '.CCC.', '.OOO.', 'OOOOO']),
      waymo: spr(['....MM.....', '..CCCCCC...', '.CKKCKKKC..', 'CCCCCCCCCCC', 'CCCCCCCCCCC', '.KK....KK..']),
      tower: spr(['O...O', 'OOOOO', 'O...O', 'O...O', 'OOOOO', 'O...O', 'O...O', 'O...O', 'O...O', 'OOOOO'])
    };
    const PAL = { K: CR, O: OR, C: CR, M: MU };
    const PAL_ANNIE = { K: CR, O: OR };
    const draw = (s, x, y, pal) => { const xi = Math.round(x), yi = Math.round(y); for (let r = 0; r < s.h; r++) for (let c = 0; c < s.w; c++) { const ch = s.rows[r][c]; if (ch === '.') continue; g.fillStyle = (pal || PAL)[ch]; g.fillRect(xi + c, yi + r, 1, 1); } };
    const GL = {
      a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'], n: ['00000', '00000', '10110', '11001', '10001', '10001', '10001'], i: ['00100', '00000', '01100', '00100', '00100', '00100', '01110'],
      e: ['00000', '00000', '01110', '10001', '11111', '10000', '01110'], v: ['00000', '00000', '10001', '10001', '10001', '01010', '00100'], r: ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
      t: ['01000', '01000', '11100', '01000', '01000', '01001', '00110'], ' ': ['000', '000', '000', '000', '000', '000', '000']
    };
    const LOGO = []; let lx = 0;
    [...'annie vert'].forEach((ch, li) => { const gl = GL[ch]; gl.forEach((row, r) => [...row].forEach((v, c) => { if (v === '1') LOGO.push({ c: lx + c, r, li, dot: ch === 'i' && r === 0, d: Math.random() * 0.2 }); })); lx += gl[0].length + 1; });
    const LOGO_W = lx - 1;

    const BX = 18, BW = 120, BY = 62, LOAD_T = 2.8;
    let S;
    const reset = () => {
      let hi0 = 0; try { hi0 = parseInt(localStorage.getItem('av-intro-hi') || '0', 10) || 0; } catch (e) {}
      S = { mode: 'load', t: 0, prog: 0, y: 0, vy: 0, ground: true, obs: [], next: 0.9, played: false, cleared: 0, hit: 0, flash: 0, x: 0, speed: 0, score: 0, hi: S ? S.hi : hi0, enterT: 0, sel: 0 };
    };
    reset();
        const jump = () => { if (S.ground) { S.vy = -104; S.ground = false; } };
    const enter = () => { S.mode = 'enter'; S.enterT = 0; };
    const keepPlaying = () => { S.mode = 'play'; S.obs = []; S.next = 0.8; S.t = 0; S.x = 0; S.speed = 52; S.score = 0; S.y = 0; S.vy = 0; S.ground = true; };
    const act = () => {
      S.played = true;
      if (S.mode === 'load' || S.mode === 'play') jump();
      else if (S.mode === 'choice') { if (S.sel === 0) enter(); else keepPlaying(); }
      else if (S.mode === 'over') { if (S.sel === 0) keepPlaying(); else enter(); }
    };
    const BTN = () => {
      if (S.mode === 'choice') return [{ t: 'ENTER SITE >', hot: true, fn: enter }, { t: 'KEEP PLAYING', fn: keepPlaying }];
      if (S.mode === 'over') return [{ t: 'RETRY', hot: true, fn: keepPlaying }, { t: 'ENTER SITE >', fn: enter }];
      return [];
    };
    const btnRects = () => { const bs = BTN(); const ws = bs.map((b) => twid(b.t) + 8); const tot = ws.reduce((a, b) => a + b, 0) + 6 * (bs.length - 1); let x = Math.round((LW - tot) / 2); return bs.map((b, i) => { const r = { ...b, x, y: 72, w: ws[i], h: 11 }; x += ws[i] + 6; return r; }); };
    KEY = (e) => {
      if (DONE) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (S.mode === 'choice' || S.mode === 'over') { const b = btnRects()[S.mode === 'choice' ? 1 : 0]; b && b.fn(); } else act(); }
      else if (e.code === 'Enter' || e.code === 'Escape') { e.preventDefault(); if (S.mode !== 'enter') enter(); }
      else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') { S.sel = S.sel ? 0 : 1; }
    };
    window.addEventListener('keydown', KEY, true);
    let bound = false, last = null;
    const loop = (now) => {
      RAF = requestAnimationFrame(loop);
      if (DONE) return;
      if (!bound) {
        bound = true;
        cv.addEventListener('pointerdown', (e) => {
          e.preventDefault(); 
          const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * LW, y = (e.clientY - r.top) / r.height * LH;
          const hit = btnRects().find((b) => x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 2 && y <= b.y + b.h + 2);
          if (hit) { S.played = true; hit.fn(); } else act();
        });
      }
      const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000); last = now;
      S.t += dt; if (S.flash > 0) S.flash -= dt; if (S.hit > 0) S.hit -= dt;
      g.fillStyle = K; g.fillRect(0, 0, LW, LH);
      const physics = (groundY) => {
        if (!S.ground) { S.vy += 300 * dt; S.y += S.vy * dt; if (S.y >= 0) { S.y = 0; S.vy = 0; S.ground = true; } }
      };
      if (S.mode === 'load' || S.mode === 'choice') {
        if (S.mode === 'load') {
          const q = clamp(S.t / LOAD_T);
          S.prog = clamp(q < 0.3 ? q * 1.3 : q < 0.5 ? 0.39 + (q - 0.3) * 0.4 : 0.47 + (q - 0.5) * 1.06);
          if (S.prog >= 1) { S.flash = 0.35; if (S.played) { S.mode = 'choice'; S.sel = 0; } else { setTimeout(() => { if (S.mode === 'load' || S.mode === 'choice') enter(); }, 200); S.mode = 'choice'; S.auto = true; } }
        }
        const fillW = Math.round(S.prog * (BW - 4));
        const ax = BX + 2 + fillW - 6;
        // bar
        g.fillStyle = S.flash > 0 && Math.floor(S.flash * 20) % 2 ? OR : CR;
        g.fillRect(BX, BY, BW, 1); g.fillRect(BX, BY + 7, BW, 1); g.fillRect(BX, BY, 1, 8); g.fillRect(BX + BW - 1, BY, 1, 8);
        for (let i = 0; i < Math.floor(fillW / 4); i++) { g.fillStyle = i === Math.floor(fillW / 4) - 1 && S.prog < 1 ? OR : CR; g.fillRect(BX + 2 + i * 4, BY + 2, 3, 4); }
        // obstacles roll along the bar top
        if (S.mode === 'load') {
          S.next -= dt;
          if (S.next <= 0 && S.prog < 0.9) { S.obs.push({ k: Math.random() < 0.65 ? 'cone' : 'waymo', x: BX + BW + 2, passed: false }); S.next = 1.0 + Math.random() * 0.9; }
          for (const o of S.obs) o.x -= 44 * dt;
        }
        S.obs = S.obs.filter((o) => o.x > BX - 14);
        physics();
        const ay = BY - 10 + S.y;
        for (const o of S.obs) {
          const s = OBS[o.k], oy = BY - s.h;
          draw(s, o.x, oy);
          if (S.mode === 'load' && S.hit <= 0 && ax + 1 < o.x + s.w - 1 && ax + 6 > o.x + 1 && ay + 10 > oy + 1) { S.hit = 0.5; o.x -= 2; }
          if (!o.passed && o.x + s.w < ax) { o.passed = true; if (S.hit <= 0) S.cleared++; }
        }
        if (!(S.hit > 0 && Math.floor(S.hit * 16) % 2)) draw(!S.ground ? RUN[0] : RUN[1 + (Math.floor(S.t * 9) % 2)], ax, ay, PAL_ANNIE);
        tx('LOADING', BX, BY - 26, MU);
        const pct = String(Math.round(S.prog * 100)).padStart(3, '0') + '%'; tx(pct, BX + BW - twid(pct), BY - 26, S.prog >= 1 ? OR : CR);
        if (S.played) { const j = 'JUMPS ' + String(S.cleared).padStart(2, '0'); tx(j, BX, BY + 12, MU); }
        else if (S.t > 0.6 && S.mode === 'load') { const h = 'SPACE TO JUMP'; if (Math.floor(S.t * 2) % 2) tx(h, Math.round((LW - twid(h)) / 2), BY + 12, '#55534D'); }
      } else if (S.mode === 'play' || S.mode === 'over') {
        const GY = 70, AX = 22;
        if (S.mode === 'play') {
          S.t += 0; S.speed = Math.min(120, 52 + S.t * 3); const dx = S.speed * dt; S.x += dx; S.score = Math.floor(S.x / 6);
          S.next -= dt; if (S.next <= 0) { const r = Math.random(); S.obs.push({ k: r < 0.45 ? 'cone' : r < 0.75 ? 'waymo' : 'tower', x: LW + 2 }); S.next = (0.8 + Math.random() * 0.9) * (52 / S.speed) * 1.4; }
          for (const o of S.obs) o.x -= dx;
          S.obs = S.obs.filter((o) => o.x > -14);
          physics();
        }
        g.fillStyle = CR; g.fillRect(0, GY, LW, 1);
        for (let x = -((S.x | 0) % 13); x < LW; x += 13) g.fillRect(x + 4, GY + 3, 2, 1);
        const ay = GY - 10 + S.y;
        for (const o of S.obs) {
          const s = OBS[o.k], oy = GY - s.h; draw(s, o.x, oy);
          if (S.mode === 'play' && AX + 1 < o.x + s.w - 1 && AX + 6 > o.x + 1 && ay + 10 > oy + 1) { S.mode = 'over'; S.sel = 0; S.hi = Math.max(S.hi, S.score); try { localStorage.setItem('av-intro-hi', String(S.hi)); } catch (e) {} }
        }
        draw(S.mode === 'over' || !S.ground ? RUN[0] : RUN[1 + (Math.floor(S.t * 9) % 2)], AX, ay, PAL_ANNIE);
        const sc = String(S.score).padStart(5, '0'), hi = 'HI ' + String(S.hi).padStart(5, '0');
        tx(sc, LW - 6 - twid(sc), 6, CR); tx(hi, LW - 6 - twid(sc) - 6 - twid(hi), 6, MU);
        tx('ESC TO ENTER SITE', 6, 6, '#55534D');
        if (S.mode === 'over') { const m = 'GAME OVER'; tx(m, Math.round((LW - twid(m)) / 2), 40, OR); }
      } else if (S.mode === 'enter') {
        S.enterT += dt; const lt = S.enterT, ox = Math.round((LW - LOGO_W * 2) / 2);
        for (const p of LOGO) {
          const st = 0.08 * p.li + (6 - p.r) * 0.025 + p.d, k = clamp((lt - st) / 0.45); if (k <= 0) continue;
          const ty = 40 + p.r * 2, y = ty - (1 - bounce(k)) * (ty + 2);
          g.fillStyle = p.dot ? OR : CR; g.fillRect(ox + p.c * 2, Math.round(y), 2, 2);
        }
        if (lt > 1.3) finish();
      }
      // buttons
      if (!(S.mode === 'choice' && S.auto)) btnRects().forEach((b, i) => {
        const on = i === S.sel;
        g.fillStyle = b.hot ? OR : K; g.fillRect(b.x, b.y, b.w, b.h);
        g.fillStyle = on ? CR : (b.hot ? OR : MU);
        if (!b.hot) { g.fillRect(b.x, b.y, b.w, 1); g.fillRect(b.x, b.y + b.h - 1, b.w, 1); g.fillRect(b.x, b.y, 1, b.h); g.fillRect(b.x + b.w - 1, b.y, 1, b.h); }
        else if (on) { g.fillStyle = CR; g.fillRect(b.x - 1, b.y - 1, b.w + 2, 1); g.fillRect(b.x - 1, b.y + b.h, b.w + 2, 1); }
        tx(b.t, b.x + 4, b.y + 3, b.hot ? K : CR);
      });
      const c2 = cv.getContext('2d'); c2.imageSmoothingEnabled = false; c2.drawImage(buf, 0, 0, cv.width, cv.height);
    };

    RAF = requestAnimationFrame(loop);
})();
