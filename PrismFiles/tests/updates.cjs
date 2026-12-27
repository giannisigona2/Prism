// created by prism.macroworks.co.uk
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const src = fs.readFileSync(require.resolve("../src/server.cjs"), "utf8");
// Exercise the production state machine without starting a socket or PowerShell.
const updater = Function(
  src.slice(src.indexOf("function makeUpdater("), src.indexOf("const updates = makeUpdater(")) +
    ";return makeUpdater",
)();
const offer = { version: "16.1", hash: "1".repeat(64) };
function connect(worker) {
  const events = [];
  const send = (e) => events.push(e);
  const handle = updater(worker, send);
  return { request: (op, extra) => handle({ op, ...extra }, send), events };
}
test("only an explicit acceptance of the offered release starts the worker", async () => {
  const calls = [];
  const { request, events } = connect(async (p, report) => {
    calls.push(p);
    if (!p) return offer;
    report("downloading");
    report("verifying");
    report("installing");
  });
  assert.equal(request("list"), false);
  await request("update-install", offer);
  assert.deepEqual(calls, []);
  await request("update-status");
  await request("update-status");
  assert.deepEqual(calls, [null]);
  assert.deepEqual(events.at(-1), { op: "update", state: "ready", version: offer.version });
  await request("update-install", { version: "99.8" });
  assert.deepEqual(calls, [null]);
  const job = request("update-install", { version: offer.version, hash: "ignored", url: "ignored" });
  await request("update-install", offer);
  await job;
  assert.deepEqual(calls, [null, offer]);
  assert.deepEqual(
    events.slice(-6).map((e) => e.state),
    ["starting", "downloading", "verifying", "installing", "installing", "current"],
  );
  assert(!events.some((e) => "hash" in e));
});
test("missing, malformed and unavailable releases never allow installation", async () => {
  for (const reply of [{}, { version: "16.1", hash: "invalid" }, null]) {
    let calls = 0;
    const { request, events } = connect(async () => {
      calls++;
      if (!reply) throw Error("offline");
      return reply;
    });
    await request("update-status");
    await request("update-install", offer);
    assert.equal(calls, 1);
    assert.equal(events.at(-1).state, reply ? "current" : "offline");
  }
});
test("failed downloads allow an explicit retry", async () => {
  let count = 0;
  const { request, events } = connect(async (p) => {
    if (!p) return offer;
    if (++count === 1) throw Error("download interrupted");
  });
  await request("update-status");
  await request("update-install", offer);
  assert.equal(events.at(-1).state, "failed");
  await request("update-install", offer);
  assert.equal(count, 2);
  assert.equal(events.at(-1).state, "current");
});
test("the worker is headless and the settings version matches the release", () => {
  const ps = fs.readFileSync(require.resolve("../src/Update.ps1"), "utf8");
  const js = fs.readFileSync(require.resolve("../src/Prism.js"), "utf8");
  const version = ps.match(/\$installed = '([\d.]+)'/)[1];
  assert(js.includes("Prism " + version + " · "));
  assert.doesNotMatch(ps, /ShowDialog|Windows\.Forms|MessageBox/i);
});

test("a release replaced after the prompt needs a new click", async () => {
  const next = { ...offer, version: "16.2" };
  let offered = offer,
    accepted = [];
  const { request, events } = connect(async (p) => {
    if (!p) return offered;
    accepted.push(p.version);
    if (p.version !== offered.version) return "changed";
  });
  await request("update-status");
  offered = next;
  await request("update-install", offer);
  assert.equal(events.at(-1).state, "ready");
  assert.equal(events.at(-1).version, next.version);
  assert.deepEqual(accepted, [offer.version]);
  await request("update-install", next);
  assert.deepEqual(accepted, [offer.version, next.version]);
});
