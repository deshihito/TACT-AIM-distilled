// Pen/All 初期化・共通サブシステムの単体テスト。
// Set val（全体初期化）、Set size、Search first（最寄りプレイヤー探索）、
// Data cut 3 to 2、ID check、Set pet position、Reset val、Add combat data を検証する。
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
function expectTrue(name, cond) {
  console.log(`${cond ? 'ok' : 'FAIL'}: ${name}`);
  if (!cond) failures++;
}
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
function arr(list) { const out = []; for (let i = 1; i <= list.length; i++) out.push(list.item(i)); return out; }

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');

// ---- Set val: 全体初期化 ----
drive(pen.Set_val());
expectEq('setval: Number_of_data = Cloud_memo length', G.Number_of_data, '62');
expectEq('setval: Menu length', G.Menu.length, '116');
expectEq('setval: Menu[2]', G.Menu.item(2), '520');
expectEq('setval: Menu[23]', G.Menu.item(23), '40');
expectEq('setval: Menu[24]', G.Menu.item(24), '-250');
expectEq('setval: Menu[29] shop categories', G.Menu.item(29), '7');
expectEq('setval: Menu[30] bomb count', G.Menu.item(30), '8');
expectEq('setval: Menu[49] epoch seconds', G.Menu.item(49), '848534400');
expectEq('setval: Menu[51]', G.Menu.item(51), '160');
expectEq('setval: Menu[62]', G.Menu.item(62), '270');
expectEq('setval: Menu[63]', G.Menu.item(63), '-');
expectEq('setval: Menu[76]', G.Menu.item(76), '-1');
expectEq('setval: Menu[85]', G.Menu.item(85), '0000');
expectEq('setval: Menu[88] pet count (non-creator)', G.Menu.item(88), '3');
expectEq('setval: Menu[98]', G.Menu.item(98), '100');
expectEq('setval: Menu[100]', G.Menu.item(100), '-352');
expectEq('setval: Menu[111]', G.Menu.item(111), '0000');
expectEq('setval: Menu[113]', G.Menu.item(113), '233');
expectEq('setval: Menu[116]', G.Menu.item(116), '-');
expectEq('setval: Inventory_mode length', pen.Inventory_mode.length, '97');
expectEq('setval: Inventory_mode[1]', pen.Inventory_mode.item(1), '1');
expectEq('setval: Inventory_mode[10]', pen.Inventory_mode.item(10), '0');
expectEq('setval: Turrets length', G.Turrets.length, '30');
expectEq('setval: Turrets[6] name', G.Turrets.item(6), '戦車');
expectEq('setval: Turrets[16] x', G.Turrets.item(16), '4300');
expectEq('setval: My_shot', JSON.stringify(arr(G.My_shot)), JSON.stringify(Array(9).fill('0000000')));
expectEq('setval: My_hit', JSON.stringify(arr(G.My_hit)), JSON.stringify(Array(6).fill('000000000')));
expectEq('setval: DATA', JSON.stringify(arr(G.DATA)), JSON.stringify(Array(10).fill('0')));
expectEq('setval: Motion', JSON.stringify(arr(G.Motion)), JSON.stringify(Array(10).fill('0')));
expectEq('setval: Weapon_name length', G.Weapon_name.length, '123');
expectEq('setval: Weapon[1] offset', G.Weapon.item(1), '1');
expectEq('setval: Weapon_name[1]', G.Weapon_name.item(1), G.Item_list.item(1));
expectEq('setval: Character_status length', pen.Character_status.length, '12');
expectEq('setval: Inventory_2 length', G.Inventory_2.length, '31');
expectEq('setval: Inventory_2[31]', G.Inventory_2.item(31), '1');
expectEq('setval: Starter', JSON.stringify(arr(pen.Starter)),
  JSON.stringify(['ピストル', 'マシンガン', 'アサルトライフル', '自然の奇跡', '魔法の水', '', '手榴弾', 'ミニ手榴弾', 'フラッシュボム', 'レーザートラップ', '1', 7]));
expectEq('setval: Shop_menu length', G.Shop_menu.length, '143');
expectEq('setval: Team_sub[1]', G.Team_sub.item(1), 'Team');
expectEq('setval: Bullet_name length', pen.Bullet_name.length, '184'); // 17.1: Bullet_list レコードが1件減
expectEq('setval: Health', G.Health, '150');
expectEq('setval: Max_health', G.Max_health, '150');
expectEq('setval: Zoom', G.Zoom, '100');
expectEq('setval: Language (non-Japanese)', G.Language, '2');
expectEq('setval: Creator flag', G.Creator, '0');
expectEq('setval: User_ID length', String(G.User_ID).length, '40');
// 冪等性: もう一度呼んでも主要な結果は変わらない
const starter1 = JSON.stringify(arr(pen.Starter));
drive(pen.Set_val());
expectEq('setval: idempotent Starter', JSON.stringify(arr(pen.Starter)), starter1);
expectEq('setval: idempotent Menu[29]', G.Menu.item(29), '7');

// ---- 共通リセット（以降のブロック用） ----
function resetAll() {
  G.CLOUD.deleteAll(); G.IDs.deleteAll(); G.ID_num.deleteAll();
  G.Combat_data.deleteAll(); G.Team.deleteAll();
  G.Number_of_data = '62'; G.FPS_temp = 0.57;
  G.ID = '5555'; G.X = '0'; G.Y = '0';
  G.Menu.deleteAll(); for (let i = 0; i < 116; i++) G.Menu.add('0');
  G.Buff_effect.deleteAll(); for (let i = 0; i < 15; i++) G.Buff_effect.add('1');
  pen.Temp1_2.deleteAll();
}

// ---- Set size ----
resetAll();
drive(pen.Set_size('50', 'Font A'));
expectEq('setsize: size set', pen.size, '50');
expectEq('setsize: final costume', pen.costumeNumberName('name'), 'Font A');
drive(pen.Set_size('150', 'Pen'));
expectEq('setsize: large size', pen.size, '150');
expectEq('setsize: costume Pen', pen.costumeNumberName('name'), 'Pen');

// ---- Search first: 最寄りプレイヤー探索 ----
// レコードは 62 フィールド。f1=ID, f3=X, f4=Y, f12=Team_ID, f16=Not hit, f23=Sound
function seedPlayers() {
  for (let i = 0; i < 124; i++) G.CLOUD.add('0');
  G.CLOUD.replace(1, '1111'); G.CLOUD.replace(3, '110'); G.CLOUD.replace(4, '0');
  G.CLOUD.replace(12, '2000'); G.CLOUD.replace(16, '0'); G.CLOUD.replace(23, '5');
  G.CLOUD.replace(63, '2222'); G.CLOUD.replace(65, '130'); G.CLOUD.replace(66, '0');
  G.CLOUD.replace(74, '1000'); G.CLOUD.replace(78, '0'); G.CLOUD.replace(85, '5');
  pen.Temp1_2.deleteAll();
  pen.Temp1_2.add('9999'); pen.Temp1_2.add('x'); pen.Temp1_2.add('100'); pen.Temp1_2.add('0');
  pen.Bullet_team_ID = '1000';
  G.Not_hit = '0'; G.Buff_effect.replace(12, '0');
  pen.First_number = '-'; pen.First_type = '';
}
resetAll(); seedPlayers();
drive(pen.Search_first__b('E', '0'));
expectEq('search E: nearest enemy', pen.First_number, '1111');
expectEq('search E: distance sqrt', pen.First_distance, '10');
expectEq('search E: type cached', pen.First_type, 'E');
// キャッシュ: 同じ type で sound=0 なら再探索しない
G.CLOUD.replace(3, '105');
drive(pen.Search_first__b('E', '0'));
expectEq('search E: cached distance', pen.First_distance, '10');
// sound > 0 なら再探索する
drive(pen.Search_first__b('E', '1'));
expectEq('search E: re-searched distance', pen.First_distance, '5');
// T: 自チーム（発射者以外）の最寄り
pen.First_number = '-';
drive(pen.Search_first__b('T', '0'));
expectEq('search T: teammate', pen.First_number, '2222');
expectEq('search T: distance', pen.First_distance, '30');
// M: 自分自身。早期 return のため距離は二乗のまま返る（原作のクセ）
pen.First_number = '-'; G.X = '100'; G.Y = '30';
drive(pen.Search_first__b('M', '0'));
expectEq('search M: self', pen.First_number, '5555');
expectEq('search M: distance stays squared', pen.First_distance, '900');
// ダミーモード（Not_hit=1）: ダミーとの距離
resetAll(); seedPlayers();
G.Not_hit = '1'; pen.Dummy_X = '-550'; pen.Dummy_Y = '400';
drive(pen.Search_first__b('E', '0'));
expectEq('search dummy: self', pen.First_number, '5555');
expectEq('search dummy: distance', pen.First_distance, String(Math.sqrt(582500)));

// ---- Data cut 3 to 2: round(data-1) を [0,99] に丸めて 2 桁で Temp1_2 へ ----
resetAll();
drive(pen.Data_cut_3_to_2('1'));
drive(pen.Data_cut_3_to_2('50.6'));
drive(pen.Data_cut_3_to_2('200'));
drive(pen.Data_cut_3_to_2('0'));
drive(pen.Data_cut_3_to_2('2.4'));
// 注: 2 桁に整った場合は数値のまま、0 埋めした場合は文字列になる（原作の型のクセ）
expectEq('datacut: sequence', JSON.stringify(arr(pen.Temp1_2)), JSON.stringify(['00', 50, '99', '00', '01']));

// ---- ID check ----
resetAll();
G.ID = '1234';
drive(pen.ID_check('2'));
expectTrue('idcheck L2: regenerated when absent', G.ID !== '1234' && String(G.ID).length === 4 && !['0000', '1000', '2000'].includes(String(G.ID)));
resetAll();
for (let i = 0; i < 62; i++) G.CLOUD.add('0');
G.CLOUD.replace(1, '1234');
G.ID = '1234';
drive(pen.ID_check('2'));
expectEq('idcheck L2: kept when exactly one', G.ID, '1234');
drive(pen.ID_check('1'));
expectTrue('idcheck L1: regenerated to unique', G.ID !== '1234' && !['0000', '1000', '2000'].includes(String(G.ID)));

// ---- Set pet position ----
resetAll();
drive(pen.Set_val()); // Menu を正規の形にする
G.Select_pet = '-1';
G.Menu.replace(80, '777');
drive(pen.Set_pet_position());
expectEq('pet: no pet = no-op', G.Menu.item(80), '777');
G.Select_pet = '0';
G.Pet_data.replace(7, '2'); // ペットの 7 番 = 追従モード
G.X = '100'; G.Y = '200';
G.Menu.replace(82, '0'); G.Menu.replace(83, '0'); G.Menu.replace(84, '0');
G.FPS_temp = 0.57;
drive(pen.Set_pet_position());
expectEq('pet: target x = X + sin(0)*50', G.Menu.item(80), '100');
expectEq('pet: target y = Y + cos(0)*50', G.Menu.item(81), '250');
expectEq('pet: eased x (CSM M, speed 8)', G.Menu.item(82), String(0 + ((100 - 0) / 8) * 0.57));
expectEq('pet: eased y', G.Menu.item(83), String(0 + ((250 - 0) / 8) * 0.57));
expectEq('pet: Pet_x', G.Pet_x, String(0 + ((100 - 0) / 8) * 0.57 - 100));
expectEq('pet: Pet_y', G.Pet_y, String(0 + ((250 - 0) / 8) * 0.57 - 200));
expectEq('pet: direction via CSM C', G.Pet_direction, String(0 + 2 * 0.57));

// ---- Reset val ----
resetAll();
G.Sniping_player = '9999';
drive(pen.Reset_val('Sniping player', '0', '0'));
expectEq('reset: sniping cleared', G.Sniping_player, '0000');
G.Sniping_player = '9999'; G.Menu.replace(90, '1');
drive(pen.Reset_val('Sniping player', '0', '0'));
expectEq('reset: sniping kept while Menu[90]=1', G.Sniping_player, '9999');
G.Team.add('11000'); G.Team_ID = '1000'; G.Team_color = '5'; G.TEAMMODE = '0'; G.ID = '5555';
drive(pen.Reset_val('Team', '0', '1'));
expectEq('reset: team dissolved to self', G.Team_ID, '5555');
expectEq('reset: team color cleared', G.Team_color, '0');

// ---- Add combat data ----
resetAll();
for (let i = 0; i < 62; i++) G.CLOUD.add('0');
G.CLOUD.replace(1, '7777'); G.CLOUD.replace(45, '1');
G.IDs.add('7777'); G.ID_num.add('1');
pen.OtherCP = '123'; G.CP_freq = '7'; G.Special_weapon = '0';
drive(pen.Add_combat_data('Kill', '50', '7777'));
expectEq('combat: record', JSON.stringify(arr(G.Combat_data)), JSON.stringify(['Kill', '123', '7', '50', '7777', '0', '1']));
expectEq('combat: CP_freq reset', G.CP_freq, '0');

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
