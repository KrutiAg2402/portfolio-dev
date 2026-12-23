// Skybound: an orthographic, depth-buffered miniature world. Models and textures are local.
(() => {
  const flight = $('#flight'), dock = $('#dock'), sky = $('#sky'), ctx = sky.getContext('2d'),
        pads = all('[data-air]');
  const {cos, sin, PI, sqrt, abs, max, min, hypot, round, floor, atan2} = Math, tau = PI * 2,
                                                                 clamp = (x, a, b) =>
                                                                     max(a, min(b, x));
  let seed = 19;
  const rand = () => ((seed = seed * 16807 % 2147483647) / 2147483647);
  function model() {
    const faces = [];
    function face(color, ...verts) {
      for (let i = 2; i < verts.length; i++)
        faces.push([parseInt(color, 16), verts[0], verts[i - 1], verts[i]])
    }
    function ring(x, y, z, r, d, n = 12, phase = 0) {
      return Array.from(
          {length: n},
          (_, i) => [x + r * cos(phase + tau * i / n), y, z + d * sin(phase + tau * i / n)])
    }
    function tube(a, b, c, cap = true) {
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length;
        face(typeof c === 'string' ? c : c[i % c.length], a[i], b[i], b[j], a[j])
      }
      if (cap) {
        const col = typeof c === 'string' ? c : c[0];
        face(col, ...b.slice().reverse());
        face(col, ...a)
      }
    }
    function tower(x, y, z, r, h, c, top = r, n = 12) {
      tube(ring(x, y, z, r, r, n), ring(x, y + h, z, top, top, n), c)
    }
    function box(x, y, z, w, h, d, c, top = 1) {
      const row = (v, f) => [
          [x - w * f / 2, v, z - d * f / 2], [x + w * f / 2, v, z - d * f / 2],
          [x + w * f / 2, v, z + d * f / 2], [x - w * f / 2, v, z + d * f / 2]];
      tube(row(y, 1), row(y + h, top), c)
    }
    function orb(x, y, z, w, h, d, c, n = 8) {
      let prev;
      for (let i = 0; i <= 6; i++) {
        let a = i * PI / 6 - PI / 2, next = ring(x, y + h * sin(a), z, w * cos(a), d * cos(a), n);
        if (i) tube(prev, next, c, false);
        prev = next
      }
    }
    return {
      faces, face, ring, tower, box, orb, tube
    }
  }
  function island(index) {
    const m = model(), {tower, box, orb, ring, tube, face} = m;
    let n = 19;
    const jitter = Array.from({length: n}, () => .93 + rand() * .13),
          surface = (r, y) =>
              ring(0, y, 0, r, r * .92, n).map(([x, y, z], i) => [x * jitter[i], y, z * jitter[i]]);
    const peak = surface(3.22, .04), rim = surface(3.3, -.26), mid = surface(2.83, -1.12),
          base = surface(1.74, -2.12), tip = surface(.24, -3.54);
    mid.forEach(v => v[1] -= rand() * .5);
    base.forEach(v => v[1] -= rand() * .73);
    tube(rim, peak, '80c47d');
    tube(mid, rim, ['624f62', '806461', '746269', '544e62']);
    tube(base, mid, ['394561', '483c56', '585373', '475270']);
    tube(tip, base, ['343b59', '36324e', '28334e']);
    for (let j = 0; j < 10; j++) {
      const x = cos(j * 2.4) * 2.35, z = sin(j * 2.4) * 2.18;
      tower(x, -2.35 - rand(), z, .04, 2.03 + rand(), j % 2 ? '485475' : '70637b', .58, 5)
    }
    // Winding path of pale flagstones and a small dock.
    for (let j = 0; j < 5; j++) box(.11 * sin(j), .05, 1 + j * .43, .84, .07, .37, 'd9b990');
    box(0, .02, 2.99, 1.28, .13, .52, 'ae7457');
    for (const x of [-.54, .54]) {
      tower(x, .08, 3, .07, .41, '593743', .07, 6);
      orb(x, .52, 3, .115, .14, .115, 'fff692')
    }
    for (let i = 0; i < 15; i++) {
      let a = (i + .2) * tau / 15;
      let x = 2.66 * cos(a), z = 2.32 * sin(a);
      if (z > 1.38 && abs(x) < 1) continue;
      let h = .75 + rand() * .96;
      if (z > 1) h *= .62;
      tower(x, .04, z, .086, h * .64, '815045', .07, 6);
      if ((i + index) % 4 === 0) {
        orb(x, h * .83, z, h * .39, h * .46, h * .39, index === 1 ? 'ffa24a' : 'ff96a2', 7);
        orb(x + .25, h * .89, z + .12, h * .27, h * .32, h * .23, index === 1 ? 'ffce62' : 'ffd1a6',
            6)
      } else
        for (let j = 0; j < 3; j++)
          tower(
              x, .1 + h * (.19 + .19 * j), z, h * (.31 - .05 * j), h * .57,
              ['196252', '24846d', '45ab7e'][j], 0, 7)
    }
    for (let i = 0; i < 40; i++) {
      let a = rand() * tau, r = 2 + rand() * .91;
      orb(cos(a) * r, .1, sin(a) * r * .89, .055, .09, .06, ['ffcf57', 'ffe8cf', 'ff9090'][i % 3],
          5)
    }
    const wood = '703947', light = 'ffde80';
    function windows(x, y, z, w, h) {
      box(x, y, z, w + .12, h + .12, .09, wood);
      box(x, y + .06, z + .06, w, h, .04, light);
      box(x, y + .06, z + .09, .045, h, .03, wood);
      box(x, y + h * .51, z + .09, w, .045, .03, wood)
    }
    function flag(x, y, z) {
      tower(x, y, z, .032, .85, 'ffe49c', .032, 6);
      face('ff4457', [x, y + .82, z], [x + .78, y + .66, z + .1], [x, y + .43, z]);
      orb(x, y + .85, z, .06, .07, .06, light)
    }
    if (index === 0) {
      // The workshop: copper roofs, timber beams, a windmill and freestanding chimney.
      box(-.22, .08, -.38, 3.2, 1.75, 2.05, 'ffe0a1');
      box(-.22, 1.74, -.38, 3.48, .16, 2.39, wood);
      box(-.22, 1.9, -.38, 3.43, 1.37, 2.4, 'e25831', .36);
      box(-.22, 3.21, -.38, 1.42, .12, .94, 'ffac42');
      for (let x of [-1.69, -.62, .24, 1.24]) box(x, .1, .67, .105, 1.69, .105, wood);
      for (let x of [-1.14, .76]) windows(x, .54, .71, .55, .71);
      box(-.16, .07, .71, .64, 1.16, .1, wood);
      box(-.16, .24, .78, .48, .91, .08, 'ad5e45');
      orb(.01, .6, .84, .06, .06, .06, light);
      box(-1.2, 2.2, -.87, .45, 1.36, .44, '9e5342');
      box(-1.2, 3.48, -.87, .6, .18, .59, '65374a');
      tower(1.36, .08, -.53, .71, 2.53, 'f8d598', .47);
      tower(1.36, 2.58, -.53, .77, 1.05, '1e9093', .06);
      flag(1.36, 3.56, -.53);
      for (let j = 0; j < 4; j++) {
        const a = j * PI / 2 + .54;
        const p = (s, t) => [1.25 + cos(a) * s - sin(a) * t, 2.34 + sin(a) * s + cos(a) * t, .47];
        face('744437', p(0, 0), p(1.43, 0), p(1.43, .34), p(.24, .16));
        face('ffeba7', p(.34, .06), p(1.36, .06), p(1.36, .27), p(.34, .11))
      }
      orb(1.25, 2.34, .51, .19, .19, .15, 'f3ac37');
    } else if (index === 1) {
      // The academy, with capped towers and a courtyard.
      box(0, .08, -.18, 2.85, 1.65, 2.34, 'e0b798');
      box(0, 1.72, -.18, 2.99, .22, 2.35, 'fbdfb4');
      box(0, .1, 1, .95, 1.32, .14, '85504e');
      orb(0, 1.39, 1.04, .47, .42, .09, '85504e');
      box(0, .1, 1.1, .72, 1.14, .04, 'b77652');
      for (const [x, y, z, r] of [
               [-1.34, 2.18, .8, .53], [1.34, 2.18, .8, .53], [-1.2, 2.53, -1, .62],
               [1.2, 2.53, -1, .62], [0, 3.14, -.17, .88]]) {
        tower(x, .09, z, r, y, 'ffe1b3', r, 8);
        tower(x, y, z, r + .08, .23, 'b17368', r + .08, 8);
        tower(x, y + .19, z, r * 1.34, r * 1.88, '3479bf', .015, 8);
        windows(x, y - .68, z + r, .2, .49);
        if (!x) flag(x, y + .14 + r * 1.88, z)
      }
    } else {
      // The arcade with a giant joystick, marquee, and lit pixel alien.
      box(0, .08, -.2, 3.25, 1.59, 2.3, '354873');
      box(0, .21, -.2, 3.38, .11, 2.43, '55ffec');
      box(0, 1.65, -.2, 3.7, .22, 2.6, 'ff638b');
      box(0, 1.85, -.2, 3.74, .15, 2.65, '57f6e4');
      box(0, 1.99, -.2, 3.49, .16, 2.35, '284470');
      box(0, .31, .99, 1.53, 1.22, .08, '102344');
      for (let x of [-1.21, 1.21]) {
        box(x, .42, 1, .5, 1.05, .09, 'fd6596');
        box(x, .65, 1.06, .34, .62, .05, '9affff')
      };
      ['0100010', '0011100', '0111110', '1101011', '1111111', '1010101'].forEach(
          (line, j) => [...line].forEach((v, k) => {
            if (+v) box((k - 3) * .155, 1.29 - j * .145, 1.05, .151, .14, .04, '9ffff7')
          }));
      tower(-.78, 2.13, -.25, .6, .24, '122448');
      tower(-.78, 2.36, -.25, .15, .94, 'cad5f3');
      orb(-.78, 3.33, -.25, .56, .56, .56, 'ff3558', 12);
      for (let j = 0; j < 2; j++) {
        tower(.55 + j * .61, 2.13, .12 - j * .55, .37, .21, '143045');
        tower(.55 + j * .61, 2.33, .12 - j * .55, .31, .18, j ? 'fddc4d' : 'ff647d')
      }
    }
    return m.faces
  }
  function blimp(gold) {
    let {faces, orb, box, tube, ring, face} = model();
    const c = gold ? 'f8b523' : 'ff5836';
    for (let i = 0; i < 14; i++) {
      const slice = k =>
          ring(0, 0, 0, 1, 1, 14)
              .map(
                  ([y, _, z]) =>
                      [1.37 * sin(PI * (k / 14 - .5)), .37 + .7 * y * cos(PI * (k / 14 - .5)),
                       z * .72 * cos(PI * (k / 14 - .5))]);
      tube(slice(i), slice(i + 1), [2, 5, 6, 7, 8, 11].includes(i) ? 'fff1b3' : c, false)
    }
    box(-.1, -.97, 0, 1.07, .46, .49, '854334', 1.2);
    box(-.1, -.56, 0, 1.32, .1, .64, 'ffbc59');
    for (const x of [-.52, .28])
      for (const z of [-.19, .19]) box(x, -.57, z, .045, .61, .045, '342638');
    for (let x of [-.47, -.13, .21])
      for (let z of [-.28, .28]) box(x, -.78, z, .17, .14, .08, '80fffa');
    box(-1.18, .37, 0, .53, .79, .09, c, .4);
    box(-1.21, .36, 0, .54, .095, 1.35, c);
    orb(1.32, .37, 0, .15, .17, .17, 'ffc046');
    return faces
  }
  // Software triangle rasterization keeps this playable without WebGL or remote libraries.
  const meshes = [island(0), island(1), island(2), blimp(false), blimp(true)];
  const cache = new Map();
  function sprite(id, angle) {
    const div = id < 3 ? 24 : 32, step = ((round(angle / tau * div) % div) + div) % div,
          key = id * 100 + step;
    if (cache.has(key)) return cache.get(key);
    angle = tau * step / div;
    const w = id < 3 ? 496 : 172, size = id < 3 ? 10.6 : 3.8, scale = w / size, ca = cos(angle),
          sa = sin(angle), out = document.createElement('canvas');
    out.width = out.height = w;
    const g = out.getContext('2d'), pixels = g.createImageData(w, w), buf = pixels.data,
          depth = new Float32Array(w * w);
    depth.fill(-99);
    function proj([x, y, z]) {
      const a = x * ca - z * sa, b = x * sa + z * ca;
      return [w / 2 + scale * a, w / 2 + scale * (.55 * b - .835 * y), .835 * b + .55 * y]
    }
    for (const [color, v1, v2, v3] of meshes[id]) {
      const [x, y, z] = proj(v1), [bx, by, bz] = proj(v2), [cx, cy, cz] = proj(v3), u = bx - x,
                   v = by - y, p = cx - x, q = cy - y, det = u * q - v * p;
      if (abs(det) < .0001) continue;
      const l = clamp(floor(min(x, bx, cx)), 0, w - 1), r = clamp(round(max(x, bx, cx)), 0, w - 1),
            t = clamp(floor(min(y, by, cy)), 0, w - 1), b = clamp(round(max(y, by, cy)), 0, w - 1);
      let nx = (v * (cz - z) - q * (bz - z)) * scale / det,
          ny = (p * (bz - z) - u * (cz - z)) * scale / det;
      const shade = clamp(.8 + (-.46 * nx - .85 * ny + .36) / hypot(nx, ny, 1) * .41, .55, 1.18);
      const R = (color >> 16) * shade, G = (color >> 8 & 255) * shade,
            B = (color & 255) * shade + (1 - shade) * 42;
      for (let j = t; j <= b; j++)
        for (let i = l; i <= r; i++) {
          const a = ((i + .5 - x) * q - (j + .5 - y) * p) / det;
          if (a < -.001 || a > 1.001) continue;
          const d = ((j + .5 - y) * u - (i + .5 - x) * v) / det;
          if (d < -.001 || a + d > 1.001) continue;
          let h = j * w + i, Z = z + a * (bz - z) + d * (cz - z);
          if (Z < depth[h]) continue;
          depth[h] = Z;
          h *= 4;
          buf[h] = R;
          buf[h + 1] = G;
          buf[h + 2] = B;
          buf[h + 3] = 255
        }
    }
    g.putImageData(pixels, 0, 0);
    if (cache.size > 36) cache.delete(cache.keys().next().value);
    cache.set(key, out);
    return out
  }
  const hubs = [0, 1, 2].map((i) => {
    const a = (i === 0 ? -PI / 2 : i === 1 ? 5 * PI / 6 : PI / 6);
    return {
      x: 8 * cos(a), z: 8 * sin(a), i, key: pins[i].dataset.pin
    }
  });
  const stars =
            hubs.flatMap(h => [.29, .51, .75].map(t => ({x: h.x * t, z: h.z * t, done: false}))),
        points = Array.from({length: 110}, () => [rand(), rand(), rand()]);
  let collected = 0;
  let W = 1, H = 1, R = 1, S = 1, D = 1, midX, midY, cam = 0, yaw = 0, zoom = 1, zoomGoal = 1,
      now = 0, last = 0, raf = 0, startFrom = null, lastDock = null, landing = -1, target = null,
      dx = 0, dz = 0, ax = 0, az = 0, heading = -.1, trail = [], spark = [], keys = new Set(),
      pause = false, toastTime = 0;
  const shipPos = {x: 0, z: 0};
  function resize() {
    W = flight.clientWidth;
    H = flight.clientHeight;
    R = min(2, devicePixelRatio || 1);
    if (!W || !H) return;
    sky.width = round(W * R);
    sky.height = round(H * R);
    ctx.setTransform(R, 0, 0, R, 0, 0)
  }
  function projection() {
    const short = H < 581, tall = W < 851 && !short,
          top = short ? 48 :
        tall          ? 123 :
                        82,
          foot = short ? 52 :
        W < 651        ? 130 :
                         89,
          avail = max(190, H - top - foot);
    let unit = min(W / 22.4, avail / 17.9);
    const stretch = clamp(avail / unit / 17.9, 1, 1.9);
    D = unit * .79 * stretch * zoom;
    S = unit * zoom;
    const a = cos(cam), b = sin(cam);
    midX = W / 2 - (shipPos.x * a - shipPos.z * b) * S * (zoom - 1) / zoom;
    midY = top + avail * .5 + 2 * D + .22 * S -
        (shipPos.x * b + shipPos.z * a) * D * (zoom - 1) / zoom;
    const sy = midY + (shipPos.x * b + shipPos.z * a) * D;
    midY -= max(0, sy - (H - foot - .9 * unit))
  }
  function project(p) {
    return [
      midX + (p.x * cos(cam) - p.z * sin(cam)) * S, midY + (p.z * cos(cam) + p.x * sin(cam)) * D
    ]
  }
  function plane(x, y) {
    const a = (x - midX) / S, b = (y - midY) / D;
    return {
      x: clamp(a * cos(cam) + b * sin(cam), -10, 10), z: clamp(b * cos(cam) - a * sin(cam), -10, 10)
    }
  }
  function message(s, duration = 2.4) {
    $('#toastSky').textContent = s;
    $('#toastSky').hidden = false;
    toastTime = duration
  }
  function sync() {
    const f = $('#fx');
    f.innerHTML = $('#audio').innerHTML;
    f.setAttribute('aria-pressed', String(sound));
    $('#coins').textContent = '★ ' + collected + ' / 9';
    $('#ports').textContent = visited.size + ' / 3 islands';
    $('#progress').textContent = visited.size + ' / 3 islands';
    if (visited.size === 3) {
      $('#guide').textContent = '★ Bonus game';
      $('#guide').dataset.open = 'play'
    }
    pads.forEach((p, i) => {
      let done = visited.has(hubs[i].key);
      p.classList.toggle('done', done);
      p.querySelector('b').textContent = done ? '✓' : '◆';
      pins[i].classList.toggle('visited', done)
    })
  }
  function thaw() {
    pause = false;
    last = 0;
    keys.clear();
    if (flight.open && !raf) raf = requestAnimationFrame(loop)
  }
  function freeze() {
    pause = true;
    cancelAnimationFrame(raf);
    raf = 0;
    keys.clear()
  }
  function leave() {
    freeze();
    if (dock.open) dock.close();
    flight.close();
    startFrom?.focus({preventScroll: true})
  }
  function dialog(name, sub, body, buttons) {
    freeze();
    $('#dockBody').innerHTML = `<div class="mono">${sub}</div><h2 id="dockName">${name}</h2>${
        body}<div class="flightactions">${buttons}</div>`;
    if (!dock.open) dock.showModal();
    $('#dismissDock').focus({preventScroll: true});
    dock.scrollTop = 0
  }
  function away() {
    target = null;
    dx = dz = 0;
    dock.close()
  }
  const resume = '<button class="btn primary" id="resumeFlight" type="button">Keep flying</button>';
  function tools(help) {
    dialog(
        help ? 'Flight school' : 'Flight paused', 'Skybound · Flight deck',
        `<p>Follow the gold stars to three islands. Visit all three for a bonus game. Collect all nine stars to turn your airship gold.</p><ul><li>Tap an island for autopilot, or tap the sky to fly freely.</li><li>Use WASD or the arrow keys to steer. Hold Shift for a speed boost.</li><li>Use ↶ and ↷ to orbit the islands. Zoom follows your airship.</li></ul>`,
        resume + '<button class="btn" id="homeBase" type="button">Recenter</button>');
    $('#resumeFlight').onclick = away;
    $('#homeBase').onclick = () => {
      shipPos.x = shipPos.z = cam = yaw = 0;
      zoom = zoomGoal = 1;
      landing = -1;
      trail = [];
      $('#zoomCam').setAttribute('aria-pressed', 'false');
      away()
    }
  }
  function land(i) {
    const h = hubs[i];
    landing = i;
    target = null;
    dx = dz = 0;
    const [area, title, copy, label] = stops[h.key];
    visited.add(h.key);
    fly(pins[i]);
    sync();
    tone(784, .24);
    const spotlight = i === 0 ?
        '<ul><li>Software Developer · Aug 2022 – Jan 2024</li><li>Intern · Jun – Jul 2022</li></ul>' :
        i === 1 ?
        '<ul><li>B.Tech in Information Technology · 2018–22</li><li>Three consecutive merit scholarships</li></ul>' :
        `<div class="gamesList">${
            projects
                .map(
                    (p, k) =>
                        `<button type="button" data-work="${k}" aria-haspopup="dialog"><img src="${
                            all('.card img')[k].src}" alt="">${p[0]} ↗</button>`)
                .join('')}</div>`;
    dialog(
        title, area + ' · ' + visited.size + ' / 3', `<p>${copy}</p>${spotlight}`,
        resume + `<button class="btn" id="readSection" type="button">${label} ↓</button>`);
    $('#resumeFlight').onclick = away;
    $('#readSection').onclick = () => {
      leave();
      if (i === 2) $('[data-filter=all]').click();
      const to = $('#' + h.key);
      to.tabIndex = -1;
      to.focus({preventScroll: true});
      to.scrollIntoView()
    };
    all('[data-work]').forEach(btn => btn.onclick = () => overlay(btn, btn.dataset.work));
    if (visited.size === 3) {
      $('#dockBody')
          .insertAdjacentHTML(
              'beforeend',
              '<button type="button" aria-haspopup="dialog" id="bonusLaunch" class="exitlink">★ All islands visited · Play Sky Sprint →</button>');
      $('#bonusLaunch').onclick = () => overlay($('#bonusLaunch'), 'play')
    }
  }
  function overlay(origin, id) {
    freeze();
    trigger = origin;
    openPanel(id)
  }
  panel.addEventListener('close', () => {
    if (!panel.open && flight.open && !dock.open) thaw()
  });
  dock.addEventListener('close', () => {
    if (!dock.open && flight.open) thaw()
  });
  $('#dismissDock').onclick = away;
  dock.addEventListener('cancel', () => {
    target = null;
    dx = dz = 0
  });
  flight.addEventListener('cancel', e => {
    e.preventDefault();
    leave()
  });
  function route(i) {
    if (landing === i && !stars.slice(i * 3, i * 3 + 3).some(s => !s.done)) {
      land(i);
      return
    }
    const h = hubs[i];
    const path = stars.slice(i * 3, i * 3 + 3).filter(s => !s.done);
    target = {...h, way: path};
    launchTone(i);
    keys.clear();
    if (zoomGoal > 1) toggleZoom();
    message('Flying to ' + stops[h.key][0].toLowerCase() + '…', 1.15)
  }
  function launchTone(i) {
    tone([523, 659, 784][i], .14)
  }
  function toggleZoom() {
    zoomGoal = zoomGoal === 1 ? 1.6 : 1;
    $('#zoomCam').setAttribute('aria-pressed', String(zoomGoal > 1))
  }
  pads.forEach((b, i) => b.onclick = () => route(i));
  $('#leave').onclick = leave;
  $('#hold').onclick = () => tools(false);
  $('#controls').onclick = () => tools(true);
  $('#fx').onclick = () => {
    $('#audio').click();
    sync()
  };
  $('#avCV').onclick = () => overlay($('#avCV'), 'resume');
  $('#cw').onclick = () => {
    yaw += tau / 3;
    tone(390)
  };
  $('#ccw').onclick = () => {
    yaw -= tau / 3;
    tone(390)
  };
  $('#zoomCam').onclick = toggleZoom;
  $('#skyTime').onclick = () => {
    const sunset = flight.classList.toggle('sun');
    $('#skyTime').setAttribute('aria-pressed', String(sunset));
    $('#skyTime').textContent = sunset ? 'Night' : 'Sunset';
    tone(640)
  };
  function begin(btn) {
    startFrom = btn;
    flight.showModal();
    flight.focus({preventScroll: true});
    sync();
    resize();
    thaw();
    tone(520);
    draw()
  }
  all('[data-takeoff]').forEach(b => b.onclick = () => begin(b));
  window.addEventListener('resize', () => {
    if (flight.open) {
      resize();
      draw()
    }
  });
  function touch(e) {
    if (pause) return;
    const r = sky.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    for (const h of hubs) {
      const [u, v] = project(h);
      if (hypot(x - u, (y - v + .33 * S) * .84) < 3.08 * S) {
        route(h.i);
        return
      }
    }
    target = plane(x, y);
    tone(380, .05)
  }
  sky.addEventListener('click', touch);
  const steering = [
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftRight',
    'ShiftLeft'
  ];
  flight.addEventListener('keydown', e => {
    if (pause || e.ctrlKey || e.metaKey || e.altKey || !steering.includes(e.code)) return;
    e.preventDefault();
    keys.add(e.code);
    if (!e.code.startsWith('Shift')) target = null
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && flight.open && !pause) tools(false)
  });
  function trap(box, e) {
    if (e.key !== 'Tab') return;
    const a =
        Array.from(box.querySelectorAll('button,a[href]')).filter(b => b.getClientRects().length);
    if (e.shiftKey && document.activeElement === a[0]) {
      e.preventDefault();
      a.at(-1).focus()
    } else if (!e.shiftKey && document.activeElement === a.at(-1)) {
      e.preventDefault();
      a[0].focus()
    }
  }
  for (const d of [flight, dock]) d.addEventListener('keydown', e => trap(d, e));
  function step(dt) {
    now += dt;
    toastTime -= dt;
    if (toastTime < 0) $('#toastSky').hidden = true;
    cam += (yaw - cam) * (motion.matches ? 1 : 1 - Math.exp(-dt * 7));
    if (abs(cam - yaw) < .003) cam = yaw;
    zoom += (zoomGoal - zoom) * (motion.matches ? 1 : 1 - Math.exp(-dt * 6));
    const key = (a, b) => +(keys.has(a) || keys.has(b)),
          x = key('ArrowRight', 'KeyD') - key('ArrowLeft', 'KeyA'),
          z = key('ArrowDown', 'KeyS') - key('ArrowUp', 'KeyW'),
          speed = key('ShiftLeft', 'ShiftRight') ? 11 : 6.4;
    if (target) {
      let dest = target.way?.[0] || target, tx = dest.x - shipPos.x, tz = dest.z - shipPos.z,
          len = hypot(tx, tz);
      if (len < .28) {
        if (target.way?.length)
          target.way.shift();
        else {
          target = null;
          dx = dz = 0
        }
      } else {
        const n = min(8, len / dt) / len;
        dx = tx * n;
        dz = tz * n
      }
    } else {
      const speedNorm = speed / max(1, hypot(x, z));
      ax = (x * cos(cam) + z * sin(cam)) * speedNorm;
      az = (z * cos(cam) - x * sin(cam)) * speedNorm;
      dx += (ax - dx) * min(1, dt * 9);
      dz += (az - dz) * min(1, dt * 9)
    }
    shipPos.x = clamp(shipPos.x + dx * dt, -10, 10);
    shipPos.z = clamp(shipPos.z + dz * dt, -9, 9);
    const radius = hypot(shipPos.x, shipPos.z);
    if (radius > 8.5) {
      shipPos.x *= 8.5 / radius;
      shipPos.z *= 8.5 / radius;
      if (target && target.i === undefined) target = null
    }
    const mag = hypot(dx, dz);
    if (mag > .35) {
      heading = atan2(dz, dx);
      if (!motion.matches) trail.unshift({...shipPos, life: .54})
    }
    trail = trail.filter(p => (p.life -= dt) > 0);
    spark = spark.filter(p => (p.life -= dt) > 0);
    for (const s of stars) {
      if (s.done || hypot(shipPos.x - s.x, shipPos.z - s.z) > .85) continue;
      s.done = true;
      collected++;
      tone(500 + collected * 59, .18);
      if (collected === 9) message('★ Golden airship unlocked!', 4);
      sync();
      if (!motion.matches)
        for (let n = 0; n < 15; n++) spark.push({...s, angle: rand() * tau, life: .7})
    }
    if (landing !== -1 && hypot(shipPos.x - hubs[landing].x, shipPos.z - hubs[landing].z) > 2.55)
      landing = -1;
    for (const h of hubs) {
      if (landing !== h.i && hypot(shipPos.x - h.x, shipPos.z - h.z) < 1.48 &&
          (!target || target.i === undefined || target.i === h.i)) {
        land(h.i);
        break
      }
    }
  }
  function polygon(x, y, r, n, inner, fill) {
    ctx.beginPath();
    for (let i = 0; i < 2 * n; i++) {
      const a = i * PI / n - PI / 2, c = i % 2 ? inner : r;
      ctx.lineTo(x + cos(a) * c, y + sin(a) * c)
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill()
  }
  function circle(x, y, r, c) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, tau);
    ctx.fillStyle = c;
    ctx.fill()
  }
  function draw() {
    if (!W || !H) return;
    projection();
    ctx.clearRect(0, 0, W, H);
    const clock = motion.matches ? 0 : now;
    flight.style.setProperty('--drift', (-shipPos.x * 1.2) + 'px');
    flight.style.setProperty('--rise', (-shipPos.z * 1.2) + 'px');
    for (const [x, y, q] of points) {
      ctx.globalAlpha = .33 + .24 * sin(clock + q * 50);
      circle(x * W, y * H, 1.45 * q + .35, '#fff5c5')
    }
    ctx.globalAlpha = 1;
    for (const h of hubs) {
      const [x, y] = project(h), q = S * 10.6, up = y < midY - .1 * D;
      const im = sprite(h.i, cam + .35);
      ctx.drawImage(im, x - q / 2, y - q / 2, q, q);
      const pad = pads[h.i];
      const top = H < 581 ? 60 :
          W < 851         ? 141 :
                            101,
            bot = H -
          (H < 581     ? 71 :
               W < 651 ? 149 :
                         110),
            half = pad.offsetWidth / 2 + 7;
      pad.style.left = clamp(x, half, W - half) + 'px';
      pad.style.top = clamp(y + (up ? -4.18 : 2.87) * S, top, bot) + 'px';
      pad.classList.toggle('bound', target?.i === h.i)
    }
    for (const s of stars) {
      if (s.done) continue;
      const [x, y] = project(s), r = clamp(S * .26, 6, 14), v = y + sin(clock * 2 + s.z) * 2;
      ctx.shadowBlur = 14;
      ctx.shadowColor = '#ffd75d';
      polygon(x, v, r, 5, r * .55, '#ffbb45');
      ctx.shadowBlur = 0;
      polygon(x, v - 1.5, r * .84, 5, r * .42, '#fff39a')
    }
    if (target && target.i === undefined) {
      const [x, y] = project(target);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#bcffed';
      ctx.beginPath();
      ctx.arc(x, y, 9 + 2 * sin(clock * 5), 0, tau);
      ctx.stroke()
    }
    for (const p of trail) {
      const [x, y] = project(p);
      ctx.globalAlpha = p.life * .7;
      circle(x, y, p.life * S * .3, '#e2fbff')
    }
    for (const p of spark) {
      const [x, y] = project(p), r = (.7 - p.life) * 2.2 * S;
      ctx.globalAlpha = p.life;
      polygon(x + cos(p.angle) * r, y + sin(p.angle) * r, 5, 4, 2, '#ffd174')
    }
    ctx.globalAlpha = 1;
    const [x, y] = project(shipPos), size = max(57, S * 3.8);
    ctx.save();
    ctx.shadowColor = '#050b2980';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 9;
    ctx.drawImage(
        sprite(collected === 9 ? 4 : 3, heading + cam), x - size / 2,
        y - size / 2 + sin(clock * 2.5) * S * .065, size, size);
    ctx.restore()
  }
  function loop(t) {
    raf = 0;
    if (!flight.open || pause) return;
    let dt = last ? clamp((t - last) * .001, .001, .06) : .016;
    last = t;
    step(dt);
    draw();
    if (!pause) raf = requestAnimationFrame(loop)
  }
})();
