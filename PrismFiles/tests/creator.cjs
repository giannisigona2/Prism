// created by prism.macroworks.co.uk
const test = require("node:test"),
  assert = require("node:assert/strict");
const { matches, align, finish, analyse } = require("../src/timeline.cjs");
const words = "bright lights across the city tonight".split(" ");
const row = (offset = 0) => ({ slots: words.map((word, j) => ({ word, start: offset + j + 0.2, j })) });
const heard = words.map((word, j) => ({ word, start: j + 0.2, conf: 0.97 }));
test("local acoustic pass follows uneven vocal attacks from line timing alone", () => {
  const { forceWords } = require("../src/timeline.cjs");
  const rows = [{ start: 0, end: 3, text: words.join(" ") }];
  const labels = "____|ETAONIHSRDLUMWCFGYPBVK'XJQZ";
  const peaks = [0.8, 1.14, 1.96, 2.24, 2.54, 3.3];
  const scores = new Float32Array(250 * 32).fill(-10);
  for (let i = 0; i < 250; i++) scores[i * 32] = 0;
  words.forEach((w, j) =>
    [...w.toUpperCase()].forEach((letter, k) => {
      const i = Math.round(peaks[j] * 50) + k * 2;
      scores[i * 32] = -10;
      scores[i * 32 + labels.indexOf(letter)] = 0;
    }),
  );
  const m = forceWords(rows, scores, 5);
  assert.ok(m);
  const slots = align(m, 5)[0].slots;
  assert.equal(slots.length, 6);
  slots.forEach((s, j) => assert.ok(Math.abs(s.start - peaks[j]) < 0.04));
  assert.equal(
    forceWords([{ start: 0, text: "different sentence about orange balloons" }], scores, 5),
    null,
  );
  assert.equal(forceWords(rows, new Float32Array(250 * 32), 5), null);
});
test("local alignment recovers a clip offset and brackets a missed word", () => {
  const match = matches(
    [row(8)],
    heard.filter((_, i) => i !== 2),
    6,
    8,
  );
  assert.ok(Math.abs(match.offset - 8) < 1e-9);
  const slots = align(match, 6)[0].slots;
  assert.equal(slots[2].basis, "estimated");
  assert.ok(Math.abs(slots[2].start - 2.2) < 1e-9);
  assert.equal(slots[3].basis, "aligned");
  assert.equal(slots[3].start, 3.2);
});
test("rejects ambiguous choruses, unrelated vocals and low confidence", () => {
  assert.equal(matches([row(), row(10)], heard, 6), null);
  assert.equal(
    matches(
      [row()],
      heard.map((h) => ({ ...h, word: "unrelated" })),
      6,
    ),
    null,
  );
  assert.equal(
    matches(
      [row()],
      heard.map((h) => ({ ...h, conf: 0.1 })),
      6,
    ),
    null,
  );
  assert.equal(matches([row()], heard, 6, 25), null);
});
test("clips word tails at the next line and file boundary", () => {
  const rows = finish(
    [0, 0.4].map((start) => ({ start, slots: [{ word: "hello", start }] })),
    0.72,
  );
  assert.equal(rows[0].slots[0].end, 0.4);
  assert.equal(rows[1].end, 0.72);
});
test("links without a matched file never default to a silent export", async () => {
  const { prepare } = require("../src/creator.cjs");
  await assert.rejects(
    prepare({ id: "1122334455667788990011" }, new AbortController().signal),
    /Needs audio/,
  );
});
test("MP3 import creates a 48 kHz AAC master without changing the source", async (t) => {
  const { execFileSync, spawnSync } = require("node:child_process");
  const fs = require("node:fs"),
    path = require("node:path"),
    os = require("node:os");
  if (
    process.platform !== "win32" ||
    ["ffmpeg", "ffprobe"].some((bin) => spawnSync(bin, ["-version"]).status !== 0)
  )
    return t.skip("Needs Windows FFmpeg");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "prism-mp3-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const source = path.join(dir, "audio input.mp3"),
    dest = path.join(dir, "master.m4a");
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-f",
    "lavfi",
    "-i",
    "anoisesrc=d=1:r=44100:seed=3",
    "-ac",
    "2",
    "-c:a",
    "libmp3lame",
    source,
  ]);
  const original = fs.readFileSync(source);
  const { importMp3 } = require("../src/creator.cjs");
  const info = await importMp3(source, dest, new AbortController().signal);
  assert.equal(info.codec, "aac");
  assert.ok(Math.abs(info.duration - 1) < 0.03);
  const stream = JSON.parse(
    execFileSync("ffprobe", ["-v", "error", "-show_streams", "-of", "json", dest]),
  ).streams[0];
  assert.equal(+stream.sample_rate, 48000);
  assert.equal(stream.channels, 2);
  assert.deepEqual(fs.readFileSync(source), original);
  fs.writeFileSync(path.join(dir, "invalid.mp3"), "invalid");
  await assert.rejects(
    importMp3(path.join(dir, "invalid.mp3"), path.join(dir, "bad.m4a"), new AbortController().signal),
  );
});
test("space checks and encoder errors tell the user how to recover", () => {
  const { checkSpace, encoderError } = require("../src/creator.cjs");
  assert.throws(
    () => checkSpace("C:/Videos", { fps: 90, duration: 174 }, 1200000000),
    /Low disk space.*Save to/,
  );
  assert.ok(checkSpace("D:/Videos", { fps: 90, duration: 174 }, 80000000000) > 1800000000);
  assert.match(encoderError("No space left on device", 1).message, /Save to/);
  assert.match(encoderError("Invalid data found", 1).message, /Invalid data/);
});
test("multiple passes use the original clock, reject distant recordings and require evidence", () => {
  const { combinePasses, onClock } = require("../src/timeline.cjs");
  const scores = new Float32Array(120 * 32);
  scores[110 * 32] = 5;
  assert.equal(onClock(scores, 90, 0.8, 0.2)[80 * 32], 5);
  function pass(offset, strong, partial) {
    const words = Array.from({ length: 6 }, (_, i) => ({
      time: i,
      hits: i === partial ? [{ j: 0, delta: -0.3, t: i + 0.02 }] : [],
    }));
    return { offset, words, anchors: strong.map((i) => ({ w: words[i], t: i })) };
  }
  const m = combinePasses([pass(0, [0, 3], 1), pass(0.05, [2, 3], 1), pass(7, [4, 5], 4)], 6);
  assert.deepEqual(
    m.anchors.map((a) => a.t),
    [0, 1, 2, 3],
  );
  assert.equal(combinePasses([null], 6), null);
});
test("reports an internal 30 ms gap without editing samples", () => {
  const samples = Int16Array.from({ length: 32000 }, (_, i) =>
    i >= 16000 && i < 16480 ? 0 : Math.sin(i * 0.03) * 12000,
  );
  const raw = Buffer.from(samples.buffer),
    original = Buffer.from(raw);
  const { gaps } = analyse(raw);

  assert.deepEqual(gaps, [1]);

  assert.deepEqual(raw, original);
});
