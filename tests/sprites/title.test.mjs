// Title サブシステムの単体テスト。
// 17.1 で Check bullet damage は Title から Pen/All の Set val へ移ったため、
// ダメージ表の構築は Set val 経由で検証する。script3 のエイプリルフール処理
// （キャラ名シャッフル）も合成データで検証する。
// 蒸留（generated → distilled 置換）の前後で同じ期待値が通ることが置換の等価条件。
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
const { setRngSource } = await import(base + 'runtime/cast.js');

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
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }

// ---- Check bullet damage ----
// Bullet_list は "" 区切りの武器レコード列。ダメージ表への登録条件は
// レコード内に "Break wall" / "Set length" / "Sword damage" のいずれかがあること。
// "Damage" の次フィールドがダメージ値、"Laser" は +5 フィールドがダメージ値。
// 同名武器が複数ヒットしたらダメージは平均され、range 種別（d）がそのつど追加される。
{
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  const pen = rt.sprites.find(s => s.name === 'Pen/All');
  G.Bullet_list.items = [
    'GunA', 'Damage', '50', '',
    'GunB', 'Break wall', 'Damage', '30', 'Laser', 'x', 'x', 'x', 'x', '77', '',
    'GunC', 'Roll step', 'Sword damage', '40', '',
  ];
  G.Remaining_bullet.items = [];
  drive(pen.Set_val());
  // GunA は登録条件なし → 不在。GunB は Damage=30 と Laser=77 の平均 53.5、range "5" が2回。
  // GunC は Sword damage=40、Roll step なので range "6"。
  expectEq('Bullet_damage', G.Bullet_damage.items.map(String).join(','), 'GunB,53.5,5,5,GunC,40,6');

  // Remaining_bullet に載っている武器は除外される
  G.Remaining_bullet.items = ['GunC'];
  drive(pen.Set_val());
  expectEq('Bullet_damage (GunC excluded)', G.Bullet_damage.items.map(String).join(','), 'GunB,53.5,5,5');
}

// ---- script3: エイプリルフール（4/1）のキャラ名シャッフル ----
{
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  // 日付を 4/1 に固定する（current はインスタンスメソッドなので差し替え可能）
  rt.current = (field) => (field === 'MONTH' ? 4 : field === 'DATE' ? 1 : 0);
  let seed = 999;
  setRngSource(() => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  });
  createProject(rt);
  // Character_2 は 1 キャラ 15 フィールド。field1 = 名前、field2 = 付け替え対象。
  G.Character_2.items = [];
  const chars = [['April Cat', '狙撃ワープ'], ['Normal1', 'B2'], ['Normal2', 'C2']];
  for (const [name, f2] of chars) {
    const rec = new Array(15).fill('');
    rec[0] = name; rec[1] = f2;
    G.Character_2.items.push(...rec);
  }
  rt.greenFlag();
  for (let f = 0; f < 300; f++) rt.stepThreads();
  expectEq('Version_name gets April suffix', G.Version_name, 'v17.1 April');
  expectEq('April Cat keeps its field2', G.Character_2.item(2), '狙撃ワープ');
  const v2 = String(G.Character_2.item(17));
  const v3 = String(G.Character_2.item(32));
  expectTrue(`Normal1 field2 shuffled into pool (${v2})`, v2 === 'B2' || v2 === 'C2');
  expectTrue(`Normal2 field2 shuffled into pool (${v3})`, v3 === 'B2' || v3 === 'C2');
}

if (failures) {
  console.error(`TITLE TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('TITLE TEST: PASS');
