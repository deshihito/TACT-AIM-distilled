// Combat rating サブシステムの単体テスト。
// Rate（戦闘記録→スコア集計）と Ranking（CP ランキング生成）を合成データで駆動し、
// 手計算した期待値と照合する。蒸留（generated → distilled 置換）の前後で
// 同じ期待値が通ることが置換の等価条件になる。
function makeCtx() {
  const t = {};
  return new Proxy(t, {
    get(o, p) {
      if (p === 'measureText') return () => ({ width: 10 });
      if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (p === 'getImageData') return () => ({ data: [] });
      if (typeof p === 'string' && !(p in o)) return () => {};
      return o[p];
    },
    set(o, p, v) { o[p] = v; return true; },
  });
}
function makeCanvas() { const ctx = makeCtx(); return { width: 0, height: 0, style: {}, getContext: () => ctx }; }
globalThis.document = { createElement: () => makeCanvas() };
globalThis.window = {};
globalThis.Image = class {
  constructor() { this.complete = true; this.naturalWidth = 100; this.naturalHeight = 100; }
  set src(v) {} get src() { return ''; }
};

const base = new URL('../../dist/src/', import.meta.url).pathname;
const { Runtime } = await import(base + 'runtime/runtime.js');
const { createProject } = await import(base + 'generated/project.js');
const { G } = await import(base + 'generated/globals.js');

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const rating = rt.sprites.find(s => s.name === 'Combat rating');

function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
let failures = 0;
function expectClose(name, actual, expected, tol = 1e-9) {
  const ok = Math.abs(Number(actual) - expected) <= tol;
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${actual} (expected ${expected})`);
  if (!ok) failures++;
}
function expectEq(name, actual, expected) {
  const ok = String(actual) === String(expected);
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${JSON.stringify(actual)} (expected ${JSON.stringify(expected)})`);
  if (!ok) failures++;
}

// ---- Rate ----
// Combat_data は 1 イベント 7 フィールド:
// [type, OtherCP, CP_freq, amount, opponentId, Special_weapon, cloudField44]
// （書き込み側は Pen/All の Add combat data 相当の手順）
G.Combat_Power = 200;
rating.survive = 0; rating.time = 0; rating.scorePlus = 0; rating.scoreMinus = 0; rating.enemyCp = 120;
G.Combat_data.items = [
  // Hit: OCP = floor(12345/10000)*100 + 12345%10000 = 2445
  //   b = (120*0.8 + 2445*0.2)/200 = 2.925 → score_p += 30*2.925*5 = 438.75
  //   survive += (60/30)*(1+(2445/200-1)*0.2)*3 = 19.47, time += 60
  'Hit', 12345, 60, 30, '', '0', '0',
  // Death + 特殊武器: estimate = 200*1.8 = 360, OCP = 5000
  //   b = (120*0.8 + 5000*0.2)/360 = 3.0444... → score_n += (50/b)*10 = 164.2335...
  //   特殊武器なので ECP = b/3 = 1.01481... に置き換わる
  //   survive += (30/30)*(1+(5000/360-1)*0.2)*3 = 10.7333..., time += 30
  'Death', 5000, 30, 999, '', '1', '0',
  // Run は集計対象外
  'Run', 100, 30, 10, '', '0', '0',
];
drive(rating.Rate());
expectClose('scorePlus', rating.scorePlus, 438.75);
expectClose('scoreMinus', rating.scoreMinus, 164.2335766423356, 1e-6);
expectClose('time', rating.time, 90);
expectClose('survive', rating.survive, 30.20333333333333, 1e-6);
expectClose('enemyCp after special-weapon record', rating.enemyCp, 1.0148148148148148, 1e-9);
expectEq('Combat_data cleared', G.Combat_data.length, 0);

// ---- Ranking ----
// CLOUD は 1 プレイヤー 59 フィールド（#Number of data = 59）。
// Ranking は各レコードの 59 番フィールドを (値, 値) の組として集め、降順に並べる
// （生成側の式は item(a + Number_of_data) と item(a + 59) で、現行値では同義）。
G.CLOUD.items = [];
for (let r = 0; r < 2; r++) {
  const rec = new Array(59).fill('');
  rec[0] = 'player' + (r + 1);
  rec[58] = r === 0 ? '300' : '150';
  G.CLOUD.items.push(...rec);
}
drive(rating.Ranking());
expectEq('Ranking', G.Ranking.items.map(String).join(','), '300,300,150,150');

if (failures) {
  console.error(`COMBAT RATING TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('COMBAT RATING TEST: PASS');
