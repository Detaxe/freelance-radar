export const navigation = [
  { href: "/", label: "Обзор" },
  { href: "/opportunities", label: "Заказы" },
  { href: "/sources", label: "Источники" },
  { href: "/profile", label: "Профиль" },
  { href: "/settings", label: "Настройки" },
] as const;

export type NavHref = (typeof navigation)[number]["href"];
