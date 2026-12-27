// created by prism.macroworks.co.uk
const test = require("node:test"),
  assert = require("node:assert/strict");
const source = require("node:fs").readFileSync(
  require("node:path").join(__dirname, "../src/Prism.js"),
  "utf8",
);
const recover = new Function(
  "S",
  "localStorage",
  source.slice(
    source.indexOf("async function recoverLegacyEQ()"),
    source.indexOf("recoverLegacyEQ().catch"),
  ) + "return recoverLegacyEQ()",
);
async function fixture(manual = false) {
  const gains = [9, 9, 8, -6, -1, -9],
    keys = gains.map((_, i) => "k" + i);
  let saved = JSON.stringify({
    device: null,
    keys,
    active: false,
    gains: gains.map(() => 0),
    next: gains,
  });
  if (manual) gains[2] = 3;
  const writes = [];
  const api = {
    isSupported: () => true,
    getFilters: () =>
      [60, 150, 400, 1000, 2400, 15000].map((frequency, i) => ({
        frequency,
        key: keys[i],
        gain: gains[i],
      })),
    setEnabledState: (v) => writes.push(v),
    setFilterGain: (k, g) => writes.push([k, g]),
  };
  const store = { getItem: () => saved, removeItem: () => (saved = null) };
  await recover({ Platform: { EqualizerAPI: api } }, store);
  await recover({ Platform: { EqualizerAPI: api } }, store);
  return writes;
}
test("Legacy EQ recovery runs only once for an interrupted session", async () => {
  assert.deepEqual(await fixture(), [false, ...Array.from({ length: 6 }, (_, i) => ["k" + i, 0])]);
});
test("User EQ edits survive removal of the remix controls", async () =>
  assert.deepEqual(await fixture(true), []));
