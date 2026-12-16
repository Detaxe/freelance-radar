import type {
  Opportunity,
  ReadyWorkspace,
  ScanRun,
  SearchRule,
  Source,
  UserProfile,
} from "@/types/domain";

const sources = {
  feed: "6f1c0a1e-1111-4c3d-8e4f-000000000001",
  sites: "6f1c0a1e-1111-4c3d-8e4f-000000000002",
  board: "6f1c0a1e-1111-4c3d-8e4f-000000000003",
  forum: "6f1c0a1e-1111-4c3d-8e4f-000000000004",
  shops: "6f1c0a1e-1111-4c3d-8e4f-000000000005",
} as const;

const demoSources: Source[] = [
  {
    id: sources.feed,
    name: "Публичная RSS-лента заказов",
    type: "rss",
    url: "https://example.com/feeds/orders",
    activity: "active",
    lastCheckedAt: "2026-12-16T14:10:00.000Z",
    listingsFound: 18,
    notes: null,
  },
  {
    id: sources.sites,
    name: "Каталог заявок на сайты",
    type: "html",
    url: "https://example.com/boards/sites",
    activity: "active",
    lastCheckedAt: "2026-12-16T13:40:00.000Z",
    listingsFound: 11,
    notes: null,
  },
  {
    id: sources.board,
    name: "Доска веб-разработки",
    type: "job_board",
    url: "https://example.com/jobs/web",
    activity: "active",
    lastCheckedAt: "2026-12-16T11:05:00.000Z",
    listingsFound: 7,
    notes: null,
  },
  {
    id: sources.forum,
    name: "Форум заказчиков",
    type: "forum",
    url: "https://example.com/forum/clients",
    activity: "paused",
    lastCheckedAt: "2026-12-12T09:00:00.000Z",
    listingsFound: 4,
    notes: "Источник на паузе в демонстрационных данных.",
  },
  {
    id: sources.shops,
    name: "Лента объявлений магазинов",
    type: "rss",
    url: "https://example.com/feeds/shops",
    activity: "failing",
    lastCheckedAt: "2026-12-16T08:20:00.000Z",
    listingsFound: 0,
    notes: "Демонстрационный статус «сбой». Сборщик в этой версии не запускается.",
  },
];

const sourceById = new Map(demoSources.map((source) => [source.id, source]));

function opportunity(
  input: Omit<Opportunity, "sourceName" | "sourceType"> & { sourceId: string },
): Opportunity {
  const source = sourceById.get(input.sourceId);
  if (!source) {
    throw new Error(`Демонстрационный заказ ссылается на неизвестный источник ${input.sourceId}`);
  }
  return {
    ...input,
    sourceName: source.name,
    sourceType: source.type,
  };
}

const demoOpportunities: Opportunity[] = [
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000001",
    title: "Интернет-магазин запчастей на OpenCart",
    description:
      "Нужен интернет-магазин запчастей: категории, карточка товара, корзина и оформление заказа. Сейчас прайс ведётся в таблице, оплата будет по счёту. Движок в объявлении указан прямо: OpenCart. Дизайн можно спокойный, без отдельной рекламной кампании.\n\nВажно перенести около 400 позиций и сделать фильтр по марке. Интеграцию с маркетплейсами не просят.",
    sourceId: sources.shops,
    originalUrl: "https://example.com/orders/opencart-parts",
    budgetAmount: 180000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-15T07:30:00.000Z",
    discoveredAt: "2026-12-16T13:42:00.000Z",
    technologies: ["OpenCart", "PHP", "MySQL"],
    category: "opencart",
    relevanceScore: 92,
    status: "new",
    scoreReason:
      "В тексте есть OpenCart, каталог и корзина. Это совпадает с магазинами и стеком PHP.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000002",
    title: "Лендинг записи на очный курс",
    description:
      "Нужна одна страница для записи на очный курс: программа, дата, цена и форма с именем и телефоном. Личного кабинета нет. Макет не готов, есть текст и фото аудитории.\n\nСтек не назван. Срок — к набору следующей группы.",
    sourceId: sources.feed,
    originalUrl: "https://example.com/orders/course-landing",
    budgetAmount: 45000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-16T06:15:00.000Z",
    discoveredAt: "2026-12-16T14:05:00.000Z",
    technologies: ["HTML", "CSS"],
    category: "landing",
    relevanceScore: 71,
    status: "new",
    scoreReason:
      "Нужна одна посадочная страница без кабинета. Тема подходит, но стек не назван, а бюджет близок к нижней границе.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000003",
    title: "Кабинет заявок для сервисной компании на Next.js",
    description:
      "Сервисная компания принимает заявки по почте и в мессенджере. Нужен кабинет: список заявок, статус, комментарий мастера и простой отчёт за неделю. В объявлении прямо указаны Next.js, TypeScript и PostgreSQL.\n\nРоли две: диспетчер и мастер. Оплату внутри кабинета делать не нужно.",
    sourceId: sources.board,
    originalUrl: "https://example.com/orders/service-cabinet",
    budgetAmount: 320000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-14T16:00:00.000Z",
    discoveredAt: "2026-12-15T09:20:00.000Z",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    category: "react_next",
    relevanceScore: 96,
    status: "shortlisted",
    scoreReason:
      "Прямо названы Next.js, TypeScript и личный кабинет. Это ближайший тип заказа к специализации.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000004",
    title: "Правки шаблона действующей CMS",
    description:
      "На действующем сайте просят поправить шаблон: кривая шапка на телефоне, форма не уходит, в каталоге услуг съехали картинки. Какая CMS стоит, в тексте не сказано. Доступа к коду пока нет, его обещают после созвона.\n\nЭто точечные правки, не новый сайт.",
    sourceId: sources.forum,
    originalUrl: "https://example.com/orders/cms-fixes",
    budgetAmount: null,
    budgetCurrency: null,
    publishedAt: "2026-12-11T12:00:00.000Z",
    discoveredAt: "2026-12-12T09:10:00.000Z",
    technologies: ["CMS"],
    category: "cms",
    relevanceScore: 54,
    status: "reviewing",
    scoreReason:
      "Тема близкая, но объём — точечные правки чужого шаблона, а CMS не названа.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000005",
    title: "Перенос заявок с почты в таблицу",
    description:
      "Менеджер копирует заявки из почты в таблицу. Нужно забирать письма с вложениями и складывать имя, телефон и текст в одну таблицу, без нового сайта. Рекламу и CRM в объявлении не просят.\n\nПочтовый ящик уже есть. Интерфейс может быть минимальным: статус обработки и список ошибок.",
    sourceId: sources.feed,
    originalUrl: "https://example.com/orders/mail-to-sheet",
    budgetAmount: 90000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-16T08:40:00.000Z",
    discoveredAt: "2026-12-16T14:08:00.000Z",
    technologies: ["автоматизация"],
    category: "automation",
    relevanceScore: 84,
    status: "new",
    scoreReason:
      "Задача — убрать ручной перенос заявок. Это автоматизация процесса, без рекламы и без чужой CRM.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000006",
    title: "Интерфейс личного кабинета без бэкенда",
    description:
      "Нужны экраны личного кабинета: вход, список заказов, карточка и настройки профиля. Бэкенд пишет другая команда, от нас — макет и вёрстка на React по готовой сетке. Figma-файла заказчика нет, структуру экранов описывают текстом.\n\nАнимации не требуются. Важнее понятные состояния пустого списка и ошибки сохранения.",
    sourceId: sources.board,
    originalUrl: "https://example.com/orders/cabinet-ui",
    budgetAmount: 150000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-13T10:00:00.000Z",
    discoveredAt: "2026-12-14T11:30:00.000Z",
    technologies: ["Figma", "React"],
    category: "ui_ux",
    relevanceScore: 88,
    status: "contacted",
    scoreReason:
      "Нужны экраны кабинета и вёрстка на React. Бэкенд остаётся у заказчика, поэтому оценка держится на фронтенде.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000007",
    title: "Сайт мастерской с каталогом услуг, прайсом и формой заявки на замер",
    description:
      "Мастерской нужен сайт: главная, каталог услуг, прайс и форма заявки на замер. Магазина нет. Тексты частично готовы, фотографий мало. Отдельное веб-приложение не требуется.\n\nХотят, чтобы страницу было легко править самим после сдачи, поэтому рассматривают простую CMS.",
    sourceId: sources.sites,
    originalUrl: "https://example.com/orders/workshop-site",
    budgetAmount: 70000,
    budgetCurrency: "RUB",
    publishedAt: "2026-12-15T18:20:00.000Z",
    discoveredAt: "2026-12-16T13:41:00.000Z",
    technologies: ["CMS"],
    category: "website",
    relevanceScore: 78,
    status: "new",
    scoreReason:
      "Нужен сайт компании и каталог услуг. Это базовый тип заказа, без магазина и без отдельного веб-приложения.",
  }),
  opportunity({
    id: "7a2b0c3d-2222-4e5f-9a6b-000000000008",
    title: "Складской контур с упором на учёт",
    description:
      "Нужен складской контур: остатки, приход, расход и обмен с уже стоящей учётной системой. Экранов для клиента почти нет, основная работа — документы и сверка. Веб-интерфейс упоминается как способ показать кладовщику список.\n\nЭто ближе к учёту, чем к сайту или интерфейсу продукта.",
    sourceId: sources.board,
    originalUrl: "https://example.com/orders/warehouse",
    budgetAmount: null,
    budgetCurrency: null,
    publishedAt: "2026-12-10T09:00:00.000Z",
    discoveredAt: "2026-12-11T08:15:00.000Z",
    technologies: ["учёт"],
    category: "web_app",
    relevanceScore: 41,
    status: "dismissed",
    scoreReason:
      "Основная работа — складской учёт и обмен с существующей системой. Интерфейса мало, поэтому заказ ниже порога интереса.",
  }),
];

const demoProfile: UserProfile = {
  id: "8c3d0e4f-3333-4a5b-8c6d-000000000001",
  displayName: "Разработчик",
  specialization: "Сайты, интернет-магазины и веб-приложения",
  technologies: ["Next.js", "React", "TypeScript", "OpenCart", "PHP", "PostgreSQL"],
  skills: [
    "вёрстка",
    "проектирование интерфейсов",
    "каталоги",
    "корзина",
    "формы заявок",
  ],
  experienceSummary:
    "Делаю сайты и небольшие веб-приложения: от структуры страниц до запуска. Магазины веду на OpenCart, кабинеты и лендинги — на React и Next.js. Рекламу, SMM и внедрение CRM не беру.",
  portfolioLinks: [
    {
      label: "Демонстрационная ссылка на кейс",
      url: "https://example.com/portfolio/case",
    },
    {
      label: "Демонстрационный репозиторий",
      url: "https://example.com/portfolio/repo",
    },
  ],
  preferredCategories: [
    "website",
    "ecommerce",
    "web_app",
    "react_next",
    "opencart",
    "cms",
    "landing",
    "automation",
    "ui_ux",
  ],
  updatedAt: "2026-12-16T12:00:00.000Z",
};

const demoRule: SearchRule = {
  id: "9d4e0f50-4444-4b6c-9d7e-000000000001",
  name: "Основное правило",
  keywords: [
    "сайт",
    "интернет-магазин",
    "next.js",
    "react",
    "opencart",
    "лендинг",
    "cms",
    "автоматизация",
    "интерфейс",
  ],
  exclusions: ["smm", "контекстная реклама", "внедрение crm", "набор текста"],
  minBudgetAmount: 30000,
  minBudgetCurrency: "RUB",
  categories: demoProfile.preferredCategories,
  monitoringEnabled: true,
  intervalMinutes: 60,
  isActive: true,
  updatedAt: "2026-12-16T12:00:00.000Z",
};

const demoScanRuns: ScanRun[] = [
  {
    id: "ae5f1061-5555-4c7d-8e8f-000000000001",
    sourceId: sources.feed,
    sourceName: "Публичная RSS-лента заказов",
    startedAt: "2026-12-16T14:08:00.000Z",
    finishedAt: "2026-12-16T14:10:00.000Z",
    status: "succeeded",
    listingsFound: 3,
    errorMessage: null,
  },
  {
    id: "ae5f1061-5555-4c7d-8e8f-000000000002",
    sourceId: sources.sites,
    sourceName: "Каталог заявок на сайты",
    startedAt: "2026-12-16T13:38:00.000Z",
    finishedAt: "2026-12-16T13:40:00.000Z",
    status: "succeeded",
    listingsFound: 1,
    errorMessage: null,
  },
  {
    id: "ae5f1061-5555-4c7d-8e8f-000000000003",
    sourceId: sources.board,
    sourceName: "Доска веб-разработки",
    startedAt: "2026-12-16T11:00:00.000Z",
    finishedAt: "2026-12-16T11:05:00.000Z",
    status: "succeeded",
    listingsFound: 2,
    errorMessage: null,
  },
  {
    id: "ae5f1061-5555-4c7d-8e8f-000000000004",
    sourceId: sources.shops,
    sourceName: "Лента объявлений магазинов",
    startedAt: "2026-12-16T08:15:00.000Z",
    finishedAt: "2026-12-16T08:20:00.000Z",
    status: "failed",
    listingsFound: 0,
    errorMessage:
      "Демонстрация статуса «сбой». Проверка не выполнялась: сборщик ещё не подключён.",
  },
];

export const demoWorkspace: ReadyWorkspace = {
  ok: true,
  origin: "demo",
  profile: demoProfile,
  opportunities: demoOpportunities,
  sources: demoSources,
  scanRuns: demoScanRuns,
  searchRule: demoRule,
};
