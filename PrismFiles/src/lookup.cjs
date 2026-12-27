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
  return grade(rows, "LRCLIB", d.duration, 1 - Math.abs(d.duration - x.duration) * 0.45);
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
  const clean = (x) =>
    x.text
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[^\p{L}\d]/gu, "");
  const map = (rows) => {
    const m = new Map();
    for (const row of rows) {
      const key = clean(row);
      if (key.length < 5 || !Number.isFinite(row.start)) continue;
      if (!m.has(key)) m.set(key, []);
      m.get(key).push(row.start);
    }
    return m;
  };
  const a = map(native),
    b = map(words),
    pairs = [];
  for (const [key, times] of a) {
    const other = b.get(key);
    if (!other || other.length !== times.length) continue;
    times.forEach((t, i) => pairs.push([t, t - other[i]]));
  }
  pairs.sort((x, y) => x[0] - y[0]);
  if (pairs.length < 4) return { bad: false, offset: 0 };
  const median = (list) => list.slice().sort((x, y) => x - y)[list.length >> 1];
  const shifts = pairs.map((x) => x[1]),
    offset = median(shifts);
  const consistent = shifts.filter((x) => Math.abs(x - offset) < 0.23).length >= 0.8 * shifts.length;
  if (
    consistent &&
    Math.abs(offset) > 0.38 &&
    Math.abs(offset) <= 5 &&
    pairs.length >= 6 &&
    words[0].start + offset >= 0
  )
    return { bad: false, offset };
  const bad = shifts.filter((x) => Math.abs(x) > 0.85).length;
  const drift = shifts.some(
    (_, i) => i >= 3 && shifts.slice(i - 3, i + 1).every((x) => Math.abs(x) > 1.2),
  );
  return { bad: drift || bad >= Math.max(3, shifts.length * 0.28), offset: 0 };
}

async function lookup(d, onResult = () => {}) {
  let best = null,
    errors = 0;
  function take(r) {
    if (r && d.anchors && alignment(d.anchors, r.rows).bad) return;
    if (r && suitable(d.id, r) && (!best || r.score > best.score)) {
      best = r;
      onResult(r);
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
        const hit =
          d.anchors || d.id === "5BOZ4skcMubA0R6RD4zf64"
            ? ""
            : await fetchText(url + "get?" + q + "&duration=" + Math.round(d.duration));
        if (hit) {
          const x = JSON.parse(hit);
          if (matches(d, x)) take(await lr(x, d));
        }
        if (best?.words && best.done === best.total && best.score >= 105.94) return;
        const raw = await fetchText(url + "search?" + q, 6500000);
        if (!raw) return;
        const list = JSON.parse(raw)
          .filter((x) => matches(d, x) && x.hasWordSync)
          .sort((a, b) => Math.abs(d.duration - a.duration) - Math.abs(d.duration - b.duration));
        for (const x of list.slice(0, 4)) {
          take(await lr(x, d));
          if (best?.words && best.done === best.total) break;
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
  for (const r of await Promise.allSettled(tries)) if (r.status === "rejected") errors++;
  if (!best?.words || best.done < best.total) {
    try {
      take(await moreWords(d, best || d.reference));
    } catch {
      errors++;
    }
  }
  return { best, errors };
}
module.exports = { alignment, suitable, lookup, ttml, grade, matches, seconds };
// created by prism.macroworks.co.uk
