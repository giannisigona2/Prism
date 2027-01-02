// created by prism.macroworks.co.uk
"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  crypto = require("node:crypto"),
  http = require("node:http"),
  { spawn } = require("node:child_process"),
  { pipeline } = require("node:stream/promises"),
  { WebSocketServer } = require("ws"),
  { lookup } = require("./lookup.cjs"),
  {
    analyse,
    align,
    finish,
    matches,
    forceWords,
    emissions,
    onClock,
    combinePasses,
  } = require("./timeline.cjs");
const root = path.dirname(__dirname),
  home = os.homedir(),
  tracks = path.join(root, "data", "Tracks"),
  engine = path.join(root, "data", "CreatorAI"),
  launcher = path.join(root, "Prism Creator.exe");
const uid = () => crypto.randomBytes(16).toString("hex");
const bin = (name) => {
  const pkg = path.join(home, "AppData/Local/Microsoft/WinGet/Packages");
  for (const folder of [
    "C:/ffmpeg/bin",
    "C:/Program Files/ffmpeg/bin",
    ...(fs.existsSync(pkg)
      ? fs
          .readdirSync(pkg)
          .filter((x) => x.startsWith("Gyan.FFmpeg"))
          .map((x) => path.join(pkg, x, "bin"))
      : []),
    ...(process.env.PATH || "").split(path.delimiter),
  ]) {
    const file = path.resolve(folder, name + ".exe");
    if (fs.existsSync(file)) return file;
  }
  throw Error("Install FFmpeg with ffprobe to use Creator.");
};
const ff = () => bin("ffmpeg"),
  probe = () => bin("ffprobe");
function run(exe, args, { input, cwd = root, signal, max = 240e6 } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(exe, args, { windowsHide: true, cwd, signal }),
      out = [];
    let err = "",
      size = 0;
    p.stdout.on("data", (b) => {
      size += b.length;
      if (size > max) p.kill();
      else out.push(b);
    });
    p.stderr.on("data", (b) => (err = (err + b).slice(-500)));
    p.stdin.on("error", () => {});
    p.on("error", reject);
    p.on("close", (code) =>
      code === 0 && size <= max
        ? resolve(Buffer.concat(out))
        : reject(Error(err || "Local process failed: " + path.basename(exe))),
    );
    p.stdin.end(input);
  });
}
const modelFiles = [
  [
    "https://files.pythonhosted.org/packages/c0/4c/deb0861f7da9696f8a255f1731bb73e9412cca29c4b3888a3fcb2a930a59/vosk-0.3.45-py3-none-win_amd64.whl",
    "6994ddc68556c7e5730c3b6f6bad13320e3519b13ce3ed2aa25a86724e7c10ac",
  ],
  [
    "https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip",
    "30f26242c4eb449f948e42cb302dd7a686cb29a3423a8367f99ff41780942498",
  ],
];
let install;
async function prepareAI() {
  if (fs.existsSync(path.join(engine, "ready-1"))) return;
  fs.mkdirSync(engine, { recursive: true });
  for (const [url, digest] of modelFiles) {
    const response = await fetch(url, { signal: AbortSignal.timeout(180000) });
    if (!response.ok) throw Error("Local model download failed. Check connection and retry.");
    const data = Buffer.from(await response.arrayBuffer());
    if (crypto.createHash("sha256").update(data).digest("hex") !== digest)
      throw Error("Local model checksum mismatch");
    const file = path.join(engine, uid() + ".zip");
    fs.writeFileSync(file, data, { flag: "wx" });
    try {
      await run(path.join(process.env.SystemRoot, "System32", "tar.exe"), ["-xf", file, "-C", engine]);
    } finally {
      fs.unlinkSync(file);
    }
  }
  fs.writeFileSync(path.join(engine, "ready-1"), "1");
}
async function speech(raw, signal) {
  install ??= prepareAI().catch((e) => {
    install = null;
    throw e;
  });
  await install;
  return JSON.parse(await run(launcher, ["--align"], { cwd: engine, input: raw, signal })).flatMap(
    (s) => s.result || [],
  );
}

const acousticPacks = [
  [
    "https://huggingface.co/Xenova/wav2vec2-base-960h/resolve/a19f851b3d42865797e410752b4c570c871e4825/onnx/model_quantized.onnx",
    "cd5040c147381580ed73258143dd8e0c28e800a09e74ee42ee2b3e8cb4d760a3",
    "model.onnx",
  ],
  [
    "https://registry.npmjs.org/onnxruntime-node/-/onnxruntime-node-1.20.1.tgz",
    "0d8e3928e14fd4e2bdcf4feabbd5db689ba980ccabb9c806f43a303cdc13c5a5",
    "onnxruntime-node",
  ],
  [
    "https://registry.npmjs.org/onnxruntime-common/-/onnxruntime-common-1.20.1.tgz",
    "57773ec29c9087ce3441eb9cdd999dfaad3138b1f579930fc8d8198de05e7244",
    "onnxruntime-common",
  ],
];
async function acousticEngine(signal) {
  const dest = path.join(engine, "english-ctc-1");
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(engine, { recursive: true });
    const tmp = fs.mkdtempSync(path.join(engine, "install-"));
    try {
      for (const [url, sha, name] of acousticPacks) {
        const r = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(300000)]) });
        if (!r.ok) throw Error("Speech model download failed (" + r.status + "). Retry when connected.");
        const data = Buffer.from(await r.arrayBuffer());
        if (crypto.createHash("sha256").update(data).digest("hex") !== sha)
          throw Error("Speech model checksum mismatch");
        const file = path.join(tmp, name);
        fs.writeFileSync(file, data, { flag: "wx" });
        if (name === "model.onnx") continue;
        const dir = path.join(tmp, "node_modules", name);
        fs.mkdirSync(dir, { recursive: true });
        const parts =
          name === "onnxruntime-node"
            ? ["package/bin/napi-v3/win32/x64", "package/dist", "package/package.json"]
            : [];
        await run(
          path.join(process.env.SystemRoot, "System32", "tar.exe"),
          ["-xzf", file, "-C", dir, "--strip-components=1", ...parts],
          { signal },
        );
        fs.unlinkSync(file);
      }
      if (!fs.existsSync(dest)) fs.renameSync(tmp, dest);
    } finally {
      fs.rmSync(tmp, { force: true, recursive: true });
    }
  }
  return {
    ort: require(path.join(dest, "node_modules", "onnxruntime-node")),
    model: path.join(dest, "model.onnx"),
  };
}

const valid = (id) => /^[a-zA-Z0-9]{22}$/.test(id || "");
function cache(id) {
  if (!valid(id)) return;
  try {
    const data = JSON.parse(fs.readFileSync(path.join(tracks, id, "words.json")));
    if (!data.rejected && data.rows?.length) return data;
  } catch {}
}
// Read public track details only. Never resolve previews or media streams.
async function metadata(id) {
  const info = {};
  try {
    const r = await fetch("https://open.spotify.com/embed/track/" + id, {
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) return info;
    const match = (await r.text()).match(/<script[^>]+__NEXT_DATA__[^>]*>(.*?)<\/script>/s);
    if (!match) return info;
    const e = JSON.parse(match[1]).props.pageProps.state.data.entity;
    if (e.id !== id || e.type !== "track" || !(e.duration > 0 && e.duration <= 3605000)) return info;
    info.title = e.title || e.name;
    info.artist = e.artists?.[0]?.name;
    info.duration = e.duration / 1000;
    const v = e.visualIdentity;
    const hex = (c) =>
      "#" + [c.red, c.green, c.blue].map((x) => Number(x).toString(16).padStart(2, "0")).join("");
    if (v?.backgroundBase && v.textSubdued) info.colors = [hex(v.textSubdued), hex(v.backgroundBase)];
    const images = v?.image;
    const item = Array.isArray(images)
      ? images.sort((a, b) => (b.maxWidth || b.width) - (a.maxWidth || a.width))[0]
      : images;
    const url = item?.url || item?.sources?.[0]?.url || item;
    if (
      /^https:\/\/(?:i\.scdn\.co|image-cdn-[a-z0-9]+\.spotifycdn\.com)\/image\/[a-fA-F0-9]+$/.test(url)
    ) {
      const image = await fetch(url, { signal: AbortSignal.timeout(6000), redirect: "error" });
      if (image.ok && image.headers.get("content-type")?.startsWith("image/jpeg")) {
        const bytes = Buffer.from(await image.arrayBuffer());
        if (bytes.length <= 2e6) info.art = "data:image/jpeg;base64," + bytes.toString("base64");
      }
    }
  } catch {}
  return info;
}
async function sheet(id) {
  const saved = cache(id);
  const info = await metadata(id);
  if (saved) return { ...info, ...saved };
  let lines;
  const { best } = await lookup(
    { id, title: info.title || "", artist: info.artist || "", duration: info.duration || 3600 },
    () => {},
    () => {},
    (x) => (lines = x),
  );
  const rows = best?.rows || lines;
  if (!rows?.length)
    throw Error(
      "Skipped · No reliable timing sheet for this link. Open the song in Prism to cache timings.",
    );
  return {
    ...info,
    rows,
    duration: info.duration || rows.at(-1).end || rows.at(-1).start + 3,
    approx: !info.duration,
  };
}
const mediaArgs = [
  "-v",
  "error",
  "-protocol_whitelist",
  "file",
  "-f",
  "mov",
  "-enable_drefs",
  "0",
  "-use_absolute_path",
  "0",
];
// Prepare one AAC master. The meter, vocal aligner and final mux all read this same file.
async function importMp3(source, dest, signal) {
  await run(
    ff(),
    [
      "-nostdin",
      "-v",
      "error",
      "-xerror",
      "-protocol_whitelist",
      "file",
      "-f",
      "mp3",
      "-i",
      source,
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-vn",
      "-t",
      "3607",
      "-c:a",
      "aac",
      "-b:a",
      "320k",
      "-ar",
      "48000",
      "-f",
      "ipod",
      "-n",
      dest,
    ],
    { signal },
  );
  return inspect(dest, signal);
}
async function inspect(file, signal) {
  const info = JSON.parse(
    await run(
      probe(),
      [
        ...mediaArgs,
        "-show_entries",
        "stream=codec_type,codec_name,duration,start_time:format_tags=comment",
        "-of",
        "json",
        file,
      ],
      { signal, max: 65536 },
    ),
  );
  const audio = info.streams.find((t) => t.codec_type === "audio");
  if (!audio || !(+audio.duration > 0 && audio.duration <= 3605))
    throw Error("Skipped · Use an MP3 or MP4 with audio up to one hour.");
  const tag = String(info.format?.tags?.comment || "").match(/Prism:([a-zA-Z0-9]{22}):(\d+)/);
  return {
    id: tag?.[1],
    offset: tag ? +tag[2] / 1000 : undefined,
    codec: audio.codec_name,
    duration: +audio.duration,
  };
}
function findLocal(heard, duration) {
  const candidates = [];
  for (const id of fs.existsSync(tracks) ? fs.readdirSync(tracks) : []) {
    const saved = cache(id);
    if (!saved) continue;
    const match = matches(saved.rows, heard, duration);
    if (match) candidates.push({ id, score: match.score });
  }
  candidates.sort((a, b) => b.score - a.score);
  return candidates.length && !(candidates[1]?.score >= candidates[0].score * 0.85)
    ? candidates[0].id
    : null;
}
async function localSource(id, folder, signal) {
  const candidates = [];
  for (const dir of new Set([path.join(home, "Videos", "Prism"), folder].filter(Boolean))) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!f.isFile() || f.name.endsWith(".part.mp4") || !/^Prism-.*\.mp4$/i.test(f.name)) continue;
      signal.throwIfAborted();
      const file = path.join(dir, f.name);
      try {
        const meta = await inspect(file, signal);
        if (meta.id === id) candidates.push({ file, ...meta });
      } catch (e) {
        signal.throwIfAborted();
      }
    }
  }
  return candidates.sort((a, b) => b.duration - a.duration || a.offset - b.offset)[0]?.file;
}
async function prepare(job, signal) {
  let { id, file } = job;
  const warnings = [];
  if (!file) {
    if (!valid(id)) throw Error("Invalid Spotify link");
    if (!job.silent)
      throw Error("Needs audio · No matching recording with sound. Import your MP3 or MP4 to continue.");
    const data = await sheet(id);
    if (data.approx) warnings.push("Length estimated from last lyric");
    return {
      id,
      art: data.art,
      colors: data.colors,
      title: data.title || "Spotify track",
      duration: data.duration,
      rows: finish(data.rows, data.duration),
      levels: [],
      warnings,
    };
  }
  const meta = await inspect(file, signal);
  job.meta = meta;
  const raw = await run(
    ff(),
    [
      "-nostdin",
      ...mediaArgs,
      "-i",
      file,
      "-map",
      "0:a:0",
      "-ac",
      "1",
      "-ar",
      "16000",
      "-f",
      "s16le",
      "pipe:1",
    ],
    { signal },
  );
  const duration = raw.length / 32000;
  const { gaps } = analyse(raw);
  const levels = String(await run(path.join(root, "Prism.exe"), ["--meter"], { input: raw, signal }))
    .trim()
    .split(/\r?\n/)
    .map((line) => JSON.parse(line));
  if (levels.length !== Math.ceil(raw.length / 640) || !levels.some((x) => x.level > 0.001))
    throw Error("Skipped · No audible signal");
  if (gaps.length)
    warnings.push(
      "Possible source gaps kept at " +
        gaps
          .slice(0, 6)
          .map((t) => t.toFixed(2) + "s")
          .join(", "),
    );
  const heard = (job.heard ??= await speech(raw, signal));
  id = id || meta.id || findLocal(heard, duration);
  if (!valid(id)) throw Error("Needs link · Paste the matching Spotify link");
  const data = await sheet(id);
  const known = meta.id === id ? meta.offset : undefined;
  let match = matches(data.rows, heard, duration, known) || matches(data.rows, heard, duration);
  const lineOnly =
    !data.words ||
    /lrclib|line.sync/i.test(data.source || "") ||
    data.rows.some((r) => !r.slots?.length);
  const sparse =
    !match ||
    match.anchors.length <
      0.85 *
        match.words.filter((w) => w.time >= match.offset && w.time < match.offset + duration).length;
  if (sparse || lineOnly || Math.abs(match.offset - (known ?? 0)) > 1) {
    try {
      const { ort, model } = await acousticEngine(signal);
      const passes = [];
      const variants = [
        ["", 1, 0],
        ["adelay=470:all=1", 1, 0.47],
        ["highpass=f=85,asetrate=15360,aresample=16000,adelay=210:all=1", 0.96, 0.21],
        ["asetrate=16640,aresample=16000,adelay=130:all=1", 1.04, 0.13],
        ["highpass=f=110,adelay=730:all=1", 1, 0.73],
      ];
      const frames = Math.ceil(raw.length / 640);
      for (const [i, [filter, speed, lead]] of variants.entries()) {
        job.progress = "Vocal alignment · Pass " + (i + 1) + " of " + variants.length;
        signal.throwIfAborted();
        const input = filter
          ? await run(
              ff(),
              [
                "-v",
                "error",
                "-f",
                "s16le",
                "-ar",
                "16000",
                "-ac",
                "1",
                "-i",
                "pipe:0",
                "-af",
                filter,
                "-f",
                "s16le",
                "pipe:1",
              ],
              { input: raw, signal },
            )
          : raw;
        const z = onClock(await emissions(ort, model, input, signal), frames, speed, lead);
        const result = forceWords(data.rows, z, duration, known);
        if (result) passes.push(result);
        const forced = combinePasses(passes, duration);
        if (!forced) continue;
        if (!match || forced.anchors.length > match.anchors.length) match = forced;
        const visible = match.words.filter(
          (w) => w.time >= match.offset && w.time < match.offset + duration,
        );
        if (match.anchors.length >= visible.length) break;
      }
    } catch (e) {
      signal.throwIfAborted();
      if (!match) throw Error("Local word alignment failed. " + e.message);
      warnings.push("Retained the best completed pass. " + e.message);
    }
  }
  if (!match)
    throw Error(
      "Skipped · Vocals still do not match after local word alignment. Check the track version.",
    );
  const rows = align(match, duration);
  const slots = rows.flatMap((r) => r.slots);
  const direct = slots.filter((w) => w.basis === "aligned").length;
  if (match.evidence && data.rows.length > rows.length)
    warnings.push("Only the matching portion of this recording was timed.");
  if (!rows.length) throw Error("Skipped · No matching vocals");
  return {
    id,
    art: data.art,
    colors: data.colors,
    title: data.title || "Imported recording",
    duration,
    rows,
    levels,
    warnings,
    offset: match.offset,
    anchors: direct,
    estimated: slots.length - direct,
    method: match.evidence ? (match.passes || 1) + " acoustic passes" : "Speech match",
  };
}

// Check decoded frames against compact brightness maps sampled before encoding.
async function verify(file, job, maps, signal) {
  const { fps, duration } = job.plan,
    total = Math.ceil(fps * duration);
  const info = JSON.parse(
    await run(
      probe(),
      [
        "-v",
        "error",
        "-show_entries",
        "stream=codec_type,width,height,nb_frames,duration,r_frame_rate,start_time",
        "-of",
        "json",
        file,
      ],
      { signal },
    ),
  );
  const v = info.streams.find((x) => x.codec_type === "video"),
    a = info.streams.find((x) => x.codec_type === "audio");
  if (
    !v ||
    v.width !== 1080 ||
    v.height !== 1920 ||
    +v.nb_frames !== total ||
    v.r_frame_rate !== fps + "/1" ||
    Math.abs(+v.duration - duration) > 1 / fps + 0.002 ||
    !!job.file !== !!a
  )
    throw Error("Frame count or duration mismatch");
  if (a) {
    if (Math.abs(+a.duration - duration) > 0.06 || Math.abs(+a.start_time) > 0.06)
      throw Error("Audio duration or start mismatch");
    const hash = async (path) =>
      String(
        await run(
          ff(),
          ["-nostdin", "-v", "error", "-i", path, "-map", "0:a:0", "-f", "hash", "-hash", "sha256", "-"],
          { signal },
        ),
      );
    if ((await hash(file)) !== (await hash(job.file))) throw Error("Audio changed during export");
  }
  const times = String(
    await run(
      probe(),
      [
        "-v",
        "error",
        "-select_streams",
        "v:0",
        "-show_entries",
        "packet=pts_time",
        "-of",
        "csv=p=0",
        file,
      ],
      { signal },
    ),
  )
    .trim()
    .split(/\r?\n/)
    .map(parseFloat)
    .sort((a, b) => a - b);
  if (
    times.length !== total ||
    times.some((t, i) => !Number.isFinite(t) || Math.abs(t - i / fps) > 0.001)
  )
    throw Error("Video timing mismatch");
  const pixels = await run(
    ff(),
    [
      "-nostdin",
      "-v",
      "error",
      "-xerror",
      "-i",
      file,
      "-an",
      "-vf",
      "scale=18:32:flags=area,format=gray",
      "-fps_mode",
      "passthrough",
      "-f",
      "rawvideo",
      "pipe:1",
    ],
    { signal },
  );
  if (pixels.length !== 576 * total || maps.length !== total) throw Error("Incomplete verification");
  for (let i = 0; i < total; i++) {
    const ref = maps[i];
    let err = 0,
      peak = 0,
      delta = 0,
      refDelta = 0;
    for (let j = 0; j < 576; j++) {
      const k = i * 576 + j;
      peak = Math.max(peak, pixels[k]);
      if (j >= 180 && j < 396) err += Math.abs(pixels[k] - ref[j]);
      if (i) {
        delta += Math.abs(pixels[k] - pixels[k - 576]);
        refDelta += Math.abs(ref[j] - maps[i - 1][j]);
      }
    }
    if (peak < 7 || err / 216 > 22 || (delta < 10 && refDelta > 1300))
      throw Error("Unexpected frame at " + (i / fps).toFixed(3) + "s");
  }
}
function checkSpace(dir, plan, available) {
  if (available === undefined) {
    const { bavail, bsize } = fs.statfsSync(dir);
    available = bavail * bsize;
  }
  const required =
    Math.ceil(((plan.duration * ((plan.fps === 90 ? 87000000 : 58000000) + 512000)) / 8) * 1.05) +
    134217728;
  if (available < required)
    throw Error(
      "Low disk space · " +
        path.parse(dir).root +
        " has " +
        (available / 1e9).toFixed(2) +
        " GB free. Allow " +
        (required / 1e9).toFixed(2) +
        " GB. Choose another drive in Save to and retry.",
    );
  return required;
}
function encoderError(problem, code) {
  if (/no space left|disk full|not enough space|insufficient disk/i.test(problem))
    return Error("Low disk space · Choose another drive in Save to and retry.");
  return Error(
    "FFmpeg stopped (" + code + "). " + (problem.trim() || "Check the output drive and source file."),
  );
}
function render(ws, job, signal, done) {
  let proc,
    count = 0,
    maps = [],
    ended = false,
    problem = "",
    aborted = false;
  const { fps, duration } = job.plan,
    total = Math.ceil(fps * duration),
    out = path.join(job.folder, "Prism-" + job.key + "-" + uid().slice(0, 6) + ".mp4");
  const tmp = out + ".part.mp4";
  const tell = (x) => {
    if (ws.readyState === 1) ws.send(x);
  };
  function fail(err) {
    if (aborted) return;
    aborted = true;
    if (proc && proc.exitCode === null) {
      proc.once("close", () => fs.rm(tmp, { force: true }, () => {}));
      proc.kill();
    }
    tell("error:" + err.message);
    ws.close();
    fs.rm(tmp, { force: true, maxRetries: 2 }, () => {});
    done();
  }
  signal.addEventListener("abort", () => fail(Error("Cancelled")), { once: true });
  ws.on("error", fail);
  ws.on("close", () => {
    if (!ended) fail(Error("Disconnected"));
  });
  function start(h264) {
    const args = [
      "-nostdin",
      "-v",
      "error",
      "-n",
      "-probesize",
      "32",
      "-analyzeduration",
      "0",
      "-f",
      h264 ? "h264" : "image2pipe",
      "-framerate",
      String(fps),
      ...(h264 ? [] : ["-c:v", "mjpeg"]),
      "-i",
      "pipe:0",
    ];
    if (job.file) args.push("-i", job.file, "-map", "0:v", "-map", "1:a:0", "-c:a", "copy");
    args.push(
      ...(h264
        ? [
            "-c:v",
            "copy",
            "-video_track_timescale",
            String(fps * 1000),
            "-bsf:v",
            "h264_metadata=level=" +
              (fps === 90 ? "5.1" : "4.2") +
              ",setts=pts=N/(" +
              fps +
              "*TB):dts=N/(" +
              fps +
              "*TB):duration=1/(" +
              fps +
              "*TB)",
          ]
        : ["-vf", "format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "15"]),
      "-metadata",
      "comment=Prism:" + job.plan.id + ":" + Math.max(0, Math.round((job.plan.offset || 0) * 1000)),
      "-movflags",
      "+faststart",
      tmp,
    );
    proc = spawn(ff(), args, { windowsHide: true });
    proc.stderr.on("data", (b) => (problem = (problem + b).slice(-1200)));
    proc.on("error", fail);
    proc.stdin.on("error", (err) => {
      // A closed encoder pipe is a symptom. Wait for stderr and the exit status.
      if (err.code === "EPIPE" || err.code === "ERR_STREAM_DESTROYED") {
        setTimeout(() => {
          if (!ended && !aborted && proc.exitCode === null) fail(encoderError(problem, "closed pipe"));
        }, 3500).unref();
      } else fail(err);
    });
    proc.on("close", async (code) => {
      if (aborted) return;
      try {
        if (code || count !== total) throw encoderError(problem, code);
        tell("checking");
        await verify(tmp, job, maps, signal);
        signal.throwIfAborted();
        fs.renameSync(tmp, out);
        ended = true;
        tell("saved:" + path.basename(out));
        ws.close();
        done();
      } catch (e) {
        fail(e);
      }
    });
  }
  ws.on("message", (data, binary) => {
    try {
      if (!binary) {
        const msg = String(data);
        if (!msg.startsWith("map:")) throw Error("Unexpected frame metadata");
        const [_, i, payload] = msg.split(":");
        const map = Buffer.from(payload || "", "base64");
        if (+i !== maps.length || map.length !== 576 || maps.length >= total)
          throw Error("Frame order mismatch");
        maps.push(map);
        return;
      }
      if (count >= total || data.length < 4) throw Error("Unexpected frame");
      if (!proc) start(data.readUInt16BE() !== 0xffd8);
      if (aborted || proc.stdin.destroyed) return;
      if (proc.stdin.writableLength > 32000000) throw Error("Encoder overloaded");
      const n = ++count;
      proc.stdin.write(data, (e) => {
        if (!e) tell("ack:" + n);
      });
      if (n === total) proc.stdin.end();
    } catch (e) {
      fail(e);
    }
  });
  tell("ready");
}

function serve() {
  const secret = uid(),
    prefix = "/" + secret + "/",
    jobs = new Map(),
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), "PrismCreator-"));
  let folder = path.join(home, "Videos", "Prism"),
    origin,
    last = Date.now();
  fs.mkdirSync(folder, { recursive: true });
  const staticFiles = [
    "creator.html",
    "desk.js",
    "stage.html",
    "stage.js",
    "Prism.js",
    "../assets/prism.svg",
  ];
  const server = http.createServer(async (req, res) => {
    const reply = (x, code = 200) => {
      if (!res.destroyed && !res.writableEnded) {
        if (!res.headersSent) res.writeHead(code, { "Content-Type": "application/json" });
        res.end(JSON.stringify(x));
      }
    };
    try {
      if (
        !req.url.startsWith(prefix) ||
        "http://" + req.headers.host !== origin ||
        (req.headers.origin && req.headers.origin !== origin)
      )
        return reply({}, 403);
      const route = req.url.slice(prefix.length) || "creator.html";
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; worker-src blob:; connect-src 'self' ws://" +
          req.headers.host +
          "; frame-ancestors 'self'; object-src 'none'",
      );
      res.setHeader("Referrer-Policy", "no-referrer");
      res.setHeader("Cache-Control", "no-store");
      if (staticFiles.includes(route) && req.method === "GET") {
        res.setHeader(
          "Content-Type",
          route.endsWith(".js") ? "text/javascript" : "text/html; charset=utf-8",
        );
        return res.end(fs.readFileSync(path.join(__dirname, route)));
      }
      if (req.method !== "POST" || req.headers["x-prism"] !== "creator") return reply({}, 403);
      last = Date.now();
      if (route === "ping") return reply({ folder });
      if (route === "folder") {
        const selection = String(await run(launcher, ["--folder"])).replace(/^\uFEFF/, "");
        if (selection && fs.statSync(selection).isDirectory()) folder = selection;
        return reply({ folder });
      }
      const [op, key] = route.split("/");
      if (!/^[a-f0-9-]{36}$/.test(key)) throw Error("Invalid job");
      if (op === "mp3" || op === "upload") {
        if (jobs.get(key)?.busy || jobs.get(key)?.uploaded) throw Error("File already in use");
        const mp3 = op === "mp3";
        const file = path.join(tmp, uid() + (mp3 ? ".m4a" : ".mp4"));
        const source = mp3 ? path.join(tmp, uid() + ".mp3") : file;
        try {
          await pipeline(req, fs.createWriteStream(source, { flags: "wx" }));
          if (mp3) await importMp3(source, file, AbortSignal.timeout(600000));
          jobs.set(key, { key, file, uploaded: true, mp3 });
        } catch (e) {
          await fs.promises.rm(file, { force: true });
          if (mp3) throw Error("MP3 import failed. " + e.message.slice(-220));
          throw e;
        } finally {
          if (mp3) await fs.promises.rm(source, { force: true });
        }
        return reply({ ok: true });
      }
      const job = jobs.get(key) || { key };
      jobs.set(key, job);
      if (op === "status") return reply({ progress: job.progress });
      if (op === "cancel" || op === "remove") {
        job.ctrl?.abort();
        if (op === "remove") {
          jobs.delete(key);
          if (job.uploaded) fs.rm(job.file, { force: true }, () => {});
        }
        return reply({});
      }
      if (op === "prepare") {
        let raw = "";
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 4000) throw Error("Too much data");
        }
        const opts = JSON.parse(raw);
        job.id = valid(opts.id) ? opts.id : null;
        job.ctrl = new AbortController();
        job.plan = null;
        job.silent = opts.silent === true && !job.uploaded;
        if (!job.uploaded) {
          const source =
            !job.silent && job.id ? await localSource(job.id, folder, job.ctrl.signal) : null;
          if (source !== job.file) job.heard = null;
          job.file = source;
        }
        const keepAlive = setInterval(() => {
          if (!res.destroyed && !res.writableEnded) {
            if (!res.headersSent) res.writeHead(200, { "Content-Type": "application/json" });
            res.write(" ");
          }
        }, 15000);
        job.progress = "Checking audio and lyrics";
        try {
          job.plan = await prepare(job, job.ctrl.signal);
        } finally {
          clearInterval(keepAlive);
          job.progress = null;
        }
        job.plan.hasAudio = !!job.file;
        if (job.file && !job.uploaded) job.plan.recording = path.basename(job.file);
        if (
          !job.plan.rows.length ||
          !Number.isFinite(job.plan.duration) ||
          job.plan.duration <= 0 ||
          job.plan.duration > 3605
        )
          throw Error("Skipped · Invalid timeline");
        return reply(job.plan);
      }
      if (op === "begin" && job.plan && !job.busy) {
        if (!job.file && !job.silent) throw Error("Audio required");
        job.plan.fps = req.headers["x-fps"] === "90" ? 90 : 60;
        job.ctrl = new AbortController();
        checkSpace(folder, job.plan);
        job.folder = folder;
        return reply({ ok: true });
      }
      reply({}, 404);
    } catch (e) {
      reply({ error: e.message }, 400);
    }
  });
  const sockets = new WebSocketServer({ noServer: true, maxPayload: 5000000, perMessageDeflate: false });
  server.on("upgrade", (req, socket, head) => {
    const key = req.url.slice(prefix.length),
      job = jobs.get(key);
    if (!req.url.startsWith(prefix) || req.headers.origin !== origin || !job?.plan?.fps || job.busy)
      return socket.destroy();
    sockets.handleUpgrade(req, socket, head, (ws) => {
      job.busy = true;
      render(ws, job, job.ctrl.signal, () => {
        job.busy = false;
      });
    });
  });
  server.listen(0, "127.0.0.1", () => {
    origin = "http://127.0.0.1:" + server.address().port;
    const url = origin + prefix;
    if (process.argv.includes("--test-window")) return console.log(url);
    const browser = [
      process.env["ProgramFiles(x86)"],
      process.env.ProgramFiles,
      process.env.LOCALAPPDATA,
    ]
      .filter(Boolean)
      .flatMap((d) =>
        ["Microsoft/Edge/Application/msedge.exe", "Google/Chrome/Application/chrome.exe"].map((p) =>
          path.join(d, p),
        ),
      )
      .find((p) => fs.existsSync(p));
    if (!browser) throw Error("Install Edge or Chrome to run Creator.");
    spawn(
      browser,
      [
        "--app=" + url,
        "--user-data-dir=" + path.join(root, "data", "CreatorBrowser"),
        "--no-first-run",
        "--disable-background-timer-throttling",
        "--disable-renderer-backgrounding",
        "--disable-backgrounding-occluded-windows",
      ],
      { stdio: "ignore", windowsHide: false },
    ).unref();
  });
  function shutdown() {
    for (const j of jobs.values()) j.ctrl?.abort();
    server.close();
    fs.rm(tmp, { recursive: true, force: true, maxRetries: 4 }, () => process.exit());
  }
  setInterval(() => {
    if (Date.now() - last > 120000 && ![...jobs.values()].some((j) => j.busy)) shutdown();
  }, 15000).unref();
  process.on("SIGTERM", shutdown);
}
if (require.main === module) serve();
module.exports = {
  checkSpace,
  encoderError,
  acousticEngine,
  importMp3,
  localSource,
  prepare,
  verify,
  inspect,
  findLocal,
  metadata,
  sheet,
};
