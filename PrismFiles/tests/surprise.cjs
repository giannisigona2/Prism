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
  "socket",
  source.slice(
    source.indexOf("function makeSurprise("),
    source.indexOf("const surprise = makeSurprise()"),
  ) + "return makeSurprise()",
);
const flush = () => new Promise((resolve) => setImmediate(resolve));
function rig(active = false, socket, Player) {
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
      { Platform: { EqualizerAPI: api }, Player },
      {
        createElement: () => ({
          dataset: {},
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
      socket,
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
test("Surprise is opt-in, holds the reference profile and restores an initially disabled EQ", async () => {
  const r = rig();
  await r.pulse(0);
  assert.equal(r.writes.length, 0);
  assert.equal(r.button["aria-pressed"], "false");
  await r.click();
  assert.equal(r.active(), true);
  assert.equal(r.button["aria-pressed"], "true");
  for (let i = 0; i < 15; i++) await r.pulse(i);
  assert.equal(r.gains[5], -9.5);
  await r.pulse(15, 0.8);
  assert.equal(r.gains[0], 9.6);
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
test("Custom high bass stays untouched even on drops, pause, seek and exit", async () => {
  const r = rig(true);
  const custom = [10, 8.1, 6, -4.5, -2.4, -8];
  r.gains.splice(0, 6, ...custom);
  await r.click();
  for (let i = 0; i < 64; i++) await r.pulse(i, i % 4 === 0 ? 0.95 : 0);
  r.dj.tick("track", 32, 32000, false, true, 1, null, 0.9, 0.7, 0.6, 0.9, 0.7);
  await r.pulse(0);
  await r.click();
  assert.deepEqual(r.gains, custom);
  assert.deepEqual(r.writes, []);
  assert.equal(r.store.size, 0);
});
test("Fallback stays fixed across drops and preserves later manual edits", async () => {
  const r = rig();
  await r.click();
  const n = r.writes.length;
  for (let i = 0; i < 32; i++) await r.pulse(i, 0.9);
  assert.equal(r.writes.length, n);
  assert.deepEqual(r.gains, [9.6, 9.6, 9.6, -6.7, -1.9, -9.5]);
  r.gains[2] = 7;
  await r.click();
  assert.equal(r.gains[2], 7);
});
test("Real mix commands require an audible Spotify track and a live helper", async () => {
  const messages = [];
  let muted = false;
  const socket = { readyState: 1, send: (m) => messages.push(m) };
  const r = rig(false, socket, { getVolume: () => 0.67, getMute: () => muted });
  await r.click();
  async function beat(i, id = "spotify:track:123", playing = true) {
    r.dj.tick(
      id,
      0.5 * i,
      500 * i,
      playing,
      true,
      i,
      { start: 0.5 * i, duration: 0.5 },
      0.75,
      0.2,
      0.5,
      0,
      0.5,
    );
    await flush();
  }
  await beat(0);
  assert.deepEqual(messages, []);
  socket.prismDub = true;
  await beat(1);
  assert.deepEqual(messages, ["a67"]);
  r.dj.statusDub("live");
  assert.match(r.button.title, /Song FX live/);
  for (let i = 2; i <= 15; i++) await beat(i);
  assert.deepEqual(
    messages.filter((x) => /^[er]/.test(x)),
    ["e500", "r500", "e500", "r500"],
  );
  muted = true;
  await beat(16);
  assert.equal(messages.at(-1), "x");
  muted = false;
  await beat(17);
  await beat(18, "spotify:track:other");
  assert.deepEqual(messages.slice(-2), ["x", "a67"]);
  await beat(19, "spotify:track:other", false);
  assert.equal(messages.at(-1), "x");
  const n = messages.length;
  await beat(20, "spotify:episode:123");
  assert.equal(messages.length, n);
  await r.click();
});
