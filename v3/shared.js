/* ==========================================================================
   КУЛЬТГУРУ v3 — ОБЩИЙ ДВИЖОК МНОГОСТРАНИЧНОГО САЙТА
   Единый localStorage для корзины, статуса клуба, покупок и промокодов
   ========================================================================== */

window.KG3 = (function () {
  'use strict';

  const STORAGE_KEY = 'kultguru_v3_state';
  const defaultState = {
    isMember: false,
    user: { name: 'Елена Иванова', email: 'elena@example.ru', phone: '+7 (911) 555-12-34', category: 'Гражданин РФ' },
    cart: [],
    unlockedPromos: [],
    ownedLectures: ['ev-lec-1'],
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
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }
  const state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  // ---------- CATALOG DATA (Dec / Jan / Feb, 9 unique local images) ----------
  const MONTHS = {
    dec: {
      label: 'Декабрь', short: 'Дек', daysInMonth: 31, startOffset: 1,
      quickDates: [
        { id: 'all', day: 'Все', num: 'Дек', weekend: false },
        { id: 'dec-12', day: 'Сб', num: '12', weekend: true },
        { id: 'dec-13', day: 'Вс', num: '13', weekend: true },
        { id: 'dec-14', day: 'Пн', num: '14', weekend: false },
        { id: 'dec-15', day: 'Вт', num: '15', weekend: false },
        { id: 'dec-18', day: 'Пт', num: '18', weekend: false },
        { id: 'dec-19', day: 'Сб', num: '19', weekend: true }
      ]
    },
    jan: {
      label: 'Январь', short: 'Янв', daysInMonth: 31, startOffset: 4,
      quickDates: [
        { id: 'all', day: 'Все', num: 'Янв', weekend: false },
        { id: 'jan-05', day: 'Вт', num: '5', weekend: true },
        { id: 'jan-08', day: 'Пт', num: '8', weekend: true },
        { id: 'jan-16', day: 'Сб', num: '16', weekend: true },
        { id: 'jan-23', day: 'Сб', num: '23', weekend: true }
      ]
    },
    feb: {
      label: 'Февраль', short: 'Фев', daysInMonth: 28, startOffset: 0,
      quickDates: [
        { id: 'all', day: 'Все', num: 'Фев', weekend: false },
        { id: 'feb-06', day: 'Сб', num: '6', weekend: true },
        { id: 'feb-14', day: 'Вс', num: '14', weekend: true }
      ]
    }
  };

  const EVENTS = [
    {
      id: 'ev-club-1', cat: 'club', month: 'dec', dateId: 'dec-12', dayNum: 12,
      badge: 'По спискам', badgeClass: 'badge-club',
      dateLabel: '12 дек · 19:00', venue: 'ТЮЗ им. Брянцева', address: 'Пионерская пл., д. 1',
      title: 'Ревизор', duration: '2 ч 40 мин (1 антракт)', age: '12+',
      desc: 'Гоголевская классика на большой сцене. Билеты выдаются по фамильному списку у администратора без печати PDF.',
      retailPrice: 2400, clubPrice: 350, seats: 7, img: '../assets/drama-stage.jpg', flow: 'site'
    },
    {
      id: 'ev-club-2', cat: 'club', month: 'dec', dateId: 'dec-13', dayNum: 13,
      badge: 'По спискам', badgeClass: 'badge-club',
      dateLabel: '13 дек · 18:00', venue: 'Театр на Литейном', address: 'Литейный пр., д. 51',
      title: 'Женитьба', duration: '2 ч 20 мин', age: '16+',
      desc: 'Ироничная постановка в самом сердце Петербурга. После оплаты в ЛК появляется карточка с адресом и инструкцией.',
      retailPrice: 2100, clubPrice: 300, seats: 11, img: '../assets/theater-comedy.jpg', flow: 'site'
    },
    {
      id: 'ev-vip-1', cat: 'vip', month: 'dec', dateId: 'dec-14', dayNum: 14,
      badge: 'VIP · Пролог + Балет', badgeClass: 'badge-vip',
      dateLabel: '14 дек · 19:00', venue: 'Мариинский театр', address: 'Театральная пл., д. 1',
      title: 'Щелкунчик · Партер и ложи', duration: '2 ч 15 мин + пролог 45 мин', age: '6+',
      desc: 'Закрытый театральный пролог с балетоведом перед спектаклем и лучшие места в партере и ложах бельэтажа.',
      retailPrice: 54000, clubPrice: 54000, prologOnlyPrice: 2500, seats: 4, img: '../assets/ballet-vip.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-exc-1', cat: 'excursion', month: 'dec', dateId: 'dec-15', dayNum: 15,
      badge: 'Экскурсия', badgeClass: 'badge-excursion',
      dateLabel: '15 дек · 15:00', venue: 'Особняк Кельха', address: 'ул. Чайковского, д. 28',
      title: 'Особняк Кельха · Готический зал', duration: '1 ч 45 мин', age: '12+',
      desc: 'Редкий закрытый маршрут: парадная дубовая лестница, неоготическая столовая и тайны владельцев.',
      retailPrice: 2800, clubPrice: 2800, seats: 4, img: '../assets/excursion-mansion.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-exc-2', cat: 'excursion', month: 'dec', dateId: 'dec-18', dayNum: 18,
      badge: 'Экскурсия', badgeClass: 'badge-excursion',
      dateLabel: '18 дек · 14:00', venue: 'Театральный музей', address: 'пл. Островского, д. 6',
      title: 'Выставка «Балет. Земные боги»', duration: '1 ч 30 мин', age: '12+',
      desc: 'Камерная прогулка с искусствоведом по легендарным костюмам и афишам Русских сезонов.',
      retailPrice: 2200, clubPrice: 2200, seats: 6, img: '../assets/excursion-museum.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-lec-1', cat: 'lecture', month: 'all', dateId: 'all', dayNum: null,
      badge: 'Онлайн лекторий', badgeClass: 'badge-lecture',
      dateLabel: 'Запись · 1 ч 24 мин', venue: 'Александр Сергеев', address: 'Личный кабинет КультГуру',
      title: 'Как смотреть балет и видеть скрытые смыслы', duration: '1 ч 24 мин', age: '12+',
      desc: 'Запись лекции прямо на нашей платформе без GetCourse — бессрочный доступ в Личном кабинете.',
      retailPrice: 1200, clubPrice: 1200, seats: 99, img: '../assets/lecture-salon.jpg', flow: 'lecture'
    },
    {
      id: 'ev-lec-2', cat: 'lecture', month: 'all', dateId: 'all', dayNum: null,
      badge: 'Онлайн лекторий', badgeClass: 'badge-lecture',
      dateLabel: 'Запись · 58 мин', venue: 'КультГуру Лекторий', address: 'Личный кабинет КультГуру',
      title: 'Симфония и опера: гид перед походом в Мариинский', duration: '58 мин', age: '12+',
      desc: 'Разбираем главные партитуры и этикет императорских лож перед вечерним выходом в театр.',
      retailPrice: 950, clubPrice: 950, seats: 99, img: '../assets/opera-gala.jpg', flow: 'lecture'
    },
    {
      id: 'ev-promo-1', cat: 'promo', month: 'all', dateId: 'dec-19', dayNum: 19,
      badge: 'По промокоду · −35%', badgeClass: 'badge-promo',
      dateLabel: 'Декабрь – Январь', venue: 'Театр комедии им. Акимова', address: 'Невский пр., д. 56',
      title: 'Закрытая скидка −35% на вечерние спектакли', duration: 'Весь месяц', age: '12+',
      desc: 'Партнёрский промокод открывается участникам клуба сразу, а гостям — в обмен на контакт или через Telegram-бот.',
      promoCode: 'KULTGURU35', promoUrl: 'https://akimovkomedia.ru/', img: '../assets/hero-theater.jpg', flow: 'promo'
    },
    {
      id: 'ev-promo-2', cat: 'promo', month: 'all', dateId: 'dec-19', dayNum: 19,
      badge: 'По промокоду · −25%', badgeClass: 'badge-promo',
      dateLabel: 'Декабрь – Январь', venue: 'Филармония им. Шостаковича', address: 'Михайловская ул., д. 2',
      title: 'Симфонические вечера в Большом зале (−25%)', duration: 'Весь месяц', age: '6+',
      desc: 'Закрытое спецпредложение для подписчиков КультГуру на концерты симфонического оркестра.',
      promoCode: 'PHILGURU25', promoUrl: 'https://www.philharmonia.spb.ru/', img: '../assets/ballet-rehearsal.jpg', flow: 'promo'
    },
    {
      id: 'ev-jan-1', cat: 'vip', month: 'jan', dateId: 'jan-05', dayNum: 5,
      badge: 'VIP · Рождественский балет', badgeClass: 'badge-vip',
      dateLabel: '5 янв · 19:00', venue: 'Мариинский театр', address: 'Театральная пл., д. 1',
      title: 'Лебединое озеро · Новогодний гала', duration: '3 ч + пролог', age: '6+',
      desc: 'Предпродажа на январские праздники: театральный пролог + лучшие места в партере и ложах.',
      retailPrice: 48000, clubPrice: 48000, prologOnlyPrice: 2500, seats: 6, img: '../assets/ballet-rehearsal.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-jan-2', cat: 'excursion', month: 'jan', dateId: 'jan-08', dayNum: 8,
      badge: 'Экскурсия · Январь', badgeClass: 'badge-excursion',
      dateLabel: '8 янв · 14:30', venue: 'Кунсткамера (с Глобусом)', address: 'Университетская наб., д. 3',
      title: 'Кунсткамера + Большой Готторпский глобус', duration: '2 ч', age: '12+',
      desc: 'Закрытый январский проход в башню с легендарным глобусом-планетарием.',
      retailPrice: 2900, clubPrice: 2900, seats: 8, img: '../assets/excursion-museum.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-jan-3', cat: 'club', month: 'jan', dateId: 'jan-16', dayNum: 16,
      badge: 'По спискам · Январь', badgeClass: 'badge-club',
      dateLabel: '16 янв · 19:00', venue: 'Балтийский дом', address: 'Александровский парк, д. 4',
      title: 'Горе от ума', duration: '2 ч 30 мин', age: '12+',
      desc: 'Январская клубная квота по минимальной цене. Бронь заранее без риска отмены.',
      retailPrice: 2500, clubPrice: 400, seats: 14, img: '../assets/drama-stage.jpg', flow: 'site'
    },
    {
      id: 'ev-jan-4', cat: 'vip', month: 'jan', dateId: 'jan-23', dayNum: 23,
      badge: 'VIP · Опера + Пролог', badgeClass: 'badge-vip',
      dateLabel: '23 янв · 19:00', venue: 'Михайловский театр', address: 'пл. Искусств, д. 1',
      title: 'Евгений Онегин · Бельэтаж VIP', duration: '3 ч + пролог', age: '12+',
      desc: 'Авторская лекция-пролог о пушкинской эпохе и вечерняя опера в Михайловском.',
      retailPrice: 22000, clubPrice: 22000, prologOnlyPrice: 2500, seats: 5, img: '../assets/opera-gala.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-feb-1', cat: 'vip', month: 'feb', dateId: 'feb-06', dayNum: 6,
      badge: 'VIP · Февраль', badgeClass: 'badge-vip',
      dateLabel: '6 фев · 19:00', venue: 'Мариинский-2', address: 'ул. Декабристов, д. 34',
      title: 'Баядерка · Партер VIP', duration: '3 ч', age: '6+',
      desc: 'Ранняя бронь на февраль в @culturgurubot или через консьержа в MAX.',
      retailPrice: 36000, clubPrice: 36000, prologOnlyPrice: 2500, seats: 6, img: '../assets/ballet-vip.jpg', flow: 'bot_or_vip'
    },
    {
      id: 'ev-feb-2', cat: 'club', month: 'feb', dateId: 'feb-14', dayNum: 14,
      badge: 'По спискам · 14 февраля', badgeClass: 'badge-club',
      dateLabel: '14 фев · 19:00', venue: 'Театр на Литейном', address: 'Литейный пр., д. 51',
      title: 'Романтический вечер · Спектакль для двоих', duration: '2 ч', age: '16+',
      desc: 'Праздничная квота для участников клуба КультГуру по спискам.',
      retailPrice: 2600, clubPrice: 450, seats: 10, img: '../assets/theater-comedy.jpg', flow: 'site'
    }
  ];

  const ADMIN_SHOWS = [
    { id: 1, theater: 'По спискам · ТЮЗ им. Брянцева', title: 'Ревизор', date: '12 дек · 19:00', quota: '18 мест · 350 ₽', sold: 11 },
    { id: 2, theater: 'Экскурсия · Особняк Кельха', title: 'Готический зал', date: '15 дек · 15:00', quota: '14 мест · 2 800 ₽', sold: 10 },
    { id: 3, theater: 'VIP · Мариинский театр', title: 'Лебединое озеро', date: '5 янв · 19:00', quota: '8 мест · 48 000 ₽', sold: 2 }
  ];

  const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2700);
  }

  // ---------- INJECT SHARED SHELL (Ribbon, Header, Footer, Modals, Assistant) ----------
  function mountShell(activePage) {
    const ribbonAndHeader = `
      <div class="v3-ribbon">
        <div class="container v3-ribbon-inner">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="v3-pill-badge">Версия v3 · Многостраничный сайт (как pryamaya.ru)</span>
            <span class="v3-ribbon-desc">Отдельные страницы + кружащаяся балерина + сертификаты</span>
          </div>
          <div class="v3-ribbon-links">
            <button type="button" class="v3-ribbon-btn" id="hallThemeBtn">🌙 Свет в зале</button>
            <a href="../index.html" class="v3-ribbon-btn">v1 Оригинал</a>
            <a href="../v2.html" class="v3-ribbon-btn">v2 Одностраничник</a>
            <a href="admin.html" class="v3-ribbon-btn v3-ribbon-btn--admin">Открыть админку →</a>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">К</span>
            <span class="brand-text">
              <span class="brand-name">КультГуру</span>
              <span class="brand-sub">Санкт-Петербург</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Разделы сайта">
            <a href="index.html" class="nav-link ${activePage === 'home' ? 'is-active' : ''}">Афиша</a>
            <a href="spiski.html" class="nav-link ${activePage === 'spiski' ? 'is-active' : ''}">По спискам</a>
            <a href="vip.html" class="nav-link nav-link--vip ${activePage === 'vip' ? 'is-active' : ''}">VIP театр</a>
            <a href="excursions.html" class="nav-link ${activePage === 'excursions' ? 'is-active' : ''}">Экскурсии</a>
            <a href="lectures.html" class="nav-link ${activePage === 'lectures' ? 'is-active' : ''}">Лекторий</a>
            <a href="promo.html" class="nav-link nav-link--promo ${activePage === 'promo' ? 'is-active' : ''}">Промокоды</a>
            <div class="more-menu-wrap">
              <button type="button" class="more-btn" id="moreMenuBtn" aria-label="Ещё разделы">•••</button>
              <div class="more-dropdown" id="moreDropdown">
                <a href="certificates.html">Подарочные сертификаты</a>
                <a href="help.html">Правила, видеоинструкции и оферта</a>
                <a href="admin.html">Админ-панель (Анна · Полина · Яна)</a>
                <button type="button" data-open-modal="clubModal">Вступить в клуб (300 ₽)</button>
              </div>
            </div>
          </nav>

          <div class="header-actions">
            <a href="tel:88005119727" class="header-phone tabular">8 800 511-97-27</a>
            <button type="button" class="role-toggle ${state.isMember ? 'is-member' : ''}" id="authHeaderBtn">
              <span class="role-dot"></span>
              <span id="authHeaderLabel">${state.isMember ? state.user.name.split(' ')[0] + ' · Клуб ✓' : 'Войти'}</span>
            </button>
            <button type="button" class="icon-btn" data-open-modal="cartModal" aria-label="Корзина">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H7"/></svg>
              <span class="cart-badge tabular" id="cartBadge">0</span>
            </button>
          </div>
        </div>
      </header>
    `;

    const channelsAndFooter = `
      <section class="section section--dark" id="channels">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-title">Наши официальные каналы</h2>
              <p class="section-sub">Два канала в MAX, бот заказов, Telegram и ВКонтакте. Горячая линия: <strong class="tabular">8 800 511-97-27</strong>.</p>
            </div>
          </div>
          <div class="channels-grid">
            <a href="https://max.ru/channel_cultguru" target="_blank" rel="noopener" class="channel-card">
              <span class="channel-tag">MAX · Канал 1</span><span class="channel-name">Скидки и проходки</span>
              <span class="channel-sub">max.ru/channel_cultguru · Бесплатные пригласительные и скидки до 90%</span>
            </a>
            <a href="https://max.ru/immersivewalks" target="_blank" rel="noopener" class="channel-card">
              <span class="channel-tag">MAX · Канал 2</span><span class="channel-name">Балет и экскурсии</span>
              <span class="channel-sub">max.ru/immersivewalks · Прологи, лекции, балеты и редкие маршруты</span>
            </a>
            <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" class="channel-card">
              <span class="channel-tag">Telegram-бот</span><span class="channel-name">@culturgurubot</span>
              <span class="channel-sub">Бронь экскурсий, театральных прологов, мест в партере и абонементов</span>
            </a>
            <a href="https://t.me/rsdbonus" target="_blank" rel="noopener" class="channel-card">
              <span class="channel-tag">Telegram-канал</span><span class="channel-name">@rsdbonus</span>
              <span class="channel-sub">Горячие билеты и театральные акции Петербурга каждый день</span>
            </a>
            <a href="https://vk.ru/cultureguru" target="_blank" rel="noopener" class="channel-card">
              <span class="channel-tag">ВКонтакте</span><span class="channel-name">vk.ru/cultureguru</span>
              <span class="channel-sub">Официальное сообщество КультГуру: анонсы, отзывы и фотоотчёты</span>
            </a>
          </div>
        </div>
      </section>

      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="font-family:var(--font-serif);font-size:26px;font-weight:700;color:#fff;margin-bottom:8px">КультГуру</div>
              <p style="margin:0 0 8px">При поддержке Фонда «Сфера будущего». Льготные билеты в 25 театров СПб, VIP-балет, экскурсии, лекции и сертификаты.</p>
              <div>ИП Шалякина Анна Евгеньевна · ИНН 782000473804 · ОГРНИП 323784700344140</div>
            </div>
            <div>
              <div style="color:#fff;font-weight:700;margin-bottom:8px">Разделы сайта</div>
              <div style="display:grid;gap:5px">
                <a href="spiski.html">По спискам (клуб 300 ₽)</a>
                <a href="vip.html">VIP театр и Прологи</a>
                <a href="excursions.html">Авторские экскурсии</a>
                <a href="lectures.html">Онлайн-лекторий</a>
                <a href="certificates.html" style="color:var(--accent-gold-bright)">Подарочные сертификаты ✦</a>
                <a href="help.html">Правила и видеоинструкции</a>
              </div>
            </div>
            <div>
              <div style="color:#fff;font-weight:700;margin-bottom:8px">Контакты и документы</div>
              <div class="tabular">Горячая линия: <a href="tel:88005119727" style="color:var(--accent-gold-bright)">8 800 511-97-27</a> · <a href="mailto:cultguru@mail.ru">cultguru@mail.ru</a></div>
              <div class="tabular">Админ: <a href="tel:+79117601891" style="color:#fff">+7 911 760-18-91</a> (<a href="https://t.me/cultguruadmin" target="_blank" rel="noopener">@cultguruadmin</a>)</div>
              <div style="margin-top:6px;display:flex;gap:12px;flex-wrap:wrap">
                <a href="help.html#legal">Публичная оферта</a>
                <a href="help.html#legal">Политика ПДн</a>
                <a href="https://gosuslugi.ru/snet/67a01d6bcfd63644" target="_blank" rel="noopener" style="color:var(--accent-gold-bright)">Реестр РКН ↗</a>
              </div>
            </div>
          </div>
          <div class="footer-legal">
            <span>© 2026 КультГуру (Санкт-Петербург). Многостраничная версия v3.</span>
            <span>Безопасная оплата Robokassa</span>
          </div>
        </div>
      </footer>

      <div class="assistant-widget" id="assistantWidget">
        <div class="assistant-bubble is-hidden" id="assistantBubble">
          <div class="assistant-head">
            <span class="assistant-title">Помощник КультГуру</span>
            <button type="button" class="assistant-close" id="assistantClose" aria-label="Свернуть">×</button>
          </div>
          <p class="assistant-text">Здравствуйте! Помочь выбрать спектакль, экскурсию или VIP-места?</p>
          <div class="assistant-actions">
            <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" class="btn btn-tg btn-sm">Открыть бот @culturgurubot</a>
            <a href="https://clck.ru/3TEPoK" target="_blank" rel="noopener" class="btn btn-max btn-sm">Написать админу в MAX</a>
            <a href="certificates.html" class="btn btn-outline btn-sm">Подарочный сертификат</a>
          </div>
        </div>
        <button type="button" class="assistant-fab" id="assistantFab">
          <span class="assistant-dot"></span><span>Помощь с билетом</span>
        </button>
      </div>

      <nav class="mobile-dock" aria-label="Мобильная навигация">
        <a href="index.html" class="dock-btn ${activePage === 'home' ? 'is-active' : ''}">Афиша</a>
        <a href="spiski.html" class="dock-btn ${activePage === 'spiski' ? 'is-active' : ''}">Списки</a>
        <a href="vip.html" class="dock-btn ${activePage === 'vip' ? 'is-active' : ''}">VIP</a>
        <a href="lectures.html" class="dock-btn ${activePage === 'lectures' ? 'is-active' : ''}">Лекции</a>
        <button type="button" class="dock-btn" id="dockAssistantBtn">Бот/MAX</button>
      </nav>

      <!-- Shared Modals -->
      <div class="modal-backdrop" id="cartModal"><div class="modal-card"><button type="button" class="modal-close" data-close-modal>×</button><h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 12px">Ваша корзина</h3><div id="cartModalBody"></div></div></div>
      <div class="modal-backdrop" id="cabinetModal"><div class="modal-card modal-card--wide"><button type="button" class="modal-close" data-close-modal>×</button><h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 14px" id="cabUserName">Личный кабинет</h3><div id="cabinetModalBody"></div></div></div>
      <div class="modal-backdrop" id="authModal">
        <div class="modal-card" style="width:min(480px,100%)">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:32px;margin:0 0 8px">Вход в Личный кабинет</h3>
          <p style="font-size:14.5px;color:var(--ink-secondary);margin:0 0 18px">Для всех 4 294 действующих пользователей сохранится прежний логин и пароль с rsd-bonus.ru.</p>
          <form class="form-grid" id="loginForm">
            <div class="field"><label>Телефон или E-mail</label><input type="text" id="loginInput" value="elena@example.ru" required /></div>
            <div class="field"><label>Пароль</label><input type="password" value="••••••••" required /></div>
            <button type="submit" class="btn btn-primary">Войти как участник клуба (демо)</button>
          </form>
          <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px">
            <button type="button" style="background:none;border:none;color:var(--ink-secondary);cursor:pointer;font-size:14px;text-decoration:underline" id="openResetPwdBtn">Забыли пароль?</button>
            <button type="button" style="background:none;border:none;color:var(--accent-crimson);font-weight:700;cursor:pointer;font-size:14px" id="switchToClubBtn">Регистрация (300 ₽)</button>
          </div>
        </div>
      </div>
      <div class="modal-backdrop" id="resetPwdModal">
        <div class="modal-card" style="width:min(460px,100%)">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">Восстановление пароля</h3>
          <p style="font-size:14.5px;color:var(--ink-secondary);margin:0 0 16px">Укажите e-mail или телефон, на который зарегистрирован ваш аккаунт — мы отправим ссылку для сброса пароля.</p>
          <form class="form-grid" id="resetPwdForm">
            <div class="field"><label>E-mail или телефон *</label><input type="text" required placeholder="elena@example.ru" /></div>
            <button type="submit" class="btn btn-primary">Отправить ссылку сброса</button>
          </form>
        </div>
      </div>
      <div class="modal-backdrop" id="clubModal">
        <div class="modal-card">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">Вступить в клуб КультГуру</h3>
          <p style="font-size:14px;color:var(--ink-secondary);margin:0 0 16px">Разовый взнос <strong>300 ₽</strong> навсегда открывает раздел «По спискам» в 25 театров СПб и закрытые промокоды.</p>
          <form class="form-grid" id="clubForm">
            <div class="form-row-2">
              <div class="field"><label>Фамилия и Имя *</label><input type="text" id="clubName" required placeholder="Иванова Елена" /></div>
              <div class="field"><label>Телефон *</label><input type="tel" id="clubPhone" required placeholder="+7 (911) 000-00-00" /></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>E-mail *</label><input type="email" id="clubEmail" required placeholder="elena@mail.ru" /></div>
              <div class="field"><label>Категория</label><select id="clubCategory"><option>Гражданин РФ</option><option>Пенсионер</option><option>Многодетная семья</option><option>Студент</option><option>Семья военнослужащего</option><option>Инвалид</option></select></div>
            </div>
            <button type="submit" class="btn btn-primary">Оплатить 300 ₽ и войти в клуб (демо)</button>
          </form>
        </div>
      </div>
      <div class="modal-backdrop" id="vipModal">
        <div class="modal-card modal-card--dark">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">VIP-заявка в MAX и Telegram</h3>
          <p style="font-size:14px;color:var(--ink-on-dark-muted);margin:0 0 16px">Мгновенно уйдёт админам в MAX, Telegram и общую админку. Или выберите места сами в <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" style="color:var(--accent-gold-bright);text-decoration:underline">@culturgurubot</a>.</p>
          <form class="form-grid" id="vipForm">
            <div class="form-row-2">
              <div class="field"><label>Ваше имя *</label><input type="text" required placeholder="Марина" /></div>
              <div class="field"><label>Телефон (MAX / Telegram) *</label><input type="tel" required placeholder="+7 (911) 760-18-91" /></div>
            </div>
            <div class="field"><label>Комментарий</label><textarea rows="2" placeholder="Спектакль, дата, количество гостей"></textarea></div>
            <button type="submit" class="btn btn-gold">Отправить заявку в MAX + Telegram</button>
          </form>
        </div>
      </div>
      <div class="modal-backdrop" id="promoModal">
        <div class="modal-card" style="width:min(520px,100%)">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 6px" id="promoModalTitle">Получить закрытый промокод</h3>
          <p style="font-size:13.5px;color:var(--ink-secondary);margin:0 0 16px" id="promoModalSub">Оставьте телефон/e-mail для мгновенного открытия кода на сайте — или заберите его в Telegram-боте.</p>
          <form class="form-grid" id="promoLeadForm">
            <div class="field"><label>Телефон или e-mail *</label><input type="text" id="promoContactInput" required placeholder="+7 (911) 000-00-00 или mail@example.ru" /></div>
            <button type="submit" class="btn btn-primary">Открыть промокод сейчас</button>
          </form>
          <div style="text-align:center;font-size:12px;color:var(--ink-muted);margin:14px 0">или заберите промокод в мессенджере</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <a href="https://t.me/culturgurubot" target="_blank" rel="noopener" class="btn btn-tg btn-sm" id="promoBotBtn">В боте @culturgurubot</a>
            <a href="https://max.ru/channel_cultguru" target="_blank" rel="noopener" class="btn btn-max btn-sm" id="promoMaxBtn">В канале MAX</a>
          </div>
        </div>
      </div>
      <div class="modal-backdrop" id="playerModal">
        <div class="modal-card modal-card--dark modal-card--wide">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:28px;margin:0 0 12px" id="playerTitle">Онлайн-лекция</h3>
          <div style="border-radius:16px;overflow:hidden;border:1px solid rgba(229,194,122,0.3);background:#000;aspect-ratio:16/9">
            <video src="../assets/ballet-vip.mp4" controls playsinline style="width:100%;height:100%;object-fit:cover"></video>
          </div>
          <p style="font-size:13.5px;color:var(--ink-on-dark-muted);margin:12px 0 0" id="playerMeta"></p>
        </div>
      </div>
      <div class="modal-backdrop" id="adminModal">
        <div class="modal-card modal-card--wide">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <h3 style="font-family:var(--font-serif);font-size:30px;margin:0 0 8px">Демо новой общей админки (Анна · Полина · Яна)</h3>
          <p style="font-size:13.5px;color:var(--ink-secondary);margin:0 0 16px">Кнопка «Дублировать» во всех 5 разделах + автообложки театров + выгрузка «ФИО — кол-во».</p>
          <form class="form-grid" id="adminAddForm">
            <div class="form-row-2">
              <div class="field"><label>Раздел / Театр</label><select id="admTheater"><option>По спискам · ТЮЗ им. Брянцева</option><option>Экскурсия · Особняк Кельха</option><option>VIP · Мариинский театр</option></select></div>
              <div class="field"><label>Название</label><input type="text" id="admTitle" value="Ревизор" required /></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Дата и время</label><input type="text" id="admDate" value="19 дек · 19:00" required /></div>
              <div class="field"><label>Квота и цена</label><input type="text" id="admPrice" value="18 мест · 350 ₽" required /></div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button type="submit" class="btn btn-primary btn-sm">+ Опубликовать</button>
              <button type="button" class="btn btn-outline btn-sm" id="admCopyListBtn">Скопировать «ФИО — кол-во»</button>
            </div>
          </form>
          <div class="admin-list" id="adminShowsList"></div>
        </div>
      </div>
      <div class="modal-backdrop" id="bisModal">
        <div class="modal-card modal-card--dark" style="width:min(480px,100%);text-align:center">
          <button type="button" class="modal-close" data-close-modal>×</button>
          <div style="font-size:34px;margin-bottom:6px">✦</div>
          <h3 style="font-family:var(--font-serif);font-size:34px;margin:0 0 8px;color:var(--accent-gold-bright)">Браво! Вы вызвали на бис</h3>
          <p style="font-size:15px;color:var(--ink-on-dark-muted);margin:0 0 18px">Вы нашли скрытую театральную пасхалку КультГуру! Заберите секретный промокод на скидку:</p>
          <div style="display:flex;align-items:center;justify-content:center;gap:12px;padding:14px 18px;border-radius:14px;background:rgba(255,255,255,0.07);border:1px solid rgba(229,194,122,0.45);margin-bottom:16px">
            <strong style="font-family:monospace;font-size:22px;letter-spacing:0.14em;color:#E5C27A">BIS10</strong>
            <button type="button" class="btn btn-gold btn-sm" onclick="navigator.clipboard?.writeText('BIS10');KG3.showToast('Секретный промокод BIS10 скопирован!')">Скопировать</button>
          </div>
          <p style="font-size:12.5px;color:var(--ink-on-dark-muted);margin:0">Подсказка: 5 кликов по логотипу «К» — такую же пасхалку можно подарить зрителям на запуске!</p>
        </div>
      </div>
      <div class="toast" id="toast"></div>
    `;

    document.getElementById('shellHeader').innerHTML = ribbonAndHeader;
    document.getElementById('shellFooter').innerHTML = channelsAndFooter;
    wireShellEvents();
    syncCartBadge();
  }

  let pendingPromoId = null;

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
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
    document.body.style.overflow = '';
  }

  function wireShellEvents() {
    document.getElementById('moreMenuBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('moreDropdown').classList.toggle('is-open');
    });
    document.addEventListener('click', () => document.getElementById('moreDropdown')?.classList.remove('is-open'));

    function syncAuthBtn() {
      const btn = document.getElementById('authHeaderBtn');
      const lbl = document.getElementById('authHeaderLabel');
      if (!btn || !lbl) return;
      btn.classList.toggle('is-member', state.isMember);
      lbl.textContent = state.isMember ? `${state.user.name.split(' ')[0]} · Клуб ✓` : 'Войти';
    }

    document.getElementById('authHeaderBtn')?.addEventListener('click', () => {
      if (state.isMember) location.href = 'cabinet.html';
      else openModal('authModal');
    });

    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.isMember = true;
      saveState();
      syncAuthBtn();
      closeAllModals();
      location.href = 'cabinet.html';
    });

    document.getElementById('switchToClubBtn')?.addEventListener('click', () => {
      closeAllModals();
      openModal('clubModal');
    });
    document.getElementById('openResetPwdBtn')?.addEventListener('click', () => {
      closeAllModals();
      openModal('resetPwdModal');
    });
    document.getElementById('resetPwdForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeAllModals();
      showToast('Ссылка для восстановления пароля отправлена на вашу почту!');
    });

    // Cookie Notice Banner (152-FZ)
    if (!localStorage.getItem('kg_cookie_ok')) {
      const ck = document.createElement('div');
      ck.id = 'cookieBar';
      ck.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:92;max-width:460px;background:#141216;color:#F7F4EE;border:1px solid rgba(229,194,122,0.35);border-radius:16px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 16px 40px rgba(0,0,0,0.38);font-size:13px;';
      ck.innerHTML = `<span style="line-height:1.4">Мы используем cookie для работы сайта. <a href="help.html#legal" style="color:#E5C27A;text-decoration:underline">Политика ПДн</a></span><button type="button" id="cookieOkBtn" class="btn btn-gold btn-sm" style="padding:7px 14px;font-size:13px">Хорошо</button>`;
      document.body.appendChild(ck);
      document.getElementById('cookieOkBtn').onclick = () => { localStorage.setItem('kg_cookie_ok', '1'); ck.remove(); };
    }

    const bubble = document.getElementById('assistantBubble');
    document.getElementById('assistantClose')?.addEventListener('click', () => bubble.classList.add('is-hidden'));
    document.getElementById('assistantFab')?.addEventListener('click', () => bubble.classList.toggle('is-hidden'));
    document.getElementById('dockAssistantBtn')?.addEventListener('click', () => bubble.classList.toggle('is-hidden'));

    document.getElementById('clubForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.isMember = true;
      state.user.name = document.getElementById('clubName').value.trim() || state.user.name;
      saveState();
      closeAllModals();
      syncAuthBtn();
      showToast('Добро пожаловать в клуб КультГуру! Открыт ваш Личный кабинет.');
      window.dispatchEvent(new CustomEvent('kg3:state'));
    });

    document.getElementById('vipForm')?.addEventListener('submit', (e) => {
      e.preventDefault(); closeAllModals();
      showToast('Заявка мгновенно отправлена в MAX, Telegram и общую админку!');
    });

    document.getElementById('promoLeadForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (pendingPromoId && !state.unlockedPromos.includes(pendingPromoId)) {
        state.unlockedPromos.push(pendingPromoId);
        saveState();
      }
      const ev = EVENTS.find((x) => x.id === pendingPromoId);
      if (ev) navigator.clipboard?.writeText(ev.promoCode).catch(() => {});
      closeAllModals();
      showToast(`Промокод ${ev ? ev.promoCode : ''} открыт и скопирован! Контакт сохранён.`);
      window.dispatchEvent(new CustomEvent('kg3:state'));
    });

    document.getElementById('promoBotBtn')?.addEventListener('click', () => {
      closeAllModals();
      showToast('Промокод выдаётся внутри Telegram-бота после нажатия «Старт»');
    });
    document.getElementById('promoMaxBtn')?.addEventListener('click', () => {
      closeAllModals();
      showToast('Промокод доступен подписчикам канала MAX');
    });

    document.getElementById('adminAddForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      ADMIN_SHOWS.unshift({
        id: Date.now(),
        theater: document.getElementById('admTheater').value,
        title: document.getElementById('admTitle').value,
        date: document.getElementById('admDate').value,
        quota: document.getElementById('admPrice').value,
        sold: 0
      });
      renderAdminList();
      showToast('Событие опубликовано!');
    });
    document.getElementById('admCopyListBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText('Список КультГуру:\nИванова Елена — 2\nПетров Алексей — 1\nСмирнова Ольга — 3').catch(() => {});
      showToast('Список «ФИО — количество» скопирован для Telegram/MAX!');
    });

    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-modal]');
      if (openBtn) { openModal(openBtn.dataset.openModal); return; }
      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) closeAllModals();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });
  }

  function syncCartBadge() {
    const el = document.getElementById('cartBadge');
    if (el) el.textContent = state.cart.reduce((s, i) => s + i.qty, 0);
  }

  function addToCart(item) {
    state.cart.push(item);
    saveState();
    syncCartBadge();
    showToast(`Добавлено в корзину: ${item.title}`);
    openModal('cartModal');
  }

  function renderCart() {
    const body = document.getElementById('cartModalBody');
    if (!body) return;
    if (!state.cart.length) {
      body.innerHTML = `<p style="color:var(--ink-secondary)">Корзина пока пуста. Выберите билет «По спискам», онлайн-лекцию или подарочный сертификат.</p>`;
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
    body.querySelectorAll('[data-rm-cart]').forEach((b) => {
      b.onclick = () => { state.cart.splice(Number(b.dataset.rmCart), 1); saveState(); syncCartBadge(); renderCart(); };
    });
    document.getElementById('demoPayBtn').onclick = () => {
      state.cart.forEach((item) => {
        if (item.type === 'lecture') {
          if (!state.ownedLectures.includes(item.id)) state.ownedLectures.push(item.id);
        } else {
          state.orders.unshift({
            id: 'KG-' + Math.floor(21000 + Math.random() * 8000),
            title: item.title, date: item.date, venue: item.venue, address: item.address, qty: item.qty, total: item.price * item.qty,
            instruction: item.type === 'certificate'
              ? `Подарочный сертификат на ${fmt(item.price)} активен (частичное списание с сохранением остатка).`
              : `Подойдите за 30 мин до начала к администратору (${item.address}). Назовите фамилию «${state.user.name.split(' ')[0]}» (${item.qty} шт.). Печатать PDF не нужно.`
          });
        }
      });
      state.cart = []; saveState(); syncCartBadge();
      window.dispatchEvent(new CustomEvent('kg3:state'));
      body.innerHTML = `
        <div style="padding:16px;border-radius:14px;background:var(--accent-emerald-soft);border:1px solid rgba(31,122,90,0.3);margin-bottom:14px">
          <strong style="color:var(--accent-emerald)">✓ Оплата прошла успешно!</strong>
          <p style="font-size:13.5px;margin:6px 0 0">Все инструкции, сертификаты и записи лекций уже в вашем Личном кабинете.</p>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="goCabAfterPay">Открыть Личный кабинет</button>
      `;
      document.getElementById('goCabAfterPay').onclick = () => { location.href = 'cabinet.html'; };
    };
  }

  function renderCabinet() {
    document.getElementById('cabUserName').textContent = `${state.user.name} · ${state.isMember ? 'Участник клуба ✓' : 'Гость'}`;
    const body = document.getElementById('cabinetModalBody');
    body.innerHTML = `
      <div style="display:grid;gap:18px">
        <div>
          <h4 style="margin:0 0 10px;font-size:15px">Мои билеты и сертификаты (без PDF — адрес и инструкция)</h4>
          <div style="display:grid;gap:10px">
            ${state.orders.map((o) => `
              <div style="padding:14px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border-hairline)">
                <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <strong>${o.title}</strong>
                  <span class="tabular" style="font-size:12.5px;color:var(--accent-emerald);font-weight:700">${o.date} · ${o.qty} шт.</span>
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
              return `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:var(--bg-subtle);flex-wrap:wrap"><div><strong>${l.title}</strong><div style="font-size:12.5px;color:var(--ink-secondary)">${l.venue} · ${l.dateLabel}</div></div><button type="button" class="btn btn-primary btn-sm" data-cab-play="${l.id}">Смотреть ▶</button></div>`;
            }).join('')}
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;padding-top:10px;border-top:1px solid var(--border-hairline)">
          <button type="button" class="btn btn-outline btn-sm" id="logoutBtn">Выйти из аккаунта</button>
        </div>
      </div>
    `;
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      state.isMember = false;
      saveState();
      const btn = document.getElementById('authHeaderBtn');
      const lbl = document.getElementById('authHeaderLabel');
      btn?.classList.remove('is-member');
      if (lbl) lbl.textContent = 'Войти';
      closeAllModals();
      showToast('Вы вышли из аккаунта');
      window.dispatchEvent(new CustomEvent('kg3:state'));
    });
    body.querySelectorAll('[data-cab-play]').forEach((b) => {
      b.onclick = () => {
        const l = EVENTS.find((x) => x.id === b.dataset.cabPlay);
        closeAllModals();
        document.getElementById('playerTitle').textContent = l.title;
        document.getElementById('playerMeta').textContent = `${l.venue} · ${l.dateLabel}`;
        openModal('playerModal');
      };
    });
  }

  function renderAdminList() {
    const list = document.getElementById('adminShowsList');
    if (!list) return;
    list.innerHTML = ADMIN_SHOWS.map((s) => `
      <div class="admin-item">
        <div><strong>${s.title}</strong> · <span style="color:var(--ink-secondary)">${s.theater}</span>
        <div style="font-size:12.5px;color:var(--ink-secondary)" class="tabular">${s.date} · ${s.quota} · Продано: ${s.sold}</div></div>
        <button type="button" class="btn btn-outline btn-sm" data-dup-show="${s.id}">Дублировать</button>
      </div>
    `).join('');
    list.querySelectorAll('[data-dup-show]').forEach((b) => {
      b.onclick = () => {
        const orig = ADMIN_SHOWS.find((x) => x.id === Number(b.dataset.dupShow));
        if (!orig) return;
        ADMIN_SHOWS.unshift({ ...orig, id: Date.now(), date: 'Новая дата · 19:00', sold: 0 });
        renderAdminList();
        showToast(`«${orig.title}» сдублирован с той же обложкой!`);
      };
    });
  }

  // ---------- CARD RENDERER (Links to dedicated event.html?id=...) ----------
  function renderEventCardHTML(ev) {
    if (ev.flow === 'promo') {
      const unlocked = state.isMember || state.unlockedPromos.includes(ev.id);
      return `
        <article class="event-card event-card--promo">
          <a href="event.html?id=${ev.id}" class="event-media">
            <img src="${ev.img}" alt="${ev.title}" loading="lazy" />
            <div class="event-badges"><span class="badge ${ev.badgeClass}">${ev.badge}</span></div>
          </a>
          <div class="event-body">
            <div class="event-meta">${ev.dateLabel} · ${ev.venue}</div>
            <h3 class="event-title"><a href="event.html?id=${ev.id}">${ev.title}</a></h3>
            <p class="event-desc">${ev.desc}</p>
            <div class="promo-code-box">
              <span class="promo-blur-code ${unlocked ? 'is-unlocked' : ''}">${unlocked ? ev.promoCode : 'KULT••••••'}</span>
              ${unlocked
                ? `<button type="button" class="btn btn-primary btn-sm" data-copy-code="${ev.promoCode}">Скопировать</button>`
                : `<button type="button" class="btn btn-primary btn-sm" data-unlock-promo="${ev.id}">Открыть код</button>`
              }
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
            <h3 class="event-title"><a href="event.html?id=${ev.id}">${ev.title}</a></h3>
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
    const discPct = isClub && ev.retailPrice > ev.clubPrice ? Math.round((1 - ev.clubPrice / ev.retailPrice) * 100) : 0;
    return `
      <article class="event-card ${ev.cat === 'vip' ? 'event-card--vip' : ''}">
        <a href="event.html?id=${ev.id}" class="event-media">
          <img src="${ev.img}" alt="${ev.title}" loading="lazy" />
          <div class="event-badges">
            <span class="badge ${ev.badgeClass}">${ev.badge}${discPct ? ' · −' + discPct + '%' : ''}</span>
            <span class="badge badge-seats tabular">Осталось ${ev.seats} мест</span>
          </div>
        </a>
        <div class="event-body">
          <div class="event-meta tabular">${ev.dateLabel} · ${ev.venue}</div>
          <h3 class="event-title"><a href="event.html?id=${ev.id}">${ev.title}</a></h3>
          <p class="event-desc">${ev.desc}</p>
          <div class="event-footer">
            <div class="tabular">
              <div class="price-main">${fmt(ev.clubPrice)}${isClub ? `<span class="price-old">${fmt(ev.retailPrice)}</span>` : ''}</div>
              <div class="price-note">${isClub ? (state.isMember ? 'Клубная цена ✓' : 'По взносу клуба 300 ₽') : 'Бронь в @culturgurubot / MAX'}</div>
            </div>
            <a href="event.html?id=${ev.id}" class="btn ${ev.cat === 'vip' ? 'btn-gold' : 'btn-primary'} btn-sm">Подробнее</a>
          </div>
        </div>
      </article>
    `;
  }

  function wireCards(container) {
    container.querySelectorAll('[data-copy-code]').forEach((b) => {
      b.onclick = () => {
        navigator.clipboard?.writeText(b.dataset.copyCode).catch(() => {});
        b.textContent = 'Скопировано ✓';
        showToast(`Промокод ${b.dataset.copyCode} скопирован!`);
        setTimeout(() => { b.textContent = 'Скопировать'; }, 2000);
      };
    });
    container.querySelectorAll('[data-unlock-promo]').forEach((b) => {
      b.onclick = () => {
        const ev = EVENTS.find((x) => x.id === b.dataset.unlockPromo);
        if (!ev) return;
        pendingPromoId = ev.id;
        document.getElementById('promoModalTitle').textContent = `Промокод: ${ev.venue}`;
        document.getElementById('promoModalSub').textContent = `${ev.title}. Оставьте телефон/e-mail для открытия на сайте — или заберите код прямо в Telegram-боте.`;
        document.getElementById('promoBotBtn').setAttribute('href', `https://t.me/culturgurubot?start=promo_${ev.promoCode.toLowerCase()}`);
        openModal('promoModal');
      };
    });
    container.querySelectorAll('[data-lec-action]').forEach((b) => {
      b.onclick = () => {
        const lec = EVENTS.find((x) => x.id === b.dataset.lecAction);
        if (!lec) return;
        if (state.ownedLectures.includes(lec.id)) {
          document.getElementById('playerTitle').textContent = lec.title;
          document.getElementById('playerMeta').textContent = `${lec.venue} · ${lec.dateLabel} · Запись открыта в ЛК.`;
          openModal('playerModal');
        } else {
          addToCart({ id: lec.id, title: 'Онлайн-лекция: ' + lec.title, price: lec.retailPrice, qty: 1, type: 'lecture', venue: 'Онлайн-лекторий', address: 'Личный кабинет', date: lec.dateLabel });
        }
      };
    });
  }

  function initDustCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.getContext) return;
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

  return { state, MONTHS, EVENTS, fmt, showToast, openModal, closeAllModals, mountShell, addToCart, renderEventCardHTML, wireCards, initDustCanvas };
})();
