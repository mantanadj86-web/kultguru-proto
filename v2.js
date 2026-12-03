/* ==========================================================================
   КУЛЬТГУРУ v2 (DISTILLED) — 9 УНИКАЛЬНЫХ ФОТО, 5 ВКЛАДОК В ЕДИНОЙ АФИШЕ,
   МОБИЛЬНЫЙ DOCK-ПОМОЩНИК И ДЕМО-АДМИНКА ПОЛИНЫ
   ========================================================================== */

(function () {
  'use strict';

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
        date: '13 декабря · 18:00',
        venue: 'Театр на Литейном',
        address: 'Литейный пр., д. 51 (м. Маяковская)',
        qty: 2,
        total: 600,
        instruction: 'Подойдите за 30 минут до начала к стойке администратора слева от главного входа. Назовите фамилию «Иванова» (список КультГуру, 2 билета).'
      }
    ],
    ownedLectures: ['ev-lec-1'],
    premiereIdx: 0
  };

  // ---------- DATA (EVERY SINGLE CARD HAS ITS OWN UNIQUE PHOTO!) ----------
  const PREMIERES = [
    {
      badge: 'VIP · Мариинский театр',
      meta: '14 декабря · 19:00 · Пролог + балет',
      title: 'Щелкунчик · Царская ложа',
      desc: 'Театральный пролог с балетоведом перед спектаклем и лучшие места в партере и ложах бельэтажа.',
      price: '54 000 ₽',
      priceSub: 'или через @culturgurubot',
      img: 'assets/ballet-vip.jpg',
      eventId: 'ev-vip-1'
    },
    {
      badge: 'Экскурсия · Редкий доступ',
      meta: '15 декабря · 15:00 · Группа до 14 чел.',
      title: 'Особняк Кельха · Готический зал',
      desc: 'Закрытый маршрут по неоготическому особняку Петербурга. Актуальные места — в @culturgurubot.',
      price: '2 800 ₽',
      priceSub: 'свободно 4 места',
      img: 'assets/excursion-mansion.jpg',
      eventId: 'ev-exc-1'
    },
    {
      badge: 'По спискам · Клуб 300 ₽',
      meta: '12 декабря · 19:00 · Осталось 7 мест',
      title: 'Ревизор · ТЮЗ им. Брянцева',
      desc: 'Классика на большой сцене по клубным спискам. После оплаты — адрес и инструкция выкупа в ЛК.',
      price: '350 ₽',
      priceSub: 'вместо 2 400 ₽ для участников клуба',
      img: 'assets/drama-stage.jpg',
      eventId: 'ev-club-1'
    }
  ];

  const DATES = [
    { id: 'all', day: 'Все', num: 'Дек', weekend: false },
    { id: '12', day: 'Сб', num: '12', weekend: true },
    { id: '13', day: 'Вс', num: '13', weekend: true },
    { id: '14', day: 'Пн', num: '14', weekend: false },
    { id: '15', day: 'Вт', num: '15', weekend: false },
    { id: '18', day: 'Пт', num: '18', weekend: false },
    { id: '19', day: 'Сб', num: '19', weekend: true }
  ];

  // Unified 5-direction catalog — ZERO repeated photos!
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
      desc: 'Гоголевская классика на большой сцене. Билеты выдаются по фамильному списку у администратора.',
      retailPrice: 2400,
      clubPrice: 350,
      seats: 7,
      img: 'assets/drama-stage.jpg',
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
      desc: 'Ироничная постановка. Никаких PDF — после оплаты в ЛК появляется карточка с адресом и инструкцией.',
      retailPrice: 2100,
      clubPrice: 300,
      seats: 11,
      img: 'assets/theater-comedy.jpg',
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
      desc: 'Авторский театральный пролог перед спектаклем и лучшие места. Актуальные ряды — в @culturgurubot.',
      retailPrice: 54000,
      clubPrice: 54000,
      seats: 4,
      img: 'assets/ballet-vip.jpg',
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
      desc: 'Редкий закрытый маршрут: парадная дубовая лестница, неоготическая столовая и тайны владельцев.',
      retailPrice: 2800,
      clubPrice: 2800,
      seats: 4,
      img: 'assets/excursion-mansion.jpg',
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
      img: 'assets/excursion-museum.jpg',
      flow: 'bot_or_vip'
    },
    {
      id: 'ev-lec-1',
      cat: 'lecture',
      badge: 'Онлайн лекторий',
      badgeClass: 'badge-lecture',
      dateId: 'all',
      dateLabel: 'Запись · 1 ч 24 мин',
      venue: 'Александр Сергеев',
      address: 'Личный кабинет КультГуру',
      title: 'Как смотреть балет и видеть скрытые смыслы',
      desc: 'Запись лекции прямо на нашей платформе без GetCourse — бессрочный доступ в Личном кабинете.',
      retailPrice: 1200,
      clubPrice: 1200,
      seats: 99,
      img: 'assets/lecture-salon.jpg',
      flow: 'lecture'
    },
    {
      id: 'ev-lec-2',
      cat: 'lecture',
      badge: 'Онлайн лекторий',
      badgeClass: 'badge-lecture',
      dateId: 'all',
      dateLabel: 'Запись · 58 мин',
      venue: 'КультГуру Лекторий',
      address: 'Личный кабинет КультГуру',
      title: 'Симфония и опера: гид перед походом в Мариинский',
      desc: 'Разбираем главные партитуры и этикет императорских лож перед вечерним выходом в театр.',
      retailPrice: 950,
      clubPrice: 950,
      seats: 99,
      img: 'assets/opera-gala.jpg',
      flow: 'lecture'
    },
    {
      id: 'ev-promo-1',
      cat: 'promo',
      badge: 'По промокоду · −35%',
      badgeClass: 'badge-promo',
      dateId: '19',
      dateLabel: 'Весь декабрь',
      venue: 'Театр комедии им. Акимова',
      address: 'Невский пр., д. 56',
      title: 'Закрытая скидка на вечерние спектакли',
      desc: 'Партнёрская акция: скопируйте промокод и примените его при покупке прямо на сайте театра.',
      promoCode: 'KULTGURU35',
      promoUrl: 'https://akimovkomedia.ru/',
      img: 'assets/hero-theater.jpg',
      flow: 'promo'
    },
    {
      id: 'ev-promo-2',
      cat: 'promo',
      badge: 'По промокоду · −25%',
      badgeClass: 'badge-promo',
      dateId: '19',
      dateLabel: 'Весь декабрь',
      venue: 'Филармония им. Шостаковича',
      address: 'Михайловская ул., д. 2',
      title: 'Симфонические вечера в Большом зале',
      desc: 'Спецпредложение для подписчиков КультГуру на декабрьские концерты.',
      promoCode: 'PHILGURU25',
      promoUrl: 'https://www.philharmonia.spb.ru/',
      img: 'assets/ballet-rehearsal.jpg',
      flow: 'promo'
    }
  ];

  const REPERTOIRE = [
    { date: '14 ДЕК', title: 'Бахчисарайский фонтан · Театральный пролог', venue: 'Мариинский театр', price: '2 500 ₽', img: 'assets/ballet-vip.jpg' },
    { date: '16 ДЕК', title: 'Анюта · Пролог + партер', venue: 'Михайловский театр', price: '18 000 ₽', img: 'assets/ballet-rehearsal.jpg' },
    { date: '18 ДЕК', title: 'Синагога с генизой · Закрытая экскурсия', venue: 'Лермонтовский пр., 2', price: '2 400 ₽', img: 'assets/excursion-mansion.jpg' },
    { date: '20 ДЕК', title: 'Конёк-горбунок · Семейный VIP-вечер', venue: 'Мариинский-2', price: '24 000 ₽', img: 'assets/opera-gala.jpg' }
  ];

  const ADMIN_SHOWS = [
    { id: 1, theater: 'По спискам · ТЮЗ им. Брянцева', title: 'Ревизор', date: '12 дек · 19:00', quota: '18 мест · 350 ₽', sold: 11 },
    { id: 2, theater: 'Экскурсия · Особняк Кельха', title: 'Готический зал', date: '15 дек · 15:00', quota: '14 мест · 2 800 ₽', sold: 10 },
    { id: 3, theater: 'VIP · Мариинский театр', title: 'Щелкунчик · Пролог', date: '14 дек · 19:00', quota: '8 мест · 54 000 ₽', sold: 4 }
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
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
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
    if (curtain) setTimeout(() => curtain.classList.add('is-open'), 240);
  });

  // ---------- HERO SPOTLIGHT & PREMIERES ----------
  const heroSec = $('#heroSection');
  if (heroSec) {
    heroSec.addEventListener('mousemove', (e) => {
      const r = heroSec.getBoundingClientRect();
      heroSec.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
      heroSec.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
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
  $('#premPrev')?.addEventListener('click', () => { state.premiereIdx = (state.premiereIdx - 1 + PREMIERES.length) % PREMIERES.length; renderPremiere(); });
  $('#premNext')?.addEventListener('click', () => { state.premiereIdx = (state.premiereIdx + 1) % PREMIERES.length; renderPremiere(); });

  // ---------- ROLE TOGGLE ----------
  function syncRoleUI() {
    const btn = $('#roleToggleBtn');
    const lbl = $('#roleToggleLabel');
    if (btn && lbl) {
      btn.classList.toggle('is-member', state.isMember);
      lbl.textContent = state.isMember ? 'Участник клуба ✓' : 'Гость';
    }
    renderEvents();
  }
  $('#roleToggleBtn')?.addEventListener('click', () => {
    state.isMember = !state.isMember;
    syncRoleUI();
    showToast(state.isMember ? 'Режим «Участник клуба»: открыты клубные цены!' : 'Режим «Гость»');
  });

  // ---------- UNIFIED 5-TAB AFISHA ----------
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
    let list = EVENTS.filter((ev) => {
      if (state.activeDate !== 'all' && ev.dateId !== 'all' && ev.dateId !== state.activeDate) return false;
      if (state.activeCat !== 'all' && ev.cat !== state.activeCat) return false;
      if (q && !(ev.title + ' ' + ev.venue + ' ' + ev.desc).toLowerCase().includes(q)) return false;
      return true;
    });

    // When "Все события" is selected with no search/date filter, show 6 distinct representative cards (1–2 from each direction) so page stays crisp and never bloated!
    if (state.activeCat === 'all' && state.activeDate === 'all' && !q) {
      list = [EVENTS[0], EVENTS[1], EVENTS[2], EVENTS[3], EVENTS[5], EVENTS[7]];
    }

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--ink-secondary)">По выбранным фильтрам событий нет. Нажмите «Сбросить фильтры».</div>`;
      return;
    }

    grid.innerHTML = list.map((ev) => {
      if (ev.flow === 'promo') {
        return `
          <article class="event-card event-card--promo">
            <div class="event-media">
              <img src="${ev.img}" alt="${ev.title}" loading="lazy" />
              <div class="event-badges"><span class="badge ${ev.badgeClass}">${ev.badge}</span></div>
            </div>
            <div class="event-body">
              <div class="event-meta">${ev.dateLabel} · ${ev.venue}</div>
              <h3 class="event-title">${ev.title}</h3>
              <p class="event-desc">${ev.desc}</p>
              <div class="promo-code-box">
                <span class="promo-code-str">${ev.promoCode}</span>
                <button type="button" class="btn btn-primary btn-sm" data-copy-code="${ev.promoCode}">Скопировать</button>
              </div>
              <a href="${ev.promoUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Перейти на сайт театра ↗</a>
            </div>
          </article>
        `;
      }

      if (ev.flow === 'lecture') {
        const owned = state.ownedLectures.includes(ev.id);
        return `
          <article class="event-card">
            <div class="event-media">
              <img src="${ev.img}" alt="${ev.title}" loading="lazy" />
              <div class="event-badges"><span class="badge ${ev.badgeClass}">${ev.badge}</span></div>
              <button type="button" class="play-pill" data-lec-action="${ev.id}" aria-label="Смотреть">▶</button>
            </div>
            <div class="event-body">
              <div class="event-meta">${ev.dateLabel} · ${ev.venue}</div>
              <h3 class="event-title">${ev.title}</h3>
              <p class="event-desc">${ev.desc}</p>
              <div class="event-footer">
                <div class="tabular">
                  <div class="price-main">${owned ? 'Открыто в ЛК' : fmt(ev.retailPrice)}</div>
                  <div class="price-note">${owned ? 'Доступ бессрочный ✓' : 'Без GetCourse · видео в ЛК'}</div>
                </div>
                <button type="button" class="btn ${owned ? 'btn-outline' : 'btn-primary'} btn-sm" data-lec-action="${ev.id}">${owned ? 'Смотреть ▶' : 'Купить'}</button>
              </div>
            </div>
          </article>
        `;
      }

      const isClub = ev.cat === 'club';
      const priceNote = isClub
        ? (state.isMember ? 'Клубная цена активна ✓' : 'По взносу клуба 300 ₽')
        : 'Бронь в @culturgurubot / MAX';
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
            <div class="event-meta tabular">${ev.dateLabel} · ${ev.venue}</div>
            <h3 class="event-title">${ev.title}</h3>
            <p class="event-desc">${ev.desc}</p>
            <div class="event-footer">
              <div class="tabular">
                <div class="price-main">${fmt(ev.clubPrice)}${isClub ? `<span class="price-old">${fmt(ev.retailPrice)}</span>` : ''}</div>
                <div class="price-note">${priceNote}</div>
              </div>
              <button type="button" class="btn ${ev.cat === 'vip' ? 'btn-gold' : 'btn-primary'} btn-sm" data-ev-open="${ev.id}">${ev.flow === 'bot_or_vip' ? 'Выбрать / Бот' : 'Билет'}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-ev-open]', grid).forEach((b) => b.addEventListener('click', () => openEventModal(b.dataset.evOpen)));
    $$('[data-copy-code]', grid).forEach((b) => {
      b.addEventListener('click', () => {
        const code = b.dataset.copyCode;
        navigator.clipboard?.writeText(code).catch(() => {});
        b.textContent = 'Скопировано ✓';
        showToast(`Промокод ${code} скопирован!`);
        setTimeout(() => { b.textContent = 'Скопировать'; }, 2000);
      });
    });
    $$('[data-lec-action]', grid).forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.lecAction;
        const lec = EVENTS.find((x) => x.id === id);
        if (!lec) return;
        if (state.ownedLectures.includes(id)) {
          $('#playerTitle').textContent = lec.title;
          $('#playerMeta').textContent = `${lec.venue} · ${lec.dateLabel} · Запись открыта в вашем Личном кабинете КультГуру.`;
          openModal('playerModal');
        } else {
          state.cart.push({ id: lec.id, title: 'Онлайн-лекция: ' + lec.title, price: lec.retailPrice, qty: 1, type: 'lecture', venue: 'Онлайн-лекторий', address: 'Личный кабинет', date: lec.dateLabel });
          syncCartBadge();
          showToast('Лекция добавлена в корзину!');
          openModal('cartModal');
        }
      });
    });
  }

  function jumpToCategory(cat) {
    state.activeCat = cat;
    state.activeDate = 'all';
    $$('.cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === cat));
    renderDates();
    renderEvents();
    $('#afisha').scrollIntoView({ behavior: 'smooth' });
  }

  $$('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.cat-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      state.activeCat = tab.dataset.cat;
      renderEvents();
    });
  });
  $$('[data-jump-cat]').forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); jumpToCategory(el.dataset.jumpCat); }));
  $('#searchInput')?.addEventListener('input', (e) => { state.search = e.target.value; renderEvents(); });
  $('#resetFiltersBtn')?.addEventListener('click', () => {
    state.activeDate = 'all'; state.activeCat = 'all'; state.search = '';
    $('#searchInput').value = '';
    $$('.cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === 'all'));
    renderDates(); renderEvents();
  });

  // ---------- EDITORIAL HOVER-FOLLOW REPERTOIRE (Desktop hover / Mobile stacked card) ----------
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
        <div class="rep-action"><span class="btn btn-outline-light btn-sm">Забронировать</span></div>
      </div>
    `).join('');

    $$('.rep-row', list).forEach((row) => {
      const item = REPERTOIRE[Number(row.dataset.repIdx)];
      row.addEventListener('mouseenter', () => {
        if (window.innerWidth <= 720) return;
        posterImg.src = item.img;
        posterCap.textContent = `${item.date} · ${item.venue}`;
        poster.classList.add('is-visible');
      });
      row.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 720) return;
        poster.style.left = (e.clientX + 140) + 'px';
        poster.style.top = (e.clientY - 10) + 'px';
      });
      row.addEventListener('mouseleave', () => poster.classList.remove('is-visible'));
      row.addEventListener('click', () => openModal('vipModal'));
    });
  }

  // ---------- EVENT MODAL ----------
  function openEventModal(id) {
    const ev = EVENTS.find((x) => x.id === id);
    if (!ev) return;
    const body = $('#eventModalBody');
    if (ev.flow === 'bot_or_vip') {
      body.innerHTML = `
        <div style="font-size:12.5px;color:var(--accent-crimson);font-weight:700;margin-bottom:6px">${ev.badge} · ${ev.dateLabel}</div>
        <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">${ev.title}</h3>
        <p style="font-size:14px;color:var(--ink-secondary);margin:0 0 16px">${ev.venue} (${ev.address}). ${ev.desc}</p>
        <div style="padding:13px 15px;border-radius:14px;background:var(--bg-subtle);font-size:13.5px;margin-bottom:16px">
          Актуальные ряды, места и абонементы ведутся в <strong>@culturgurubot</strong> — это исключает двойные брони. Можно выбрать место в боте или оставить заявку админу в MAX.
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" class="btn btn-tg">Выбрать в @culturgurubot</a>
          <button type="button" class="btn btn-max" id="evToVipBtn">Заявка в MAX / TG</button>
        </div>
      `;
      $('#evToVipBtn').onclick = () => { closeAllModals(); openModal('vipModal'); };
    } else {
      const price = ev.clubPrice;
      body.innerHTML = `
        <div style="font-size:12.5px;color:var(--accent-crimson);font-weight:700;margin-bottom:6px">${ev.badge} · ${ev.dateLabel}</div>
        <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">${ev.title}</h3>
        <p style="font-size:14px;color:var(--ink-secondary);margin:0 0 14px">${ev.venue} · ${ev.address}. ${ev.desc}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border-radius:14px;background:var(--bg-subtle);margin-bottom:16px">
          <div><strong>Количество билетов</strong><div style="font-size:12px;color:var(--ink-secondary)">В квоте ${ev.seats} мест</div></div>
          <div style="display:flex;align-items:center;gap:10px">
            <button type="button" class="btn btn-outline btn-sm" id="qtyMinus">−</button>
            <strong class="tabular" id="qtyVal" style="min-width:20px;text-align:center">2</strong>
            <button type="button" class="btn btn-outline btn-sm" id="qtyPlus">+</button>
          </div>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="evAddCart">В корзину · <span id="evSum" class="tabular">${fmt(price * 2)}</span></button>
      `;
      let qty = 2;
      const syncQty = () => { $('#qtyVal').textContent = qty; $('#evSum').textContent = fmt(price * qty); };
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

  // ---------- CART & CABINET ----------
  function syncCartBadge() {
    $('#cartBadge').textContent = state.cart.reduce((s, i) => s + i.qty, 0);
  }

  function renderCart() {
    const body = $('#cartModalBody');
    if (!state.cart.length) {
      body.innerHTML = `<p style="color:var(--ink-secondary)">Корзина пуста. Выберите спектакль «По спискам» или запись в «Онлайн-лектории».</p>`;
      return;
    }
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    body.innerHTML = `
      <div style="display:grid;gap:10px;margin-bottom:16px">
        ${state.cart.map((item, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--bg-subtle)">
            <div><strong>${item.title}</strong><div style="font-size:12.5px;color:var(--ink-secondary)">${item.date} · ${item.qty} шт. × ${fmt(item.price)}</div></div>
            <button type="button" class="btn btn-outline btn-sm" data-rm-cart="${idx}">✕</button>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-top:1px solid var(--border-hairline);margin-bottom:16px">
        <span style="font-weight:600">Итого (Robokassa · СБП / Карта):</span>
        <strong class="tabular" style="font-size:22px">${fmt(total)}</strong>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="demoPayBtn">Оплатить ${fmt(total)} (демо)</button>
    `;
    $$('[data-rm-cart]', body).forEach((b) => { b.onclick = () => { state.cart.splice(Number(b.dataset.rmCart), 1); syncCartBadge(); renderCart(); }; });
    $('#demoPayBtn').onclick = () => {
      state.cart.forEach((item) => {
        if (item.type === 'lecture') {
          if (!state.ownedLectures.includes(item.id)) state.ownedLectures.push(item.id);
        } else {
          state.orders.unshift({
            id: 'KG-' + Math.floor(21000 + Math.random() * 8000),
            title: `${item.title} (${item.venue})`,
            date: item.date, venue: item.venue, address: item.address, qty: item.qty, total: item.price * item.qty,
            instruction: `Подойдите за 30 мин до начала к администратору (${item.address}). Назовите фамилию «${state.user.name.split(' ')[0]}» (список КультГуру, ${item.qty} шт.). Печатать PDF не нужно.`
          });
        }
      });
      state.cart = []; syncCartBadge(); renderEvents();
      body.innerHTML = `
        <div style="padding:16px;border-radius:14px;background:var(--accent-emerald-soft);border:1px solid rgba(31,122,90,0.3);margin-bottom:14px">
          <strong style="color:var(--accent-emerald)">✓ Оплата прошла!</strong>
          <p style="font-size:13.5px;margin:6px 0 0">Адрес театра, инструкция выкупа и доступ к видеозаписям уже в Личном кабинете.</p>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="goCabAfterPay">Открыть Личный кабинет</button>
      `;
      $('#goCabAfterPay').onclick = () => { closeAllModals(); openModal('cabinetModal'); };
    };
  }

  function renderCabinet() {
    $('#cabUserName').textContent = `${state.user.name} · ${state.isMember ? 'Участник клуба ✓' : 'Гость'}`;
    const body = $('#cabinetModalBody');
    body.innerHTML = `
      <div style="display:grid;gap:18px">
        <div>
          <h4 style="margin:0 0 10px;font-size:15px">Мои билеты «По спискам» (без PDF — адрес и инструкция)</h4>
          <div style="display:grid;gap:10px">
            ${state.orders.map((o) => `
              <div style="padding:14px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border-hairline)">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <strong>${o.title}</strong>
                  <span class="tabular" style="font-size:12.5px;color:var(--accent-emerald);font-weight:700">${o.date} · ${o.qty} бил.</span>
                </div>
                <div style="font-size:13px;color:var(--ink-secondary);margin-top:4px">Адрес: <strong>${o.address}</strong></div>
                <div style="font-size:13px;margin-top:8px;padding:10px 12px;border-radius:10px;background:#fff;border:1px solid var(--border-hairline)">${o.instruction}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 10px;font-size:15px">Мои онлайн-лекции в записи</h4>
          <div style="display:grid;gap:10px">
            ${state.ownedLectures.map((lid) => {
              const l = EVENTS.find((x) => x.id === lid);
              if (!l) return '';
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--bg-subtle);flex-wrap:wrap">
                  <div><strong>${l.title}</strong><div style="font-size:12.5px;color:var(--ink-secondary)">${l.venue} · ${l.dateLabel}</div></div>
                  <button type="button" class="btn btn-primary btn-sm" data-cab-play="${l.id}">Смотреть ▶</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
    $$('[data-cab-play]', body).forEach((b) => {
      b.onclick = () => {
        const l = EVENTS.find((x) => x.id === b.dataset.cabPlay);
        closeAllModals();
        $('#playerTitle').textContent = l.title;
        $('#playerMeta').textContent = `${l.venue} · ${l.dateLabel}`;
        openModal('playerModal');
      };
    });
  }

  // ---------- HALL BINOCULARS ----------
  const TIERS = {
    parter: { name: 'Партер VIP · Ряды 1–5', zoom: 'Оптика 3.2×', scale: 'scale(1.16) translateY(-2%)' },
    box: { name: 'Императорские ложи', zoom: 'Оптика 2.6×', scale: 'scale(1.08) translateX(3%)' },
    beletazh: { name: 'Бельэтаж (По спискам)', zoom: 'Оптика 2.0×', scale: 'scale(1.03)' },
    balcony: { name: 'Балкон · Соц. квота', zoom: 'Оптика 1.4×', scale: 'scale(1)' }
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

  // ---------- 3D HOLO CARD & CALC ----------
  const holoCard = $('#holoCard');
  if (holoCard) {
    holoCard.addEventListener('mousemove', (e) => {
      const r = holoCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      holoCard.style.transform = `rotateX(${((0.5 - py) * 14).toFixed(1)}deg) rotateY(${((px - 0.5) * 16).toFixed(1)}deg)`;
      holoCard.style.setProperty('--hx', (px * 100).toFixed(0) + '%');
      holoCard.style.setProperty('--hy', (py * 100).toFixed(0) + '%');
    });
    holoCard.addEventListener('mouseleave', () => { holoCard.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
  }
  $('#modeClubBtn')?.addEventListener('click', () => {
    $('#modeClubBtn').classList.add('is-active'); $('#modeAbonBtn').classList.remove('is-active');
    holoCard.classList.remove('is-abonement');
    $('#holoTier').textContent = 'КЛУБНЫЙ ПРОПУСК · СПБ'; $('#holoMeta').textContent = '25 театров · Взнос 300 ₽';
  });
  $('#modeAbonBtn')?.addEventListener('click', () => {
    $('#modeAbonBtn').classList.add('is-active'); $('#modeClubBtn').classList.remove('is-active');
    holoCard.classList.add('is-abonement');
    $('#holoTier').textContent = 'АБОНЕМЕНТ · 10 ПРОЛОГОВ'; $('#holoMeta').textContent = 'VIP-приоритет · 20 000 ₽';
  });
  $('#holderInput')?.addEventListener('input', (e) => { $('#holoHolder').textContent = e.target.value.trim() || 'Анна Сергеева'; });
  $('#visitsRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    $('#visitsVal').textContent = `${v} спектакл${v === 1 ? 'ь' : v < 5 ? 'я' : 'ей'}`;
    $('#calcRetail').textContent = fmt(v * 3000);
    $('#calcSave').textContent = fmt(Math.max(0, v * 3000 - (v * 600 + 300)));
  });

  // ---------- VIP DUST CANVAS ----------
  const canvas = $('#vipDustCanvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const dots = Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, vy: 0.0005 + Math.random() * 0.001, a: 0.25 + Math.random() * 0.5 }));
    const resize = () => { canvas.width = canvas.offsetWidth || 600; canvas.height = canvas.offsetHeight || 340; };
    resize(); window.addEventListener('resize', resize);
    (function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.y -= d.vy; if (d.y < 0) { d.y = 1; d.x = Math.random(); }
        ctx.beginPath(); ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 194, 122, ${d.a})`; ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  // ---------- ASSISTANT WIDGET (Desktop FAB + Mobile Dock button) ----------
  const bubble = $('#assistantBubble');
  $('#assistantClose')?.addEventListener('click', () => bubble.classList.add('is-hidden'));
  $('#assistantFab')?.addEventListener('click', () => bubble.classList.toggle('is-hidden'));
  $('#dockAssistantBtn')?.addEventListener('click', () => bubble.classList.toggle('is-hidden'));
  $('#assistantSiteBtn')?.addEventListener('click', () => { bubble.classList.add('is-hidden'); $('#afisha').scrollIntoView({ behavior: 'smooth' }); });

  // ---------- DEMO ADMIN ----------
  function renderAdminList() {
    const list = $('#adminShowsList');
    list.innerHTML = ADMIN_SHOWS.map((s) => `
      <div class="admin-item">
        <div>
          <strong>${s.title}</strong> · <span style="color:var(--ink-secondary)">${s.theater}</span>
          <div style="font-size:12.5px;color:var(--ink-secondary)" class="tabular">${s.date} · ${s.quota} · Продано: ${s.sold}</div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-dup-show="${s.id}">Дублировать</button>
      </div>
    `).join('');
    $$('[data-dup-show]', list).forEach((b) => {
      b.onclick = () => {
        const orig = ADMIN_SHOWS.find((x) => x.id === Number(b.dataset.dupShow));
        if (!orig) return;
        ADMIN_SHOWS.unshift({ ...orig, id: Date.now(), date: 'Новая дата · 19:00', sold: 0 });
        renderAdminList();
        showToast(`«${orig.title}» сдублирован с той же обложкой!`);
      };
    });
  }
  $('#adminAddForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    ADMIN_SHOWS.unshift({ id: Date.now(), theater: $('#admTheater').value, title: $('#admTitle').value, date: $('#admDate').value, quota: $('#admPrice').value, sold: 0 });
    renderAdminList();
    showToast('Событие опубликовано в афишу!');
  });
  $('#admCopyListBtn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('Список КультГуру:\nИванова Елена — 2\nПетров Алексей — 1\nСмирнова Ольга — 3').catch(() => {});
    showToast('Список «ФИО — количество» скопирован для Telegram/MAX!');
  });

  // ---------- FORMS & MODALS ----------
  $('#clubForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.isMember = true;
    state.user.name = $('#clubName').value.trim() || state.user.name;
    syncRoleUI(); closeAllModals();
    showToast('Добро пожаловать в клуб КультГуру!');
  });
  $('#vipForm')?.addEventListener('submit', (e) => {
    e.preventDefault(); closeAllModals();
    showToast('Заявка отправлена в MAX, Telegram и общую админку!');
  });

  $$('[data-open-modal]').forEach((el) => el.addEventListener('click', () => openModal(el.dataset.openModal)));
  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeAllModals));
  $$('.modal-backdrop').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });

  // ---------- INIT ----------
  renderPremiere();
  renderDates();
  renderEvents();
  renderRepertoire();
  syncCartBadge();
})();
