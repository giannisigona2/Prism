// created by prism.macroworks.co.uk
"use strict";
const { DOMParser } = require("@xmldom/xmldom");
const { Lyricsfile, parseLRC, timedRows } = require("./formats.cjs");
const normalize = (x) =>
  String(x || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const title = (x) =>
  normalize(String(x || "").replace(/\s*[\[(](?:feat\.?|ft\.?|featuring|with)\s+[^)\]]*[\])]/gi, ""));
function matches(d, x) {
  const artist = normalize(d.artist),
    credit = normalize(x.artistName);
  const name = title(d.title),
    variant = title(x.trackName);
  const same =
    variant === name ||
    variant === name + " ep " + name ||
    variant.replace(/ (19|20)\d{2}$/, "") === name + " " + name;
  return (
    !!artist &&
    !!name &&
    same &&
    (" " + credit + " ").includes(" " + artist + " ") &&
    d.duration > 0 &&
    Math.abs(x.duration - d.duration) <= 1.65
  );
}
async function fetchText(url, max = 1500000) {
  const res = await fetch(url, {
    headers: { "User-Agent": "PrismTiming/10 (Spicetify personal desktop client)" },
    signal: AbortSignal.timeout(6500),
    redirect: "error",
  });
  if (!res.ok) {
    await res.body?.cancel();
    if (res.status === 404) return "";
    throw Error("Provider " + res.status);
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of res.body) {
    size += chunk.length;
    if (size > max) throw Error("Oversize response");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}
function seconds(s) {
  if (!s || !/^(?:\d+:){0,2}\d+(?:\.\d+)?(?:ms|s)?$/.test(s)) return NaN;
  return (
    s
      .replace(/m?s$/, "")
      .split(":")
      .reduce((n, v) => n * 60 + Number(v), 0) / (s.endsWith("ms") ? 1000 : 1)
  );
}
function ttml(text) {
  if (!text || /<!DOCTYPE|<!ENTITY/i.test(text)) return [];
  const xml = new DOMParser({
    onError(level, msg) {
      if (level !== "warning") throw Error("Bad XML");
    },
  }).parseFromString(text, "application/xml");
  const rows = [];
  for (const p of Array.from(xml.getElementsByTagNameNS("*", "p"))) {
    let gap = true,
      slots = [],
      plain = "";
    for (const child of Array.from(p.childNodes)) {
      if (child.nodeType === 3) {
        plain += child.data;
        if (/\s/.test(child.data)) gap = true;
        continue;
      }
      if (child.localName !== "span" || /bg|trans|roman/i.test(child.getAttribute("ttm:role") || ""))
        continue;
      const raw = child.textContent,
        word = raw.trim();
      plain += raw;
      if (!word) {
        gap = true;
        continue;
      }
      const start = seconds(child.getAttribute("begin")),
        end = seconds(child.getAttribute("end"));
      if (!Number.isFinite(start + end) || end <= start) continue;
      const prev = slots.at(-1);
      if (
        prev &&
        !gap &&
        !/^\s/.test(raw) &&
        /[\p{Script=Latin}\d]$/u.test(prev.word) &&
        /^[\p{Script=Latin}\d'’.,!?-]/u.test(word)
      ) {
        prev.word += word;
        prev.end = Math.max(prev.end, end);
      } else slots.push({ start, end, word, j: slots.length });
      gap = /\s$/.test(raw);
    }
    const start = slots[0]?.start ?? seconds(p.getAttribute("begin")),
      end = slots.at(-1)?.end ?? seconds(p.getAttribute("end"));
    if (!Number.isFinite(start) || !plain.trim()) continue;
    const precise =
      slots.length &&
      slots.every((w, i) => !/\s/.test(w.word) && (!i || w.start > slots[i - 1].start)) &&
      normalize(slots.map((w) => w.word).join("")).replaceAll(" ", "") ===
        normalize(plain).replaceAll(" ", "");
    rows.push({
      start,
      end: Number.isFinite(end) ? end : undefined,
      text: plain.trim(),
      slots: precise ? slots : null,
    });
  }
  return rows.sort((a, b) => a.start - b.start);
}
function grade(rows, source, duration, bias = 0) {
  if (
    !duration ||
    rows.some(
      (r) =>
        /[\p{L}\d]/u.test(r.text) &&
        (!Number.isFinite(r.start) ||
          r.start < 0 ||
          r.start >= duration ||
          r.slots?.some((w) => w.end > duration + 1)),
    )
  )
    return null;
  const valid = rows.filter(
    (r) =>
      Number.isFinite(r.start) &&
      r.start >= 0 &&
      typeof r.text === "string" &&
      (!duration || r.start < duration + 1),
  );
  const lines = valid.filter((r) => /[\p{L}\d]/u.test(r.text));
  if (!lines.length || valid.length > 1800) return null;
  const timed = lines.filter(
    (r) =>
      r.slots?.length &&
      r.slots.every(
        (w, i) =>
          Number.isFinite(w.start + w.end) && w.end >= w.start && (!i || w.start > r.slots[i - 1].start),
      ),
  );
  const words = timed.reduce((n, r) => n + r.slots.length, 0);
  const ratio = timed.some((r) => r.slots.length > 1) ? timed.length / lines.length : 0;
  if (ratio !== 1) return null;
  const score = ratio * 100 + Math.min(1, lines.length / 12) * 5 + bias;
  return {
    rows: valid,
    source,
    score,
    words: ratio ? words : 0,
    done: ratio ? timed.length : 0,
    total: lines.length,
  };
}
async function lr(x, d) {
  let rows = [];
  if (x.lyricsfile)
    try {
      const p = await Lyricsfile.parseYaml(x.lyricsfile, d.duration * 1000);
      rows = timedRows(p.karaoke);
      if (!rows.length && p.synced)
        rows = p.synced.map((l) => ({ start: l.startTime / 1000, text: l.text }));
    } catch {}
  if (!rows.length) rows = parseLRC(x.syncedLyrics, d.duration * 1000);
  const result = grade(rows, "LRCLIB", d.duration, 1 - Math.abs(d.duration - x.duration) * 0.45);
  if (result) result.guide = parseLRC(x.syncedLyrics, d.duration * 1000);
  return result;
}
const requests = [];
async function moreWords(d, prior) {
  const now = Date.now();
  while (requests.length && now - requests[0] > 61000) requests.shift();
  if (requests.length >= 6 || !/^[a-zA-Z0-9]{22}$/.test(d.id)) return;
  requests.push(now);
  const text = await fetchText(
    "https://lyricsdb.kollod.dev/api/lyrics?platform=spotify&id=" + d.id + "&format=ttml",
  );
  if (!text) return;
  const rows = ttml(text);
  const r = grade(rows, "LyricsDB", d.duration, 1.7);
  if (!r?.words || r.done !== r.total || !rows.some((x) => x.slots?.length > 1)) return;
  if (d.duration && rows.at(-1).start > d.duration + 0.5) return;
  if (prior?.rows.length > 5) {
    const clean = (x) => normalize(x).replaceAll(" ", "");
    const old = prior.rows.map((x) => clean(x.text)).join("");
    const common = rows.filter((row) => clean(row.text).length >= 4 && old.includes(clean(row.text)));
    if (common.length < Math.min(6, rows.length * 0.25)) return;
    const samples = [];
    for (const row of common) {
      const matches = prior.rows.filter((p) => clean(p.text) === clean(row.text));
      if (matches.length === 1) samples.push(Math.abs(matches[0].start - row.start));
    }
    if (samples.length >= 4 && samples.sort((a, b) => a - b)[Math.floor(samples.length / 2)] > 1.3)
      return;
  }
  return r;
}
// The album and single share a title but their openings have different cues.
function suitable(id, r) {
  return !(
    id === "5BOZ4skcMubA0R6RD4zf64" &&
    r?.source === "LRCLIB" &&
    Math.abs((r.rows?.[0]?.start ?? 0) - 15.93) < 0.18
  );
}

// created by prism.macroworks.co.uk
function alignment(native, words) {
  const same = { bad: false, offset: 0 };
  const pairs = matchStarts(native, words);
  if (pairs.length < 4) return same;
  const diffs = pairs.map((p) => p.delta);
  const offset = median(diffs),
    size = Math.abs(offset);
  const stable = diffs.filter((x) => Math.abs(x - offset) < 0.145).length >= 0.78 * diffs.length;
  const sustained = diffs.some(
    (_, i) => i >= 3 && diffs.slice(i - 3, i + 1).every((x) => Math.abs(x - offset) > 0.24),
  );
  if (stable && !sustained && size <= 5 && words[0].start + offset >= 0) {
    // Allow small corrections only with tightly clustered independent anchors.
    const tight =
      pairs.length >= 7 &&
      diffs.filter((x) => Math.abs(x - offset) < 0.035).length >= 0.85 * pairs.length;
    return pairs.length >= 5 && size >= (tight ? 0.055 : 0.135) ? { bad: false, offset } : same;
  }
  // Follow a changing clock only if adjacent, independent observations agree.
  // A discontinuity usually indicates a different edit, not a tempo change.
  if (pairs.length >= 7 && pairs.length >= 0.45 * Math.min(native.length, words.length)) {
    const knots = pairs.map(({ at }, i) => ({
      at,
      delta: median(diffs.slice(Math.max(0, i - 1), i + 2)),
    }));
    const coherent = knots.every(({ at, delta }, i) => {
      if (Math.abs(delta) > 5) return false;
      if (!i) return true;
      const prev = knots[i - 1],
        gap = at - prev.at;
      return gap > 0 && Math.abs(delta - prev.delta) <= Math.min(0.52, 0.06 + gap * 0.045);
    });
    const support = pairs.filter((p, i) => Math.abs(p.delta - knots[i].delta) < 0.18).length;
    if (
      coherent &&
      support >= pairs.length * 0.78 &&
      words[0].start + knots[0].delta >= 0 &&
      knots.filter((p) => Math.abs(p.delta) > 0.16).length >= 3
    ) {
      return { bad: false, offset: 0, knots };
    }
  }
  // Different verses may have different sub-second offsets. Require three
  // consecutive anchors to support a section and limit the time-scale change.
  if (pairs.length >= 8 && Math.max(...diffs.map(Math.abs)) < 0.86) {
    const knots = [];
    for (let i = 1; i < pairs.length - 1; i++) {
      const window = diffs.slice(i - 1, i + 2);
      if (Math.max(...window) - Math.min(...window) > 0.19) continue;
      const delta = median(window);
      knots.push({ at: pairs[i].at, delta: Math.abs(delta) < 0.12 ? 0 : delta });
    }
    if (
      knots.length >= pairs.length * 0.5 &&
      knots.some((k) => Math.abs(k.delta) > 0.19) &&
      words[0].start + knots[0].delta >= 0 &&
      knots.every(
        (k, i) => !i || Math.abs(k.delta - knots[i - 1].delta) < 0.12 * (k.at - knots[i - 1].at),
      )
    ) {
      return { bad: false, offset: 0, knots };
    }
  }
  const bad = diffs.filter((x) => Math.abs(x) > 0.85).length;
  const drift = diffs.some(
    (_, i) => i >= 3 && diffs.slice(i - 3, i + 1).every((x) => Math.abs(x) > 1.2),
  );
  return { bad: drift || bad >= Math.max(3, diffs.length * 0.28), offset: 0 };
}
function median(values) {
  const a = values.slice().sort((a, b) => a - b),
    m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function tokens(text) {
  return (
    String(text || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/['’]/g, "")
      .match(/[\p{L}\p{N}]+/gu) || []
  );
}
function matchStarts(native, words) {
  // Index the first word of every possible phrase, including starts inside merged lines.
  const index = new Map(),
    stream = [];
  for (const row of words) {
    const keys = tokens(row.text);
    const slots = row.slots?.length === keys.length ? row.slots : null;
    for (let j = 0; j < keys.length; j++) {
      const at = j ? slots?.[j].start : row.start;
      if (Number.isFinite(at)) {
        if (!index.has(keys[j])) index.set(keys[j], []);
        index.get(keys[j]).push({ at, pos: stream.length, row, j });
      }
      stream.push(keys[j]);
    }
  }
  // Choose the best ordered sequence across the recording, not the nearest
  // occurrence one line at a time. Prefix maxima keep this sparse for long tracks.
  const tree = new Array(stream.length + 1);
  function better(a, b) {
    if (!a) return b;
    if (!b) return a;
    if (a.score !== b.score) return a.score > b.score ? a : b;
    return a.error <= b.error ? a : b;
  }
  function prefix(n) {
    let best;
    for (; n > 0; n -= n & -n) best = better(best, tree[n]);
    return best;
  }
  for (const line of native) {
    const keys = tokens(line.text);
    if (!Number.isFinite(line.start) || !keys.length || (keys.length === 1 && keys[0].length < 5))
      continue;
    const items = index.get(keys[0]) || [];
    const possible = [];
    for (const p of items) {
      const delta = line.start - p.at,
        distance = Math.abs(delta);
      if (distance > 12 && (keys.length < 3 || items.length !== 1)) continue;
      let n = 1;
      while (n < keys.length && n < 12 && keys[n] === stream[p.pos + n]) n++;
      if (n < Math.min(3, keys.length) || (distance > 12 && n < Math.min(keys.length, 12))) continue;
      const prev = prefix(p.pos);
      const jump = prev ? Math.abs(prev.pair.delta - delta) : 0;
      possible.push({
        pair: { ...p, delta, line },
        prev,
        score: (prev?.score || 0) + 4 + Math.min(6, n),
        error: (prev?.error || 0) + Math.min(6, distance) + Math.min(jump, 4) * 2 + (p.j ? 0.04 : 0),
      });
    }
    // A line can only be consumed once, so insert all its candidates together.
    for (const item of possible) {
      for (let i = item.pair.pos + 1; i < tree.length; i += i & -i) tree[i] = better(tree[i], item);
    }
  }
  const pairs = [];
  for (let node = prefix(stream.length); node; node = node.prev) pairs.push(node.pair);
  return pairs.reverse();
}
function retime(rows, { offset, knots }) {
  if (!knots && !offset) return rows;
  function move(t) {
    if (!Number.isFinite(t)) return t;
    if (!knots) return t + offset;
    let low = 0,
      high = knots.length;
    while (low < high) {
      const m = (low + high) >> 1;
      if (knots[m].at <= t) low = m + 1;
      else high = m;
    }
    const a = knots[low - 1],
      b = knots[low];
    if (!a || !b) return t + (a || b).delta;
    return t + a.delta + ((b.delta - a.delta) * (t - a.at)) / (b.at - a.at);
  }
  return rows.map((r) => ({
    ...r,
    start: move(r.start),
    end: move(r.end),
    slots: r.slots?.map((w) => ({ ...w, start: move(w.start), end: move(w.end) })),
  }));
}
// created by prism.macroworks.co.uk
// Complete coverage is necessary, but a file can still put five words in 150 ms
// or stretch its first syllable over an instrumental break.
function cadence(row) {
  const slots = row.slots;
  if (!slots || slots.length < 3) return 0;
  const gaps = slots.slice(1).map((s, i) => s.start - slots[i].start);
  const typical = median(gaps.slice(1));
  const lead = gaps[0];
  let cost = 0;
  if (lead > Math.max(0.8, typical * 3.5)) cost += Math.min(4, lead);
  if (lead > 2.2) cost += 2;
  if (typical < 0.083) cost += 1.5;
  if (gaps.some((x) => x < 0.035)) cost += 0.85;
  if (slots.length >= 5 && slots.at(-1).start - slots[0].start < 0.105 * gaps.length) cost += 1.25;
  return cost;
}
function selectTimings(candidates, d) {
  if (!candidates.length) return null;
  const byTitle = candidates.filter((c) => c.guide?.length >= 4).sort((a, b) => b.score - a.score);
  const guide = d.anchors?.length >= 4 ? d.anchors : byTitle[0]?.guide || [];
  const options = [];
  for (const candidate of candidates) {
    const check = alignment(guide, candidate.rows);
    if (check.bad) continue;
    const rows = retime(candidate.rows, check);
    if (rows !== candidate.rows && !grade(rows, candidate.source, d.duration)) continue;
    const matches = matchStarts(guide, rows);
    const pairs = matches.filter((p) => !p.j);
    const sufficient = pairs.length >= Math.max(4, Math.min(rows.length, guide.length) * 0.4);
    const refs = new Map(sufficient ? pairs.map((p) => [p.row, p.line.start]) : []);
    const distance = sufficient ? median(pairs.map((p) => Math.abs(p.delta))) : 0;
    const cost = rows.reduce((s, row) => s + cadence(row), 0) / rows.length;
    const quality =
      candidate.score -
      2.5 * cost -
      (guide.length >= 6 ? (sufficient ? Math.min(5, distance * 6) : 3) : 0);
    const inside = new Map();
    if (sufficient)
      for (const p of matches)
        if (p.j && Math.abs(p.delta) < 0.65 && tokens(p.line.text).length >= 3) {
          if (!inside.has(p.row)) inside.set(p.row, new Map());
          inside.get(p.row).set(p.j, p.line.start);
        }
    options.push({ candidate, rows, quality, refs, inside });
  }
  options.sort((a, b) => b.quality - a.quality);
  const main = options[0];
  if (!main) return null;
  // Match only the SAME occurrence. A live singer can stretch a later chorus.
  // A provider gets one vote per occurrence. Mirrors of identical data count once.
  const bank = new Map();
  const keyOf = (r) => r.slots.map((s) => tokens(s.word).join("")).join(" ");
  for (const option of options) {
    for (const row of option.rows) {
      if (!row.slots?.length) continue;
      const key = keyOf(row);
      if (!bank.has(key)) bank.set(key, []);
      bank.get(key).push({ row, option, anchor: option.refs.get(row), cost: cadence(row) });
    }
  }
  const rows = main.rows.map((row, i) => {
    if (!row.slots?.length) return row;
    const ref = main.refs.get(row);
    const first = ref ?? row.start;
    const next = main.rows[i + 1]?.start ?? d.duration;
    const prev = main.rows[i - 1]?.slots?.at(-1)?.start ?? main.rows[i - 1]?.start ?? -1;
    const perSource = new Map(),
      seen = new Set();
    let pick = { row, cost: cadence(row) };
    const rating = (x) => x.cost + (ref == null ? 0 : Math.min(2, Math.abs(x.row.start - ref) * 3));
    for (const x of bank.get(keyOf(row))) {
      const r = x.row;
      if (x.option === main && r !== row) continue;
      if (r.slots.length !== row.slots.length || r.start <= prev || r.slots.at(-1).start >= next)
        continue;
      if (x.anchor !== ref || Math.abs(r.start - first) > (ref == null ? 0.25 : 1.55)) continue;
      if (rating(x) + 0.35 < rating(pick)) pick = x;
      const name = x.option.candidate.source;
      if (!perSource.has(name) || rating(x) < rating(perSource.get(name))) perSource.set(name, x);
    }
    const voters = [];
    for (const { row: r } of perSource.values()) {
      const signature = r.slots.map((w) => Math.round(1000 * w.start)).join(",");
      if (seen.has(signature) || Math.abs(r.start - pick.row.start) > 0.18) continue;
      seen.add(signature);
      voters.push(r);
    }
    const base = pick.row;
    const starts = base.slots.map((w) => w.start);
    // If BOTH sources have a broken run, recover only the outlier onsets
    // corroborated by three different occurrences. Never copy a whole chorus.
    if (
      ref != null &&
      starts.length >= 4 &&
      pick.cost >= 0.8 &&
      bank
        .get(keyOf(row))
        .some(
          (x) =>
            x.row !== base &&
            x.anchor === ref &&
            x.cost >= 0.8 &&
            Math.abs(x.row.slots[1].start - starts[1]) > 0.55,
        )
    ) {
      const examples = new Map();
      for (const x of bank.get(keyOf(row))) {
        if (
          x.anchor != null &&
          x.cost === 0 &&
          Math.abs(x.anchor - ref) > 1 &&
          Math.abs(x.anchor - x.row.start) < 0.18 &&
          x.row.slots.length === starts.length
        )
          examples.set(x.anchor, x.row);
      }
      if (examples.size >= 3) {
        const all = Array.from(examples.values());
        const span = (r) => r.slots.at(-1).start - r.start;
        const middle = median(all.map(span));
        const trusted = all.filter((r) => Math.abs(span(r) - middle) < 0.36);
        if (trusted.length >= 3) {
          const model = starts.map((_, j) => median(trusted.map((r) => r.slots[j].start - r.start)));
          const votes = trusted.filter((r) =>
            r.slots.every((w, j) => Math.abs(w.start - r.start - model[j]) < 0.235),
          );
          if (
            votes.length >= Math.max(3, trusted.length * 0.55) &&
            Math.abs(starts[1] - ref - model[1]) > 0.52 &&
            ref > prev &&
            ref + model.at(-1) < next
          ) {
            starts[0] = ref;
            for (let j = 1; j < starts.length; j++)
              if (Math.abs(starts[j] - ref - model[j]) > 0.24) starts[j] = ref + model[j];
          }
        }
      }
    }
    // Compare word starts separately. A majority must agree within 70 ms.
    // With just two conflicting sources keep the stronger occurrence intact.
    if (voters.length >= 3) {
      for (let j = 1; j < starts.length; j++) {
        const cues = voters.map((r) => r.slots[j].start).sort((a, b) => a - b);
        let cluster = [];
        for (const lo of cues) {
          const group = cues.filter((x) => x >= lo && x - lo <= 0.07);
          if (group.length > cluster.length) cluster = group;
        }
        if (cluster.length <= cues.length / 2) continue;
        const t = median(cluster);
        if (Math.abs(t - starts[j]) > 0.055 && t > starts[j - 1] + 0.025 && t < next) starts[j] = t;
      }
    }
    if (
      ref != null &&
      ref > prev &&
      ref - starts[0] > 0.24 &&
      ref - starts[0] < 1.25 &&
      cadence(base) >= 0.8 &&
      starts[1] - ref > 0.09 &&
      starts[1] - ref < 0.9 &&
      base.slots[0].end > ref
    )
      starts[0] = ref;
    // When one provider merged two lines, the second line start gives us
    // a word-level reference. Require an independent timing to corroborate it.
    for (const [j, anchor] of main.inside.get(row) || []) {
      if (Math.abs(anchor - starts[j]) < 0.09) continue;
      const alt = voters.find((r) => Math.abs(r.slots[j].start - anchor) < 0.045);
      if (alt && anchor > starts[j - 1] + 0.03 && anchor < (starts[j + 1] ?? next) - 0.03)
        starts[j] = alt.slots[j].start;
    }
    if (starts.some((t, j) => j && t <= starts[j - 1])) return base;
    if (base === row && starts.every((t, j) => t === row.slots[j].start)) return row;
    const slots = base.slots.map((w, j) => {
      const boundary = starts[j + 1] ?? next;
      const joined = base.slots[j + 1] && Math.abs(w.end - base.slots[j + 1].start) < 0.035;
      const end = joined ? boundary : Math.min(boundary, starts[j] + w.end - w.start);
      return { ...w, word: row.slots[j].word, start: starts[j], end };
    });
    return { ...row, start: starts[0], end: slots.at(-1).end, slots };
  });
  const valid =
    rows.every((r, i) => !i || r.start > rows[i - 1].start) &&
    grade(rows, main.candidate.source, d.duration);
  const { guide: unused, ...result } = main.candidate;
  return { ...result, originalRows: main.candidate.rows, rows: valid ? rows : main.rows };
}

async function lookup(d, onResult = () => {}, preview = () => {}, lines = () => {}) {
  let offered = false;
  let errors = 0;
  const candidates = [],
    seen = new Map();
  function take(r) {
    if (!r || !suitable(d.id, r) || (d.anchors && alignment(d.anchors, r.rows).bad)) return;
    const signature = JSON.stringify(r.rows.map((row) => row.slots?.map((w) => w.start)));
    if (seen.has(signature)) {
      const prior = seen.get(signature);
      const guide = prior.guide?.length ? prior.guide : r.guide;
      if (r.score > prior.score) Object.assign(prior, r);
      prior.guide = guide;
      return;
    }
    seen.set(signature, r);
    candidates.push(r);
    if (!offered) {
      const first = selectTimings([r], d);
      if (first) {
        offered = true;
        preview(first);
      }
    }
  }
  const tries = [];
  tries.push(
    (async () => {
      const raw = await fetchText(
        "https://raw.githubusercontent.com/amll-dev/amll-ttml-db/refs/heads/main/spotify-lyrics/" +
          d.id +
          ".ttml",
      );
      if (raw) take(grade(ttml(raw), "AMLL", d.duration, 2));
    })(),
  );
  if (d.title && d.artist && d.duration > 0 && d.lr !== false)
    tries.push(
      (async () => {
        const q = new URLSearchParams({
          track_name: d.title.replace(/\s*[\[(](?:feat\.?|ft\.?|featuring)\s+[^)\]]*[\])]/gi, "").trim(),
          artist_name: d.artist,
        });
        const url = "https://lrclib.net/api/";
        // Inspect alternate releases even when the first hit has all the words.
        // Search already returns the Lyricsfiles, so avoid an extra GET on a hit.
        const raw = await fetchText(url + "search?" + q, 6500000);
        if (!raw) return;
        const list = JSON.parse(raw)
          .filter((x) => matches(d, x))
          .sort((a, b) => Math.abs(d.duration - a.duration) - Math.abs(d.duration - b.duration));
        const timed = list.find((x) => x.syncedLyrics);
        const fallbackLines = () => {
          if (timed) {
            const fallback = parseLRC(timed.syncedLyrics, d.duration * 1000)
              .filter((r) => r.start >= 0 && r.start < d.duration)
              .map(({ start, text }) => ({ start, text }));
            if (fallback.length && fallback.length <= 1800) lines(fallback);
          }
        };
        const files = new Set();
        for (const x of list.filter((x) => x.hasWordSync).slice(0, 12)) {
          if (files.has(x.lyricsfile)) continue;
          files.add(x.lyricsfile);
          take(await lr(x, d));
        }
        if (!offered) fallbackLines();
        if (!candidates.some((x) => x.source === "LRCLIB") && !d.anchors) {
          const hit = await fetchText(url + "get?" + q + "&duration=" + Math.round(d.duration));
          if (hit) {
            const x = JSON.parse(hit);
            if (matches(d, x)) take(await lr(x, d));
          }
        }
      })(),
    );
  if (d.red !== false && /^[A-Z]{2}[A-Z0-9]{3}\d{7}$/i.test(d.isrc || ""))
    tries.push(
      (async () => {
        const raw = await fetchText("https://lrc.red/s/" + d.isrc.toUpperCase() + ".lyricsfile.yaml");
        if (!raw) return;
        const p = await Lyricsfile.parseYaml(raw, d.duration * 1000);
        take(grade(timedRows(p.karaoke), "lrc.red", d.duration, 1.5));
      })(),
    );
  // Start the rate-limited track-ID request alongside the other providers.
  tries.push(moreWords(d, d.reference).then(take));
  for (const r of await Promise.allSettled(tries)) if (r.status === "rejected") errors++;
  const best = selectTimings(candidates, d);
  if (best) onResult(best);
  return { best, errors, conflict: !best && candidates.length > 0 };
}
module.exports = {
  alignment,
  matchStarts,
  retime,
  selectTimings,
  suitable,
  lookup,
  ttml,
  grade,
  matches,
  seconds,
};
// created by prism.macroworks.co.uk
