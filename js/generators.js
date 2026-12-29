/* ==================== ЭФФЕКТ ПЕЧАТНОЙ МАШИНКИ ==================== */
function typeText(el, text, speed = 22) {
  if (!el) return;
  if (el._typeTimer) clearInterval(el._typeTimer);
  el.textContent = '';
  el.classList.add('typing-cursor');
  let i = 0;
  el._typeTimer = setInterval(() => {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      if (i % 2 === 0 && window.PPPSound && window.PPPSound.typeKey) {
        window.PPPSound.typeKey();
      }
      i++;
    } else {
      clearInterval(el._typeTimer);
      el._typeTimer = null;
      setTimeout(() => el.classList.remove('typing-cursor'), 700);
    }
  }, speed);
}

/* ==================== ГЕНЕРАТОР ДВИЖУХИ (ЛОЗУНГИ) ==================== */
(function () {
  const textEl = document.getElementById('sloganText');
  const btn = document.getElementById('generatorBtn');
  if (!textEl || !btn) return;

  const THINGS = ['парламент', 'депутат', 'закон', 'указ', 'бюджет', 'съезд', 'пленум', 'трибунал', 'мандат', 'референдум', 'президент', 'министр', 'спикер', 'протокол', 'устав', 'кодекс', 'табуретка', 'чайник', 'холодильник', 'кактус', 'кот', 'батон', 'пельмень', 'трактор', 'зонт', 'рюкзак', 'портфель', 'карандаш', 'плакат', 'будильник'];
  const THINGS_PL = ['парламенты', 'депутаты', 'законы', 'указы', 'бюджеты', 'съезды', 'пленумы', 'трибуналы', 'мандаты', 'референдумы', 'президенты', 'министры', 'спикеры', 'протоколы', 'уставы', 'кодексы', 'табуретки', 'чайники', 'холодильники', 'кактусы', 'коты', 'батоны', 'пельмени', 'тракторы', 'зонты', 'рюкзаки', 'портфели', 'карандаши', 'плакаты', 'будильники'];
  const THINGS_ACC = ['парламент', 'депутата', 'закон', 'указ', 'бюджет', 'съезд', 'пленум', 'трибунал', 'мандат', 'референдум', 'президента', 'министра', 'спикера', 'протокол', 'устав', 'кодекс', 'табуретку', 'чайник', 'холодильник', 'кактус', 'кота', 'батон', 'пельмень', 'трактор', 'зонт', 'рюкзак', 'портфель', 'карандаш', 'плакат', 'будильник'];
  const THINGS_DAT = ['парламенту', 'депутату', 'закону', 'указу', 'бюджету', 'съезду', 'пленуму', 'трибуналу', 'мандату', 'референдуму', 'президенту', 'министру', 'спикеру', 'протоколу', 'уставу', 'кодексу', 'табуретке', 'чайнику', 'холодильнику', 'кактусу', 'коту', 'батону', 'пельменю', 'трактору', 'зонту', 'рюкзаку', 'портфелю', 'карандашу', 'плакату', 'будильнику'];
  const PLACES = ['в каждый дом', 'в каждый класс', 'в каждую гимназию', 'в каждый парламент', 'на каждую полку', 'в массы', 'навсегда', 'прямо сейчас', 'по всей стране', 'по всему миру'];
  const BAD = ['бюрократию', 'коррупцию', 'хаос', 'скуку', 'безразличие', 'лень', 'беспорядок'];
  const GOOD = ['свобода', 'справедливость', 'порядок', 'закон', 'правда', 'мир', 'прогресс', 'победа'];
  const VERBS_WE = ['построим', 'создадим', 'откроем', 'запустим', 'улучшим', 'защитим', 'поддержим', 'утвердим', 'обновим', 'проведём'];

  const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const TEMPLATES = [
    () => `${rnd(THINGS)} — ${rnd(PLACES)}!`,
    () => `Даёшь ${rnd(THINGS_ACC)} ${rnd(PLACES)}!`,
    () => `${rnd(THINGS_PL)} всех стран, объединяйтесь!`,
    () => `Долой ${rnd(BAD)}! Да здравствует ${rnd(GOOD)}!`,
    () => `Вся власть — ${rnd(THINGS_DAT)}!`,
    () => `Каждый ${rnd(THINGS)} имеет право на ${rnd(GOOD)}!`,
    () => `Мир, труд, ${rnd(THINGS)}!`,
    () => `Мы ${rnd(VERBS_WE)} ${rnd(THINGS_ACC)} ${rnd(PLACES)}!`,
    () => `${cap(rnd(THINGS))}! ${cap(rnd(THINGS_PL))}! ${cap(rnd(GOOD))}!`,
    () => `${rnd(THINGS)} — наше всё!`
  ];

  btn.addEventListener('click', () => {
    const slogan = rnd(TEMPLATES)();
    typeText(textEl, slogan, 22);
  });
})();

/* ==================== ГЕНЕРАТОР ОБЕЩАНИЙ ==================== */
(function () {
  const textEl = document.getElementById('promiseText');
  const btn = document.getElementById('promiseBtn');
  if (!textEl || !btn) return;

  const VERBS = ['построим', 'создадим', 'откроем', 'запустим', 'внедрим', 'улучшим', 'защитим', 'поддержим', 'утвердим', 'обновим', 'наладим', 'ускорим', 'упростим', 'удвоим', 'починим'];
  const OBJECTS = ['новый парламент', 'новую программу', 'новый закон', 'новую библиотеку', 'новый стадион', 'новый сайт', 'новую систему связи', 'новый музей', 'новый парк', 'новую столовую', 'новый кабинет самоуправления', 'новый фонд инициатив'];
  const DEADLINES = ['к 2027 году', 'к 2028 году', 'к 2030 году', 'в течение года', 'в ближайшие дни', 'до конца месяца', 'к следующей сессии', 'к началу учебного года', 'как только позволят обстоятельства', 'сразу после утверждения'];
  const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

  btn.addEventListener('click', () => {
    typeText(textEl, `Мы ${rnd(VERBS)} ${rnd(OBJECTS)} ${rnd(DEADLINES)}!`, 20);
  });
})();

/* ==================== ГЕНЕРАТОР ГОРОСКОПА (без эмодзи) ==================== */
(function () {
  const signsContainer = document.getElementById('horoscopeSigns');
  const textEl = document.getElementById('horoscopeText');
  const btn = document.getElementById('horoscopeBtn');
  if (!signsContainer || !textEl || !btn) return;

  const SIGNS = [
    { key: 'aries', name: 'Овен' },
    { key: 'taurus', name: 'Телец' },
    { key: 'gemini', name: 'Близнецы' },
    { key: 'cancer', name: 'Рак' },
    { key: 'leo', name: 'Лев' },
    { key: 'virgo', name: 'Дева' },
    { key: 'libra', name: 'Весы' },
    { key: 'scorpio', name: 'Скорпион' },
    { key: 'sagittarius', name: 'Стрелец' },
    { key: 'capricorn', name: 'Козерог' },
    { key: 'aquarius', name: 'Водолей' },
    { key: 'pisces', name: 'Рыбы' }
  ];

  const PREDICTIONS = {
    aries: ['Ваш день будет полон энергии. Направьте её на агитацию — и партия скажет спасибо.', 'Возможны неожиданные встречи с членами партии. Не забудьте партбилет.'],
    taurus: ['Благоприятный день для спокойных переговоров и работы над программой.', 'Ваша основательность сегодня — главный козырь в дискуссии.'],
    gemini: ['Сегодня ваше красноречие особенно пригодится на партийном собрании.', 'Возможны неожиданные новости. Скорее всего, хорошие.'],
    cancer: ['Ваша забота о команде особенно ценна для общего дела.', 'Хороший день для вдумчивого планирования и тёплой встречи в штабе.'],
    leo: ['Сегодня ваш звёздный час — смело выступайте перед публикой.', 'Харизма сегодня на пике, используйте её во благо парламента.'],
    virgo: ['Идеальный день, чтобы навести порядок в партийных документах и списках.', 'Ваша внимательность поможет заметить важную деталь.'],
    libra: ['Ваша дипломатичность сегодня поможет найти верный компромисс.', 'День благоприятен для переговоров и согласования инициатив.'],
    scorpio: ['Сегодня ваша проницательность работает на максимум.', 'Хороший день для стратегических решений — главное, сохраняйте хладнокровие.'],
    sagittarius: ['Возможен неожиданный прилив вдохновения для нового плаката или лозунга.', 'Ваша прямота сегодня будет услышана и оценена.'],
    capricorn: ['Целеустремлённость и порядок принесут заметный результат уже к вечеру.', 'Хороший день для долгосрочного плана на весь созыв.'],
    aquarius: ['Оригинальная идея, которая придёт сегодня, стоит того, чтобы записать её сразу.', 'День подходит для смелых экспериментов в агитации.'],
    pisces: ['Интуиция подскажет верное решение в непростом споре.', 'Хороший день для творчества и новых текстов для сайта.']
  };

  let selectedSign = null;
  SIGNS.forEach((sign) => {
    const btnSign = document.createElement('button');
    btnSign.type = 'button';
    btnSign.className = 'horoscope-sign-btn';
    btnSign.textContent = sign.name;
    btnSign.dataset.sign = sign.key;
    btnSign.addEventListener('click', () => {
      selectedSign = sign.key;
      signsContainer.querySelectorAll('.horoscope-sign-btn').forEach(b => b.classList.remove('active'));
      btnSign.classList.add('active');
    });
    signsContainer.appendChild(btnSign);
  });

  btn.addEventListener('click', () => {
    let signKey = selectedSign;
    if (!signKey) {
      signKey = SIGNS[Math.floor(Math.random() * SIGNS.length)].key;
      signsContainer.querySelectorAll('.horoscope-sign-btn').forEach(b => b.classList.toggle('active', b.dataset.sign === signKey));
    }
    const list = PREDICTIONS[signKey];
    const prediction = list[Math.floor(Math.random() * list.length)];
    const signObj = SIGNS.find(s => s.key === signKey);
    typeText(textEl, `${signObj.name}: ${prediction}`, 18);
  });
})();

/* ==================== ГЕНЕРАТОР ПАРТБИЛЕТОВ (реалистичный + Скопировать / Поделиться только здесь) ==================== */
(function () {
  const nameInput = document.getElementById('partbiletName');
  const photoInput = document.getElementById('partbiletPhoto');
  const btn = document.getElementById('partbiletBtn');
  const card = document.getElementById('partbiletCard');
  const photoPreview = document.getElementById('partbiletPhotoPreview');
  const fioEl = document.getElementById('partbiletFio');
  const numberEl = document.getElementById('partbiletNumber');
  const dateEl = document.getElementById('partbiletDate');
  const mrzEl = document.getElementById('partbiletMrz');
  const actionsEl = document.getElementById('partbiletActions');
  const downloadBtn = document.getElementById('partbiletDownload');
  const copyBtn = document.getElementById('partbiletCopy');
  const shareBtn = document.getElementById('partbiletShare');
  if (!nameInput || !btn || !card) return;

  let photoDataUrl = null;
  let currentSummary = '';

  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => { photoDataUrl = ev.target.result; };
      reader.readAsDataURL(file);
    });
  }

  function randomNumber() {
    const n = Math.floor(Math.random() * 9000) + 1000;
    return { full: 'ППП-2026-' + n, digits: n };
  }

  function formatDate(d) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  function flash(b, text) {
    const orig = b.textContent;
    b.textContent = text;
    b.disabled = true;
    setTimeout(() => { b.textContent = orig; b.disabled = false; }, 1600);
  }

  btn.addEventListener('click', () => {
    const fio = nameInput.value.trim();
    if (!fio) {
      nameInput.focus();
      nameInput.style.borderColor = '#c0392b';
      setTimeout(() => { nameInput.style.borderColor = ''; }, 1500);
      return;
    }

    const num = randomNumber();
    const dateStr = formatDate(new Date());
    fioEl.textContent = fio;
    numberEl.textContent = num.full;
    dateEl.textContent = dateStr;
    if (mrzEl) {
      mrzEl.innerHTML = `P&lt;PPP&lt;&lt;PARTIYA&lt;&lt;PODOTCHETNOGO&lt;&lt;PARLAMENTA&lt;&lt;<br>2026PPP00${num.digits}&lt;0&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;`;
    }
    photoPreview.src = photoDataUrl || 'https://lh3.googleusercontent.com/d/1KRb9pi-oAD3qofva0diEfKu99MLGGNY4';

    currentSummary = `Партийный билет ППП | ${fio} | № ${num.full} | Выдан: ${dateStr}`;

    card.style.display = 'flex';
    if (actionsEl) actionsEl.classList.add('visible');
    if (window.PPPSound) window.PPPSound.paper(0.18, 0.06, 1300);

    card.style.opacity = '0';
    card.style.transform = 'scale(0.92)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'scale(1)';
    }, 40);
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!currentSummary) return;
      try {
        await navigator.clipboard.writeText(currentSummary);
        flash(copyBtn, 'Скопировано');
      } catch (e) {
        flash(copyBtn, 'Ошибка');
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      if (!currentSummary) return;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Партийный билет ППП', text: currentSummary });
          return;
        } catch (e) {}
      }
      try {
        await navigator.clipboard.writeText(currentSummary);
        flash(shareBtn, 'Скопировано');
      } catch (e) {
        flash(shareBtn, 'Ошибка');
      }
    });
  }

  if (downloadBtn && typeof html2canvas !== 'undefined') {
    downloadBtn.addEventListener('click', () => {
      html2canvas(card, { backgroundColor: null, scale: 2, useCORS: true }).then(canvas => {
        const link = document.createElement('a');
        const fio = nameInput.value.trim().replace(/\s+/g, '_') || 'partbilet';
        link.download = `partbilet_${fio}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }).catch(() => alert('Не удалось скачать билет. Попробуйте ещё раз.'));
    });
  }
})();
