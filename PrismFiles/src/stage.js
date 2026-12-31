// created by prism.macroworks.co.uk
(() => {
  const Socket = WebSocket,
    send = (type, value) => parent.postMessage({ type, value }, location.origin);
  let job,
    launch,
    clock = 0,
    ws,
    elapsed = 0,
    preview = false,
    rng = 500;
  const anims = new Map(),
    animate = Element.prototype.animate,
    NativeDate = Date;
  const passes = [540, 270].map((w) => new OffscreenCanvas(w, (w * 16) / 9).getContext("2d"));
  const tile = document.createElement("canvas");
  tile.width = 135;
  tile.height = 240;
  const ctx = tile.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingQuality = "high";
  const fail = (e) => send("error", e.message || String(e));
  window.onerror = (m, url, line) => fail(m + " at " + line);
  window.onunhandledrejection = (e) => fail(e.reason);
  // This frame has no credentials or Spotify connection.
  window.WebSocket = class {
    constructor() {
      this.readyState = 3;
    }
    close() {}
    send() {}
  };
  window.requestAnimationFrame = () => 0;
  Math.random = () => (rng = (Math.imul(1664525, rng) + 1013904223) >>> 0) / 4294967296;
  Object.defineProperty(performance, "now", { value: () => 1000 + clock });
  Element.prototype.animate = function (...args) {
    const anim = animate.apply(this, args);
    anim.pause();
    anim.currentTime = 0;
    anims.set(anim, clock);
    return anim;
  };
  function tick(ms) {
    clock = preview ? elapsed : ms;
    for (const [anim, start] of anims) {
      if (anim.playState === "idle" || !anim.effect?.target?.isConnected) {
        anims.delete(anim);
        continue;
      }
      const t = clock - start;
      anim.currentTime = Math.max(0, t);
      if (t >= anim.effect.getComputedTiming().endTime) {
        anims.delete(anim);
        anim.cancel();
      }
    }
  }
  const host = {
    tick,
    ready(fn, views) {
      launch = fn;
      send("ready", views);
    },
    levels(t) {
      const i = Math.floor(t * 100),
        x = job.levels[i];
      if (!x) return { level: 0.15, bass: 0, high: 0, hit: 0, drop: 0, seq: i };
      let hit = 0,
        drop = 0;
      for (let k = 0; k <= Math.min(i, 38); k++) {
        let v = job.levels[i - k];
        hit = Math.max(hit, v[3] * Math.exp(-k / 8));
        drop = Math.max(drop, v[4] * Math.exp(-k / 14));
      }
      return {
        bass: x[0] / 255,
        level: x[1] / 255,
        high: x[2] / 255,
        hit: hit / 255,
        drop: drop / 255,
        seq: i,
      };
    },
    inspect(canvas, i) {
      let image = canvas;
      for (const p of passes) {
        p.drawImage(image, 0, 0, p.canvas.width, p.canvas.height);
        image = p.canvas;
      }
      ctx.drawImage(image, 0, 0, 135, 240);
      const bytes = ctx.getImageData(0, 0, 135, 240).data;
      let str = "";
      for (let y = 0; y < 32; y++)
        for (let x = 0; x < 18; x++) {
          let sum = 0,
            n = 0;
          for (let v = Math.round(y * 7.5); v < Math.round((y + 1) * 7.5); v++)
            for (let u = Math.round(x * 7.5); u < Math.round((x + 1) * 7.5); u++) {
              const j = (v * 135 + u) * 4;
              sum += bytes[j] * 0.299 + bytes[j + 1] * 0.587 + bytes[j + 2] * 0.114;
              n++;
            }
          str += String.fromCharCode(Math.round(sum / n));
        }
      canvas.signature = "map:" + i + ":" + btoa(str);
    },
  };
  const P = {
    data: { item: { uri: "spotify:track:0000000000000000000000", metadata: {} } },
    getProgress: () => clock,
    getDuration: () => 1000 * (job?.duration || 1),
    isPlaying: () => true,
    getVolume: () => 1,
    addEventListener() {},
  };
  window.Spicetify = {
    creatorHost: host,
    Player: P,
    Playbar: { Button: class {} },
    CosmosAsync: { get: async () => ({}) },
  };
  window.addEventListener("message", async (e) => {
    if (e.origin !== location.origin || e.source !== parent || !e.data?.job || job) return;
    job = e.data.job;
    P.data.item.uri = "spotify:track:" + job.id;
    preview = e.data.preview;
    elapsed = e.data.ms;
    window.Date = class extends NativeDate {
      constructor(...args) {
        super(...(args.length ? args : [job.epoch + clock]));
      }
      static now() {
        return job.epoch + clock;
      }
    };
    try {
      if (preview) {
        await launch(
          job,
          { readyState: 1 },
          { ms: elapsed, show: (canvas) => send("preview", canvas.transferToImageBitmap()) },
        );
        return;
      }
      ws = new Socket(location.href.replace(/^http/, "ws").replace(/stage\.html$/, job.key));
      let settled = false;
      ws.onclose = () => {
        if (!settled) fail("Render connection closed");
      };
      ws.onmessage = async ({ data }) => {
        if (data === "ready") {
          try {
            await launch(job, ws);
          } catch (e) {
            settled = true;
            fail(e);
            ws.close();
          }
        } else if (data.startsWith("ack:")) {
          const n = Number(data.slice(4));
          host.ack(n);
          if (n % 10 === 0) send("progress", Math.floor((n * 100) / Math.ceil(job.fps * job.duration)));
        } else if (data === "checking") send("checking");
        else if (data.startsWith("saved:")) {
          settled = true;
          send("saved", data.slice(6));
        } else if (data.startsWith("error:")) {
          settled = true;
          fail(data.slice(6));
        }
      };
    } catch (e) {
      fail(e);
    }
  });
})();
