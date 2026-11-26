import type { EventInput } from "../services/events.service";

export function parseId(value: unknown): number | undefined {
  if (typeof value !== "string" || !/^\d+$/.test(value)) return;

  const id = Number(value);
  if (Number.isSafeInteger(id) && id > 0) return id;
}

export function parseIds(value: unknown): number[] | undefined {
  const values = Array.isArray(value) ? value : [value];
  const ids = values.map(parseId);
  if (ids.every((id) => id !== undefined)) return ids;
}

export function validateEvent(body: unknown): EventInput | string {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Invalid request body";
  }

  const { title, date, capacity } = body as Record<string, unknown>;
  if (typeof title !== "string" || !title.trim()) {
    return "Missing or invalid 'title' field";
  }
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return "Expected a valid 'date' in YYYY-MM-DD format";
  }
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) {
    return "Expected a valid 'date' in YYYY-MM-DD format";
  }
  if (typeof capacity !== "number" || !Number.isSafeInteger(capacity) || capacity < 0) {
    return "Expected a non-negative integer 'capacity'";
  }
  return { title, date, capacity };
}
