"use client";

import { useSyncExternalStore } from "react";

const densityKey = "fr.density";
const reasonKey = "fr.showReason";

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readDensity(): "comfortable" | "compact" {
  return localStorage.getItem(densityKey) === "compact" ? "compact" : "comfortable";
}

function readReason(): boolean {
  return localStorage.getItem(reasonKey) !== "0";
}

export function InterfaceSettings() {
  const density = useSyncExternalStore(subscribe, readDensity, () => "comfortable" as const);
  const showReason = useSyncExternalStore(subscribe, readReason, () => true);

  function applyDensity(next: "comfortable" | "compact") {
    localStorage.setItem(densityKey, next);
    if (next === "compact") document.documentElement.dataset.density = "compact";
    else delete document.documentElement.dataset.density;
    emit();
  }

  function applyReason(next: boolean) {
    localStorage.setItem(reasonKey, next ? "1" : "0");
    if (next) delete document.documentElement.dataset.reason;
    else document.documentElement.dataset.reason = "hidden";
    emit();
  }

  return (
    <fieldset className="choice-set">
      <legend>Плотность</legend>
      <p className="hint">Хранится в этом браузере и не записывается в базу.</p>
      <label className="check">
        <input
          type="radio"
          name="density"
          checked={density === "comfortable"}
          onChange={() => applyDensity("comfortable")}
        />
        Обычная
      </label>
      <label className="check">
        <input
          type="radio"
          name="density"
          checked={density === "compact"}
          onChange={() => applyDensity("compact")}
        />
        Компактная
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={showReason}
          onChange={(event) => applyReason(event.target.checked)}
        />
        Показывать причину оценки в списках
      </label>
    </fieldset>
  );
}
