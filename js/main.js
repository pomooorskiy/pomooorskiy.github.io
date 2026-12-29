/* ==================== ГЛАВНЫЙ СКРИПТ (для всех страниц) ==================== */

/* ==================== ЗВУК БУМАГИ (Web Audio API) ==================== */
window.PPPSound = (function () {
  let ctx = null;
  let enabled = localStorage.getItem('ppp_sound') !== 'off';

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playPaper(duration = 0.14, gainVal = 0.06, centerFreq = 1400) {
    const c = getCtx();
    if (!c) return;
    const sampleCount = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      const env = Math.sin((i / sampleCount) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerFreq, c.currentTime);
    filter.Q.setValueAtTime(1.1, c.currentTime);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, c.currentTime);
    gain.gain.linearRampToValueAtTime(gainVal, c.currentTime + duration * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start();
  }

  function playTypeKey() {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620 + Math.random() * 240, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, c.currentTime + 0.025);
    gain.gain.setValueAtTime(0.022, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0005, c.currentTime + 0.028);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + 0.03);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => {
      enabled = !enabled;
      localStorage.setItem('ppp_sound', enabled ? 'on' : 'off');
      if (enabled) playPaper(0.11, 0.05, 1600);
      return enabled;
    },
    paper: playPaper,
    typeKey: playTypeKey
  };
})();

/* Кнопка звука в шапке */
(function () {
  const btn = document.getElementById('soundToggle');
  if (!btn) return;
  const iconWrap = btn.querySelector('.sound-icon');
  const SVG_ON = '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  const SVG_OFF = '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

  function render() {
    const on = window.PPPSound.isEnabled();
    btn.classList.toggle('muted', !on);
    if (iconWrap) iconWrap.innerHTML = on ? SVG_ON : SVG_OFF;
  }

  btn.addEventListener('click', () => {
    window.PPPSound.toggle();
    render();
  });
  render();
})();

/* ==================== ВСПЛЫВАЮЩЕЕ ОКНО (раз за сессию) ==================== */
(function () {
  const overlay = document.getElementById('popupOverlay');
  const closeBtn = document.getElementById('popupClose');
  if (!overlay || !closeBtn) return;

  if (sessionStorage.getItem('popupShown') === 'true') {
    overlay.classList.add('hidden');
  } else {
    overlay.classList.remove('hidden');
    sessionStorage.setItem('popupShown', 'true');
  }

  closeBtn.addEventListener('click', () => overlay.classList.add('hidden'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.add('hidden');
  });
})();

/* ==================== БУРГЕР-МЕНЮ + ПОДСВЕТКА ТЕКУЩЕЙ СТРАНИЦЫ ==================== */
(function () {
  const burgerBtn = document.getElementById('burgerBtn');
  const sideNav = document.getElementById('sideNav');
  const sideNavOverlay = document.getElementById('sideNavOverlay');
  if (!burgerBtn || !sideNav || !sideNavOverlay) return;

  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  sideNav.querySelectorAll('.nav-link').forEach((link) => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if (href === currentPage) link.classList.add('active-page');
  });

  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    sideNav.classList.toggle('open');
    sideNavOverlay.classList.toggle('open');
    if (window.PPPSound) window.PPPSound.paper(0.10, 0.04, 1500);
  });

  const closeMenu = () => {
    burgerBtn.classList.remove('active');
    sideNav.classList.remove('open');
    sideNavOverlay.classList.remove('open');
  };

  sideNavOverlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
})();

/* ==================== ПЛАВНАЯ СМЕНА ТЕМЫ ВОЛНОЙ ==================== */
(function () {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

  const SVG_MOON = '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';
  const SVG_SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function updateIcon() {
    if (!themeIcon) return;
    themeIcon.innerHTML = document.body.classList.contains('dark') ? SVG_SUN : SVG_MOON;
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else if (!savedTheme) {
    localStorage.setItem('theme', 'light');
  }
  updateIcon();

  function applyToggle() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcon();
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      if (!document.startViewTransition) {
        applyToggle();
        return;
      }
      const x = e.clientX || window.innerWidth - 40;
      const y = e.clientY || 40;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      document.documentElement.classList.add('theme-transitioning');
      const transition = document.startViewTransition(() => {
        applyToggle();
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 560,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });

      transition.finished.finally(() => {
        document.documentElement.classList.remove('theme-transitioning');
      });
    });
  }
})();

/* ==================== ПЛАВНЫЙ ПЕРЕХОД МЕЖДУ СТРАНИЦАМИ ==================== */
(function () {
  if (!('startViewTransition' in document)) {
    document.body.classList.add('page-entering');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove('page-entering');
        document.body.classList.add('page-entered');
      });
    });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = link.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
    if ('startViewTransition' in document) return;

    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
})();

/* ==================== ШЁЛКОВАЯ СИНЯЯ ЗАКЛАДКА-ПРОГРЕСС ==================== */
(function () {
  const bar = document.getElementById('silkProgressBar');
  const bookmark = document.getElementById('silkBookmark');
  if (!bar && !bookmark) return;

  function updateProgress() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + '%';
    if (bookmark) {
      const h = 44 + ratio * Math.min(220, window.innerHeight * 0.28);
      bookmark.style.height = h.toFixed(1) + 'px';
    }
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
})();

/* ==================== ПАРАЛЛАКС-ФОН: ПОТОК ОБЪЁМНЫХ СВИТКОВ С ЧИСЛАМИ ПИ И E ==================== */
(function () {
  const stage = document.getElementById('scrollBgStage');
  const parallaxBg = document.getElementById('parallaxBg');
  if (!stage) return;

  const PI_DIGITS = '3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196442881097566593344612847564823378678316527120190914564856692346034861045432664821339360726024914127372458700660631558817488152092096282925409171536436789259036001133053054882046652138414695194151160943305727036575959195309218611738193261179310511854807446237996274956735188575272489122793818301194912';
  const E_DIGITS = '2.71828182845904523536028747135266249775724709369995957496696762772407663035354759457138217852516642742746639193200305992181741359662904357290033429526059563073813232862794349076323382988075319525101901157383418793070215408914993488416750924476146066808226480016847741185374234544243710753907774499206955170276183860626133138458300075204493382656029760673711320070932870912744374704723069697720931014169283681902551510865746377211125238978442505695369677078544996996794686445490598793163688923009879312';

  const RIBBONS = [
    { x: '2%',  w: 118, speed: 0.14, rot: -10, amp: 24, freq: 0.0022, opacity: 0.50, blur: 0.5, font: 11, label: 'π', text: PI_DIGITS.repeat(5) },
    { x: '17%', w: 88,  speed: 0.22, rot: 7,   amp: 18, freq: 0.0031, opacity: 0.36, blur: 1.2, font: 10, label: 'e', text: E_DIGITS.repeat(5) },
    { x: '44%', w: 96,  speed: 0.11, rot: -5,  amp: 20, freq: 0.0019, opacity: 0.24, blur: 1.6, font: 10, label: 'π', text: PI_DIGITS.repeat(5) },
    { x: '74%', w: 106, speed: 0.19, rot: 9,   amp: 22, freq: 0.0027, opacity: 0.38, blur: 1.0, font: 10, label: 'e', text: E_DIGITS.repeat(5) },
    { x: '87%', w: 124, speed: 0.15, rot: -8,  amp: 26, freq: 0.0024, opacity: 0.52, blur: 0.4, font: 11, label: 'π', text: PI_DIGITS.repeat(5) }
  ];

  const els = RIBBONS.map((cfg) => {
    const el = document.createElement('div');
    el.className = 'bg-ribbon';
    el.style.setProperty('--ribbon-x', cfg.x);
    el.style.setProperty('--ribbon-w', cfg.w + 'px');
    el.style.setProperty('--ribbon-opacity', cfg.opacity);
    el.style.setProperty('--ribbon-blur', cfg.blur + 'px');
    el.style.setProperty('--ribbon-font', cfg.font + 'px');

    const inner = document.createElement('div');
    inner.className = 'bg-ribbon-text';
    inner.innerHTML = `<span class="bg-ribbon-label">${cfg.label}</span>${cfg.text}`;
    el.appendChild(inner);
    stage.appendChild(el);
    return { el, cfg };
  });

  let mouseX = 0, mouseY = 0;
  let ticking = false;

  function render() {
    ticking = false;
    const y = window.scrollY;
    if (parallaxBg) {
      parallaxBg.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
    }
    els.forEach(({ el, cfg }, i) => {
      const waveX = Math.sin(y * cfg.freq + i * 1.3) * cfg.amp;
      const sway = Math.cos(y * cfg.freq * 0.8 + i) * 3.8;
      const py = -(y * cfg.speed) % 520;
      const mx = mouseX * (i % 2 === 0 ? 12 : -10);
      const my = mouseY * 8;
      el.style.transform = `translate3d(${(waveX + mx).toFixed(1)}px, ${(py + my).toFixed(1)}px, 0) rotate(${(cfg.rot + sway).toFixed(2)}deg)`;
    });
  }

  function requestRender() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  }

  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    requestRender();
  }, { passive: true });

  render();
})();

/* ==================== АНИМАЦИЯ ПОЯВЛЕНИЯ ==================== */
(function () {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach((el) => observer.observe(el));
})();

/* ==================== КНОПКА НАВЕРХ ==================== */
(function () {
  const scrollTopBtn = document.getElementById('scrollTop');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ==================== МЕХАНИЧЕСКОЕ ПЕРЕКИДНОЕ ТАБЛО (SPLIT-FLAP) ==================== */
(function () {
  const container = document.getElementById('counterValue');
  if (!container) return;

  const START_DATE = new Date('2026-09-15T12:00:00').getTime();
  let lastStr = '';

  function buildBoard(str) {
    container.innerHTML = '';
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === ' ') {
        const sep = document.createElement('span');
        sep.className = 'flap-sep';
        container.appendChild(sep);
      } else {
        const tile = document.createElement('span');
        tile.className = 'flap-digit';
        tile.dataset.idx = String(i);
        tile.innerHTML = `<span class="flap-val">${ch}</span><span class="flap-leaf" aria-hidden="true"></span>`;
        container.appendChild(tile);
      }
    }
  }

  function updateCounter() {
    const diff = Math.abs(Math.floor((Date.now() - START_DATE) / 1000));
    const formatted = diff.toLocaleString('ru-RU').replace(/\u00a0/g, ' ').replace(/,/g, ' ');

    if (formatted.length !== lastStr.length) {
      buildBoard(formatted);
      lastStr = formatted;
      return;
    }

    for (let i = 0; i < formatted.length; i++) {
      if (formatted[i] === ' ' || formatted[i] === lastStr[i]) continue;
      const tile = container.querySelector(`.flap-digit[data-idx="${i}"]`);
      if (!tile) continue;
      const val = tile.querySelector('.flap-val');
      if (val) val.textContent = formatted[i];
      tile.classList.remove('flipping');
      void tile.offsetWidth;
      tile.classList.add('flipping');
    }
    lastStr = formatted;
  }

  updateCounter();
  setInterval(updateCounter, 1000);
})();
