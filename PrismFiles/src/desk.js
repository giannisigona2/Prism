// created by prism.macroworks.co.uk
"use strict";
const q = (id) => document.getElementById(id),
  canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d"),
  jobs = [];
let selected,
  active,
  paused = false,
  running = false,
  preview,
  delay;
const text = (key, value) => (q(key).textContent = value);
async function api(route, body, fps) {
  const r = await fetch(route, {
    method: "POST",
    headers: { "X-Prism": "creator", "X-Fps": String(fps || 60) },
    body,
  });
  const result = await r.json();
  if (result.error) throw Error(result.error);
  return result;
}
function empty() {
  const g = ctx.createLinearGradient(0, 0, 900, 1920);
  g.addColorStop(0, "#241342");
  g.addColorStop(0.65, "#0a1127");
  g.addColorStop(1, "#144354");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.strokeStyle = "#a2a3ff46";
  ctx.lineWidth = 3;
  for (let i = 0; i < 34; i++) {
    ctx.beginPath();
    ctx.ellipse(540, 960, 280 + i * 27, 120 + i * 24, -0.5, 0, 2 * Math.PI);
    ctx.stroke();
  }
  ctx.textAlign = "center";
  ctx.fillStyle = "#ecfaff";
  ctx.font = "italic 900 205px Segoe UI";
  ctx.fillText("PRISM", 540, 1020);
  ctx.fillStyle = "#84edff";
  ctx.font = "600 46px Segoe UI";
  ctx.fillText("C R E A T O R", 540, 1130);
}
empty();
const options = () =>
  Object.fromEntries(
    [...document.querySelectorAll("aside:last-child input,aside:last-child select")].map((e) => [
      e.id,
      e.type === "checkbox" ? e.checked : e.value,
    ]),
  );
const alignmentLabel = (plan) =>
  plan.method + " · " + plan.anchors + " matched · " + plan.estimated + " estimated";
function draw() {
  q("list").replaceChildren(
    ...jobs.map((j) => {
      const b = document.createElement("button"),
        s = document.createElement("span");
      b.textContent = j.name;
      s.textContent = j.state;
      b.append(s);
      b.setAttribute("aria-current", String(selected === j));
      b.onclick = () => select(j);
      return b;
    }),
  );
  text(
    "details",
    selected
      ? [
          selected.reason,
          selected.plan?.recording,
          selected.output,
          selected.plan?.hasAudio &&
            selected.state !== alignmentLabel(selected.plan) &&
            alignmentLabel(selected.plan),
          ...(selected.plan?.warnings || []),
        ]
          .filter(Boolean)
          .join(" · ")
      : "",
  );
  q("retry").hidden =
    !selected ||
    selected.needs ||
    selected.loading ||
    selected === active ||
    (!!selected.plan && !selected.output && !selected.reason);
  q("remove").hidden = !selected || selected.loading || selected === active;
  q("cancel").disabled = !active;
  q("start").disabled =
    running ||
    (!(selected?.needs && trackId()) &&
      !jobs.some((j) => j.loading || (j.plan && !j.reason && !j.output)));
  text("add", selected?.needs ? "Match" : "Add");
}
function select(job) {
  selected = job;
  q("seek").value = 0;
  empty();
  draw();
  show();
}
function show() {
  clearTimeout(delay);
  preview?.remove();
  preview = null;
  const job = selected;
  if (!job?.plan) {
    text("hint", job?.state || "Add a track or recording to preview");
    return;
  }
  const fps = +q("fps").value;
  q("seek").max = Math.ceil(job.plan.duration * fps) - 1;
  const ms = (+q("seek").value * 1000) / fps;
  text("time", (ms / 1000).toFixed(3) + " s");
  text("hint", "Preparing preview…");
  delay = setTimeout(() => {
    preview = stage(job, true, ms);
  }, 140);
}
function stage(job, isPreview, ms, finish) {
  const frame = document.createElement("iframe");
  frame.src = "stage.html";
  frame.inert = true;
  const payload = {
    ...job.plan,
    software: !!job.software,
    key: job.key,
    epoch: job.epoch,
    colors: job.plan.colors || job.colors,
    options: isPreview ? options() : job.options,
    fps: +(isPreview ? q("fps").value : job.options.fps),
  };
  let watchdog;
  function stop(error, out) {
    frame.remove();
    finish?.(error, out);
  }
  function receive(e) {
    if (e.source !== frame.contentWindow || location.origin !== e.origin) return;
    const { type, value } = e.data;
    clearTimeout(watchdog);
    watchdog = setTimeout(() => stop(Error("Renderer timed out")), 600000);
    if (type === "ready") {
      if (q("look").options.length === 1)
        q("look").replaceChildren(...value.map((v) => new Option(v, v)));
      frame.contentWindow.postMessage({ job: payload, preview: isPreview, ms }, location.origin);
    }
    if (type === "preview") {
      ctx.drawImage(value, 0, 0);
      value.close();
      text(
        "hint",
        job.plan.hasAudio
          ? isMp3(job.file)
            ? "MP3 · Local alignment"
            : "Original audio · Local alignment"
          : "Silent · Add audio in TikTok",
      );
      stop();
    }
    if (type === "error") {
      if (isPreview) text("hint", value);
      stop(Error(value));
    }
    if (type === "progress") {
      job.state = "Rendering · " + value + "%";
      draw();
    }
    if (type === "checking") {
      job.state = "Checking every frame";
      draw();
    }
    if (type === "saved") stop(null, value);
  }
  window.addEventListener("message", receive);
  const remove = frame.remove.bind(frame);
  frame.remove = () => {
    clearTimeout(watchdog);
    window.removeEventListener("message", receive);
    remove();
  };
  frame.cancel = () => stop(Error("Cancelled"));
  watchdog = setTimeout(() => stop(Error("Preview engine did not start")), 16000);
  document.body.append(frame);
  return frame;
}
async function prepare(job) {
  job.loading = true;
  job.needs = false;
  job.reason = "";
  draw();
  try {
    if (job.file && !job.uploaded) {
      job.state = isMp3(job.file) ? "Preparing MP3" : "Reading MP4";
      draw();
      await api((isMp3(job.file) ? "mp3/" : "upload/") + job.key, job.file);
      job.uploaded = true;
    }
    job.state = job.file
      ? "Aligning vocals locally · May take a few minutes"
      : job.silent
        ? "Looking up timings"
        : "Matching recordings and vocals";
    draw();
    const poll = setInterval(async () => {
      try {
        const { progress } = await api("status/" + job.key);
        if (job.loading && progress && progress !== job.state) {
          job.state = progress;
          draw();
        }
      } catch {}
    }, 2500);
    try {
      job.plan = await api("prepare/" + job.key, JSON.stringify({ id: job.id, silent: job.silent }));
    } finally {
      clearInterval(poll);
    }
    job.state = job.plan.hasAudio ? alignmentLabel(job.plan) : "Silent · Ready to render";
    if (job.plan.title && job.plan.title !== "Spotify track" && !job.file) job.name = job.plan.title;
  } catch (e) {
    job.reason = e.message;
    job.needs = e.message.startsWith("Needs link");
    job.noAudio = e.message.startsWith("Needs audio");
    job.state = job.noAudio
      ? "Needs audio"
      : job.needs
        ? "Needs link"
        : e.message.startsWith("Skipped")
          ? "Skipped"
          : "Failed";
  } finally {
    job.loading = false;
    draw();
    if (job === selected) show();
  }
}
let pending = Promise.resolve();
function schedule(j) {
  j.loading = true;
  j.state = "Waiting";
  pending = pending.then(() => prepare(j));
  draw();
}
const isMp3 = (file) => /\.mp3$/i.test(file?.name || "");
function trackId() {
  return q("link")
    .value.trim()
    .match(
      /^(?:https:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/|spotify:track:)([a-zA-Z0-9]{22})\/?(?:[?#].*)?$/i,
    )?.[1];
}
function add(file, id) {
  const j = {
    key: crypto.randomUUID(),
    file,
    silent: !file && q("silent").checked,
    id,
    epoch: Date.now(),
    name: file?.name || "Track " + id.slice(-6),
    colors: ["#71ecff", "#bb70ff"],
  };
  jobs.push(j);
  if (isMp3(file) && !id) {
    j.needs = true;
    j.state = "Paste Spotify link";
    j.reason = "Paste the matching track link above. Then click Render queue.";
    select(j);
    q("link").focus();
    return;
  }
  select(j);
  schedule(j);
}
q("links").onsubmit = (e) => {
  e.preventDefault();
  const id = trackId();
  if (!id) {
    text("details", "Paste a Spotify track link.");
    return;
  }
  if (
    selected?.needs ||
    (isMp3(selected?.file) && selected.reason && !selected.loading && selected !== active)
  ) {
    selected.id = id;
    selected.needs = false;
    selected.reason = "";
    selected.plan = null;
    schedule(selected);
  } else add(null, id);
  q("link").value = "";
};
function files(list) {
  for (const file of list)
    if (/\.(mp4|mp3)$/i.test(file.name)) {
      if (isMp3(file) && trackId()) {
        add(file, trackId());
        q("link").value = "";
        continue;
      }
      if (selected?.noAudio && !selected.loading) {
        selected.file = file;
        selected.noAudio = false;
        selected.name = file.name;
        schedule(selected);
      } else add(file);
    }
}
q("link").oninput = draw;
q("import").onclick = () => q("files").click();
q("files").onchange = (e) => {
  files(e.target.files);
  e.target.value = "";
};
q("drop").ondragover = (e) => {
  e.preventDefault();
  q("drop").classList.add("over");
};
q("drop").ondragleave = () => q("drop").classList.remove("over");
q("drop").ondrop = (e) => {
  e.preventDefault();
  q("drop").ondragleave();
  files(e.dataTransfer.files);
};
q("remove").onclick = () => {
  api("remove/" + selected.key);
  jobs.splice(jobs.indexOf(selected), 1);
  select(jobs[0]);
};
q("retry").onclick = () => {
  selected.output = selected.reason = "";
  if (selected.plan) {
    selected.state = "Ready to render";
    draw();
  } else schedule(selected);
};
q("seek").oninput = show;
q("back").onclick = () => {
  q("seek").stepDown();
  show();
};
q("next").onclick = () => {
  q("seek").stepUp();
  show();
};
document.querySelector("aside:last-child").oninput = show;
q("cancel").onclick = () => {
  if (active) {
    active.cancelled = true;
    api("cancel/" + active.key);
    active.frame?.cancel();
  }
};
q("pause").onclick = () => {
  paused = !paused;
  text("pause", paused ? "Resume queue" : "Pause after job");
  if (!paused && !running) q("start").click();
};
q("start").onclick = async () => {
  if (running || paused) return;
  if (selected?.needs && trackId()) q("links").requestSubmit();
  running = true;
  draw();
  await pending;
  for (const job of jobs.slice()) {
    if (paused) break;
    if (!job.plan || job.output || job.reason) continue;
    active = job;
    job.cancelled = false;
    job.options = options();
    for (let i = 0; i < 2 && !job.cancelled; i++) {
      job.software = !!i;
      job.state = i ? "Retrying · Software encoder" : "Starting";
      draw();
      try {
        await api("begin/" + job.key, null, job.options.fps);
        if (job.cancelled) throw Error("Cancelled");
        const out = await new Promise((resolve, reject) => {
          job.frame = stage(job, false, 0, (error, value) => (error ? reject(error) : resolve(value)));
        });
        job.output = out;
        job.state =
          (job.plan.hasAudio ? "With audio" : "Silent") +
          (job.plan.warnings.length ? " · Check warnings" : " · Ready");
        break;
      } catch (e) {
        if (i || job.cancelled || e.message.startsWith("Low disk space")) {
          job.reason = e.message;
          job.state = job.cancelled ? "Cancelled" : "Failed";
        }
      }
    }
    active = null;
    draw();
  }
  running = false;
  draw();
};
async function folder(route) {
  try {
    text("folder", (await api(route)).folder);
  } catch (e) {
    text("details", e.message);
  }
}
q("choose").onclick = () => folder("folder");
folder("ping");
setInterval(() => folder("ping"), 15000);
draw();
