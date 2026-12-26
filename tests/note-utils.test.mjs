import test from "node:test";
import assert from "node:assert/strict";

import {
  createNoteRecord,
  normalizeNotes,
  toValidIsoDate,
} from "../note-utils.mjs";

test("normalizes saved note records and keeps existing IDs and content", () => {
  const notes = normalizeNotes([
    { id: "note-1", createdAt: "2025-01-02T03:04:05.000Z", text: "First" },
    { date: "2024-12-01T00:00:00.000Z", text: "Legacy date field" },
  ], "2026-01-01T00:00:00.000Z");

  assert.deepEqual(notes, [
    { id: "note-1", createdAt: "2025-01-02T03:04:05.000Z", text: "First" },
    {
      id: "restored-1-2026-01-01T00:00:00.000Z",
      createdAt: "2024-12-01T00:00:00.000Z",
      text: "Legacy date field",
    },
  ]);
});

test("drops invalid note records and tolerates unexpected storage shapes", () => {
  assert.deepEqual(
    normalizeNotes([null, 3, [], {}, { text: 10 }, "bad"], "2026-01-01T00:00:00.000Z"),
    []
  );
  assert.deepEqual(normalizeNotes(null), []);
  assert.deepEqual(normalizeNotes({ notes: [] }), []);
});

test("recovers invalid or missing timestamps with a supplied fallback", () => {
  assert.equal(
    toValidIsoDate("not a date", "2026-01-01T00:00:00.000Z"),
    "2026-01-01T00:00:00.000Z"
  );
  assert.equal(
    toValidIsoDate("2025-03-04T05:06:07Z"),
    "2025-03-04T05:06:07.000Z"
  );

  const notes = normalizeNotes([
    { id: "invalid-date", text: "Keep me", createdAt: "invalid" },
    { id: "missing-date", text: "Also keep me" },
  ], "2026-02-03T04:05:06.000Z");

  assert.deepEqual(notes.map((note) => note.createdAt), [
    "2026-02-03T04:05:06.000Z",
    "2026-02-03T04:05:06.000Z",
  ]);
});

test("creates a fresh empty note with deterministic ID inputs", () => {
  assert.deepEqual(
    createNoteRecord("2026-02-03T04:05:06.000Z", 0.5),
    {
      id: "1770091506000-i",
      createdAt: "2026-02-03T04:05:06.000Z",
      text: "",
    }
  );
});
