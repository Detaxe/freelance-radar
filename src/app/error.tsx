"use client";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const detail =
    process.env.NODE_ENV === "development"
      ? error.message
      : "Повторите открытие раздела. Если база подключена, проверьте DATABASE_URL и доступность Neon.";

  return (
    <div className="page">
      <h1>Раздел не открылся</h1>
      <p role="alert">{detail}</p>
      <button type="button" className="menu-trigger" onClick={reset}>
        Повторить
      </button>
    </div>
  );
}
