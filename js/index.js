/* ==================== КАРУСЕЛЬ ФОТО (3D + магнитный наклон) ==================== */
(function () {
  const cards = Array.from(document.querySelectorAll('.cover-card'));
  if (!cards.length) return;

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let activeIndex = 0;
  const total = cards.length;

  function resetTilt(card) {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--glare-x', '50%');
    card.style.setProperty('--glare-y', '50%');
  }

  function updateCoverflow() {
    cards.forEach((card, index) => {
      card.className = 'cover-card';
      resetTilt(card);

      let diff = index - activeIndex;
      if (diff > Math.floor(total / 2)) diff -= total;
      else if (diff < -Math.floor(total / 2)) diff += total;

      if (diff === 0) card.classList.add('active');
      else if (diff === -1) card.classList.add('prev-1');
      else if (diff === -2) card.classList.add('prev-2');
      else if (diff === 1) card.classList.add('next-1');
      else if (diff === 2) card.classList.add('next-2');
    });
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      activeIndex = index;
      updateCoverflow();
    });

    card.addEventListener('mousemove', (e) => {
      if (!card.classList.contains('active')) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const tiltY = (px - 0.5) * 14;
      const tiltX = (0.5 - py) * 12;

      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('mouseleave', () => resetTilt(card));
  });

  function goNext() {
    activeIndex = (activeIndex + 1) % total;
    updateCoverflow();
  }

  function goPrev() {
    activeIndex = (activeIndex - 1 + total) % total;
    updateCoverflow();
  }

  if (nextBtn) nextBtn.addEventListener('click', goNext);
  if (prevBtn) prevBtn.addEventListener('click', goPrev);

  window.addEventListener('keydown', (e) => {
    const container = document.querySelector('.coverflow-container');
    if (container) {
      const rect = container.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    }
    if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
  });

  const container = document.querySelector('.coverflow-container');
  if (container) {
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
    }, { passive: true });
  }

  updateCoverflow();
})();
