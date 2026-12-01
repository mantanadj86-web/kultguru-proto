/* ==========================================================================
   КультГуру v2 — «Свет рампы и живой театр» Interactive Motion Engine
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

  const HALL_ZONES = {
    parterre: {
      badge: 'Премиум-коллекция · Мариинский / Михайловский',
      title: 'Партер, 1–4 ряд (VIP)',
      desc: 'Максимальное погружение в хореографию и живой звук оркестра. Видно каждое движение, мимику и детали исторических костюмов.',
      view: 'Прямой обзор 100%',
      acoustics: 'Эталонная · Центр зала',
      price: 'от 52 000 ₽',
      access: 'Доступно без клуба',
      ctaText: 'Выбрать VIP-партер',
      actionType: 'event',
      eventId: 'ev-mariinsky-swan',
      binoImg: 'assets/ballet-vip.jpg',
      binoScale: 1.55,
      binoPos: '52% 42%',
      binoLabel: 'Вид в бинокль · Крупный план (1–4 ряд)',
    },
    boxes: {
      badge: 'Императорские и бенуар-ложи',
      title: 'Ложи бенуара и Царская ложа',
      desc: 'Приватное пространство для пары, семьи или деловых гостей. Отдельный вход, персональный консьерж, возможность заказать вводную лекцию и шампанское в антракте.',
      view: 'Панорамный · Приватный',
      acoustics: 'Объёмный звук',
      price: '108 000 – 240 000 ₽',
      access: 'Консьерж-сервис',
      ctaText: 'Запросить ложу у консьержа',
      actionType: 'vip',
      binoImg: 'assets/ballet-vip.jpg',
      binoScale: 1.32,
      binoPos: '68% 46%',
      binoLabel: 'Вид в бинокль · Ракурс бенуар-ложи',
    },
    beletage: {
      badge: 'Социальная программа · Клуб КультГуру',
      title: 'Бельэтаж и амфитеатр',
      desc: 'Золотая середина для регулярных походов в 25 театров Петербурга: отличный обзор всей сцены по специальной клубной квоте со скидкой до 80%.',
      view: 'Панорама всей сцены',
      acoustics: 'Чистый баланс',
      price: '350 – 650 ₽ в клубе',
      access: 'По квоте клуба',
      ctaText: 'Смотреть клубные спектакли',
      actionType: 'cat',
      cat: 'club',
      binoImg: 'assets/hero-theater.jpg',
      binoScale: 1.24,
      binoPos: '50% 56%',
      binoLabel: 'Вид в бинокль · Панорама бельэтажа',
    },
    balcony: {
      badge: 'Льготные акции · Фонд «Сфера будущего»',
      title: 'Балкон и социальные квоты',
      desc: 'Самый доступный формат для пенсионеров, многодетных семей, студентов и участников программы. На отдельные концерты действует символический оргсбор от 30 ₽.',
      view: 'Высокий общий план',
      acoustics: 'Отличная для оркестра',
      price: 'от 30 ₽ (оргсбор)',
      access: 'Социальная квота',
      ctaText: 'Вступить в клуб за 1 минуту',
      actionType: 'register',
      binoImg: 'assets/hero-theater.jpg',
      binoScale: 1.05,
      binoPos: '50% 34%',
      binoLabel: 'Вид в бинокль · Высокий ракурс с люстрой',
    },
  };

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
      tiers: [{ name: 'Клубный билет (детский / взрослый)', price: 250, publicPrice: 1400 }],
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
      tiers: [{ name: 'Участие в группе (с радиогидом)', price: 1350, publicPrice: 1900 }],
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
      tiers: [{ name: 'Балкон / Партер (клубная квота)', price: 300, publicPrice: 1600 }],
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
    { q: 'Как стать участником клуба «КультГуру» и открыть льготные цены?', a: 'Нажмите «Вступить в клуб», заполните анкету (телефон, ФИО, почта и категория льготы) и оформите разовый организационный взнос. Сразу после подтверждения открываются клубные цены от 30 ₽ во все 25 театров.' },
    { q: 'Нужно ли вступать в клуб, чтобы купить билет на балет VIP или лекцию?', a: 'Нет. Направления «Балет VIP (от 50 000 ₽)», «Лекторий» и авторские экскурсии доступны всем гостям сразу, без регистрации в социальной программе.' },
    { q: 'Сколько времени даётся на оплату заказа?', a: 'После перехода к оплате билеты резервируются на 25 минут — этого спокойно хватает для оплаты картой, по QR-коду СБП или через Яндекс Сплит.' },
    { q: 'Где найти купон или электронный билет после оплаты?', a: 'Билет сразу приходит на указанный e-mail и сохраняется в вашем Личном кабинете.' },
    { q: 'Можно ли оформить билеты в подарок?', a: 'Да. В окне выбора билета переключите вкладку на «В подарок» — мы оформим именной подарочный сертификат без указания цены.' },
  ];

  const state = {
    role: 'guest',
    user: { name: 'Елена Сергеевна', phone: '+7 (911) 230-02-25', email: 'guest@kultguru.ru', benefit: 'Гражданин РФ' },
    activeHallZone: 'parterre',
    selectedDate: 'all',
    selectedCat: 'all',
    selectedVenue: 'all',
    searchQuery: '',
    cart: [],
    orders: [{ id: 'KG-24953', date: '30.11.2026', title: '«Вишнёвый сад» · Театр «На Литейном»', qty: 2, total: 700, status: 'Оплачен · Купон готов' }],
    activeEvent: null,
    config: { tierIndex: 0, qty: 1, mode: 'self', promoApplied: false },
    payMethod: 'sbp',
    ticketMode: 'vip',
  };

  const fmt = (n) => new Intl.NumberFormat('ru-RU').format(n) + '\u00A0₽';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Natural Velvet Curtain Entrance
  function initEntrance() {
    const curtain = document.getElementById('velvetCurtain');
    const stage = document.getElementById('heroStage');
    if (reducedMotion || !curtain) {
      if (curtain) curtain.classList.add('is-gone');
      if (stage) stage.classList.add('is-ready');
      runCounters();
    } else {
      setTimeout(() => {
        curtain.classList.add('is-opening');
        if (stage) stage.classList.add('is-ready');
        runCounters();
      }, 1050);
      setTimeout(() => curtain.classList.add('is-gone'), 3200);
    }
  }

  function runCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      if (reducedMotion) {
        el.textContent = prefix + new Intl.NumberFormat('ru-RU').format(target) + suffix;
        return;
      }
      const dur = 1100;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.textContent = prefix + new Intl.NumberFormat('ru-RU').format(val) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // 2. Interactive Hero Stage Spotlight (mouse + touch + auto-sweep dust canvas) + Swipeable Premiere Card
  const heroStage = document.getElementById('heroStage');
  const heroSat = document.getElementById('heroSatellite');
  const heroBgImg = document.getElementById('heroBgImg');

  if (!reducedMotion && heroStage) {
    const updateSpot = (clientX, clientY, allowTilt) => {
      const r = heroStage.getBoundingClientRect();
      const relX = clientX - r.left;
      const relY = clientY - r.top;
      const x = Math.max(0, Math.min(100, (relX / r.width) * 100));
      const y = Math.max(0, Math.min(100, (relY / r.height) * 100));
      heroStage.style.setProperty('--mx', `${x.toFixed(1)}%`);
      heroStage.style.setProperty('--my', `${y.toFixed(1)}%`);
      if (allowTilt && heroSat && window.innerWidth > 1080) {
        const dx = (relX / r.width - 0.5) * 12;
        const dy = (relY / r.height - 0.5) * 10;
        heroSat.style.transform = `perspective(900px) rotateY(${dx * 0.6}deg) rotateX(${-dy * 0.6}deg) translate3d(${dx * 0.35}px, ${dy * 0.35}px, 0)`;
      }
    };
    heroStage.addEventListener('mousemove', (e) => updateSpot(e.clientX, e.clientY, true));
    heroStage.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateSpot(e.touches[0].clientX, e.touches[0].clientY, false);
    }, { passive: true });
    heroStage.addEventListener('mouseleave', () => {
      if (heroSat) heroSat.style.transform = '';
    });
  }

  // Live Hero Canvas: auto-sweeping chandelier spotlight + golden floating dust (alive on mobile & desktop!)
  (function initHeroCanvas() {
    const canvas = document.getElementById('heroDustCanvas');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.round(r.width));
      h = canvas.height = Math.max(1, Math.round(r.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 2.0,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: 0.0001 + Math.random() * 0.00022,
      ph: Math.random() * Math.PI * 2,
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const sec = t * 0.001;

      // Sweeping golden spotlight from upper chandelier
      const sx = w * (0.5 + 0.22 * Math.sin(sec * 0.55));
      const sy = h * (0.18 + 0.08 * Math.cos(sec * 0.42));
      const g = ctx.createRadialGradient(sx, sy, 8, sx, sy + h * 0.16, Math.max(w, h) * 0.46);
      g.addColorStop(0, 'rgba(245, 222, 168, 0.24)');
      g.addColorStop(0.45, 'rgba(207, 164, 84, 0.09)');
      g.addColorStop(1, 'rgba(207, 164, 84, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (const m of motes) {
        m.x += m.vx; m.y += m.vy;
        if (m.y > 1.04) m.y = -0.04;
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;
        const a = 0.2 + 0.42 * (0.5 + 0.5 * Math.sin(sec * 2.2 + m.ph));
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 222, 168, ${a.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  })();

  // Interactive Swipeable Premiere Carousel in Hero
  (function initHeroCarousel() {
    const slides = [
      { id: 'ev-mariinsky-swan', tag: 'Премьера недели · VIP', title: '«Лебединое озеро»', meta: 'Мариинский театр · 6 декабря, 19:00', label: 'Партер и ложи от', price: '58\u00A0000\u00A0₽', cta: 'Выбрать места' },
      { id: 'ev-liteiny-drama', tag: 'Клубная квота · −80%', title: '«Вишнёвый сад»', meta: 'Театр «На Литейном» · 2 декабря, 19:00', label: 'Для участников клуба', price: '350\u00A0₽', cta: 'Забронировать' },
      { id: 'ev-prolog-sergeev', tag: 'Авторский лекторий', title: '«Пролог»: Балет', meta: 'Встреча с Александром Сергеевым · 5 дек', label: 'Участие в зале', price: '750\u00A0₽', cta: 'Купить билет' },
    ];
    let cur = 0;
    const bodyEl = document.getElementById('hsBody');
    const dotsEl = document.getElementById('hsDots');
    const ctaEl = document.getElementById('hsCta');
    if (!bodyEl || !dotsEl || !ctaEl) return;

    const renderDots = () => {
      dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="hs-dot ${i === cur ? 'is-active' : ''}" data-hs-dot="${i}" aria-label="Слайд ${i + 1}"></button>`).join('');
      dotsEl.querySelectorAll('.hs-dot').forEach((d) => d.addEventListener('click', () => go(Number(d.dataset.hsDot))));
    };

    const go = (next) => {
      cur = (next + slides.length) % slides.length;
      const s = slides[cur];
      bodyEl.classList.add('is-switching');
      setTimeout(() => {
        document.getElementById('hsTag').textContent = s.tag;
        document.getElementById('hsTitle').textContent = s.title;
        document.getElementById('hsMeta').textContent = s.meta;
        document.getElementById('hsPriceLabel').textContent = s.label;
        document.getElementById('hsPrice').textContent = s.price;
        ctaEl.textContent = s.cta;
        ctaEl.dataset.eventOpen = s.id;
        renderDots();
        bodyEl.classList.remove('is-switching');
      }, 170);
    };

    document.getElementById('hsPrev').addEventListener('click', () => go(cur - 1));
    document.getElementById('hsNext').addEventListener('click', () => go(cur + 1));

    // Touch swipe on the premiere card
    let sx = 0;
    if (heroSat) {
      heroSat.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      heroSat.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 36) go(cur + (dx < 0 ? 1 : -1));
      }, { passive: true });
    }

    renderDots();
    if (!reducedMotion) setInterval(() => go(cur + 1), 6000);
  })();

  if (!reducedMotion) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  const progressBar = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const vipImg = document.getElementById('vipParallaxImg');

  window.addEventListener('scroll', () => {
    const sc = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0) progressBar.style.width = `${Math.min(100, (sc / max) * 100)}%`;
    siteHeader.classList.toggle('is-scrolled', sc > 24);
    if (heroBgImg && !reducedMotion && sc < 900) {
      heroBgImg.style.transform = `scale(1.04) translateY(${(sc * 0.14).toFixed(1)}px)`;
    }
    if (vipImg && !reducedMotion) {
      const r = vipImg.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        const offset = ((r.top / window.innerHeight) - 0.5) * -28;
        vipImg.style.transform = `scale(1.1) translateY(${offset.toFixed(1)}px)`;
      }
    }
    revealPassed();
  }, { passive: true });

  // 3. Interactive Theater Hall + Live Steerable Stage Spotlights
  const BEAM_TARGETS = {
    parterre: { lx: 155, rx: 405, y: 196 },
    boxes: { lx: 50, rx: 510, y: 245 },
    beletage: { lx: 120, rx: 440, y: 294 },
    balcony: { lx: 95, rx: 465, y: 374 },
  };
  let curBeam = { lx: 155, rx: 405, y: 196 };
  let beamRaf = null;

  function animateHallBeams(zoneKey) {
    const target = BEAM_TARGETS[zoneKey] || BEAM_TARGETS.parterre;
    const bL = document.getElementById('hallBeamL');
    const bR = document.getElementById('hallBeamR');
    if (!bL || !bR) return;
    if (beamRaf) cancelAnimationFrame(beamRaf);
    const start = { ...curBeam };
    const t0 = performance.now();
    const dur = reducedMotion ? 1 : 480;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      curBeam.lx = start.lx + (target.lx - start.lx) * e;
      curBeam.rx = start.rx + (target.rx - start.rx) * e;
      curBeam.y = start.y + (target.y - start.y) * e;
      const mid = (curBeam.lx + curBeam.rx) / 2;
      if (zoneKey === 'boxes') {
        bL.setAttribute('points', `160,72 186,72 135,${curBeam.y} 48,${curBeam.y}`);
        bR.setAttribute('points', `374,72 400,72 512,${curBeam.y} 425,${curBeam.y}`);
      } else {
        bL.setAttribute('points', `160,72 188,72 ${mid + 55},${curBeam.y} ${curBeam.lx},${curBeam.y}`);
        bR.setAttribute('points', `372,72 400,72 ${curBeam.rx},${curBeam.y} ${mid - 55},${curBeam.y}`);
      }
      if (p < 1) beamRaf = requestAnimationFrame(step);
    };
    beamRaf = requestAnimationFrame(step);
  }

  function renderHallDetail() {
    const z = HALL_ZONES[state.activeHallZone];
    animateHallBeams(state.activeHallZone);
    document.querySelectorAll('.hall-zone').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.hallZone === state.activeHallZone);
    });
    const wrap = document.getElementById('hallDetail');
    wrap.innerHTML = `
      <div>
        <div class="hall-tier-pills">
          ${Object.entries(HALL_ZONES).map(([k, v]) => `
            <button type="button" class="hall-tier-btn ${k === state.activeHallZone ? 'is-active' : ''}" data-pick-zone="${k}">
              ${k === 'parterre' ? 'Партер VIP' : k === 'boxes' ? 'Ложи VIP' : k === 'beletage' ? 'Бельэтаж · Клуб' : 'Балкон · Клуб'}
            </button>
          `).join('')}
        </div>
        <div style="margin-top:18px;">
          <div class="eyebrow eyebrow--gold" style="margin-bottom:8px;">${z.badge}</div>
          <h3 class="hall-detail__title">${z.title}</h3>
          <p class="hall-detail__desc">${z.desc}</p>
        </div>
      </div>

      <div class="hall-bino-box">
        <div class="hall-bino-viewport is-focusing" id="hallBinoViewport" title="Поводите мышкой, чтобы осмотреть зал в бинокль">
          <div class="hall-bino-barrels">
            <div class="hall-bino-eye hall-bino-eye--l"><img src="${z.binoImg}" alt="Вид со своего яруса" style="transform:scale(${z.binoScale});object-position:${z.binoPos};" /></div>
            <div class="hall-bino-eye hall-bino-eye--r"><img src="${z.binoImg}" alt="Вид со своего яруса" style="transform:scale(${z.binoScale});object-position:${z.binoPos};" /></div>
            <div class="hall-bino-bridge"></div>
          </div>
        </div>
        <span class="hall-bino-caption">${z.binoLabel} · поводите мышкой</span>
      </div>

      <div class="hall-specs">
        <div class="hall-spec"><span>Обзор сцены</span><strong>${z.view}</strong></div>
        <div class="hall-spec"><span>Акустика</span><strong>${z.acoustics}</strong></div>
        <div class="hall-spec"><span>Ориентир цены</span><strong class="tnum" style="color:var(--gold-light);">${z.price}</strong></div>
        <div class="hall-spec"><span>Доступ</span><strong>${z.access}</strong></div>
      </div>

      <button type="button" class="btn ${z.actionType === 'vip' || z.actionType === 'event' ? 'btn--gold' : 'btn--primary'} btn--lg" id="hallCtaBtn" style="width:100%;">${z.ctaText}</button>
    `;

    const vp = document.getElementById('hallBinoViewport');
    if (vp) {
      setTimeout(() => vp.classList.remove('is-focusing'), 140);
      if (!reducedMotion) {
        const imgs = vp.querySelectorAll('img');
        vp.addEventListener('mousemove', (e) => {
          const r = vp.getBoundingClientRect();
          const dx = ((e.clientX - r.left) / r.width - 0.5) * -22;
          const dy = ((e.clientY - r.top) / r.height - 0.5) * -14;
          imgs.forEach((im) => { im.style.transform = `scale(${z.binoScale}) translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`; });
        });
        vp.addEventListener('mouseleave', () => {
          imgs.forEach((im) => { im.style.transform = `scale(${z.binoScale})`; });
        });
      }
    }

    wrap.querySelectorAll('[data-pick-zone]').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeHallZone = b.dataset.pickZone;
        renderHallDetail();
      });
    });

    document.getElementById('hallCtaBtn').addEventListener('click', () => {
      if (z.actionType === 'event') openEventModal(z.eventId);
      else if (z.actionType === 'vip') openModal('vip');
      else if (z.actionType === 'register') openModal('register');
      else if (z.actionType === 'cat') jumpToCategory(z.cat);
    });
  }

  document.querySelectorAll('.hall-zone').forEach((el) => {
    const activate = () => {
      state.activeHallZone = el.dataset.hallZone;
      renderHallDetail();
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
  });

  // 4. Sliding Pill Tabs (designbookmark.com/motion)
  function moveCatSlider() {
    const slider = document.getElementById('catSlider');
    const active = document.querySelector('#catTabs .cat-tab.is-active');
    if (!slider || !active || window.innerWidth <= 720) return;
    const w = Math.ceil(active.getBoundingClientRect().width) + 2;
    slider.style.width = `${w}px`;
    slider.style.transform = `translateX(${active.offsetLeft - 5}px)`;
    slider.style.backgroundColor = active.dataset.cat === 'vip' ? '#120E13' : '#17131A';
  }

  window.addEventListener('resize', moveCatSlider);

  function jumpToCategory(cat) {
    state.selectedCat = cat;
    state.selectedDate = 'all';
    state.selectedVenue = 'all';
    document.getElementById('venueFilter').value = 'all';
    document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === cat));
    moveCatSlider();
    renderDateStrip();
    renderEvents();
    document.getElementById('afisha').scrollIntoView({ behavior: 'smooth' });
  }

  // 5. Interactive 3D Holographic Ticket Studio + Savings Calculator
  const liveTicket = document.getElementById('liveTicket');
  const ticketNameInput = document.getElementById('ticketNameInput');

  const TICKET_PRESETS = {
    vip: { cls: '', tag: 'МАРИИНСКИЙ ТЕАТР · VIP-ЛОЖА', code: '№ KG-25041', title: '«Лебединое озеро»', meta: '6 декабря · Воскресенье · 19:00 · Партер, ряд 2', price: '58 000 ₽', priceColor: 'var(--gold-light)' },
    club: { cls: 'is-club', tag: 'КЛУБ КУЛЬТГУРУ · ЛЬГОТНЫЙ КУПОН', code: '№ KG-24988', title: '«Вишнёвый сад»', meta: '2 декабря · Среда · 19:00 · Театр «На Литейном»', price: '350 ₽', priceColor: 'var(--emerald)' },
    gift: { cls: 'is-gift', tag: 'ИМЕННОЙ ПОДАРОЧНЫЙ СЕРТИФИКАТ', code: '№ GIFT-2026', title: 'Вечер балета на двоих', meta: 'Открытая дата · Мариинский или Михайловский театр', price: 'Без цены на бланке', priceColor: 'var(--gold-light)' },
  };

  function renderLiveTicket(animate = true) {
    const p = TICKET_PRESETS[state.ticketMode];
    liveTicket.classList.remove('is-club', 'is-gift', 'is-flipping');
    if (p.cls) liveTicket.classList.add(p.cls);
    if (animate && !reducedMotion) {
      void liveTicket.offsetWidth;
      liveTicket.classList.add('is-flipping');
    }
    document.getElementById('ltTag').textContent = p.tag;
    document.getElementById('ltTag').style.color = state.ticketMode === 'club' ? 'var(--crimson)' : 'var(--gold-light)';
    document.getElementById('ltCode').textContent = p.code;
    document.getElementById('ltTitle').textContent = p.title;
    document.getElementById('ltMeta').textContent = p.meta;
    const pr = document.getElementById('ltPrice');
    pr.textContent = p.price;
    pr.style.color = p.priceColor;
    document.getElementById('ltGuest').textContent = ticketNameInput.value.trim() || 'Анна Евгеньевна';
  }

  document.querySelectorAll('[data-tmode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.ticketMode = b.dataset.tmode;
      document.querySelectorAll('[data-tmode]').forEach((x) => x.classList.toggle('is-active', x === b));
      renderLiveTicket(true);
    });
  });

  ticketNameInput.addEventListener('input', () => {
    document.getElementById('ltGuest').textContent = ticketNameInput.value.trim() || 'Анна Евгеньевна';
  });

  if (!reducedMotion && liveTicket) {
    liveTicket.addEventListener('mousemove', (e) => {
      const r = liveTicket.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 16;
      liveTicket.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      liveTicket.style.setProperty('--foil-x', `${((px - 0.5) * 120).toFixed(0)}%`);
    });
    liveTicket.addEventListener('mouseleave', () => {
      liveTicket.style.transform = '';
      liveTicket.style.setProperty('--foil-x', '-30%');
    });
  }

  const calcSlider = document.getElementById('calcSlider');
  function updateCalc() {
    const visits = Number(calcSlider.value);
    const regular = visits * 2 * 2200;
    const club = visits * 2 * 350;
    const savings = regular - club;
    document.getElementById('calcVisitsVal').textContent = `${visits} ${visits >= 5 && visits <= 20 ? 'раз' : visits % 10 === 1 ? 'раз' : 'раза'}`;
    document.getElementById('calcRegular').textContent = fmt(regular);
    document.getElementById('calcSavings').textContent = fmt(savings);
  }
  calcSlider.addEventListener('input', updateCalc);
  updateCalc();

  // Toast & Modals
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  function openModal(id) {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); });
    const el = document.getElementById(`modal-${id}`);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); });
    document.body.classList.remove('modal-open');
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllModals(); });
  document.querySelectorAll('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) closeAllModals(); }));
  document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));

  // Role Switching
  function setRole(role, silent = false) {
    state.role = role;
    document.querySelectorAll('.role-switcher__btn').forEach((b) => b.classList.toggle('is-active', b.dataset.role === role));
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
      bannerText.innerHTML = '<strong>Режим «Гость».</strong> Премиум-балет и лекции доступны сразу; переключите на «Участник клуба», чтобы увидеть льготные цены от 30 ₽.';
      joinBtn.style.display = '';
      toggleBtn.textContent = 'Включить вид «Участник»';
      accLabel.textContent = 'Войти';
    }
    renderEvents();
    if (!silent) showToast(role === 'member' ? 'Режим «Участник клуба» активирован' : 'Переключено в режим «Гость»');
  }

  document.querySelectorAll('.role-switcher__btn').forEach((btn) => btn.addEventListener('click', () => setRole(btn.dataset.role)));
  document.getElementById('bannerToggleRoleBtn').addEventListener('click', () => setRole(state.role === 'guest' ? 'member' : 'guest'));

  // Date Strip & Filters
  function renderDateStrip() {
    const wrap = document.getElementById('dateStrip');
    wrap.innerHTML = DATES.map((d) => `
      <button type="button" class="date-pill ${d.weekend ? 'is-weekend' : ''} ${state.selectedDate === d.id ? 'is-active' : ''}" data-date="${d.id}" role="tab" aria-selected="${state.selectedDate === d.id}">
        <span class="date-pill__day tnum">${d.day}</span>
        <span class="date-pill__wk">${d.wk}</span>
      </button>
    `).join('');
    wrap.querySelectorAll('.date-pill').forEach((btn) => {
      btn.addEventListener('click', () => { state.selectedDate = btn.dataset.date; renderDateStrip(); renderEvents(); });
    });
  }

  function populateVenueDropdown() {
    const sel = document.getElementById('venueFilter');
    [...new Set(EVENTS.map((e) => e.venue))].forEach((v) => {
      const opt = document.createElement('option'); opt.value = v; opt.textContent = v; sel.appendChild(opt);
    });
    sel.addEventListener('change', () => { state.selectedVenue = sel.value; renderEvents(); });
  }

  document.querySelectorAll('#catTabs .cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.selectedCat = tab.dataset.cat;
      document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
      moveCatSlider();
      renderEvents();
    });
  });

  document.querySelectorAll('[data-jump-cat]').forEach((btn) => btn.addEventListener('click', () => jumpToCategory(btn.dataset.jumpCat)));
  document.getElementById('searchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value.trim().toLowerCase(); renderEvents(); });

  // Render Event Cards with 3D Tilt & Cursor Spotlight
  function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    const filtered = EVENTS.filter((ev) => {
      if (state.selectedDate !== 'all' && ev.dateId !== state.selectedDate) return false;
      if (state.selectedCat !== 'all' && ev.category !== state.selectedCat) return false;
      if (state.selectedVenue !== 'all' && ev.venue !== state.selectedVenue) return false;
      if (state.searchQuery && !`${ev.title} ${ev.venue} ${ev.desc} ${ev.categoryLabel}`.toLowerCase().includes(state.searchQuery)) return false;
      return true;
    });

    document.getElementById('eventsCountLabel').textContent = `Показано: ${filtered.length} из ${EVENTS.length}`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><h3 style="margin:0 0 8px;font-family:var(--font-display);font-size:28px;">На выбранные фильтры событий нет</h3><p style="margin:0 0 18px;color:var(--ink-secondary);font-size:14px;">Попробуйте выбрать «Все даты» или сбросить фильтр.</p><button type="button" class="btn btn--primary" id="btnResetFilters">Показать всю афишу</button></div>`;
      document.getElementById('btnResetFilters').addEventListener('click', () => {
        state.selectedDate = 'all'; state.selectedCat = 'all'; state.selectedVenue = 'all'; state.searchQuery = '';
        document.getElementById('venueFilter').value = 'all'; document.getElementById('searchInput').value = '';
        document.querySelectorAll('#catTabs .cat-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === 'all'));
        moveCatSlider(); renderDateStrip(); renderEvents();
      });
      return;
    }

    grid.innerHTML = filtered.map((ev, idx) => {
      const isVip = ev.category === 'vip';
      const isClubDiscount = ev.priceClub < ev.pricePublic;
      const showClub = state.role === 'member' && isClubDiscount;
      const pillClass = isVip ? 'pill-tag--vip' : ev.category === 'lecture' ? 'pill-tag--lecture' : ev.category === 'excursion' ? 'pill-tag--excursion' : 'pill-tag--club';

      const priceHtml = isVip
        ? `<span class="price-block__label">VIP-подбор от</span><span class="price-block__val tnum" style="color:var(--gold-light);">${fmt(ev.pricePublic)}</span>`
        : showClub
          ? `<span class="price-block__label" style="color:var(--emerald);font-weight:600;">Клубная цена</span><span class="price-block__val tnum">${fmt(ev.priceClub)}<span class="price-block__old">${fmt(ev.pricePublic)}</span></span>`
          : isClubDiscount
            ? `<span class="price-block__label">Обычная / в клубе от ${fmt(ev.priceClub)}</span><span class="price-block__val tnum">${fmt(ev.pricePublic)}</span>`
            : `<span class="price-block__label">Стоимость билета</span><span class="price-block__val tnum">${fmt(ev.pricePublic)}</span>`;

      return `
        <article class="event-card ${isVip ? 'event-card--vip' : ''}" style="animation-delay:${Math.min(idx, 8) * 55}ms;">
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
              <button type="button" class="btn ${isVip ? 'btn--gold' : 'btn--primary'} btn--sm" data-event-open="${ev.id}">Выбрать билет</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-event-open]').forEach((btn) => btn.addEventListener('click', () => openEventModal(btn.dataset.eventOpen)));

    if (!reducedMotion && window.innerWidth > 900) {
      grid.querySelectorAll('.event-card').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty('--cx', `${x}px`);
          card.style.setProperty('--cy', `${y}px`);
          const rx = ((0.5 - y / r.height) * 5).toFixed(2);
          const ry = ((x / r.width - 0.5) * 6).toFixed(2);
          card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
      });
    }
  }

  // Event Configurator Modal
  function openEventModal(eventId) {
    const ev = EVENTS.find((e) => e.id === eventId);
    if (!ev) return;
    state.activeEvent = ev;
    state.config = { tierIndex: 0, qty: 1, mode: 'self', promoApplied: false };
    renderEventModalContent();
    openModal('event');
  }

  const getTierPrice = (ev, tier) => (ev.category === 'vip' || state.role === 'member') ? tier.price : (tier.publicPrice || tier.price);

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
      <div style="display:grid;grid-template-columns:${window.innerWidth <= 720 ? '1fr' : '1fr 1fr'};gap:24px;align-items:start;">
        <div>
          <img src="${ev.image}" alt="${ev.title}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;margin-bottom:14px;" />
          <p style="margin:0 0 14px;font-size:14px;color:var(--ink-secondary);line-height:1.6;">${ev.desc}</p>
          <div style="display:grid;gap:6px;font-size:13px;color:var(--ink-secondary);background:var(--bg-subtle);padding:14px;border-radius:12px;">
            <div><strong>Площадка:</strong> ${ev.venue} (${ev.address})</div>
            <div><strong>Продолжительность:</strong> ${ev.duration}</div>
            <div><strong>Возраст:</strong> ${ev.age} · <strong>Осталось мест:</strong> ${ev.seats}</div>
          </div>
          ${needsClubTip ? `<div style="margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--emerald-soft);color:#11513B;font-size:13px;"><strong>Клубная цена: ${fmt(tier.price)}</strong> вместо ${fmt(tier.publicPrice || ev.pricePublic)}. <button type="button" id="modalQuickJoin" style="background:none;border:0;color:var(--crimson);font-weight:700;text-decoration:underline;padding:0;margin-left:4px;">Открыть клубную цену</button></div>` : ''}
        </div>
        <div class="form-grid">
          <div class="segmented" role="group">
            <button type="button" class="segmented__btn ${cfg.mode === 'self' ? 'is-active' : ''}" data-mode="self">Для себя</button>
            <button type="button" class="segmented__btn ${cfg.mode === 'gift' ? 'is-active' : ''}" data-mode="gift">В подарок</button>
          </div>
          ${cfg.mode === 'gift' ? `<div style="font-size:12px;color:var(--crimson);background:var(--crimson-soft);padding:8px 12px;border-radius:10px;">Оформим именной подарочный сертификат без указания цены.</div>` : ''}
          <div>
            <div style="font-size:13px;font-weight:600;margin-bottom:8px;">Категория мест</div>
            <div class="tier-options">
              ${ev.tiers.map((t, idx) => `<button type="button" class="tier-opt ${cfg.tierIndex === idx ? 'is-selected' : ''}" data-tier="${idx}"><span style="font-size:13px;font-weight:600;text-align:left;">${t.name}</span><strong class="tnum" style="font-size:14px;white-space:nowrap;margin-left:10px;">${fmt(getTierPrice(ev, t))}</strong></button>`).join('')}
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:13px;font-weight:600;">Количество билетов</span>
            <div class="stepper"><button type="button" id="qtyMinus">−</button><span class="tnum">${cfg.qty}</span><button type="button" id="qtyPlus">+</button></div>
          </div>
          <div class="promo-row">
            <input type="text" id="promoInput" placeholder="Промокод (GURU10)" value="${cfg.promoApplied ? 'GURU10' : ''}" style="padding:9px 12px;border-radius:10px;border:1px solid var(--border-strong);font-size:13px;" />
            <button type="button" class="btn btn--outline btn--sm" id="btnApplyPromo">${cfg.promoApplied ? 'Применён' : 'Применить'}</button>
          </div>
          <div class="summary-box">
            <div class="summary-line"><span>Билеты (${cfg.qty} шт.)</span><span class="tnum">${fmt(subtotal)}</span></div>
            ${discount ? `<div class="summary-line" style="color:var(--emerald);"><span>Скидка GURU10</span><span class="tnum">−${fmt(discount)}</span></div>` : ''}
            <div class="summary-line summary-line--total"><span>Итого</span><span class="tnum">${fmt(total)}</span></div>
          </div>
          <div style="display:grid;gap:8px;">
            <button type="button" class="btn btn--primary btn--lg" id="btnBuyNow" style="width:100%;">Перейти к оформлению</button>
            <button type="button" class="btn btn--outline" id="btnAddToCart" style="width:100%;">Добавить в корзину</button>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { state.config.mode = b.dataset.mode; renderEventModalContent(); }));
    document.querySelectorAll('[data-tier]').forEach((b) => b.addEventListener('click', () => { state.config.tierIndex = Number(b.dataset.tier); renderEventModalContent(); }));
    document.getElementById('qtyMinus').addEventListener('click', () => { if (state.config.qty > 1) { state.config.qty -= 1; renderEventModalContent(); } });
    document.getElementById('qtyPlus').addEventListener('click', () => { if (state.config.qty < Math.min(6, ev.seats)) { state.config.qty += 1; renderEventModalContent(); } });
    document.getElementById('btnApplyPromo').addEventListener('click', () => {
      if (document.getElementById('promoInput').value.trim().toUpperCase() === 'GURU10') { state.config.promoApplied = true; showToast('Промокод GURU10 применён (−10%)'); renderEventModalContent(); }
      else showToast('Попробуйте демо-промокод GURU10');
    });
    const qj = document.getElementById('modalQuickJoin');
    if (qj) qj.addEventListener('click', () => openModal('register'));

    const pushToCart = () => {
      state.cart.push({ uid: Date.now() + Math.random(), eventId: ev.id, title: ev.title, dateLabel: ev.dateLabel, venue: ev.venue, tierName: tier.name, mode: cfg.mode, qty: cfg.qty, total });
      updateCartBadge();
    };
    document.getElementById('btnAddToCart').addEventListener('click', () => { pushToCart(); closeAllModals(); showToast('Билеты добавлены в корзину'); });
    document.getElementById('btnBuyNow').addEventListener('click', () => { pushToCart(); openCartModal(); });
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const count = state.cart.reduce((acc, i) => acc + i.qty, 0);
    badge.textContent = count;
    badge.classList.toggle('is-empty', count === 0);
    badge.classList.remove('is-bump'); void badge.offsetWidth; badge.classList.add('is-bump');
  }

  function openCartModal() { renderCartModal(); openModal('cart'); }

  function renderCartModal() {
    const body = document.getElementById('cartModalBody');
    if (!state.cart.length) {
      body.innerHTML = `<div style="text-align:center;padding:28px 10px;"><p style="font-size:15px;color:var(--ink-secondary);margin:0 0 18px;">Корзина пока пуста.</p><button type="button" class="btn btn--primary" id="emptyCartGo">Перейти к афише</button></div>`;
      document.getElementById('emptyCartGo').addEventListener('click', () => { closeAllModals(); document.getElementById('afisha').scrollIntoView({ behavior: 'smooth' }); });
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
                <button type="button" data-remove-cart="${idx}" style="background:none;border:0;color:var(--crimson);font-size:12px;padding:4px 0;font-weight:600;">Удалить</button>
              </div>
            </div>
          `).join('')}
        </div>
        <form id="checkoutForm" class="form-grid">
          <div class="form-row-2">
            <div class="field"><label for="chkName">ФИО получателя *</label><input id="chkName" type="text" required value="${state.user.name}" /></div>
            <div class="field"><label for="chkPhone">Телефон *</label><input id="chkPhone" type="tel" required value="${state.user.phone}" /></div>
          </div>
          <div class="field"><label for="chkEmail">E-mail для билета *</label><input id="chkEmail" type="email" required value="${state.user.email}" /></div>
          <div>
            <div style="font-size:13px;font-weight:600;margin-bottom:8px;">Способ оплаты (демо Robokassa)</div>
            <div class="pay-methods">
              <button type="button" class="pay-method ${state.payMethod === 'sbp' ? 'is-selected' : ''}" data-pay="sbp">СБП · QR-код</button>
              <button type="button" class="pay-method ${state.payMethod === 'card' ? 'is-selected' : ''}" data-pay="card">Банковская карта</button>
              <button type="button" class="pay-method ${state.payMethod === 'split' ? 'is-selected' : ''}" data-pay="split">Яндекс Сплит</button>
            </div>
          </div>
          <div class="summary-box">
            <div class="summary-line"><span>Резерв билетов</span><strong>25 минут</strong></div>
            <div class="summary-line summary-line--total"><span>К оплате (демо)</span><span class="tnum">${fmt(grandTotal)}</span></div>
          </div>
          <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">Оформить демо-заказ (без списания)</button>
        </form>
      </div>
    `;
    body.querySelectorAll('[data-remove-cart]').forEach((b) => b.addEventListener('click', () => { state.cart.splice(Number(b.dataset.removeCart), 1); updateCartBadge(); renderCartModal(); }));
    body.querySelectorAll('[data-pay]').forEach((b) => b.addEventListener('click', () => { state.payMethod = b.dataset.pay; renderCartModal(); }));
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = 'KG-' + Math.floor(25000 + Math.random() * 4999);
      const email = document.getElementById('chkEmail').value.trim();
      const firstTitle = state.cart[0].title + (state.cart.length > 1 ? ` и ещё ${state.cart.length - 1}` : '');
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      state.orders.unshift({ id: orderId, date: '01.12.2026', title: firstTitle, qty: totalQty, total: grandTotal, status: 'Демо-оплата подтверждена' });
      state.cart = []; updateCartBadge();
      body.innerHTML = `
        <div style="text-align:center;padding:8px 0;">
          <div style="width:54px;height:54px;border-radius:50%;background:var(--emerald-soft);color:var(--emerald);display:grid;place-items:center;margin:0 auto 14px;"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg></div>
          <h4 style="font-family:var(--font-display);font-size:30px;margin:0 0 6px;">Заказ ${orderId} оформлен!</h4>
          <p style="font-size:14px;color:var(--ink-secondary);margin:0;">Демонстрационный режим — реальное списание не производилось. Билет сформирован для <strong>${email}</strong>.</p>
          <div class="tear-ticket" id="tearTicketBox">
            <div class="tear-ticket__main">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:var(--crimson);font-weight:700;margin-bottom:6px;">Электронный билет · КультГуру</div>
              <div style="font-family:var(--font-display);font-size:24px;font-weight:700;line-height:1.1;margin-bottom:6px;">${firstTitle}</div>
              <div style="font-size:13px;color:var(--ink-secondary);">Билетов: ${totalQty} · Сумма: <strong class="tnum">${fmt(grandTotal)}</strong></div>
            </div>
            <div class="tear-ticket__stub">
              <span style="font-size:10px;letter-spacing:0.12em;text-transform:uppercase;opacity:0.85;">КОНТРОЛЬ</span>
              <strong class="tnum" style="font-size:15px;">${orderId}</strong>
              <span style="font-size:10px;opacity:0.8;">ОПЛАЧЕНО ✓</span>
            </div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn--primary" id="btnGoCabinetAfterOrder">Открыть в Личном кабинете</button>
            <button type="button" class="btn btn--outline" data-close-modal>Вернуться к афише</button>
          </div>
        </div>
      `;
      const tearBox = document.getElementById('tearTicketBox');
      if (tearBox && !reducedMotion) {
        setTimeout(() => {
          tearBox.classList.add('is-torn');
          for (let i = 0; i < 14; i++) {
            const sp = document.createElement('span');
            sp.className = 'tear-spark';
            sp.style.right = '128px';
            sp.style.top = `${15 + Math.random() * 70}%`;
            sp.style.setProperty('--sx', `${(Math.random() - 0.3) * 90}px`);
            sp.style.setProperty('--sy', `${(Math.random() - 0.5) * 90}px`);
            tearBox.appendChild(sp);
            setTimeout(() => sp.remove(), 950);
          }
        }, 380);
      }
      body.querySelector('[data-close-modal]').addEventListener('click', closeAllModals);
      document.getElementById('btnGoCabinetAfterOrder').addEventListener('click', () => { setRole('member', true); openAccountModal(); });
    });
  }

  function openAccountModal() {
    const body = document.getElementById('accountModalBody');
    if (state.role === 'guest') {
      body.innerHTML = `
        <form id="loginForm" class="form-grid">
          <p style="margin:0;font-size:14px;color:var(--ink-secondary);">Войдите по номеру телефона (в прототипе подойдёт любой номер).</p>
          <div class="field"><label for="loginPhone">Номер телефона</label><input id="loginPhone" type="tel" required value="+7 (911) 230-02-25" /></div>
          <div class="field"><label for="loginPass">Пароль</label><input id="loginPass" type="password" required value="••••••••" /></div>
          <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">Войти в личный кабинет</button>
          <div style="text-align:center;font-size:13px;color:var(--ink-secondary);">Нет аккаунта? <button type="button" id="switchToReg" style="background:none;border:0;color:var(--crimson);font-weight:700;text-decoration:underline;">Вступить в клуб</button></div>
        </form>
      `;
      document.getElementById('loginForm').addEventListener('submit', (e) => { e.preventDefault(); state.user.phone = document.getElementById('loginPhone').value.trim(); setRole('member', true); openAccountModal(); showToast('Добро пожаловать в Личный кабинет!'); });
      document.getElementById('switchToReg').addEventListener('click', () => openModal('register'));
    } else {
      body.innerHTML = `
        <div class="form-grid" style="gap:18px;">
          <div style="padding:16px;border-radius:14px;background:var(--emerald-soft);color:#11513B;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div style="font-size:12px;font-weight:700;text-transform:uppercase;">Активный участник клуба</div>
              <div style="font-size:17px;font-weight:700;margin-top:2px;">${state.user.name}</div>
              <div style="font-size:13px;opacity:0.85;">${state.user.phone} · Льгота: ${state.user.benefit}</div>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="btnLogout">Выйти</button>
          </div>
          <div>
            <h4 style="margin:0 0 10px;font-size:15px;">Мои билеты и купоны (${state.orders.length})</h4>
            <div style="display:grid;gap:8px;">
              ${state.orders.map((o) => `<div style="padding:12px 14px;border:1px solid var(--border-hairline);border-radius:12px;background:var(--bg-canvas);display:flex;justify-content:space-between;gap:10px;align-items:center;"><div><div style="font-weight:600;font-size:14px;">${o.title}</div><div style="font-size:12px;color:var(--ink-muted);">${o.id} · ${o.date} · ${o.qty} шт.</div></div><div style="text-align:right;"><div class="tnum" style="font-weight:700;font-size:14px;">${fmt(o.total)}</div><div style="font-size:11px;color:var(--emerald);font-weight:600;">${o.status}</div></div></div>`).join('')}
            </div>
          </div>
        </div>
      `;
      document.getElementById('btnLogout').addEventListener('click', () => { setRole('guest'); closeAllModals(); });
    }
    openModal('account');
  }

  function renderVenues() {
    const grid = document.getElementById('venuesGrid');
    grid.innerHTML = VENUES_25.map((v) => `<button type="button" class="venue-chip" data-venue-name="${v.name}" data-venue-addr="${v.addr}"><span class="venue-chip__name">${v.name}</span><span class="venue-chip__addr">${v.addr}</span></button>`).join('');
    grid.querySelectorAll('.venue-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.venueName;
        const addr = btn.dataset.venueAddr;
        document.getElementById('infoModalTitle').textContent = name;
        document.getElementById('infoModalBody').innerHTML = `
          <p style="margin:0 0 12px;font-size:14px;color:var(--ink-secondary);"><strong>Адрес:</strong> Санкт-Петербург, ${addr}</p>
          <p style="margin:0 0 18px;font-size:14px;color:var(--ink-secondary);line-height:1.6;">Квоты и билеты площадки публикуются в общей афише и Telegram-канале <strong>@rsdbonus</strong> — без ошибок 404.</p>
          <form id="venueAlertForm" class="form-grid">
            <div class="field"><label for="vaContact">Подписаться на новые квоты в «${name}»</label><input id="vaContact" type="text" required placeholder="Ваш Telegram или телефон" /></div>
            <button type="submit" class="btn btn--primary" style="width:100%;">Подписаться на квоты</button>
          </form>
        `;
        document.getElementById('venueAlertForm').addEventListener('submit', (e) => { e.preventDefault(); closeAllModals(); showToast(`Подписка на «${name}» оформлена (демо)`); });
        openModal('info');
      });
    });
  }

  function renderFaq() {
    const list = document.getElementById('faqList');
    list.innerHTML = FAQS.map((f, idx) => `<div class="faq-item ${idx === 0 ? 'is-open' : ''}"><button type="button" class="faq-q" aria-expanded="${idx === 0}"><span>${f.q}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg></button><div class="faq-a">${f.a}</div></div>`).join('');
    list.querySelectorAll('.faq-q').forEach((btn) => btn.addEventListener('click', () => { const item = btn.closest('.faq-item'); btn.setAttribute('aria-expanded', item.classList.toggle('is-open')); }));
  }

  // Forms & Global Triggers
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.phone = document.getElementById('regPhone').value.trim();
    state.user.name = document.getElementById('regName').value.trim();
    state.user.email = document.getElementById('regEmail').value.trim();
    const checked = document.querySelector('input[name="benefit"]:checked');
    if (checked) state.user.benefit = checked.value;
    setRole('member', true); closeAllModals(); showToast(`Вы в клубе (${state.user.benefit}) — льготные цены открыты`);
  });

  document.getElementById('vipForm').addEventListener('submit', (e) => { e.preventDefault(); closeAllModals(); showToast(`VIP-заявка на «${document.getElementById('vipTheater').value}» отправлена (демо)`); e.target.reset(); });
  document.getElementById('supportForm').addEventListener('submit', (e) => { e.preventDefault(); closeAllModals(); showToast('Обращение отправлено (демо)'); e.target.reset(); });

  document.querySelectorAll('[data-open-modal]').forEach((btn) => btn.addEventListener('click', () => { btn.dataset.openModal === 'account' ? openAccountModal() : openModal(btn.dataset.openModal); }));
  document.querySelectorAll('[data-event-open]').forEach((btn) => btn.addEventListener('click', () => openEventModal(btn.dataset.eventOpen)));
  document.getElementById('btnAccount').addEventListener('click', openAccountModal);
  document.getElementById('btnCart').addEventListener('click', openCartModal);

  document.querySelectorAll('[data-open-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOferta = btn.dataset.openDoc === 'oferta';
      document.getElementById('infoModalTitle').textContent = isOferta ? 'Публичная оферта' : 'Политика конфиденциальности';
      document.getElementById('infoModalBody').innerHTML = isOferta
        ? `<p style="font-size:14px;color:var(--ink-secondary);line-height:1.65;">Договор оказания информационно-консультативных услуг. Исполнитель: <strong>ИП Шалякина Анна Евгеньевна</strong> (ИНН 782000473804, ОГРНИП 323784700344140), г. Санкт-Петербург, при поддержке Фонда «Сфера будущего».</p>`
        : `<p style="font-size:14px;color:var(--ink-secondary);line-height:1.65;">Персональные данные обрабатываются строго для оформления билетов, купонов и уведомлений о репертуаре в соответствии с 152-ФЗ.</p>`;
      openModal('info');
    });
  });

  document.getElementById('btnMobileMenu').addEventListener('click', () => {
    document.getElementById('infoModalTitle').textContent = 'Навигация';
    document.getElementById('infoModalBody').innerHTML = `
      <div class="form-grid" style="gap:10px;">
        <a href="#hall" class="btn btn--outline" data-mob-link>Интерактивный зал</a>
        <a href="#afisha" class="btn btn--outline" data-mob-link>Афиша событий</a>
        <a href="#ticket-studio" class="btn btn--outline" data-mob-link>Живой билет и калькулятор</a>
        <a href="#vip-ballet" class="btn btn--dark" data-mob-link>Балет VIP 50 000+</a>
        <a href="#theaters" class="btn btn--outline" data-mob-link>25 театров СПб</a>
        <button type="button" class="btn btn--primary" id="mobRoleToggle">${state.role === 'guest' ? 'Включить вид «Участник клуба»' : 'Переключить на «Гость»'}</button>
        <a href="tel:88005119727" class="btn btn--ghost tnum">8 800 511-97-27</a>
      </div>
    `;
    document.querySelectorAll('[data-mob-link]').forEach((a) => a.addEventListener('click', closeAllModals));
    document.getElementById('mobRoleToggle').addEventListener('click', () => { setRole(state.role === 'guest' ? 'member' : 'guest'); closeAllModals(); });
    openModal('info');
  });

  // Scroll Reveal
  const revealPassed = () => {
    const vh = window.innerHeight || 800;
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      if (el.getBoundingClientRect().top < vh + 100) el.classList.add('is-revealed');
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); io.unobserve(entry.target); } });
  }, { threshold: 0.04 });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

  // VIP Stage: click to pause/resume seamless ballerina pirouette + golden dust motes
  function initVipStageFx() {
    const media = document.getElementById('vipStageMedia');
    const video = document.getElementById('vipBalletVideo');
    if (video) {
      video.play().catch(() => {});
    }
    if (media && video) {
      media.addEventListener('click', () => {
        if (video.paused) {
          video.play().catch(() => {});
          showToast('Балерина снова кружится');
        } else {
          video.pause();
          showToast('Видео на паузе');
        }
      });
    }
    const canvas = document.getElementById('vipDustCanvas');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.round(r.width));
      h = canvas.height = Math.max(1, Math.round(r.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.1,
      vx: -0.00018 - Math.random() * 0.00025,
      vy: 0.00014 + Math.random() * 0.00028,
      a: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < -0.05) m.x = 1.05;
        if (m.y > 1.05) m.y = -0.05;
        const flicker = 0.65 + 0.35 * Math.sin(t * 0.002 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 208, 148, ${(m.a * flicker).toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  // Mobile Fullscreen Theater Stories Hero + Liquid Glass Dock
  function initMobileStories() {
    const root = document.getElementById('mobStories');
    const mobDockCart = document.getElementById('mobDockCart');
    if (mobDockCart) mobDockCart.addEventListener('click', openCartModal);
    if (!root) return;

    const mobVid = document.getElementById('mobHeroVideo');
    if (mobVid) mobVid.play().catch(() => {});

    const stories = [
      {
        pill: 'Балет VIP · Мариинский и Михайловский',
        title: 'Императорские ложи и <em>живой балет</em>',
        desc: 'Партер 1–4 ряд и бенуар-ложи на аншлаговые премьеры с персональным консьержем.',
        cta: 'Выбрать VIP-места',
        action: () => openEventModal('ev-mariinsky-swan'),
      },
      {
        pill: 'Клуб КультГуру · 25 театров СПб',
        title: 'Театр Петербурга <em>от 30 ₽</em>',
        desc: 'Льготные билеты и электронные купоны со скидкой до 80% для участников социальной программы.',
        cta: 'Открыть афишу',
        action: () => jumpToCategory('club'),
      },
      {
        pill: 'Авторский лекторий · «Пролог»',
        title: 'Встречи с <em>артистами балета</em>',
        desc: 'Камерные лекции-беседы перед спектаклем с Александром Сергеевым и цикл по истории балета.',
        cta: 'Смотреть лекции',
        action: () => jumpToCategory('lecture'),
      },
    ];

    const slides = root.querySelectorAll('[data-ms-slide]');
    const fills = root.querySelectorAll('[data-ms-fill]');
    const content = document.getElementById('msContent');
    const primaryBtn = document.getElementById('msPrimaryBtn');
    let cur = 0;
    let startTs = performance.now();
    const DUR = 5600;

    function showStory(next) {
      cur = (next + stories.length) % stories.length;
      startTs = performance.now();
      slides.forEach((s, i) => s.classList.toggle('is-active', i === cur));
      fills.forEach((f, i) => { f.style.width = i < cur ? '100%' : '0%'; });
      content.classList.add('is-switching');
      setTimeout(() => {
        const st = stories[cur];
        document.getElementById('msPill').textContent = st.pill;
        document.getElementById('msTitle').innerHTML = st.title;
        document.getElementById('msDesc').textContent = st.desc;
        primaryBtn.textContent = st.cta;
        document.getElementById('msCounter').textContent = `${cur + 1} / ${stories.length}`;
        content.classList.remove('is-switching');
      }, 160);
    }

    primaryBtn.addEventListener('click', () => stories[cur].action());
    document.getElementById('msTapPrev').addEventListener('click', () => showStory(cur - 1));
    document.getElementById('msTapNext').addEventListener('click', () => showStory(cur + 1));

    let sx = 0;
    root.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) showStory(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });

    const tick = (now) => {
      if (window.innerWidth <= 720 && !reducedMotion) {
        const p = Math.min(1, (now - startTs) / DUR);
        if (fills[cur]) fills[cur].style.width = `${(p * 100).toFixed(1)}%`;
        if (p >= 1) showStory(cur + 1);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Boot
  renderHallDetail();
  renderDateStrip();
  populateVenueDropdown();
  renderEvents();
  renderLiveTicket(false);
  renderVenues();
  renderFaq();
  updateCartBadge();
  setTimeout(moveCatSlider, 60);
  revealPassed();
  initEntrance();
  initVipStageFx();
  initMobileStories();
})();
