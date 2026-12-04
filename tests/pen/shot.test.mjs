// Pen/All 戦闘・弾（チャンク3b）の単体テスト。
// Shot create（生成タイプのディスパッチ）と Bullet action（Bullet_list の
// コマンド解釈系）を検証する。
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
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
function arr(list) { const out = []; for (let i = 1; i <= list.length; i++) out.push(list.item(i)); return out; }
function fill(list, n, v) { list.deleteAll(); for (let i = 0; i < n; i++) list.add(v); }
function setPickupped(owner, x, y, dir) {
  fill(pen.Pickupped, 0);
  pen.Pickupped.add(owner); pen.Pickupped.add('-'); pen.Pickupped.add(String(x)); pen.Pickupped.add(String(y)); pen.Pickupped.add(String(dir));
}
function records() {
  const out = [];
  for (let i = 0; i < G.Bullet_and_effect.length; i += 10) out.push(arr(G.Bullet_and_effect).slice(i, i + 10));
  return out;
}

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');
drive(pen.Set_val());
G.ID = '1111';
G.FPS = '60'; G.FPS_temp = '1';
while (G.Buff_effect.length < 12) G.Buff_effect.add('0');
G.Buff_effect.replace(12, '0');

// ================= Shot create =================
// 設置: その場に方向90で置く
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 100, 200, 45);
drive(pen.Shot_create('武器', '設置', '30'));
expectEq('create: deploy record', JSON.stringify(records()),
  JSON.stringify([['9999', '武器', '100', '200', '90', '0', '0', '0', '0', '0']]));
// 中央: 方向は引数のまま
G.Bullet_and_effect.deleteAll();
drive(pen.Shot_create('武器', '中央', '30'));
expectEq('create: center keeps direction', G.Bullet_and_effect.item(5), '30');
// 方眼ガード設置: グリッドスナップ + Create guard 連携
G.Bullet_and_effect.deleteAll(); G.Guard.deleteAll();
setPickupped('9999', 130, 75, 45);
drive(pen.Shot_create('バリア', '方眼ガード設置', '30'));
expectEq('create: grid snap x', G.Bullet_and_effect.item(3), '150');
expectEq('create: grid snap y', G.Bullet_and_effect.item(4), '100');
expectEq('create: grid guard registered', JSON.stringify(arr(G.Guard)), JSON.stringify(['3/2', 'A', '0']));
// 普通: マズルオフセット（向き方向へ50）
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 0, 0, 0);
drive(pen.Shot_create('武器', '普通', '90'));
expectEq('create: normal muzzle', JSON.stringify(records()),
  JSON.stringify([['9999', '武器', 0, 50, '90', '0', '0', '0', '0', '0']]));
// 片手反動（自分）: 種別の数字-50 の反対向きに加速する
G.Speed_x = '0'; G.Speed_y = '0';
setPickupped('1111', 0, 0, 0);
drive(pen.Shot_create('武器', '片手反動60', '0'));
expectEq('create: recoil speed y', G.Speed_y, '-10');
expectEq('create: recoil speed x', G.Speed_x, '0');
// 二丁拳銃: Charge で左右が入れ替わる（CLOUD 26番でオフセット量が変わる）
fill(G.CLOUD, 62, '0');
fill(G.IDs, 0); G.IDs.add('9999');
fill(G.ID_num, 0); G.ID_num.add('0');
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 0, 0, 0);
G.Charge = '01';
drive(pen.Shot_create('武器', '二丁拳銃', '0'));
expectEq('create: dual left hand', JSON.stringify(records()[0].slice(2, 4)), JSON.stringify([10, 50]));
G.Bullet_and_effect.deleteAll();
G.Charge = '02';
drive(pen.Shot_create('武器', '二丁拳銃', '0'));
expectEq('create: dual right hand', JSON.stringify(records()[0].slice(2, 4)), JSON.stringify([-10, 50]));
// Chat: 頭上に吹き出し（言語1なら幅フィールドは 0）
G.Bullet_and_effect.deleteAll();
G.Language = '1'; G.Scoping = '0'; pen.c = '5';
setPickupped('9999', 10, 20, 0);
drive(pen.Shot_create('Chat', 'Chat', '0'));
expectEq('create: chat record', JSON.stringify(records()),
  JSON.stringify([['9999', 'Chat', '10', 55, '90', '5', '0', '0', '35', '0']]));
// 戦車発火弾: 発煙弾±15° → 火炎弾±20° の4発
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 0, 0, 0);
drive(pen.Shot_create('武器', '戦車発火弾', '100'));
expectEq('create: tank flare types', JSON.stringify(records().map(r => r[1])),
  JSON.stringify(['戦車発煙弾', '戦車発煙弾', '戦車火炎弾', '戦車火炎弾']));
expectEq('create: tank flare dirs', JSON.stringify(records().map(r => r[4])),
  JSON.stringify([115, 85, 120, 80]));
// 番設定: 先頭数字で 0 の詰め位置が決まり、5-7文字目-500 が値になる
G.Bullet_and_effect.deleteAll();
drive(pen.Shot_create('武器', '8番設定567', '0'));
expectEq('create: numbered record', JSON.stringify(records()),
  JSON.stringify([['9999', '武器', '0', '0', '0', '0', '0', 67, '0', '0']]));
// 魔法: 体力をコスト（末尾3桁-100）として払う。払えなければ生成しない
G.Bullet_and_effect.deleteAll();
G.Health = '150';
setPickupped('1111', 30, 40, 0);
drive(pen.Shot_create('武器', '魔法中央300', '90'));
expectEq('create: magic unaffordable', G.Bullet_and_effect.length, '0');
G.Health = '500';
drive(pen.Shot_create('武器', '魔法中央300', '90'));
expectEq('create: magic pays health', G.Health, '300');
expectEq('create: magic center record', JSON.stringify(records()),
  JSON.stringify([['1111', '武器', '30', '40', '90', '0', '0', '0', '0', '0']]));
// 左右: ±90°横へ40ずらして2発
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 0, 0, 0);
drive(pen.Shot_create('武器', '左右', '0'));
expectEq('create: twin side offsets x', JSON.stringify(records().map(r => r[2])), JSON.stringify([40, -40]));
expectClose('create: twin side offsets y ~0', records()[0][3], 0);
// ショット: 5-6文字目-10 発。拡散 e=0 で全て正面
G.Bullet_and_effect.deleteAll();
pen.e = '0';
drive(pen.Shot_create('武器', 'ショット15', '0'));
expectEq('create: shotgun count', records().length, '5');
expectEq('create: shotgun dirs', JSON.stringify(records().map(r => r[4])),
  JSON.stringify([0, 0, 0, 0, 0]));
// 1マスガード: 45°刻みの正面マスへ C付きで置く
G.Bullet_and_effect.deleteAll(); G.Guard.deleteAll();
setPickupped('9999', 0, 0, 100);
drive(pen.Shot_create('バリア', '1マスガード', '0'));
expectEq('create: 1-cell guard record', JSON.stringify(records()[0].slice(0, 5)),
  JSON.stringify(['9999', 'Cバリア', 50, 0, 90]));
expectEq('create: 1-cell guard registered', JSON.stringify(arr(G.Guard)), JSON.stringify(['1/0', 270, '0']));
// ばらまき: 72°刻み5発、向きと6番が同じ値
G.Bullet_and_effect.deleteAll();
setPickupped('9999', 0, 0, 0);
drive(pen.Shot_create('武器', 'ばらまき', '0'));
expectEq('create: scatter dirs', JSON.stringify(records().map(r => r[4])),
  JSON.stringify(['0', 72, 144, 216, 288]));
expectEq('create: scatter field6 mirrors dir', JSON.stringify(records().map(r => r[5])),
  JSON.stringify(['0', 72, 144, 216, 288]));
// 自分: 他人の発射では生成しない
G.Bullet_and_effect.deleteAll();
drive(pen.Shot_create('武器', '自分', '0'));
expectEq('create: self-only for others', G.Bullet_and_effect.length, '0');
setPickupped('1111', 0, 0, 0);
drive(pen.Shot_create('武器', '自分', '0'));
expectEq('create: self-only for self', G.Bullet_and_effect.length, '10');
// 未知のタイプは素通し（何も作らない）
G.Bullet_and_effect.deleteAll();
drive(pen.Shot_create('武器', '???', '0'));
expectEq('create: unknown type no-op', G.Bullet_and_effect.length, '0');

// ================= Bullet action =================
// Bullet_list を平坦な引数列として組み、d（読み位置）を進めながら verb を呼ぶ
function setBulletRecord(owner, type, x, y, dir) {
  fill(pen.Temp1_2, 0);
  [owner, type, String(x), String(y), String(dir), '0', '0', '0', '0', '0'].forEach(v => pen.Temp1_2.add(v));
}
pen.IF_ACT = '1';

// IF / ELSE / IF END: 条件式の解釈（<, =, %）
fill(G.Bullet_list, 0);
['3', '5', '<', '5', '3', '<', '1', '2', '<', '10', '5', '%', '4', '4', '='].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0'; pen.IF = '0'; pen.IF_T_F = '';
drive(pen.Bullet_action('IF', '0', false));
expectEq('verb IF: 3<5 true', pen.IF_T_F, 'T');
expectEq('verb IF: IF latched', pen.IF, '1');
drive(pen.Bullet_action('ELSE', '0', false));
expectEq('verb ELSE: flips', pen.IF_T_F, 'F');
pen.d = '3';
drive(pen.Bullet_action('IF', '0', false));
expectEq('verb IF: 5<3 false', pen.IF_T_F, 'F');
pen.d = '6';
drive(pen.Bullet_action('IF', '0', false));
expectEq('verb IF: true but IF already latched keeps F', pen.IF_T_F, 'F');
drive(pen.Bullet_action('IF END', '0', false));
expectEq('verb IF END: unlatch', pen.IF, '0');
pen.d = '9';
drive(pen.Bullet_action('IF', '0', false));
expectEq('verb IF: % frame-boundary op', pen.IF_T_F, 'T');
drive(pen.Bullet_action('IF END', '0', false));
pen.d = '12'; pen.IF_T_F = '';
drive(pen.Bullet_action('IF', '0', false));
expectEq('verb IF: = op', pen.IF_T_F, 'T');

// CS val verb: Temp1_2 へ直接書き込む
fill(G.Bullet_list, 0);
['3', '777', 'S'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('9999', '弾', 0, 0, 0);
drive(pen.Bullet_action('CS val', '0', false));
expectEq('verb CS val: field set', pen.Temp1_2.item(3), '777');

// Damage verb: 1未満はそのまま、1以上は所有者レコードの23番が倍率
// ID_num はレコード先頭の 1 始まりアイテム位置（Cloud が 1, 63, ... と振る）
fill(G.CLOUD, 62, '0');
G.CLOUD.replace(1, '1111'); G.CLOUD.replace(12, '1000'); G.CLOUD.replace(16, '0');
G.CLOUD.replace(23, '99999'); G.CLOUD.replace(24, '2');
fill(G.IDs, 0); G.IDs.add('1111');
fill(G.ID_num, 0); G.ID_num.add('1');
G.Team_ID = '1000'; G.Not_hit = '0'; G.X = '0'; G.Y = '0';
pen.Bullet_team_ID = '2000'; pen.First_number = '-'; pen.First_type = '';
pen.Bullet_damage = '0'; pen.Hit = '1';
fill(G.Bullet_list, 0);
['0.5', '0', '0', 'ND', '-', '-', '-', '-', '-'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('1111', '弾', 0, 0, 0);
drive(pen.Bullet_action('Damage', '0', false));
expectEq('verb Damage: fractional passes through', pen.Bullet_damage, '0.5');
expectEq('verb Damage: Hit set by Damage', pen.Hit, '1');
fill(G.Bullet_list, 0);
['10', '0', '0', 'ND', '-', '-', '-', '-', '-'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0'; pen.First_number = '-'; pen.First_type = '';
drive(pen.Bullet_action('Damage', '0', false));
expectEq('verb Damage: scaled by owner field', pen.Bullet_damage, '20.5');

// Delete verb / Create verb
pen.a = '7'; pen.Delete_bullet.deleteAll();
fill(G.Bullet_list, 0);
['-', '-', '-', '-', '-', '-'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
drive(pen.Bullet_action('Delete', '0', false));
expectEq('verb Delete: reserved', JSON.stringify(arr(pen.Delete_bullet)), JSON.stringify(['7']));
G.Bullet_and_effect.deleteAll();
fill(G.Bullet_list, 0);
['Money', '0', '-', '-', '-', '-', '-'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('9999', '弾', 10, 20, 30);
drive(pen.Bullet_action('Create', '0', false));
expectEq('verb Create: Money spawned', G.Bullet_and_effect.item(2), 'Money');
expectEq('verb Create: direction restored', pen.Temp1_2.item(5), '30');

// Bush verb: 範囲内なら隠れる
G.Bush = '0'; G.Hiding = '0';
fill(G.Bullet_list, 0); G.Bullet_list.add('100');
pen.d = '0'; pen.c = '0';
setBulletRecord('9999', '弾', 30, 40, 0);
drive(pen.Bullet_action('Bush', '0', false));
expectEq('verb Bush: hiding', G.Bush, '1');
expectEq('verb Bush: Hiding flag', G.Hiding, '1');

// Skill point verb: 所有者が自分なら加算
G.Skill_point = '10';
fill(G.Bullet_list, 0); G.Bullet_list.add('5');
pen.d = '0'; pen.c = '0';
setBulletRecord('1111', '弾', 0, 0, 0);
drive(pen.Bullet_action('Skill point', '0', false));
expectEq('verb Skill point: added for owner', G.Skill_point, '15');
setBulletRecord('9999', '弾', 0, 0, 0);
pen.d = '0'; pen.c = '0';
drive(pen.Bullet_action('Skill point', '0', false));
expectEq('verb Skill point: not for others', G.Skill_point, '15');

// Hit IF verb
pen.Hit = '1'; pen.IF = '0'; pen.IF_T_F = '';
drive(pen.Bullet_action('Hit IF', '0', false));
expectEq('verb Hit IF: true when hit', pen.IF_T_F, 'T');
pen.Hit = '0'; pen.IF = '0';
drive(pen.Bullet_action('Hit IF', '0', false));
expectEq('verb Hit IF: false when not hit', pen.IF_T_F, 'F');

// Screen stamp verb: [種別, X, Y, 向き, サイズ, 値] を積む
pen.Screen_stamp.deleteAll();
fill(G.Bullet_list, 0);
['紋章', '100', '50'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('9999', '弾', 1, 2, 3);
drive(pen.Bullet_action('Screen stamp', '0', false));
expectEq('verb Screen stamp: queued', JSON.stringify(arr(pen.Screen_stamp)),
  JSON.stringify(['紋章', '1', '2', '3', '100', '50']));

// Set position verb: 所有者の座標へ（オフセット0）
fill(G.Bullet_list, 0);
['0', '0'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
G.CLOUD.replace(3, '111'); G.CLOUD.replace(4, '222');
setBulletRecord('1111', '弾', 0, 0, 0);
drive(pen.Bullet_action('Set position', '0', false));
expectEq('verb Set position: x from owner', pen.Temp1_2.item(3), '111');
expectEq('verb Set position: y from owner', pen.Temp1_2.item(4), '222');

// Sword damage verb: 近接範囲と角度で命中し、ノックバックする
fill(G.Bullet_wall, 0);
fill(G.CLOUD, 62, '0');
G.CLOUD.replace(1, '1111'); G.CLOUD.replace(12, '1000'); G.CLOUD.replace(16, '0'); G.CLOUD.replace(23, '99999');
fill(G.IDs, 0); G.IDs.add('1111');
fill(G.ID_num, 0); G.ID_num.add('1');
pen.Bullet_team_ID = '2000';
G.Speed_x = '0'; G.Speed_y = '0'; pen.Bullet_damage = '0'; pen.Hit_ID = '';
pen.a = '9'; pen.Delete_bullet.deleteAll();
G.X = '10'; G.Y = '0';
fill(G.Bullet_list, 0);
['0.5', '100', '90', '5'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('1111', '剣', 0, 0, 0);
drive(pen.Bullet_action('Sword damage', '0', false));
expectEq('verb Sword: damage applied', pen.Bullet_damage, '0.5');
expectClose('verb Sword: knockback x', G.Speed_x, 5);
expectEq('verb Sword: bullet deleted', JSON.stringify(arr(pen.Delete_bullet)), JSON.stringify(['9']));

// Homing verb: 最寄りの敵へ向きを寄せる（旋回量が大きければ吸着）
fill(G.CLOUD, 124, '0');
G.CLOUD.replace(1, '1111'); G.CLOUD.replace(12, '1000'); G.CLOUD.replace(16, '0'); G.CLOUD.replace(23, '99999');
G.CLOUD.replace(63, '2222'); G.CLOUD.replace(65, '100'); G.CLOUD.replace(66, '0');
G.CLOUD.replace(74, '2000'); G.CLOUD.replace(78, '0'); G.CLOUD.replace(85, '99999');
fill(G.IDs, 0); G.IDs.add('1111'); G.IDs.add('2222');
fill(G.ID_num, 0); G.ID_num.add('1'); G.ID_num.add('63');
G.X = '0'; G.Y = '0'; G.Not_hit = '0';
pen.Bullet_team_ID = '1000'; pen.First_number = '-'; pen.First_type = '';
fill(G.Bullet_list, 0);
['0', '1000'].forEach(v => G.Bullet_list.add(v));
pen.d = '0'; pen.c = '0';
setBulletRecord('9999', '弾', 0, 0, 0);
drive(pen.Bullet_action('Homing', '0', false));
expectEq('verb Homing: snapped to enemy bearing', pen.Temp1_2.item(5), '90');

console.log(failures === 0 ? 'pen/shot: ALL OK' : `pen/shot: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
