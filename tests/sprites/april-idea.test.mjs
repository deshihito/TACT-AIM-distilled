// April（エイプリルフールの猫）と Idea（無効化された設定入力）の単体テスト。
// どちらも原作で日付・条件ゲートの奥にあるため、通常起動ではほぼ動かない。
// 日付を差し替えて駆動し、蒸留前後で同じ振る舞いを固定する。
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

let failures = 0;
function expectEq(name, actual, expected) {
  const ok = String(actual) === String(expected);
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${JSON.stringify(actual)} (expected ${JSON.stringify(expected)})`);
  if (!ok) failures++;
}
function expectTrue(name, cond) {
  console.log(`${cond ? 'ok' : 'FAIL'}: ${name}`);
  if (!cond) failures++;
}

// ---- Idea: 'l' キーの位置予測設定。16.9 まで恒 false で無効化されていたが
// 17.1 で有効化され、初期値も 100 になった ----
{
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  const idea = rt.sprites.find(s => s.name === 'Idea');
  expectEq('prediction default is 100', G.プレイヤー位置予測機能, 100);
  rt.answer = '42';
  const gen = idea.script1();
  let r = gen.next();
  while (!r.done) r = gen.next();
  expectEq('prediction setting updated from answer', G.プレイヤー位置予測機能, '42');
}

// ---- April: 4/1 にだけ現れる猫。60〜120 秒ごとにせり上がって覗く ----
{
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  rt.current = (field) => (field === 'MONTH' ? 4 : field === 'DATE' ? 1 : 0);
  createProject(rt);
  const april = rt.sprites.find(s => s.name === 'April');
  rt.broadcast('Hide title');
  let maxPosY = -230;
  let sawCatCostume = false;
  for (let f = 0; f < 9000; f++) {
    rt.stepThreads();
    if (Number(april.pos_y) > maxPosY) maxPosY = Number(april.pos_y);
    if (april.costumeNumberName('name') === 'Cat') sawCatCostume = true;
  }
  // せり上がりは -230 から +2 × 25 フレーム = -180 が天井
  expectEq('cat peeks up to pos_y -180', maxPosY, -180);
  expectTrue('cat costume shown while waiting', sawCatCostume);
  expectEq('cat visible outside battle (X <= 400)', april.visible, true);
}

if (failures) {
  console.error(`APRIL/IDEA TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('APRIL/IDEA TEST: PASS');
