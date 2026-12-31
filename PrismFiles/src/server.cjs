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
    best.revision = 18;
    if (latest.get(id) === d) write(best);
    show(best, true);
    return;
  }
  if (best) {
    if (
      !d.force &&
      best.revision === 18 &&
      best.duration &&
      Date.now() - best.checked < (best.words && best.done === best.total ? 604800000 : 3600000)
    ) {
      show(best, true);
      return;
    }
    if (d.localOnly || !d.anchors) show(best);
  }
  if (d.localOnly) return;
  const {
    errors,
    best: result,
    conflict,
  } = await lookup(
    { ...d, reference: best },
    take,
    (r) => {
      if (!best) show({ ...r, id });
    },
    (rows) => {
      if (!best) send({ op: "lines", id, rows, token: d.token });
    },
  );
  if (conflict && best && best.source !== "Local LRC") {
    if (latest.get(id) === d) write({ ...best, rejected: true });
    best = null;
  }
  if (best && result) {
    best.revision = 18;
    best.checked = Date.now();
    if (latest.get(id) === d) write(best);
  }
  if (best) show(best, true);
  else send({ id, token: d.token, op: "empty", errors, conflict });
}
// created by prism.macroworks.co.uk
// Keep the release identity in the helper. The player can only accept the
// version already offered to it. Arguments are never taken from a web message.
function updateWorker(offer, progress) {
  const { spawn } = require("node:child_process");
  const { createInterface } = require("node:readline");
  const ps = path.join(
    process.env.SystemRoot,
    "System32",
    "WindowsPowerShell",
    "v1.0",
    "powershell.exe",
  );
  const args = [
    "-NoProfile",
    "-NonInteractive",
    "-ExecutionPolicy",
    "Bypass",
    "-File",
    path.join(__dirname, "Update.ps1"),
  ];
  if (offer)
    args.push("-Mode", "Install", "-ExpectedVersion", offer.version, "-ExpectedHash", offer.hash);
  else args.push("-Mode", "Check");
  return new Promise((resolve, reject) => {
    const worker = spawn(ps, args, {
      windowsHide: true,
      stdio: ["ignore", "pipe", "ignore"],
      cwd: path.dirname(__dirname),
    });
    const lines = createInterface({ input: worker.stdout });
    let reply = "";
    lines.on("line", (line) => {
      if (!offer) reply = line.trim();
      else if (["downloading", "verifying", "installing"].includes(line)) progress(line);
    });
    worker.once("error", reject);
    worker.once("close", (code) => {
      if (offer && code === 23) return resolve("changed");
      if (code !== 0) return reject(new Error("Updater failed"));
      if (offer) return resolve(null);
      try {
        resolve(JSON.parse(reply));
      } catch (err) {
        reject(err);
      }
    });
  });
}
function makeUpdater(worker, broadcast) {
  let state = "idle",
    offer = null,
    lastCheck = -Infinity,
    busy = false;
  const snapshot = () => ({ op: "update", state, version: offer?.version || "" });
  function report(next) {
    state = next;
    broadcast(snapshot());
  }
  async function check() {
    busy = true;
    offer = null;
    lastCheck = Date.now();
    report("checking");
    try {
      const packageInfo = await worker(null);
      if (
        packageInfo?.version &&
        /^\d+\.\d+(?:\.\d+)?$/.test(packageInfo.version) &&
        /^[a-f0-9]{64}$/.test(packageInfo.hash)
      ) {
        offer = { version: packageInfo.version, hash: packageInfo.hash };
        report("ready");
      } else report("current");
    } catch {
      report("offline");
    } finally {
      busy = false;
    }
  }
  async function install() {
    busy = true;
    report("starting");
    try {
      if ((await worker(offer, report)) === "changed") return await check();
      offer = null;
      report("current");
    } catch {
      report("failed");
    } finally {
      busy = false;
    }
  }
  return function handle(message, send) {
    if (message.op === "update-status") {
      if (
        state === "idle" ||
        (!busy &&
          Date.now() - lastCheck > (state === "offline" ? 3000 : 15000) &&
          message.check === true)
      )
        return check();
    } else if (message.op === "update-install") {
      if (
        !busy &&
        offer &&
        message.version === offer.version &&
        (state === "ready" || state === "failed")
      )
        return install();
    } else return false;
    send(snapshot());
    return true;
  };
}
const updates = makeUpdater(updateWorker, (message) => {
  const payload = JSON.stringify(message);
  for (const client of server.clients) if (client.readyState === 1) client.send(payload);
});
const server = new WebSocketServer({
  host: "127.0.0.1",
  port: 17864,
  path: "/library",
  maxPayload: 131072,
  perMessageDeflate: false,
  verifyClient: ({ origin }) => origin === "https://xpui.app.spotify.com",
});
server.on("error", () => process.exit(1));
process.stdin.on("end", () => {
  server.close();
  stopRecorder();
});
process.stdin.resume();
server.on("connection", (ws) => {
  const send = (d) => {
    if (ws.readyState === 1) ws.send(JSON.stringify(d));
  };
  ws.on("error", () => {});
  ws.on("message", (raw) => {
    try {
      const d = JSON.parse(raw);
      if (updates(d, send)) return;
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

// created by prism.macroworks.co.uk
// Creator sends only its portrait canvas. Never accept paths or encoder flags from clients.
function enableRecording() {
  const { spawn } = require("node:child_process");
  const home = require("node:os").homedir(),
    videos = path.join(home, "Videos", "Prism");
  function encoder() {
    const packages = path.join(
      home,
      "AppData",
      "Local",
      "Microsoft",
      "WinGet",
      "Packages",
      "Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe",
    );
    const candidates = ["C:\\ffmpeg\\bin\\ffmpeg.exe", "C:\\Program Files\\ffmpeg\\bin\\ffmpeg.exe"];
    if (fs.existsSync(packages))
      for (const dir of fs.readdirSync(packages))
        if (dir.startsWith("ffmpeg-")) candidates.push(path.join(packages, dir, "bin", "ffmpeg.exe"));
    return candidates.find((p) => fs.existsSync(p));
  }
  // created by prism.macroworks.co.uk
  // Only inspect audio around transport events. A quiet verse alone is never a cut.
  // Require a continuous silent interior and keep any audible release or attack.
  function planPauses(events, startMs, endMs, quiet, fps) {
    const edits = [];
    let removed = 0;
    for (const event of events) {
      const from = Math.max(startMs, event.from),
        to = Math.min(endMs, event.to ?? endMs);
      if (to - from < 80 || edits.length >= 128) continue;
      const pad = Math.min(260, (to - from) * 0.35);
      const coreStart = from + pad,
        coreEnd = to - pad;
      if (!quiet(coreStart, coreEnd)) continue;
      let a = coreStart,
        b = coreEnd;
      while (a - 10 >= Math.max(startMs, from - 100) && quiet(a - 10, a)) a -= 10;
      while (b + 10 <= Math.min(endMs, to + 500) && quiet(b, b + 10)) b += 10;
      // Long or entirely quiet passages cannot establish the latency of output.
      if (b >= Math.min(endMs, to + 500) - 10) b = to;
      else while (b + 1 <= endMs && quiet(b, b + 1)) b++;
      while (a - 1 >= Math.max(startMs, from - 100) && quiet(a - 1, a)) a--;
      if (a <= Math.max(startMs, from - 100) + 10) a = from;
      const lo = startMs + Math.floor((a - startMs) / 10) * 10,
        hi = startMs + Math.ceil((b - startMs) / 10) * 10;
      if (lo >= startMs && quiet(lo, a)) a = lo;
      if (hi <= endMs && quiet(b, hi)) b = hi;
      const first = Math.ceil((a - startMs) / 10),
        last = Math.floor((b - startMs) / 10);
      if (last <= first || first < (edits.at(-1)?.last || 0)) continue;
      edits.push({
        first,
        last,
        at: first * 10 - removed,
        resume: Math.max(first * 10, to - startMs - (event.lead || 0) - (b - startMs - last * 10)),
      });
      removed += (last - first) * 10;
    }
    const count = Math.round(((endMs - startMs - removed) * fps) / 1000);
    if (!edits.length || count < 3) return null;
    const ranges = edits.map((e) => "between(n," + e.first + "," + (e.last - 1) + ")").join("+");
    return {
      count,
      timeline: edits.map((e) => [e.at, e.resume]),
      filter: "asetnsamples=n=441:p=0,aselect='not(" + ranges + ")',asetpts=N/SR/TB,apad",
    };
  }
  function audioPlan(folder, events, first, last, fps) {
    if (!events.length) return null;
    const fd = fs.openSync(path.join(folder, "sound.pcm"), "r");
    try {
      const block = Buffer.alloc(32768);
      function quiet(a, b) {
        let pos = Math.round(a * 44.1) * 4,
          end = Math.round(b * 44.1) * 4;
        while (pos < end) {
          const n = fs.readSync(fd, block, 0, Math.min(end - pos, block.length), pos);
          if (!n) break;
          for (let i = 0; i + 1 < n; i += 2) if (Math.abs(block.readInt16LE(i)) > 3) return false;
          pos += n;
        }
        return true;
      }
      return planPauses(events, (first * 1000) / fps, (last * 1000) / fps, quiet, fps);
    } finally {
      fs.closeSync(fd);
    }
  }
  let busy = false;
  const recorder = new WebSocketServer({
    host: "127.0.0.1",
    port: 17866,
    path: "/record",
    maxPayload: 4194304,
    perMessageDeflate: false,
    verifyClient: ({ origin }) => origin === "https://xpui.app.spotify.com",
  });
  recorder.on("error", () => {});
  recorder.on("connection", (socket) => {
    let fps = 60;
    const pauses = [],tags=[];
    const cuts = [0],
      stamp = new Date().toISOString().replace(/[:.]/g, "-");
    let ticker,
      audioOrigin,
      inputFrames = 0,
      trimFrames = 0;
    let startEncoder,
      packetType,
      hardware,
      queue = false,
      armed = false,
      index = 0;
    let captureProcess,
      folder,
      timer,
      start,
      ff,
      pcm,
      closed = false,
      saving = false,
      signal = false,
      encoderProcess,
      target = 0,
      count = 0;
    function finish(message) {
      if (closed) return;
      closed = true;
      clearInterval(ticker);
      if (encoderProcess && encoderProcess.exitCode === null) encoderProcess.kill();
      clearTimeout(timer);
      if (captureProcess) {
        busy = false;
        captureProcess.kill();
      }
      if (pcm !== undefined) {
        fs.closeSync(pcm);
        pcm = undefined;
      }
      if (folder) fs.rm(folder, { recursive: true, force: true, maxRetries: 4 }, () => {});
      if (socket.readyState === 1) {
        socket.send(message);
        socket.close();
      }
    }

    function save() {
      if (saving || closed) return;
      saving = true;
      clearInterval(ticker);
      clearTimeout(timer);
      const end = Math.round(((performance.now() - start) * fps) / 1000);
      if (end - cuts[cuts.length - 1] >= 3) cuts.push(end);
      captureProcess.stdin.end();
      if (!signal) return finish("No Spotify sound detected. Check playback or audio restrictions.");
      if (cuts.length < 2) return finish("Try a longer clip.");
      captureProcess.once("close", (code) => {
        if (closed) return;
        if (code !== 0) return finish("Spotify capture ended unexpectedly.");
        fs.closeSync(pcm);
        pcm = undefined;
        encodeClip();
      });
    }
    // Probe with a generated colour frame before accepting a long render.
    const nvenc = [
      "-c:v",
      "h264_nvenc",
      "-preset",
      "p5",
      "-tune",
      "hq",
      "-rc",
      "vbr",
      "-cq",
      "14",
      "-b:v",
      "0",
    ];
    function probeHardware(exe) {
      const probe = spawn(
        exe,
        [
          "-nostdin",
          "-v",
          "error",
          "-f",
          "lavfi",
          "-i",
          "color=s=1080x1920:r=60",
          "-frames:v",
          "1",
          ...nvenc,
          "-f",
          "null",
          "-",
        ],
        { windowsHide: true, stdio: "ignore", timeout: 5000 },
      );
      probe.on("error", () => {
        hardware = false;
      });
      probe.on("close", (code) => {
        hardware = code === 0;
      });
    }
    function encodeClip() {
      count = 0;
      let plan;
      try {
        plan = audioPlan(folder, pauses, cuts[index], cuts[index + 1], fps);
      } catch {
        return finish("Could not read recording timeline.");
      }
      target = plan?.count ?? cuts[index + 1] - cuts[index];
      if (plan && socket.readyState === 1) socket.send("timeline:" + JSON.stringify(plan.timeline));
      const output = "Prism-" + stamp + (queue ? "-" + String(index + 1).padStart(2, "0") : "") + ".mp4";
      encoderProcess = null;
      packetType = null;
      if (socket.readyState === 1) socket.send("render:" + target);
      timer = setTimeout(() => finish("Render timed out."), 120000);
      function openEncoder(direct) {
        socket.send("encoder:" + (direct ? "GPU" : hardware ? "NVENC" : "CPU"));
        // Annex B packets carry no container timestamps. Assign every frame
        // one output tick at the export rate before MP4 muxing.

        encoderProcess = spawn(
          ff,
          [
            "-nostdin",
            "-n",
            "-probesize",
            "32",
            "-analyzeduration",
            "0",
            "-f",
            direct ? "h264" : "image2pipe",
            "-framerate",
            String(fps),
            ...(direct ? [] : ["-vcodec", "mjpeg"]),
            "-i",
            "pipe:0",
            "-f",
            "s16le",
            "-ar",
            "44100",
            "-ac",
            "2",
            "-ss",
            (cuts[index] / fps).toFixed(6),
            "-i",
            "sound.pcm",
            "-t",
            (target / fps).toFixed(6),
            "-af",
            plan?.filter ?? "apad",
            ...(direct
              ? [
                  "-c:v",
                  "copy",
                  "-video_track_timescale",
                  String(fps * 1000),
                  "-bsf:v",
                  `h264_metadata=level=${fps === 90 ? "5.1" : "4.2"},setts=pts=N/(${fps}*TB):dts=N/(${fps}*TB):duration=1/(${fps}*TB)`,
                ]
              : [
                  "-vf",
                  "format=yuv420p",
                  "-fps_mode",
                  "passthrough",
                  ...(hardware ? nvenc : ["-c:v", "libx264", "-preset", "veryfast", "-crf", "16"]),
                ]),
            "-c:a",
            "aac",
            "-b:a",
            "256k",
            "-movflags",
            "+faststart",
            ...(tags[index]?["-metadata","comment=Prism:"+tags[index]]:[]),
            "clip.mp4",
          ],
          { cwd: folder, windowsHide: true, stdio: ["pipe", "ignore", "ignore"] },
        );
        encoderProcess.on("error", () => finish("Could not start FFmpeg."));
        encoderProcess.stdin.on("error", () => finish("Video encoding failed."));
        encoderProcess.on("close", (result) => {
          if (closed) return;
          if (result || count !== target) return finish("MP4 export failed. Check free disk space.");
          clearTimeout(timer);
          fs.rename(path.join(folder, "clip.mp4"), path.join(videos, output), (err) => {
            if (err) return finish("Could not save MP4.");
            if (++index === cuts.length - 1)
              return finish(
                queue
                  ? "Saved " + index + " MP4" + (index === 1 ? "" : "s") + " in Videos / Prism"
                  : "Saved in Videos / Prism · " + output,
              );
            if (socket.readyState !== 1) return finish("");
            socket.send("saved:" + index);
            encodeClip();
          });
        });
      }
      startEncoder = openEncoder;
    }
    socket.on("error", () => {});
    socket.on("close", () => {
      if (!target || count !== target) finish("");
    });
    socket.on("message", (data, binary) => {
      if (closed) return;
      try {
        if (saving) {
          if (!binary && String(data) === "stop") return;
          if (!binary || data.length < 12 || !startEncoder) return finish("Missing frame data.");
          const type =
            data.readUInt16BE(0) === 0xffd8
              ? "jpeg"
              : data.readUInt32BE(0) === 1 || data.readUIntBE(0, 3) === 1
                ? "avc"
                : null;
          if (!type || (packetType && type !== packetType)) return finish("Invalid video format.");
          if (!packetType) {
            packetType = type;
            startEncoder(type === "avc");
          }
          if (!encoderProcess || count >= target || encoderProcess.stdin.writableLength > 24000000)
            return finish("Invalid video frame.");
          timer.refresh();
          const n = ++count;
          encoderProcess.stdin.write(data, (err) => {
            if (!err && !closed && socket.readyState === 1) socket.send("ack:" + n);
          });
          if (count === target) {
            encoderProcess.stdin.end();
            socket.send("Encoding MP4…");
          }
          return;
        }

        if (!captureProcess) {
          const command = binary ? "" : String(data);
          queue = command === "queue" || command === "queue90";
          fps = command.endsWith("90") ? 90 : 60;
          if ((!queue && command !== "start" && command !== "start90") || busy)
            return finish("Recorder unavailable or busy.");
          ff = encoder();
          if (!ff) return finish("Install FFmpeg using winget install Gyan.FFmpeg");
          probeHardware(ff);
          fs.mkdirSync(videos, { recursive: true });
          folder = fs.mkdtempSync(path.join(videos, ".capture-"));
          pcm = fs.openSync(path.join(folder, "sound.pcm"), "wx");
          captureProcess = spawn(path.join(__dirname, "..", "Prism.exe"), ["--record"], {
            windowsHide: true,
            stdio: ["pipe", "pipe", "ignore"],
          });
          busy = true;
          timer = setTimeout(() => finish("Audio startup timed out."), 8000);
          captureProcess.stdin.on("error", () => {});
          captureProcess.on("error", () => finish("Could not launch Prism audio."));
          captureProcess.on("close", () => {
            if (!saving) finish("Spotify capture unavailable. Try Windows 11 and local playback.");
          });
          captureProcess.stdout.on("data", (buf) => {
            if (closed) return;
            try {
              if (!armed) {
                if (buf[0] !== 1) return finish("Audio startup failed.");
                buf = buf.subarray(1);
                armed = true;
                audioOrigin = performance.now();
                if (!queue) start = audioOrigin;
                clearTimeout(timer);
                timer = setTimeout(
                  () => {
                    if (queue) return finish("Press Record again when ready to play.");
                    try {
                      save();
                    } catch {
                      finish("Export failed.");
                    }
                  },
                  queue ? 300000 : 180000,
                );
                socket.send("ready");
                ticker = setInterval(() => {
                  if (!closed && !saving && socket.readyState === 1 && !socket.bufferedAmount)
                    socket.send("clock:" + (start === undefined ? -1 : performance.now() - start));
                }, 8);
              }
              const first = inputFrames;
              inputFrames += buf.length;
              if (start === undefined) return;
              // Queue mode can wait several minutes for Play. Cut on the sample clock,
              // including any silence received in a later packet, not on pipe read boundaries.
              if (first < trimFrames * 4)
                buf = buf.subarray(Math.min(buf.length, trimFrames * 4 - first));
              if (!signal) signal = buf.some((v) => v !== 0);
              fs.writeSync(pcm, buf);
            } catch {
              finish("Audio write failed. Check disk space.");
            }
          });
          return;
        }
        if (queue && armed && !binary && String(data) === "begin" && start === undefined) {
          start = performance.now();
          trimFrames = Math.round((start - audioOrigin) * 44.1);
          clearTimeout(timer);
          timer = setTimeout(() => {
            socket.send("limit");
            timer = setTimeout(() => finish("Queue timeout."), 4000);
          }, 3600000);
          return;
        }
        if (start === undefined) return finish("Cancelled.");
if(!binary && /^track:[a-zA-Z0-9]{22}:[0-9]{1,9}$/.test(String(data))){tags[cuts.length-1]=String(data).slice(6);return;}
        if (!binary && (String(data) === "suspend" || /^resume:[0-9]{1,3}$/.test(String(data)))) {
          const time = performance.now() - start,
            last = pauses.at(-1);
          if (String(data) === "suspend") {
            if ((!last || last.to !== undefined) && pauses.length < 1024) pauses.push({ from: time });
          } else if (last && last.to === undefined) {
            last.to = time;
            last.lead = Math.min(180, Number(String(data).slice(7)));
          }
          return;
        }
        if (queue && !binary && String(data) === "mark") {
          const frame = Math.round(((performance.now() - start) * fps) / 1000);
          if (frame - cuts[cuts.length - 1] < 3 || cuts.length >= 99)
            return finish("Invalid song boundary.");
          cuts.push(frame);
          socket.send("cut:" + frame);
          return;
        }
        if (!binary && String(data) === "stop") return save();
        return finish("Unexpected recording message.");
      } catch {
        finish("Recording failed. Check your Videos folder.");
      }
    });
  });
  return () => {
    recorder.close();
    for (const conn of recorder.clients) conn.terminate();
    for (const conn of server.clients) conn.terminate();
  };
}
const stopRecorder = enableRecording();
