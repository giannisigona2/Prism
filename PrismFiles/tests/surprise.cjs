// created by prism.macroworks.co.uk
const test = require("node:test"),
  assert = require("node:assert/strict");
const source = require("node:fs").readFileSync(
  require("node:path").join(__dirname, "../src/Prism.js"),
  "utf8",
);
const make = new Function(
  "S",
  "document",
  "window",
  "q",
  "chooser",
  "localStorage",
  "wake",
  "el",
  source.slice(
    source.indexOf("function makeSurprise("),
    source.indexOf("const surprise = makeSurprise()"),
  ) + "return makeSurprise()",
);
const flush = () => new Promise((resolve) => setImmediate(resolve));
function rig(active = false) {
  const original = [-0.7, 2, 0, 1, 2.5, -1],
    gains = original.slice(),
    store = new Map(),
    writes = [];
  const api = {
    isSupported: () => true,
    subscribeToEnabledState(fn) {
      fn(active);
      return () => {};
    },
    setEnabledState(value) {
      active = value;
    },
    getFilters() {
      return [60, 150, 400, 1000, 2400, 15000].map((frequency, i) => ({
        frequency,
        key: "k" + i,
        gain: gains[i],
      }));
    },
    async setFilterGain(key, value) {
      writes.push(value);
      gains[+key.slice(1)] = value;
    },
  };
  function boot() {
    let button;
    const dj = make(
      { Platform: { EqualizerAPI: api } },
      {
        createElement: () => ({
          setAttribute(k, v) {
            this[k] = v;
          },
        }),
        head: { append() {} },
      },
      { addEventListener() {} },
      () => ({
        insertBefore(b) {
          button = b;
        },
      }),
      {},
      {
        setItem: (k, v) => store.set(k, v),
        getItem: (k) => store.get(k),
        removeItem: (k) => store.delete(k),
      },
      () => {},
      { hidden: false },
    );
    return {
      dj,
      button,
      async click() {
        button.onclick();
        await flush();
      },
      async pulse(i, drop = 0) {
        dj.tick("track", i * 0.5, i * 500, true, true, i, { start: i * 0.5 }, 0.8, 0.4, 0.8, drop, 0.5);
        await flush();
      },
    };
  }
  return { api, boot, active: () => active, store, gains, original, writes, ...boot() };
}
test("Surprise is opt-in, filters on phrase boundaries and restores an initially disabled EQ", async () => {
  const r = rig();
  await r.pulse(0);
  assert.equal(r.writes.length, 0);
  assert.equal(r.button["aria-pressed"], "false");
  await r.click();
  assert.equal(r.active(), true);
  assert.equal(r.button["aria-pressed"], "true");
  for (let i = 0; i < 15; i++) await r.pulse(i);
  assert.equal(r.gains[5], -12);
  await r.pulse(15, 0.8);
  assert.equal(r.gains[0], 11);
  await r.click();
  assert.deepEqual(r.gains, r.original);
  assert.equal(r.active(), false);
  assert.equal(r.store.size, 0);
});
test("Surprise restores user EQ after leaving fullscreen and after interruption", async () => {
  const r = rig(true);
  await r.click();
  await r.pulse(1);
  r.dj.close();
  await flush();
  assert.deepEqual(r.gains, r.original);
  assert.equal(r.active(), true);
  await r.click();
  await r.pulse(2);
  r.gains[3] = 3.5;
  r.boot();
  await flush();
  assert.deepEqual(
    r.gains,
    r.original.map((g, i) => (i === 3 ? 3.5 : g)),
  );
  assert.equal(r.store.size, 0);
});
test("Surprise does not change an unsupported equalizer", async () => {
  const r = rig();
  r.api.isSupported = () => false;
  await r.click();
  assert.equal(r.active(), false);
  assert.equal(r.button["aria-pressed"], "false");
  assert.equal(r.writes.length, 0);
});
test("Switching playback devices stops writes and keeps the first device backup", async () => {
  const r = rig();
  r.api.gains = { resolvedDeviceId: "local" };
  await r.click();
  await r.pulse(0);
  const n = r.writes.length;
  r.api.gains.resolvedDeviceId = "other";
  await r.pulse(1);
  assert.equal(r.button["aria-pressed"], "false");
  assert.equal(r.writes.length, n);
  assert.equal(r.store.size, 1);
  r.api.gains.resolvedDeviceId = "local";
  await r.click();
  assert.deepEqual(r.gains, r.original);
  assert.equal(r.store.size, 0);
});
test("Reference curve, subdivision cuts and drop reset on track change", async () => {
  const r = rig();
  await r.click();
  await r.pulse(0);
  const heavy = [9.6, 9.6, 9.6, -6.7, -1.9, -9.5];
  assert.deepEqual(r.gains, heavy);
  for (let i = 1; i <= 15; i++) await r.pulse(i);
  const low = [r.gains[0]];
  for (let i = 1; i < 4; i++) {
    r.dj.tick(
      "track",
      7.5 + i / 8,
      7500 + 125 * i,
      true,
      true,
      15,
      { start: 7.5 },
      0.8,
      0.4,
      0.2,
      0,
      0.5,
    );
    await flush();
    low.push(r.gains[0]);
  }
  assert.deepEqual(low, [-3, 9.6, -3, 9.6]);
  await r.pulse(16);
  assert.equal(r.gains[0], 11);
  r.dj.tick("other", 0, 8010, true, true, 1, { start: 0 }, 0.8, 0.4, 0.2, 0, 0.5);
  await flush();
  assert.deepEqual(r.gains, heavy);
  await r.click();
  assert.deepEqual(r.gains, r.original);
});
