// created by prism.macroworks.co.uk
const assert = require("node:assert/strict"),
  src = require("fs").readFileSync(require("node:path").join(__dirname, "../src/Prism.js"), "utf8");
const compile = new Function(
  'let time=0,performance={now:()=>time},uri="test",theme="prism",soft=false,line={style:{}},stage={style:{}},sceneName="echo";' +
    src.slice(
      src.indexOf("function wobblePose("),
      src.indexOf("const dissolve = document.createElement"),
    ) +
    ";return {scoreCut,run(n,ms,move,reduced=false){soft=reduced;time=ms;sceneName=String(n);cut=move;poseWord(n,2,.5,.9,1280,720,1);return [line.style.transform,stage.style.perspective]}}",
);
require("node:test")(
  "Motion follows the beat, blends from interrupted poses and respects reduced motion",
  () => {
    const { scoreCut } = compile();
    const choices = [
      [0.12, 0.1, 0, 0],
      [0.84, 0.42, 0.1, 0.1],
      [0.96, 0.91, 0.9, 1],
    ];
    let kinds = [];
    for (const values of choices)
      for (const index of [0, 1]) {
        const move = scoreCut(...values, 0.5, "", index);
        kinds.push(move.kind);
        assert.notEqual(scoreCut(...values, 0.5, move.kind, index).kind, move.kind);
        assert(
          scoreCut(...values, 0.29, "", index).duration < scoreCut(...values, 0.88, "", index).duration,
        );
        const { run } = compile(),
          base = run(-1, 0, null);
        assert.deepEqual(run(3, 20, move), base);
        const mid = run(3, 20 + move.duration / 2, move);
        assert.notDeepEqual(mid, base);
        assert.deepEqual(run(4, 20 + move.duration / 2, move), mid);
        assert.deepEqual(run(4, 30 + 2 * move.duration, move), base);
        assert.deepEqual(run(2, 1600, move, true), run(3, 1700, move, true));
      }
    assert.equal(new Set(kinds).size, 6);
  },
);
