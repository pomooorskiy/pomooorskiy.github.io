/* ==================== ФОРМА СВЯЗИ: ПИСЬМО С ЗАПЕЧАТЫВАНИЕМ (Web3Forms) ==================== */
(function () {
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  const contactBtn = document.getElementById('contactBtn');
  const envelopeStage = document.getElementById('envelopeStage');
  const resetBtn = document.getElementById('envelopeResetBtn');
  if (!contactForm || !contactStatus) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const message = (formData.get('message') || '').toString().trim();

    if (!message) {
      contactStatus.textContent = 'Пожалуйста, введите сообщение.';
      contactStatus.style.color = '#c0392b';
      return;
    }

    const originalText = contactBtn ? contactBtn.textContent : '';
    if (contactBtn) {
      contactBtn.disabled = true;
      contactBtn.textContent = 'Запечатывание...';
    }
    contactStatus.textContent = '';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        if (window.PPPSound) window.PPPSound.paper(0.24, 0.07, 1150);
        if (envelopeStage) envelopeStage.classList.add('sealed');
        contactForm.reset();
      } else {
        contactStatus.textContent = 'Ошибка: ' + (result.message || 'не удалось отправить.');
        contactStatus.style.color = '#c0392b';
      }
    } catch (err) {
      contactStatus.textContent = 'Ошибка сети. Попробуйте позже.';
      contactStatus.style.color = '#c0392b';
    } finally {
      if (contactBtn) {
        contactBtn.disabled = false;
        contactBtn.textContent = originalText;
      }
    }
  });

  if (resetBtn && envelopeStage) {
    resetBtn.addEventListener('click', () => {
      envelopeStage.classList.remove('sealed');
      contactStatus.textContent = '';
      if (window.PPPSound) window.PPPSound.paper(0.14, 0.05, 1450);
    });
  }

  /* Звук бумаги при раскрытии папок-скоросшивателей */
  document.querySelectorAll('.binder-folder').forEach((folder) => {
    folder.addEventListener('toggle', () => {
      if (window.PPPSound) window.PPPSound.paper(0.15, 0.05, 1280);
    });
  });
})();
