/* ==================== НОВОСТИ: ПРОКРУТКА ДЛИННОГО СВИТКА ==================== */
(function () {
  const strip = document.getElementById('newsStrip');
  const viewport = document.getElementById('newsViewport');
  const prevBtn = document.getElementById('newsPrev');
  const nextBtn = document.getElementById('newsNext');
  const dotsContainer = document.getElementById('newsDots');
  const rollerTop = document.getElementById('newsRollerTop');
  const rollerBottom = document.getElementById('newsRollerBottom');
  if (!strip || !viewport) return;

  const cards = Array.from(strip.querySelectorAll('.news-card'));
  const total = cards.length;
  let current = 0;

  function getStepHeight() {
    return viewport.clientHeight || 410;
  }

  function update() {
    const step = getStepHeight();
    strip.style.transform = `translate3d(0, ${-current * step}px, 0)`;

    const ridgePos = `${-current * 140}px 0px`;
    if (rollerTop) rollerTop.style.backgroundPosition = ridgePos;
    if (rollerBottom) rollerBottom.style.backgroundPosition = ridgePos;

    if (dotsContainer) {
      dotsContainer.querySelectorAll('.news-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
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
    const next = (i + total) % total;
    if (next !== current && window.PPPSound) {
      window.PPPSound.paper(0.18, 0.06, 1250);
    }
    current = next;
    update();
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  if (nextBtn) nextBtn.addEventListener('click', goNext);
  if (prevBtn) prevBtn.addEventListener('click', goPrev);

  window.addEventListener('resize', update, { passive: true });
  update();
})();

/* ==================== ДНЕВНИК КАНЦЛЕРА (фиксированная позиция, без съезда) ==================== */
(function () {
  const book = document.getElementById('diaryBook');
  const cover = document.getElementById('diaryCover');
  const spread = document.getElementById('diarySpread');
  const nav = document.getElementById('diaryNav');
  const prevBtn = document.getElementById('diaryPrevBtn');
  const nextBtn = document.getElementById('diaryNextBtn');
  const closeBtn = document.getElementById('diaryCloseBtn');
  const indicator = document.getElementById('diaryIndicator');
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

  const spreads = [];
  for (let i = 0; i < PAGES.length; i += 2) {
    spreads.push({ left: i, right: i + 1 < PAGES.length ? i + 1 : null });
  }

  let opened = false;
  let currentSpread = 0;
  let flipping = false;

  function updateControls() {
    if (nav) nav.classList.toggle('visible', opened);
    if (indicator) indicator.textContent = `Разворот ${currentSpread + 1} / ${spreads.length}`;
    if (prevBtn) prevBtn.disabled = currentSpread === 0;
    if (nextBtn) nextBtn.disabled = currentSpread >= spreads.length - 1;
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

  function renderSpread() {
    spread.innerHTML = '';
    const s = spreads[currentSpread];
    spread.appendChild(buildPage(s.left, 'left'));
    spread.appendChild(buildPage(s.right, 'right'));
    updateControls();
  }

  function nextSpread() {
    if (!opened || flipping || currentSpread >= spreads.length - 1) return;
    flipping = true;
    if (window.PPPSound) window.PPPSound.paper(0.16, 0.06, 1450);
    const rightPage = spread.querySelector('.diary-page-right');
    if (rightPage) rightPage.classList.add('flipping-next');
    setTimeout(() => {
      currentSpread++;
      renderSpread();
      flipping = false;
    }, 520);
  }

  function prevSpread() {
    if (!opened || flipping || currentSpread <= 0) return;
    flipping = true;
    if (window.PPPSound) window.PPPSound.paper(0.16, 0.06, 1300);
    const leftPage = spread.querySelector('.diary-page-left');
    if (leftPage) leftPage.classList.add('flipping-prev');
    setTimeout(() => {
      currentSpread--;
      renderSpread();
      flipping = false;
    }, 520);
  }

  cover.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    book.classList.remove('closed');
    book.classList.add('opened');
    if (window.PPPSound) window.PPPSound.paper(0.22, 0.07, 1100);
    updateControls();
  });

  if (nextBtn) nextBtn.addEventListener('click', nextSpread);
  if (prevBtn) prevBtn.addEventListener('click', prevSpread);
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      opened = false;
      currentSpread = 0;
      book.classList.remove('opened');
      book.classList.add('closed');
      if (window.PPPSound) window.PPPSound.paper(0.18, 0.06, 1000);
      renderSpread();
    });
  }

  renderSpread();
})();
