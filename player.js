/* annie.rocks — record-player bar pinned to the bottom of the page */
(function () {
  if (window.__avPlayer) return; window.__avPlayer = true;
  var G = ['Folk & Americana', 'Indie & Alt Rock', 'Dream Pop & New Wave', 'Psych & Groove', 'Soul, Funk & R&B', 'Jazz', 'Reggae & Dub', 'Electronic & Downtempo', 'African', 'Global & Latin'];
  var COLORS = ['#FF4F1F', '#8A8578', '#E8A07A', '#C9C1AE', '#FFB599', '#B85A3A', '#FF4F1F', '#E8A07A', '#FFB599', '#C9C1AE'];

  var css = document.createElement('style');
  css.textContent = [
    '.avp{position:fixed;left:0;right:0;bottom:0;z-index:100;background:#111111;color:#F4F3EF;font-family:"Inter Tight",system-ui,sans-serif;border-top:1px solid #2A2A28;box-shadow:0 -8px 24px rgba(17,17,17,.18)}',
    '.avp *{box-sizing:border-box}',
    '.avp-in{max-width:1440px;margin:0 auto;padding:10px 24px;display:flex;align-items:center;gap:18px}',
    '.avp canvas{flex:none;width:105px;height:72px;image-rendering:pixelated;image-rendering:crisp-edges;display:block}',
    '.avp-now{display:flex;flex-direction:column;gap:2px;min-width:0;flex:0 1 240px}',
    '.avp-st{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;letter-spacing:.08em;color:#FF4F1F}',
    '.avp-t{font-size:18px;font-weight:600;letter-spacing:-.02em;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.avp-a{font-size:14px;color:#B9B7B0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.avp-play{flex:none;min-height:44px;padding:0 20px;border-radius:999px;border:0;background:#FF4F1F;color:#111111;font:500 15px "Inter Tight",sans-serif;cursor:pointer}',
    '.avp-play:hover{background:#F4F3EF}',
    '.avp-recs{flex:1 1 auto;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;scrollbar-color:#3D3B36 transparent;padding:4px 2px}',
    '.avp-rec{flex:none;width:48px;height:48px;padding:0;border-radius:5px;border:2px solid transparent;background:#2A2A28;overflow:hidden;cursor:pointer}',
    '.avp-rec.on{border-color:#FF4F1F}',
    '.avp-rec img{width:100%;height:100%;object-fit:cover;display:block}',
    '.avp-link{flex:none;color:#F4F3EF;text-decoration:none;font-size:15px;white-space:nowrap;border:1px solid #F4F3EF;border-radius:999px;min-height:44px;display:inline-flex;align-items:center;padding:0 18px}',
    '.avp-link:hover{background:#F4F3EF;color:#111111}',
    '.avp-sp{position:absolute;left:0;bottom:100%;width:300px;height:80px;opacity:0;pointer-events:none;overflow:hidden}',
    '.avp button:focus-visible,.avp a:focus-visible{outline:2px solid #FF4F1F;outline-offset:2px}',
    '@media (max-width:900px){.avp-recs{display:none}.avp-in{gap:12px;padding:8px 14px}.avp canvas{width:76px;height:52px}.avp-now{flex:1 1 auto}.avp-link{padding:0 14px}.avp-link .avp-long{display:none}}',
    '@media (max-width:420px){.avp-t{font-size:16px}.avp-play{padding:0 16px}}',
    '.avp{transition:transform .35s ease}',
    '.avp.avp-off{transform:translateY(115%);pointer-events:none}',
    '.avp-min{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid #3D3B36;background:transparent;color:#F4F3EF;font:500 18px/1 "Inter Tight",sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.avp-min:hover{background:#F4F3EF;color:#111111}',
    '.avp-mini{position:fixed;left:20px;bottom:20px;z-index:100;width:60px;height:60px;padding:0;border-radius:50%;border:2px solid #111111;cursor:pointer;background:radial-gradient(circle,#FF4F1F 0 7px,#111111 7.5px 9px,#FF4F1F 9.5px 15px,#111111 15.5px) ;box-shadow:3px 3px 0 #111111;transition:transform .2s,opacity .3s}',
    '.avp-mini::after{content:"";position:absolute;left:50%;top:6px;width:2px;height:10px;margin-left:-1px;background:#3D3B36;border-radius:1px}',
    '.avp-mini.spin{animation:avp-spin 1.8s linear infinite}',
    '.avp-mini[hidden]{display:none}',
    '.avp-mini:focus-visible{outline:2px solid #FF4F1F;outline-offset:3px}',
    '@keyframes avp-spin{to{transform:rotate(360deg)}}',
    '@media (prefers-reduced-motion:reduce){.avp-mini.spin{animation:none}.avp{transition:none}}'
  ].join('\n');
  document.head.appendChild(css);

  var bar = document.createElement('section');
  bar.className = 'avp'; bar.setAttribute('aria-label', 'Record player');
  bar.innerHTML = '<div class="avp-in"><canvas width="128" height="88" role="img" aria-label="Pixel record player"></canvas>' +
    '<div class="avp-now"><span class="avp-st">PICK A RECORD</span><span class="avp-t">—</span><span class="avp-a"></span></div>' +
    '<button type="button" class="avp-play" aria-pressed="false">▶ Play</button>' +
    '<div class="avp-recs" role="list" aria-label="Records"></div>' +
    '<a class="avp-link" href="/listening/"><span class="avp-long">The Listening Room&nbsp;</span>→</a>' +
    '<button type="button" class="avp-min" aria-label="Hide the record player" title="Hide">▾</button></div>' +
    '<div class="avp-sp" aria-hidden="true"><div id="avp-embed"></div></div>';
  document.body.appendChild(bar);
  var mini = document.createElement('button');
  mini.type = 'button'; mini.className = 'avp-mini'; mini.setAttribute('aria-label', 'Show the record player'); mini.title = 'Records';
  document.body.appendChild(mini);
  var off = false;
  try { off = localStorage.getItem('avp-off') === '1'; } catch (e) {}
  var pad = function () { document.body.style.paddingBottom = off ? '0px' : bar.offsetHeight + 'px'; };
  function setOff(v) {
    off = v; bar.classList.toggle('avp-off', off); mini.hidden = !off;
    bar.setAttribute('aria-hidden', off ? 'true' : 'false');
    try { localStorage.setItem('avp-off', off ? '1' : '0'); } catch (e) {}
    pad();
  }
  setOff(off);
  bar.querySelector('.avp-min').addEventListener('click', function () { setOff(true); mini.focus(); });
  mini.addEventListener('click', function () { setOff(false); });
  window.addEventListener('resize', pad);

  var cv = bar.querySelector('canvas'), stEl = bar.querySelector('.avp-st'), tEl = bar.querySelector('.avp-t'), aEl = bar.querySelector('.avp-a');
  var playBtn = bar.querySelector('.avp-play'), list = bar.querySelector('.avp-recs');
  var recs = [], cur = 0;
  var T = { playing: false, angle: 0, speed: 0, arm: 0, elapsed: 0, dropped: false, color: '#FF4F1F' };
  var S = { ctl: null, uri: null, quiet: 0 };

  function uriOf(r) { return /^[A-Za-z0-9]{10,30}$/.test(String(r.spotify || '')) ? 'spotify:album:' + r.spotify : null; }
  function show() {
    var r = recs[cur]; if (!r) return;
    tEl.textContent = r.album || ''; aEl.textContent = r.artist || '';
    stEl.textContent = T.playing ? 'NOW SPINNING' : 'PICK A RECORD';
    playBtn.textContent = T.playing ? '❚❚ Pause' : '▶ Play';
    playBtn.setAttribute('aria-pressed', T.playing ? 'true' : 'false');
    mini.classList.toggle('spin', !!T.playing);
    var gi = Math.max(0, G.indexOf(r.genre)); T.color = COLORS[gi % COLORS.length];
    [].forEach.call(list.children, function (b, i) { b.classList.toggle('on', i === cur); b.setAttribute('aria-pressed', i === cur ? 'true' : 'false'); });
  }
  function load(play) {
    var r = recs[cur], u = r && uriOf(r); if (!S.ctl || !u) return;
    S.quiet = performance.now() + 2500;
    if (S.uri !== u) { S.uri = u; S.ctl.loadUri(u); if (play) setTimeout(function () { S.ctl.play(); }, 700); }
    else if (play) { S.ctl.resume ? S.ctl.resume() : S.ctl.play(); }
  }
  function setPlay(on, fromPlayer) {
    T.playing = on; if (!on) T.dropped = false;
    if (!fromPlayer) { if (on) load(true); else if (S.ctl) { S.quiet = performance.now() + 1500; S.ctl.pause(); } }
    show();
  }
  playBtn.addEventListener('click', function () { setPlay(!T.playing); });

  fetch('/listening/data/collection.json').then(function (r) { return r.json(); }).then(function (j) {
    recs = (j.rows || []).filter(function (r) { return r.status === 'owned' && uriOf(r); })
      .sort(function (a, b) { return String(a.artist).localeCompare(String(b.artist)); });
    recs.forEach(function (r, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'avp-rec'; b.setAttribute('role', 'listitem');
      b.setAttribute('aria-label', 'Play ' + r.album + ' by ' + r.artist);
      if (/^[A-Za-z0-9_-]+$/.test(String(r.photo || ''))) { var im = document.createElement('img'); im.src = '/listening/img/' + r.photo + '.jpg'; im.alt = ''; im.loading = 'lazy'; b.appendChild(im); }
      b.addEventListener('click', function () {
        if (i === cur && T.playing) return;
        cur = i; T.dropped = false; T.elapsed = 0; if (T.playing) T.arm = Math.min(T.arm, 0.4);
        S.uri = S.uri === uriOf(r) ? S.uri : S.uri; setPlay(true);
      });
      list.appendChild(b);
    });
    cur = Math.floor(Math.random() * Math.max(1, recs.length));
    show(); boot();
  }).catch(function () { tEl.textContent = 'Records couldn’t load'; });

  function boot() {
    window.onSpotifyIframeApiReady = function (API) {
      var r = recs[cur], u = r && uriOf(r); if (!u) return;
      S.uri = u;
      API.createController(document.getElementById('avp-embed'), { uri: u, width: 300, height: 80 }, function (ctl) {
        S.ctl = ctl;
        ctl.addListener('playback_update', function (e) {
          var d = e.data || {};
          if (typeof d.position === 'number' && T.playing) T.elapsed = d.position;
          if (performance.now() < S.quiet) return;
          if (!d.isPaused && !T.playing) setPlay(true, true);
          else if (d.isPaused && T.playing && T.dropped) setPlay(false, true);
        });
        if (T.playing) load(true);
      });
    };
    var s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; document.body.appendChild(s);
  }

  // Pixel turntable (same drawing as the Listening Room)
  var hex = function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
  var P = { bg: hex('#111111'), plinth: hex('#2A2A28'), top: hex('#5E5D58'), dark: hex('#0B0B0A'), rim: hex('#8A8578'), rim2: hex('#C9C1AE'), vin: hex('#161616'), groove: hex('#232322'), sheen: hex('#4A4843'), notch: hex('#33322F'), arm: hex('#C9C1AE'), hot: hex('#FF4F1F'), led0: hex('#3D3B36'), cream: hex('#F4F3EF') };
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var CX = 48, CY = 46, PX = 104, PY = 18, LEN = 48, AR = 1.44, last = 0;
  var ctx = cv.getContext('2d'), img = ctx.createImageData(128, 88);
  function frame(ts) {
    requestAnimationFrame(frame);
    var dt = Math.min(64, last ? ts - last : 16); last = ts;
    if (document.hidden) return;
    var W = 128, H = 88, D = img.data, L1 = hex(T.color), L2 = P.cream;
    T.speed += ((T.playing ? 1 : 0) - T.speed) * Math.min(1, dt / 500);
    if (!reduce) T.angle = (T.angle + T.speed * dt * 0.00349) % (Math.PI * 2);
    var armTarget = T.playing && T.speed > 0.6 ? 1 : 0;
    T.arm += Math.sign(armTarget - T.arm) * Math.min(Math.abs(armTarget - T.arm), dt / 900);
    if (T.playing && T.arm >= 1 && !T.dropped) T.dropped = true;
    function set(x, y, c) { if (x < 0 || y < 0 || x >= W || y >= H) return; var i = ((y | 0) * W + (x | 0)) * 4; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = 255; }
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var c = P.bg;
      var inPl = x >= 4 && x <= 123 && y >= 8 && y <= 83 && !((x === 4 || x === 123) && (y === 8 || y === 83));
      if (inPl) c = y === 8 || y === 9 ? P.top : y >= 81 ? P.dark : P.plinth;
      var dx = x + 0.5 - CX, dy = y + 0.5 - CY, d = Math.sqrt(dx * dx + dy * dy);
      if (d < 35.5) {
        var a = Math.atan2(dy, dx);
        if (d >= 33.5) c = (a > -2.6 && a < -0.6) ? P.rim2 : P.rim;
        else if (d >= 11.5) {
          c = Math.floor(d) % 3 === 0 ? P.groove : P.vin;
          if (d > 15 && Math.abs(a + 2.3) < 0.22) c = P.sheen;
          var rel = (a - T.angle) % (Math.PI * 2); if (rel < 0) rel += Math.PI * 2;
          if (d > 19 && d < 30 && rel < 0.16) c = P.notch;
        } else if (d >= 10.5) c = P.dark;
        else if (d >= 1.6) { var r2 = a - T.angle; c = Math.sin(r2) > 0 ? L1 : L2; }
        else c = P.rim2;
      }
      set(x, y, c);
    }
    for (var x2 = 24; x2 < 26; x2++) for (var y2 = 73; y2 < 75; y2++) set(x2, y2, T.playing ? P.hot : P.led0);
    var t = ts / 1000;
    for (var b = 0; b < 6; b++) {
      var h = T.dropped ? 2 + Math.round(5 * Math.abs(Math.sin(t * (3 + b * 1.7) + b * 2.1)) * (0.6 + 0.4 * Math.sin(t * 1.3 + b))) : 1;
      for (var k = 0; k < h; k++) for (var w = 0; w < 2; w++) set(94 + b * 4 + w, 78 - k, k > 4 ? P.hot : P.rim2);
    }
    var prog = Math.min(1, T.elapsed / (20 * 60 * 1000)), play = 2.2 + 0.15 * prog, th = AR + T.arm * (play - AR);
    var lift = T.playing && !T.dropped ? 1 : 0;
    for (var s = -8; s <= LEN; s += 0.5) {
      var ax = PX + Math.cos(th) * s, ay = PY + Math.sin(th) * s - (s > 0 ? lift * (s / LEN) : 0);
      if (s < -2) { for (var u = -1; u <= 1; u++) for (var v = -1; v <= 1; v++) set(ax + u, ay + v, P.rim); }
      else if (s > LEN - 6) { for (var u2 = 0; u2 <= 2; u2++) for (var v2 = 0; v2 <= 1; v2++) set(ax + u2 - 1, ay + v2, P.hot); }
      else { set(ax, ay, P.arm); set(ax + 1, ay, P.arm); }
    }
    for (var py = -4; py <= 4; py++) for (var px = -4; px <= 4; px++) { var rr = Math.sqrt(px * px + py * py); if (rr <= 4.2) set(PX + px, PY + py, rr <= 2 ? P.rim2 : P.top); }
    if (T.playing && T.dropped && !T.posFromSpotify) T.elapsed += dt;
    ctx.putImageData(img, 0, 0);
  }
  requestAnimationFrame(frame);
})();
