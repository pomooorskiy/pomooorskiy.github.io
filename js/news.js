/* ==================== КАРУСЕЛЬ НОВОСТЕЙ (плоская, 3D) ==================== */
(function () {
  const container = document.getElementById('newsStage');
  const prevBtn = document.getElementById('newsPrev');
  const nextBtn = document.getElementById('newsNext');
  const dotsContainer = document.getElementById('newsDots');
  if (!container) return;

  const cards = Array.from(container.querySelectorAll('.news-card'));
  const total = cards.length;
  let current = 0;

  function update() {
    cards.forEach((card, i) => {
      card.className = 'news-card';

      let diff = i - current;
      if (diff > total / 2) diff -= total;
      else if (diff < -total / 2) diff += total;

      if (diff === 0) card.classList.add('active');
      else if (diff === -1) card.classList.add('prev-1');
      else if (diff === 1) card.classList.add('next-1');
      else if (diff === -2) card.classList.add('prev-2');
      else if (diff === 2) card.classList.add('next-2');
      else card.classList.add('hidden-card');
    });

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.news-dot');
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }
  }

  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'news-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Новость ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  }

  function goTo(i) {
    current = (i + total) % total;
    update();
  }
  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  if (nextBtn) nextBtn.addEventListener('click', goNext);
  if (prevBtn) prevBtn.addEventListener('click', goPrev);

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

  window.addEventListener('keydown', (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
  });

  update();
})();

/* ==================== ДНЕВНИК КАНЦЛЕРА (рабочий разворот на 7 страниц) ==================== */
(function () {
  const book = document.getElementById('diaryBook');
  const cover = document.getElementById('diaryCover');
  const spread = document.getElementById('diarySpread');
  if (!book || !cover || !spread) return;

  const PAGES = [
    {
      date: '15.09.2026',
      title: 'Запись I. Основание штаба',
      text: 'Сегодня заложили основу Партии подотчётного парламента. На первом собрании договорились о главном: прозрачные правила, открытые обсуждения и уважение к каждому, кто учится в гимназии.'
    },
    {
      date: '22.09.2026',
      title: 'Запись II. Программа и первые споры',
      text: 'Весь вечер выверяли формулировки восьми пунктов программы. Спорили о полномочиях комитетов и о защите беспартийных. В итоге текст получился коротким, честным и без лишней воды.'
    },
    {
      date: '01.10.2026',
      title: 'Запись III. Плакаты и символика',
      text: 'В коридорах появились первые постеры. Дискуссии стали громче, а интерес к выборам — заметно выше. Решили, что отвечать на критику будем фактами и спокойным тоном.'
    },
    {
      date: '08.10.2026',
      title: 'Запись IV. Проверка на прочность',
      text: 'День неожиданных новостей и быстрых решений. Команда сработала слаженно: сохранили порядок в обсуждениях и вернулись к подготовке главной встречи.'
    },
    {
      date: '09.10.2026',
      title: 'Запись V. Итоги недели',
      text: 'Поняли, что расслабляться рано. Даже когда перевес кажется очевидным, важно разговаривать с людьми, слушать замечания и доводить начатые дела до конца.'
    },
    {
      date: '13.10.2026',
      title: 'Запись VI. Благодарность команде',
      text: 'Отметили всех, кто помогал с сайтом, текстами, викторинами и агитацией. Без этой тихой повседневной работы никакая кампания не сдвинулась бы с места.'
    },
    {
      date: 'Архив ППП',
      title: 'Запись VII. Вместо эпилога',
      text: 'Этот дневник остаётся открытым для следующих созывов. Главное — помнить, что парламент существует ради учеников, а не ради красивых табличек на дверях.',
      seal: 'УТВЕРЖДЕНО<br>ППП • 2026'
    }
  ];

  let opened = false;
  let currentSpread = 0;
  let flipping = false;

  const spreads = [];
  for (let i = 0; i < PAGES.length; i += 2) {
    spreads.push({
      left: i,
      right: i + 1 < PAGES.length ? i + 1 : null
    });
  }

  // Панель управления под книгой (создаётся автоматически, если её нет в HTML)
  let nav = book.parentElement.querySelector('.diary-nav');
  if (!nav) {
    nav = document.createElement('div');
    nav.className = 'diary-nav';
    nav.innerHTML =
      '<button type="button" class="diary-nav-btn" id="diaryPrevBtn">← Назад</button>' +
      '<span class="diary-indicator" id="diaryIndicator">1 / ' + spreads.length + '</span>' +
      '<button type="button" class="diary-nav-btn" id="diaryNextBtn">Вперёд →</button>' +
      '<button type="button" class="diary-nav-btn" id="diaryCloseBtn">Закрыть</button>';
    book.parentElement.appendChild(nav);
  }

  const prevBtn = document.getElementById('diaryPrevBtn');
  const nextBtn = document.getElementById('diaryNextBtn');
  const closeBtn = document.getElementById('diaryCloseBtn');
  const indicator = document.getElementById('diaryIndicator');

  function updateControls() {
    if (indicator) indicator.textContent = `Разворот ${currentSpread + 1} / ${spreads.length}`;
    if (prevBtn) prevBtn.disabled = currentSpread === 0;
    if (nextBtn) nextBtn.disabled = currentSpread >= spreads.length - 1;
    nav.classList.toggle('visible', opened);
  }

  function buildPage(pageIdx, side) {
    const page = document.createElement('div');
    page.className = `diary-page diary-page-${side}`;

    if (pageIdx !== null && PAGES[pageIdx]) {
      const data = PAGES[pageIdx];

      const dateEl = document.createElement('p');
      dateEl.className = 'diary-entry-date';
      dateEl.textContent = data.date;
      page.appendChild(dateEl);

      const titleEl = document.createElement('h4');
      titleEl.className = 'diary-entry-title';
      titleEl.textContent = data.title;
      page.appendChild(titleEl);

      const content = document.createElement('div');
      content.className = 'diary-page-content';
      content.textContent = data.text;
      page.appendChild(content);

      if (data.seal) {
        const seal = document.createElement('div');
        seal.className = 'diary-seal';
        seal.innerHTML = data.seal;
        page.appendChild(seal);
      }

      const num = document.createElement('span');
      num.className = 'diary-page-number';
      num.textContent = String(pageIdx + 1);
      page.appendChild(num);
    }

    page.addEventListener('click', () => {
      if (side === 'left') prevSpread();
      else nextSpread();
    });

    return page;
  }

  function renderSpread(withAppear) {
    spread.innerHTML = '';
    const s = spreads[currentSpread];
    const leftPage = buildPage(s.left, 'left');
    const rightPage = buildPage(s.right, 'right');

    if (withAppear) {
      leftPage.classList.add('appear');
      rightPage.classList.add('appear');
      setTimeout(() => {
        leftPage.classList.remove('appear');
        rightPage.classList.remove('appear');
        flipping = false;
      }, 450);
    }

    spread.appendChild(leftPage);
    spread.appendChild(rightPage);
    updateControls();
  }

  function nextSpread() {
    if (!opened || flipping || currentSpread >= spreads.length - 1) return;
    flipping = true;
    const rightPage = spread.querySelector('.diary-page-right');
    if (rightPage) rightPage.classList.add('flipping-next');
    setTimeout(() => {
      currentSpread++;
      renderSpread(true);
    }, 520);
  }

  function prevSpread() {
    if (!opened || flipping || currentSpread <= 0) return;
    flipping = true;
    const leftPage = spread.querySelector('.diary-page-left');
    if (leftPage) leftPage.classList.add('flipping-prev');
    setTimeout(() => {
      currentSpread--;
      renderSpread(true);
    }, 520);
  }

  cover.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    book.classList.remove('closed');
    book.classList.add('opened');
    renderSpread(false);
  });

  if (nextBtn) nextBtn.addEventListener('click', nextSpread);
  if (prevBtn) prevBtn.addEventListener('click', prevSpread);
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      opened = false;
      currentSpread = 0;
      book.classList.remove('opened');
      book.classList.add('closed');
      updateControls();
    });
  }

  renderSpread(false);
})();
