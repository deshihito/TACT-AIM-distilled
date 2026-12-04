// Tutorial/Others サブシステムの単体テスト。
// チュートリアル進行（Next）、ペット解放、離席検出（Leave stoper）、
// 不正検出（Sp sear / マップ外 / FPS）、イベント（Weapon festival）、
// サバイバルのアイテム操作（Delete weapon / Set inventory / Drop / Swap）、
// 連射検出（Defender）を合成データで検証する。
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
function freshTO() {
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  return { rt, to: rt.sprites.find(s => s.name === 'Tutorial/Others') };
}
function spriteLists(sprite) {
  return Object.values(sprite).filter(v => v instanceof SList);
}
// インベントリ: 5 スロット x 6 フィールド（名前は 1, 7, 13, 19, 25）。
function emptyInventory() { return new Array(31).fill(''); }

// ---- データ固定: 連射検出の除外キーワード ----
{
  const { to } = freshTO();
  const kw = spriteLists(to).find(l => l.length === 3);
  expectEq('exempt keywords', kw.items.join(','), 'オーバーヒート,バースト,二丁拳銃');
}

// ---- Next: チュートリアルのステップを進める ----
{
  const { to } = freshTO();
  G.Tutorial.items = ['0', '3', '0', '0'];
  drive(to.Next());
  expectEq('Tutorial after Next', G.Tutorial.items.map(String).join(','), '-58,4,58,58');
}

// ---- script1: パネル初期化とイージング ----
{
  const { to } = freshTO();
  G.Tutorial.items = ['junk'];
  G.X = 0; G.Character = '0'; G.FPS_temp = 1;
  const gen = to.script1();
  gen.next();
  expectEq('Tutorial init', G.Tutorial.items.map(String).join(','), '-58,1,58,58');
  gen.next();
  expectEq('panel eases toward 0', G.Tutorial.item(1), '-43.5');
}

// ---- script3: ランクでペット解放（最初の 5 秒待ちまで） ----
{
  const { to } = freshTO();
  G.Pet_data.items = new Array(40).fill('0');
  G.Max_rank = 3;
  const gen = to.script3();
  for (let i = 0; i < 200; i++) {
    const r = gen.next();
    if (r.done || (r.value && 'waitSeconds' in r.value)) break;
  }
  expectEq('rank 3 unlocks pet slot 6', G.Pet_data.item(6), '1');
  expectEq('rank 3 keeps slot 16 locked', G.Pet_data.item(16), '0');
}

// ---- Creator's pet: 本人のときだけフラグを立てる ----
{
  const { rt, to } = freshTO();
  rt.username = 'uk-400';
  G.Pet_data.items = ['uk-400', 'a', 'b', 'c', 'd', '0'];
  drive(to.Creator_s_pet('uk-400'));
  expectEq('creator pet flag', G.Pet_data.item(6), '1');
  G.Pet_data.items = ['someone', 'a', 'b', 'c', 'd', '0'];
  drive(to.Creator_s_pet('uk-400'));
  expectEq('non-creator untouched', G.Pet_data.item(6), '0');
}

// ---- Leave stoper: 無操作 600 秒で stop all、マウス移動でリセット ----
{
  const { rt, to } = freshTO();
  let stops = 0;
  rt.stopAll = () => { stops++; };
  rt.mouse.x = 0; rt.mouse.y = 0;
  G.Leave_timer = 0; G.Badge = '1';
  drive(to.Leave_stoper(0, 0, 0, 0));
  expectEq('timer counts while idle', G.Leave_timer, '1');
  rt.mouse.x = 100;
  drive(to.Leave_stoper(0, 0, 0, 0));
  expectEq('mouse move resets timer', G.Leave_timer, '0');
  expectEq('badge kept inside stage', G.Badge, '1');
  rt.mouse.x = 300;
  drive(to.Leave_stoper(100, 0, 0, 0));
  expectEq('badge cleared outside stage', G.Badge, '0');
  G.Leave_timer = 600;
  drive(to.Leave_stoper(300, 0, 0, 0));
  expectEq('stopAll after 600s idle', stops, 1);
}

// ---- Sp sear: 取得していない武器の所持を検出する ----
{
  const { to } = freshTO();
  G.Inventory_2.items = emptyInventory();
  G.Inventory_2.replace(1, 'ピストル');
  G.Got_weapon.items = [];
  G.SURVIVAL = '0';
  drive(to.Sp_sear());
  expectEq('unowned weapon flagged', to.varByName('d'), '1');
  G.Got_weapon.items = ['ピストル'];
  drive(to.Sp_sear());
  expectEq('owned weapon clean', to.varByName('d'), '0');
  G.Got_weapon.items = [];
  G.SURVIVAL = '1';
  drive(to.Sp_sear());
  expectEq('survival loot is legit', to.varByName('d'), '0');
}

// ---- script15: 開催日（9745）以外は Weapon festival を発動しない ----
{
  const { to } = freshTO();
  G.Inventory_2.items = emptyInventory();
  drive(to.script15());
  expectEq('no festival off-season', G.Inventory_2.item(1), '');
}

// ---- Weapon festival: 空スロットへ投擲用ナイフを配る ----
{
  const { to } = freshTO();
  G.Inventory_2.items = emptyInventory();
  G.Inventory_2.replace(1, 'ピストル');
  drive(to.Weapon_festival_2());
  expectEq('occupied slot untouched', G.Inventory_2.item(1), 'ピストル');
  expectEq('empty slot gets knife', [7, 8, 9, 10].map(i => String(G.Inventory_2.item(i))).join(','),
    '投擲用ナイフ,サブ,450,150');
}

// ---- Delete weapon: "Save" は複写、それ以外は残り本数までランダム削除 ----
{
  const { to } = freshTO();
  G.Inventory_2.items = Array.from({ length: 31 }, (_, i) => 'v' + (i + 1));
  G.Temp_inventory.items = [];
  drive(to.Delete_weapon('Save'));
  expectEq('inventory backed up', G.Temp_inventory.items.map(String).join(','),
    G.Inventory_2.items.map(String).join(','));
  G.Inventory_2.items = emptyInventory();
  for (const base of [0, 6, 12, 18, 24]) {
    G.Inventory_2.replace(base + 1, '武器' + base);
    G.Inventory_2.replace(base + 3, '5');
  }
  drive(to.Delete_weapon('2'));
  const remaining = [1, 7, 13, 19, 25].filter(i => String(G.Inventory_2.item(i)) !== '').length;
  expectEq('two weapons remain', remaining, 2);
}

// ---- Set inventory: Item_list からスロットを構築する ----
{
  const { to } = freshTO();
  G.Weapon_name.items = ['ピストル'];
  G.Weapon.items = [0];
  G.Item_list.items = ['片手銃', '15'];
  G.Inventory_2.items = emptyInventory();
  drive(to.Set_inventory(0, 'ピストル'));
  expectEq('slot built', [1, 2, 3, 4, 5, 6].map(i => String(G.Inventory_2.item(i))).join(','),
    'ピストル,片手銃,0,15,0,0');
  G.Item_list.items = ['オーバーヒート銃', '15'];
  drive(to.Set_inventory(6, 'ピストル'));
  expectEq('overheat starts at -1', G.Inventory_2.item(9), '-1');
}

// ---- Drop item / Swap item（地面へ落とす経路） ----
{
  const { to } = freshTO();
  G.Weapon_name.items = ['ピストル'];
  G.Inventory_2.items = emptyInventory();
  G.Inventory_2.replace(1, 'ピストル');
  G.My_shot.items = [];
  to.Temp1 = 0;
  drive(to.Drop_item());
  expectEq('one drop registered', G.My_shot.length, 1);
  const code = String(G.My_shot.item(1));
  expectTrue('drop code is 7 + 3 digits + (itemNum + 100)', code.startsWith('7') && code.endsWith('101') && code.length === 7);
  expectEq('slot cleared', G.Inventory_2.item(1), '');
  // Swap with Menu[116] = "-" is the same drop path.
  G.Inventory_2.replace(1, 'ピストル');
  G.Menu.items = new Array(120).fill('0');
  G.Menu.replace(116, '-');
  drive(to.Swap_item());
  expectEq('swap-to-ground drops', G.My_shot.length, 2);
  expectEq('slot cleared by swap', G.Inventory_2.item(1), '');
}

// ---- Swap item: 落ちている武器を空スロットへ拾う ----
{
  const { to } = freshTO();
  G.Weapon_name.items = ['ピストル'];
  G.Weapon.items = [0];
  G.Item_list.items = ['片手銃', '15'];
  G.Inventory_2.items = emptyInventory();
  G.Menu.items = new Array(120).fill('0');
  G.Menu.replace(116, '0');
  G.Bullet_and_effect.items = ['0', '0', '0', '0', '0', 'XYZ', '1']; // item(6) = 拾得コード, item(7) = Weapon_name の番号
  G.My_shot.items = [];
  to.Temp1 = 6; // スロット 2（base 6）は空
  drive(to.Swap_item());
  expectEq('pickup registered', G.My_shot.item(1), '7XYZ999');
  expectEq('picked into slot 2', [7, 8, 10].map(i => String(G.Inventory_2.item(i))).join(','), 'ピストル,片手銃,15');
}

// ---- script10: マップ外（戦闘エリア内だが境界外）で stop all ----
{
  const { rt, to } = freshTO();
  let stops = 0;
  rt.stopAll = () => { stops++; };
  G.開発者ツール = '0';
  G.Active_players = 5;
  G.X = 1000; G.Y = 0; // X > 400 だがマップ境界（1750..4650）の外
  const gen = to.script10();
  for (let i = 0; i < 30 && stops === 0; i++) gen.next();
  expectEq('out-of-bounds stops', stops, 1);
  stops = 0;
  G.X = 3200; // 境界内
  const gen2 = to.script10();
  for (let i = 0; i < 30; i++) gen2.next();
  expectEq('in-bounds is fine', stops, 0);
}

// ---- script11: リスポーン回数を集計する（CSPID 追加は無効化済み） ----
{
  const { to } = freshTO();
  G.Respawned_player.items = ['P1', 'P1', 'P1', 'P1', 'P2'];
  G.CSPID.items = [];
  const gen = to.script11();
  for (let i = 0; i < 300; i++) {
    const r = gen.next();
    if (r.done || (r.value && 'waitSeconds' in r.value)) break;
  }
  const counts = spriteLists(to).find(l => l.length === 4);
  expectEq('respawn counts', counts.items.map(String).join(','), 'P1,4,P2,1');
  expectEq('respawn list consumed', G.Respawned_player.length, 0);
  expectEq('CSPID stays empty (disabled)', G.CSPID.length, 0);
}

// ---- script13: FPS ウォッチドッグ（日付表示と stop all） ----
{
  const { rt, to } = freshTO();
  let stops = 0;
  rt.stopAll = () => { stops++; };
  G.Menu.items = new Array(120).fill('0');
  G.Menu.replace(50, '1');
  G.FPS = 1; // 1.2 倍 = 1.2 フレームで超過扱い
  G.Special_weapon = '0'; G.X = 0;
  const gen = to.script13();
  gen.next(); // waitUntil を越える
  gen.next(); // 1 フレーム目
  expectEq('Date is last 2 digits of days', G.Date, '21');
  for (let i = 0; i < 300 && stops === 0; i++) gen.next();
  expectEq('fps watchdog stops', stops, 1);
}

// ---- Defender_bu01: BU ログを消費し、重複を数える ----
{
  const { to } = freshTO();
  G.Item_list.items = ['ピストル', '種別', '15'];
  G.BU.items = ['P1', 'a', 'weapon', 'P1', 'b', 'weapon', 'P1', 'c', 'weapon'];
  G.CSPID.items = [];
  G.ID = 'P9';
  drive(to.Defender_bu01('30'));
  expectEq('BU log drained', G.BU.length, 0);
  expectEq('no CSPID add (disabled)', G.CSPID.length, 0);
}

if (failures) {
  console.error(`TUTORIAL/OTHERS TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('TUTORIAL/OTHERS TEST: PASS');
