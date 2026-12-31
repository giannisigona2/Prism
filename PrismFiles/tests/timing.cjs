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

test("a clear word majority fixes different errors within a line without moving good words", () => {
  const a = guide.map((r) => phrase(r.start, [0, 0.12, 0.36, 0.82, 1.02]));
  const b = guide.map((r) => phrase(r.start, [0, 0.2, 0.365, 0.62, 1.02]));
  const c = guide.map((r) => phrase(r.start, [0, 0.22, 0.35, 0.64, 1.02]));
  const out = selectTimings([grade(a, "A", 85, 2), grade(b, "B", 85, 1), grade(c, "C", 85)], {
    duration: 85,
    anchors: clean,
  });
  assert.equal(out.rows.length, guide.length);
  for (const [i, r] of out.rows.entries())
    for (const [j, w] of r.slots.entries()) {
      assert(Math.abs(w.start - guide[i].slots[j].start) < 0.001);
      assert(w.end > w.start);
    }
  assert.deepEqual(out.originalRows, a);
});
test("a mirrored file cannot outvote the original or erase a unique delivery", () => {
  const a = guide.map((r, i) => (i === 4 ? phrase(r.start, [0, 0.45, 0.65, 0.8, 1.2]) : r));
  const out = selectTimings(
    [grade(a, "A", 85, 2), grade(guide, "B", 85), grade(structuredClone(guide), "C", 85)],
    { duration: 85, anchors: clean },
  );
  assert.deepEqual(out.rows[4], a[4]);
});
test("a consistent small offset is corrected only with enough precise anchors", () => {
  const shifted = guide.map((r) => phrase(r.start + 0.08));
  assert(Math.abs(alignment(clean, shifted).offset + 0.08) < 0.001);
  assert.equal(alignment(clean.slice(0, 4), shifted).offset, 0);
  const jitter = guide.map((r, i) => phrase(r.start + (i % 2 ? 0.13 : 0.03)));
  assert.equal(alignment(clean, jitter).offset, 0);
});
test("mid-phrase data switches at the next line and seeking restores the new timeline", () => {
  const player = Function(
    "at",
    "tokens",
    `let uri="x",oldWord,oldRow,priority=0,lyrics=[],source="",pendingCues=null,reference=null,el={hidden:false},transportClock={key:"x",running:true,t:5.35};
   ` +
      section("function activate(", "const pick =") +
      `
   return {accept,settleCues,read:()=>({source,lyrics})}`,
  )((rows, t) => rows.filter((r) => r.start <= t).at(-1), null);
  player.accept("x", clean, "lines", 1);
  player.accept("x", guide, "words", 3);
  player.settleCues(8.99);
  assert.equal(player.read().source, "lines");
  player.settleCues(9);
  assert.equal(player.read().source, "words");
  player.accept("x", guide, "corrected", 3, true);
  player.settleCues(2);
  assert.equal(player.read().source, "corrected");
  player.accept("other", clean, "stale", 4);
  assert.equal(player.read().source, "corrected");
});
test("line-only fallback never fabricates words", async (t) => {
  const { lookup } = require("../src/lookup.cjs");
  const track = { title: "Fixture", artist: "Fixture", duration: 85, id: "a".repeat(22) };
  const source = [
    {
      trackName: "Fixture",
      artistName: "Fixture",
      duration: 85,
      syncedLyrics: "[00:02.000]Alpha beta\n[00:05.230]Gamma delta",
    },
  ];
  t.mock.method(global, "fetch", async (url) =>
    url.includes("/search?") ? new Response(JSON.stringify(source)) : new Response("", { status: 404 }),
  );
  let lines;
  const { best } = await lookup(track, undefined, undefined, (rows) => (lines = rows));
  assert.equal(best, null);
  assert.equal(lines.length, 2);
  assert.equal(lines[1].start, 5.23);
  assert(!lines.some((r) => r.slots));
});
test("a slow provider never blocks an available first cue", async (t) => {
  const { lookup } = require("../src/lookup.cjs");
  let finish, first;
  const slow = new Promise((resolve) => (finish = resolve));
  t.mock.method(global, "fetch", async (url) =>
    url.includes("amll")
      ? new Response(
          '<tt xmlns="http://www.w3.org/ns/ttml"><body><p><span begin="1s" end="2s">Alpha</span> <span begin="2s" end="3s">Beta</span></p></body></tt>',
        )
      : slow,
  );
  const task = lookup({ id: "b".repeat(22), duration: 90 }, undefined, (r) => {
    first = r;
  });
  await new Promise((r) => setImmediate(r));
  finish(new Response("", { status: 404 }));
  assert.equal(first.words, 2);
  assert.equal((await task).best.words, 2);
});

test("Creator waits for play and counts repeat queue entries once", () => {
  const calls = [];
  let now = 100,
    pos = 0,
    playing = false;
  const item = { uri: "one", uid: "a" };
  const recording = {
    ready: true,
    limit: 2,
    clips: [],
    parts: [],
    samples: [{}],
    ws: { readyState: 1, send: (message) => calls.push(message) },
  };
  const ctx = {
    recording,
    performance: { now: () => now },
    P: { data: { item }, getProgress: () => pos },
    durationMs: () => 200000,
    isRunning: () => playing,
    recordButton: { dataset: {} },
    recordInfo: {},
    queueStatus: () => "",
    closeClip: (r) => r.clips.push({}),
    stopRecording: (auto) => {
      calls.push(auto ? "pause" : "stop");
      recording.saving = true;
    },
  };
  const watch = require("node:vm").runInNewContext(
    section("function watchQueue(r)", "recordButton.onclick") + "\nwatchQueue",
    ctx,
  );
  watch(recording);
  assert.deepEqual(calls, []);
  playing = true;
  watch(recording);
  now += 200000;
  pos = 199987;
  watch(recording);
  assert.deepEqual(calls, ["begin"]);
  item.uid = "b";
  watch(recording);
  watch(recording);
  assert.deepEqual(calls, ["begin", "mark"]);
  now += 500;
  pos = 500;
  watch(recording);
  now += 199490;
  pos = 199990;
  watch(recording);
  watch(recording);
  assert.deepEqual(calls, ["begin", "mark", "pause"]);
});

test("Creator uses a separate 60 Hz clock and closes every GPU frame", async () => {
  const sent = [],
    frames = [];
  let config;
  class VideoFrame {
    constructor(_, opts) {
      this.opts = opts;
      frames.push(this);
    }
    close() {
      this.closed = true;
    }
  }
  class VideoEncoder {
    static async isConfigSupported(options) {
      return { supported: options.hardwareAcceleration === "prefer-hardware" };
    }
    constructor({ output }) {
      this.output = output;
    }
    configure(options) {
      config = options;
    }
    encode(frame) {
      this.output({ timestamp: frame.opts.timestamp, byteLength: 4, copyTo() {} });
    }
    async flush() {}
    close() {}
  }
  const code =
    section("const exportFPS =", "const recordButton =") +
    section("async function creatorEncoder(", "async function exportPortrait(") +
    "\ncreatorEncoder";
  const vm = require("node:vm");
  const make = vm.runInNewContext(code, { VideoFrame, VideoEncoder });
  const gpu = await make({ ws: { readyState: 1, send: (p) => sent.push(p) } }, 1080, 1920);
  for (let i = 0; i < 60; i++) await gpu.write({}, i);
  await gpu.finish(60);
  gpu.close();
  assert.equal(config.framerate, 60);
  assert.equal(config.bitrateMode, "constant");
  assert.equal(sent.length, 60);
  assert.ok(frames.every((f) => f.closed));
  assert.equal(
    frames.reduce((sum, f) => sum + f.opts.duration, 0),
    1000000,
  );
  frames.length = sent.length = 0;
  const fast = await make({ fps: 90, ws: { readyState: 1, send: (p) => sent.push(p) } }, 1080, 1920);
  for (let i = 0; i < 90; i++) await fast.write({}, i);
  await fast.finish(90);
  fast.close();
  assert.equal(config.framerate, 90);
  assert.equal(sent.length, 90);
  assert.equal(
    frames.reduce((sum, f) => sum + f.opts.duration, 0),
    1000000,
  );
  assert.equal(await vm.runInNewContext(code, {})({}, 1080, 1920), null);
  assert.match(script, /rates\.includes\(savedRate\) \? savedRate : 240/);
});

test("export switches words on the player cue even between display samples", () => {
  const choose = require("node:vm").runInNewContext(
    section("function selectOverlay(", "function motionPair(") + "\nselectOverlay",
  );
  const a = { opt: { key: "one" }, time: 991, word: "go", cue: 0.6, svg: "A" };
  const b = { ...a, time: 1030, cue: 1, onset: 1000, svg: "B" };
  assert.equal(choose(a, b, 999, 0.2), "A");
  assert.equal(choose(a, b, 1000, 0.25), "B");
  assert.equal(choose(a, { ...b, opt: { key: "two" } }, 1029, 0.98), "A");
  assert.equal(choose(a, { ...b, onset: null }, 1012, 0.55), "B");
});

test("helper ticks keep sampling without display frames and stop during export", () => {
  let n = 0;
  const recording = { ready: true, start: 50 };
  const context = {
    recording,
    creator: true,
    el: { hidden: false },
    prev: 70,
    performance: { now: () => 100 },
    renderFrame: (background) => {
      assert.equal(background, true);
      n++;
    },
  };
  const tick = require("node:vm").runInNewContext(
    section("function recordTick(", "const hiddenAnimations") + "\nrecordTick",
    context,
  );
  tick(recording, 50);
  assert.equal(recording.epoch, 50);
  context.prev = 95;
  tick(recording, 20);
  assert.equal(recording.epoch, 50);
  context.prev = 50;
  recording.saving = true;
  tick(recording, 50);
  assert.equal(n, 1);
});

test("letter animation endings preserve camera and neighbouring motion", () => {
  const pair = require("node:vm").runInNewContext(
    section("function motionPair(", "function portraitBackground(") + "\nmotionPair",
  );
  const a =
    '<div style="transform: scale(1);"><span style="transform: matrix(1,0,0,1,8,0) !important;">A</span><span style="transform: translateY(20px);">B</span></div>';
  const b =
    '<div style="transform: scale(2);"><span>A</span><span style="transform: translateY(10px);">B</span></div>';
  const frame = pair(a, b);
  assert.equal(frame(0), a);
  assert.equal(frame(1), b);
  const mid = frame(0.5);
  assert.ok(
    mid.includes("scale(1.5)") &&
      mid.includes("translateY(15px)") &&
      mid.includes("matrix(1,0,0,1,4,0)"),
  );
});
test("resume waits for actual movement and follows a seek without coasting", () => {
  const P = { t: 4000, getProgress: () => P.t };
  const tick = Function(
    "P",
    "let uri='a',oldRow,transportClock={};" +
      section("function position(", "let echoes =") +
      ";return position",
  )(P);
  assert.equal(tick(0, false), 4);
  for (const ms of [100, 190, 390, 1100]) assert.equal(tick(ms, true), 4);
  P.t = 4020;
  assert.equal(tick(1120, true), 4.02);
  P.t = 600;
  assert.equal(tick(1130, true), 0.6);
});
test("only confirmed silent transport pauses are removed and resume anchors are independent", () => {
  const code = require("node:fs").readFileSync(require.resolve("../src/server.cjs"), "utf8");
  const plan = Function(
    code.slice(code.indexOf("function planPauses("), code.indexOf("function audioPlan(")) +
      ";return planPauses",
  )();
  const events = [
    { from: 900, to: 4820 },
    { from: 5950, to: 6500 },
  ];
  const quiet = (a, b) => (a >= 900 && b <= 4820) || (a >= 5950 && b <= 6550);
  assert.equal(plan([], 0, 8600, quiet, 90), null);
  assert.equal(
    plan(events, 0, 8600, () => false, 90),
    null,
  );
  const makeClock = Function(
    section("function replayClock(", "async function exportPortrait(") + ";return replayClock",
  )();
  for (const fps of [60, 90]) {
    const result = plan(events, 0, 8600, quiet, fps);
    assert.equal(result.count, Math.round(4.08 * fps));
    const clock = makeClock(result.timeline);
    assert.equal(clock(800), 800);
    assert.equal(clock(900), 4820);
    assert.equal(clock(2030), 6500);
    assert.equal(clock(2730), 7200);
  }
});
test("offline smoothing attenuates a camera spike without blending words", () => {
  const smooth = Function(
    section("function stablePose(", "function motionPair(") + ";return stablePose",
  )();
  const frame = (time, x) => ({
    time,
    word: "test",
    opt: {},
    svg:
      "transform: translate3d(" + x + "px,0px,0px) rotateZ(0deg) rotateY(0deg) rotateX(0deg) scale(1)",
  });
  const a = frame(0, 0),
    b = frame(10, 10),
    c = frame(20, 0);
  assert.ok(smooth(a, b, c).includes("5.8px"));
  c.word = "next";
  assert.equal(smooth(a, b, c), b.svg);
});
