/* ==========================================================================
   КУЛЬТГУРУ v2 — ИНТЕРАКТИВ, 5 РАЗДЕЛОВ, МИРОВЫЕ АНИМАЦИИ, ДЕМО-АДМИНКА
   ========================================================================== */

(function () {
  'use strict';

  // ---------- STATE ----------
  const state = {
    isMember: false,
    user: {
      name: 'Елена Иванова',
      email: 'elena@example.ru',
      phone: '+7 (911) 555-12-34',
      category: 'Гражданин РФ'
    },
    activeDate: 'all',
    activeCat: 'all',
    search: '',
    cart: [],
    orders: [
      {
        id: 'KG-20418',
        title: 'Женитьба (Театр на Литейном)',
        date: '12 декабря · 19:00',
        venue: 'Театр на Литейном',
        address: 'Литейный пр., д. 51 (м. Маяковская)',
        qty: 2,
        total: 600,
        instruction: 'Подойдите за 30 минут до начала к стойке администратора слева от главного входа. Назовите фамилию «Иванова» (список КультГуру, 2 билета).'
      }
    ],
    ownedLectures: ['lec-1'],
    premiereIdx: 0,
    cardMode: 'club'
  };

  // ---------- DATA ----------
  const PREMIERES = [
    {
      badge: 'VIP · Мариинский театр',
      meta: '14 декабря · 19:00 · Пролог + балет',
      title: 'Щелкунчик · Царская ложа',
      desc: 'Закрытый театральный пролог с балетоведом перед спектаклем и лучшие места в партере и ложах бельэтажа.',
      price: '54 000 ₽',
      priceSub: 'или через @culturgurubot',
      img: 'assets/ballet-vip.jpg',
      eventId: 'ev-vip-1'
    },
    {
      badge: 'По спискам · Клуб 300 ₽',
      meta: '12 декабря · 19:00 · Осталось 7 мест',
      title: 'Ревизор · ТЮЗ им. Брянцева',
      desc: 'Классика на большой сцене по клубным спискам. После оплаты — адрес и инструкция выкупа в Личном кабинете.',
      price: '350 ₽',
      priceSub: 'вместо 2 400 ₽ для участников клуба',
      img: 'assets/drama-stage.jpg',
      eventId: 'ev-club-1'
    },
    {
      badge: 'Экскурсия · Редкий доступ',
      meta: '15 декабря · 15:00 · Группа до 14 чел.',
      title: 'Особняк Кельха · Готический зал',
      desc: 'Авторская закрытая экскурсия по одному из самых загадочных особняков Петербурга. Бронь в @culturgurubot или MAX.',
      price: '2 800 ₽',
      priceSub: 'свободно 4 места в боте Яны',
      img: 'assets/hero-theater.jpg',
      eventId: 'ev-exc-1'
    }
  ];

  const DATES = [
    { id: 'all', day: 'Все', num: 'Дек', weekend: false },
    { id: '12', day: 'Сб', num: '12', weekend: true },
    { id: '13', day: 'Вс', num: '13', weekend: true },
    { id: '14', day: 'Пн', num: '14', weekend: false },
    { id: '15', day: 'Вт', num: '15', weekend: false },
    { id: '18', day: 'Пт', num: '18', weekend: false },
    { id: '19', day: 'Сб', num: '19', weekend: true },
    { id: '20', day: 'Вс', num: '20', weekend: true }
  ];

  const EVENTS = [
    {
      id: 'ev-club-1',
      cat: 'club',
      badge: 'По спискам',
      badgeClass: 'badge-club',
      dateId: '12',
      dateLabel: '12 дек · 19:00',
      venue: 'ТЮЗ им. Брянцева',
      address: 'Пионерская пл., д. 1',
      title: 'Ревизор',
      desc: 'Гоголевская классика с блестящим актёрским составом. Билеты выдаются по фамильному списку у администратора.',
      retailPrice: 2400,
      clubPrice: 350,
      seats: 7,
      img: 'assets/drama-stage.jpg',
      coverNote: 'Обложка театра подставлена автоматически',
      flow: 'site'
    },
    {
      id: 'ev-club-2',
      cat: 'club',
      badge: 'По спискам',
      badgeClass: 'badge-club',
      dateId: '13',
      dateLabel: '13 дек · 18:00',
      venue: 'Театр на Литейном',
      address: 'Литейный пр., д. 51',
      title: 'Женитьба',
      desc: 'Ироничная и живая постановка. Никаких PDF — после оплаты в ЛК появляется карточка с адресом и инструкцией.',
      retailPrice: 2100,
      clubPrice: 300,
      seats: 11,
      img: 'assets/hero-theater.jpg',
      coverNote: 'Обложка театра подставлена автоматически',
      flow: 'site'
    },
    {
      id: 'ev-vip-1',
      cat: 'vip',
      badge: 'VIP · Пролог + Балет',
      badgeClass: 'badge-vip',
      dateId: '14',
      dateLabel: '14 дек · 19:00',
      venue: 'Мариинский театр',
      address: 'Театральная пл., д. 1',
      title: 'Щелкунчик · Партер и ложи',
      desc: 'Авторский театральный пролог перед спектаклем и гарантированные лучшие места. Актуальные ряды — в @culturgurubot.',
      retailPrice: 54000,
      clubPrice: 54000,
      seats: 4,
      img: 'assets/ballet-vip.jpg',
      coverNote: 'Уникальная обложка постановки (репертуарная)',
      flow: 'bot_or_vip'
    },
    {
      id: 'ev-exc-1',
      cat: 'excursion',
      badge: 'Экскурсия',
      badgeClass: 'badge-excursion',
      dateId: '15',
      dateLabel: '15 дек · 15:00',
      venue: 'Особняк Кельха',
      address: 'ул. Чайковского, д. 28',
      title: 'Особняк Кельха · Готический зал',
      desc: 'Редкий закрытый маршрут из коллекции Яны: парадная лестница, неоготическая столовая и тайны владельцев.',
      retailPrice: 2800,
      clubPrice: 2800,
      seats: 4,
      img: 'assets/hero-theater.jpg',
      coverNote: 'Синхронизировано с @culturgurubot (без овербукинга)',
      flow: 'bot_or_vip'
    },
    {
      id: 'ev-exc-2',
      cat: 'excursion',
      badge: 'Экскурсия',
      badgeClass: 'badge-excursion',
      dateId: '18',
      dateLabel: '18 дек · 14:00',
      venue: 'Театральный музей',
      address: 'пл. Островского, д. 6',
      title: 'Выставка «Балет. Земные боги»',
      desc: 'Камерная прогулка с искусствоведом по легендарным костюмам и афишам Русских сезонов.',
      retailPrice: 2200,
      clubPrice: 2200,
      seats: 6,
      img: 'assets/ballet-vip.jpg',
      coverNote: 'Синхронизировано с @culturgurubot',
      flow: 'bot_or_vip'
    },
    {
      id: 'ev-club-3',
      cat: 'club',
      badge: 'По спискам',
      badgeClass: 'badge-club',
      dateId: '19',
      dateLabel: '19 дек · 19:00',
      venue: 'Балтийский дом',
      address: 'Александровский парк, д. 4',
      title: 'Мастер и Маргарита',
      desc: 'Легендарный спектакль на большой сцене. Участникам клуба — специальная квота по минимальной цене.',
      retailPrice: 2800,
      clubPrice: 450,
      seats: 9,
      img: 'assets/drama-stage.jpg',
      coverNote: 'Обложка театра подставлена автоматически',
      flow: 'site'
    }
  ];

  const REPERTOIRE = [
    { date: '14 ДЕК', title: 'Бахчисарайский фонтан · Театральный пролог', venue: 'Мариинский театр', price: '2 500 ₽ / с билетом', img: 'assets/ballet-vip.jpg' },
    { date: '16 ДЕК', title: 'Анюта · Пролог + партер', venue: 'Михайловский театр', price: '18 000 ₽', img: 'assets/hero-theater.jpg' },
    { date: '18 ДЕК', title: 'Синагога с генизой · Закрытая экскурсия', venue: 'Лермонтовский пр., 2', price: '2 400 ₽', img: 'assets/drama-stage.jpg' },
    { date: '20 ДЕК', title: 'Конёк-горбунок · Семейный VIP-вечер', venue: 'Мариинский-2', price: '24 000 ₽', img: 'assets/ballet-vip.jpg' },
    { date: '22 ДЕК', title: 'Елагиноостровский дворец · Вечерний салон', venue: 'Елагин остров', price: '2 600 ₽', img: 'assets/hero-theater.jpg' }
  ];

  const PROMOS = [
    {
      discount: '−35% по промокоду',
      title: 'Театр комедии им. Акимова',
      desc: 'Закрытая партнёрская скидка на вечерние спектакли декабря при покупке напрямую на официальном сайте театра.',
      code: 'KULTGURU35',
      url: 'https://akimovkomedia.ru/'
    },
    {
      discount: '−25% по промокоду',
      title: 'Санкт-Петербургская Филармония',
      desc: 'Спецпредложение для подписчиков КультГуру на симфонические концерты в Большом зале.',
      code: 'PHILGURU25',
      url: 'https://www.philharmonia.spb.ru/'
    },
    {
      discount: '−40% по промокоду',
      title: 'Театр «Приют комедианта»',
      desc: 'Партнёрская акция на избранные камерные спектакли недели. Просто введите код в корзине театра.',
      code: 'GURUPRIYUT40',
      url: 'https://pkteatr.ru/'
    }
  ];

  const LECTURES = [
    {
      id: 'lec-1',
      title: 'Как смотреть балет «Щелкунчик» и видеть скрытые смыслы',
      speaker: 'Александр Сергеев · Запись 1 ч 24 мин',
      duration: '01:24:10',
      price: 1200,
      img: 'assets/ballet-vip.jpg'
    },
    {
      id: 'lec-2',
      title: 'Тайны императорских лож Мариинского и Михайловского театров',
      speaker: 'Искусствовед КультГуру · Запись 58 мин',
      duration: '00:58:40',
      price: 950,
      img: 'assets/hero-theater.jpg'
    },
    {
      id: 'lec-3',
      title: 'Серебряный век в Петербурге: от «Бродячей собаки» до БДТ',
      speaker: 'Культурологический цикл · Запись 1 ч 12 мин',
      duration: '01:12:05',
      price: 1100,
      img: 'assets/drama-stage.jpg'
    }
  ];

  const ADMIN_SHOWS = [
    { id: 1, theater: 'ТЮЗ им. Брянцева', title: 'Ревизор', date: '12 дек · 19:00', quota: '18 мест · 350 ₽', sold: 11 },
    { id: 2, theater: 'Театр на Литейном', title: 'Женитьба', date: '13 дек · 18:00', quota: '20 мест · 300 ₽', sold: 9 },
    { id: 3, theater: 'Балтийский дом', title: 'Мастер и Маргарита', date: '19 дек · 19:00', quota: '15 мест · 450 ₽', sold: 6 }
  ];

  // ---------- HELPERS ----------
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'cartModal') renderCart();
    if (id === 'cabinetModal') renderCabinet();
    if (id === 'adminModal') renderAdminList();
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    $$('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
    document.body.style.overflow = '';
  }

  // ---------- CURTAIN ----------
  window.addEventListener('DOMContentLoaded', () => {
    const curtain = $('#curtainOverlay');
    if (curtain) {
      setTimeout(() => curtain.classList.add('is-open'), 260);
    }
  });

  // ---------- HERO SPOTLIGHT & PREMIERE CARD ----------
  const heroSec = $('#heroSection');
  if (heroSec) {
    heroSec.addEventListener('mousemove', (e) => {
      const r = heroSec.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      heroSec.style.setProperty('--mx', x.toFixed(1) + '%');
      heroSec.style.setProperty('--my', y.toFixed(1) + '%');
    });
  }

  function renderPremiere() {
    const p = PREMIERES[state.premiereIdx];
    $('#premImg').src = p.img;
    $('#premBadge').textContent = p.badge;
    $('#premMeta').textContent = p.meta;
    $('#premTitle').textContent = p.title;
    $('#premDesc').textContent = p.desc;
    $('#premPrice').innerHTML = `${p.price} <small>${p.priceSub}</small>`;
    $('#premActionBtn').onclick = () => openEventModal(p.eventId);
  }
  $('#premPrev')?.addEventListener('click', () => {
    state.premiereIdx = (state.premiereIdx - 1 + PREMIERES.length) % PREMIERES.length;
    renderPremiere();
  });
  $('#premNext')?.addEventListener('click', () => {
    state.premiereIdx = (state.premiereIdx + 1) % PREMIERES.length;
    renderPremiere();
  });

  // ---------- ROLE TOGGLE ----------
  function syncRoleUI() {
    const btn = $('#roleToggleBtn');
    const lbl = $('#roleToggleLabel');
    if (state.isMember) {
      btn.classList.add('is-member');
      lbl.textContent = 'Участник клуба ✓';
    } else {
      btn.classList.remove('is-member');
      lbl.textContent = 'Гость';
    }
    renderEvents();
  }
  $('#roleToggleBtn')?.addEventListener('click', () => {
    state.isMember = !state.isMember;
    syncRoleUI();
    showToast(state.isMember ? 'Режим «Участник клуба»: открыты клубные цены!' : 'Режим «Гость»: показаны обычные и клубные цены');
  });

  // ---------- DATES & AFISHA ----------
  function renderDates() {
    const wrap = $('#dateStrip');
    wrap.innerHTML = DATES.map((d) => `
      <button type="button" class="date-pill ${d.weekend ? 'is-weekend' : ''} ${state.activeDate === d.id ? 'is-active' : ''}" data-date="${d.id}">
        <div class="date-pill-day">${d.day}</div>
        <div class="date-pill-num">${d.num}</div>
      </button>
    `).join('');
    $$('.date-pill', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDate = btn.dataset.date;
        renderDates();
        renderEvents();
      });
    });
  }

  function renderEvents() {
    const grid = $('#eventsGrid');
    const q = state.search.trim().toLowerCase();
    const list = EVENTS.filter((ev) => {
      if (state.activeDate !== 'all' && ev.dateId !== state.activeDate) return false;
      if (state.activeCat !== 'all' && ev.cat !== state.activeCat) return false;
      if (q && !(ev.title + ' ' + ev.venue + ' ' + ev.desc).toLowerCase().includes(q)) return false;
      return true;
    });

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--ink-secondary)">По выбранным фильтрам событий нет. Нажмите «Сбросить фильтры».</div>`;
      return;
    }

    grid.innerHTML = list.map((ev) => {
      const isClub = ev.cat === 'club';
      const showPrice = isClub ? (state.isMember ? ev.clubPrice : ev.clubPrice) : ev.retailPrice;
      const priceNote = isClub
        ? (state.isMember ? 'Ваша клубная цена активна ✓' : 'Для участников клуба (взнос 300 ₽)')
        : (ev.flow === 'bot_or_vip' ? 'Бронь в @culturgurubot или заявка MAX' : 'Оплата на сайте');
      const ctaLabel = ev.flow === 'bot_or_vip' ? 'Выбрать / Бот' : 'Выбрать билет';
      return `
        <article class="event-card ${ev.cat === 'vip' ? 'event-card--vip' : ''}">
          <div class="event-media">
            <img src="${ev.img}" alt="${ev.title}" loading="lazy" />
            <div class="event-badges">
              <span class="badge ${ev.badgeClass}">${ev.badge}</span>
              <span class="badge badge-seats tabular">Осталось ${ev.seats} мест</span>
            </div>
          </div>
          <div class="event-body">
            <div class="event-meta tabular"><span>${ev.dateLabel}</span> · <span>${ev.venue}</span></div>
            <h3 class="event-title">${ev.title}</h3>
            <p class="event-desc">${ev.desc}</p>
            <div class="event-cover-note">🖼 ${ev.coverNote}</div>
            <div class="event-footer">
              <div class="tabular">
                <div class="price-main">${fmt(showPrice)}${isClub ? `<span class="price-old">${fmt(ev.retailPrice)}</span>` : ''}</div>
                <div class="price-note">${priceNote}</div>
              </div>
              <button type="button" class="btn ${ev.cat === 'vip' ? 'btn-gold' : 'btn-primary'} btn-sm" data-ev-open="${ev.id}">${ctaLabel}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-ev-open]', grid).forEach((btn) => {
      btn.addEventListener('click', () => openEventModal(btn.dataset.evOpen));
    });
  }

  $$('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.cat-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      state.activeCat = tab.dataset.cat;
      renderEvents();
    });
  });

  $$('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.dataset.jumpCat;
      state.activeCat = cat;
      $$('.cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === cat));
      renderEvents();
      $('#afisha').scrollIntoView({ behavior: 'smooth' });
    });
  });

  $('#searchInput')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderEvents();
  });

  $('#resetFiltersBtn')?.addEventListener('click', () => {
    state.activeDate = 'all';
    state.activeCat = 'all';
    state.search = '';
    $('#searchInput').value = '';
    $$('.cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === 'all'));
    renderDates();
    renderEvents();
  });

  // ---------- EDITORIAL HOVER-FOLLOW REPERTOIRE (New Zealand Opera) ----------
  function renderRepertoire() {
    const list = $('#repertoireList');
    const poster = $('#floatingPoster');
    const posterImg = $('#floatingPosterImg');
    const posterCap = $('#floatingPosterCap');

    list.innerHTML = REPERTOIRE.map((r, idx) => `
      <div class="rep-row" data-rep-idx="${idx}">
        <div class="rep-date tabular">${r.date}</div>
        <div class="rep-title">${r.title}</div>
        <div class="rep-venue">${r.venue}</div>
        <div class="rep-price tabular">${r.price}</div>
        <div class="rep-action"><span class="btn btn-outline btn-sm">Забронировать</span></div>
      </div>
    `).join('');

    $$('.rep-row', list).forEach((row) => {
      const item = REPERTOIRE[Number(row.dataset.repIdx)];
      row.addEventListener('mouseenter', () => {
        posterImg.src = item.img;
        posterCap.textContent = `${item.date} · ${item.venue}`;
        poster.classList.add('is-visible');
      });
      row.addEventListener('mousemove', (e) => {
        poster.style.left = (e.clientX + 145) + 'px';
        poster.style.top = (e.clientY - 10) + 'px';
      });
      row.addEventListener('mouseleave', () => poster.classList.remove('is-visible'));
      row.addEventListener('click', () => openModal('vipModal'));
    });
  }

  // ---------- PROMO CODES («По промокоду») ----------
  function renderPromos() {
    const grid = $('#promoGrid');
    grid.innerHTML = PROMOS.map((p) => `
      <article class="promo-card">
        <span class="promo-discount">${p.discount}</span>
        <h3 class="promo-title">${p.title}</h3>
        <p class="promo-desc">${p.desc}</p>
        <div class="promo-code-box">
          <span class="promo-code-str">${p.code}</span>
          <button type="button" class="btn btn-primary btn-sm" data-copy-code="${p.code}">Скопировать</button>
        </div>
        <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Перейти на сайт театра ↗</a>
      </article>
    `).join('');

    $$('[data-copy-code]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.copyCode;
        navigator.clipboard?.writeText(code).catch(() => {});
        btn.textContent = 'Скопировано ✓';
        showToast(`Промокод ${code} скопирован!`);
        setTimeout(() => { btn.textContent = 'Скопировать'; }, 2200);
      });
    });
  }

  // ---------- ONLINE LECTURES (No GetCourse) ----------
  function renderLectures() {
    const grid = $('#lecturesGrid');
    grid.innerHTML = LECTURES.map((l) => {
      const owned = state.ownedLectures.includes(l.id);
      return `
        <article class="lecture-card">
          <div class="lecture-thumb">
            <img src="${l.img}" alt="${l.title}" loading="lazy" />
            <button type="button" class="play-pill" data-lec-play="${l.id}" aria-label="Смотреть лекцию">▶</button>
            <span class="lecture-duration tabular">${l.duration}</span>
          </div>
          <div class="event-body">
            <div class="event-meta">${l.speaker}</div>
            <h3 class="event-title" style="font-size:22px">${l.title}</h3>
            <div class="event-footer" style="margin-top:auto">
              <div class="tabular">
                <div class="price-main">${owned ? 'Открыто в ЛК' : fmt(l.price)}</div>
                <div class="price-note">${owned ? 'Доступ бессрочный ✓' : 'Оплата здесь · без GetCourse'}</div>
              </div>
              <button type="button" class="btn ${owned ? 'btn-outline' : 'btn-primary'} btn-sm" data-lec-action="${l.id}">
                ${owned ? 'Смотреть ▶' : 'Купить запись'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-lec-play], [data-lec-action]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.lecPlay || btn.dataset.lecAction;
        const lec = LECTURES.find((x) => x.id === id);
        if (!lec) return;
        if (state.ownedLectures.includes(id)) {
          $('#playerTitle').textContent = lec.title;
          $('#playerMeta').textContent = `${lec.speaker} · Запись открыта в вашем Личном кабинете КультГуру.`;
          openModal('playerModal');
        } else {
          state.cart.push({ id: lec.id, title: 'Онлайн-лекция: ' + lec.title, price: lec.price, qty: 1, type: 'lecture', venue: 'Онлайн-лекторий КультГуру', address: 'Доступ в Личном кабинете', date: 'Запись · Бессрочно' });
          syncCartBadge();
          showToast('Лекция добавлена в корзину!');
          openModal('cartModal');
        }
      });
    });
  }

  // ---------- EVENT MODAL ----------
  function openEventModal(id) {
    const ev = EVENTS.find((x) => x.id === id);
    if (!ev) return;
    const body = $('#eventModalBody');
    if (ev.flow === 'bot_or_vip') {
      body.innerHTML = `
        <div class="section-kicker">${ev.badge} · ${ev.dateLabel}</div>
        <h3 style="font-family:var(--font-serif);font-size:32px;margin:0 0 8px">${ev.title}</h3>
        <p style="font-size:14px;color:var(--ink-secondary);margin:0 0 16px">${ev.venue} (${ev.address}). ${ev.desc}</p>
        <div style="padding:14px 16px;border-radius:14px;background:var(--bg-subtle);font-size:13.5px;margin-bottom:18px">
          <strong>Защита от двойных броней:</strong> актуальные ряды, места и депозиты по VIP-спектаклям и экскурсиям ведутся в Telegram-боте <strong>@culturgurubot</strong>. Вы можете выбрать место в боте или оставить заявку админу в MAX.
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" class="btn btn-tg">Выбрать места в @culturgurubot</a>
          <button type="button" class="btn btn-max" id="evToVipBtn">Заявка админу в MAX / TG</button>
        </div>
      `;
      $('#evToVipBtn').onclick = () => { closeAllModals(); openModal('vipModal'); };
    } else {
      const price = ev.clubPrice;
      body.innerHTML = `
        <div class="section-kicker">${ev.badge} · ${ev.dateLabel}</div>
        <h3 style="font-family:var(--font-serif);font-size:32px;margin:0 0 8px">${ev.title}</h3>
        <p style="font-size:14px;color:var(--ink-secondary);margin:0 0 14px">${ev.venue} · ${ev.address}. ${ev.desc}</p>
        ${!state.isMember ? `<div style="padding:12px 14px;border-radius:12px;background:var(--accent-crimson-soft);color:var(--accent-crimson);font-size:13px;margin-bottom:14px">Клубная цена <strong>${fmt(price)}</strong> действует для участников клуба (взнос 300 ₽ единоразово). В демо можно сразу добавить в корзину!</div>` : ''}
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border-radius:14px;background:var(--bg-subtle);margin-bottom:16px">
          <div><strong>Количество билетов</strong><div style="font-size:12px;color:var(--ink-secondary)">Осталось ${ev.seats} мест в квоте</div></div>
          <div style="display:flex;align-items:center;gap:10px">
            <button type="button" class="btn btn-outline btn-sm" id="qtyMinus">−</button>
            <strong class="tabular" id="qtyVal" style="min-width:20px;text-align:center">2</strong>
            <button type="button" class="btn btn-outline btn-sm" id="qtyPlus">+</button>
          </div>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="evAddCart">Добавить в корзину · <span id="evSum" class="tabular">${fmt(price * 2)}</span></button>
      `;
      let qty = 2;
      const syncQty = () => {
        $('#qtyVal').textContent = qty;
        $('#evSum').textContent = fmt(price * qty);
      };
      $('#qtyMinus').onclick = () => { if (qty > 1) { qty--; syncQty(); } };
      $('#qtyPlus').onclick = () => { if (qty < Math.min(6, ev.seats)) { qty++; syncQty(); } };
      $('#evAddCart').onclick = () => {
        state.cart.push({ id: ev.id, title: ev.title, price, qty, type: 'club', venue: ev.venue, address: ev.address, date: ev.dateLabel });
        syncCartBadge();
        closeAllModals();
        showToast('Билеты добавлены в корзину!');
        openModal('cartModal');
      };
    }
    openModal('eventModal');
  }

  // ---------- CART & CHECKOUT (NO PDF — TEXT INSTRUCTION CARD!) ----------
  function syncCartBadge() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    $('#cartBadge').textContent = count;
    const dock = $('#dockCartCnt');
    if (dock) dock.textContent = count ? `Корзина (${count})` : 'Корзина';
  }

  function renderCart() {
    const body = $('#cartModalBody');
    if (!state.cart.length) {
      body.innerHTML = `<p style="color:var(--ink-secondary)">Корзина пока пуста. Выберите спектакль в разделе «По спискам» или запись в «Онлайн-лектории».</p>`;
      return;
    }
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    body.innerHTML = `
      <div style="display:grid;gap:10px;margin-bottom:18px">
        ${state.cart.map((item, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--bg-subtle)">
            <div>
              <strong>${item.title}</strong>
              <div style="font-size:12.5px;color:var(--ink-secondary)">${item.date} · ${item.qty} шт. × ${fmt(item.price)}</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-rm-cart="${idx}">✕</button>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-top:1px solid var(--border-hairline);margin-bottom:16px">
        <span style="font-weight:600">Итого к оплате (Robokassa · СБП / Карта):</span>
        <strong class="tabular" style="font-size:24px">${fmt(total)}</strong>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="demoPayBtn">Оплатить ${fmt(total)} (демо без списания)</button>
    `;

    $$('[data-rm-cart]', body).forEach((b) => {
      b.onclick = () => {
        state.cart.splice(Number(b.dataset.rmCart), 1);
        syncCartBadge();
        renderCart();
      };
    });

    $('#demoPayBtn').onclick = () => {
      state.cart.forEach((item) => {
        if (item.type === 'lecture') {
          if (!state.ownedLectures.includes(item.id)) state.ownedLectures.push(item.id);
        } else {
          state.orders.unshift({
            id: 'KG-' + Math.floor(21000 + Math.random() * 8000),
            title: `${item.title} (${item.venue})`,
            date: item.date,
            venue: item.venue,
            address: item.address,
            qty: item.qty,
            total: item.price * item.qty,
            instruction: `Подойдите за 30 мин до начала к администратору театра (${item.address}). Назовите фамилию «${state.user.name.split(' ')[0]}» (список КультГуру, ${item.qty} шт.). Печатать PDF не нужно.`
          });
        }
      });
      state.cart = [];
      syncCartBadge();
      renderLectures();
      body.innerHTML = `
        <div style="padding:18px;border-radius:16px;background:var(--accent-emerald-soft);border:1px solid rgba(31,122,90,0.3);margin-bottom:16px">
          <strong style="color:var(--accent-emerald);font-size:16px">✓ Оплата прошла успешно!</strong>
          <p style="font-size:13.5px;margin:6px 0 0">Инструкция по выкупу (что / когда / адрес) и доступ к записям уже в вашем Личном кабинете и отправлены на почту. Печатать PDF-купон не нужно.</p>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="goCabAfterPay">Открыть Личный кабинет</button>
      `;
      $('#goCabAfterPay').onclick = () => { closeAllModals(); openModal('cabinetModal'); };
    };
  }

  // ---------- CABINET (Orders with text instructions + Owned Video Lectures) ----------
  function renderCabinet() {
    $('#cabUserName').textContent = `${state.user.name} · ${state.isMember ? 'Участник клуба ✓' : 'Гость'}`;
    const body = $('#cabinetModalBody');
    body.innerHTML = `
      <div style="display:grid;gap:18px">
        <div>
          <h4 style="margin:0 0 10px;font-size:15px">Мои билеты «По спискам» (без PDF — просто адрес и инструкция)</h4>
          <div style="display:grid;gap:10px">
            ${state.orders.map((o) => `
              <div style="padding:16px;border-radius:16px;background:var(--bg-subtle);border:1px solid var(--border-hairline)">
                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
                  <strong>${o.title}</strong>
                  <span class="tabular" style="font-size:12.5px;color:var(--accent-emerald);font-weight:700">${o.date} · ${o.qty} бил.</span>
                </div>
                <div style="font-size:13px;color:var(--ink-secondary);margin-top:4px">📍 Адрес: <strong>${o.address}</strong></div>
                <div style="font-size:13px;margin-top:8px;padding:10px 12px;border-radius:10px;background:#fff;border:1px solid var(--border-hairline)">
                  <strong>Инструкция выкупа:</strong> ${o.instruction}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 10px;font-size:15px">Мои онлайн-лекции в записи (прямо на платформе)</h4>
          <div style="display:grid;gap:10px">
            ${state.ownedLectures.map((lid) => {
              const l = LECTURES.find((x) => x.id === lid);
              if (!l) return '';
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--bg-subtle);flex-wrap:wrap">
                  <div><strong>${l.title}</strong><div style="font-size:12.5px;color:var(--ink-secondary)">${l.speaker}</div></div>
                  <button type="button" class="btn btn-primary btn-sm" data-cab-play="${l.id}">Смотреть запись ▶</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
    $$('[data-cab-play]', body).forEach((b) => {
      b.onclick = () => {
        const l = LECTURES.find((x) => x.id === b.dataset.cabPlay);
        closeAllModals();
        $('#playerTitle').textContent = l.title;
        $('#playerMeta').textContent = l.speaker;
        openModal('playerModal');
      };
    });
  }

  // ---------- INTERACTIVE THEATER HALL ----------
  const TIERS = {
    parter: { name: 'Партер VIP · Ряды 1–5', zoom: 'Оптика 3.2× · Обзор 100%', scale: 'scale(1.16) translateY(-2%)' },
    box: { name: 'Императорские ложи · Приватный обзор', zoom: 'Оптика 2.6× · Панорама сцены', scale: 'scale(1.08) translateX(3%)' },
    beletazh: { name: 'Бельэтаж (Клуб) · Центр зала', zoom: 'Оптика 2.0× · Отличная акустика', scale: 'scale(1.03)' },
    balcony: { name: 'Балкон · Социальная квота', zoom: 'Оптика 1.4× · Весь зал как на ладони', scale: 'scale(1)' }
  };
  $$('.hall-tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.hall-tier-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const t = TIERS[btn.dataset.tier];
      $('#binoTierName').textContent = t.name;
      $('#binoZoom').textContent = t.zoom;
      $('#binoImg').style.transform = t.scale;
    });
  });

  // ---------- 3D HOLOGRAPHIC CARD STUDIO & CALCULATOR ----------
  const holoCard = $('#holoCard');
  if (holoCard) {
    holoCard.addEventListener('mousemove', (e) => {
      const r = holoCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 16;
      holoCard.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      holoCard.style.setProperty('--hx', (px * 100).toFixed(0) + '%');
      holoCard.style.setProperty('--hy', (py * 100).toFixed(0) + '%');
    });
    holoCard.addEventListener('mouseleave', () => {
      holoCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  $('#modeClubBtn')?.addEventListener('click', () => {
    $('#modeClubBtn').classList.add('is-active');
    $('#modeAbonBtn').classList.remove('is-active');
    holoCard.classList.remove('is-abonement');
    $('#holoTier').textContent = 'КЛУБНЫЙ ПРОПУСК · СПБ';
    $('#holoMeta').textContent = '25 театров · Взнос 300 ₽';
  });
  $('#modeAbonBtn')?.addEventListener('click', () => {
    $('#modeAbonBtn').classList.add('is-active');
    $('#modeClubBtn').classList.remove('is-active');
    holoCard.classList.add('is-abonement');
    $('#holoTier').textContent = 'АБОНЕМЕНТ · 10 ПРОЛОГОВ';
    $('#holoMeta').textContent = 'VIP-приоритет · 20 000 ₽';
  });

  $('#holderInput')?.addEventListener('input', (e) => {
    $('#holoHolder').textContent = e.target.value.trim() || 'Анна Сергеева';
  });

  $('#visitsRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const retail = v * 3000;
    const club = v * 600 + 300;
    const save = Math.max(0, retail - club);
    $('#visitsVal').textContent = `${v} спектакл${v === 1 ? 'ь' : v < 5 ? 'я' : 'ей'}`;
    $('#calcRetail').textContent = fmt(retail);
    $('#calcSave').textContent = fmt(save);
  });

  // ---------- VIP GOLDEN DUST CANVAS ----------
  const canvas = $('#vipDustCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const dots = Array.from({ length: 28 }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, vy: 0.0005 + Math.random() * 0.001, a: 0.25 + Math.random() * 0.55
    }));
    const resize = () => {
      canvas.width = canvas.offsetWidth || 600;
      canvas.height = canvas.offsetHeight || 340;
    };
    resize();
    window.addEventListener('resize', resize);
    (function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.y -= d.vy;
        if (d.y < 0) { d.y = 1; d.x = Math.random(); }
        ctx.beginPath();
        ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 194, 122, ${d.a})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  // ---------- FLOATING ASSISTANT WIDGET (@culturgurubot + MAX) ----------
  const bubble = $('#assistantBubble');
  setTimeout(() => {
    if (bubble && !sessionStorage.getItem('kg_assistant_closed')) {
      bubble.classList.remove('is-hidden');
    }
  }, 3500);
  $('#assistantClose')?.addEventListener('click', () => {
    bubble.classList.add('is-hidden');
    sessionStorage.setItem('kg_assistant_closed', '1');
  });
  $('#assistantFab')?.addEventListener('click', () => {
    bubble.classList.toggle('is-hidden');
  });
  $('#assistantSiteBtn')?.addEventListener('click', () => {
    bubble.classList.add('is-hidden');
    $('#afisha').scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- DEMO ADMIN FOR POLINA (Add + Duplicate + Copy FIO-Qty) ----------
  function renderAdminList() {
    const list = $('#adminShowsList');
    list.innerHTML = ADMIN_SHOWS.map((s) => `
      <div class="admin-item">
        <div>
          <strong>${s.title}</strong> · <span style="color:var(--ink-secondary)">${s.theater}</span>
          <div style="font-size:12.5px;color:var(--ink-secondary)" class="tabular">${s.date} · ${s.quota} · Продано: ${s.sold}</div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-dup-show="${s.id}">⧉ Дублировать</button>
      </div>
    `).join('');

    $$('[data-dup-show]', list).forEach((b) => {
      b.onclick = () => {
        const orig = ADMIN_SHOWS.find((x) => x.id === Number(b.dataset.dupShow));
        if (!orig) return;
        ADMIN_SHOWS.unshift({
          ...orig,
          id: Date.now(),
          date: 'Новая дата · 19:00',
          sold: 0
        });
        renderAdminList();
        showToast(`Спектакль «${orig.title}» сдублирован с той же обложкой!`);
      };
    });
  }

  $('#adminAddForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    ADMIN_SHOWS.unshift({
      id: Date.now(),
      theater: $('#admTheater').value,
      title: $('#admTitle').value,
      date: $('#admDate').value,
      quota: $('#admPrice').value,
      sold: 0
    });
    renderAdminList();
    showToast('Спектакль опубликован в афишу за 1 клик!');
  });

  $('#admCopyListBtn')?.addEventListener('click', () => {
    const text = 'Список КультГуру (Ревизор, 12 дек 19:00):\nИванова Елена — 2\nПетров Алексей — 1\nСмирнова Ольга — 3\nКузнецова Марина — 2';
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast('Список «ФИО — количество» скопирован для Telegram/MAX!');
  });

  // ---------- FORMS & MODALS WIRING ----------
  $('#clubForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.isMember = true;
    state.user.name = $('#clubName').value.trim() || state.user.name;
    state.user.phone = $('#clubPhone').value.trim() || state.user.phone;
    state.user.email = $('#clubEmail').value.trim() || state.user.email;
    state.user.category = $('#clubCategory').value;
    syncRoleUI();
    closeAllModals();
    showToast('Добро пожаловать в клуб КультГуру! Клубные цены открыты ✓');
  });

  $('#vipForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    closeAllModals();
    showToast('Заявка мгновенно отправлена в MAX, Telegram и общую админку!');
  });

  $$('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.dataset.openModal));
  });
  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeAllModals));
  $$('.modal-backdrop').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });

  // ---------- INIT ----------
  renderPremiere();
  renderDates();
  renderEvents();
  renderRepertoire();
  renderPromos();
  renderLectures();
  syncCartBadge();
})();
