const $ = s => document.querySelector(s), all = s => Array.from(document.querySelectorAll(s));
// Original pixel sprites, using a shared palette for the header and game.
const colors = {
  a: '#63f5c1',
  b: '#27ab91',
  c: '#bdffe2',
  r: '#ff5765',
  d: '#bc294b',
  w: '#fff4ec',
  g: '#ffcc4b',
  o: '#e78c29',
  y: '#fff398',
  n: '#0a192d',
  k: '#426282',
  s: '#92a8c5'
};
const sprites = {
  ship: [
    '....gggggg....', '..ggyyyyyygg..', '.gooyggggyoog.', 'ggrrrrrrrrrrgg', 'ooooggggggoooo',
    '.oorrrrrrrroo.', '..oooooooooo..', '....s....s....', '.....s..s.....', '....yyyyyy....',
    '....oooooo....', '.....oooo.....'
  ],
  case: [
    '....aaaaa....', '....a...a....', '.ccccccccccc.', 'caaaaaaaaaaaa', 'caaaaaaaaaaaa',
    'abbbbbbbbbbbb', 'bbbbbyyybbbbb', 'aaaaagggaaaaa', 'aaaaaaaaaaaaa', 'baaaaaaaaaaab',
    '.bbbbbbbbbbb.'
  ],
  book: [
    '.yyyyy..yyyyy.', 'ywwwwwyywwwwwy', 'ywwwwwggwwwwwy', 'ywgggwggwgggwy', 'ywwwwwggwwwwwy',
    'ywgggwggwgggwy', 'ywwwwwggwwwwwy', 'ywwwwwggwwwwwy', 'goooooggooooog', 'rrrrrrddrrrrrr',
    '......dd......'
  ],
  pad: [
    '..cccc......cccc..', '.caaaacccccaaaaac.', '.aaaaaaaaaaaaaaaa.', '.aaanaaaaaaaaraaa.',
    'aaannnaaaaagaanaaa', 'aaaanaaaaaaaaraaaa', 'aaaaaaaaaaaaaaaaaa', 'aaaabbbbbbbbbbaaaa',
    'aaab..........baaa', 'aab............baa', 'bb..............bb'
  ],
  heart: [
    '.rrr...rrr.', 'rwrrr.rrrrr', 'rwrrrrrrrrr', 'rrrrrrrrrrd', '.rrrrrrrrd.', '..rrrrrrd..',
    '...rrrrd...', '....rrd....', '.....d.....'
  ],
  cup: [
    '...yyyyyyyyy...', 'gggywggggggoggg', 'g..ywggggggo..o', 'g..ywggggggo..o', '.g.ygggggggo.o.',
    '..ggggggggooo..', '....ygggggo....', '.....oggoo.....', '......ogo......', '......ogo......',
    '.....ygggo.....', '....yyyyyyo....', '...kkkkkkkkk...', '...kkgggggkk...', '...nnnnnnnnn...'
  ],
  gem: [
    '.....cc.....', '....cwca....', '...cwccaa...', '..cwcccaaa..', '.cwccccaaab.', 'cwwccccaaabb',
    'baaaaaabbbbb', '.baaaaabbbk.', '..baaaabbk..', '...baabbk...', '....babk....', '.....bk.....'
  ],
  runner: [
    '..ggggg...', '.ggoooo...', '.oonwwn...', '..owwwww..', 'rrrdddr...', '..aaaab...',
    '.waaaabw..', '..kkkkk...', '..kk.kk...', '.ooo.ooo..'
  ]
};
function paint(ctx, rows, x = 0, y = 0, zoom = 1) {
  rows.forEach((r, j) => [...r].forEach((c, i) => {
    if (colors[c]) {
      ctx.fillStyle = colors[c];
      ctx.fillRect(x + i * zoom, y + j * zoom, zoom, zoom)
    }
  }))
}
all('[data-sprite]').forEach(c => {
  const rows = sprites[c.dataset.sprite];
  c.width = rows[0].length;
  c.height = rows.length;
  paint(c.getContext('2d'), rows)
});
// The name is hand-lettered on a 12-pixel baseline; the real text remains in the heading.
const letters = {
  K: [99, 99, 102, 108, 120, 120, 108, 102, 99, 99],
  t: [0, 12, 12, 63, 63, 12, 12, 12, 15, 7],
  i: [3, 3, 0, 3, 3, 3, 3, 3, 3, 3],
  Y: [99, 99, 99, 54, 54, 28, 28, 28, 28, 28],
  w: [0, 0, 0, 195, 195, 195, 219, 219, 255, 102],
  l: [12, 12, 12, 12, 12, 12, 12, 12, 15, 7],
  A: [28, 62, 99, 99, 99, 127, 127, 99, 99, 99],
  n: [0, 0, 0, 110, 127, 99, 99, 99, 99, 99],
  u: [0, 0, 0, 99, 99, 99, 99, 99, 127, 59],
  r: [0, 0, 0, 55, 63, 56, 48, 48, 48, 48],
  a: [0, 0, 0, 62, 63, 3, 63, 99, 127, 59],
  g: [0, 0, 0, 59, 127, 99, 99, 99, 127, 59, 3, 62],
  C: [62, 127, 99, 96, 96, 96, 96, 99, 127, 62],
  h: [96, 96, 96, 110, 127, 99, 99, 99, 99, 99],
  b: [96, 96, 96, 110, 127, 99, 99, 99, 127, 110],
  e: [0, 0, 0, 62, 127, 99, 127, 96, 127, 62],
  y: [0, 0, 0, 99, 99, 99, 99, 99, 127, 59, 3, 62],
  ' ': []
};
const word = $('#wordmark'), text = $('#name span'), chars = [...text.textContent],
      advance = c => c === ' ' ? 5 :
    c === 'r' || c === 't'     ? 7 :
    c === 'i'                  ? 3 :
    c === 'l'                  ? 5 :
    c === 'w'                  ? 9 :
                                 8;
if (chars.every(c => letters[c])) {
  word.width = chars.reduce((n, c) => n + advance(c), 0) - 1;
  word.height = 12;
  const ink = word.getContext('2d');
  ink.fillStyle = '#f6f8ff';
  let x = 0;
  for (const c of chars) {
    let width = advance(c) - 1;
    letters[c].forEach((bits, y) => {
      for (let i = 0; i < width; i++)
        if (bits & (1 << i)) ink.fillRect(x + width - i - 1, y, 1, 1)
    });
    x += width + 1
  }
  word.hidden = false;
  text.className = 'sr'
}
for (const [x, y] of [
         [57, 14], [90, 30], [66, 27], [81, 62], [69, 60], [46, 20], [36, 75], [13, 13], [60, 17],
         [76, 41]]) {
  const s = document.createElement('span');
  s.className = 'star';
  s.style.cssText =
      `left:${x}%;top:${y}%;animation-delay:${- (x % 5) * .36}s;opacity:${.4 + (y % 6) / 10}`;
  $('.world').append(s)
}
let sound = false, audio;
function tone(hz = 580, duration = .075) {
  if (!sound || !audio) return;
  const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
  o.type = 'square';
  o.frequency.value = hz;
  g.gain.setValueAtTime(.025, t);
  g.gain.exponentialRampToValueAtTime(.0001, t + duration);
  o.connect(g);
  g.connect(audio.destination);
  o.start(t);
  o.stop(t + duration)
}
$('#audio').onclick = () => {
  try {
    audio ??= new AudioContext();
    audio.resume();
    sound = !sound;
    $('#audio').setAttribute('aria-pressed', String(sound));
    $('#audio').innerHTML = sound ?
        '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24"><path d="M14,20.73V18.68q2.25-0.65 3.63-2.5T19,11.98t-1.38-4.2Q16.25,5.93 14,5.27V3.22q3.1,0.7 5.05,3.14T21,11.98t-1.95,5.61T14,20.73ZM3,15V9H7l5-5V20L7,15H3Zm11,1V7.95Q15.18,8.5 15.84,9.6T16.5,12q0,1.27-0.66,2.36T14,16ZM10,8.85L7.85,11H5v2H7.85L10,15.15V8.85ZM7.5,12Z"/></svg>' :
        '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24"><path d="M19.8,22.6l-3.02-3.03q-0.63,0.4-1.33,0.69T14,20.73V18.68q0.35-0.13 0.69-0.25q0.34-0.13 0.64-0.3L12,14.8V20L7,15H3V9H6.2L1.4,4.2L2.8,2.8L21.2,21.2l-1.4,1.4Zm-0.2-5.8l-1.45-1.45q0.42-0.78 0.64-1.63T19,11.98q0-2.35-1.38-4.2Q16.25,5.93 14,5.27V3.22q3.1,0.7 5.05,3.14T21,11.98q0,1.32-0.36,2.55T19.6,16.8Zm-3.35-3.35L14,11.2V7.95Q15.18,8.5 15.84,9.6T16.5,12q0,0.38-0.06,0.74t-0.19,0.71ZM12,9.2L9.4,6.6L12,4V9.2Zm-2,5.95V12.8L8.2,11H5v2H7.85L10,15.15ZM9.1,11.9Z"/></svg>';
    $('#audio').title = 'Sound effects ' + (sound ? 'on' : 'off');
    tone(680)
  } catch {
    $('#audio').title = 'Sound unavailable in this browser';
    $('#audio').disabled = true
  }
};
const nav = $('nav'), menu = $('#menu');
function expand(v) {
  menu.setAttribute('aria-expanded', v);
  nav.classList.toggle('open', v);
  menu.innerHTML = v ?
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24"><path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/></svg>' :
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z"/></svg>'
}
menu.onclick = () => {
  expand(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus()
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    expand(false);
    menu.focus()
  }
});
document.addEventListener('click', e => {
  if (!e.composedPath().includes(menu) && !nav.contains(e.target) && nav.classList.contains('open'))
    expand(false)
});
all('a[href^="#"]').forEach(link => link.onclick = e => {
  e.preventDefault();
  expand(false);
  const dest = $(link.getAttribute('href'));
  dest.tabIndex = -1;
  dest.focus({preventScroll: true});
  dest.scrollIntoView();
  tone(480)
});
all('[data-filter]').forEach(b => b.onclick = () => {
  all('[data-filter]').forEach(t => t.setAttribute('aria-pressed', t === b));
  let count = 0;
  all('.card').forEach(c => {
    c.hidden = b.dataset.filter !== 'all' && !c.dataset.type.split(' ').includes(b.dataset.filter);
    if (!c.hidden) count++
  });
  $('#matches').textContent = count + ' project' + (count === 1 ? '' : 's') + ' shown';
  tone(500 + count * 60)
});
const panel = $('#panel'), content = $('#content');
let trigger, cleanup = () => {};
function render(title, kind, html) {
  cleanup();
  cleanup = () => {};
  content.innerHTML = `<div class="mono">${kind}</div><h2 id="panelTitle">${title}</h2>${html}`;
  panel.scrollTop = 0;
  if (!panel.open) panel.showModal();
  $('.close').focus()
}

const pins = all('.pin'), world = $('.world'), ship = $('.mapship'), visited = new Set();
const destinations = {
  experience: [69, 42],
  education: [64, 73],
  projects: [84, 66]
};
const stops = {
  experience: [
    'The workshop', 'Experience',
    'My experience spans XR engineering at Sony India Software Centre, SDK and backend development at Simple Viral Games, and Unity plus web application development at Imarticus Learning.',
    'View both roles'
  ],
  education: [
    'The academy', 'Education',
    'I studied Information Technology at Amity University, Noida. I graduated with an 8.6 CGPA and a departmental silver medal, and led student events as vice president of the CSI chapter.',
    'View education'
  ],
  projects: [
    'The arcade', 'Projects',
    'Explore Unity 2D/3D gameplay, Stratonboard’s interactive onboarding experience, and an automated machine-learning experimentation platform.',
    'View all projects'
  ]
};
function fly(pin) {
  const [x, y] = destinations[pin.dataset.pin];
  ship.style.left = x + '%';
  ship.style.top = y + '%'
}
function visit(pin) {
  const key = pin.dataset.pin;
  fly(pin);
  visited.add(key);
  pin.classList.add('visited');
  $('#progress').textContent = visited.size + ' / 3 islands';
  if (visited.size === 3) {
    $('#guide').textContent = '★ Bonus game';
    $('#guide').dataset.open = 'play'
  }
  trigger = pin;
  tone(700);
  const [area, title, copy, label] = stops[key];
  render(
      title, area,
      `<p>${
          copy}</p><div class="action"><button type="button" id="warp" class="btn primary small">${
          label} ↓</button><button type="button" id="visitNext" class="next">${
          visited.size === 3 ? 'Play bonus game' :
                               'Next island →'}</button></div><div class="miniStat">${
          visited.size === 3 ? '★ Map complete · All islands visited' :
                               visited.size + ' of 3 islands visited'}</div>`);
  $('#warp').onclick = () => {
    if (key === 'projects') $('[data-filter="all"]').click();
    const dst = $('#' + key);
    trigger = dst;
    dst.tabIndex = -1;
    panel.close();
    dst.scrollIntoView()
  };
  $('#visitNext').onclick = () => {
    const next = pins.find(p => !visited.has(p.dataset.pin));
    if (next)
      visit(next);
    else
      play()
  }
}
pins.forEach(p => {
  p.onclick = () => visit(p);
  p.onpointerenter = p.onfocus = () => fly(p)
});
const path = [pins[1], pins[0], pins[2]];
document.addEventListener('keydown', e => {
  if ($('#flight').open || panel.open || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey ||
      !['ArrowLeft', 'ArrowRight'].includes(e.key))
    return;
  const i = path.indexOf(document.activeElement);
  if (i < 0 &&
      !(document.activeElement === $('#guide') ||
        document.activeElement === document.body && scrollY < 50))
    return;
  e.preventDefault();
  path[i < 0 ? (e.key === 'ArrowLeft' ? 0 : 2) : (i + (e.key === 'ArrowLeft' ? 2 : 1)) % 3].focus(
      {preventScroll: true});
  tone(415)
});
const motion = matchMedia('(prefers-reduced-motion: reduce)');

const revealItems = all('[data-reveal]');
if ('IntersectionObserver' in window && !motion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.14, rootMargin: '0px 0px -35px 0px'});
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

$('#home').onpointermove = e => {
  if (e.pointerType !== 'mouse' || motion.matches || innerWidth < 761) return;
  world.style.transform = `translate(${(e.clientX / innerWidth - .5) * -13}px,${
      (e.clientY / innerHeight - .5) * -10}px)`
};
$('#home').onpointerleave = () => world.style.transform = '';
all('.card').forEach(c => {
  c.onpointermove = e => {
    if (e.pointerType !== 'mouse' || motion.matches) return;
    const b = c.getBoundingClientRect();
    c.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 9 + 'deg');
    c.style.setProperty('--rx', (.5 - (e.clientY - b.top) / b.height) * 8 + 'deg')
  };
  c.onpointerleave = () => {
    c.style.removeProperty('--ry');
    c.style.removeProperty('--rx')
  }
});
const projects = [
  [
    'ML Framework', 'Machine learning · Regression',
    'Built a configurable ML experimentation framework supporting KNN, XGBoost, SVR, Random Forest and Cubist. Automated batch runs, notebook execution, model evaluation, ranking and visualizations. Added an AI-assisted recommendation system that analyses model evaluation reports and weighted-metric results to suggest parameter adjustments for subsequent fine-tuning.',
    'Python · Streamlit · Jupyter', 'View on GitHub', 'https://github.com/KrutiAg2402/ML_Framework'
  ],
  [
    'Workplace Mysteries', 'Team project · Unity 2D',
    'Built a 2D puzzle game featuring player controls, trigger-based events and physics interactions. Integrated backend APIs to retrieve dynamic puzzle content and structured gameplay logic using OOP principles.',
    'Unity · Cinemachine · Animation', 'Watch gameplay',
    'https://www.youtube.com/watch?v=bOhvuvmeq8M'
  ],
  [
    'StratonBoard', 'Team project · Unity 3D',
    'Developed a 3D interactive onboarding experience with gameplay mechanics, dynamic UI and reusable Unity components. Integrated REST APIs and JSON-based data exchange, and implemented animation controllers, camera systems, lighting and object interaction in C#.',
    'Unity · REST APIs · SCORM', 'Watch demo', 'https://youtu.be/KdYBtWqVkAo?si=XVgpxCGtCEXjDeNY'
  ],
  [
    'Casual Games', 'Game development · Cocos · Construct · Unity',
    'Created casual and browser-based games using Cocos, Construct and Unity, building gameplay mechanics, interactions and player-facing experiences across different game engines. Browse the published games and review the collection on Timepass.games.',
    'Cocos · Construct · Unity · C#', 'Review games', 'https://timepass.games/'
  ],
  [
    'Hey!', 'Personal project · Android',
    'I built a real-time Android chat application with user authentication, group messaging, media sharing and reactions. The source is available on GitHub.',
    'Java · XML · Glide · Firebase', 'View repository', 'https://github.com/KrutiAg2402/hey'
  ]
];
const launch = (url, title) => `<a class="btn small primary" href="${
    url}" target="_blank" rel="noopener noreferrer">${
    title} <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24"><path d="M6.4,18L5,16.6L14.6,7H6V5H18V17H16V8.4L6.4,18Z"/></svg></a>`;
function openPanel(id) {
  tone(600);
  if (id === 'play') {
    play();
    return
  }
  if (id === 'contact') {
    render(
        'Get in touch', 'Contact Kruti',
        `<p>For game development, software engineering or collaboration inquiries:</p><a href="mailto:agarwalkruti02@gmail.com">agarwalkruti02@gmail.com ↗</a><div class="links"><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/kruti-y-agarwal-5427ba169/">LinkedIn ↗</a><a target="_blank" rel="noopener noreferrer" href="https://github.com/KrutiAg2402">GitHub ↗</a><a target="_blank" rel="noopener noreferrer" href="https://kruti-ag.itch.io/">itch.io ↗</a></div>`);
    return
  }
  if (id === 'resume') {
    render(
        'Kruti Y Agarwal', 'Quick résumé',
        `<p>Game &amp; Software Engineer · 4+ years · Unity, C#, OpenXR, Node.js, PHP and REST APIs</p><div class="profileList"><div><h3>Sony India Software Centre · Bengaluru</h3><p>Software Engineer 2 · Apr 2025 – Jun 2026<br>Unity XR, OpenXR, multi-device integration, onboarding and runtime optimization.</p></div><div><h3>Simple Viral Games · Bengaluru</h3><p>Software Developer · Mar 2024 – Mar 2025<br>JavaScript SDKs used across 100+ applications, Node.js, MongoDB and REST services.</p></div><div><h3>Imarticus Learning · Bengaluru</h3><p>Software Developer Engineer · Jun 2022 – Jan 2024<br>Unity, C#, PHP, JavaScript, REST APIs, SCORM and AssetBundles.</p></div><div><h3>Education · Amity University, Noida</h3><p>B.Tech, Information Technology · 2018–2022<br>Silver Medalist · Ranked 2nd in department · Merit Scholarship for 3 years.</p></div></div><div class="action">${
            launch(
                './Resume-Kruti%20Agarwal.pdf',
                'Open résumé PDF')}<button type="button" class="btn small" id="contactNow">Contact Kruti</button></div>`);
    $('#contactNow').onclick = () => openPanel('contact');
    return
  }
  if (id === 'leadership') {
    render(
        'Student leadership', 'Amity University · Noida',
        `<p>As vice president of the Computer Society of India’s Amity student chapter, I helped organize coding events including Code Hunt and Programmator, as well as entrepreneurship initiatives.</p><h3>Community work</h3><p>I also completed a summer internship at AROH Foundation.</p><div class="action">${
            launch('./Resume-Kruti%20Agarwal.pdf', 'Open résumé PDF')}</div>`);
    return
  }
  if (id === 'tour') {
    render(
        'Explore the islands', 'Map controls',
        `<p>Choose a building to fly there and open a quick overview. On a keyboard, use ← and → to move the airship, then press Enter to visit.</p><h3>Three stops</h3><p>The workshop holds my work history. The academy covers education. The arcade takes you to projects. Visit all three for a bonus game, or play it directly below the project cards.</p><div class="action"><button class="btn primary small" id="first" type="button">Visit the workshop</button></div>`);
    $('#first').onclick = () => visit(pins[0]);
    return
  }
  const i = Number(id), [title, type, description, stack, cta, url] = projects[i];
  render(
      title, type,
      `<img class="cover" alt="Project cover illustration" src="${all('.card img')[i].src}"><p>${
          description}</p><div class="miniStat">${stack}</div><div class="action">${
          launch(
              url,
              cta)}<button id="next" type="button" class="next">Next project →</button></div>`);
  $('#next').onclick = () => openPanel(String((i + 1) % projects.length))
}
all('[data-open]').forEach(b => b.onclick = () => {
  trigger = b;
  openPanel(b.dataset.open)
});
$('.close').onclick = () => panel.close();
panel.addEventListener('click', e => {
  if (e.target === panel) panel.close()
});
panel.addEventListener('close', () => {
  if (panel.open) return;
  cleanup();
  cleanup = () => {};
  content.replaceChildren();
  trigger?.focus({preventScroll: true})
});
panel.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const els =
      Array.from(panel.querySelectorAll('button:not([disabled]):not([hidden]),a[href],input'));
  if (e.shiftKey && document.activeElement === els[0]) {
    e.preventDefault();
    els.at(-1).focus()
  } else if (!e.shiftKey && document.activeElement === els.at(-1)) {
    e.preventDefault();
    els[0].focus()
  }
});
function play() {
  render(
      'Sky Sprint', 'Portfolio bonus · Night run',
      `<p id="rules">Jump over five crystal spikes. Tap the scene or use Space while the game is focused.</p><button id="field" type="button" aria-label="Start or jump" aria-describedby="rules"><canvas id="game" class="pixel" width="300" height="120" aria-hidden="true"></canvas></button><div class="row gamebar"><output id="score" aria-live="polite">Ready · 0 / 5</output><div class="action"><button type="button" id="pause" class="btn small" hidden>Pause</button><button type="button" id="jump" class="btn small primary">Start</button></div></div>`);
  const ctx = $('#game').getContext('2d'), field = $('#field'), jump = $('#jump'),
        pause = $('#pause'), score = $('#score');
  let frame, prev = 0, state = 'ready', points = 0, x = 235, height = 0, vy = 0, buffer = 0,
             run = 0;
  function paintGame() {
    ctx.clearRect(0, 0, 300, 120);
    ctx.fillStyle = '#112333';
    ctx.fillRect(0, 98, 300, 22);
    ctx.fillStyle = '#64cca1';
    ctx.fillRect(0, 98, 300, 3);
    ctx.fillStyle = '#2c5960';
    for (let i = 0; i < 16; i++)
      ctx.fillRect((i * 22 - Math.round(run) % 22), 103 + (i % 3) * 4, 9, 3);
    const y = 78 - Math.round(height);
    paint(ctx, sprites.runner, 40, y, 2);
    ctx.fillStyle = '#ff725f';
    for (let i = 0; i < 9; i++) ctx.fillRect(Math.round(x) + 8 - i, 80 + 2 * i, 2 * i + 1, 2);
    ctx.fillStyle = '#ffd58c';
    for (let i = 0; i < 7; i++) ctx.fillRect(Math.round(x) + 8 - i, 80 + 2 * i, 2, 2);
    if (state !== 'running') {
      ctx.fillStyle = '#06101bc9';
      ctx.fillRect(71, 20, 158, 30);
      ctx.fillStyle = '#f5f8ff';
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
          ({ready: 'PRESS START', lost: 'TRY AGAIN', won: 'LEVEL CLEAR!', paused: 'PAUSED'})[state],
          150, 40)
    }
  }
  function end(s) {
    state = s;
    jump.textContent = 'Replay';
    pause.hidden = true;
    score.textContent = (s === 'won' ? 'Cleared!' : 'Hit a spike') + ' · ' + points + ' / 5';
    tone(s === 'won' ? 940 : 130, .25)
  }
  function tick(t) {
    if (state !== 'running') return;
    let dt = prev ? Math.min(.035, (t - prev) / 1000) : 0;
    prev = t;
    const speed = 123 + points * 11;
    run += speed * dt;
    x -= speed * dt;
    if (buffer > 0 && height <= 0) {
      vy = 233;
      buffer = 0;
      tone(720)
    }
    buffer -= dt;
    vy -= 570 * dt;
    height = Math.max(0, height + vy * dt);
    if (!height) vy = 0;
    if (x < 56 && x + 15 > 43 && height < 14)
      end('lost');
    else if (x < 23) {
      points++;
      x = 300;
      score.textContent = 'Cleared · ' + points + ' / 5';
      if (points === 5)
        end('won');
      else
        tone(870)
    }
    paintGame();
    if (state === 'running') frame = requestAnimationFrame(tick)
  }
  function toggle() {
    if (state === 'running') {
      state = 'paused';
      cancelAnimationFrame(frame);
      pause.textContent = 'Resume';
      jump.hidden = true;
      paintGame()
    } else if (state === 'paused') {
      state = 'running';
      jump.hidden = false;
      pause.textContent = 'Pause';
      jump.focus({preventScroll: true});
      prev = 0;
      frame = requestAnimationFrame(tick)
    }
  }
  function act() {
    if (state === 'paused') {
      toggle();
      return
    }
    if (state === 'running') {
      buffer = .12;
      return
    }
    state = 'running';
    x = 235;
    run = height = vy = points = prev = buffer = 0;
    score.textContent = 'Cleared · 0 / 5';
    jump.textContent = 'Jump';
    pause.hidden = false;
    frame = requestAnimationFrame(tick);
    tone(540)
  }
  field.onclick = jump.onclick = act;
  pause.onclick = toggle;
  function keys(e) {
    if (e.code === 'Space' && (e.target === field || e.target === jump)) {
      e.preventDefault();
      if (!e.repeat) act()
    }
  }
  function hide() {
    if (document.hidden && state === 'running') toggle()
  }
  panel.addEventListener('keydown', keys);
  document.addEventListener('visibilitychange', hide);
  cleanup = () => {
    cancelAnimationFrame(frame);
    panel.removeEventListener('keydown', keys);
    document.removeEventListener('visibilitychange', hide)
  };
  paintGame();
  jump.focus({preventScroll: true})
}
