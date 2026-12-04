// Pen/All 戦闘・弾サブシステム（チャンク3a）の単体テスト。
// Shot / Reload inventory / Damage / Delete / Create / Distance to bullet /
// Player shot / Damage effect / Set bullet val / Weapon motion /
// Direction to bullet / Laser sight / Set weapon / Reset dummy damage /
// Create guard を検証する。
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

let failures = 0;
function expectEq(name, actual, expected) {
  const ok = String(actual) === String(expected);
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${JSON.stringify(actual)} (expected ${JSON.stringify(expected)})`);
  if (!ok) failures++;
}
function expectClose(name, actual, expected) {
  const ok = Math.abs(Number(actual) - expected) < 1e-9;
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${actual} (expected ~${expected})`);
  if (!ok) failures++;
}
function expectTrue(name, cond) {
  console.log(`${cond ? 'ok' : 'FAIL'}: ${name}`);
  if (!cond) failures++;
}
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
function arr(list) { const out = []; for (let i = 1; i <= list.length; i++) out.push(list.item(i)); return out; }
function fill(list, n, v) { list.deleteAll(); for (let i = 0; i < n; i++) list.add(v); }

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');
drive(pen.Set_val());

// 共通の土台
G.ID = '1111';
G.FPS = '60';
G.FPS_temp = '1';
while (G.Buff_effect.length < 12) G.Buff_effect.add('0');
G.Buff_effect.replace(12, '0');
const wname = G.Weapon_name.item(1); // 実在する武器名（インデックス1）

// ---- Shot: 通常発射（チャージ消費・弾数消費・My_shot 記録） ----
G.Block_num = '0';
G.Menu.replace(35, '0'); G.Menu.replace(36, '0'); G.Menu.replace(56, '9');
G.Inventory_2.replace(1, wname);
G.Inventory_2.replace(3, '10'); // 残弾
G.Inventory_2.replace(4, '3');  // 消費
G.Inventory_2.replace(5, '5');  // チャージ蓄積
G.Charge = '00'; G.Shot = '00'; G.My_shot.deleteAll(); pen.a = '';
drive(pen.Shot__c('0', true));
expectEq('shot: Shooting', G.Shooting, '1');
expectEq('shot: counter 2-digit', G.Shot, '01');
expectEq('shot: charge = floor(acc)-1', G.Charge, '04');
expectEq('shot: My_shot record', JSON.stringify(arr(G.My_shot)), JSON.stringify(['1010104']));
expectEq('shot: ammo consumed', G.Inventory_2.item(3), '7');
expectEq('shot: charge acc reset', G.Inventory_2.item(5), '0');
expectEq('shot: Menu[56] reset', G.Menu.item(56), '0');

// Shot: オーバーヒートは末尾数値-10 を消費し -1 まで下がる
pen.a = 'オーバーヒート15';
G.Inventory_2.replace(3, '4'); G.Inventory_2.replace(5, '0'); G.Charge = '00';
drive(pen.Shot__c('0', true));
expectEq('shot: overheat ammo to -1', G.Inventory_2.item(3), '-1');
expectEq('shot: overheat record', G.My_shot.item(2), '1010200');

// Shot: number >= 800 は投擲系（弾数消費なし、末尾 00）
G.Inventory_2.replace(3, '9');
drive(pen.Shot__c('850', true));
expectEq('shot: thrown record', G.My_shot.item(3), '8500300');
expectEq('shot: thrown no ammo use', G.Inventory_2.item(3), '9');

// Shot: Block_num != 0 では何もしない
G.Block_num = '1'; G.Shooting = '0';
drive(pen.Shot__c('0', true));
expectEq('shot: blocked', G.Shot, '03');
expectEq('shot: blocked Shooting untouched', G.Shooting, '0');
G.Block_num = '0';

// ---- Reload inventory ----
// 現在スロット（通常）: FPS_temp ずつ回復
G.Inventory = '0'; G.FPS_temp = '2';
G.Inventory_2.replace(2, '通常');
G.Inventory_2.replace(3, '5'); G.Inventory_2.replace(4, '10');
drive(pen.Reload_inventory('0'));
expectEq('reload: current slot +FPS_temp', G.Inventory_2.item(3), '7');
// 上限クランプ
G.Inventory_2.replace(3, '9.5');
drive(pen.Reload_inventory('0'));
expectEq('reload: clamp to capacity', G.Inventory_2.item(3), '10');
// 非選択スロット（通常）: 7/FPS ずつ回復しチャージはリセット
G.FPS_temp = '1';
G.Inventory_2.replace(8, '通常');
G.Inventory_2.replace(9, '5'); G.Inventory_2.replace(10, '20'); G.Inventory_2.replace(11, '9');
drive(pen.Reload_inventory('6'));
expectClose('reload: other slot +7/FPS', G.Inventory_2.item(9), 5 + 7 / 60);
expectEq('reload: other slot charge reset', G.Inventory_2.item(11), '0');
// オーバーヒート: 負値はさらに冷え、正値は非選択で反転して冷却開始
G.Inventory_2.replace(2, 'オーバーヒート系');
G.Inventory_2.replace(3, '-5'); G.Inventory_2.replace(4, '10'); G.FPS_temp = '2';
drive(pen.Reload_inventory('0'));
expectEq('reload: overheat cools below zero', G.Inventory_2.item(3), '-7');
G.Inventory_2.replace(3, '3'); G.Inventory = '6';
drive(pen.Reload_inventory('0'));
expectEq('reload: overheat flips sign to cool', G.Inventory_2.item(3), '-3');
G.Inventory = '0'; G.FPS_temp = '1';
// サブ武器: 容量は Item_list の倍率（+4）が 1 超なら掛かる
{
  const baseIdx = G.Weapon.item(G.Weapon_name.itemNum(wname));
  const mult = Number(G.Item_list.item(Number(baseIdx) + 4));
  const cap = 10;
  G.Inventory_2.replace(1, wname);
  G.Inventory_2.replace(2, 'サブ武器');
  G.Inventory_2.replace(3, '9999'); G.Inventory_2.replace(4, String(cap));
  drive(pen.Reload_inventory('0'));
  expectEq('reload: sub capacity multiplier', G.Inventory_2.item(3), String(mult > 1 ? cap * mult : cap));
}

// ---- Damage / Delete ----
// 自分だけが居る CLOUD。Temp1_2[1] は呼び出し側（Bullet action）が入れる弾の所有者で、
// Search first は Temp1_2[3..4]（弾の位置）から最寄りを探す。
// 自レコードのチームは自分と同じ 1000、弾のチーム（Bullet_team_ID）は敵の 2000。
fill(G.CLOUD, 62, '0');
G.CLOUD.replace(1, '1111'); G.CLOUD.replace(12, '1000'); G.CLOUD.replace(16, '0'); G.CLOUD.replace(23, '99999');
fill(G.IDs, 0); G.IDs.add('1111');
fill(G.ID_num, 0); G.ID_num.add('0');
fill(pen.Temp1_2, 0);
['1111', '-', '0', '0', '0'].forEach(v => pen.Temp1_2.add(v));
G.Team_ID = '1000'; G.Not_hit = '0'; G.X = '0'; G.Y = '0';
pen.IF_ACT = '1'; pen.First_number = '-'; pen.First_type = '';
pen.Bullet_damage = '0'; pen.Bomb_damage = '0'; pen.Hit = '0'; pen.Bullet_team_ID = '2000';
drive(pen.Damage('30', '0', '0', 'ND', '', '', '', '', ''));
expectEq('damage: point-blank ND is per-frame', pen.Bullet_damage, '30');
expectEq('damage: Hit flag', pen.Hit, '1');
drive(pen.Damage('25', '0', '0', 'ND', '', '', '', '', ''));
expectEq('damage: accumulates', pen.Bullet_damage, '55');
pen.First_number = '-';
drive(pen.Damage('10', '100', '0', 'ND', '', '', '', '', ''));
expectEq('damage: ranged single-target', pen.Bullet_damage, '65');
expectEq('damage: Hit_ID', pen.Hit_ID, '1111');
pen.First_number = '-';
drive(pen.Damage('7', '100', '1', 'ND', '', '', '', '', ''));
expectEq('damage: all-attack goes to Bomb_damage', pen.Bomb_damage, '7');
pen.IF_ACT = '0';
drive(pen.Damage('100', '0', '0', 'ND', '', '', '', '', ''));
expectEq('damage: IF_ACT gate', pen.Bullet_damage, '65');
pen.IF_ACT = '1';

// Delete: 削除予約 + Create 委譲（"" は無動作、Money は記録追加）
pen.a = '42'; pen.Delete_bullet.deleteAll(); G.Bullet_and_effect.deleteAll();
drive(pen.Delete('', '', '', '', '', ''));
expectEq('delete: reserved', JSON.stringify(arr(pen.Delete_bullet)), JSON.stringify(['42']));
drive(pen.Delete('', '', '', '', '', ''));
expectEq('delete: no duplicate', pen.Delete_bullet.length, '1');
fill(pen.Temp1_2, 0); pen.Temp1_2.add('9999'); pen.Temp1_2.add('-'); pen.Temp1_2.add('10'); pen.Temp1_2.add('20');
drive(pen.Delete('Money', '', '', '', '', ''));
expectEq('delete: Money record owner', G.Bullet_and_effect.item(1), '0000');
expectEq('delete: Money record type', G.Bullet_and_effect.item(2), 'Money');
expectEq('delete: Money record x', G.Bullet_and_effect.item(3), '10');
expectEq('delete: Money record length', G.Bullet_and_effect.length, '10');

// ---- Create ----
G.Bullet_and_effect.deleteAll();
drive(pen.Create('', '1', '2', '3', '4', '5'));
drive(pen.Create('-', '1', '2', '3', '4', '5'));
expectEq('create: empty types are no-ops', G.Bullet_and_effect.length, '0');
fill(pen.Temp1_2, 0);
['9999', '-', '111', '222', '45'].forEach(v => pen.Temp1_2.add(v));
drive(pen.Create('テスト弾', '1', '2', '3', '4', '5'));
expectEq('create: generic record', JSON.stringify(arr(G.Bullet_and_effect)),
  JSON.stringify(['9999', 'テスト弾', '111', '222', '45', '1', '2', '3', '4', '5']));
G.Bullet_and_effect.deleteAll();
drive(pen.Create('スパイク爆発', '', '', '', '', ''));
expectEq('create: spike count', G.Bullet_and_effect.length, '50');
expectEq('create: spike dirs 72deg steps',
  JSON.stringify([2, 12, 22, 32, 42].map(i => G.Bullet_and_effect.item(i + 3))),
  JSON.stringify(['45', 117, 189, 261, 333]));
G.Bullet_and_effect.deleteAll();
drive(pen.Create('拡散爆発', '破片', '4', '', '', ''));
expectEq('create: scatter count', G.Bullet_and_effect.length, '40');
expectEq('create: scatter dirs',
  JSON.stringify([0, 1, 2, 3].map(k => G.Bullet_and_effect.item(k * 10 + 5))),
  JSON.stringify(['45', 135, 225, 315]));
// BSガード: 50グリッドへスナップ + Create guard 連携
G.Bullet_and_effect.deleteAll(); G.Guard.deleteAll();
pen.Temp1_2.replace(3, '130'); pen.Temp1_2.replace(4, '75'); pen.Temp1_2.replace(5, '0');
drive(pen.Create('BSガード', '', '', '', '', ''));
expectEq('create: BS guard snapped x', G.Bullet_and_effect.item(3), '150');
expectEq('create: BS guard snapped y', G.Bullet_and_effect.item(4), '50');
expectEq('create: BS guard total fields', G.Bullet_and_effect.length, '10');
expectEq('create: BS guard Guard list', JSON.stringify(arr(G.Guard)), JSON.stringify(['3/1', 'A', '0']));
pen.Temp1_2.replace(3, '111'); pen.Temp1_2.replace(4, '222'); pen.Temp1_2.replace(5, '45');

// シールドファンネル: 45°刻みに丸めた向きへ ±36 の2基
G.Bullet_and_effect.deleteAll();
pen.Temp1_2.replace(5, '100');
drive(pen.Create('シールドファンネル', '', '', '', '', ''));
expectEq('create: funnel count', G.Bullet_and_effect.length, '20');
expectEq('create: funnel dir snapped', G.Bullet_and_effect.item(5), '90');
expectClose('create: funnel x +36', G.Bullet_and_effect.item(3), 147);
expectEq('create: funnel second dir', G.Bullet_and_effect.item(15), '270');
expectClose('create: funnel second x -36', G.Bullet_and_effect.item(13), 75);
pen.Temp1_2.replace(5, '45');

// ---- Distance to bullet / Direction to bullet ----
fill(pen.Temp1_2, 0);
['9999', '-', '30', '40', '0'].forEach(v => pen.Temp1_2.add(v));
G.Not_hit = '0'; G.X = '0'; G.Y = '0';
drive(pen.Distance_to_bullet__e());
expectEq('distance: real position 3-4-5', pen.e, '50');
G.Not_hit = '1'; pen.Dummy_X = '60'; pen.Dummy_Y = '80';
drive(pen.Distance_to_bullet__e());
expectEq('distance: dummy position', pen.e, '50');
G.Not_hit = '0';
// Direction は ID_num（1始まりのレコード先頭）+2/+3 で相手の X/Y を読む
G.CLOUD.replace(3, '30'); G.CLOUD.replace(4, '40');
G.ID_num.replace(1, '1');
fill(pen.Temp1_2, 0);
['9999', '-', '0', '0', '0'].forEach(v => pen.Temp1_2.add(v));
pen.First_number = '1111';
drive(pen.Direction_to_bullet__e__f());
expectClose('direction: atan to target', pen.e, 36.86989764584402);
expectEq('direction: f is target Y', pen.f, '40');
fill(pen.Temp1_2, 0);
['9999', '-', '30', '40', '0'].forEach(v => pen.Temp1_2.add(v));
G.Not_hit = '1'; pen.Dummy_X = '0'; pen.Dummy_Y = '0'; pen.f = '7';
drive(pen.Direction_to_bullet__e__f());
expectClose('direction: dummy adds 180 when target below', pen.e, 216.86989764584402);
expectEq('direction: dummy leaves f', pen.f, '7');
G.Not_hit = '0';

// ---- Set bullet val: [nn 参照と素通し ----
fill(G.Bullet_list, 0);
['[03', 'plain', '[10'].forEach(v => G.Bullet_list.add(v));
fill(pen.Temp1_2, 0);
['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].forEach(v => pen.Temp1_2.add(v));
pen.d = '0'; pen.c = '0';
drive(pen.Set_bullet_val('3'));
expectEq('setbullet: bracket refs resolve', JSON.stringify(arr(pen.Temp2_2)), JSON.stringify(['C', 'plain', 'J']));
expectEq('setbullet: cursor advances', pen.c, '3');

// ---- Set weapon: 空きスロットへ Item_list から構築 ----
fill(G.Weapon_name, 0); G.Weapon_name.add('W1');
fill(G.Weapon, 0); G.Weapon.add('1'); // Weapon 値は Item_list 内の名前の 1 始まりインデックス
fill(G.Item_list, 0);
['W1', '通常タイプ', '30', '0', '2', '0', '0', '0', '0', '0', '0', '0', '0', '0'].forEach(v => G.Item_list.add(v));
fill(G.Inventory_2, 31, '0');
G.Inventory_2.replace(1, 'X'); G.Inventory_2.replace(7, '');
pen.c = 'W1';
drive(pen.Set_weapon());
expectEq('setweapon: name into empty slot', G.Inventory_2.item(7), 'W1');
expectEq('setweapon: type', G.Inventory_2.item(8), '通常タイプ');
expectEq('setweapon: ammo = capacity (non-sub)', G.Inventory_2.item(9), '30');
expectEq('setweapon: capacity', G.Inventory_2.item(10), '30');
G.Item_list.replace(2, 'サブタイプ');
G.Inventory_2.replace(7, '');
pen.c = 'W1'; // Set weapon は c を種別文字列で上書きするので毎回入れ直す
drive(pen.Set_weapon());
expectEq('setweapon: sub ammo = capacity x mult', G.Inventory_2.item(9), '60');
expectEq('setweapon: sub capacity plain', G.Inventory_2.item(10), '30');

// ---- Player shot ----
// f=2 & c=899: Charge 一致レコードを10件削除
fill(G.Bullet_and_effect, 0);
['o', 't', '1', '2', '3', '55', '7', '8', '9', '10'].forEach(v => G.Bullet_and_effect.add(v));
pen.f = '2'; pen.c = '899'; G.Charge = '55';
drive(pen.Player_shot('', '', '', ''));
expectEq('playershot: charge record deleted', G.Bullet_and_effect.length, '0');
expectEq('playershot: f reset', pen.f, '0');
// f=2 その他: Drop item 記録
fill(pen.Pickupped, 0);
pen.Pickupped.add('9999'); pen.Pickupped.add('-'); pen.Pickupped.add('10'); pen.Pickupped.add('20');
pen.f = '2'; pen.c = '123'; G.Charge = '123';
drive(pen.Player_shot('', '', '', ''));
expectEq('playershot: drop type', G.Bullet_and_effect.item(2), 'Drop item');
expectClose('playershot: drop direction', G.Bullet_and_effect.item(5), 82.8);
expectClose('playershot: drop speed', G.Bullet_and_effect.item(8), 7 / 9 + 3);
// スキル発動（c > 899）: Skill_counter 新規 + スキル発動記録
pen.Skill_counter.deleteAll(); G.Bullet_and_effect.deleteAll();
fill(G.Skill_2, 800, '');
pen.f = '0'; pen.c = '950';
drive(pen.Player_shot('', '', '', ''));
expectEq('playershot: skill counter new entry', JSON.stringify(arr(pen.Skill_counter)), JSON.stringify(['9999', '1', '300']));
expectEq('playershot: skill effect type', G.Bullet_and_effect.item(2), 'スキル発動');
expectEq('playershot: skill effect owner', G.Bullet_and_effect.item(1), '9999');

// ---- Weapon motion ----
// 武器切替（Menu[17]=1）: Motion[1] が -62 以下なら発射してスロット入替
G.Menu.replace(17, '1'); G.Menu.replace(18, '2'); G.Menu.replace(36, '5');
pen.a = 'サブ';
G.Motion.replace(1, '-70'); G.Motion.replace(2, '0');
G.Inventory = '0'; G.Inventory_2.replace(31, '9');
G.Block_num = '0'; G.Menu.replace(35, '0');
drive(pen.Weapon_motion(false, false, false, false));
expectEq('weaponmotion: switch clamps Motion[1]', G.Motion.item(1), '-62');
expectEq('weaponmotion: sub motion type', G.Motion.item(2), '5');
expectEq('weaponmotion: switch flag cleared', G.Menu.item(17), '0');
expectEq('weaponmotion: slot remembered', G.Inventory_2.item(31), '2');
expectEq('weaponmotion: Inventory recomputed', G.Inventory, '6');
expectEq('weaponmotion: CSM decrements Menu[36]', G.Menu.item(36), '4');
// 待機（武器なし）: Motion[2]=0 へ戻り Motion[1] は 136/FPS 進む
G.Menu.replace(17, '0'); pen.a = '';
pen.Hold_click = '0'; G.Special_weapon = '0'; G.Menu.replace(64, '0'); G.Menu.replace(66, '0');
G.Motion.replace(1, '10'); G.Motion.replace(2, '5');
drive(pen.Weapon_motion(false, false, false, false));
expectEq('weaponmotion: idle motion type 0', G.Motion.item(2), '0');
expectClose('weaponmotion: idle Motion[1] advance', G.Motion.item(1), 136 / 60);

// ---- Laser sight ----
fill(G.Inventory_2, 31, '0');
G.Inventory_2.replace(2, 'レーザーサイト付き銃');
G.Inventory = '0'; G.Not_attack = '0'; G.Scoping = '1';
G.Motion.replace(1, '-62'); G.Motion.replace(3, '0');
G.X = '0'; G.Y = '0';
drive(pen.Laser_sight_2());
expectEq('laser: 40 points', pen.Laser_sight.length, '40');
expectEq('laser: first point', pen.Laser_sight.item(1), '0/1');
expectEq('laser: last point', pen.Laser_sight.item(40), '0/40');
G.Scoping = '0';
drive(pen.Laser_sight_2());
expectEq('laser: cleared when not scoping', pen.Laser_sight.length, '0');

// ---- Damage effect（描画系: 実行できることだけ確認。描画の正しさは起動ダイジェスト側） ----
G.Menu.replace(7, '50'); G.Menu.replace(6, '1'); G.Menu.replace(8, '30');
drive(pen.Damage_effect());
G.Menu.replace(8, '60');
drive(pen.Damage_effect());
G.Menu.replace(7, '0');
drive(pen.Damage_effect());
expectTrue('damagefx: all branches run', true);

// ---- Reset dummy damage ----
G.Dummy_damage = '50';
drive(pen.Reset_dummy_damage('50'));
expectEq('resetdummy: cleared when unchanged', G.Dummy_damage, '0');
G.Dummy_damage = '50';
drive(pen.Reset_dummy_damage('60'));
expectEq('resetdummy: kept when changed', G.Dummy_damage, '50');

// ---- Create guard ----
G.Guard.deleteAll(); G.Bullet_and_effect.deleteAll(); pen.Temp1 = '90';
drive(pen.Create_guard('3/4'));
expectEq('guard: appended index to effects', G.Bullet_and_effect.item(1), '0');
expectEq('guard: new entry', JSON.stringify(arr(G.Guard)), JSON.stringify(['3/4', 270, '0']));
fill(G.Guard, 0); G.Guard.add(''); G.Guard.add('x'); G.Guard.add('y');
pen.Temp1 = 'A';
drive(pen.Create_guard('5/6'));
expectEq('guard: empty slot reused', JSON.stringify(arr(G.Guard)), JSON.stringify(['5/6', 'A', '0']));

console.log(failures === 0 ? 'pen/combat: ALL OK' : `pen/combat: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
