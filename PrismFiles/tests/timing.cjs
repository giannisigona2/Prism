// created by prism.macroworks.co.uk
const test = require("node:test");
const assert = require("node:assert/strict");
const { grade, matches, ttml } = require("../src/lookup.cjs");
const sample = () =>
  Array.from({ length: 48 }, (_, i) => ({
    text: "first second",
    start: i * 2,
    slots: [
      { word: "first", start: i * 2, end: i * 2 + 0.4 },
      { word: "second", start: i * 2 + 0.6, end: i * 2 + 1.1 },
    ],
  }));
test("complete words pass through without retiming", () => {
  const rows = sample(),
    copy = structuredClone(rows);
  assert.deepEqual(grade(rows, "fixture", 113.847).rows, copy);
});
test("reject 46 of 48, line-only, and cues beyond the recording", () => {
  const rows = sample();
  rows[20].slots = rows[30].slots = null;
  assert.equal(grade(rows, "fixture", 113.847), null);
  assert.equal(
    grade(
      rows.map(({ text, start }) => ({ text, start })),
      "fixture",
      113.847,
    ),
    null,
  );
  const late = sample();
  late.at(-1).start = 113.98;
  assert.equal(grade(late, "fixture", 113.847), null);
});
test("a different recording or version cannot match on title alone", () => {
  const song = { title: "Winter", artist: "Artist", duration: 120 };
  const exact = {
    trackName: song.title,
    artistName: song.artist,
    duration: 120,
  };
  assert(matches(song, exact));
  for (const diff of [{ duration: 122 }, { artistName: "Other" }, { trackName: "Winter - Nightcore" }])
    assert(!matches(song, { ...exact, ...diff }));
});
test("TTML preserves word boundaries and fractional start times", () => {
  const rows = ttml(
    '<tt xmlns="http://www.w3.org/ns/ttml"><body><p><span begin="1.125s" end="1.5s">first</span> <span begin="2s" end="3s">second</span></p></body></tt>',
  );
  assert.deepEqual(
    rows[0].slots.map((s) => s.start),
    [1.125, 2],
  );
});
// created by prism.macroworks.co.uk
test("Girls Like rejects the reported intro without shifting other recordings", () => {
  const { suitable } = require("../src/lookup.cjs");
  const id = "5BOZ4skcMubA0R6RD4zf64";
  const row = (start) => ({ source: "LRCLIB", rows: [{ start }] });
  assert.equal(suitable(id, row(15.93)), false);
  assert.equal(suitable(id, row(8.47)), true);
  assert.equal(suitable("other", row(15.93)), true);
});

test("matching lines distinguish constant delay from drift without retiming good cues", () => {
  const { alignment } = require("../src/lookup.cjs");
  const native = Array.from({ length: 30 }, (_, i) => ({
    text: "Fixture phrase " + i,
    start: i * 3 + 8,
  }));
  const offset = (fn) => native.map((r, i) => ({ ...r, start: r.start + fn(i) }));
  assert.deepEqual(alignment(native, native), { bad: false, offset: 0 });
  assert.equal(
    alignment(
      native,
      offset(() => 2.25),
    ).offset,
    -2.25,
  );
  assert.equal(
    alignment(
      native,
      offset(() => -1.5),
    ).offset,
    1.5,
  );
  assert.equal(
    alignment(
      native,
      offset((i) => (i < 8 ? 0 : (3 * i) / 10)),
    ).bad,
    true,
  );
  assert.equal(
    alignment(
      native,
      offset((i) => (i === 9 ? 1.5 : 0)),
    ).bad,
    false,
  );
});
