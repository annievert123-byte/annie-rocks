/* annie.rocks footer game: jump over the letters of the name. */
(function () {
  var mk = (cv, mode) => {
      const C = 4, GAP = 1, dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const COL = { '#': '#F4F3EF', o: '#FF4F1F', '-': '#5E5D58' };
      const GL = {
        a: ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
        n: ['00000', '00000', '10110', '11001', '10001', '10001', '10001'],
        i: ['00100', '00000', '01100', '00100', '00100', '00100', '01110'],
        e: ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
        v: ['00000', '00000', '10001', '10001', '10001', '01010', '00100'],
        r: ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
        t: ['01000', '01000', '11100', '01000', '01000', '01001', '00110']
      };
      const LET = {};
      Object.keys(GL).forEach((k) => {
        let rows = GL[k].map((row, r) => row.replace(/1/g, k === 'i' && r === 0 ? 'o' : '#').replace(/0/g, '.'));
        while (!/[#o]/.test(rows[0])) rows.shift();
        LET[k] = rows;
      });
      const SF = [
        ['..o..', '..o..', '.###.', '.ooo.', 'ooooo'],
        ['....oo.....', '..#######..', '.#--#--###.', '###########', '.##.....##.'],
        ['o...o', 'ooooo', 'o...o', 'o...o', 'ooooo', 'o...o', 'o...o', 'o...o', 'o...o']
      ];
      const RUN = [['..####..', '.######.', '.##oooo.', '.#.####.', '.#..##..', '.#..#...', '...###..', '..#.##.#', '.#..###.', '....##..', '...#..#.', '..#....#', '.#......'], ['..####..', '.######.', '.##oooo.', '.#.####.', '.#..##..', '.#..#...', '...###..', '...###..', '...##.#.', '....##..', '....##..', '....#.#.', '...#..#.']], JUMPF = ['..####..', '.######.', '.##oooo.', '.#.####.', '.#..##..', '.#..#...', '..####.#', '.#.##.#.', '....##..', '....##..', '...#.##.', '..#....#', '........'];
      const SEQ = 'annievert'.split('');
      const GROUND = H - 14, X0 = Math.min(90, Math.round(W * 0.1)), narrow = W < 300;
      const ac = new AbortController(); let vis = true;
      const io = 'IntersectionObserver' in window ? new IntersectionObserver((en) => { vis = en[0].isIntersecting; }) : null; if (io) io.observe(cv);
      let st = 'idle', y = 0, vy = 0, t = 0, speed = 220, obs = [], gapLeft = 0, idx = 0, bar = [], laps = 0, score = 0, hi = 0, dust = [], flash = 0, scroll = 0, last = performance.now(), raf = 0, alive = true;
      const reset = () => { obs = []; speed = 220; gapLeft = W * 0.35; idx = 0; bar = SEQ.map(() => false); laps = 0; score = 0; dust = []; y = 0; vy = 0; t = 0; flash = 0; };
      reset();
      const spawn = () => {
        if (mode === 'name') { const i = idx % SEQ.length; idx++; obs.push({ x: W + 10, spr: LET[SEQ[i]], i }); }
        else { obs.push({ x: W + 10, spr: SF[Math.floor(Math.random() * SF.length)], i: -1 }); }
      };
      const sprite = (rows, x, bottom, tint) => {
        const h = rows.length;
        rows.forEach((row, r) => { for (let c = 0; c < row.length; c++) { const ch = row[c]; if (!COL[ch]) continue; g.fillStyle = tint || COL[ch]; g.fillRect(Math.round(x + c * C), Math.round(bottom - (h - r) * C), C - GAP, C - GAP); } });
      };
      const burst = (rows, x, bottom) => {
        const h = rows.length;
        rows.forEach((row, r) => { for (let c = 0; c < row.length; c++) { if (!COL[row[c]]) continue; dust.push({ x: x + c * C, y: bottom - (h - r) * C, vx: (Math.random() - 0.3) * 160, vy: -Math.random() * 260 - 40, col: Math.random() < 0.5 ? '#FF4F1F' : COL[row[c]] }); } });
      };
      const jump = () => {
        if (st !== 'run') { reset(); st = 'run'; return; }
        if (y === 0) vy = -380;
      };
      const update = (dt) => {
        dust.forEach((p) => { p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.y > GROUND - C) { p.y = GROUND - C; p.vy *= -0.3; p.vx *= 0.8; } });
        if (st !== 'run') return;
        t += dt; speed += dt * 5; scroll += speed * dt;
        vy += 1500 * dt; y += vy * dt; if (y > 0) { y = 0; vy = 0; }
        gapLeft -= speed * dt; if (gapLeft <= 0) { spawn(); gapLeft = speed * (0.95 + Math.random() * 0.9); }
        if (flash > 0) { flash -= dt; if (flash <= 0) bar = SEQ.map(() => false); }
        const rx1 = X0 + 2 * C, rx2 = X0 + 7 * C - 2, ry2 = GROUND + y, ry1 = ry2 - 13 * C + 4;
        for (const o of obs) {
          o.x -= speed * dt;
          const w = o.spr[0].length * C - GAP, h = o.spr.length * C;
          if (!o.passed && o.x + w < X0) {
            o.passed = true; score++;
            if (o.i >= 0) { bar[o.i] = true; if (o.i === SEQ.length - 1) { laps++; flash = 0.9; speed += 20; } }
          }
          if (!o.passed && o.x + 2 < rx2 && o.x + w - 2 > rx1 && ry2 > GROUND - h + 3) {
            st = 'over'; hi = Math.max(hi, score); burst(o.spr, o.x, GROUND); o.gone = true; break;
          }
        }
        obs = obs.filter((o) => !o.gone && o.x > -120);
      };
      const text = (s, x, yy, col, size, align) => { g.fillStyle = col; g.font = (size || 12) + "px 'JetBrains Mono', monospace"; g.textAlign = align || 'left'; g.fillText(s, x, yy); };
      const draw = () => {
        g.fillStyle = '#111111'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#3A3936';
        const off = scroll % 10;
        for (let x = -off; x < W; x += 10) g.fillRect(Math.round(x), GROUND + 4, 2, 2);
        obs.forEach((o) => sprite(o.spr, o.x, GROUND));
        const fr = y < 0 ? JUMPF : (st === 'run' ? RUN[Math.floor(t * 9) % 2] : RUN[1]);
        if (st !== 'over') sprite(fr, X0, GROUND + y);
        else sprite(RUN[1], X0, GROUND, '#5E5D58');
        dust.forEach((p) => { g.fillStyle = p.col; g.fillRect(Math.round(p.x), Math.round(p.y), C - GAP, C - GAP); });
        if (mode === 'name') {
          let bx = 0;
          SEQ.forEach((ch, i) => {
            const rows = GL[ch], s = 2;
            rows.forEach((row, r) => { for (let c = 0; c < 5; c++) if (row[c] === '1') { g.fillStyle = flash > 0 ? '#FF4F1F' : (bar[i] ? '#F4F3EF' : '#2F2E2B'); g.fillRect(bx + c * s, 2 + r * s, s - 1 || 1, s - 1 || 1); } });
            bx += 6 * s + (i === 4 ? 8 : 0);
          });
          text(laps ? 'LAP ' + laps : 'SPELL IT', bx + 8, 15, flash > 0 ? '#FF4F1F' : '#8C8A83', 11);
        }
        text(String(score).padStart(3, '0') + '   HI ' + String(hi).padStart(3, '0'), narrow ? 0 : W, narrow ? 30 : 15, '#8C8A83', 10, narrow ? 'left' : 'right');
        if (st === 'idle') text('CLICK OR PRESS SPACE TO RUN', W / 2, GROUND - 26, '#8C8A83', 11, 'center');
        if (st === 'over') { text('GAME OVER', W / 2, GROUND - 40, '#F4F3EF', 14, 'center'); text('CLICK TO RETRY', W / 2, GROUND - 22, '#8C8A83', 10, 'center'); }
      };
      const loop = (now) => { if (!alive) return; const dt = Math.min(0.033, (now - last) / 1000); last = now; if (vis) { update(dt); draw(); } raf = requestAnimationFrame(loop); };
      cv.addEventListener('pointerdown', (e) => { e.preventDefault(); cv.focus({ preventScroll: true }); jump(); }, { signal: ac.signal });
      cv.addEventListener('keydown', (e) => { if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); jump(); } }, { signal: ac.signal });
      const go = () => { last = performance.now(); raf = requestAnimationFrame(loop); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
      return { stop: () => { alive = false; cancelAnimationFrame(raf); ac.abort(); if (io) io.disconnect(); }, jump, state: () => ({ st, score, bar: bar.slice(), obs: obs.length, near: obs.filter((o) => !o.passed).map((o) => o.x)[0] }) };
    };
  var game = null, cvRef = null, w = 0;
  function check() {
    var cv = document.getElementById('av-game-ft');
    if (!cv) return;
    if (cv !== cvRef || cv.clientWidth !== w) {
      if (game) game.stop();
      cvRef = cv; w = cv.clientWidth;
      game = w > 0 ? mk(cv, 'name') : null;
    }
  }
  setInterval(check, 700);
  window.addEventListener('resize', function () { setTimeout(check, 150); });
  check();
})();
