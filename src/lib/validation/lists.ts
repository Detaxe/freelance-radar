export function splitList(value: string, separator: "comma" | "line"): string[] {
  const parts = separator === "comma" ? value.split(",") : value.split(/\r?\n/);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of parts) {
    const item = part.trim();
    const key = item.toLocaleLowerCase("ru");
    if (!item || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
