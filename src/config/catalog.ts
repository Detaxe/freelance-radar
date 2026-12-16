import type {
  Currency,
  MonitoringInterval,
  OpportunityCategory,
  OpportunityStatus,
  ScanStatus,
  SourceActivity,
  SourceType,
} from "@/types/domain";

export const HIGH_RELEVANCE_SCORE = 75;

export const opportunityStatusLabels: Record<OpportunityStatus, string> = {
  new: "Новый",
  reviewing: "Смотрю",
  shortlisted: "В коротком списке",
  contacted: "Написал",
  won: "В работе",
  dismissed: "Не беру",
  archived: "Архив",
};

export const opportunityCategoryLabels: Record<OpportunityCategory, string> = {
  website: "Сайт",
  ecommerce: "Интернет-магазин",
  web_app: "Веб-приложение",
  react_next: "React / Next.js",
  opencart: "OpenCart",
  cms: "CMS",
  landing: "Лендинг",
  automation: "Автоматизация",
  ui_ux: "Интерфейс",
};

export const sourceTypeLabels: Record<SourceType, string> = {
  rss: "RSS",
  html: "HTML-страница",
  job_board: "Доска заказов",
  forum: "Форум",
};

export const sourceActivityLabels: Record<SourceActivity, string> = {
  active: "Активен",
  paused: "Пауза",
  failing: "Сбой",
};

export const scanStatusLabels: Record<ScanStatus, string> = {
  running: "Идёт",
  succeeded: "Завершена",
  failed: "Сбой",
};

export const currencyLabels: Record<Currency, string> = {
  RUB: "RUB, ₽",
  USD: "USD, $",
  EUR: "EUR, €",
};

export const monitoringIntervalLabels: Record<MonitoringInterval, string> = {
  15: "Каждые 15 минут",
  30: "Каждые 30 минут",
  60: "Каждый час",
  180: "Каждые 3 часа",
  1440: "Раз в сутки",
};
