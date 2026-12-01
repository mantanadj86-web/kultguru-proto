/* ==========================================================================
   КультГуру — Interactive Prototype State & Logic
   ========================================================================== */

(() => {
  const DATES = [
    { id: 'all', day: 'Все', wk: 'даты', weekend: false },
    { id: '2026-12-02', day: '2', wk: 'ср', weekend: false },
    { id: '2026-12-03', day: '3', wk: 'чт', weekend: false },
    { id: '2026-12-04', day: '4', wk: 'пт', weekend: false },
    { id: '2026-12-05', day: '5', wk: 'сб', weekend: true },
    { id: '2026-12-06', day: '6', wk: 'вс', weekend: true },
    { id: '2026-12-08', day: '8', wk: 'вт', weekend: false },
    { id: '2026-12-10', day: '10', wk: 'чт', weekend: false },
    { id: '2026-12-12', day: '12', wk: 'сб', weekend: true },
    { id: '2026-12-13', day: '13', wk: 'вс', weekend: true },
    { id: '2026-12-15', day: '15', wk: 'вт', weekend: false },
    { id: '2026-12-19', day: '19', wk: 'сб', weekend: true },
  ];

  const EVENTS = [
    {
      id: 'ev-mariinsky-swan',
      title: '«Лебединое озеро» · Историческая сцена',
      category: 'vip',
      categoryLabel: 'Балет VIP',
      dateId: '2026-12-06',
      dateLabel: '6 декабря · Вс · 19:00',
      venue: 'Мариинский театр',
      address: 'Театральная пл., 1',
      duration: '3 часа 05 минут (2 антракта)',
      age: '6+',
      seats: 4,
      image: 'assets/ballet-vip.jpg',
      desc: 'Классическая постановка П. И. Чайковского. Персональный подбор первых рядов партера и бенуар-лож с сопровождением консьержа.',
      pricePublic: 58000,
      priceClub: 58000,
      tiers: [
        { name: 'Партер, 2–4 ряд (1 билет)', price: 58000 },
        { name: 'Бенуар-ложа (2 места рядом)', price: 112000 },
        { name: 'Императорская ложа целиком (4 места)', price: 240000 },
      ],
    },
    {
      id: 'ev-liteiny-drama',
      title: '«Вишнёвый сад» · Камерная классика',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-02',
      dateLabel: '2 декабря · Ср · 19:00',
      venue: 'Театр «На Литейном»',
      address: 'Литейный пр., 51',
      duration: '2 часа 30 минут',
      age: '16+',
      seats: 7,
      image: 'assets/drama-stage.jpg',
      desc: 'Тонкая петербургская постановка пьесы А. П. Чехова. Специальная социальная квота для участников клуба «КультГуру».',
      pricePublic: 1800,
      priceClub: 350,
      tiers: [
        { name: 'Балкон / Бельэтаж (клубная квота)', price: 350, publicPrice: 1800 },
        { name: 'Партер, центр (клубная квота)', price: 550, publicPrice: 2600 },
      ],
    },
    {
      id: 'ev-prolog-sergeev',
      title: 'Пролог (лекция-беседа): Балет с Александром Сергеевым',
      category: 'lecture',
      categoryLabel: 'Лекторий',
      dateId: '2026-12-05',
      dateLabel: '5 декабря · Сб · 17:00',
      venue: 'Культурный салон КультГуру',
      address: 'Невский пр., 56 (камерный зал)',
      duration: '1 час 45 минут',
      age: '12+',
      seats: 11,
      image: 'assets/hero-theater.jpg',
      desc: 'Авторская встреча-беседа перед вечерним спектаклем: секреты хореографии, закулисье Мариинской школы и разбор партий.',
      pricePublic: 750,
      priceClub: 750,
      tiers: [
        { name: 'Очное участие в зале', price: 750 },
        { name: 'Очное участие + запись на 60 дней', price: 1150 },
      ],
    },
    {
      id: 'ev-mikhailovsky-nutcracker',
      title: '«Щелкунчик» · Премьерный вечер',
      category: 'vip',
      categoryLabel: 'Балет VIP',
      dateId: '2026-12-12',
      dateLabel: '12 декабря · Сб · 19:00',
      venue: 'Михайловский театр',
      address: 'пл. Искусств, 1',
      duration: '2 часа 15 минут',
      age: '6+',
      seats: 2,
      image: 'assets/ballet-vip.jpg',
      desc: 'Предновогодний балет в Михайловском театре. Лучшие места партера и ложи бенуара, возможен подарочный сертификат в дизайнерском конверте.',
      pricePublic: 65000,
      priceClub: 65000,
      tiers: [
        { name: 'Партер, 1–3 ряд (1 билет)', price: 65000 },
        { name: 'Ложа бенуара (2 места)', price: 138000 },
      ],
    },
    {
      id: 'ev-balt-dom',
      title: '«Мастер и Маргарита»',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-03',
      dateLabel: '3 декабря · Чт · 19:00',
      venue: 'Театр-фестиваль «Балтийский дом»',
      address: 'Александровский парк, д. 4',
      duration: '3 часа 10 минут',
      age: '16+',
      seats: 14,
      image: 'assets/drama-stage.jpg',
      desc: 'Легендарный масштабный спектакль Большой сцены. Льготный купон клуба оформляется за 1 минуту и сразу появляется в личном кабинете.',
      pricePublic: 2200,
      priceClub: 400,
      tiers: [
        { name: 'Амфитеатр (клубная квота)', price: 400, publicPrice: 2200 },
        { name: 'Партер (клубная квота)', price: 600, publicPrice: 3100 },
      ],
    },
    {
      id: 'ev-triumph-gala',
      title: '«Гала-концерт» · Триумф Оркестр',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-04',
      dateLabel: '4 декабря · Пт · 19:00',
      venue: 'Дворец искусств ЛО (ДК им. Горького)',
      address: 'пл. Стачек, 4',
      duration: '2 часа',
      age: '6+',
      seats: 38,
      image: 'assets/hero-theater.jpg',
      desc: 'Симфонические шедевры мировой классики и киномузыки. Специальная социальная акция для участников клуба «КультГуру» — символический оргсбор.',
      pricePublic: 1500,
      priceClub: 30,
      tiers: [
        { name: 'Социальный купон участника (оргсбор)', price: 30, publicPrice: 1500 },
        { name: 'Партер, центр', price: 250, publicPrice: 2100 },
      ],
    },
    {
      id: 'ev-lecture-history',
      title: 'Цикл «История русского балета»: Лекция № 1–2',
      category: 'lecture',
      categoryLabel: 'Лекторий',
      dateId: '2026-12-08',
      dateLabel: '8 декабря · Вт · 19:30',
      venue: 'Музей-квартира Римского-Корсакова',
      address: 'Загородный пр., 28',
      duration: '2 часа',
      age: '12+',
      seats: 9,
      image: 'assets/hero-theater.jpg',
      desc: 'От Петипа до Дягилевских сезонов: редкие архивные кадры, живые музыкальные фрагменты на рояле и беседа с экспертом.',
      pricePublic: 3000,
      priceClub: 2400,
      tiers: [
        { name: 'Билет на лекцию № 1–2', price: 2400, publicPrice: 3000 },
        { name: 'Абонемент на весь цикл (5 встреч)', price: 12500, publicPrice: 14500 },
      ],
    },
    {
      id: 'ev-tyuz-family',
      title: '«Сказка о потерянном времени»',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-05',
      dateLabel: '5 декабря · Сб · 12:00',
      venue: 'ТЮЗ им. А. А. Брянцева',
      address: 'Пионерская пл., д. 1',
      duration: '1 час 50 минут',
      age: '6+',
      seats: 12,
      image: 'assets/drama-stage.jpg',
      desc: 'Семейный спектакль выходного дня — идеально для многодетных семей и походов с внуками по клубной программе.',
      pricePublic: 1400,
      priceClub: 250,
      tiers: [
        { name: 'Клубный билет (детский / взрослый)', price: 250, publicPrice: 1400 },
      ],
    },
    {
      id: 'ev-akimova-comedy',
      title: '«Тень» · Театр комедии им. Акимова',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-10',
      dateLabel: '10 декабря · Чт · 19:00',
      venue: 'Театр комедии им. Н. П. Акимова',
      address: 'Невский пр., 56',
      duration: '2 часа 40 минут',
      age: '12+',
      seats: 3,
      image: 'assets/drama-stage.jpg',
      desc: 'Фирменный ироничный спектакль по пьесе Евгения Шварца в самом сердце Невского проспекта.',
      pricePublic: 2400,
      priceClub: 450,
      tiers: [
        { name: 'Бельэтаж (клубная квота)', price: 450, publicPrice: 2400 },
        { name: 'Партер (клубная квота)', price: 650, publicPrice: 3200 },
      ],
    },
    {
      id: 'ev-excursion-theaters',
      title: 'Авторская прогулка: «Театральный Петербург и тайны закулисья»',
      category: 'excursion',
      categoryLabel: 'Экскурсия',
      dateId: '2026-12-13',
      dateLabel: '13 декабря · Вс · 14:00',
      venue: 'Сбор у Александринского театра',
      address: 'пл. Островского, 6',
      duration: '2 часа 30 минут',
      age: '12+',
      seats: 6,
      image: 'assets/hero-theater.jpg',
      desc: 'Камерная пешеходная экскурсия с радиогидом и финальным чаепитием в историческом арт-кафе. Группа до 18 человек.',
      pricePublic: 1900,
      priceClub: 1350,
      tiers: [
        { name: 'Участие в группе (с радиогидом)', price: 1350, publicPrice: 1900 },
      ],
    },
    {
      id: 'ev-kapella-organ',
      title: 'Вечер органной музыки при свечах',
      category: 'club',
      categoryLabel: 'Театр · Клуб',
      dateId: '2026-12-15',
      dateLabel: '15 декабря · Вт · 19:00',
      venue: 'Государственная академическая капелла',
      address: 'наб. реки Мойки, 20',
      duration: '1 час 40 минут',
      age: '6+',
      seats: 16,
      image: 'assets/hero-theater.jpg',
      desc: 'Бах, Вивальди и Франк в одном из лучших акустических залов Европы.',
      pricePublic: 1600,
      priceClub: 300,
      tiers: [
        { name: 'Балкон / Партер (клубная квота)', price: 300, publicPrice: 1600 },
      ],
    },
    {
      id: 'ev-mariinsky-giselle',
      title: '«Жизель» · Гала-вечер с приглашёнными звёздами',
      category: 'vip',
      categoryLabel: 'Балет VIP',
      dateId: '2026-12-19',
      dateLabel: '19 декабря · Сб · 19:00',
      venue: 'Мариинский-2 (Новая сцена)',
      address: 'ул. Декабристов, 34',
      duration: '2 часа 10 минут',
      age: '6+',
      seats: 3,
      image: 'assets/ballet-vip.jpg',
      desc: 'Эксклюзивный вечер классического балета. VIP-места с отдельным входом и возможностью заказать встречу-введение перед спектаклем.',
      pricePublic: 52000,
      priceClub: 52000,
      tiers: [
        { name: 'Партер, 1–4 ряд (1 билет)', price: 52000 },
        { name: 'VIP-ложа бельэтажа (2 места)', price: 108000 },
      ],
    },
  ];

  const VENUES_25 = [
    { name: 'Мариинский театр (VIP)', addr: 'Театральная пл., 1' },
    { name: 'Михайловский театр (VIP)', addr: 'пл. Искусств, 1' },
    { name: 'ТЮЗ им. А. А. Брянцева', addr: 'Пионерская пл., д. 1' },
    { name: 'Театр комедии им. Н. П. Акимова', addr: 'Невский пр., 56' },
    { name: 'Дворец искусств ЛО (ДК Горького)', addr: 'пл. Стачек, 4' },
    { name: 'Театр «На Литейном»', addr: 'Литейный пр., 51' },
    { name: 'Театр «Балтийский дом»', addr: 'Александровский парк, д. 4' },
    { name: 'Театр им. Андрея Миронова', addr: 'Большой пр. П.С., 75/35' },
    { name: 'ДК им. Ленсовета', addr: 'Каменноостровский пр., 42' },
    { name: 'Театр «Буфф»', addr: 'пр. Шаумяна, 22' },
    { name: 'Открытая киностудия «Лендок»', addr: 'наб. Крюкова канала, 12' },
    { name: 'Музей-квартира Римского-Корсакова', addr: 'Загородный пр., 28' },
    { name: 'КДЦ «Московский»', addr: 'Московский пр., 152' },
    { name: 'Кинотеатр «Аврора»', addr: 'Невский пр., 60' },
    { name: 'Санктъ-Петербургъ Опера', addr: 'ул. Галерная, 33' },
    { name: 'Театр «Суббота»', addr: 'ул. Звенигородская, 30' },
    { name: 'СПб Филармония им. Шостаковича', addr: 'Михайловская ул., 2' },
    { name: 'Дом молодёжи СПб', addr: 'Новоизмайловский пр., 48' },
    { name: 'Дом офицеров ЛВО', addr: 'Литейный пр., 20' },
    { name: 'ДК «Выборгский»', addr: 'ул. Комиссара Смирнова, 15' },
    { name: 'Театр им. Ленсовета', addr: 'Владимирский пр., 12' },
    { name: 'Молодёжный театр на Фонтанке', addr: 'наб. реки Фонтанки, 114' },
    { name: 'Государственная капелла', addr: 'наб. реки Мойки, 20' },
    { name: 'Мальтийская капелла', addr: 'ул. Садовая, 26' },
    { name: 'Эрмитажный театр', addr: 'Дворцовая наб., 34' },
  ];

  const FAQS = [
    {
      q: 'Как стать участником клуба «КультГуру» и открыть льготные цены?',
      a: 'Нажмите «Вступить в клуб», заполните короткую анкету (телефон, ФИО, почта и категория льготы) и оформите разовый организационный взнос. Сразу после подтверждения в личном кабинете открываются клубные цены от 30 ₽ во все 25 театров.',
    },
    {
      q: 'Нужно ли вступать в клуб, чтобы купить билет на балет VIP или лекцию?',
      a: 'Нет. Направления «Балет VIP (от 50 000 ₽)», «Лекции и Музиторий» и авторские экскурсии доступны всем гостям сразу, без регистрации в социальной программе.',
    },
    {
      q: 'Сколько времени даётся на оплату заказа?',
      a: 'После перехода к оплате билеты резервируются за вами на 25 минут — этого спокойно хватает, чтобы оплатить картой, по QR-коду СБП или через Яндекс Сплит без случайной отмены заказа.',
    },
    {
      q: 'Где найти купон или электронный билет после оплаты?',
      a: 'Билет и электронный купон сразу приходят на указанный e-mail и навсегда сохраняются в вашем Личном кабинете в разделе «Мои билеты и купоны».',
    },
    {
      q: 'Можно ли оформить билеты на балет или лекцию в подарок?',
      a: 'Да. В окне выбора билета просто переключите вкладку на «В подарок» — мы оформим именной электронный или печатный подарочный сертификат без указания цены.',
    },
  ];

  // App State
  const state = {
    role: 'guest', // 'guest' | 'member'
    user: {
      name: 'Елена Сергеевна',
      phone: '+7 (911) 230-02-25',
      email: 'guest@kultguru.ru',
      benefit: 'Гражданин РФ',
    },
    selectedDate: 'all',
    selectedCat: 'all',
    selectedVenue: 'all',
    searchQuery: '',
    cart: [],
    orders: [
      {
        id: 'KG-24953',
        date: '30.11.2026',
        title: '«Вишнёвый сад» · Театр «На Литейном»',
        qty: 2,
        total: 700,
        status: 'Оплачен · Купон готов',
      },
    ],
    activeEvent: null,
    config: {
      tierIndex: 0,
      qty: 1,
      mode: 'self', // 'self' | 'gift'
      promoApplied: false,
    },
    payMethod: 'sbp',
  };

  const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n) + '\u00A0₽';

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  // Modal manager
  function openModal(id) {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    const el = document.getElementById(`modal-${id}`);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('modal-open');
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeAllModals();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  // Role switching (Guest vs Member)
  function setRole(role, silent = false) {
    state.role = role;
    document.querySelectorAll('.role-switcher__btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.role === role);
    });
    const banner = document.getElementById('memberBanner');
    const bannerText = document.getElementById('memberBannerText');
    const joinBtn = document.getElementById('bannerJoinBtn');
    const toggleBtn = document.getElementById('bannerToggleRoleBtn');
    const accLabel = document.getElementById('accountBtnLabel');

    if (role === 'member') {
      banner.classList.remove('is-guest');
      bannerText.innerHTML = `<strong>Статус: Участник клуба (${state.user.benefit}).</strong> Льготные цены в 25 театров открыты — скидки до 80% применяются автоматически.`;
      joinBtn.style.display = 'none';
      toggleBtn.textContent = 'Переключить на «Гость»';
      accLabel.textContent = 'Кабинет';
    } else {
      banner.classList.add('is-guest');
      bannerText.innerHTML = '<strong>Вы просматриваете афишу как Гость.</strong> Премиум-балет и лекции доступны сразу; чтобы открыть льготные цены (от 30 ₽), вступите в клуб или переключите демо-режим.';
      joinBtn.style.display = '';
      toggleBtn.textContent = 'Включить вид «Участник»';
      accLabel.textContent = 'Войти';
    }

    renderEvents();
    if (!silent) {
      showToast(role === 'member' ? 'Режим «Участник клуба» активирован — открыты льготные цены' : 'Переключено в режим «Гость»');
    }
  }

  document.querySelectorAll('.role-switcher__btn').forEach((btn) => {
    btn.addEventListener('click', () => setRole(btn.dataset.role));
  });

  document.getElementById('bannerToggleRoleBtn').addEventListener('click', () => {
    setRole(state.role === 'guest' ? 'member' : 'guest');
  });

  // Render Date Strip
  function renderDateStrip() {
    const wrap = document.getElementById('dateStrip');
    wrap.innerHTML = DATES.map((d) => `
      <button type="button"
        class="date-pill ${d.weekend ? 'is-weekend' : ''} ${state.selectedDate === d.id ? 'is-active' : ''}"
        data-date="${d.id}"
        role="tab"
        aria-selected="${state.selectedDate === d.id}">
        <span class="date-pill__day tnum">${d.day}</span>
        <span class="date-pill__wk">${d.wk}</span>
      </button>
    `).join('');

    wrap.querySelectorAll('.date-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedDate = btn.dataset.date;
        renderDateStrip();
        renderEvents();
      });
    });
  }

  // Populate Venue Dropdown
  function populateVenueDropdown() {
    const sel = document.getElementById('venueFilter');
    const uniqueVenues = [...new Set(EVENTS.map((e) => e.venue))];
    uniqueVenues.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', () => {
      state.selectedVenue = sel.value;
      renderEvents();
    });
  }

  // Category Tabs
  document.querySelectorAll('#catTabs .cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.selectedCat = tab.dataset.cat;
      document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      renderEvents();
    });
  });

  document.querySelectorAll('[data-jump-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.jumpCat;
      state.selectedCat = cat;
      state.selectedDate = 'all';
      state.selectedVenue = 'all';
      document.getElementById('venueFilter').value = 'all';
      document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === cat));
      renderDateStrip();
      renderEvents();
      document.getElementById('afisha').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderEvents();
  });

  // Render Event Cards
  function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    const filtered = EVENTS.filter((ev) => {
      if (state.selectedDate !== 'all' && ev.dateId !== state.selectedDate) return false;
      if (state.selectedCat !== 'all' && ev.category !== state.selectedCat) return false;
      if (state.selectedVenue !== 'all' && ev.venue !== state.selectedVenue) return false;
      if (state.searchQuery) {
        const hay = `${ev.title} ${ev.venue} ${ev.desc} ${ev.categoryLabel}`.toLowerCase();
        if (!hay.includes(state.searchQuery)) return false;
      }
      return true;
    });

    document.getElementById('eventsCountLabel').textContent = `Показано: ${filtered.length} из ${EVENTS.length}`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="margin:0 0 8px;font-family:var(--font-display);font-size:28px;">На выбранные фильтры событий нет</h3>
          <p style="margin:0 0 18px;color:var(--ink-secondary);font-size:14px;">Попробуйте выбрать «Все даты» или сбросить фильтр по площадке.</p>
          <button type="button" class="btn btn--primary" id="btnResetFilters">Показать всю афишу</button>
        </div>
      `;
      document.getElementById('btnResetFilters').addEventListener('click', () => {
        state.selectedDate = 'all';
        state.selectedCat = 'all';
        state.selectedVenue = 'all';
        state.searchQuery = '';
        document.getElementById('venueFilter').value = 'all';
        document.getElementById('searchInput').value = '';
        document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === 'all'));
        renderDateStrip();
        renderEvents();
      });
      return;
    }

    grid.innerHTML = filtered.map((ev) => {
      const isVip = ev.category === 'vip';
      const isClubDiscount = ev.priceClub < ev.pricePublic;
      const showClub = state.role === 'member' && isClubDiscount;
      const pillClass = ev.category === 'vip' ? 'pill-tag--vip'
        : ev.category === 'lecture' ? 'pill-tag--lecture'
        : ev.category === 'excursion' ? 'pill-tag--excursion'
        : 'pill-tag--club';

      const priceHtml = isVip
        ? `<span class="price-block__label">VIP-подбор от</span><span class="price-block__val tnum" style="color:#E8C988;">${fmt(ev.pricePublic)}</span>`
        : showClub
          ? `<span class="price-block__label" style="color:var(--accent-emerald);font-weight:600;">Клубная цена</span><span class="price-block__val tnum">${fmt(ev.priceClub)}<span class="price-block__old">${fmt(ev.pricePublic)}</span></span>`
          : isClubDiscount
            ? `<span class="price-block__label">Обычная / в клубе от ${fmt(ev.priceClub)}</span><span class="price-block__val tnum">${fmt(ev.pricePublic)}</span>`
            : `<span class="price-block__label">Стоимость билета</span><span class="price-block__val tnum">${fmt(ev.pricePublic)}</span>`;

      const ctaClass = isVip ? 'btn--gold' : 'btn--primary';

      return `
        <article class="event-card ${isVip ? 'event-card--vip' : ''}">
          <div class="event-card__media">
            <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
            <div class="event-card__badges">
              <span class="pill-tag ${pillClass}">${ev.categoryLabel}</span>
              <span class="pill-tag pill-tag--age tnum">${ev.age}</span>
            </div>
          </div>
          <div class="event-card__body">
            <div class="event-card__date tnum">
              <span>${ev.dateLabel}</span>
              <span class="event-card__seats ${ev.seats <= 4 ? 'is-low' : ''}">Осталось: ${ev.seats}</span>
            </div>
            <h3 class="event-card__title">${ev.title}</h3>
            <div class="event-card__venue">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${ev.venue}
            </div>
            <p class="event-card__desc">${ev.desc}</p>
            <div class="event-card__foot">
              <div>${priceHtml}</div>
              <button type="button" class="btn ${ctaClass} btn--sm" data-event-open="${ev.id}">Выбрать билет</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-event-open]').forEach((btn) => {
      btn.addEventListener('click', () => openEventModal(btn.dataset.eventOpen));
    });
  }

  // Event Detail & Ticket Configurator Modal (Pryamaya.ru inline/modal UX)
  function openEventModal(eventId) {
    const ev = EVENTS.find((e) => e.id === eventId);
    if (!ev) return;
    state.activeEvent = ev;
    state.config = { tierIndex: 0, qty: 1, mode: 'self', promoApplied: false };
    renderEventModalContent();
    openModal('event');
  }

  function getTierPrice(ev, tier) {
    if (ev.category === 'vip') return tier.price;
    if (state.role === 'member') return tier.price;
    return tier.publicPrice || tier.price;
  }

  function renderEventModalContent() {
    const ev = state.activeEvent;
    const cfg = state.config;
    const tier = ev.tiers[cfg.tierIndex];
    const unitPrice = getTierPrice(ev, tier);
    const subtotal = unitPrice * cfg.qty;
    const discount = cfg.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal - discount;
    const needsClubTip = state.role === 'guest' && ev.priceClub < ev.pricePublic;

    document.getElementById('eventModalBadge').textContent = `${ev.categoryLabel} · ${ev.dateLabel}`;
    document.getElementById('eventModalTitle').textContent = ev.title;

    document.getElementById('eventModalBody').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start;" class="event-modal-grid">
        <div>
          <img src="${ev.image}" alt="${ev.title}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;margin-bottom:14px;" />
          <p style="margin:0 0 14px;font-size:14px;color:var(--ink-secondary);line-height:1.6;">${ev.desc}</p>
          <div style="display:grid;gap:6px;font-size:13px;color:var(--ink-secondary);background:var(--bg-subtle);padding:14px;border-radius:12px;">
            <div><strong>Площадка:</strong> ${ev.venue} (${ev.address})</div>
            <div><strong>Продолжительность:</strong> ${ev.duration}</div>
            <div><strong>Возраст:</strong> ${ev.age} · <strong>Осталось мест:</strong> ${ev.seats}</div>
          </div>
          ${needsClubTip ? `
            <div style="margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--accent-emerald-soft);color:#13533D;font-size:13px;">
              <strong>Клубная цена: ${fmt(tier.price)}</strong> вместо ${fmt(tier.publicPrice || ev.pricePublic)}.
              <button type="button" id="modalQuickJoin" style="background:none;border:0;color:var(--accent-crimson);font-weight:700;text-decoration:underline;padding:0;margin-left:4px;">Открыть клубную цену</button>
            </div>
          ` : ''}
        </div>

        <div class="form-grid">
          <div class="segmented" role="group" aria-label="Формат покупки">
            <button type="button" class="segmented__btn ${cfg.mode === 'self' ? 'is-active' : ''}" data-mode="self">Для себя</button>
            <button type="button" class="segmented__btn ${cfg.mode === 'gift' ? 'is-active' : ''}" data-mode="gift">В подарок</button>
          </div>
          ${cfg.mode === 'gift' ? `<div style="font-size:12px;color:var(--accent-crimson);background:var(--accent-crimson-soft);padding:8px 12px;border-radius:10px;">Оформим именной подарочный сертификат без указания цены на бланке.</div>` : ''}

          <div>
            <div style="font-size:13px;font-weight:600;margin-bottom:8px;">Категория мест</div>
            <div class="tier-options">
              ${ev.tiers.map((t, idx) => `
                <button type="button" class="tier-opt ${cfg.tierIndex === idx ? 'is-selected' : ''}" data-tier="${idx}">
                  <span style="font-size:13px;font-weight:600;text-align:left;">${t.name}</span>
                  <strong class="tnum" style="font-size:14px;white-space:nowrap;margin-left:10px;">${fmt(getTierPrice(ev, t))}</strong>
                </button>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:13px;font-weight:600;">Количество билетов</span>
            <div class="stepper">
              <button type="button" id="qtyMinus" aria-label="Уменьшить">−</button>
              <span class="tnum">${cfg.qty}</span>
              <button type="button" id="qtyPlus" aria-label="Увеличить">+</button>
            </div>
          </div>

          <div class="promo-row">
            <input type="text" id="promoInput" placeholder="Промокод (попробуйте GURU10)" value="${cfg.promoApplied ? 'GURU10' : ''}" style="padding:9px 12px;border-radius:10px;border:1px solid var(--border-strong);font-size:13px;" />
            <button type="button" class="btn btn--outline btn--sm" id="btnApplyPromo">${cfg.promoApplied ? 'Применён' : 'Применить'}</button>
          </div>

          <div class="summary-box">
            <div class="summary-line"><span>Билеты (${cfg.qty} шт.)</span><span class="tnum">${fmt(subtotal)}</span></div>
            ${discount ? `<div class="summary-line" style="color:var(--accent-emerald);"><span>Скидка по промокоду GURU10</span><span class="tnum">−${fmt(discount)}</span></div>` : ''}
            <div class="summary-line summary-line--total"><span>Итого</span><span class="tnum">${fmt(total)}</span></div>
          </div>

          <div style="display:grid;gap:8px;">
            <button type="button" class="btn btn--primary btn--lg" id="btnBuyNow" style="width:100%;">Перейти к оформлению</button>
            <button type="button" class="btn btn--outline" id="btnAddToCart" style="width:100%;">Добавить в корзину</button>
          </div>
        </div>
      </div>
    `;

    // Responsive adjustment for event modal on mobile
    if (window.innerWidth <= 720) {
      const g = document.querySelector('.event-modal-grid');
      if (g) g.style.gridTemplateColumns = '1fr';
    }

    document.querySelectorAll('[data-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        state.config.mode = b.dataset.mode;
        renderEventModalContent();
      });
    });

    document.querySelectorAll('[data-tier]').forEach((b) => {
      b.addEventListener('click', () => {
        state.config.tierIndex = Number(b.dataset.tier);
        renderEventModalContent();
      });
    });

    document.getElementById('qtyMinus').addEventListener('click', () => {
      if (state.config.qty > 1) {
        state.config.qty -= 1;
        renderEventModalContent();
      }
    });

    document.getElementById('qtyPlus').addEventListener('click', () => {
      if (state.config.qty < Math.min(6, ev.seats)) {
        state.config.qty += 1;
        renderEventModalContent();
      }
    });

    document.getElementById('btnApplyPromo').addEventListener('click', () => {
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      if (code === 'GURU10') {
        state.config.promoApplied = true;
        showToast('Промокод GURU10 применён (−10%)');
        renderEventModalContent();
      } else {
        showToast('Попробуйте демо-промокод GURU10');
      }
    });

    const quickJoin = document.getElementById('modalQuickJoin');
    if (quickJoin) {
      quickJoin.addEventListener('click', () => openModal('register'));
    }

    const pushToCart = () => {
      state.cart.push({
        uid: Date.now() + Math.random(),
        eventId: ev.id,
        title: ev.title,
        dateLabel: ev.dateLabel,
        venue: ev.venue,
        tierName: tier.name,
        mode: cfg.mode,
        qty: cfg.qty,
        unitPrice,
        discount,
        total,
      });
      updateCartBadge();
    };

    document.getElementById('btnAddToCart').addEventListener('click', () => {
      pushToCart();
      closeAllModals();
      showToast('Билеты добавлены в корзину');
    });

    document.getElementById('btnBuyNow').addEventListener('click', () => {
      pushToCart();
      openCartModal();
    });
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const count = state.cart.reduce((acc, i) => acc + i.qty, 0);
    badge.textContent = count;
    badge.classList.toggle('is-empty', count === 0);
    badge.classList.remove('is-bump');
    void badge.offsetWidth;
    badge.classList.add('is-bump');
  }

  // Cart & Demo Checkout Modal
  function openCartModal() {
    renderCartModal();
    openModal('cart');
  }

  function renderCartModal() {
    const body = document.getElementById('cartModalBody');
    if (!state.cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:28px 10px;">
          <p style="font-size:15px;color:var(--ink-secondary);margin:0 0 18px;">Корзина пока пуста. Выберите спектакль, балет или лекцию в афише.</p>
          <button type="button" class="btn btn--primary" id="emptyCartGo">Перейти к афише</button>
        </div>
      `;
      document.getElementById('emptyCartGo').addEventListener('click', () => {
        closeAllModals();
        document.getElementById('afisha').scrollIntoView({ behavior: 'smooth' });
      });
      return;
    }

    const grandTotal = state.cart.reduce((s, i) => s + i.total, 0);

    body.innerHTML = `
      <div class="form-grid" style="gap:18px;">
        <div style="display:grid;gap:10px;">
          ${state.cart.map((item, idx) => `
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:14px;border:1px solid var(--border-hairline);border-radius:14px;background:var(--bg-canvas);">
              <div>
                <div style="font-weight:700;font-size:15px;">${item.title}</div>
                <div style="font-size:13px;color:var(--ink-secondary);margin-top:2px;">${item.dateLabel} · ${item.venue}</div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">${item.tierName} · ${item.qty} шт.${item.mode === 'gift' ? ' · В подарок' : ''}</div>
              </div>
              <div style="text-align:right;flex-shrink:0;">
                <div class="tnum" style="font-weight:700;font-size:16px;">${fmt(item.total)}</div>
                <button type="button" data-remove-cart="${idx}" style="background:none;border:0;color:var(--accent-crimson);font-size:12px;padding:4px 0;font-weight:600;">Удалить</button>
              </div>
            </div>
          `).join('')}
        </div>

        <form id="checkoutForm" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="chkName">ФИО получателя *</label>
              <input id="chkName" type="text" required value="${state.user.name}" />
            </div>
            <div class="field">
              <label for="chkPhone">Телефон *</label>
              <input id="chkPhone" type="tel" required value="${state.user.phone}" />
            </div>
          </div>
          <div class="field">
            <label for="chkEmail">E-mail для электронного билета *</label>
            <input id="chkEmail" type="email" required value="${state.user.email}" />
          </div>

          <div>
            <div style="font-size:13px;font-weight:600;margin-bottom:8px;">Способ оплаты (демо-имитация Robokassa)</div>
            <div class="pay-methods">
              <button type="button" class="pay-method ${state.payMethod === 'sbp' ? 'is-selected' : ''}" data-pay="sbp">СБП · QR-код</button>
              <button type="button" class="pay-method ${state.payMethod === 'card' ? 'is-selected' : ''}" data-pay="card">Банковская карта</button>
              <button type="button" class="pay-method ${state.payMethod === 'split' ? 'is-selected' : ''}" data-pay="split">Яндекс Сплит</button>
            </div>
          </div>

          <div class="summary-box">
            <div class="summary-line"><span>Резерв билетов при оплате</span><strong>25 минут</strong></div>
            <div class="summary-line summary-line--total"><span>К оплате (демо)</span><span class="tnum">${fmt(grandTotal)}</span></div>
          </div>

          <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">Оформить демо-заказ (без списания)</button>
        </form>
      </div>
    `;

    body.querySelectorAll('[data-remove-cart]').forEach((b) => {
      b.addEventListener('click', () => {
        state.cart.splice(Number(b.dataset.removeCart), 1);
        updateCartBadge();
        renderCartModal();
      });
    });

    body.querySelectorAll('[data-pay]').forEach((b) => {
      b.addEventListener('click', () => {
        state.payMethod = b.dataset.pay;
        renderCartModal();
      });
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = 'KG-' + Math.floor(25000 + Math.random() * 4999);
      const email = document.getElementById('chkEmail').value.trim();
      const firstTitle = state.cart[0].title + (state.cart.length > 1 ? ` и ещё ${state.cart.length - 1}` : '');
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);

      state.orders.unshift({
        id: orderId,
        date: '01.12.2026',
        title: firstTitle,
        qty: totalQty,
        total: grandTotal,
        status: 'Демо-оплата подтверждена',
      });

      state.cart = [];
      updateCartBadge();

      body.innerHTML = `
        <div style="text-align:center;padding:8px 0;">
          <div style="width:54px;height:54px;border-radius:50%;background:var(--accent-emerald-soft);color:var(--accent-emerald);display:grid;place-items:center;margin:0 auto 14px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h4 style="font-family:var(--font-display);font-size:30px;margin:0 0 6px;">Заказ ${orderId} оформлен!</h4>
          <p style="font-size:14px;color:var(--ink-secondary);margin:0;">Это демонстрационный режим прототипа — реальное списание не производилось. В боевой версии сюда подключается Robokassa и автоотправка билета на <strong>${email}</strong>.</p>

          <div class="ticket-preview" style="text-align:left;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:var(--accent-crimson);font-weight:700;">Электронный билет · Демо</span>
              <span class="tnum" style="font-weight:700;">${orderId}</span>
            </div>
            <div style="font-family:var(--font-display);font-size:24px;font-weight:700;margin-bottom:4px;">${firstTitle}</div>
            <div style="font-size:13px;color:var(--ink-secondary);">Билетов: ${totalQty} · Сумма: <strong class="tnum">${fmt(grandTotal)}</strong></div>
          </div>

          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn--primary" id="btnGoCabinetAfterOrder">Открыть в Личном кабинете</button>
            <button type="button" class="btn btn--outline" data-close-modal>Вернуться к афише</button>
          </div>
        </div>
      `;

      body.querySelector('[data-close-modal]').addEventListener('click', closeAllModals);
      document.getElementById('btnGoCabinetAfterOrder').addEventListener('click', () => {
        setRole('member', true);
        openAccountModal();
      });
    });
  }

  // Account Modal
  function openAccountModal() {
    const body = document.getElementById('accountModalBody');
    if (state.role === 'guest') {
      body.innerHTML = `
        <form id="loginForm" class="form-grid">
          <p style="margin:0;font-size:14px;color:var(--ink-secondary);">Войдите по номеру телефона, чтобы открыть клубные цены и ваши купоны (в прототипе подойдёт любой номер).</p>
          <div class="field">
            <label for="loginPhone">Номер телефона</label>
            <input id="loginPhone" type="tel" required value="+7 (911) 230-02-25" />
          </div>
          <div class="field">
            <label for="loginPass">Пароль</label>
            <input id="loginPass" type="password" required value="••••••••" />
          </div>
          <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">Войти в личный кабинет</button>
          <div style="text-align:center;font-size:13px;color:var(--ink-secondary);">
            Нет аккаунта? <button type="button" id="switchToReg" style="background:none;border:0;color:var(--accent-crimson);font-weight:700;text-decoration:underline;">Вступить в клуб</button>
          </div>
        </form>
      `;
      document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        state.user.phone = document.getElementById('loginPhone').value.trim();
        setRole('member', true);
        openAccountModal();
        showToast('Добро пожаловать в Личный кабинет!');
      });
      document.getElementById('switchToReg').addEventListener('click', () => openModal('register'));
    } else {
      body.innerHTML = `
        <div class="form-grid" style="gap:18px;">
          <div style="padding:16px;border-radius:14px;background:var(--accent-emerald-soft);color:#13533D;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">Активный участник клуба</div>
              <div style="font-size:17px;font-weight:700;margin-top:2px;">${state.user.name}</div>
              <div style="font-size:13px;opacity:0.85;">${state.user.phone} · Льгота: ${state.user.benefit}</div>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="btnLogout">Выйти</button>
          </div>

          <div>
            <h4 style="margin:0 0 10px;font-size:15px;">Мои билеты и купоны (${state.orders.length})</h4>
            <div style="display:grid;gap:8px;">
              ${state.orders.map((o) => `
                <div style="padding:12px 14px;border:1px solid var(--border-hairline);border-radius:12px;background:var(--bg-canvas);display:flex;justify-content:space-between;gap:10px;align-items:center;">
                  <div>
                    <div style="font-weight:600;font-size:14px;">${o.title}</div>
                    <div style="font-size:12px;color:var(--ink-muted);">${o.id} · ${o.date} · ${o.qty} шт.</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="tnum" style="font-weight:700;font-size:14px;">${fmt(o.total)}</div>
                    <div style="font-size:11px;color:var(--accent-emerald);font-weight:600;">${o.status}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      document.getElementById('btnLogout').addEventListener('click', () => {
        setRole('guest');
        closeAllModals();
      });
    }
    openModal('account');
  }

  // Render 25 Venues Grid
  function renderVenues() {
    const grid = document.getElementById('venuesGrid');
    grid.innerHTML = VENUES_25.map((v) => `
      <button type="button" class="venue-chip" data-venue-name="${v.name}" data-venue-addr="${v.addr}">
        <span class="venue-chip__name">${v.name}</span>
        <span class="venue-chip__addr">${v.addr}</span>
      </button>
    `).join('');

    grid.querySelectorAll('.venue-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.venueName;
        const addr = btn.dataset.venueAddr;
        document.getElementById('infoModalTitle').textContent = name;
        document.getElementById('infoModalBody').innerHTML = `
          <p style="margin:0 0 12px;font-size:14px;color:var(--ink-secondary);"><strong>Адрес:</strong> Санкт-Петербург, ${addr}</p>
          <p style="margin:0 0 18px;font-size:14px;color:var(--ink-secondary);line-height:1.6;">
            Квоты и билеты на спектакли этой площадки публикуются в общей афише и дублируются в Telegram-канале <strong>@rsdbonus</strong>. В отличие от старого сайта, страница площадки всегда открыта без ошибки 404.
          </p>
          <form id="venueAlertForm" class="form-grid">
            <div class="field">
              <label for="vaContact">Получать уведомления о новых билетах в «${name}»</label>
              <input id="vaContact" type="text" required placeholder="Ваш Telegram или телефон" />
            </div>
            <button type="submit" class="btn btn--primary" style="width:100%;">Подписаться на квоты площадки</button>
          </form>
        `;
        document.getElementById('venueAlertForm').addEventListener('submit', (e) => {
          e.preventDefault();
          closeAllModals();
          showToast(`Подписка на квоты «${name}» оформлена (демо)`);
        });
        openModal('info');
      });
    });
  }

  // Render FAQ
  function renderFaq() {
    const list = document.getElementById('faqList');
    list.innerHTML = FAQS.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0}">
          <span>${f.q}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open);
      });
    });
  }

  // Form Handlers
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.phone = document.getElementById('regPhone').value.trim();
    state.user.name = document.getElementById('regName').value.trim();
    state.user.email = document.getElementById('regEmail').value.trim();
    const checked = document.querySelector('input[name="benefit"]:checked');
    if (checked) state.user.benefit = checked.value;
    setRole('member', true);
    closeAllModals();
    showToast(`Готово! Вы в клубе (${state.user.benefit}) — льготные цены открыты`);
  });

  document.getElementById('vipForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const theater = document.getElementById('vipTheater').value;
    closeAllModals();
    showToast(`VIP-заявка на «${theater}» отправлена консьержу (демо)`);
    e.target.reset();
  });

  document.getElementById('supportForm').addEventListener('submit', (e) => {
    e.preventDefault();
    closeAllModals();
    showToast('Обращение отправлено — менеджер свяжется с вами (демо)');
    e.target.reset();
  });

  // Global Triggers
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.openModal;
      if (m === 'account') openAccountModal();
      else openModal(m);
    });
  });

  document.querySelectorAll('[data-event-open]').forEach((btn) => {
    btn.addEventListener('click', () => openEventModal(btn.dataset.eventOpen));
  });

  document.getElementById('btnAccount').addEventListener('click', openAccountModal);
  document.getElementById('btnCart').addEventListener('click', openCartModal);

  // Docs & Mobile Menu in Info Modal
  document.querySelectorAll('[data-open-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOferta = btn.dataset.openDoc === 'oferta';
      document.getElementById('infoModalTitle').textContent = isOferta ? 'Публичная оферта' : 'Политика конфиденциальности';
      document.getElementById('infoModalBody').innerHTML = isOferta
        ? `<p style="font-size:14px;color:var(--ink-secondary);line-height:1.65;">Договор оказания информационно-консультативных услуг и бронирования культурных мероприятий. Исполнитель: <strong>ИП Шалякина Анна Евгеньевна</strong> (ИНН 782000473804, ОГРНИП 323784700344140), г. Санкт-Петербург, при поддержке Фонда «Сфера будущего».</p><p style="font-size:14px;color:var(--ink-secondary);line-height:1.65;">В боевой версии сюда подтягивается полный актуальный текст оферты и правил возврата билетов.</p>`
        : `<p style="font-size:14px;color:var(--ink-secondary);line-height:1.65;">Мы обрабатываем персональные данные (ФИО, телефон, e-mail, категорию льготы) строго для оформления билетов, купонов и информирования об изменениях в репертуаре в соответствии с 152-ФЗ.</p>`;
      openModal('info');
    });
  });

  document.getElementById('btnMobileMenu').addEventListener('click', () => {
    document.getElementById('infoModalTitle').textContent = 'Навигация';
    document.getElementById('infoModalBody').innerHTML = `
      <div class="form-grid" style="gap:10px;">
        <a href="#afisha" class="btn btn--outline" data-mob-link>Афиша событий</a>
        <a href="#vip-ballet" class="btn btn--dark" data-mob-link>Балет VIP 50 000+</a>
        <a href="#theaters" class="btn btn--outline" data-mob-link>25 театров СПб</a>
        <a href="#club" class="btn btn--outline" data-mob-link>О клубе и льготах</a>
        <a href="#faq" class="btn btn--outline" data-mob-link>Частые вопросы</a>
        <button type="button" class="btn btn--primary" id="mobRoleToggle">
          ${state.role === 'guest' ? 'Включить демо-вид «Участник клуба»' : 'Переключить на вид «Гость»'}
        </button>
        <a href="tel:88005119727" class="btn btn--ghost tnum">8 800 511-97-27</a>
      </div>
    `;
    document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', closeAllModals));
    document.getElementById('mobRoleToggle').addEventListener('click', () => {
      setRole(state.role === 'guest' ? 'member' : 'guest');
      closeAllModals();
    });
    openModal('info');
  });

  // Scroll Reveal Observer (also reveals passed sections on fast anchor jumps)
  const revealPassed = () => {
    const vh = window.innerHeight || 800;
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      if (el.getBoundingClientRect().top < vh + 80) {
        el.classList.add('is-revealed');
      }
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  window.addEventListener('scroll', revealPassed, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealPassed, 120));
  revealPassed();

  // Initial render
  renderDateStrip();
  populateVenueDropdown();
  renderEvents();
  renderVenues();
  renderFaq();
  updateCartBadge();
})();
