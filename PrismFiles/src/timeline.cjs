// created by prism.macroworks.co.uk
"use strict";
const clean = (x) =>
  String(x)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
function flatten(rows) {
  return rows.flatMap((r, i) => {
    const parts = r.slots?.length
      ? r.slots
      : r.text
          .trim()
          .split(/\s+/)
          .map((word, j, list) => ({
            word,
            start:
              r.start +
              ((Math.min(r.end || r.start + 3, rows[i + 1]?.start ?? Infinity) - r.start) * j) /
                list.length,
          }));
    return parts
      .map((w) => ({ row: i, word: w.word, key: clean(w.word), time: w.start }))
      .filter((w) => w.key && Number.isFinite(w.time));
  });
}
// Vote on source offsets, then enforce order and unique evidence across the clip.
function matches(rows, heard, duration, known) {
  const words = flatten(rows),
    index = new Map(),
    votes = new Map();
  for (const w of words) {
    if (!index.has(w.key)) index.set(w.key, []);
    index.get(w.key).push(w);
  }
  const good = heard.filter((h) => h.conf >= 0.52 && clean(h.word).length > 1);
  if (words.length < 3 || good.length < 3) return null;
  for (const h of good) {
    const list = index.get(clean(h.word)) || [];
    if (list.length > 45) continue;
    for (const w of list) {
      const k = Math.round((w.time - h.start) * 2);
      if (Number.isFinite(known) && Math.abs(k / 2 - known) > 6) continue;
      votes.set(k, (votes.get(k) || 0) + 1 / Math.sqrt(list.length));
    }
  }
  const peaks = [...votes].sort((a, b) => b[1] - a[1]).slice(0, 18);
  const results = [];
  for (const [k] of peaks) {
    const anchors = [];
    let last = -1;
    for (const h of good) {
      const options = index.get(clean(h.word)) || [];
      let pick,
        err = 0.74;
      for (const w of options) {
        const delta = Math.abs(w.time - h.start - k / 2);
        if (w.time > last && delta < err) {
          pick = w;
          err = delta;
        }
      }
      if (pick) {
        anchors.push({ w: pick, t: h.start });
        last = pick.time;
      }
    }
    if (
      anchors.length < Math.max(3, Math.ceil(duration / 18)) ||
      new Set(anchors.map((a) => a.w.key)).size < 3
    )
      continue;
    const shifts = anchors.map((a) => a.w.time - a.t).sort((a, b) => a - b);
    const offset = shifts[Math.floor(shifts.length / 2)];
    const visible = words.filter((w) => w.time >= offset - 0.08 && w.time < offset + duration);
    if (!visible.length || anchors.length < visible.length * 0.12 || anchors.length < good.length * 0.18)
      continue;
    const covered = new Set(anchors.map((a) => Math.floor(a.t / 20)));
    if (
      visible.some((w) => ![0, -1, 1].some((n) => covered.has(Math.floor((w.time - offset) / 20) + n)))
    )
      continue;
    if (
      anchors.some(
        (a, i) =>
          i &&
          a.t - anchors[i - 1].t > 26 &&
          visible.some((w) => w.time - offset > a.t - 18 && w.time - offset < a.t - 8),
      )
    )
      continue;
    results.push({ offset, anchors, words, score: anchors.length });
  }
  results.sort((a, b) => b.score - a.score);
  const best = results[0];
  if (!best || results.some((r) => Math.abs(r.offset - best.offset) > 2 && r.score >= best.score * 0.9))
    return null;
  return best;
}
function align(match, duration) {
  const { words, offset, anchors } = match,
    rows = [];
  let j = 0,
    previous = -1;
  for (const w of words) {
    while (j < anchors.length && anchors[j].w.time < w.time) j++;
    const left = anchors[j - 1],
      right = anchors[j];
    const hit = right?.w === w;
    let start = w.time - offset;
    if (hit) start = right.t;
    else if (left && right)
      start = left.t + ((right.t - left.t) * (w.time - left.w.time)) / (right.w.time - left.w.time);
    else if (left || right) {
      const a = left || right;
      start = w.time - a.w.time + a.t;
    }
    if (start < -0.12 || start >= duration) continue;
    start = Math.max(previous + 0.012, start, 0);
    if (start >= duration) break;
    if (rows.at(-1)?.index !== w.row) rows.push({ index: w.row, text: "", start, slots: [] });
    const row = rows.at(-1);
    row.slots.push({ j: row.slots.length, word: w.word, start, basis: hit ? "aligned" : "estimated" });
    row.text += (row.text ? " " : "") + w.word;
    previous = start;
  }
  if (match.boundaries) {
    const all = rows.flatMap((r) => r.slots);
    const signals = match.boundaries;
    for (let i = 0; i < all.length; i++) {
      const slot = all[i];
      if (slot.basis !== "estimated") continue;
      const prior = slot.start;
      const lo = Math.max(prior - 0.16, (all[i - 1]?.start ?? -0.045) + 0.045);
      const hi = Math.min(prior + 0.16, (all[i + 1]?.start ?? duration) - 0.045);
      let best = 0,
        refined = prior;
      for (
        let frame = Math.max(0, Math.ceil((lo - 0.04) * 50));
        frame < signals.length && frame * 0.02 + 0.04 <= hi;
        frame++
      ) {
        const t = frame * 0.02 + 0.04;
        const evidence = signals[frame] + 1.8 - Math.abs(t - prior) * 9;
        if (evidence > best) {
          best = evidence;
          refined = t;
        }
      }
      if (best > 0) slot.start = prior + (refined - prior) * Math.min(0.9, best * 0.65);
    }
    for (const row of rows) row.start = row.slots[0].start;
  }
  return finish(rows, duration);
}
function finish(rows, duration) {
  return rows
    .map((row, i) => {
      const limit = Math.min(duration, rows[i + 1]?.start ?? duration);
      const slots = (row.slots || []).map((w, k, a) => ({
        ...w,
        j: k,
        end: Math.min(a[k + 1]?.start ?? limit, w.end ?? w.start + 0.85),
      }));
      return { ...row, slots, end: Math.min(limit, row.end ?? slots.at(-1)?.end ?? row.start + 4) };
    })
    .filter((r) => r.start >= 0 && r.start < duration && r.end > r.start);
}
// Only flag gaps here. Pulse.cs owns all music analysis.
function analyse(raw) {
  const samples = new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 2));
  const gaps = [];
  let quiet = -1;
  for (let i = 0; i < samples.length; i += 160) {
    let full = 0;
    for (let j = i; j < Math.min(samples.length, i + 160); j++) full += (samples[j] / 32768) ** 2;
    const energy = Math.sqrt(full / 160);
    if (energy < 0.00035) {
      if (quiet < 0) quiet = i;
    } else if (quiet >= 0) {
      const ms = (i - quiet) / 16;
      if (quiet > 0 && ms >= 20 && ms <= 150 && energy > 0.004) gaps.push(quiet / 16000);
      quiet = -1;
    }
  }
  return { gaps };
}
// created by prism.macroworks.co.uk
const alphabet = "____|ETAONIHSRDLUMWCFGYPBVK'XJQZ";
async function emissions(ort, model, raw, signal) {
  const session = await ort.InferenceSession.create(model, {
    intraOpNumThreads: 2,
    interOpNumThreads: 1,
    executionProviders: ["cpu"],
  });
  try {
    const samples = new Int16Array(raw.buffer, raw.byteOffset, raw.length >> 1);
    const out = new Float32Array(Math.ceil(samples.length / 320) * 32);
    for (let start = 0; start < samples.length; start += 192000) {
      signal.throwIfAborted();
      const from = Math.max(0, start - 32000),
        to = Math.min(samples.length, start + 224000);
      const x = new Float32Array(to - from + 400);
      let sum = 0,
        sq = 0;
      for (let i = from; i < to; i++) {
        const v = samples[i];
        sum += v;
        sq += v * v;
      }
      const mean = sum / (to - from),
        scale = 1 / Math.sqrt(Math.max(1, sq / (to - from) - mean * mean));
      for (let i = from; i < to; i++) x[i - from] = (samples[i] - mean) * scale;
      const { logits } = await session.run({
        input_values: new ort.Tensor("float32", x, [1, x.length]),
      });
      const pos = (start - from) / 320;
      const count = Math.min(600, Math.ceil((samples.length - start) / 320));
      if (logits.dims[2] !== 32 || logits.dims[1] < pos + count)
        throw Error("Unexpected acoustic model output");
      out.set(logits.data.subarray(pos * 32, (pos + count) * 32), (start / 320) * 32);
    }
    return out;
  } finally {
    await session.release();
  }
}

// Find repeated evidence for a recording offset without relying on whole-word recognition.
function forceWords(rows, z, duration, known) {
  const words = flatten(rows),
    chars = [],
    peaks = [];
  let decoded = "",
    text = "",
    prior = 0;
  for (const [wi, w] of words.entries()) {
    const letters = w.word
      .normalize("NFKD")
      .toUpperCase()
      .replace(/[^A-Z]/g, "");
    w.hits = [];
    w.size = letters.length;
    const span = Math.min(0.65, (words[wi + 1]?.time ?? w.time + 0.3) - w.time);
    for (let j = 0; j < letters.length; j++)
      chars.push({
        w,
        wi,
        j,
        t: w.time + (Math.max(0.06, span) * j) / letters.length,
        k: alphabet.indexOf(letters[j]),
      });
    text += letters;
  }
  if (chars.length < 8 || chars.length > 18000) return null;
  const frames = z.length / 32;
  for (let i = 0; i < frames; i++) {
    const p = i * 32;
    let k = 0;
    for (let j = 1; j < 32; j++) if (z[p + j] > z[p + k]) k = j;
    if (k > 4 && k !== prior && k !== 27) {
      decoded += alphabet[k];
      peaks.push(i * 0.02);
    }
    prior = k;
    const best = z[p + k];
    for (let j = 0; j < 32; j++) z[p + j] -= best;
  }
  const votes = new Map();
  for (let i = 0; i + 5 <= decoded.length; i++) {
    const key = decoded.slice(i, i + 5);
    let count = 0;
    for (let j = text.indexOf(key); j >= 0 && count < 18; j = text.indexOf(key, j + 1), count++) {
      if (chars[j + 4].t - chars[j].t > 1.8 || peaks[i + 4] - peaks[i] > 1.8) continue;
      const delta = chars[j].t - peaks[i];
      for (let n = -1; n <= 1; n++) {
        const bucket = Math.round(delta * 2) + n;
        if (!votes.has(bucket)) votes.set(bucket, new Map());
        votes.get(bucket).set(i, { delta, t: peaks[i], j });
      }
    }
  }
  const sorted = [...votes].sort((a, b) => b[1].size - a[1].size);
  const win = sorted[0];
  if (!win) return null;
  const pairs = [...win[1].values()].sort((a, b) => a.delta - b.delta);
  const offset = pairs[pairs.length >> 1].delta;
  const regions = new Set(pairs.map((p) => Math.floor(p.t / 8)));
  if (
    pairs.length < Math.max(4, Math.min(14, Math.floor(duration / 10))) ||
    regions.size < Math.min(3, Math.ceil(duration / 35))
  )
    return null;
  if (
    sorted.some(
      ([b, m]) =>
        Math.abs(b / 2 - offset) > 2 &&
        m.size >= pairs.length * 0.9 &&
        !((Number.isFinite(known) && Math.abs(offset - known) < 0.65) || Math.abs(offset) < 0.5),
    )
  )
    return null;
  // Banded Viterbi search over character emissions. Silence, backing vocals and
  // missing characters are permitted. Do not invent a timestamp for a blank.
  let scores = new Float32Array(frames + 1),
    trace = [];
  for (const c of chars) {
    const expected = c.t - offset;
    const a = Math.max(0, Math.floor((expected - 1.65) * 50)),
      b = Math.min(frames, Math.ceil((expected + 1.65) * 50));
    if (a >= b) continue;
    const path = new Uint8Array(b - a);
    let prev = scores[a],
      best = prev;
    for (let i = a; i < b; i++) {
      const p = i * 32,
        skip = scores[i + 1];
      const rel = z[p + c.k],
        dt = Math.abs(i * 0.02 - expected);
      const value = prev + 2.8 + Math.max(-6, rel) * 0.86 - dt * 1.12;
      if (skip > best) {
        best = skip;
        path[i - a] = 1;
      }
      if (value > best) {
        best = value;
        path[i - a] = 2;
      }
      prev = skip;
      scores[i + 1] = best;
    }
    for (let i = b + 1; i <= frames && scores[i] < best; i++) scores[i] = best;
    trace.push({ a, b, c, path });
  }
  let end = frames;
  for (let n = trace.length - 1; n >= 0; n--) {
    const { a, b, c, path } = trace[n];
    if (end <= a) continue;
    let i = Math.min(b, end) - 1;
    while (i >= a && !path[i - a]) i--;
    if (i < a) {
      end = a;
      continue;
    }
    if (path[i - a] === 2) {
      c.w.hits.unshift({ t: i * 0.02, delta: z[i * 32 + c.k], j: c.j });
      end = i;
    } else end = i + 1;
  }
  const anchors = [];
  for (const w of words) {
    const hits = w.hits;
    if (!hits.length) continue;
    const first = hits[0];
    if (
      first.j > 1 ||
      first.delta < -1.7 ||
      hits.length < Math.min(2, w.size) ||
      !hits.some((h) => h.delta > -0.6)
    )
      continue;
    const t = Math.max(0, first.t - 0.02 - first.j * 0.045);
    if (Math.abs(w.time - offset - t) > 0.95 || t >= duration) continue;
    const last = anchors.at(-1);
    if (last && (w.time <= last.w.time || t <= last.t + 0.035)) continue;
    anchors.push({ w, t });
  }
  const visible = words.filter((w) => w.time - offset >= 0 && w.time - offset < duration);
  if (anchors.length < Math.max(3, visible.length * 0.13)) return null;
  const boundaries = Float32Array.from({ length: frames }, (_, i) => z[i * 32 + 4]);
  return {
    offset,
    anchors,
    words,
    score: anchors.length,
    regions: regions.size,
    evidence: pairs.length,
    boundaries,
  };
}

// Return each acoustic pass to the original sample clock before comparing onsets.
function onClock(logits, frames, speed = 1, lead = 0) {
  if (speed === 1 && !lead) return logits;
  const result = new Float32Array(frames * 32);
  for (let i = 0; i < frames; i++) {
    const j = Math.min(logits.length / 32 - 1, Math.round(i / speed + lead * 50));
    result.set(logits.subarray(j * 32, j * 32 + 32), i * 32);
  }
  return result;
}
function combinePasses(passes, duration) {
  const valid = passes.filter(Boolean);
  if (!valid.length) return null;
  const primary = valid.reduce((best, p) => (p.anchors.length > best.anchors.length ? p : best));
  const usable = valid.filter(
    (p) => p.words.length === primary.words.length && Math.abs(p.offset - primary.offset) < 0.7,
  );
  if (usable.length === 1) return primary;
  const { words } = primary;
  const observations = words.map(() => []);
  for (const p of usable) {
    const map = new Map(p.anchors.map((a) => [a.w, a.t]));
    p.words.forEach((w, i) => {
      if (map.has(w)) observations[i].push({ t: map.get(w), strong: true, p });
      else {
        // A partial character match needs corroboration in a separate pass.
        const h = w.hits?.[0];
        if (h && h.j === 0 && h.delta > -0.8)
          observations[i].push({ t: Math.max(0, h.t - 0.02), strong: false, p });
      }
    });
  }
  const anchors = [];
  for (const [i, obs] of observations.entries()) {
    if (!obs.length) continue;
    const w = words[i];
    const choices = obs
      .map((x) => {
        const near = obs.filter((y) => Math.abs(y.t - x.t) <= 0.085);
        const reliable = near.filter((y) => y.strong);
        const t = near.reduce((s, v) => s + v.t, 0) / near.length;
        const score =
          near.length * 2 +
          reliable.length +
          (x.p === primary ? 0.2 : 0) -
          Math.abs(w.time - primary.offset - t);
        return { score, t, ok: reliable.length > 0 || near.length >= 2 };
      })
      .filter((x) => x.ok && Math.abs(w.time - primary.offset - x.t) < 1.05)
      .sort((a, b) => b.score - a.score);
    if (!choices.length) continue;
    const { t, score } = choices[0];
    const last = anchors.at(-1);
    if (last && (last.t + 0.035 > t || last.w.time >= w.time)) {
      if (score <= last.score || anchors.at(-2)?.t + 0.035 > t) continue;
      anchors.pop();
    }
    if (t < duration) anchors.push({ w, t, score });
  }
  if (anchors.length < primary.anchors.length) return primary;
  return { ...primary, anchors, score: anchors.length, passes: usable.length };
}
module.exports = { matches, align, finish, analyse, forceWords, emissions, onClock, combinePasses };
