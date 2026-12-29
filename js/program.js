/* ==================== СВИТОК ПРОГРАММЫ: ПЛАВНЫЙ ИЗГИБ ПРИ ПРОЛИСТЫВАНИИ ==================== */
(function () {
  const sheet = document.getElementById('programScrollSheet');
  if (!sheet) return;
  const points = Array.from(sheet.querySelectorAll('.scroll-point'));
  let ticking = false;

  function updateWave() {
    ticking = false;
    const vh = window.innerHeight || 800;
    const scrollY = window.scrollY;
    const skew = Math.sin(scrollY * 0.004) * 0.7;
    sheet.style.transform = `perspective(1400px) rotateY(${skew.toFixed(2)}deg)`;

    points.forEach((pt, idx) => {
      const rect = pt.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offsetX = Math.sin(progress * 2.2 + idx * 0.65) * 9;
      const rotY = Math.cos(progress * 2.0 + idx * 0.5) * 2.2;
      pt.style.transform = `translate3d(${offsetX.toFixed(1)}px, 0, 0) rotateY(${rotY.toFixed(2)}deg)`;
    });
  }

  function requestWave() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateWave);
    }
  }

  window.addEventListener('scroll', requestWave, { passive: true });
  window.addEventListener('resize', requestWave, { passive: true });
  updateWave();
})();
