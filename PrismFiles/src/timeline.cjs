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
// Audio envelopes at 100 Hz. Separate low-band attacks from voice and upper-band energy.
function analyse(raw) {
  const samples = new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 2));
  const levels = [],
    gaps = [];
  let low = 0,
    mean = 0,
    last = 0,
    quiet = -1,
    cool = 0;
  for (let i = 0; i < samples.length; i += 160) {
    let bass = 0,
      full = 0,
      high = 0;
    for (let j = i; j < Math.min(samples.length, i + 160); j++) {
      const v = samples[j] / 32768;
      low += 0.052 * (v - low);
      bass += low * low;
      full += v * v;
      high += (v - low) ** 2;
    }
    const b = Math.sqrt(bass / 160),
      energy = Math.sqrt(full / 160);
    if (energy < 0.00035) {
      if (quiet < 0) quiet = i;
    } else if (quiet >= 0) {
      const ms = (i - quiet) / 16;
      if (quiet > 0 && ms >= 20 && ms <= 150 && energy > 0.004) gaps.push(quiet / 16000);
      quiet = -1;
    }
    mean += 0.018 * (b - mean);
    const hit =
      cool-- <= 0 && b > mean * 1.34 + 0.003 && b > last * 1.15 ? Math.min(1, (b - last) * 22) : 0;
    if (hit > 0.2) cool = 10;
    levels.push(
      [
        b * 7,
        energy * 5,
        Math.sqrt(high / 160) * 6,
        hit,
        hit * Math.min(1, (b / (mean + 0.01)) * 0.4),
      ].map((x) => Math.min(255, Math.round(255 * x))),
    );
    last = b;
  }
  return { levels, gaps };
}
module.exports = { matches, align, finish, analyse };
