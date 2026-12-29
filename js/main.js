/* ==================== ГЛАВНЫЙ СКРИПТ (для всех страниц) ==================== */

/* ==================== ЛУЧИ ОТ ЛОГОТИПА ==================== */
(function () {
  const logo = document.getElementById('siteLogo');
  const overlay = document.getElementById('raysOverlay');
  if (!logo || !overlay) return;

  logo.addEventListener('click', (e) => {
    e.preventDefault();

    overlay.innerHTML = '';
    overlay.classList.add('active');

    const count = 16;
    for (let i = 0; i < count; i++) {
      const ray = document.createElement('div');
      ray.className = 'ray';
      ray.style.setProperty('--angle', (i * (360 / count)) + 'deg');
      ray.style.animationDelay = (i * 0.015) + 's';
      overlay.appendChild(ray);
    }

    setTimeout(() => {
      overlay.classList.remove('active');
      overlay.innerHTML = '';
      window.location.href = 'index.html';
    }, 1600);
  });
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

/* ==================== БУРГЕР-МЕНЮ ==================== */
(function () {
  const burgerBtn = document.getElementById('burgerBtn');
  const sideNav = document.getElementById('sideNav');
  const sideNavOverlay = document.getElementById('sideNavOverlay');
  if (!burgerBtn || !sideNav || !sideNavOverlay) return;

  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    sideNav.classList.toggle('open');
    sideNavOverlay.classList.toggle('open');
  });

  const closeMenu = () => {
    burgerBtn.classList.remove('active');
    sideNav.classList.remove('open');
    sideNavOverlay.classList.remove('open');
  };

  sideNavOverlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
})();

/* ==================== ПЛАВНАЯ СМЕНА ТЕМЫ (View Transitions API) ==================== */
(function () {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (themeIcon) themeIcon.textContent = '☀️';
  } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark');
    if (themeIcon) themeIcon.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else if (!savedTheme) {
    localStorage.setItem('theme', 'light');
  }

  function applyThemeToggle() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      if (!document.startViewTransition) {
        applyThemeToggle();
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        applyThemeToggle();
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
            duration: 550,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
    });
  }
})();

/* ==================== ПАРАЛЛАКС-ФОН ==================== */
(function () {
  const parallaxBg = document.getElementById('parallaxBg');
  if (!parallaxBg) return;

  window.addEventListener('scroll', () => {
    parallaxBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }, { passive: true });
})();

/* ==================== АНИМАЦИЯ ПОЯВЛЕНИЯ ==================== */
(function () {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observer.observe(el));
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

/* ==================== ЖИВОЙ СЧЁТЧИК СЕКУНД ==================== */
(function () {
  const valueEl = document.getElementById('counterValue');
  if (!valueEl) return;

  const START_DATE = new Date('2026-09-15T12:00:00').getTime();

  function updateCounter() {
    const diff = Math.abs(Math.floor((Date.now() - START_DATE) / 1000));
    valueEl.textContent = diff.toLocaleString('ru-RU').replace(/,/g, ' ');
    valueEl.classList.add('tick');
    setTimeout(() => valueEl.classList.remove('tick'), 140);
  }

  updateCounter();
  setInterval(updateCounter, 1000);
})();
