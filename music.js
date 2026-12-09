(() => {
  'use strict';

  const root = document.getElementById('music-root');
  if (!root) return;

  const DATA_URL = 'music/albums.json';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    albums: [],
    covers: new Map(),
    cards: [],
    layout: null,
    offset: 3,
    target: 3,
    snapTimer: 0,
    raf: 0,
    open: false,
    detail: false,
    detailIndex: -1,
    trackIndex: 0,
    playing: false,
    elapsed: 0,
    lastCenter: -1,
    trigger: null,
    suppressClick: false,
    pendingOpen: 0,
    initializedOffset: false,
    suppressDetailClick: false,
    detailTransition: false
  };

  const els = {};
  let loadPromise = null;
  let ticker = 0;
  let resizeTimer = 0;

  /* ---------- small helpers ---------- */

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.round(seconds));
    return `${Math.floor(total / 60)}:${pad2(total % 60)}`;
  }

  function rgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function luminance(hex) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function makeRng(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value + 0x6d2b79f5) | 0;
      let t = Math.imul(value ^ (value >>> 15), 1 | value);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  /* ---------- cover art ---------- */

  const S = 768;

  function setFont(ctx, size, weight = 700, family = '"Helvetica Neue", Helvetica, Arial, sans-serif') {
    ctx.font = `${weight} ${size}px ${family}`;
  }

  function wrapTitle(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function drawMotif(ctx, album, rng) {
    const [bg, ink, accent, mute] = album.colors;
    const mode = album.motif || 'sun';

    if (mode === 'sun') {
      ctx.fillStyle = rgba(accent, 0.92);
      ctx.beginPath();
      ctx.arc(S * 0.66, S * 0.39, S * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rgba(ink, 0.22);
      ctx.lineWidth = 1.4;
      for (let i = 1; i <= 5; i += 1) {
        ctx.beginPath();
        ctx.arc(S * 0.66, S * 0.39, S * (0.2 + i * 0.045), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = rgba(ink, 0.5);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(S * 0.08, S * 0.55);
      ctx.lineTo(S * 0.58, S * 0.55);
      ctx.stroke();
      ctx.fillStyle = rgba(mute, 0.85);
      ctx.beginPath();
      ctx.arc(S * 0.22, S * 0.25, S * 0.055, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mode === 'wave') {
      for (let line = 0; line < 7; line += 1) {
        ctx.strokeStyle = rgba(line % 3 === 0 ? accent : mute, 0.18 + line * 0.055);
        ctx.lineWidth = 1 + line * 0.9;
        ctx.beginPath();
        const base = S * 0.24 + line * S * 0.035;
        const amp = S * (0.02 + line * 0.006);
        for (let x = 0; x <= S; x += 6) {
          const y = base + Math.sin((x / S) * Math.PI * 2 + line * 0.7) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = rgba(ink, 0.9);
      ctx.beginPath();
      ctx.arc(S * 0.78, S * 0.3, S * 0.035, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mode === 'grid') {
      ctx.strokeStyle = rgba(ink, 0.13);
      ctx.lineWidth = 1;
      for (let i = 1; i < 16; i += 1) {
        const p = (S / 16) * i;
        ctx.beginPath();
        ctx.moveTo(p, S * 0.12);
        ctx.lineTo(p, S * 0.62);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(S * 0.08, p);
        ctx.lineTo(S * 0.92, p);
        ctx.stroke();
      }
      ctx.fillStyle = rgba(accent, 0.9);
      ctx.fillRect(S * 0.57, S * 0.16, S * 0.27, S * 0.27);
      ctx.fillStyle = rgba(mute, 0.82);
      ctx.beginPath();
      ctx.arc(S * 0.31, S * 0.34, S * 0.115, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = rgba(ink, 0.9);
      ctx.beginPath();
      ctx.arc(S * 0.57, S * 0.16, S * 0.028, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mode === 'bars') {
      const count = 15;
      const width = (S * 0.74) / (count * 1.7);
      const base = S * 0.6;
      for (let i = 0; i < count; i += 1) {
        const height = S * (0.06 + rng() * 0.3);
        ctx.fillStyle = rgba(i % 5 === 2 ? accent : i % 3 === 0 ? mute : ink, i % 5 === 2 ? 0.95 : 0.55);
        ctx.fillRect(S * 0.13 + i * width * 1.7, base - height, width, height);
      }
      ctx.strokeStyle = rgba(ink, 0.35);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(S * 0.1, base);
      ctx.lineTo(S * 0.9, base);
      ctx.stroke();
    }

    if (mode === 'orb') {
      const grad = ctx.createRadialGradient(S * 0.62, S * 0.36, S * 0.02, S * 0.62, S * 0.36, S * 0.26);
      grad.addColorStop(0, rgba(accent, 0.98));
      grad.addColorStop(0.55, rgba(accent, 0.62));
      grad.addColorStop(1, rgba(accent, 0));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = rgba(ink, 0.35);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(S * 0.62, S * 0.36, S * 0.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = rgba(mute, 0.9);
      ctx.beginPath();
      ctx.arc(S * 0.27, S * 0.28, S * 0.07, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mode === 'glitch') {
      for (let i = 0; i < 11; i += 1) {
        const y = S * 0.13 + i * S * 0.043;
        const h = S * (0.008 + rng() * 0.03);
        const x = S * (0.08 + rng() * 0.42);
        const w = S * (0.1 + rng() * 0.4);
        const palette = [accent, mute, ink];
        ctx.fillStyle = rgba(palette[i % 3], 0.32 + rng() * 0.5);
        ctx.fillRect(x, y, w, h);
      }
      ctx.strokeStyle = rgba(ink, 0.55);
      ctx.lineWidth = 2;
      ctx.strokeRect(S * 0.56, S * 0.16, S * 0.27, S * 0.27);
      ctx.strokeStyle = rgba(accent, 0.65);
      ctx.strokeRect(S * 0.58, S * 0.18, S * 0.27, S * 0.27);
      ctx.globalAlpha = 0.05;
      ctx.fillStyle = ink;
      for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 1);
      ctx.globalAlpha = 1;
    }

    if (mode === 'type') {
      const letter = album.title.trim().charAt(0).toUpperCase();
      setFont(ctx, S * 0.62, 800, 'Georgia, "Times New Roman", serif');
      ctx.fillStyle = rgba(ink, 0.92);
      ctx.fillText(letter, S * 0.16, S * 0.56);
      ctx.strokeStyle = rgba(accent, 0.9);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(S * 0.72, S * 0.32, S * 0.13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = rgba(mute, 0.85);
      ctx.fillRect(S * 0.62, S * 0.5, S * 0.24, S * 0.012);
    }
  }

  function makeCover(album) {
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');
    const [bg, ink, accent, mute] = album.colors;
    const rng = makeRng(hashSeed(album.id));

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    drawMotif(ctx, album, rng);

    // bottom scrim keeps the typography legible over the artwork
    const scrim = ctx.createLinearGradient(0, S * 0.52, 0, S);
    scrim.addColorStop(0, rgba(bg, 0));
    scrim.addColorStop(0.55, rgba(bg, 0.72));
    scrim.addColorStop(1, rgba(bg, 0.94));
    ctx.fillStyle = scrim;
    ctx.fillRect(0, S * 0.5, S, S * 0.5);

    // grain
    for (let i = 0; i < 1500; i += 1) {
      ctx.fillStyle = rgba(ink, 0.035);
      ctx.fillRect(rng() * S, rng() * S, 1.2, 1.2);
    }

    const lightBg = luminance(bg) > 0.55;
    const text = lightBg ? ink : ink;

    // header
    ctx.fillStyle = rgba(text, 0.82);
    setFont(ctx, S * 0.022, 600);
    const artist = album.artist.toUpperCase();
    ctx.fillText(artist, S * 0.08, S * 0.085);
    setFont(ctx, S * 0.02, 500);
    ctx.textAlign = 'right';
    ctx.fillStyle = rgba(text, 0.6);
    ctx.fillText(`${album.catalog} / ${album.year}`, S * 0.92, S * 0.085);
    ctx.textAlign = 'left';

    ctx.strokeStyle = rgba(text, 0.24);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(S * 0.08, S * 0.105);
    ctx.lineTo(S * 0.92, S * 0.105);
    ctx.stroke();

    // title, wrapped and fitted
    let size = S * 0.105;
    let lines = [];
    const maxWidth = S * 0.84;
    for (let attempt = 0; attempt < 22; attempt += 1) {
      setFont(ctx, size, 700);
      lines = wrapTitle(ctx, album.title.toUpperCase(), maxWidth);
      if (lines.length <= 2) break;
      size -= S * 0.004;
    }
    if (lines.length > 2) lines = lines.slice(0, 2);

    const lineHeight = size * 0.95;
    let baseline = S * 0.86;
    ctx.fillStyle = rgba(text, 0.96);
    for (let i = lines.length - 1; i >= 0; i -= 1) {
      ctx.fillText(lines[i], S * 0.08, baseline);
      baseline -= lineHeight;
    }

    // footer
    ctx.fillStyle = rgba(text, 0.6);
    setFont(ctx, S * 0.018, 500);
    ctx.fillText('FIELD NOTES', S * 0.08, S * 0.92);
    ctx.textAlign = 'right';
    ctx.fillText(album.genre.toUpperCase(), S * 0.92, S * 0.92);
    ctx.textAlign = 'left';

    // frame
    ctx.strokeStyle = rgba(text, 0.18);
    ctx.strokeRect(S * 0.03, S * 0.03, S * 0.94, S * 0.94);

    return canvas.toDataURL('image/jpeg', 0.92);
  }

  function buildCovers() {
    state.albums.forEach((album) => {
      if (album.cover) {
        state.covers.set(album.id, album.cover);
        return;
      }
      if (!state.covers.has(album.id)) {
        state.covers.set(album.id, makeCover(album));
      }
    });
  }

  /* ---------- data ---------- */

  function loadAlbums() {
    if (loadPromise) return loadPromise;
    loadPromise = fetch(DATA_URL, { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`album data ${response.status}`);
        return response.json();
      })
      .then((data) => {
        state.albums = Array.isArray(data.albums) ? data.albums : [];
        buildCovers();
        buildRoom();
        hydrateShelves();
      })
      .catch((error) => {
        console.warn('Field notes: could not load album data.', error);
      });
    return loadPromise;
  }

  /* ---------- entry shelves ---------- */

  function hydrateShelves() {
    document.querySelectorAll('[data-music-shelf]').forEach((shelf) => {
      if (shelf.dataset.ready || !state.albums.length) return;
      shelf.dataset.ready = '1';
      const pickIds = ['oasis-definitely-maybe', 'mayday-2006', 'taylor-lover', 'queen-absolute-greatest', 'taylor-midnights'];
      const picks = pickIds
        .map((id) => state.albums.find((album) => album.id === id))
        .filter(Boolean);
      state.albums.forEach((album) => {
        if (picks.length < 5 && !picks.includes(album)) picks.push(album);
      });
      picks.slice(0, 5).forEach((album) => {
        const img = document.createElement('img');
        img.className = 'shelf-cover';
        img.src = state.covers.get(album.id) || '';
        img.alt = '';
        img.draggable = false;
        shelf.appendChild(img);
      });
    });
  }

  /* ---------- room shell ---------- */

  function buildRoom() {
    if (els.room) return;

    root.innerHTML = `
      <section class="music-room" id="music-room" hidden aria-label="Field notes record wall" tabindex="-1">
        <header class="music-top">
          <div class="music-top-left">
            <button class="music-back" id="music-back" type="button" hidden>← records</button>
            <p class="music-title" id="music-title">Field Notes <span>— record wall</span></p>
          </div>
          <p class="music-mark" id="music-mark">field notes / side b</p>
          <button class="music-close" id="music-close" type="button">close ✕</button>
        </header>
        <div class="music-body">
          <div class="music-wall" id="music-wall">
            <p class="music-kicker">field notes / record wall · ${pad2(state.albums.length)} records</p>
            <div class="record-stage"><div class="record-grid" id="record-grid"></div></div>
            <div class="record-caption">
              <span class="record-caption-title" id="record-caption-title"></span>
              <span class="record-caption-meta" id="record-caption-meta"></span>
            </div>
            <p class="record-hint">drag / scroll to flip · click a cover to open · esc to leave</p>
          </div>
          <article class="music-detail" id="music-detail" hidden aria-hidden="true"></article>
        </div>
      </section>`;

    els.room = document.getElementById('music-room');
    els.wall = document.getElementById('music-wall');
    els.grid = document.getElementById('record-grid');
    els.detail = document.getElementById('music-detail');
    els.back = document.getElementById('music-back');
    els.close = document.getElementById('music-close');
    els.title = document.getElementById('music-title');
    els.mark = document.getElementById('music-mark');
    els.captionTitle = document.getElementById('record-caption-title');
    els.captionMeta = document.getElementById('record-caption-meta');

    els.back.addEventListener('click', closeDetail);
    els.close.addEventListener('click', closeRoom);

    bindWall();
    bindDetail();

    buildCards();
    measureLayout();
    window.addEventListener('resize', onResize, { passive: true });

    if (prefersReducedMotion.matches) {
      els.room.classList.add('no-motion');
    }
  }

  function buildCards() {
    state.cards = [];
    els.grid.innerHTML = '';
    state.albums.forEach((album, index) => {
      const card = document.createElement('div');
      card.className = 'record-card';
      card.dataset.index = String(index);
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${album.title} by ${album.artist}`);
      card.style.setProperty('--dim', '1');
      card.style.setProperty('--sat', '1');
      const cover = state.covers.get(album.id) || '';
      const spine = `${album.title} — ${album.artist}`;
      card.innerHTML = `
        <div class="record-body">
          <div class="record-face record-face--front"><img src="${cover}" alt="${album.title} album cover" draggable="false"></div>
          <div class="record-face record-face--back"></div>
          <div class="record-face record-face--left"><span class="spine-text">${spine}</span></div>
          <div class="record-face record-face--right"><span class="spine-text">${spine}</span></div>
          <div class="record-face record-face--top"></div>
          <div class="record-face record-face--bottom"></div>
        </div>`;
      els.grid.appendChild(card);

      const front = card.querySelector('.record-face--front');
      card.addEventListener('click', () => onCardClick(index));
      card.addEventListener('pointerenter', () => {
        if (state.detail) return;
        front.dataset.hover = '1';
        front.style.setProperty('--dim', '1.06');
        front.style.setProperty('--sat', '1');
      });
      card.addEventListener('pointerleave', () => {
        delete front.dataset.hover;
      });

      state.cards.push(card);
    });
    updateCaption(true);
  }

  /* ---------- wall geometry ---------- */

  function measureLayout() {
    if (!els.wall) return;
    const width = els.wall.clientWidth;
    const height = els.wall.clientHeight;
    if (!width) return;
    const mobile = width < 720;
    const cardW = mobile
      ? clamp(width * 0.54, 148, 262)
      : clamp(width * 0.235, 214, 344);
    const cardH = cardW;
    const cardD = clamp(cardW * 0.16, 24, 58);
    const step = mobile ? 0.3 : 0.2;
    const radius = mobile ? Math.max(520, width * 1.35) : Math.max(1180, width * 1.08);

    state.layout = { width, height, cardW, cardH, cardD, step, radius, mobile };

    els.wall.style.perspective = mobile ? '1150px' : '1800px';
    els.grid.style.setProperty('--card-w', `${cardW.toFixed(2)}px`);
    els.grid.style.setProperty('--card-h', `${cardH.toFixed(2)}px`);
    els.grid.style.setProperty('--card-d', `${cardD.toFixed(2)}px`);
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measureLayout, 120);
  }

  function updateCards() {
    if (!state.layout) return;
    const { step, radius, cardW } = state.layout;
    const offset = state.offset;
    state.cards.forEach((card, index) => {
      const delta = index - offset;
      const angle = delta * step;
      const abs = Math.abs(angle);
      const x = Math.sin(angle) * radius;
      const z = -(1 - Math.cos(angle)) * radius;
      const y = abs * cardW * 0.09;
      const rotY = -(angle * 180) / Math.PI * 0.82;
      const centerBoost = Math.max(0, 1 - abs / step) * 0.1;
      const scale = 1 + centerBoost - Math.min(abs * 0.1, 0.16);

      card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.visibility = abs > 1.18 ? 'hidden' : 'visible';

      const dim = clamp(1 - abs * 0.17, 0.62, 1);
      const front = card.querySelector('.record-face--front');
      if (front && !front.dataset.hover) {
        front.style.setProperty('--dim', dim.toFixed(3));
        front.style.setProperty('--sat', (1 - Math.min(abs * 0.08, 0.3)).toFixed(3));
      }
    });

    const center = clamp(Math.round(offset), 0, state.albums.length - 1);
    if (center !== state.lastCenter) {
      state.lastCenter = center;
      updateCaption();
    }
  }

  function updateCaption(force = false) {
    if (!state.albums.length) return;
    const index = force ? clamp(Math.round(state.target), 0, state.albums.length - 1) : state.lastCenter;
    const album = state.albums[index];
    if (!album) return;
    els.captionTitle.textContent = album.title;
    els.captionMeta.textContent = `${album.artist} · ${album.year} · ${album.genre}`;
  }

  function snapSoon(delay = 180) {
    clearTimeout(state.snapTimer);
    state.snapTimer = setTimeout(() => {
      state.target = clamp(Math.round(state.target), 0, state.albums.length - 1);
    }, delay);
  }

  /* ---------- wall input ---------- */

  function bindWall() {
    const drag = { active: false, startX: 0, startTarget: 0, moved: 0, captured: false, pointerId: null };

    els.wall.addEventListener('pointerdown', (event) => {
      if (state.detail || event.button !== 0) return;
      drag.active = true;
      drag.startX = event.clientX;
      drag.startTarget = state.target;
      drag.moved = 0;
      drag.captured = false;
      drag.pointerId = event.pointerId;
    });

    els.wall.addEventListener('pointermove', (event) => {
      if (!drag.active) return;
      const dx = event.clientX - drag.startX;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      if (!drag.captured && drag.moved > 7) {
        drag.captured = true;
        try {
          els.wall.setPointerCapture(drag.pointerId);
        } catch (error) {
          /* ignore */
        }
      }
      const perCard = state.layout.cardW * 0.86;
      state.target = clamp(drag.startTarget - dx / perCard, 0, state.albums.length - 1);
    });

    const endDrag = (event) => {
      if (!drag.active) return;
      drag.active = false;
      if (drag.moved > 7) {
        state.suppressClick = true;
        setTimeout(() => {
          state.suppressClick = false;
        }, 0);
      } else if (event) {
        const hit = cardAtPoint(event.clientX, event.clientY);
        if (hit >= 0) onCardClick(hit);
      }
      state.target = clamp(Math.round(state.target), 0, state.albums.length - 1);
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', () => endDrag(null));

    els.wall.addEventListener('wheel', (event) => {
      if (state.detail) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      state.target = clamp(state.target + delta * 0.0024, 0, state.albums.length - 1);
      snapSoon();
    }, { passive: false });

    document.addEventListener('keydown', (event) => {
      if (!state.open) return;
      if (event.key === 'Escape') {
        if (state.detail) closeDetail();
        else closeRoom();
        return;
      }
      if (state.detail) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        state.target = clamp(Math.round(state.target) + direction, 0, state.albums.length - 1);
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onCardClick(clamp(Math.round(state.target), 0, state.albums.length - 1));
      }
    });
  }

  function onCardClick(index) {
    if (state.suppressClick || state.detail || state.pendingOpen) return;
    if (Math.abs(index - state.target) > 0.35) {
      state.target = index;
      state.pendingOpen = window.setTimeout(() => {
        state.pendingOpen = 0;
        if (state.open) openDetail(index);
      }, prefersReducedMotion.matches ? 0 : 420);
    } else {
      openDetail(index);
    }
  }

  function cardAtPoint(x, y) {
    const direct = document.elementFromPoint(x, y);
    const directCard = direct && direct.closest('.record-card');
    if (directCard && els.grid.contains(directCard)) return Number(directCard.dataset.index);

    let best = -1;
    let bestDistance = Infinity;
    state.cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (x < rect.left - 8 || x > rect.right + 8 || y < rect.top - 8 || y > rect.bottom + 8) return;
      const distance = Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  }

  /* ---------- detail ---------- */

  function totalMinutes(album) {
    const seconds = album.tracks.reduce((sum, track) => sum + track.duration, 0);
    return Math.round(seconds / 60);
  }

  function detailView() {
    let view = els.detail.querySelector(':scope > .detail-view');
    if (!view) {
      view = document.createElement('div');
      view.className = 'detail-view';
      els.detail.appendChild(view);
    }
    return view;
  }

  function renderDetail(index) {
    const album = state.albums[index];
    const cover = state.covers.get(album.id) || '';
    const total = totalMinutes(album);

    els.detail.style.setProperty('--detail-bg', album.colors[0]);
    els.detail.style.setProperty('--detail-ink', album.colors[1]);
    els.detail.style.setProperty('--detail-accent', album.colors[2]);
    els.room.style.setProperty('--detail-bg', album.colors[0]);
    els.room.style.setProperty('--detail-ink', album.colors[1]);

    detailView().innerHTML = `
      <div class="detail-scroll">
        <div class="detail-inner">
          <div class="detail-cover">
            <img src="${cover}" alt="${album.title} album cover" draggable="false">
            <div class="detail-cover-meta">
              <span>${album.catalog}</span>
              <span>${album.year}</span>
            </div>
          </div>
          <div class="detail-info">
            <p class="detail-kicker">field notes / side b · ${album.catalog}</p>
            <h2>${album.title}</h2>
            <p class="detail-artist">${album.artist}</p>
            <p class="detail-sub">${album.genre} · ${album.tracks.length} tracks · ${total} min</p>
            <div class="detail-actions">
              <button class="album-play" type="button" data-player="toggle">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg>
                <span class="album-play-label">Play album</span>
              </button>
              <button type="button" data-player="shuffle">Shuffle</button>
            </div>
            <ol class="track-list">
              ${album.tracks.map((track, trackIndex) => `
                <li class="track-row" data-track="${trackIndex}">
                  <span class="track-no">${pad2(trackIndex + 1)}</span>
                  <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="track-name">${track.title}</span>
                  <span class="track-time">${formatTime(track.duration)}</span>
                </li>`).join('')}
            </ol>
            <p class="detail-footnote">a personal shelf · field notes, side b</p>
          </div>
        </div>
      </div>
      <footer class="player-bar" id="player-bar">
        <div class="player-track">
          <span class="player-thumb"><img src="${cover}" alt=""></span>
          <span class="player-meta">
            <strong id="player-title">${album.tracks[0].title}</strong>
            <span id="player-artist">${album.artist}</span>
          </span>
        </div>
        <div class="player-controls">
          <button type="button" data-player="prev" aria-label="Previous track">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14M19 5l-10 7 10 7V5Z" fill="currentColor"/></svg>
          </button>
          <button type="button" class="player-toggle" data-player="toggle" aria-label="Play track">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg>
          </button>
          <button type="button" data-player="next" aria-label="Next track">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 5v14M5 5l10 7L5 19V5Z" fill="currentColor"/></svg>
          </button>
        </div>
        <div class="player-line">
          <span class="player-time" id="player-elapsed">0:00</span>
          <input class="player-range" id="player-range" type="range" min="0" max="100" value="0" step="1" aria-label="Seek within track">
          <span class="player-time" id="player-total">0:00</span>
        </div>
      </footer>`;

    state.trackIndex = 0;
    state.elapsed = 0;
    state.playing = false;
    selectTrack(0, false);

    els.title.innerHTML = `${album.title} <span>— ${album.artist}</span>`;
    els.mark.textContent = `record ${pad2(index + 1)} / ${pad2(state.albums.length)}`;
  }

  function openDetail(index) {
    if (!state.albums.length) return;
    clearTimeout(state.pendingOpen);
    state.pendingOpen = 0;
    state.detailTransition = false;
    state.detailIndex = index;
    state.target = index;
    els.detail.style.transition = '';
    els.detail.style.transform = '';
    els.detail.style.opacity = '';
    renderDetail(index);
    const view = detailView();
    view.style.transition = '';
    view.style.transform = '';
    view.style.opacity = '';
    els.detail.hidden = false;
    els.detail.setAttribute('aria-hidden', 'false');
    els.back.hidden = false;
    els.room.classList.add('is-detail');
    els.wall.classList.add('is-locked');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => els.detail.classList.add('is-open'));
    });
    window.setTimeout(() => els.back.focus(), 320);
    state.detail = true;
  }

  function closeDetail(options = {}) {
    if (!state.detail) return;
    clearTimeout(state.pendingOpen);
    state.pendingOpen = 0;
    stopPad();
    stopTicker();
    state.playing = false;
    state.detail = false;
    state.detailTransition = false;
    els.detail.classList.remove('is-open');
    els.room.classList.remove('is-detail');
    els.wall.classList.remove('is-locked');
    els.room.style.removeProperty('--detail-bg');
    els.room.style.removeProperty('--detail-ink');
    els.back.hidden = true;
    els.title.innerHTML = 'Field Notes <span>— record wall</span>';
    els.mark.textContent = 'field notes / side b';
    if (!options.keepStyles) {
      els.detail.style.transition = '';
      els.detail.style.transform = '';
      els.detail.style.opacity = '';
    }
    window.setTimeout(() => {
      if (!state.detail) {
        els.detail.hidden = true;
        els.detail.setAttribute('aria-hidden', 'true');
        els.detail.innerHTML = '';
      }
    }, 460);
    els.wall.focus?.();
  }

  function exitDetailBySwipe(direction = -1) {
    if (!state.detail || state.detailTransition) return;
    state.detailTransition = true;
    const detail = els.detail;
    detail.style.transition = 'opacity 0.2s ease, transform 0.26s cubic-bezier(0.2, 0.8, 0.2, 1)';
    detail.style.transform = `translateX(${64 * direction}px)`;
    detail.style.opacity = '0';
    window.setTimeout(() => {
      closeDetail({ keepStyles: true });
      window.setTimeout(() => {
        detail.style.transition = '';
        detail.style.transform = '';
        detail.style.opacity = '';
      }, 480);
    }, 190);
  }

  function stepAlbumDetail(direction) {
    if (!state.detail || state.detailTransition) return;
    const next = state.detailIndex + direction;
    if (next < 0 || next >= state.albums.length) {
      exitDetailBySwipe(direction);
      return;
    }

    state.detailTransition = true;
    stopPad();
    stopTicker();
    state.playing = false;
    state.detailIndex = next;
    state.target = next;

    const shift = 48 * direction;
    const view = detailView();
    view.style.transition = 'opacity 0.18s ease, transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1)';
    view.style.transform = `translateX(${shift}px)`;
    view.style.opacity = '0';

    window.setTimeout(() => {
      if (!state.detail) return;
      renderDetail(next);
      view.style.transition = 'none';
      view.style.transform = `translateX(${-shift}px)`;
      view.style.opacity = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          view.style.transition = '';
          view.style.transform = '';
          view.style.opacity = '';
          state.detailTransition = false;
        });
      });
      window.setTimeout(() => {
        state.detailTransition = false;
      }, 650);
    }, 190);
  }

  function bindDetail() {
    els.detail.addEventListener('click', (event) => {
      if (state.suppressDetailClick || state.detailTransition) return;
      const row = event.target.closest('.track-row');
      if (row && els.detail.contains(row)) {
        const index = Number(row.dataset.track);
        selectTrack(index, true);
        return;
      }
      const control = event.target.closest('[data-player]');
      if (!control || !els.detail.contains(control)) return;
      const action = control.dataset.player;
      if (action === 'toggle') togglePlay();
      if (action === 'prev') selectTrack((state.trackIndex - 1 + trackCount()) % trackCount(), true);
      if (action === 'next') selectTrack((state.trackIndex + 1) % trackCount(), true);
      if (action === 'shuffle') selectTrack(Math.floor(Math.random() * trackCount()), true);
    });

    els.detail.addEventListener('input', (event) => {
      if (!event.target.matches('.player-range')) return;
      state.elapsed = Number(event.target.value);
      paintProgress();
    });

    const swipe = { active: false, startX: 0, startY: 0, dx: 0, dy: 0, locked: false, pointerId: null };

    const resetDragStyles = () => {
      els.detail.classList.remove('is-swiping');
      const view = detailView();
      view.style.transition = '';
      view.style.transform = '';
      view.style.opacity = '';
    };

    els.detail.addEventListener('pointerdown', (event) => {
      if (!state.detail || state.detailTransition || event.button !== 0) return;
      if (event.target.closest('button, a, input, .player-bar')) return;
      swipe.active = true;
      swipe.startX = event.clientX;
      swipe.startY = event.clientY;
      swipe.dx = 0;
      swipe.dy = 0;
      swipe.locked = false;
      swipe.pointerId = event.pointerId;
    });

    els.detail.addEventListener('pointermove', (event) => {
      if (!swipe.active) return;
      const dx = event.clientX - swipe.startX;
      const dy = event.clientY - swipe.startY;
      swipe.dx = dx;
      swipe.dy = dy;

      if (!swipe.locked) {
        if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          swipe.locked = true;
          els.detail.classList.add('is-swiping');
          try {
            els.detail.setPointerCapture(swipe.pointerId);
          } catch (error) {
            /* ignore */
          }
        } else if (Math.abs(dy) > 14) {
          swipe.active = false;
          return;
        }
      }

      if (!swipe.locked) return;
      if (event.cancelable) event.preventDefault();
      const pull = Math.max(-140, Math.min(140, dx * 0.42));
      const view = detailView();
      view.style.transition = 'none';
      view.style.transform = `translateX(${pull.toFixed(2)}px)`;
      view.style.opacity = String(Math.max(0.55, 1 - Math.abs(pull) / 260));
    });

    const endSwipe = () => {
      if (!swipe.active) return;
      const dragged = swipe.locked;
      const dx = swipe.dx;
      swipe.active = false;
      swipe.locked = false;
      if (!dragged) return;

      resetDragStyles();
      state.suppressDetailClick = true;
      window.setTimeout(() => {
        state.suppressDetailClick = false;
      }, 0);

      if (Math.abs(dx) < 80) return;
      if (dx < 0) stepAlbumDetail(-1);
      else stepAlbumDetail(1);
    };

    window.addEventListener('pointerup', endSwipe);
    window.addEventListener('pointercancel', () => {
      if (!swipe.active) return;
      swipe.active = false;
      swipe.locked = false;
      resetDragStyles();
    });

    let wheelAccum = 0;
    let wheelTimer = 0;
    let wheelLockedUntil = 0;

    els.detail.addEventListener('wheel', (event) => {
      if (!state.detail || state.detailTransition) return;
      if (event.target.closest('button, a, input, .player-bar')) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.2) return;
      if (performance.now() < wheelLockedUntil) return;

      event.preventDefault();
      wheelAccum += event.deltaX;
      clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        wheelAccum = 0;
      }, 220);

      if (Math.abs(wheelAccum) > 80) {
        const direction = wheelAccum > 0 ? -1 : 1;
        wheelAccum = 0;
        wheelLockedUntil = performance.now() + 550;
        stepAlbumDetail(direction);
      }
    }, { passive: false });
  }

  function trackCount() {
    const album = state.albums[state.detailIndex];
    return album ? album.tracks.length : 0;
  }

  function getAlbum() {
    return state.albums[state.detailIndex];
  }

  function selectTrack(index, play) {
    const album = getAlbum();
    if (!album || !album.tracks[index]) return;
    const wasPlaying = state.playing;
    state.trackIndex = index;
    state.elapsed = 0;

    els.detail.querySelectorAll('.track-row').forEach((row, rowIndex) => {
      row.classList.toggle('is-active', rowIndex === index);
      row.classList.toggle('is-playing', rowIndex === index && (play || wasPlaying));
    });

    if (play) {
      state.playing = true;
      startPad();
      startTicker();
    }

    updatePlayer();
  }

  function togglePlay() {
    if (!getAlbum()) return;
    state.playing = !state.playing;
    if (state.playing) {
      startPad();
      startTicker();
    } else {
      stopPad();
      stopTicker();
    }
    updatePlayer();
  }

  function updatePlayer() {
    const album = getAlbum();
    if (!album) return;
    const track = album.tracks[state.trackIndex];
    if (!track) return;

    const title = els.detail.querySelector('#player-title');
    const artist = els.detail.querySelector('#player-artist');
    const range = els.detail.querySelector('#player-range');
    const total = els.detail.querySelector('#player-total');
    const bar = els.detail.querySelector('#player-bar');
    const toggleButtons = els.detail.querySelectorAll('[data-player="toggle"]');

    if (title) title.textContent = track.title;
    if (artist) artist.textContent = `${album.artist} · ${album.title}`;
    if (range) {
      range.max = String(track.duration);
      range.value = String(state.elapsed);
    }
    if (total) total.textContent = formatTime(track.duration);
    if (bar) bar.classList.toggle('is-playing', state.playing);

    els.detail.querySelectorAll('.track-row').forEach((row, rowIndex) => {
      row.classList.toggle('is-playing', rowIndex === state.trackIndex && state.playing);
    });

    const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z" fill="currentColor"/></svg>';
    const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/></svg>';
    toggleButtons.forEach((button) => {
      button.innerHTML = button.classList.contains('album-play')
        ? `${state.playing ? pauseIcon : playIcon}<span class="album-play-label">${state.playing ? 'Pause' : 'Play album'}</span>`
        : (state.playing ? pauseIcon : playIcon);
      button.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
    });

    paintProgress();
  }

  function paintProgress() {
    const album = getAlbum();
    const track = album && album.tracks[state.trackIndex];
    if (!track) return;
    const range = els.detail.querySelector('#player-range');
    const elapsed = els.detail.querySelector('#player-elapsed');
    if (elapsed) elapsed.textContent = formatTime(state.elapsed);
    if (range) {
      const pct = clamp((state.elapsed / track.duration) * 100, 0, 100);
      range.style.setProperty('--progress', `${pct.toFixed(2)}%`);
      range.value = String(state.elapsed);
    }
  }

  function startTicker() {
    if (ticker) return;
    ticker = window.setInterval(() => {
      if (!state.playing || !state.detail) return;
      const album = getAlbum();
      const track = album && album.tracks[state.trackIndex];
      if (!track) return;
      state.elapsed += 0.25;
      if (state.elapsed >= track.duration) {
        selectTrack((state.trackIndex + 1) % trackCount(), true);
        return;
      }
      paintProgress();
    }, 250);
  }

  function stopTicker() {
    if (!ticker) return;
    clearInterval(ticker);
    ticker = 0;
  }

  /* ---------- a small generative preview for the record player ---------- */

  const pad = { ctx: null, master: null, nodes: [], active: false };
  let noiseBuffer = null;

  function audioContext() {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    if (!pad.ctx) pad.ctx = new Ctor();
    if (pad.ctx.state === 'suspended') pad.ctx.resume();
    return pad.ctx;
  }

  function getNoise(ctx) {
    if (noiseBuffer) return noiseBuffer;
    const length = Math.floor(ctx.sampleRate * 2);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
    return noiseBuffer;
  }

  function dispatchAudio(active) {
    window.dispatchEvent(new CustomEvent('musicroom:audio', { detail: { active } }));
  }

  function stopPad(immediate = false, silent = false) {
    if (!pad.master || !pad.ctx) {
      pad.active = false;
      if (!silent) dispatchAudio(false);
      return;
    }
    const ctx = pad.ctx;
    const now = ctx.currentTime;
    const master = pad.master;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + (immediate ? 0.06 : 0.35));
    } catch (error) {
      /* ignore */
    }
    const nodes = pad.nodes.slice();
    window.setTimeout(() => {
      nodes.forEach((node) => {
        try { node.stop(); } catch (error) { /* ignore */ }
      });
    }, immediate ? 100 : 450);
    pad.master = null;
    pad.nodes = [];
    pad.active = false;
    if (!silent) dispatchAudio(false);
  }

  function startPad() {
    const album = getAlbum();
    if (!album) return;
    const ctx = audioContext();
    if (!ctx) return;

    stopPad(true, true);

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.055, now + 1.3);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 760;
    filter.Q.value = 0.7;
    filter.connect(master);

    const trackShift = (state.trackIndex % 5) * 0.18;
    const base = album.root * (2 ** (trackShift / 12));
    const intervals = [1, 1.5, 2, 2.997, 4];
    const levels = [0.8, 0.5, 0.3, 0.13, 0.07];
    const nodes = [];

    intervals.forEach((multiple, index) => {
      const osc = ctx.createOscillator();
      osc.type = index === 3 ? 'triangle' : 'sine';
      osc.frequency.value = base * multiple;
      osc.detune.value = (index - 2) * 4;
      const gain = ctx.createGain();
      gain.gain.value = levels[index];
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      nodes.push(osc);
    });

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.045 + (state.trackIndex % 3) * 0.01;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    nodes.push(lfo);

    const noise = ctx.createBufferSource();
    noise.buffer = getNoise(ctx);
    noise.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1500;
    band.Q.value = 0.6;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.012;
    noise.connect(band);
    band.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();
    nodes.push(noise);

    pad.master = master;
    pad.nodes = nodes;
    pad.active = true;
    dispatchAudio(true);
  }

  /* ---------- open / close ---------- */

  function openRoom(trigger) {
    loadAlbums().then(() => {
      if (!state.albums.length || !els.room) return;
      state.trigger = trigger || document.activeElement;
      if (!state.open) {
        state.open = true;
        if (!state.initializedOffset) {
          state.target = clamp(Math.floor(state.albums.length / 2), 0, state.albums.length - 1);
          state.initializedOffset = true;
        }
        state.offset = clamp(state.target, 0, state.albums.length - 1);
        state.lastCenter = -1;
        els.room.hidden = false;
        document.body.classList.add('music-open');
        measureLayout();
        updateCards();
        requestAnimationFrame(() => {
          measureLayout();
          updateCards();
          els.room.classList.add('is-open');
          els.close.focus({ preventScroll: true });
        });
        startLoop();
      }
    });
  }

  function closeRoom() {
    if (!state.open) return;
    clearTimeout(state.pendingOpen);
    state.pendingOpen = 0;
    stopPad();
    stopTicker();
    state.playing = false;
    if (state.detail) {
      state.detail = false;
      els.detail.classList.remove('is-open');
      els.room.classList.remove('is-detail');
      els.wall.classList.remove('is-locked');
      els.back.hidden = true;
      els.detail.hidden = true;
      els.detail.innerHTML = '';
      els.room.style.removeProperty('--detail-bg');
      els.room.style.removeProperty('--detail-ink');
      els.title.innerHTML = 'Field Notes <span>— record wall</span>';
      els.mark.textContent = 'field notes / side b';
    }
    state.open = false;
    els.room.classList.remove('is-open');
    document.body.classList.remove('music-open');
    stopLoop();
    window.setTimeout(() => {
      if (!state.open) els.room.hidden = true;
    }, 460);
    if (state.trigger && typeof state.trigger.focus === 'function') {
      state.trigger.focus({ preventScroll: true });
    }
  }

  function startLoop() {
    if (state.raf) return;
    const tick = () => {
      if (!state.open) {
        state.raf = 0;
        return;
      }
      const ease = prefersReducedMotion.matches ? 1 : 0.14;
      state.offset += (state.target - state.offset) * ease;
      if (Math.abs(state.target - state.offset) < 0.0004) state.offset = state.target;
      updateCards();
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (!state.raf) return;
    cancelAnimationFrame(state.raf);
    state.raf = 0;
  }

  /* ---------- wiring ---------- */

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-music]');
    if (!trigger) return;
    event.preventDefault();
    openRoom(trigger);
  });

  const shelfObserver = new MutationObserver(() => hydrateShelves());
  shelfObserver.observe(document.body, { childList: true, subtree: true });

  loadAlbums();

  window.MusicRoom = {
    open: () => openRoom(document.querySelector('[data-open-music]')),
    hydrate: hydrateShelves
  };
})();
