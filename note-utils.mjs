export function normalizeNotes(value, now = new Date().toISOString()) {
  if (!Array.isArray(value)) return [];

  const fallbackDate = toValidIsoDate(now, new Date().toISOString());

  return value
    .map((note, index) => {
      if (!note || typeof note !== "object" || Array.isArray(note)) return null;

      if (typeof note.text !== "string") return null;
      const text = note.text;
      const createdAt = toValidIsoDate(note.createdAt ?? note.date, fallbackDate);
      const id = typeof note.id === "string" && note.id.trim()
        ? note.id
        : `restored-${index}-${fallbackDate}`;

      return { id, createdAt, text };
    })
    .filter(Boolean);
}

export function toValidIsoDate(value, fallback = new Date().toISOString()) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallback : date.toISOString();
}

export function createNoteRecord(timestamp = new Date().toISOString(), random = Math.random()) {
  const date = toValidIsoDate(timestamp);
  const suffix = Number.isFinite(random)
    ? Math.max(0, Math.min(0.9999999999999999, random)).toString(36).slice(2)
    : "note";

  return {
    id: `${Date.parse(date)}-${suffix}`,
    createdAt: date,
    text: "",
  };
}
