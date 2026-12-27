// created by prism.macroworks.co.uk
const assert = require("node:assert/strict"),
  src = require("fs").readFileSync(require("node:path").join(__dirname, "../src/Prism.js"), "utf8");
const compile = new Function(
  'let time=0,performance={now:()=>time},uri="test",theme="prism",soft=false,line={style:{}},stage={style:{}},sceneName="echo";' +
    src.slice(
      src.indexOf("function wobblePose("),
      src.indexOf("const dissolve = document.createElement"),
    ) +
    ";return {scoreCut,run(n,ms,move,reduced=false){soft=reduced;time=ms;sceneName=String(n);cut=move;poseWord(n,2,.5,.9,1280,720,1);return [line.style.transform,stage.style.perspective]}}",
);
require("node:test")(
  "Motion follows the beat, blends from interrupted poses and respects reduced motion",
  () => {
    const { scoreCut } = compile();
    const choices = [
      [0.12, 0.1, 0, 0],
      [0.84, 0.42, 0.1, 0.1],
      [0.96, 0.91, 0.9, 1],
    ];
    let kinds = [];
    for (const values of choices)
      for (const index of [0, 1]) {
        const move = scoreCut(...values, 0.5, "", index);
        kinds.push(move.kind);
        assert.notEqual(scoreCut(...values, 0.5, move.kind, index).kind, move.kind);
        assert(
          scoreCut(...values, 0.29, "", index).duration < scoreCut(...values, 0.88, "", index).duration,
        );
        const { run } = compile(),
          base = run(-1, 0, null);
        assert.deepEqual(run(3, 20, move), base);
        const mid = run(3, 20 + move.duration / 2, move);
        assert.notDeepEqual(mid, base);
        assert.deepEqual(run(4, 20 + move.duration / 2, move), mid);
        assert.deepEqual(run(4, 30 + 2 * move.duration, move), base);
        assert.deepEqual(run(2, 1600, move, true), run(3, 1700, move, true));
      }
    assert.equal(new Set(kinds).size, 6);
  },
);

require("node:test")("Drop flight tracks playback, ignores ordinary beats and resets on seeks", () => {
  const make = new Function(
    src.slice(src.indexOf("function dropFlight("), src.indexOf("let wordFraction")) +
      src.slice(src.indexOf("function makeDirector("), src.indexOf("const director = makeDirector()")) +
      ";return makeDirector",
  )();
  const step = make();
  const frame = (t, options = {}) =>
    step({
      t,
      uri: "test",
      dt: 0.016,
      bass: 0.2,
      hit: 0.9,
      live: true,
      playing: true,
      drop: 0,
      ...options,
    }).flight;
  assert.equal(frame(1), 0);
  assert.equal(frame(1.1), 0);
  assert.equal(frame(1.2, { drop: 1 }), 0);
  const peak = frame(1.324);
  assert.ok(peak > 0.97);
  assert.equal(frame(1.324, { playing: false }), peak);
  assert.equal(frame(1.324, { soft: true }), 0);
  assert.ok(frame(1.6) < peak);
  assert.equal(frame(2.2), 0);
  assert.equal(frame(1.324), 0);
});
require("node:test")(
  "Classic looks animate letters independently without delaying or hiding text",
  () => {
    const motion = new Function(
      "document",
      "soft",
      "theme",
      "line",
      "kinetic",
      "camera",
      src.slice(src.indexOf("function typeMotion("), src.indexOf("function wobblePose(")) +
        ";return typeMotion",
    );
    const doc = {
      createElement: () => ({
        style: {},
        animate(frames, opt) {
          this.frames = frames;
          this.opt = opt;
        },
      }),
    };
    for (const scene of ["orbit", "supernova", "flight"]) {
      const node = {
        replaceChildren(...parts) {
          this.parts = parts;
        },
      };
      const show = motion(doc, false, "prism", { dataset: { cut: "1" } }, [], null);
      show(node, "WAVE", scene, 0.25, true);
      assert.equal(node.parts.map((p) => p.textContent).join(""), "WAVE");
      assert.ok(new Set(node.parts.map((p) => p.frames[0].transform)).size >= 3);
      for (const p of node.parts) {
        assert.equal(p.frames.at(-1).transform, "none");
        assert.ok(!p.opt.delay && p.opt.duration <= 250);
      }
    }
  },
);
require("node:test")(
  "Cover waits for a continuous one-second pause and releases on the first playing frame",
  () => {
    const changes = [];
    const update = new Function(
      "rest",
      src.slice(src.indexOf("let pausedAt = null"), src.indexOf("const deck = document.createElement")) +
        ";return pauseScreen",
    )({ classList: { toggle: (key, on) => changes.push([key, on]) } });
    update(false, 0);
    update(true, 850);
    update(false, 950);
    update(false, 1949);
    assert.deepEqual(changes, []);
    update(false, 1950);
    update(false, 2100);
    update(true, 2116);
    assert.deepEqual(changes, [
      ["visible", true],
      ["visible", false],
    ]);
  },
);
require("node:test")("Auto adopts Sleeve on resume and keeps cutting even without attacks", () => {
  const make = new Function(
    src.slice(src.indexOf("function dropFlight("), src.indexOf("let wordFraction")) +
      src.slice(src.indexOf("function makeDirector("), src.indexOf("const director = makeDirector()")) +
      ";return makeDirector",
  )();
  const step = make();
  const frame = (t, args = {}) =>
    step({
      uri: "track",
      t,
      dt: 0.016,
      playing: true,
      live: true,
      soft: false,
      hit: 0,
      bass: 0,
      drop: 0,
      ...args,
    }).scene;
  frame(0);
  assert.equal(frame(0.1, { playing: false, sleeve: true }), "sleeve");
  assert.equal(frame(0.1, { sleeve: true, drop: 1 }), "sleeve");
  for (let i = 1; i <= 15; i++) assert.equal(frame(0.1 + i / 10), "sleeve");
  const looks = new Set();
  for (let i = 16; i < 140; i++) looks.add(frame(0.1 + i / 10));
  assert.ok(looks.size >= 3);
});
require("node:test")("FPS pacing respects each cap and slower displays without catch-up bursts", () => {
  const gate = new Function(
    src.slice(
      src.indexOf("function frameDeadline("),
      src.indexOf("const rates =", src.indexOf("function frameDeadline(")),
    ) + ";return frameDeadline",
  )();
  for (const host of [60, 120, 144, 240, 360]) {
    for (const cap of [30, 60, 90, 120, 144, 165, 180, 240]) {
      let next = 0,
        frames = 0;
      for (let i = 0; i < host * 3; i++) {
        const deadline = gate(100 + (i * 1000) / host, next, cap);
        if (deadline !== next) frames++;
        next = deadline;
      }
      assert.ok(Math.abs(frames - 3 * Math.min(host, cap)) <= 1, [host, cap, frames].join("/"));
      assert.equal(gate(6000, next, cap), 6000 + 1000 / cap);
    }
  }
});
require("node:test")(
  "Portrait preview preserves 9:16 on landscape, portrait and square displays",
  () => {
    const fit = new Function(
      "innerWidth",
      "innerHeight",
      "const creator=true,portrait={style:{}},leaveCreator={};" +
        src.slice(
          src.indexOf("function fitCreator("),
          src.indexOf('window.addEventListener("resize", fitCreator'),
        ) +
        ";fitCreator();return [portrait.style.transform,leaveCreator.hidden]",
    );
    for (const [w, h] of [
      [1920, 1080],
      [1366, 768],
      [540, 960],
      [1080, 1920],
      [1080, 2350],
      [900, 900],
    ]) {
      const [transform, hide] = fit(w, h);
      const factor = Number(transform.match(/scale\(([0-9.]+)\)/)[1]);
      assert.equal(factor, Math.min(w / 1080, h / 1920));
      assert.equal(hide, w - 1080 * factor < 320);
    }
  },
);
