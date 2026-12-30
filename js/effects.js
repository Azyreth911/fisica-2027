/* =========================================================
   FISICA 2027 — Dynamic Minecraft Atmosphere & Interactions
   ========================================================= */

(() => {
  // Lock background video height in pixels so mobile address-bar hide/show never causes a zoom jump
  const bgWrap = document.querySelector('.bg-video-wrap');
  function lockBgVideoHeight() {
    if (!bgWrap) return;
    const lockedHeight = Math.max(window.innerHeight, window.screen.height);
    bgWrap.style.height = `${lockedHeight}px`;
  }
  lockBgVideoHeight();
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. FLOATING PIXEL EMBERS, TORCH SPARKS & FIREFLIES
  --------------------------------------------------------- */
  const canvas = document.createElement('canvas');
  canvas.id = 'mcParticles';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let ambientParticles = [];
  let burstParticles = [];
  let animationId = null;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createAmbientParticle(randomY = false) {
    const roll = Math.random();
    let type = 'ember';
    if (roll > 0.72) type = 'xp';
    else if (roll > 0.5) type = 'firefly';

    // Spawn torch embers mostly near the left & right foreground torches
    let x = Math.random() * width;
    let y = randomY ? Math.random() * height : height + 10;

    if (type === 'ember' && Math.random() < 0.75) {
      const leftTorch = Math.random() < 0.5;
      x = leftTorch
        ? width * (0.06 + Math.random() * 0.14)
        : width * (0.80 + Math.random() * 0.14);
      if (!randomY) y = height * (0.72 + Math.random() * 0.2);
    }

    const palette = {
      ember: ['#ff9d2e', '#ffd447', '#ff6b1a'],
      xp: ['#6df26d', '#3ce0a8', '#b8ff6b'],
      firefly: ['#ffe787', '#fff4b8']
    };
    const colors = palette[type];

    return {
      type,
      x,
      y,
      size: type === 'ember' ? (Math.random() < 0.5 ? 3 : 4) : (Math.random() < 0.5 ? 2 : 3),
      vx: (Math.random() - 0.5) * (type === 'firefly' ? 0.45 : 0.25),
      vy: type === 'ember'
        ? -(0.35 + Math.random() * 0.65)
        : -(0.15 + Math.random() * 0.35),
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  function initParticles() {
    resizeCanvas();
    const count = Math.min(48, Math.max(22, Math.floor(width / 32)));
    ambientParticles = Array.from({ length: count }, () => createAmbientParticle(true));
  }

  function spawnSparkBurst(x, y, theme = 'emerald') {
    if (prefersReducedMotion) return;
    const colors = theme === 'gold'
      ? ['#ffff55', '#ffbe3b', '#ff8826', '#ffffff']
      : ['#6ad95b', '#3ce0a8', '#b7ff63', '#ffffff'];

    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const speed = 1.6 + Math.random() * 2.8;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: Math.random() < 0.5 ? 4 : 5,
        life: 1,
        decay: 0.025 + Math.random() * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    // Draw ambient pixels
    for (let i = 0; i < ambientParticles.length; i++) {
      const p = ambientParticles[i];
      p.phase += 0.035;
      p.x += p.vx + Math.sin(p.phase) * 0.22;
      p.y += p.vy;

      const pulse = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
      ctx.globalAlpha = Math.max(0.08, p.alpha * pulse);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);

      if (p.y < -12 || p.x < -12 || p.x > width + 12) {
        ambientParticles[i] = createAmbientParticle(false);
      }
    }

    // Draw interactive click sparks
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.09; // pixel gravity
      b.life -= b.decay;

      if (b.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = b.life;
      ctx.fillStyle = b.color;
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
    }

    ctx.globalAlpha = 1;
    animationId = requestAnimationFrame(animateParticles);
  }

  if (!prefersReducedMotion) {
    initParticles();
    animateParticles();
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      // Only resize on real orientation/window width changes, ignore mobile address-bar height changes
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        initParticles();
        lockBgVideoHeight();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        animateParticles();
      }
    });
  }

  /* ---------------------------------------------------------
     2. BOUNCING MINECRAFT SPLASH TEXT (Home Hero)
  --------------------------------------------------------- */
  const splashEl = document.getElementById('mcSplash');
  if (splashEl) {
    const splashes = [
      'CSE Edition 2027!',
      '100% Pure Redstone!',
      'Craft Your Future!',
      'Feb 12, 2027!',
      '0% Creepers Inside!',
      'Code • Build • Win!',
      'Level Up at SACS!',
      'Powered by Logic!'
    ];
    let idx = Math.floor(Math.random() * splashes.length);
    splashEl.textContent = splashes[idx];

    splashEl.addEventListener('click', (e) => {
      idx = (idx + 1) % splashes.length;
      splashEl.textContent = splashes[idx];
      spawnSparkBurst(e.clientX, e.clientY, 'gold');
    });
  }

  /* ---------------------------------------------------------
     3. LIVE COUNTDOWN + MINECRAFT XP BAR (Home Hero)
  --------------------------------------------------------- */
  const cdContainer = document.getElementById('mcCountdown');
  if (cdContainer) {
    const eventDate = new Date('2027-02-12T09:00:00+05:30').getTime();
    const launchRef = new Date('2026-12-01T00:00:00+05:30').getTime();

    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minsEl = document.getElementById('cdMins');
    const secsEl = document.getElementById('cdSecs');
    const xpFill = document.getElementById('cdXpFill');
    const statusEl = document.getElementById('cdStatus');

    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    function tickCountdown() {
      const now = Date.now();
      const diff = eventDate - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        if (xpFill) xpFill.style.width = '100%';
        if (statusEl) statusEl.textContent = 'SYMPOSIUM IS LIVE!';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);

      // Fill the XP bar dynamically as February 12 approaches
      if (xpFill) {
        const totalSpan = Math.max(1, eventDate - launchRef);
        const progress = Math.min(100, Math.max(6, ((now - launchRef) / totalSpan) * 100));
        xpFill.style.width = `${progress.toFixed(1)}%`;
      }
    }

    tickCountdown();
    setInterval(tickCountdown, 1000);
  }

  /* ---------------------------------------------------------
     4. SUBTLE DESKTOP MOUSE PARALLAX (Hero Logo + Sky Depth)
  --------------------------------------------------------- */
  const heroLogo = document.querySelector('.hero-logo');
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function updateParallax() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (heroLogo) {
        heroLogo.style.transform = `translate3d(${(currentX * 7).toFixed(2)}px, ${(currentY * 4).toFixed(2)}px, 0)`;
      }

      // Subtle background camera drift
      const bgPosX = 50 + currentX * 1.4;
      document.body.style.backgroundPosition = `${bgPosX.toFixed(2)}% bottom`;

      requestAnimationFrame(updateParallax);
    }

    requestAnimationFrame(updateParallax);
  }

  /* ---------------------------------------------------------
     5. CLICK PIXEL SPARKS ON GREEN BUTTONS & HERO LOGO
  --------------------------------------------------------- */
  document.querySelectorAll('.mc-btn, .hero-logo').forEach((el) => {
    el.addEventListener('click', (e) => {
      const theme = el.classList.contains('hero-logo') ? 'gold' : 'emerald';
      spawnSparkBurst(e.clientX, e.clientY, theme);
    });
  });

  // ================= BACKGROUND MUSIC (HAGGSTROM) =================
  const bgMusic = new Audio('assets/Lullaby.mp3');
  bgMusic.loop = true;
  bgMusic.volume = 0.7;

  const musicBtn = document.createElement('button');
  musicBtn.type = 'button';
  musicBtn.className = 'mc-music-toggle';
  musicBtn.setAttribute('aria-label', 'Toggle background music');
  document.body.appendChild(musicBtn);

  function updateMusicUI(isPlaying) {
    musicBtn.classList.toggle('playing', isPlaying);
    musicBtn.innerHTML = isPlaying
      ? '<span class="music-icon">&#9835;</span><span class="music-label">MUSIC: ON</span>'
      : '<span class="music-icon">&#9834;</span><span class="music-label">MUSIC: OFF</span>';
  }

  // Restore saved playback position across page navigation
  const START_OFFSET = 12; // Skips the quiet intro (adjust in seconds if needed)
  const savedTime = parseFloat(sessionStorage.getItem('fisica_music_time') || String(START_OFFSET));
  const wasPlaying = sessionStorage.getItem('fisica_music_playing') === 'true';

  if (savedTime > 0) {
    bgMusic.addEventListener('loadedmetadata', () => {
      if (savedTime < bgMusic.duration) bgMusic.currentTime = savedTime;
    }, { once: true });
  }

  if (wasPlaying) {
    bgMusic.play()
      .then(() => updateMusicUI(true))
      .catch(() => updateMusicUI(false)); // Fallback if browser blocks resume
  } else {
    updateMusicUI(false);
  }

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play()
        .then(() => {
          sessionStorage.setItem('fisica_music_playing', 'true');
          updateMusicUI(true);
        })
        .catch(() => {});
    } else {
      bgMusic.pause();
      sessionStorage.setItem('fisica_music_playing', 'false');
      updateMusicUI(false);
    }
  });

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('fisica_music_time', String(bgMusic.currentTime));
  });
  
})();

(() => {
  // -------- Find the oak wood REGISTRATION DETAILS panel --------
  const findWoodRegPanel = () => {
    const actionEls = Array.from(document.querySelectorAll('a, button')).filter(
      (el) => !el.closest('nav, header, footer')
    );

    const regBtn = actionEls.find((el) =>
      el.textContent.replace(/\s+/g, ' ').trim().toUpperCase().includes('REGISTER NOW')
    );

    if (regBtn) {
      let node = regBtn.parentElement;
      while (node && node !== document.body && node !== document.documentElement) {
        const text = node.textContent.toUpperCase();
        if (
          text.includes('REGISTRATION DETAILS') &&
          !text.includes('TECHNICAL EVENTS') &&
          !text.includes('EVENT SCHEDULE')
        ) {
          return node;
        }
        node = node.parentElement;
      }
    }

    const headings = Array.from(
      document.querySelectorAll('h1, h2, h3, h4, .card-title, .panel-title')
    );
    const regHeading = headings.find((el) =>
      el.textContent.replace(/\s+/g, ' ').trim().toUpperCase().includes('REGISTRATION DETAILS')
    );

    if (regHeading) {
      let node = regHeading.parentElement;
      while (node && node !== document.body && node !== document.documentElement) {
        const rect = node.getBoundingClientRect();
        if (
          rect.width >= 220 &&
          rect.height >= 160 &&
          !node.textContent.toUpperCase().includes('TECHNICAL EVENTS')
        ) {
          return node;
        }
        node = node.parentElement;
      }
    }

    return null;
  };

  // -------- Peeking Creeper (top-right oak border above REGISTER NOW) --------
  const woodPanel = findWoodRegPanel();
  if (woodPanel && !document.querySelector('.mc-creeper-peek')) {
    const creeperBtn = document.createElement('button');
    creeperBtn.type = 'button';
    creeperBtn.className = 'mc-creeper-peek';
    creeperBtn.setAttribute('aria-label', 'Creeper Easter egg');

    const creeperImg = document.createElement('img');
    creeperImg.src = 'assets/creeper.png';
    creeperImg.alt = '';
    creeperImg.draggable = false;
    creeperImg.onerror = () => creeperBtn.remove();

    creeperBtn.appendChild(creeperImg);
    document.body.appendChild(creeperBtn);

    const positionCreeper = () => {
      if (!document.body.contains(creeperBtn)) return;
      const rect = woodPanel.getBoundingClientRect();
      const isRelative = getComputedStyle(document.body).position !== 'static';
      const baseTop = isRelative ? document.body.getBoundingClientRect().top : -window.scrollY;
      const baseLeft = isRelative ? document.body.getBoundingClientRect().left : -window.scrollX;
      const rightInset = window.innerWidth <= 768 ? 16 : 24;

      creeperBtn.style.left = `${Math.round(rect.right - baseLeft - creeperBtn.offsetWidth - rightInset)}px`;
      creeperBtn.style.top = `${Math.round(rect.top - baseTop - creeperBtn.offsetHeight + 8)}px`;
    };

    creeperImg.addEventListener('load', positionCreeper);
    positionCreeper();
    window.addEventListener('resize', positionCreeper);
    window.addEventListener('load', positionCreeper);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(positionCreeper);
      ro.observe(document.body);
      ro.observe(woodPanel);
    }

    creeperBtn.addEventListener('click', () => {
      if (creeperBtn.classList.contains('is-charging')) return;
      creeperBtn.classList.add('is-charging');
      setTimeout(() => creeperBtn.classList.remove('is-charging'), 850);
    });
  }

  // -------- Auto-Teleporting Enderman --------
  if (document.querySelector('.mc-enderman-mob')) return;

  const enderman = document.createElement('div');
  enderman.className = 'mc-enderman-mob side-right';
  enderman.setAttribute('aria-hidden', 'true');

  const endermanImg = document.createElement('img');
  endermanImg.src = 'assets/enderman.png';
  endermanImg.alt = '';
  endermanImg.draggable = false;

  let teleportTimer = null;
  let lastSide = 'right';
  let lastTop = 30;
  let isTeleporting = false;

  endermanImg.onerror = () => {
    clearTimeout(teleportTimer);
    enderman.remove();
  };

  enderman.appendChild(endermanImg);
  enderman.style.top = `${lastTop}vh`;
  document.body.appendChild(enderman);

  function spawnPortalBurst(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
      const p = document.createElement('span');
      p.className = 'mc-portal-particle';
      const size = Math.random() < 0.5 ? 5 : 7;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${cx + (Math.random() * rect.width * 0.7 - rect.width * 0.35)}px`;
      p.style.top = `${cy + (Math.random() * rect.height * 0.7 - rect.height * 0.35)}px`;
      p.style.setProperty('--dx', `${Math.round(Math.random() * 68 - 34)}px`);
      p.style.setProperty('--dy', `${Math.round(Math.random() * 76 - 48)}px`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    }
  }

  function scheduleNextTeleport() {
    clearTimeout(teleportTimer);
    const delay = 5000 + Math.random() * 3000; // Every 5-8 seconds
    teleportTimer = setTimeout(teleportEnderman, delay);
  }

  function teleportEnderman() {
    if (!document.body.contains(enderman) || isTeleporting) return;
    if (document.hidden) {
      scheduleNextTeleport();
      return;
    }

    isTeleporting = true;
    spawnPortalBurst(enderman);
    enderman.classList.add('is-teleporting');

    setTimeout(() => {
      const nextSide = lastSide === 'left' ? 'right' : 'left';
      const minTop = 18;
      const maxTop = window.innerWidth <= 768 ? 56 : 62;
      let nextTop = Math.round(minTop + Math.random() * (maxTop - minTop));
      if (Math.abs(nextTop - lastTop) < 14) {
        nextTop = nextTop > 40 ? minTop + 4 : maxTop - 4;
      }

      lastSide = nextSide;
      lastTop = nextTop;

      enderman.classList.toggle('side-left', nextSide === 'left');
      enderman.classList.toggle('side-right', nextSide === 'right');
      enderman.style.top = `${nextTop}vh`;

      // Force instant layout swap while invisible so fade-in never slides
      void enderman.offsetWidth;

      enderman.classList.remove('is-teleporting');
      spawnPortalBurst(enderman);
      isTeleporting = false;
      scheduleNextTeleport();
    }, 360);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !isTeleporting) scheduleNextTeleport();
  });

  enderman.addEventListener('pointerenter', () => {
    if (window.innerWidth > 768) teleportEnderman();
  });
  enderman.addEventListener('click', () => {
    if (window.innerWidth > 768) teleportEnderman();
  });

  scheduleNextTeleport();
})();

(() => {
  // -------- Footer Chicken Jockey --------
  const footer = document.querySelector('footer, .footer, .site-footer');
  if (!footer || document.querySelector('.mc-jockey-track')) return;

  const track = document.createElement('div');
  track.className = 'mc-jockey-track';
  track.setAttribute('aria-hidden', 'true');

  const mover = document.createElement('div');
  mover.className = 'mc-jockey-mover';

  const jockeyImg = document.createElement('img');
  jockeyImg.className = 'mc-jockey-sprite';
  jockeyImg.src = 'assets/chicken-jockey.webp'; // Change to .gif if you used the GIF fallback
  jockeyImg.alt = '';
  jockeyImg.draggable = false;
  jockeyImg.onerror = () => track.remove();

  mover.appendChild(jockeyImg);
  track.appendChild(mover);
  document.body.appendChild(track);

  const positionTrack = () => {
    if (!document.body.contains(track)) return;
    const rect = footer.getBoundingClientRect();
    const isRelative = getComputedStyle(document.body).position !== 'static';
    const baseTop = isRelative ? document.body.getBoundingClientRect().top : -window.scrollY;
    const baseLeft = isRelative ? document.body.getBoundingClientRect().left : -window.scrollX;

    track.style.left = `${Math.round(rect.left - baseLeft)}px`;
    track.style.width = `${Math.round(rect.width)}px`;
    track.style.top = `${Math.round(rect.top - baseTop - track.offsetHeight)}px`;
  };

  jockeyImg.addEventListener('load', positionTrack);
  positionTrack();
  window.addEventListener('resize', positionTrack);
  window.addEventListener('load', positionTrack);

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(positionTrack);
    ro.observe(document.body);
    ro.observe(footer);
  }
})();