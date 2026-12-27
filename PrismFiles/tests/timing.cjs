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

// created by prism.macroworks.co.uk
const { alignment, matchStarts, retime, selectTimings } = require("../src/lookup.cjs");
const script = require("node:fs").readFileSync(require.resolve("../src/Prism.js"), "utf8");
const section = (a, b) => script.slice(script.indexOf(a), script.indexOf(b, script.indexOf(a)));
function phrase(start, offsets = [0, 0.21, 0.36, 0.63, 1.02]) {
  const words = ["Alpha", "beta", "gamma", "delta", "epsilon"];
  const slots = offsets.map((t, j) => ({
    word: words[j],
    j,
    start: start + t,
    end: start + (offsets[j + 1] ?? t + 0.22),
  }));
  return { text: words.join(" "), start, slots, end: slots.at(-1).end };
}
const guide = Array.from({ length: 18 }, (_, i) => phrase(5 + 4 * i));
const clean = guide.map(({ text, start }) => ({ text, start }));
test("match repeated hooks across omitted lines and merged phrases", () => {
  const words = guide.filter((_, i) => i !== 7);
  const native = guide.flatMap((r) => [
    { text: "Alpha beta", start: r.start },
    { text: "gamma delta epsilon", start: r.slots[2].start },
  ]);
  const pairs = matchStarts(native, words);
  assert.equal(pairs.length, 34);
  assert(pairs.every((x) => x.delta === 0));
  assert.equal(alignment(clean, words).bad, false);
});
test("repair subsecond offsets and gradual drift in every word without mutating the source", () => {
  const rows = guide.map((r, i) => phrase(r.start + 0.26 + i * 0.064));
  const before = structuredClone(rows);
  const adjusted = retime(rows, alignment(clean, rows));
  assert.deepEqual(before, rows);
  for (const [i, row] of adjusted.entries()) {
    for (const [j, w] of row.slots.entries()) {
      assert(Math.abs(w.start - guide[i].slots[j].start) < 0.055);
      assert(w.end > w.start);
    }
  }
  const flat = guide.map((r) => phrase(r.start + 0.2));
  assert(Math.abs(alignment(clean, flat).offset + 0.2) < 0.001);
  assert.equal(retime(guide, alignment(clean, guide)), guide);
});
test("repair only the verse with a sustained change", () => {
  const rows = guide.map((r, i) => phrase(r.start + (i >= 5 && i <= 10 ? 0.51 : 0)));
  const out = retime(rows, alignment(clean, rows));
  assert.equal(out[1].start, guide[1].start);
  assert.equal(out[7].start, guide[7].start);
  assert.equal(out.at(-1).start, guide.at(-1).start);
});
test("prefer credible timing to higher metadata scores and repair a broken repeated phrase", () => {
  const rows = guide.map((r, i) => (i === 6 ? phrase(r.start, [0, 2.1, 2.4, 2.6, 2.8]) : r));
  const problem = guide.map((r) => phrase(r.start, [0, 1.18, 1.25, 1.47, 1.71]));
  const candidates = [grade(problem, "first", 85, 1.4), grade(rows, "second", 85, 1)];
  const out = selectTimings(candidates, { duration: 85, anchors: clean });
  assert.equal(out.source, "second");
  assert(Math.abs(out.rows[6].slots[1].start - guide[6].slots[1].start) < 0.001);
  assert.equal(rows[6].slots[1].start, rows[6].start + 2.1);
  assert.deepEqual(out.rows[4], guide[4]);
});
test("player and library agree on alignment and drift", () => {
  const front = Function(
    section("function alignment(", "function accept(") + ";return {alignment,retime}",
  )();
  for (const fn of [(i) => i * 0.05, (i) => (i > 6 ? 2 : 0), (i) => 0.32, (i) => (i % 2 ? 0.018 : 0)]) {
    const rows = guide.map((r, i) => phrase(r.start + fn(i)));
    const a = alignment(clean, rows),
      b = front.alignment(clean, rows);
    assert.deepEqual(a, b);
    assert.deepEqual(retime(rows, a), front.retime(rows, b));
  }
});
test("single playback clock handles coarse samples, seeks, pause and buffering", () => {
  const P = { origin: { _state: { positionAsOfTimestamp: 9000 } }, getProgress: () => P.t };
  const pos = Function(
    "P",
    "let uri='test',oldRow,transportClock={};" +
      section("function position(", "let echoes =") +
      ";return position",
  )(P);
  P.t = 3000;
  assert.equal(pos(0, true), 3);
  assert.equal(pos(170, true), 3.17);
  P.t = 3200;
  assert.equal(pos(200, true), 3.2);
  P.t = 48000;
  assert.equal(pos(230, true), 48);
  P.t = 1500;
  assert.equal(pos(260, true), 1.5);
  assert.equal(pos(280, false), 1.5);
  assert.equal(pos(450, true), 1.5);
  P.origin._state.isBuffering = true;
  assert.equal(pos(600, true), 9);
  P.origin._state.isBuffering = false;
  P.t = 9100;
  assert.equal(pos(710, true), 9.1);
});
test("beat prediction tolerates extra attacks and missed beats, then expires", () => {
  const makePulse = Function(section("function makePulse()", "const predict =") + ";return makePulse")();
  for (const bpm of [75, 100, 120, 150, 180]) {
    const pulse = makePulse(),
      period = 60 / bpm;
    let seq = 0,
      peak = 0;
    const attacks = [1, 2, 3, 3.58, 4, 5, 6].map((n) => Math.round((1000 * n * period) / 5));
    for (let i = 0; i <= Math.ceil(period * 10 * 200); i++) {
      const t = i * 0.005;
      const attack = attacks.includes(i);
      if (attack) seq++;
      const v = pulse("test", t, true, 0.5, attack ? 1 : 0, seq, true);
      if (Math.abs(t - period * 7) < 0.04) peak = Math.max(peak, v);
      if (t > period * 9) assert.equal(v, 0);
    }
    assert(peak > 0.53, "tempo " + bpm);
    assert.equal(pulse("new", 0.2, true, 0.5, 1, seq, false), 0);
  }
});

test("a complete but discontinuous recording cannot outrank its line reference", () => {
  const jump = guide.map((r, i) => phrase(r.start + (i > 7 ? 2.3 : 0)));
  const wrong = { ...grade(jump, "alternate", 85, 2), guide: clean };
  assert.equal(selectTimings([wrong], { duration: 85 }), null);
  const good = grade(guide, "exact", 85, 1);
  assert.equal(selectTimings([wrong, good], { duration: 85 }).source, "exact");
});
