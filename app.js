(() => {
  'use strict';

  /* ---------- content ---------- */

  const CATEGORIES = [
    {
      key: 'about',
      no: '01',
      title: 'About me',
      zh: '关于我',
      discText: 'about me',
      surface: 'surface-white',
      ink: '#161616',
      accent: '#f2f0e8',
      note: 'game developer & digital-animation student',
      body: `
        <p class="lede">我是 <strong>August12061128</strong>，在电子科技大学读软件工程（数字动漫），<br>做游戏，也收集声音。</p>
        <ul class="facts">
          <li><span>based in</span><strong>成都，中国</strong></li>
          <li><span>studying</span><strong>电子科技大学 · 数字动漫 · 2024–至今<br><span class="fact-sub">新加坡国立大学 暑校 · 2026.07–2026.08</span></strong></li>
          <li><span>building</span><strong>Unity 游戏制作 · 软件开发</strong></li>
        </ul>
        <blockquote class="pull">“I Want To Break Free…”</blockquote>
      `
    },
    {
      key: 'experience',
      no: '02',
      title: 'Experience',
      zh: '项目经历 · 2024–26',
      discText: 'experience',
      surface: 'surface-silver',
      ink: '#243a6b',
      accent: '#9db4df',
      note: 'selected work · 2024–26',
      body: `
        <div class="timeline">
          <article class="entry">
            <p class="entry-time">2026.09–10</p>
            <div>
              <h3><a class="project-link" href="https://august12061128.github.io/mount-dream/" target="_blank" rel="noreferrer">Mount Dream</a> <span>solo developer · Unity 6 / C# / Physics2D</span></h3>
              <p>一款六边形网格的像素塔防，独立完成 BFS 寻路、CSV 波次与「再来一回合」的循环。</p>
            </div>
          </article>
          <article class="entry">
            <p class="entry-time">2026.07–08</p>
            <div>
              <h3><a class="project-link" href="https://august12061128.github.io/humming-bird-game/" target="_blank" rel="noreferrer">Humming Bird</a> <span>lead · NUS summer · Unity / C#</span></h3>
              <p>一款声音先行的 2D 心理恐怖原型，核心是铃声驱动的 NPC 状态机。</p>
            </div>
          </article>
          <article class="entry">
            <p class="entry-time">2025.09–26</p>
            <div>
              <h3>Real-time Fleet Simulator <span>lead · full-stack · Node.js / Socket.IO</span></h3>
              <p>一个全栈实时调度仿真系统，把 100+ 车辆和 1,181 个 POI 推送到 3D 地图。</p>
            </div>
          </article>
          <article class="entry">
            <p class="entry-time">2024–now</p>
            <div>
              <h3>B.Eng. Software Engineering <span>digital animation · UESTC · Chengdu</span></h3>
              <p>主修数据结构、网络、操作系统、编译原理、数据库、图形与动画、数字图像处理。</p>
            </div>
          </article>
        </div>
      `
    },
    {
      key: 'artistic',
      no: '03',
      title: 'Artistic corner',
      zh: '艺术角落 · 游戏与日常',
      discText: 'artistic corner',
      surface: 'surface-yellow',
      ink: '#1b160c',
      accent: '#d6c17c',
      note: 'side projects & field notes',
      body: `
        <div class="works">
          <article class="work">
            <span class="swatch swatch-humming" aria-hidden="true"></span>
            <div>
              <p class="work-meta">2D psychological horror · NUS summer · 2026</p>
              <h3><a class="project-link" href="https://august12061128.github.io/humming-bird-game/" target="_blank" rel="noreferrer">Humming Bird</a></h3>
              <p>一条会先听见、再看见的校园走廊。</p>
            </div>
            <span class="work-no">B1</span>
          </article>
          <article class="work">
            <span class="swatch swatch-mount" aria-hidden="true"></span>
            <div>
              <p class="work-meta">pixel tower defense · solo · 2026</p>
              <h3><a class="project-link" href="https://august12061128.github.io/mount-dream/" target="_blank" rel="noreferrer">Mount Dream</a></h3>
              <p>一个总让人想再走一格的小小六边形世界。</p>
            </div>
            <span class="work-no">B2</span>
          </article>
          <article class="work">
            <span class="swatch swatch-notes" aria-hidden="true"></span>
            <div>
              <p class="work-meta">notebook · music · film · travel</p>
              <h3>Field Notes</h3>
              <p>演唱会、电影、旅行，以及它们之间的颜色。</p>
            </div>
            <span class="work-no">B3</span>
          </article>
        </div>
        <button class="field-music" type="button" data-open-music>
          <span class="field-music-copy">
            <span class="work-meta">field notes · 03 / music</span>
            <span class="field-music-title">Record wall</span>
          </span>
          <span class="field-music-shelf" data-music-shelf aria-hidden="true"></span>
          <span class="field-music-open">enter the record wall <span aria-hidden="true">↗</span></span>
        </button>
      `
    },
    {
      key: 'skills',
      no: '04',
      title: 'Skills & tools',
      zh: '技能与工具',
      discText: 'skills & tools',
      surface: 'surface-blue',
      ink: '#f4f2ea',
      accent: '#8fb0d4',
      note: 'what I build with',
      body: `
        <div class="skill-groups">
          <section>
            <h3>代码与引擎</h3>
            <ul>
              <li><span>Unity / C#</span><span class="leader"></span><em>日常</em></li>
              <li><span>C++</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Python / Java</span><span class="leader"></span><em>熟练</em></li>
              <li><span>JavaScript / TS</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Godot</span><span class="leader"></span><em>好奇</em></li>
            </ul>
          </section>
          <section>
            <h3>网页与数据</h3>
            <ul>
              <li><span>HTML / CSS</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Vue 3</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Node.js / Express</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Socket.IO / WS</span><span class="leader"></span><em>熟练</em></li>
              <li><span>MySQL / CSV</span><span class="leader"></span><em>熟练</em></li>
            </ul>
          </section>
          <section>
            <h3>工具与 AI</h3>
            <ul>
              <li><span>Git / GitHub</span><span class="leader"></span><em>日常</em></li>
              <li><span>Figma / Photoshop</span><span class="leader"></span><em>熟练</em></li>
              <li><span>MCP + Unity</span><span class="leader"></span><em>熟练</em></li>
              <li><span>Gemini / GPT Image</span><span class="leader"></span><em>日常</em></li>
              <li><span>Blender</span><span class="leader"></span><em>好奇</em></li>
            </ul>
          </section>
        </div>
      `
    },
    {
      key: 'contact',
      no: '05',
      title: 'Say hi',
      zh: '联系我',
      discText: 'say hi',
      surface: 'surface-redstripe',
      ink: '#8c3b35',
      accent: '#d9988f',
      note: 'leave a note after the tone',
      body: `
        <p class="contact-lede">想聊聊游戏、交换一张唱片，或者只是打个招呼，写信、电话或 QQ 都可以。</p>
        <div class="contact-email">
          <a href="mailto:august12061128@outlook.com">august12061128@outlook.com</a>
          <button class="copy-btn" type="button" data-copy="august12061128@outlook.com">copy</button>
        </div>
        <ul class="contact-links">
          <li><a href="tel:13154602289"><span>Phone</span><em class="contact-value">131 5460 2289</em></a></li>
          <li class="contact-static"><span>QQ</span><em class="contact-value">3362019755</em></li>
          <li><a href="https://github.com/august12061128" target="_blank" rel="noreferrer"><span>GitHub</span><em>@august12061128</em></a></li>
          <li><a href="https://163cn.tv/bmDFpOL0" target="_blank" rel="noreferrer"><span>NetEase Cloud Music</span><em>playlist ∞</em></a></li>
        </ul>
        <p class="aside-note">通常两个工作日内回信。如果唱片转起来，我就会写回来。</p>
      `
    }
  ];

  const SITE_TRACK = {
    file: 'audio/bohemian-rhapsody.mp3',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    ne: 'https://music.163.com/#/song?id=1868553'
  };

  const TRACKS = {
    archive: SITE_TRACK,
    about: SITE_TRACK,
    experience: SITE_TRACK,
    artistic: SITE_TRACK,
    skills: SITE_TRACK,
    contact: SITE_TRACK
  };

  const BEDS = {
    archive: {
      title: 'Side A',
      root: 98,
      chord: [0, 7, 12, 15, 19],
      scale: [0, 3, 5, 7, 10, 12, 15, 19],
      motif: [0, 3, 5, 7, 5, 3],
      step: 2.8,
      lead: 'sine',
      octave: 2,
      leadGain: 0.055,
      release: 2.2,
      filter: 620,
      air: 0.018,
      airFreq: 900,
      lfo: 0.05,
      pulse: 0
    },
    about: {
      title: 'Paper Morning',
      root: 146.83,
      chord: [0, 4, 7, 11, 14],
      scale: [0, 2, 4, 7, 9, 12, 16],
      motif: [0, 4, 2, 6, 4, 1],
      step: 2.2,
      lead: 'triangle',
      octave: 2,
      leadGain: 0.05,
      release: 1.8,
      filter: 1500,
      air: 0.014,
      airFreq: 2600,
      lfo: 0.07,
      pulse: 0
    },
    experience: {
      title: 'Field Notes',
      root: 110,
      chord: [0, 3, 7, 10, 14],
      scale: [0, 2, 3, 5, 7, 10, 12],
      motif: [0, 3, 2, 5, 3, 6],
      step: 1.7,
      lead: 'triangle',
      octave: 2,
      leadGain: 0.048,
      release: 1.4,
      filter: 1050,
      air: 0.02,
      airFreq: 1400,
      lfo: 0.09,
      pulse: 0.015
    },
    artistic: {
      title: 'Blue Hour',
      root: 116.54,
      chord: [0, 5, 7, 12, 17],
      scale: [0, 2, 5, 7, 9, 12, 14],
      motif: [0, 5, 2, 6, 5, 3],
      step: 3.2,
      lead: 'sine',
      octave: 2,
      leadGain: 0.055,
      release: 3,
      filter: 1250,
      air: 0.016,
      airFreq: 2200,
      lfo: 0.04,
      pulse: 0
    },
    skills: {
      title: 'Workbench',
      root: 82.41,
      chord: [0, 7, 12, 15, 19],
      scale: [0, 2, 3, 5, 7, 10, 12],
      motif: [0, 4, 2, 6, 4, 1],
      step: 1.15,
      lead: 'triangle',
      octave: 2,
      leadGain: 0.032,
      release: 0.9,
      filter: 1800,
      air: 0.022,
      airFreq: 3200,
      lfo: 0.12,
      pulse: 0.012
    },
    contact: {
      title: 'Afterglow',
      root: 130.81,
      chord: [0, 4, 7, 9, 14],
      scale: [0, 2, 4, 7, 9, 12, 16],
      motif: [0, 4, 2, 6, 4, 1],
      step: 2.6,
      lead: 'sine',
      octave: 2,
      leadGain: 0.055,
      release: 2.4,
      filter: 1350,
      air: 0.013,
      airFreq: 2400,
      lfo: 0.06,
      pulse: 0
    }
  };

  const PILE = [
    { x: '1%', y: '52px', r: -12, z: 2 },
    { x: '20%', y: '0px', r: 5, z: 3 },
    { x: '39%', y: '58px', r: -4, z: 5 },
    { x: '58%', y: '2px', r: 9, z: 4 },
    { x: '75%', y: '48px', r: -8, z: 1 }
  ];

  const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg>';
  const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.2v14H7zM13.8 5H17v14h-3.2z" fill="currentColor"/></svg>';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const catByKey = Object.fromEntries(CATEGORIES.map((cat) => [cat.key, cat]));
  const discMap = new Map();
  const homeRotation = new Map();

  /* ---------- elements ---------- */

  const archive = document.getElementById('archive');
  const jewel = document.getElementById('jewel');
  const tray = jewel.querySelector('.jewel-tray');
  const hub = document.getElementById('drop-zone');
  const hubDisc = document.getElementById('hub-disc');
  const hubHint = document.getElementById('hub-hint');
  const pile = document.getElementById('pile');
  const introPlay = document.getElementById('intro-play');
  const soundToggle = document.getElementById('sound-toggle');
  const soundToggleReader = document.getElementById('sound-toggle-reader');
  const archiveTrack = document.getElementById('archive-track');

  const reader = document.getElementById('reader');
  const ejectBtn = document.getElementById('eject');
  const readerMark = document.getElementById('reader-mark');
  const rail = document.getElementById('rail');
  const doc = document.getElementById('doc');
  const docEyebrow = document.getElementById('doc-eyebrow');
  const docTitle = document.getElementById('doc-title');
  const docZh = document.getElementById('doc-zh');
  const docAvatar = document.getElementById('doc-avatar');
  const docNote = document.getElementById('doc-note');
  const docBody = document.getElementById('doc-body');
  const nowEl = document.getElementById('now');
  const audioHint = document.getElementById('audio-hint');

  const loading = document.getElementById('loading');
  const loadingProgress = document.getElementById('loading-progress');
  const loadingMeta = document.getElementById('loading-meta');
  const dragLayer = document.getElementById('drag-layer');
  const live = document.getElementById('live');

  /* ---------- state ---------- */

  let currentKey = null;
  let currentSourceDisc = null;
  let insertedKey = null;
  let currentView = 'archive';
  let opening = false;
  let drag = null;
  let docEnterTimer = null;

  let soundEnabled = true;
  let hasGesture = false;
  let audioMode = 'pending';
  let currentTrackKey = 'archive';
  let audioToken = 0;
  let volumeTimer = null;
  let volumeResolve = null;
  let generativeAudio = null;
  let audioCtx = null;
  let sfxBus = null;
  let noiseBuffer = null;
  let impulseBuffer = null;
  let currentAudioFile = null;

  const audio = new Audio();
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0;

  /* ---------- markup helpers ---------- */

  function discInner(cat) {
    return `
      <span class="disc-face ${cat.surface}" aria-hidden="true">
        <span class="disc-grooves"></span>
        <span class="disc-sheen"></span>
        <span class="disc-gloss"></span>
      </span>
      <span class="disc-label" aria-hidden="true">
        <span class="hand-label">${cat.discText}</span>
        <span class="label-underline"></span>
      </span>
      <span class="disc-hole" aria-hidden="true"></span>
      <span class="disc-print" aria-hidden="true">CD-R 80min<br>700MB / 52x</span>`;
  }

  function titleLink(track) {
    return `<a href="${track.ne}" target="_blank" rel="noreferrer">${track.title}</a>`;
  }

  function neteaseLink(track) {
    return `<a href="${track.ne}" target="_blank" rel="noreferrer">netease ↗</a>`;
  }

  function fileName(track) {
    return track.file.replace(/^audio\//, '');
  }

  /* ---------- build archive ---------- */

  function buildPile() {
    CATEGORIES.forEach((cat, index) => {
      const pos = PILE[index];
      const disc = document.createElement('button');
      disc.type = 'button';
      disc.className = 'disc';
      disc.dataset.key = cat.key;
      disc.style.setProperty('--x', pos.x);
      disc.style.setProperty('--y', pos.y);
      disc.style.setProperty('--r', `${pos.r}deg`);
      disc.style.setProperty('--z', String(pos.z));
      disc.style.setProperty('--ink', cat.ink);
      disc.style.setProperty('--i', String(index));
      disc.innerHTML = discInner(cat);
      disc.setAttribute('aria-label', `${cat.title} — open this disc`);
      disc.addEventListener('pointerdown', onDiscPointerDown);
      disc.addEventListener('keydown', onDiscKeydown);
      pile.appendChild(disc);
      discMap.set(cat.key, disc);
      homeRotation.set(cat.key, pos.r);
    });
  }

  function onPilePointerMove(event) {
    const disc = event.target.closest('.disc');
    if (!disc) return;
    const bounds = disc.getBoundingClientRect();
    disc.style.setProperty('--gx', `${(((event.clientX - bounds.left) / bounds.width) * 100).toFixed(1)}%`);
    disc.style.setProperty('--gy', `${(((event.clientY - bounds.top) / bounds.height) * 100).toFixed(1)}%`);
  }

  function setupPointerMotion() {
    if (reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = null;

    function step() {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      jewel.style.setProperty('--tilt-y', `${(currentX * 3).toFixed(2)}deg`);
      jewel.style.setProperty('--tilt-x', `${(-currentY * 2.2).toFixed(2)}deg`);
      pile.style.setProperty('--shift-x', `${(currentX * 7).toFixed(1)}px`);
      pile.style.setProperty('--shift-y', `${(currentY * 5).toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
      }
    }

    function wake() {
      if (!raf) raf = requestAnimationFrame(step);
    }

    archive.addEventListener('pointermove', (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      wake();
    });

    archive.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      wake();
    });
  }

  function buildRail() {
    rail.innerHTML =
      '<p class="rail-title">index / 05</p>' +
      CATEGORIES.map(
        (cat) => `
        <button class="rail-item" type="button" data-key="${cat.key}">
          <span class="rail-no">${cat.no}</span>
          <span class="rail-name">${cat.discText}</span>
        </button>`
      ).join('');
  }

  function setActiveRail(key) {
    rail.querySelectorAll('.rail-item').forEach((item) => {
      const active = item.dataset.key === key;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  }

  function scrollRailToActive() {
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    const active = rail.querySelector('.rail-item.is-active');
    if (!active || !rail.clientWidth) return;
    rail.scrollTo({
      left: active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  }

  /* ---------- drag ---------- */

  function makeDiscClone(key, rect) {
    const cat = catByKey[key];
    const clone = document.createElement('button');
    clone.type = 'button';
    clone.className = 'disc disc--drag';
    clone.dataset.key = key;
    clone.tabIndex = -1;
    clone.setAttribute('aria-hidden', 'true');
    clone.style.setProperty('--ink', cat.ink);
    clone.style.setProperty('--r', '0deg');
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.transform = 'translate3d(0,0,0) rotate(0deg) scale(1)';
    clone.innerHTML = discInner(cat);
    dragLayer.appendChild(clone);
    return clone;
  }

  function sourceRectFor(disc) {
    const size = disc.offsetWidth;
    const bounds = disc.getBoundingClientRect();
    const cx = bounds.left + bounds.width / 2;
    const cy = bounds.top + bounds.height / 2;
    return { left: cx - size / 2, top: cy - size / 2, width: size, height: size };
  }

  function onDiscPointerDown(event) {
    if (event.button !== 0 || drag || opening) return;
    const disc = event.currentTarget;
    const key = disc.dataset.key;
    if (!catByKey[key]) return;

    event.preventDefault();
    disc.focus({ preventScroll: true });

    const rect = sourceRectFor(disc);
    const clone = makeDiscClone(key, rect);
    disc.classList.add('is-dragged');

    drag = {
      key,
      disc,
      clone,
      rect,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      x: rect.left,
      y: rect.top,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      tilt: 0,
      moved: false,
      homeRot: homeRotation.get(key) || 0
    };

    document.body.classList.add('is-dragging');
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
  }

  function onPointerMove(event) {
    if (!drag) return;
    event.preventDefault();

    const dx = event.clientX - drag.lastX;
    drag.tilt = Math.max(-14, Math.min(14, drag.tilt * 0.82 + dx * 1.1));
    drag.x = event.clientX - drag.offsetX;
    drag.y = event.clientY - drag.offsetY;

    const tx = drag.x - drag.rect.left;
    const ty = drag.y - drag.rect.top;
    drag.clone.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${drag.tilt}deg) scale(1.04)`;

    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6) {
      drag.moved = true;
    }

    const cx = drag.x + drag.rect.width / 2;
    const cy = drag.y + drag.rect.height / 2;
    setArmed(drag.moved && isOverCase(cx, cy));
    drag.lastX = event.clientX;
  }

  function onPointerUp(event) {
    if (!drag) return;
    const state = drag;
    detachDragListeners();
    setArmed(false);

    const over =
      state.moved &&
      isOverCase(state.x + state.rect.width / 2, state.y + state.rect.height / 2);

    drag = null;
    document.body.classList.remove('is-dragging');

    if (!state.moved || over) {
      insertWithClone(state.key, state.disc, state.clone, state.rect);
    } else {
      flyHome(state);
    }
  }

  function onPointerCancel() {
    if (!drag) return;
    const state = drag;
    detachDragListeners();
    setArmed(false);
    drag = null;
    document.body.classList.remove('is-dragging');
    flyHome(state);
  }

  function detachDragListeners() {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerCancel);
  }

  function isOverCase(x, y) {
    const b = tray.getBoundingClientRect();
    const pad = 26;
    return x >= b.left - pad && x <= b.right + pad && y >= b.top - pad && y <= b.bottom + pad;
  }

  function setArmed(armed) {
    jewel.classList.toggle('is-armed', armed);
    hubHint.textContent = armed ? 'release' : 'insert disc';
  }

  function flyHome(state) {
    const start = state.clone.style.transform || 'translate3d(0,0,0) rotate(0deg) scale(1)';
    const end = `translate3d(0,0,0) rotate(${state.homeRot}deg) scale(1)`;
    const animation = state.clone.animate(
      [{ transform: start }, { transform: end }],
      {
        duration: reduceMotion ? 1 : 320,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards'
      }
    );
    const settle = () => {
      state.clone.remove();
      state.disc.classList.remove('is-dragged');
    };
    animation.finished.then(settle).catch(settle);
  }

  /* ---------- insert + load ---------- */

  function onDiscKeydown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const key = event.currentTarget.dataset.key;
    insertByKey(key);
  }

  function insertByKey(key) {
    if (opening || drag || currentView !== 'archive') return;
    const disc = discMap.get(key);
    if (!disc) return;
    const rect = sourceRectFor(disc);
    const clone = makeDiscClone(key, rect);
    disc.classList.add('is-dragged');
    insertWithClone(key, disc, clone, rect);
  }

  function insertWithClone(key, disc, clone, rect) {
    if (opening) {
      clone.remove();
      disc.classList.remove('is-dragged');
      return;
    }

    opening = true;
    hasGesture = true;
    currentSourceDisc = disc;
    insertedKey = key;
    startAudio(key);
    playTactile('insert', key);

    const target = hubTarget();
    const dx = target.cx - (rect.left + rect.width / 2);
    const dy = target.cy - (rect.top + rect.height / 2);
    const scale = target.size / rect.width;
    const start = clone.style.transform || 'translate3d(0,0,0) rotate(0deg) scale(1)';
    const mid = `translate3d(${dx * 0.32 - 28}px, ${dy * 0.18 - 96}px, 0) rotate(-42deg) scale(${scale * 1.08})`;
    const end = `translate3d(${dx}px, ${dy}px, 0) rotate(360deg) scale(${scale})`;

    const animation = clone.animate(
      [
        { transform: start, offset: 0 },
        { transform: mid, offset: 0.42 },
        { transform: end, offset: 1 }
      ],
      {
        duration: reduceMotion ? 1 : 560,
        easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)',
        fill: 'forwards'
      }
    );

    animation.finished
      .then(() => {
        clone.remove();
        const cat = catByKey[key];
        hubDisc.className = `hub-disc ${cat.surface}`;
        hubDisc.hidden = false;
        hub.classList.add('has-disc');
        jewel.classList.add('is-closing');

        window.setTimeout(
          () => {
            showLoading(cat, () => {
              openReader(key);
              opening = false;
            });
          },
          reduceMotion ? 20 : 330
        );
      })
      .catch(() => {
        opening = false;
        clone.remove();
        disc.classList.remove('is-dragged');
      });
  }

  function hubTarget() {
    const b = hub.getBoundingClientRect();
    return {
      cx: b.left + b.width / 2,
      cy: b.top + b.height / 2,
      size: b.width * 0.88
    };
  }

  function showLoading(cat, done) {
    const duration = reduceMotion ? 440 : 1450;

    loading.style.setProperty('--accent', cat.accent);
    loadingMeta.textContent = `${cat.no} / ${cat.discText}`;
    loadingProgress.style.transition = 'none';
    loadingProgress.style.width = '0%';
    loading.hidden = false;
    void loadingProgress.offsetWidth;
    loadingProgress.style.transition = `width ${duration}ms cubic-bezier(0.35, 0.1, 0.25, 1)`;
    loadingProgress.style.width = '100%';

    requestAnimationFrame(() => loading.classList.add('is-open'));

    window.setTimeout(() => {
      loading.classList.remove('is-open');
      window.setTimeout(
        () => {
          loading.hidden = true;
          done();
        },
        reduceMotion ? 1 : 230
      );
    }, duration + (reduceMotion ? 0 : 120));
  }

  /* ---------- reader ---------- */

  function openReader(key) {
    const cat = catByKey[key];
    if (!cat) return;

    currentView = 'reader';
    showCategory(key, { audio: false });

    reader.hidden = false;
    reader.setAttribute('role', 'dialog');
    reader.setAttribute('aria-modal', 'true');
    archive.inert = true;
    archive.setAttribute('aria-hidden', 'true');
    document.body.classList.add('is-reading');

    requestAnimationFrame(() => {
      reader.classList.add('is-open');
      reader.focus({ preventScroll: true });
    });

    liveAnnounce(`${cat.title} loaded. ${cat.zh}.`);
  }

  function closeReader() {
    if (currentView !== 'reader') return;

    const source = currentSourceDisc;
    const key = insertedKey;
    currentView = 'archive';

    reader.classList.remove('is-open');
    playTactile('eject', key || 'archive');
    startAudio('archive');
    liveAnnounce('Disc ejected.');

    window.setTimeout(
      () => {
        reader.hidden = true;
        document.body.classList.remove('is-reading');
        archive.inert = false;
        archive.removeAttribute('aria-hidden');
        currentKey = null;
        currentSourceDisc = null;
        insertedKey = null;
        ejectToPile(source, key);
      },
      reduceMotion ? 0 : 280
    );
  }

  function ejectToPile(source, key) {
    jewel.classList.remove('is-closing', 'is-armed');
    hubDisc.hidden = true;
    hubDisc.className = 'hub-disc';
    hub.classList.remove('has-disc');
    hubHint.textContent = 'insert disc';

    if (!source) return;

    const cat = catByKey[key] || catByKey[source.dataset.key];
    if (!cat) {
      source.classList.remove('is-dragged');
      source.focus({ preventScroll: true });
      return;
    }

    const target = sourceRectFor(source);
    const hubRect = hub.getBoundingClientRect();
    const startSize = hubRect.width * 0.88;
    const startLeft = hubRect.left + hubRect.width / 2 - startSize / 2;
    const startTop = hubRect.top + hubRect.height / 2 - startSize / 2;
    const clone = makeDiscClone(cat.key, {
      left: startLeft,
      top: startTop,
      width: startSize,
      height: startSize
    });

    const dx = target.left + target.width / 2 - (startLeft + startSize / 2);
    const dy = target.top + target.height / 2 - (startTop + startSize / 2);
    const scale = target.width / startSize;
    const rotation = homeRotation.get(cat.key) || 0;

    const animation = clone.animate(
      [
        { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)', offset: 0 },
        {
          transform: `translate3d(${dx * 0.24 - 32}px, ${dy * 0.2 - 64}px, 0) rotate(${rotation * 0.5 - 55}deg) scale(${scale * 1.05})`,
          offset: 0.55
        },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rotation + 360}deg) scale(${scale})`,
          offset: 1
        }
      ],
      {
        duration: reduceMotion ? 1 : 640,
        easing: 'cubic-bezier(0.3, 0.8, 0.25, 1)',
        fill: 'forwards'
      }
    );

    const settle = () => {
      clone.remove();
      source.classList.remove('is-dragged');
      source.focus({ preventScroll: true });
    };
    animation.finished.then(settle).catch(settle);
  }

  function showCategory(key, { audio: shouldAudio = true } = {}) {
    const cat = catByKey[key];
    if (!cat) return;

    currentKey = key;
    const disc = discMap.get(key);
    if (disc && currentView === 'reader') {
      if (currentSourceDisc && currentSourceDisc !== disc) {
        currentSourceDisc.classList.remove('is-dragged');
      }
      disc.classList.add('is-dragged');
      currentSourceDisc = disc;
      insertedKey = key;
      hubDisc.className = `hub-disc ${cat.surface}`;
      hubDisc.hidden = false;
      hub.classList.add('has-disc');
    }
    reader.style.setProperty('--accent', cat.accent);
    docEyebrow.textContent = `track ${cat.no} · side a`;
    docTitle.textContent = cat.title;
    docZh.textContent = cat.zh;
    docAvatar.hidden = key !== 'about';
    docNote.textContent = cat.note;
    docBody.innerHTML = cat.body;
    readerMark.textContent = `disc ${cat.no} / 05 · ${cat.discText}`;
    setActiveRail(key);
    requestAnimationFrame(scrollRailToActive);
    doc.scrollTop = 0;
    prepareReveal();

    if (shouldAudio) startAudio(key);
    else refreshAudioUI();
  }

  function prepareReveal() {
    docBody.querySelectorAll('.reveal').forEach((el) => el.classList.remove('reveal'));

    let items = [];
    const timeline = docBody.querySelector('.timeline');
    const works = docBody.querySelector('.works');
    const groups = docBody.querySelector('.skill-groups');

    if (timeline) items = [...timeline.querySelectorAll('.entry')];
    else if (works) items = [...works.querySelectorAll('.work')];
    else if (groups) items = [...groups.querySelectorAll('section')];
    else items = [...docBody.children];

    const aside = docBody.querySelector('.aside-note');
    if (aside && !items.includes(aside)) items.push(aside);

    items.forEach((item, index) => {
      item.classList.add('reveal');
      item.style.setProperty('--i', String(index));
    });

    doc.classList.remove('is-entering');
    void doc.offsetWidth;
    doc.classList.add('is-entering');

    window.clearTimeout(docEnterTimer);
    docEnterTimer = window.setTimeout(() => {
      doc.classList.remove('is-entering');
    }, 1800);
  }

  function liveAnnounce(message) {
    live.textContent = '';
    window.setTimeout(() => {
      live.textContent = message;
    }, 30);
  }

  /* ---------- audio ---------- */

  function ensureAudioContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      try {
        audioCtx = new AC();
      } catch {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function cancelFade() {
    if (volumeTimer !== null) {
      window.clearInterval(volumeTimer);
      volumeTimer = null;
    }
    if (volumeResolve) {
      const resolve = volumeResolve;
      volumeResolve = null;
      resolve();
    }
  }

  function fadeAudioTo(target, duration) {
    cancelFade();

    const from = audio.volume;
    if (duration <= 0 || Math.abs(from - target) < 0.01) {
      audio.volume = target;
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      const started = performance.now();
      volumeResolve = resolve;
      volumeTimer = window.setInterval(() => {
        const t = Math.min(1, (performance.now() - started) / duration);
        audio.volume = from + (target - from) * t;
        if (t >= 1) {
          window.clearInterval(volumeTimer);
          volumeTimer = null;
          volumeResolve = null;
          resolve();
        }
      }, 30);
    });
  }

  function startAudio(key) {
    const track = TRACKS[key];
    if (!track) return;

    currentTrackKey = key;
    const token = ++audioToken;

    if (!soundEnabled) {
      audioMode = 'off';
      refreshAudioUI();
      return;
    }

    if (audioMode === 'file' && currentAudioFile === track.file && !audio.paused) {
      refreshAudioUI();
      return;
    }

    audioMode = 'pending';
    refreshAudioUI();

    const begin = () => {
      if (token !== audioToken || !soundEnabled) return;

      audio.pause();
      audio.volume = 0;
      audio.removeAttribute('src');
      audio.load();

      const fail = (err) => {
        if (token !== audioToken) return;
        audio.pause();
        audio.volume = 0;
        const blocked =
          err && (err.name === 'NotAllowedError' || err.name === 'SecurityError');
        if (blocked || !hasGesture) {
          audioMode = 'pending';
          refreshAudioUI();
          return;
        }
        currentAudioFile = null;
        startGenerative(key);
      };

      const onError = () => {
        audio.removeEventListener('error', onError);
        fail(new Error('audio-missing'));
      };
      audio.addEventListener('error', onError, { once: true });

      audio.src = track.file;
      audio.load();

      const playPromise = audio.play();
      if (!playPromise || typeof playPromise.then !== 'function') {
        audio.removeEventListener('error', onError);
        fail(new Error('audio-missing'));
        return;
      }

      playPromise
        .then(() => {
          audio.removeEventListener('error', onError);
          if (token !== audioToken || !soundEnabled) return;
          stopGenerative();
          currentAudioFile = track.file;
          audioMode = 'file';
          fadeAudioTo(0.6, 900);
          refreshAudioUI();
        })
        .catch((err) => {
          audio.removeEventListener('error', onError);
          fail(err);
        });
    };

    if (audio.paused || audio.volume === 0) begin();
    else fadeAudioTo(0, 220).then(() => begin());
  }

  function setSoundEnabled(value) {
    soundEnabled = value;

    if (!value) {
      audioToken += 1;
      cancelFade();
      audio.pause();
      audio.volume = 0;
      stopGenerative();
      audioMode = 'off';
      refreshAudioUI();
    } else {
      startAudio(currentView === 'reader' && currentKey ? currentKey : 'archive');
    }
  }

  function onSoundClick() {
    hasGesture = true;
    ensureAudioContext();
    const key = currentView === 'reader' && currentKey ? currentKey : 'archive';
    if (!soundEnabled) {
      setSoundEnabled(true);
      playTactile('toggle', key);
      return;
    }

    playTactile('toggle', key);
    if (audioMode === 'file' || audioMode === 'generative') {
      setSoundEnabled(false);
    } else {
      startAudio(key);
    }
  }

  function onIntroClick() {
    hasGesture = true;
    ensureAudioContext();
    const key = 'archive';
    if (soundEnabled && (audioMode === 'file' || audioMode === 'generative')) {
      playTactile('toggle', key);
      setSoundEnabled(false);
    } else {
      soundEnabled = true;
      startAudio(key);
      playTactile('toggle', key);
    }
  }

  function getNoiseBuffer(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 0.6);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return buffer;
  }

  function getImpulse(ctx) {
    if (impulseBuffer) return impulseBuffer;
    const length = Math.floor(ctx.sampleRate * 2.4);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < data.length; i += 1) {
        const t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6);
      }
    }
    impulseBuffer = impulse;
    return impulse;
  }

  function ensureSfxBus(ctx) {
    if (!sfxBus) {
      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.36;
      sfxBus.connect(ctx.destination);
    }
    return sfxBus;
  }

  function playTactile(kind = 'tap', key = 'archive') {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const bed = BEDS[key] || BEDS.archive;
    const bus = ensureSfxBus(ctx);
    const now = ctx.currentTime;

    const transient = (frequency, q, peak, duration) => {
      const source = ctx.createBufferSource();
      source.buffer = getNoiseBuffer(ctx);
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.setValueAtTime(frequency, now);
      band.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      source.connect(band);
      band.connect(gain);
      gain.connect(bus);
      source.start(now);
      source.stop(now + duration + 0.05);
      return band;
    };

    if (kind === 'insert') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(bed.root * 0.8, now);
      osc.frequency.exponentialRampToValueAtTime(bed.root * 0.45, now + 0.12);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.1, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.25);
      transient(2600 + bed.root * 3, 0.7, 0.055, 0.055);
      return;
    }

    if (kind === 'eject') {
      const band = transient(1800, 0.5, 0.028, 0.2);
      band.frequency.exponentialRampToValueAtTime(620, now + 0.2);
      return;
    }

    if (kind === 'switch') {
      transient(2400 + bed.root * 6, 1.2, 0.045, 0.035);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = bed.root * 8;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.028, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.1);
      return;
    }

    transient(1800 + bed.root * 5, 0.9, 0.035, 0.03);
  }

  function startGenerative(key) {
    const ctx = ensureAudioContext();
    if (!ctx) {
      audioMode = 'pending';
      refreshAudioUI();
      return;
    }

    stopGenerative();

    const bed = BEDS[key] || BEDS.archive;
    const master = ctx.createGain();
    master.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = bed.filter;
    filter.Q.value = 0.55;
    master.connect(filter);

    const dry = ctx.createGain();
    dry.gain.value = 0.82;
    filter.connect(dry);
    dry.connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = getImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.26;
    filter.connect(reverb);
    reverb.connect(wet);
    wet.connect(ctx.destination);

    const nodes = [];

    bed.chord.forEach((semitone, index) => {
      const osc = ctx.createOscillator();
      osc.type = index % 2 ? 'sine' : 'triangle';
      osc.frequency.value = bed.root * Math.pow(2, semitone / 12);
      osc.detune.value = (index - 2) * 4;
      const gain = ctx.createGain();
      gain.gain.value = 0.055 / (1 + index * 0.85);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      nodes.push(osc);
    });

    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = bed.airFreq;
    noiseFilter.Q.value = 0.55;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = bed.air;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();
    nodes.push(noise);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = bed.lfo;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    nodes.push(lfo);

    const timers = [];
    let step = 0;

    const playLead = () => {
      if (!generativeAudio || generativeAudio.ctx !== ctx) return;
      const noteIndex = bed.motif[step % bed.motif.length] % bed.scale.length;
      const frequency = bed.root * Math.pow(2, bed.scale[noteIndex] / 12 + bed.octave);
      const at = ctx.currentTime + 0.02;

      const osc = ctx.createOscillator();
      osc.type = bed.lead;
      osc.frequency.setValueAtTime(frequency, at);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(bed.leadGain, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + bed.release);
      osc.connect(gain);
      gain.connect(master);
      osc.start(at);
      osc.stop(at + bed.release + 0.05);

      if (bed.pulse > 0) {
        const pulse = ctx.createOscillator();
        pulse.type = 'sine';
        pulse.frequency.setValueAtTime(bed.root, at);
        const pulseGain = ctx.createGain();
        pulseGain.gain.setValueAtTime(0.0001, at);
        pulseGain.gain.exponentialRampToValueAtTime(bed.pulse, at + 0.008);
        pulseGain.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
        pulse.connect(pulseGain);
        pulseGain.connect(master);
        pulse.start(at);
        pulse.stop(at + 0.25);
      }

      step += 1;
    };

    const leadTimer = window.setInterval(playLead, bed.step * 1000);
    timers.push(leadTimer);
    const firstLead = window.setTimeout(playLead, 800);
    timers.push(firstLead);

    const now = ctx.currentTime;
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.4, now + 2.4);

    generativeAudio = { ctx, master, filter, dry, reverb, wet, nodes, timers };
    audioMode = 'generative';
    refreshAudioUI();
  }

  function stopGenerative() {
    if (!generativeAudio) return;
    const { ctx, master, filter, dry, reverb, wet, nodes, timers } = generativeAudio;
    generativeAudio = null;

    timers.forEach((timer) => {
      window.clearTimeout(timer);
      window.clearInterval(timer);
    });

    try {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, 0.12);
      window.setTimeout(() => {
        nodes.forEach((node) => {
          try {
            node.stop();
          } catch {
            /* already stopped */
          }
        });
        [master, filter, dry, reverb, wet].forEach((node) => {
          try {
            node.disconnect();
          } catch {
            /* already disconnected */
          }
        });
      }, 700);
    } catch {
      /* context already gone */
    }
  }

  function refreshAudioUI() {
    const track = TRACKS[currentTrackKey] || TRACKS.archive;
    const bed = BEDS[currentTrackKey] || BEDS.archive;
    const playing = soundEnabled && (audioMode === 'file' || audioMode === 'generative');

    [soundToggle, soundToggleReader].forEach((button) => {
      button.classList.toggle('is-off', !soundEnabled);
      button.setAttribute('aria-pressed', String(soundEnabled));
      const label = button.querySelector('.sound-label');
      if (label) label.textContent = soundEnabled ? 'Sound on' : 'Sound off';
      button.setAttribute('aria-label', soundEnabled ? 'Turn sound off' : 'Turn sound on');
    });

    introPlay.classList.toggle('is-on', playing);
    introPlay.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    introPlay.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    introPlay.setAttribute('title', playing ? 'Pause music' : 'Play music');

    const mini = '<span class="mini-disc" aria-hidden="true"></span>';
    nowEl.classList.toggle('is-playing', playing);

    if (!soundEnabled) {
      nowEl.innerHTML = `${mini}now playing — sound off`;
      audioHint.textContent = 'sound off · turn it on to hear this disc';
    } else if (audioMode === 'file') {
      nowEl.innerHTML = `${mini}now playing — ${titleLink(track)} · ${track.artist}`;
      audioHint.innerHTML = `bgm · ${titleLink(track)} — ${track.artist}`;
    } else if (audioMode === 'generative') {
      nowEl.innerHTML = `${mini}now playing — ${bed.title} · original score`;
      audioHint.innerHTML = `generative bgm · add ${fileName(track)} for “${track.title}” · ${neteaseLink(track)}`;
    } else {
      nowEl.innerHTML = `${mini}queued — ${track.title}`;
      audioHint.innerHTML = `bgm · add ${fileName(track)} to start · ${neteaseLink(track)}`;
    }

    if (!soundEnabled) {
      archiveTrack.innerHTML = 'sound off <span aria-hidden="true">·</span> click to enable';
    } else if (audioMode === 'file') {
      archiveTrack.innerHTML = `now playing <span aria-hidden="true">·</span> ${titleLink(track)}`;
    } else if (audioMode === 'generative') {
      archiveTrack.innerHTML = `original score <span aria-hidden="true">·</span> ${bed.title}`;
    } else {
      archiveTrack.innerHTML = 'sound on <span aria-hidden="true">·</span> click a disc';
    }
  }

  function unlockAudio(event) {
    if (event?.target instanceof Element && event.target.closest('#sound-toggle, #sound-toggle-reader, #intro-play')) return;
    if (!soundEnabled) return;
    ensureAudioContext();
    if (audioMode === 'file' || audioMode === 'generative') return;
    hasGesture = true;
    startAudio(currentTrackKey || 'archive');
  }

  /* ---------- copy email ---------- */

  async function copyText(text, button) {
    playTactile('copy', currentKey || 'archive');
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'copied';
    } catch {
      button.textContent = 'select & copy';
    }
    window.setTimeout(() => {
      button.textContent = original;
    }, 1600);
  }

  /* ---------- events ---------- */

  rail.addEventListener('click', (event) => {
    const item = event.target.closest('.rail-item');
    if (!item || !item.dataset.key || item.dataset.key === currentKey) return;
    playTactile('switch', item.dataset.key);
    showCategory(item.dataset.key, { audio: true });
  });

  docBody.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn);
      return;
    }
    if (event.target.closest('a')) {
      playTactile('tap', currentKey || 'archive');
    }
  });

  soundToggle.addEventListener('click', onSoundClick);
  soundToggleReader.addEventListener('click', onSoundClick);
  introPlay.addEventListener('click', onIntroClick);
  ejectBtn.addEventListener('click', closeReader);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && currentView === 'reader') {
      if (document.body.classList.contains('music-open')) return;
      closeReader();
    }
  });

  window.addEventListener('musicroom:audio', (event) => {
    if (!soundEnabled || audioMode !== 'file') return;
    fadeAudioTo(event.detail && event.detail.active ? 0.16 : 0.6, 650);
  });

  window.addEventListener('pointerdown', unlockAudio, { capture: true });
  window.addEventListener('keydown', unlockAudio, { capture: true });

  window.addEventListener('resize', () => {
    if (currentView === 'reader') requestAnimationFrame(scrollRailToActive);
  });

  /* ---------- start ---------- */

  buildPile();
  buildRail();
  refreshAudioUI();
  pile.addEventListener('pointermove', onPilePointerMove);
  setupPointerMotion();

  if (reduceMotion) {
    archive.classList.remove('is-booting');
  } else {
    window.setTimeout(() => archive.classList.remove('is-booting'), 260);
  }

  window.setTimeout(() => {
    startAudio('archive');
  }, 120);
})();
