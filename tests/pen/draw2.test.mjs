// Pen/All 描画・テキスト残り（チャンク7）の単体テスト。
// Draw text / Pen mode / Set player data temp / Draw square / Draw inventory /
// Draw lock on / Draw my combat status / Draw screen effect / Draw NPC / Stamp /
// Draw character status bar / Draw player search / Fix position / Draw skill gage /
// Draw teammate / Draw screen stamp / Draw arrow / Draw tutorial / Hand position /
// Draw dummy rail / Draw ship / Laser detect / Draw team point を検証する。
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
  const ok = Math.abs(Number(actual) - expected) < 1e-6;
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${actual} (expected ~${expected})`);
  if (!ok) failures++;
}
function expectTrue(name, cond) {
  console.log(`${cond ? 'ok' : 'FAIL'}: ${name}`);
  if (!cond) failures++;
}
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
function fill(list, values) { list.deleteAll(); for (const v of values) list.add(v); }
function addPlayer(fields) {
  const r = new Array(62).fill('0');
  r[31] = '0000000'; r[45] = '-1'; r[61] = '';
  for (const k of Object.keys(fields)) r[k - 1] = fields[k];
  for (const v of r) G.CLOUD.add(v);
}

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');
let penLines = 0, stamps = 0, stopAllCalls = 0;
const pl = rt.penLayer;
const od = pl.drawLine.bind(pl); pl.drawLine = (...a) => { penLines++; return od(...a); };
const os = pl.stampImage.bind(pl); pl.stampImage = (...a) => { stamps++; return os(...a); };
const origStop = rt.stopAll.bind(rt);
rt.stopAll = () => { stopAllCalls++; origStop(); };

drive(pen.Set_val());
G.FPS_temp = '1';
G.Zoom_temp = '1';
G.All_camera_x = '0';
G.All_camera_y = '0';

// ---- Pen mode: ペンコスチュームへ戻し、サイズは 1/0 = Infinity ----
drive(pen.Pen_mode());
expectEq('penmode: costume', pen.costumeNumberName('name'), 'Pen');
expectEq('penmode: size is Infinity', pen.size, Infinity);

// ---- Stamp: 移動して Set size 経由でスタンプするだけ ----
pen.gotoXY(0, 0);
{ const s0 = stamps; drive(pen.Stamp('10', '20', '100', 'Cat body'));
  expectEq('stamp: count', stamps - s0, 1);
  expectEq('stamp: x', pen.x, 10);
  expectEq('stamp: y', pen.y, 20); }

// ---- Draw text: "L" は実描画パスで1文字1スタンプ、終端で x = X に戻る ----
pen.gotoXY(50, 0);
{ const s0 = stamps; drive(pen.Draw_text('AB', '50', 'L', '0'));
  expectEq('drawtext L: stamps', stamps - s0, 2);
  expectEq('drawtext L: final x', pen.x, 0);
  expectEq('drawtext: counter holds text length', pen.Font_size___Draw.item(88), '2');
  expectEq('drawtext: rotation restored', pen.rotationStyle, 'all around'); }
// "R" は計測パス付き。スタンプは実描画パスの1回だけ
{ const s0 = stamps; drive(pen.Draw_text('A', '50', 'R', '100'));
  expectEq('drawtext R: stamps', stamps - s0, 1);
  expectEq('drawtext R: final x', pen.x, 100); }

// ---- Set player data temp: CLOUD[a+1 .. a+62] を Temp1_2 へコピー ----
G.CLOUD.deleteAll();
addPlayer({ 1: '7777', 3: '111', 4: '222', 62: 'Name' });
pen.a = '0';
drive(pen.Set_player_data_temp__b());
expectEq('spdt: length', pen.Temp1_2.length, 62);
expectEq('spdt: field1', pen.Temp1_2.item(1), '7777');
expectEq('spdt: field3', pen.Temp1_2.item(3), '111');
expectEq('spdt: field62', pen.Temp1_2.item(62), 'Name');
G.CLOUD.deleteAll();

// ---- Draw square: ズーム1・カメラ0で縦11本+横9本のグリッド ----
// （ペン層は penDown でもドットを1本として数えるため、線は 20 本+ドット 20 個）
{ const l0 = penLines; drive(pen.Draw_square());
  expectEq('square: lines+dots', penLines - l0, 40); }

// ---- Draw inventory: 満タンのスロットは残量バー18段+枠4線+アイコン1スタンプ ----
fill(G.Inventory_2, [...Array(31)].map(() => '0'));
G.Inventory_2.replace(1, 'ピストル');
G.Inventory_2.replace(2, '片手銃');
G.Inventory_2.replace(3, '15');
G.Inventory_2.replace(4, '15');
G.Inventory_2.replace(5, '0');
G.Inventory_2.replace(31, '1');
pen.gotoXY(-232, -133);
{ const l0 = penLines, s0 = stamps; drive(pen.Draw_inventory__a_b_c('0', '40'));
  expectEq('inventory: lines+dots', penLines - l0, 41);
  expectEq('inventory: stamps', stamps - s0, 1); }

// ---- Draw lock on: 通常武器は中央マーカー1スタンプ、向きは Motion[3] ----
G.Mouse_camera_lock = '0';
G.Motion.replace(3, '90');
G.Inventory = '0';
G.Use_Item_ID = '1';
G.Scoping = '0';
rt.mouse.x = 0; rt.mouse.y = 0;
{ const s0 = stamps; drive(pen.Draw_lock_on());
  expectEq('lockon: stamps', stamps - s0, 1);
  expectEq('lockon: direction', pen.direction, 90); }

// ---- Draw my combat status: Menu[5] は体力へ M 追随、ランク走査で Max_rank 更新 ----
G.Health = '100'; G.Max_health = '150'; G.Health_timer = '0'; G.Not_attack = '0';
pen.Kill_point = '3'; pen.Frame_cutter = '1';
drive(pen.Draw_my_combat_status());
expectEq('combatstatus: Menu[5] eases to health', G.Menu.item(5), '25');
expectEq('combatstatus: Menu[98] accumulates', G.Menu.item(98), '110');
expectEq('combatstatus: Max_rank', G.Max_rank, '3');
expectClose('combatstatus: Menu[24] rank bar pos', G.Menu.item(24), -212.5);
expectEq('combatstatus: c marks attack branch', pen.c, '-97');

// ---- Draw screen effect: Kill message は Kill_point を加算し、表示位置が寄る ----
rt.mouse.x = 0; rt.mouse.y = 0;
pen.Kill_point = '0'; G.Special_weapon = '0';
fill(pen.Screen_effect, ['0', 'Kill message', '0', '0', '0', 'Victim', '0', '0', '0', '0']);
drive(pen.Draw_screen_effect());
expectEq('screeneffect: Menu[22] forced by kill msg', G.Menu.item(22), '1');
expectEq('screeneffect: Kill_point +1', pen.Kill_point, '1');
expectClose('screeneffect: x eased', pen.Screen_effect.item(7), -82.5);
expectClose('screeneffect: y eased', pen.Screen_effect.item(8), -42.5);
expectEq('screeneffect: age +1', pen.Screen_effect.item(9), '1');
expectEq('screeneffect: record kept', pen.Screen_effect.length, 10);
// 寿命切れ（age > 210）は決済後に削除される。Kill_point は増えない
fill(pen.Screen_effect, ['0', 'Kill message', '0', '0', '0', 'Victim', '0', '0', '211', '0']);
drive(pen.Draw_screen_effect());
expectEq('screeneffect: expired removed', pen.Screen_effect.length, 0);
expectEq('screeneffect: no kill point for old msg', pen.Kill_point, '1');
// Money message は対戦エリア（X > 400）では即削除
fill(pen.Screen_effect, ['0', 'Money message', '0', '0', '0', '0', '0', '0', '0', '0']);
pen.Match_damage = '350'; G.X = '500';
drive(pen.Draw_screen_effect());
expectEq('screeneffect: money msg removed in field', pen.Screen_effect.length, 0);
G.X = '0';

// ---- Draw NPC: 近接でショップを開く（Menu[19] = NPC 番号） ----
G.X = '0'; G.Y = '0'; pen.b = '100'; pen.c = '0';
drive(pen.Draw_NPC('0', '0', '180', 'Gobo', '1'));
expectEq('npc1: opens weapon shop', G.Menu.item(19), '1');
expectEq('npc1: page', G.Menu.item(25), '1');
expectEq('npc1: selection', G.Menu.item(26), '1');
expectEq('npc1: slider', G.Menu.item(31), '-136');
expectEq('npc1: touched flag', pen.c, '1');
G.Menu.replace(19, '0'); pen.c = '0';
drive(pen.Draw_NPC('0', '0', '0', 'Cat', '3'));
expectEq('npc3: opens character select', G.Menu.item(19), '3');
expectEq('npc3: page', G.Menu.item(25), '2');
expectEq('npc3: slider', G.Menu.item(31), '20');
G.Menu.replace(19, '0'); pen.c = '0';
drive(pen.Draw_NPC('1000', '0', '0', 'Gobo', '1'));
expectEq('npc far: no shop', G.Menu.item(19), '0');
expectEq('npc far: no touch', pen.c, '0');

// ---- Draw character status bar: バー本数から決まる終端位置 ----
pen.gotoXY(0, 100);
drive(pen.Draw_character_status_bar('2', '0', '4', '1'));
expectEq('statusbar: final x', pen.x, -232);
expectEq('statusbar: final y', pen.y, 76);

// ---- Draw player search: ロビー側のマーカー対象は Menu[114] が解除される ----
G.IDs.deleteAll(); G.ID_num.deleteAll();
G.IDs.add('5555'); G.ID_num.add('1');
addPlayer({ 1: '5555', 3: '300', 4: '0', 28: '0' });
G.Menu.replace(68, '0'); G.Menu.replace(114, '5555'); G.Menu.replace(73, '-');
drive(pen.Draw_player_search());
expectEq('search: lobby target unmarked', G.Menu.item(114), '0');
// My_shot が 40 件を超えると Inventory_2 が全消去される（原作のクセ）
fill(G.My_shot, Array(40).fill('0000000'));
drive(pen.Draw_player_search());
expectEq('search: inventory wiped by My_shot overflow', G.Inventory_2.length, 0);
G.My_shot.deleteAll(); G.CLOUD.deleteAll(); G.IDs.deleteAll(); G.ID_num.deleteAll();

// ---- Fix position: 壁キーに当たる軸だけ巻き戻す ----
fill(pen.Wall_position, ['11/10']);
pen.f = '10'; pen.g = '0'; G.X = '500'; G.Y = '500';
drive(pen.Fix_position('2', '0', '0', '15', '0'));
expectEq('fixpos: X blocked by wall', G.X, '500');
fill(pen.Wall_position, []);
drive(pen.Fix_position('2', '0', '0', '15', '0'));
expectEq('fixpos: X moves freely', G.X, '520');
fill(pen.Wall_position, ['10/11']);
pen.f = '0'; pen.g = '10'; G.X = '500'; G.Y = '500';
drive(pen.Fix_position('1', '0', '0', '0', '15'));
expectEq('fixpos: Y blocked by wall', G.Y, '500');
fill(pen.Wall_position, []);

// ---- Hand position: Motion[num..num+2] へ sin/cos 配置と向き ----
G.Motion.replace(3, '90');
drive(pen.Hand_position('100', '200', '0', '50', '90', '4'));
expectEq('handpos: x', G.Motion.item(4), '150');
expectClose('handpos: y', G.Motion.item(5), 200);
expectEq('handpos: direction', G.Motion.item(6), '180');

// ---- Draw skill gage: 上限クランプ ----
G.Skill = '0'; G.Max_skill_point = '100'; G.Skill_point = '150'; pen.F_key = '0';
drive(pen.Draw_skill_gage());
expectEq('skillgage: clamped to max', G.Skill_point, '100');
// F キー発動: ポイント全消費、クールダウンはスキル表の最大値、Menu[92] は 600
G.Skill_point = '100'; pen.F_key = '1'; G.Health = '150'; G.X = '0';
G.Menu.replace(37, '0'); G.Menu.replace(39, '0');
drive(pen.Draw_skill_gage());
expectEq('skillgage: F consumed', pen.F_key, '0');
expectEq('skillgage: points spent', G.Skill_point, '0');
expectEq('skillgage: cooldown from table', G.Menu.item(38), '150');
expectEq('skillgage: Menu[92] warp wait', G.Menu.item(92), '600');
expectEq('skillgage: full count', G.Menu.item(39), '1');
expectEq('skillgage: Menu[37] eased', G.Menu.item(37), '28');

// ---- Draw teammate: 空きスロットは Menu[100..] を -352（画面外）へ ----
fill(G.Team, ['29999', '', '', '', '']);
G.Team_ID = '9999'; pen.c = '1';
G.Menu.replace(100, '0'); G.Menu.replace(101, '0'); G.Menu.replace(102, '0'); G.Menu.replace(103, '0');
drive(pen.Draw_teammate());
expectEq('teammate: empty slot 1 offscreen', G.Menu.item(100), '-352');
expectEq('teammate: empty slot 2 offscreen', G.Menu.item(101), '-352');
expectEq('teammate: empty slot 3 offscreen', G.Menu.item(102), '-352');
expectEq('teammate: empty slot 4 offscreen', G.Menu.item(103), '-352');
G.Team.deleteAll();

// ---- Draw screen stamp: 6 フィールドレコードをそのままスタンプ ----
fill(pen.Screen_stamp, ['Cat body', '100', '50', '90', '100', '0']);
{ const s0 = stamps; drive(pen.Draw_screen_stamp());
  expectEq('screenstamp: stamps', stamps - s0, 1); }
pen.Screen_stamp.deleteAll();

// ---- Draw arrow: チュートリアル矢印の位相（Menu[48]）は -1 ずつ減り、負で 180 へ ----
fill(G.Tutorial, ['0', '1', '0', '0', '0']);
G.Menu.replace(48, '0'); G.Menu.replace(79, '-');
drive(pen.Draw_arrow());
expectEq('arrow: phase wraps to 180', G.Menu.item(48), '180');
expectEq('arrow: progress from cos', G.Menu.item(45), '0');
G.Menu.replace(48, '1');
drive(pen.Draw_arrow());
expectEq('arrow: phase decremented', G.Menu.item(48), '0');
expectEq('arrow: progress at phase 0', G.Menu.item(45), '1200');
G.Tutorial.deleteAll();

// ---- Draw tutorial: Check が "TACT-AIM" でなければ全停止する（改竄検出） ----
fill(G.Tutorial, ['0', '10', '0', '0', '0']);
{ const st0 = stopAllCalls; drive(pen.Draw_tutorial());
  expectEq('tutorial: no stop for genuine', stopAllCalls - st0, 0); }
G.Check = 'bogus';
{ const st0 = stopAllCalls; drive(pen.Draw_tutorial());
  expectEq('tutorial: stop for tampered', stopAllCalls - st0, 1); }
G.Check = 'TACT-AIM';
G.Tutorial.deleteAll();

// ---- Draw dummy rail: Menu[49] の周期でレールの形が変わる（線+ドットの本数） ----
G.Menu.replace(49, '120');
pen.penUp();
{ const l0 = penLines; drive(pen.Draw_dummy_rail());
  expectEq('dummyrail: square = 5', penLines - l0, 5); }
G.Menu.replace(49, '240');
pen.penUp();
{ const l0 = penLines; drive(pen.Draw_dummy_rail());
  expectEq('dummyrail: zigzag = 7', penLines - l0, 7); }

// ---- Draw ship: カットシーンのヘリ移動と着陸（Menu[56] が OK へ） ----
G.Menu.replace(56, '50'); G.Menu.replace(57, '0'); G.Menu.replace(58, '0');
G.Menu.replace(59, '0'); G.Menu.replace(60, '0');
drive(pen.Draw_ship());
expectEq('ship: moves +10/frame', G.Menu.item(57), '10');
expectEq('ship: rotor +30/frame', G.Menu.item(59), '30');
expectEq('ship: countdown', G.Menu.item(56), '49');
G.Menu.replace(56, '0.5'); G.Menu.replace(57, '777'); G.X = '123'; G.Y = '45';
drive(pen.Draw_ship());
expectEq('ship: landed state OK', G.Menu.item(56), 'OK');
expectEq('ship: camera follows heli', G.Camera_x, '787');
expectEq('ship: player reset X', G.X, '0');
expectEq('ship: shop UI position', G.Menu.item(2), '520');
G.Menu.replace(56, '0');

// ---- Laser detect: i/j の目標点がレーザー帯にあれば e = "-" で遮断 ----
// Temp1_2 = [所有者, 種別, X, Y, 向き]、Temp2_2[2] = 長さ, [3] = 太さ, [5] = モード
fill(pen.Temp1_2, ['', '', '0', '0', '90']);
fill(pen.Temp2_2, ['', '100', '0', '', '0']);
pen.Bullet_team_ID = '9999'; pen.f = '50'; pen.i = '30'; pen.j = '0';
drive(pen.Laser_detect());
expectEq('laser: blocked by target ahead', pen.e, '-');
pen.i = '-30'; pen.j = '0'; pen.f = '50';
fill(pen.Temp1_2, ['', '', '0', '0', '90']);
drive(pen.Laser_detect());
expectClose('laser: target behind passes', pen.e, 100);

// ---- Draw team point: チーム選択ホバーと、結果画面での平和バフ ----
// TEAMMODE_2 は TEAMMODE スプライト側が初期化するリストなので、ここでは手で組む
fill(G.TEAMMODE_2, Array(23).fill('0'));
G.TEAMMODE_2.replace(8, '1'); G.TEAMMODE_2.replace(9, '2');
G.TEAMMODE_2.replace(18, 'A'); G.TEAMMODE_2.replace(19, 'B');
pen.Mouse_touch = 'Shot';
rt.mouse.x = 0; rt.mouse.y = 160;
drive(pen.Draw_team_point());
expectEq('teampoint: red hover', pen.Mouse_touch, 'Red team');
pen.Mouse_touch = 'Shot'; rt.mouse.x = 150;
drive(pen.Draw_team_point());
expectEq('teampoint: blue hover', pen.Mouse_touch, 'Blue team');
G.TEAMMODE_2.replace(5, '2'); G.TEAMMODE_2.replace(3, '10'); G.TEAMMODE_2.replace(4, '5');
G.Team_ID = '1000'; G.X = '500';
drive(pen.Draw_team_point());
expectTrue('teampoint: peace buff in result', G.Buff_Debuff.itemNum('平和') > 0);
G.X = '0';

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
