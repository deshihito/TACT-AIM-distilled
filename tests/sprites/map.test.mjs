// Map サブシステムの単体テスト。
// マップデータ表（Maps / 日替わり表）の完全性、Load map のパースと
// Delete level の削除規則、Add の取り込み規則、Fix map の重複除去、
// script1 の日替わりマップ選択とタレット配置を検証する。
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
const { SList } = await import(base + 'runtime/list.js');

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
function djb2(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
}
function freshMap() {
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  return { rt, map: rt.sprites.find(s => s.name === 'Map') };
}
// スプライトのローカルリストをフィールド名に依存せず拾う（蒸留で改名されるため）。
function spriteLists(sprite) {
  return Object.values(sprite).filter(v => v instanceof SList);
}
// 7 フィールドレコード [key, type, f3, f4, f5, f6, f7] を作る。f3 が振り分けキー。
function rec(key, f3) { return [key, '1', String(f3), '0', '0', '0', '0']; }

// ---- データ表の完全性（原作 project.json の保存値そのもの） ----
{
  const { map } = freshMap();
  const lists = spriteLists(map);
  const maps = lists.find(l => l.length === 3 && String(l.item(1)).length > 1000);
  const rotation = lists.find(l => l.length === 1000);
  expectTrue('Maps table found', !!maps);
  expectTrue('rotation table found', !!rotation);
  // Maps: "@" 区切り 7 フィールド × レコード数。末尾に "@" が付く。
  const pins = [
    { len: 15208, fields: 5201, hash: 'f23bd928' },
    { len: 15622, fields: 5355, hash: 'dad7a97f' },
    { len: 17221, fields: 5957, hash: '0f19eab8' } // 17.1 で map3 が拡張された,
  ];
  for (let i = 0; i < 3; i++) {
    const s = String(maps.item(i + 1));
    expectEq(`Maps[${i}] length`, s.length, pins[i].len);
    expectEq(`Maps[${i}] hash`, djb2(s), pins[i].hash);
    expectEq(`Maps[${i}] field count`, s.split('@').length - 1, pins[i].fields);
  }
  // 日替わり表: 値域 1..3、決定論エポック（2026-11-21）のインデックスは手計算で固定。
  const counts = { 1: 0, 2: 0, 3: 0 };
  for (let i = 1; i <= 1000; i++) counts[rotation.item(i)]++;
  expectEq('rotation counts', `${counts[1]},${counts[2]},${counts[3]}`, '345,349,306');
  expectEq('rotation[822] (day 9821)', rotation.item(822), 2);
}

// ---- Load map: パース + Delete level（f3 > 8 のレコードを先に削除） ----
{
  const { map } = freshMap();
  G.Wall___object.items = [
    ...rec('a/5', 5), ...rec('b/9', 9), ...rec('c/8', 8), ...rec('d/100', 100),
  ];
  drive(map.Load_map('1/2@7@1@2@0@0@0@4/5@6@4@5@9@9@9@'));
  // b/9 と d/100 が削除され、a/5 と c/8（境界: 8 は残る）が残り、パース結果が末尾に付く。
  expectEq(
    'Wall after Load_map',
    G.Wall___object.items.map(String).join(','),
    [...rec('a/5', 5), ...rec('c/8', 8), '1/2', '7', '1', '2', '0', '0', '0', '4/5', '6', '4', '5', '9', '9', '9'].join(','),
  );
  // 空文字列はフィールドを追加しない（Delete level だけが走る）。
  drive(map.Load_map(''));
  expectEq('Wall length after empty Load_map', G.Wall___object.length, 28);
}

// ---- Add: f3 >= 9 のレコードだけを取り込み、Maps へ追加する ----
{
  const { map } = freshMap();
  const maps = spriteLists(map).find(l => l.length === 3 && String(l.item(1)).length > 1000);
  drive(map.Add('x/1@1@5@1@0@0@0@y/2@2@9@2@0@0@0@z/3@3@8@3@0@0@0@'));
  // 境界: f3=8 は捨てられ、f3=9 だけが残る。再結合は各フィールド末尾に "@"。
  expectEq('Maps length after Add', maps.length, 4);
  expectEq('Maps[4] after Add', maps.item(4), 'y/2@2@9@2@0@0@0@');
}

// ---- Fix map: key（1 番フィールド）の重複レコードを削除する ----
{
  const { map } = freshMap();
  G.Wall___object.items = [
    ...rec('1/1', 1), ...rec('2/2', 2), ...rec('1/1', 3), ...rec('3/3', 4),
  ];
  drive(map.Fix_map());
  expectEq(
    'Wall after Fix_map',
    G.Wall___object.items.map(String).join(','),
    [...rec('1/1', 1), ...rec('2/2', 2), ...rec('3/3', 4)].join(','),
  );
}

// ---- script1: 日替わりマップ選択・ロード・タレット配置 ----
const TURRETS = {
  1: '2150,700,4450,850,4500,-850,2400,-900',
  2: '4300,-750,4300,750,2150,-500,2250,700',
  3: '2150,300,4202,450,4250,-400,2100,-650',
};
function keptFieldCount(items) {
  // Delete level が残すフィールド数（f3 <= 8 のレコード × 7）。
  let n = 0;
  for (let i = 0; i + 6 < items.length; i += 7) if (!(Number(items[i + 2]) > 8)) n += 7;
  return n;
}
function runBoot(xValue) {
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  const map = rt.sprites.find(s => s.name === 'Map');
  expectEq('deterministic day', Math.floor(rt.daysSince2000() + 0.2666), 9821);
  const wallBefore = G.Wall___object.items.slice();
  const buffBefore = G.Buff.length;
  rt.greenFlag();
  // Pen/All の初期化が開始直後に X を 0 に戻すため、Map の初回ロード
  // （0.3 秒ウェイト明け = 18 フレーム目）より前に X を差し込む。
  for (let f = 0; f < 17; f++) rt.stepThreads();
  G.X = xValue;
  for (let f = 0; f < 283; f++) rt.stepThreads();
  return { rt, map, wallBefore, buffBefore };
}
{
  // 通常起動: 2026-11-21 のマップは 2。X=0 なのでテレポートは起きない。
  const { map, wallBefore } = runBoot(0);
  expectEq('prev_map after boot', map.varByName('prev_map'), '2');
  expectEq('Turret_position for map 2', G.Turret_position.items.map(String).join(','), TURRETS[2]);
  expectEq('Wall length after boot load', G.Wall___object.length, keptFieldCount(wallBefore) + 5355);
}
{
  // X > 400 でマップが切り替わるとスポーン (3200, 0) へ戻され、「平和 150」が付く。
  const { buffBefore } = runBoot(5000);
  expectEq('X teleported to spawn', G.X, '3200');
  expectEq('Y teleported to spawn', G.Y, '0');
  expectEq('Buff grew by 2', G.Buff.length, buffBefore + 2);
  expectEq('Buff tail', `${G.Buff.item(G.Buff.length - 1)},${G.Buff.item(G.Buff.length)}`, '平和,150');
}

if (failures) {
  console.error(`MAP TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('MAP TEST: PASS');
