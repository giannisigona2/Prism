// created by prism.macroworks.co.uk
"use strict";
const fs = require("fs"),
  path = require("path"),
  { WebSocketServer } = require("ws");
const { lookup, grade, suitable, alignment } = require("./lookup.cjs");
const { parseLRC } = require("./formats.cjs");
const root = path.join(__dirname, "..", "data");
const dir = path.join(root, "Tracks");
const valid = (id) => typeof id === "string" && /^[A-Za-z0-9]{22}$/.test(id);
const jobs = new Map();
const latest = new Map();
const isDir = (p) => fs.lstatSync(p, { throwIfNoEntry: false })?.isDirectory();
const file = (id) => path.join(dir, id, "words.json");
function read(id) {
  if (!isDir(path.join(dir, id)) || !fs.lstatSync(file(id), { throwIfNoEntry: false })?.isFile()) return;
  try {
    const r = JSON.parse(fs.readFileSync(file(id), "utf8"));
    if (
      !r.rejected &&
      r.id === id &&
      suitable(id, r) &&
      r.words &&
      r.done === r.total &&
      Array.isArray(r.rows) &&
      grade(r.rows, r.source, r.duration)
    )
      return r;
  } catch {}
}
function write(r) {
  const folder = path.join(dir, r.id);
  if (!isDir(folder)) fs.mkdirSync(folder);
  if (!isDir(folder)) throw Error("folder");
  const tmp = file(r.id) + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(r), { flag: "wx" });
  fs.renameSync(tmp, file(r.id));
}
function status(r) {
  const { id, source, done, total, words } = r;
  return { id, source, done, total, words, status: "Word synced" };
}
function local(d) {
  for (const ext of ["elrc", "lrc"]) {
    const p = path.join(root, "Audio", d.id + "." + ext);
    const f = fs.lstatSync(p, { throwIfNoEntry: false });
    if (f?.isFile() && f.size <= 250000) {
      const rows = parseLRC(fs.readFileSync(p, "utf8"), (d.duration || 7200) * 1000);
      const r = grade(rows, "Local LRC", d.duration, 3);
      if (r) return r;
    }
  }
}
async function run(d, send) {
  const id = d.id;
  let best = read(id),
    refreshed = false;
  if (best && d.anchors && alignment(d.anchors, best.rows).bad) {
    // Keep the original cues for recovery but never advertise a rejected recording.
    if (latest.get(id) === d) write({ ...best, rejected: true });
    best = null;
  }
  if (best && best.duration && d.duration && Math.abs(best.duration - d.duration) > 2) best = null;
  function show(r, final = false) {
    send({
      ...status(r),
      op: "result",
      fresh: refreshed,
      rows: r.rows,
      score: r.score,
      final,
      token: d.token,
    });
  }
  function take(r) {
    if (!r || (best?.source === "Local LRC" && r.source !== "Local LRC")) return;
    refreshed = true;
    best = { ...r, id, duration: d.duration, checked: Date.now() };
  }
  take(local(d));
  if (best?.source === "Local LRC") {
    best.revision = 17;
    if (latest.get(id) === d) write(best);
    show(best, true);
    return;
  }
  if (best) {
    if (
      !d.force &&
      best.revision === 17 &&
      best.duration &&
      Date.now() - best.checked < (best.words && best.done === best.total ? 604800000 : 3600000)
    ) {
      show(best, true);
      return;
    }
    if (d.localOnly || !d.anchors) show(best);
  }
  if (d.localOnly) {
    if (!best) send({ id, token: d.token, op: "empty" });
    return;
  }
  const { errors, best: result, conflict } = await lookup({ ...d, reference: best }, take);
  if (conflict && best && best.source !== "Local LRC") {
    if (latest.get(id) === d) write({ ...best, rejected: true });
    best = null;
  }
  if (best && result) {
    best.revision = 17;
    best.checked = Date.now();
    if (latest.get(id) === d) write(best);
  }
  if (best) show(best, true);
  else send({ id, token: d.token, op: "empty", errors, conflict });
}
const server = new WebSocketServer({
  host: "127.0.0.1",
  port: 17864,
  path: "/library",
  maxPayload: 131072,
  perMessageDeflate: false,
  verifyClient: ({ origin }) => origin === "https://xpui.app.spotify.com",
});
server.on("error", () => process.exit(1));
process.stdin.on("end", () => process.exit(0));
process.stdin.resume();
server.on("connection", (ws) => {
  const send = (d) => {
    if (ws.readyState === 1) ws.send(JSON.stringify(d));
  };
  ws.on("error", () => {});
  ws.on("message", (raw) => {
    try {
      const d = JSON.parse(raw);
      for (const p of [root, dir]) {
        if (!isDir(p)) fs.mkdirSync(p, { recursive: true });
        if (!isDir(p)) return;
      }
      if (d.op === "list") {
        for (const id of fs.readdirSync(dir).filter(valid)) {
          const r = read(id);
          if (r) send(status(r));
        }
        return;
      }
      if (!valid(d.id) || d.op !== "lookup" || !Number.isSafeInteger(d.token)) return;
      if (d.anchors != null) {
        if (
          !Array.isArray(d.anchors) ||
          d.anchors.length > 400 ||
          !d.anchors.every(
            (x) => typeof x?.text === "string" && x.text.length <= 160 && Number.isFinite(x.start),
          )
        )
          return;
      }
      for (const k of ["title", "artist", "isrc"])
        d[k] = typeof d[k] === "string" ? d[k].slice(0, 200) : "";
      if (!Number.isFinite(d.duration) || d.duration < 0 || d.duration > 7200) d.duration = 0;
      const fail = () => send({ op: "empty", id: d.id, token: d.token, errors: 1 });
      if (jobs.size >= 8) return fail();
      latest.set(d.id, d);
      const task = Symbol();
      jobs.set(task, true);
      run(d, send)
        .catch(fail)
        .finally(() => {
          jobs.delete(task);
          if (latest.get(d.id) === d) latest.delete(d.id);
        });
    } catch {}
  });
});
// created by prism.macroworks.co.uk
