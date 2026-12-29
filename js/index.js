/* ==================== КАРУСЕЛЬ ПЛАКАТОВ (3D + автопрокрутка + блик + полный экран) ==================== */
(function () {
  const cards = Array.from(document.querySelectorAll('.cover-card'));
  if (!cards.length) return;

  const container = document.querySelector('.coverflow-container');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const lb = document.getElementById('posterLightbox');
  const lbImg = document.getElementById('posterLbImg');
  const lbClose = document.getElementById('posterLbClose');
  const lbPrev = document.getElementById('posterLbPrev');
  const lbNext = document.getElementById('posterLbNext');
  const lbCounter = document.getElementById('posterLbCounter');

  let activeIndex = 0;
  const total = cards.length;
  let autoplayTimer = null;
  let paused = false;
  let lbOpen = false;

  function triggerShine(card) {
    if (!card) return;
    card.classList.remove('shine-sweep');
    void card.offsetWidth;
    card.classList.add('shine-sweep');
  }

  function updateCoverflow() {
    cards.forEach((card, index) => {
      card.className = 'cover-card';
      let diff = index - activeIndex;
      if (diff > Math.floor(total / 2)) diff -= total;
      else if (diff < -Math.floor(total / 2)) diff += total;

      if (diff === 0) {
        card.classList.add('active');
        triggerShine(card);
      } else if (diff === -1) card.classList.add('prev-1');
      else if (diff === -2) card.classList.add('prev-2');
      else if (diff === 1) card.classList.add('next-1');
      else if (diff === 2) card.classList.add('next-2');
    });

    if (lbOpen && lbImg) {
      const img = cards[activeIndex].querySelector('img');
      if (img) lbImg.src = img.src;
      if (lbCounter) lbCounter.textContent = `${activeIndex + 1} / ${total}`;
    }
  }

  function openLightbox() {
    if (!lb || !lbImg) return;
    lbOpen = true;
    const img = cards[activeIndex].querySelector('img');
    if (img) lbImg.src = img.src;
    if (lbCounter) lbCounter.textContent = `${activeIndex + 1} / ${total}`;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    if (window.PPPSound) window.PPPSound.paper(0.12, 0.05, 1650);
  }

  function closeLightbox() {
    if (!lb) return;
    lbOpen = false;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (index === activeIndex) {
        openLightbox();
      } else {
        activeIndex = index;
        updateCoverflow();
        restartAutoplay();
      }
    });

    card.addEventListener('mousemove', (e) => {
      if (!card.classList.contains('active')) return;
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--glare-x', px.toFixed(1) + '%');
      card.style.setProperty('--glare-y', py.toFixed(1) + '%');
    });
  });

  function goNext() {
    activeIndex = (activeIndex + 1) % total;
    updateCoverflow();
  }

  function goPrev() {
    activeIndex = (activeIndex - 1 + total) % total;
    updateCoverflow();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      if (!paused && !lbOpen) goNext();
    }, 3600);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    startAutoplay();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goNext(); restartAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goPrev(); restartAutoplay(); });

  if (container) {
    container.addEventListener('mouseenter', () => { paused = true; });
    container.addEventListener('mouseleave', () => { paused = false; });

    let tX = 0, tY = 0;
    container.addEventListener('touchstart', (e) => {
      tX = e.touches[0].clientX;
      tY = e.touches[0].clientY;
    }, { passive: true });
    container.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - tX;
      const dy = e.changedTouches[0].clientY - tY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx > 0) goPrev();
      else goNext();
      restartAutoplay();
    }, { passive: true });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); goPrev(); });
  if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); goNext(); });
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (lbOpen) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      return;
    }
    if (container) {
      const rect = container.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    }
    if (e.key === 'ArrowRight') { goNext(); restartAutoplay(); }
    else if (e.key === 'ArrowLeft') { goPrev(); restartAutoplay(); }
  });

  updateCoverflow();
  startAutoplay();
})();

/* ==================== БОЛЬШИЕ ШИРОКИЕ СИНИЕ ЛУЧИ / ЛЕНТЫ ПРИ ВОСПРОИЗВЕДЕНИИ ГИМНА ==================== */
(function () {
  const wrapper = document.getElementById('hymnPlayerWrapper');
  const overlay = document.getElementById('hymnRaysOverlay');
  if (!wrapper || !overlay) return;

  let lastBurst = 0;

  function launchHymnRays() {
    const now = Date.now();
    if (now - lastBurst < 1200) return;
    lastBurst = now;

    const rect = wrapper.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    overlay.innerHTML = '';
    overlay.classList.add('active');

    const count = 12;
    for (let i = 0; i < count; i++) {
      const ray = document.createElement('div');
      ray.className = 'hymn-ray';
      ray.style.setProperty('--origin-x', ox + 'px');
      ray.style.setProperty('--origin-y', oy + 'px');
      ray.style.setProperty('--angle', (i * (360 / count)) + 'deg');
      ray.style.setProperty('--ray-h', (62 + (i % 3) * 28) + 'px');
      ray.style.animationDelay = (i * 0.03) + 's';
      overlay.appendChild(ray);
    }

    setTimeout(() => {
      overlay.classList.remove('active');
      overlay.innerHTML = '';
    }, 2400);
  }

  // Слушаем глобальные события PlayerJS, audio/video play и первый клик по блоку плеера
  window.PlayerjsEvents = function (event) {
    if (event === 'play') launchHymnRays();
  };

  document.addEventListener('play', (e) => {
    if (wrapper.contains(e.target) || e.target.tagName === 'AUDIO') {
      launchHymnRays();
    }
  }, true);

  wrapper.addEventListener('click', () => {
    launchHymnRays();
  });
})();
