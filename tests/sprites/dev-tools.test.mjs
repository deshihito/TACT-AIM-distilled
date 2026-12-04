// 開発者ツール サブシステムの単体テスト。
// 作者の編集ツール群: AS アイテム（定義コードの追加/置換）、アイテム比較と
// ステータス変更、マップ保存/読み込み、弾丸の複製とパラメータ編集、
// コード作成、ワープ地点の設定を合成データで検証する。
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
function freshDev() {
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  return { rt, dev: rt.sprites.find(s => s.name === '開発者ツール') };
}
function spriteLists(sprite) {
  return Object.values(sprite).filter(v => v instanceof SList);
}
// 編集バッファ（旧リスト名「開発者ツール」）: 中身が文字列のリストのうち、
// アイテム比較で [番号, "〜の比較", ...] になるものを内容で特定する代わりに、
// 初期サンプル（16.9 ではウージー。16.8 はテラァシューターだった）を持つリストとして引く。
function editBufferOf(dev) {
  return spriteLists(dev).find(l => l.length > 0 && String(l.item(1)) === 'ウージー')
    || spriteLists(dev).find(l => l.length === 0 && !spriteLists(dev).some(x => x.length === 14));
}
// Item_list のレコード: 13 フィールド + "" 終端 = 14 刻み（実データで実測）。
function itemRec(name, f4) {
  return [name, '片手銃', 15, f4, 0, 0, 0, 0, 0, 0, 0, 0, 0, ''];
}

// ---- データ表の固定（原作 project.json の保存値） ----
{
  const { dev } = freshDev();
  const lists = spriteLists(dev);
  const labels = lists.find(l => l.length === 15);
  expectEq('field labels', labels.items.map(String).join('|'),
    'アイテムタイプ|リロード時間（フレーム）|コスト|捜索力（構えてないときのカメラ）|スコープパワー（ズーム、カメラ）|スコープの有無|ブレ（角度）|重さ（0-100）|音（0-100）|弾丸名|弾丸作成タイプ|弾丸生成時のサウンド|他のアクション名|引数1　引数2...|＜空白＞');
  const palette = lists.find(l => l.length === 14);
  expectEq('map palette', palette.items.map(String).join('|'),
    '1 壁|3 茂み|6 トゲ壁|7 復活地点|18 格子|19 ダッシュ|20 爆破|21 回復|22 光線|23 ワープ|24 エネルギー|25 シールド|27 泥|28 チームジェム');
  const buf = editBufferOf(dev);
  expectEq('edit buffer sample head', buf.items.slice(0, 5).map(String).join(','), 'ウージー,Draw bullet,-,9,6');
  expectEq('edit buffer sample length', buf.length, 33);
}

// ---- script4: 起動時に開発者モード（G.開発者ツール）を 0 へ ----
{
  const { dev } = freshDev();
  G.開発者ツール = '1';
  drive(dev.script4());
  expectEq('dev flag cleared', G.開発者ツール, '0');
}

// ---- AS アイテム "A"（追加）: Item は英語名だけ別リストへ ----
{
  const { dev } = freshDev();
  G.Item_list.items = []; G.Bullet_list.items = [];
  G.Weapon_name.items = []; G.English_weapon_name.items = [];
  drive(dev.AS_アイテム('Item@Sword@SwordEN@片手銃@15@10@0.1@110@0@2@8@50@剣@普通@剣@', 'A'));
  expectEq('Item_list after AS-A', G.Item_list.items.map(String).join(','),
    'Sword,片手銃,15,10,0.1,110,0,2,8,50,剣,普通,剣,');
  expectEq('Weapon_name', G.Weapon_name.items.join(','), 'Sword');
  expectEq('English_weapon_name', G.English_weapon_name.items.join(','), 'SwordEN');
  drive(dev.AS_アイテム('Bullet@Pellet@Step@18@Damage@25@', 'A'));
  expectEq('Bullet_list after AS-A', G.Bullet_list.items.map(String).join(','), 'Pellet,Step,18,Damage,25,');
}

// ---- AS アイテム "S"（置換）: 既存レコードをその場で差し替える ----
{
  const { rt, dev } = freshDev();
  let stops = 0;
  rt.stopAll = () => { stops++; };
  G.Item_list.items = [...itemRec('Sword', 10), ...itemRec('Axe', 88)];
  drive(dev.AS_アイテム('Item@Axe@AxeEN@両手銃@99@77@1@2@3@4@5@6@7@8@9@', 'S'));
  expectEq('Item_list after AS-S', G.Item_list.items.map(String).join(','),
    [...itemRec('Sword', 10), 'Axe', '両手銃', 99, 77, 1, 2, 3, 4, 5, 6, 7, 8, 9, ''].map(String).join(','));
  // 存在しない名前の置換は stop all で打ち切られ、リストは変わらない。
  const before = G.Item_list.items.map(String).join(',');
  drive(dev.AS_アイテム('Item@Ghost@G@1@', 'S'));
  expectEq('stopAll on unknown S target', stops, 1);
  expectEq('Item_list unchanged after failed S', G.Item_list.items.map(String).join(','), before);
}

// ---- コード作成: Item_list のレコード → 定義コードへ戻す ----
{
  const { dev } = freshDev();
  G.Item_list.items = [...itemRec('Sword', 10), ...itemRec('Axe', 88)];
  G.English_weapon_name.items = ['SwordEN', 'AxeEN'];
  G.Bullet_list.items = ['Pellet', 'Step', '18', ''];
  const save = spriteLists(dev).find(l => l.length === 0);
  drive(dev.コード作成('Axe', 'I'));
  expectEq('code for Axe', save.item(1), 'Item@Axe@AxeEN@片手銃@15@88@0@0@0@0@0@0@0@0@0@');
  drive(dev.コード作成('Pellet', 'B'));
  expectEq('code for Pellet', save.item(1), 'Bullet@Pellet@Step@18@');
}

// ---- アイテム比較 → アイテムステータス変更 ----
{
  const { dev } = freshDev();
  G.Item_list.items = [...itemRec('Sword', 10), ...itemRec('Axe', 88)];
  const buf = editBufferOf(dev);
  drive(dev.アイテム比較(3));
  // 番号 3 = ラベル「コスト」→ レコードの 4 番フィールドを並べる。
  expectEq('comparison buffer', buf.items.map(String).join(','), '3,コストの比較,Sword,10,Axe,88');
  buf.replace(4, '999');
  drive(dev.アイテムステータス変更());
  expectEq('Sword field4 edited', G.Item_list.item(4), '999');
  expectEq('Axe field4 untouched value', G.Item_list.item(18), '88');
}

// ---- 複製: 弾丸レコードを末尾へコピー（先頭だけ新名） ----
{
  const { dev } = freshDev();
  G.Bullet_list.items = ['Pellet', 'Step', '18', '', 'Shell', 'Hit', '9', ''];
  drive(dev.複製__弾丸名__複製後弾丸名('Pellet', 'Pellet2'));
  expectEq('Bullet_list after duplicate', G.Bullet_list.items.map(String).join(','),
    'Pellet,Step,18,,Shell,Hit,9,,Pellet2,Step,18,');
}

// ---- 弾丸パラメータ表示 → 変更（逆順 insert で元の並びに戻す） ----
{
  const { dev } = freshDev();
  G.Bullet_list.items = ['Pellet', '5', '6', ''];
  const buf = editBufferOf(dev);
  drive(dev.弾丸パラメータ表示('Pellet'));
  expectEq('bullet params in buffer', buf.items.map(String).join(','), 'Pellet,5,6');
  buf.replace(2, '50');
  drive(dev.弾丸パラメータ変更());
  expectEq('Bullet_list after param edit', G.Bullet_list.items.map(String).join(','), 'Pellet,50,6,');
}

// ---- マップ保存: 種別ごとの初期化 + 6/7 の末尾移動 + コード化 ----
{
  const { dev } = freshDev();
  const T1 = ['1/1', '1', '1', '1', '11', '22', '33'];
  const T6 = ['2/2', '6', '2', '2', '0', '0', '0'];
  const T2 = ['3/3', '2', '3', '3', '1', '2', '3'];
  const T23 = ['4/4', '23', '4', '4', '5', '6', '777'];
  const T19 = ['5/5', '19', '5', '5', '9', '8', '7'];
  G.Wall___object.items = [...T1, ...T6, ...T2, ...T23, ...T19];
  drive(dev.マップ保存());
  const expected = [
    '1/1', '1', '1', '1', '0', '0', '0',       // type 1: f5..f7 = 0
    '3/3', '2', '3', '3', '0', '0', '100',     // type 2: f5,f6 = 0, f7 = 100
    '4/4', '23', '4', '4', '0', '0', '777',    // type 23（ワープ）: f5,f6 = 0、f7（行き先）は保持
    '5/5', '19', '5', '5', '9', '0', '0',      // type 19: f5 は保持、f6,f7 = 0
    '2/2', '6', '2', '2', '0', '0', '0',       // type 6 は末尾へ移動
  ];
  expectEq('Wall after map save', G.Wall___object.items.map(String).join(','), expected.join(','));
  const save = spriteLists(dev).find(l => l.length === 1);
  expectEq('save code', save.item(1), expected.map(v => String(v) + '@').join(''));
}

// ---- マップ読み込み: 全消去してからパース ----
{
  const { dev } = freshDev();
  G.Wall___object.items = ['junk'];
  drive(dev.マップ読み込み('1/1@1@1@1@0@0@0@2/2@3@2@2@0@0@0@'));
  expectEq('Wall after map load', G.Wall___object.items.map(String).join(','),
    '1/1,1,1,1,0,0,0,2/2,3,2,2,0,0,0');
}

// ---- ワープ地点の設定: 行き先は (X/50+500) と (Y/50+500) の文字列連結 ----
{
  const { dev } = freshDev();
  G.Wall___object.items = ['3/4', '23', '3', '4', '0', '0', '0'];
  G.X = 12500; G.Y = 2500;
  drive(dev.ワープ地点の設定(160, 210));
  expectEq('warp destination packed', G.Wall___object.item(7), '750550');
  drive(dev.ワープ地点の設定(0, 0));
  expectEq('no warp record at 0/0', G.Wall___object.items.map(String).join(','), '3/4,23,3,4,0,0,750550');
}

if (failures) {
  console.error(`DEV TOOLS TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('DEV TOOLS TEST: PASS');
