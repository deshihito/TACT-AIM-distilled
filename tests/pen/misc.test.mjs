// Pen/All メニュー・移動・その他（チャンク8）の単体テスト。
// Step / CS val / Break wall / Set motion / CSM menu / Sound / Put buff /
// Get skill point / Get mission point / Respawn / Set inventory /
// Team invitation / Mobile を検証する。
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
function expectNear(name, actual, expected, tol) {
  const ok = Math.abs(Number(actual) - expected) < tol;
  console.log(`${ok ? 'ok' : 'FAIL'}: ${name} = ${actual} (expected ~${expected} ±${tol})`);
  if (!ok) failures++;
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
drive(pen.Set_val());
G.FPS_temp = '1';

// ---- CSM menu: S は代入、C は加算（×FPS_temp）、M は割合接近 ----
G.Menu.replace(10, '0');
drive(pen.CSM_menu('10', '50', 'S', '0'));
expectEq('csm S: set', G.Menu.item(10), '50');
drive(pen.CSM_menu('10', '5', 'C', '0'));
expectEq('csm C: add', G.Menu.item(10), '55');
drive(pen.CSM_menu('10', '155', 'M', '4'));
expectEq('csm M: ease quarter', G.Menu.item(10), '80');

// ---- CS val: Temp1_2 専用の値操作（IF_ACT がゲート） ----
fill(pen.Temp1_2, Array(10).fill('0'));
pen.IF_ACT = '1';
drive(pen.CS_val('3', '5', 'C'));
expectEq('csval C: += deg*FPS', pen.Temp1_2.item(3), '5');
drive(pen.CS_val('3', '7', 'S'));
expectEq('csval S: set', pen.Temp1_2.item(3), '7');
drive(pen.CS_val('3', '2', 'M'));
expectEq('csval M: += deg', pen.Temp1_2.item(3), '9');
drive(pen.CS_val('3', '3', '*'));
expectEq('csval *: multiply', pen.Temp1_2.item(3), '27');
drive(pen.CS_val('3', '100', '4'));
expectClose('csval numeric: approach by 1/type', pen.Temp1_2.item(3), 45.25);
// "G50" はグリッド丸め: 基準フィールド（degree 番）へ 50 刻みでスナップ
pen.Temp1_2.replace(4, '130'); pen.Temp1_2.replace(3, '0');
drive(pen.CS_val('3', '4', 'G50'));
expectEq('csval G50: snap when far', pen.Temp1_2.item(3), '150');
drive(pen.CS_val('3', '4', 'G50'));
expectEq('csval G50: keep when near', pen.Temp1_2.item(3), '150');
pen.IF_ACT = '0';
drive(pen.CS_val('3', '999', 'S'));
expectEq('csval: IF_ACT gate', pen.Temp1_2.item(3), '150');
pen.IF_ACT = '1';

// ---- Step: Temp1_2[3..4] へ向き（Temp1_2[num]）方向の移動量を加える ----
fill(pen.Temp1_2, Array(10).fill('0'));
pen.Temp1_2.replace(5, '90');
drive(pen.Step('10', '5'));
expectEq('step: x += sin(dir)*speed', pen.Temp1_2.item(3), '10');
expectClose('step: y += cos(dir)*speed', pen.Temp1_2.item(4), 0);

// ---- Break wall: 壁に当たれば Delete（削除予約+生成）へ ----
fill(pen.Temp1_2, Array(10).fill('0'));
pen.Temp1_2.replace(3, '510'); pen.Temp1_2.replace(4, '490');
pen.a = '0'; pen.Delete_bullet.deleteAll();
fill(G.Bullet_wall, ['10/10']);
drive(pen.Break_wall__b('', '', '', '', '', ''));
expectEq('breakwall: hit flag', pen.Bullet_wall, '1');
expectEq('breakwall: delete reserved', pen.Delete_bullet.length, 1);
fill(G.Bullet_wall, []);
drive(pen.Break_wall__b('', '', '', '', '', ''));
expectEq('breakwall: miss flag', pen.Bullet_wall, '0');
expectEq('breakwall: no more deletes', pen.Delete_bullet.length, 1);

// ---- Sound: 足音量は最大値だけ残る（茂みでは 1.3 倍なし）、上限 150 ----
// Character_2[+6] = 1、Buff_effect[8] は All が毎フレーム再構築する係数
fill(G.Buff_effect, Array(14).fill('1'));
G.Sound = '0'; G.Bush = '0'; G.Character = '0';
drive(pen.Sound('10'));
expectEq('sound: 1.3x in open', G.Sound, '13');
drive(pen.Sound('10'));
expectEq('sound: keeps max', G.Sound, '13');
drive(pen.Sound('20'));
expectEq('sound: louder wins', G.Sound, '26');
G.Bush = '1';
drive(pen.Sound('30'));
expectEq('sound: no 1.3x in bush', G.Sound, '30');
drive(pen.Sound('200'));
expectEq('sound: clamped to 150', G.Sound, '150');
G.Bush = '0';

// ---- Put buff: 新規は [名前, 残り] の組、更新は長い方、半減ルール ----
G.Buff_Debuff.deleteAll();
fill(G.Buff_effect, Array(14).fill('0'));
drive(pen.Put_buff('結束の代償', '100'));
expectEq('putbuff: added name', G.Buff_Debuff.item(1), '結束の代償');
expectEq('putbuff: full duration', G.Buff_Debuff.item(2), '100');
drive(pen.Put_buff('結束の代償', '50'));
expectEq('putbuff: shorter ignored', G.Buff_Debuff.item(2), '100');
G.Buff_Debuff.replace(2, '30');
drive(pen.Put_buff('結束の代償', '100'));
expectEq('putbuff: longer refreshes', G.Buff_Debuff.item(2), '100');
// Buff_effect[7] が立つと、Buff 表 [+2] が "1" でないバフは半減する
G.Buff_Debuff.deleteAll();
G.Buff_effect.replace(7, '1');
drive(pen.Put_buff('結束の代償', '100'));
expectEq('putbuff: halved when Buff[+2]!=1', G.Buff_Debuff.item(2), '50');
G.Buff_Debuff.deleteAll();
drive(pen.Put_buff('平和', '90'));
expectEq('putbuff: not halved when Buff[+2]==1', G.Buff_Debuff.item(2), '90');
G.Buff_Debuff.deleteAll();

// ---- Get skill point: キルは 10、ダメージは 1/10（どちらも Buff_effect[5] 倍） ----
G.Buff_effect.replace(5, '1');
G.Skill_point = '0';
drive(pen.Get_skill_point('1', '0'));
expectEq('skillpoint: kill = 10', G.Skill_point, '10');
drive(pen.Get_skill_point('0', '55'));
expectEq('skillpoint: damage/10', G.Skill_point, '15.5');

// ---- Get mission point: ミッション一致時のみ、上限で頭打ち ----
// Character_tree[Tree+5] が上限、[+6] が現在値（Tree = 0）
G.Character_tree.replace(5, '150'); G.Character_tree.replace(6, '0');
G.Mission = 'Money'; G.X = '500';
drive(pen.Get_mission_point('Money', '1'));
expectEq('mission: money counts anywhere', G.Character_tree.item(6), '1');
G.Character_tree.replace(6, '149');
drive(pen.Get_mission_point('Money', '5'));
expectEq('mission: capped at max', G.Character_tree.item(6), '150');
G.Mission = 'Heal';
drive(pen.Get_mission_point('Money', '1'));
expectEq('mission: mismatch ignored', G.Character_tree.item(6), '150');
G.Character_tree.replace(6, '100'); G.X = '0';
drive(pen.Get_mission_point('Heal', '5'));
expectEq('mission: non-money needs field', G.Character_tree.item(6), '100');
G.X = '500';
drive(pen.Get_mission_point('Heal', '5'));
expectEq('mission: adds in field', G.Character_tree.item(6), '105');

// ---- Set inventory: Item_list からスロット 6 フィールドを構築 ----
drive(pen.Set_inventory__T1__T2__T3('0', 'ピストル'));
expectEq('setinv: name', G.Inventory_2.item(1), 'ピストル');
expectEq('setinv: type', G.Inventory_2.item(2), '片手銃');
expectEq('setinv: charge = capacity', G.Inventory_2.item(3), '15');
expectEq('setinv: capacity', G.Inventory_2.item(4), '15');
expectEq('setinv: sub charge zero', G.Inventory_2.item(5), '0');
// サブ武器は実効容量 = 容量 × 倍率（ミニ手榴弾: 150 × 2）
drive(pen.Set_inventory__T1__T2__T3('6', 'ミニ手榴弾'));
expectEq('setinv sub: name', G.Inventory_2.item(7), 'ミニ手榴弾');
expectEq('setinv sub: type', G.Inventory_2.item(8), 'サブ');
expectEq('setinv sub: charge = cap*rate', G.Inventory_2.item(9), '300');
expectEq('setinv sub: capacity', G.Inventory_2.item(10), '150');

// ---- Respawn: 無キル+高ダメージでお金が落ち、体力全回復 ----
G.Mission = 'Money'; G.X = '0';
G.Character_tree.replace(6, '0');
G.Kill_counter = '0'; pen.Match_damage = '100';
G.Health = '10'; G.Max_health = '150';
G.Menu.replace(56, '99'); G.Menu.replace(22, '1');
G.Bullet_and_effect.deleteAll(); pen.Screen_effect.deleteAll();
drive(pen.Respawn());
expectEq('respawn: money records', G.Bullet_and_effect.length, 20);
expectEq('respawn: money type', G.Bullet_and_effect.item(2), 'Money');
expectEq('respawn: money value', G.Bullet_and_effect.item(3), '350');
expectEq('respawn: money message queued', pen.Screen_effect.item(2), 'Money message');
expectEq('respawn: mission money counted', G.Character_tree.item(6), '2');
expectEq('respawn: health restored', G.Health, '150');
expectEq('respawn: cutscene cleared', G.Menu.item(56), '0');
expectEq('respawn: menu22 cleared', G.Menu.item(22), '0');
// キルありではお金は落ちない
G.Kill_counter = '1'; G.Bullet_and_effect.deleteAll(); G.Health = '10';
drive(pen.Respawn());
expectEq('respawn: no money after a kill', G.Bullet_and_effect.length, 0);
expectEq('respawn: health restored again', G.Health, '150');
// 特殊武器中は Temp_inventory から装備を復元する
fill(G.Temp_inventory, [...Array(31)].map((_, i) => 'T' + (i + 1)));
G.Special_weapon = '1';
drive(pen.Respawn());
expectEq('respawn: inventory restored', G.Inventory_2.item(1), 'T1');
expectEq('respawn: inventory restored tail', G.Inventory_2.item(31), 'T31');
expectEq('respawn: special weapon off', G.Special_weapon, '0');

// ---- Set motion: Motion[2] がポーズ種別 ----
fill(G.Motion, Array(10).fill('0'));
G.FPS = '34'; G.Inventory = '0';
// モード 0: 待機の揺れ。Motion[1] が 170/FPS ずつ進む
G.Motion.replace(2, '0'); G.Motion.replace(1, '0');
drive(pen.Set_motion());
expectEq('setmotion 0: phase advances', G.Motion.item(1), '5');
expectEq('setmotion 0: charge reset', G.Motion.item(10), '0');
expectEq('setmotion 0: Menu[66] stays', G.Menu.item(66), '0');
expectNear('setmotion 0: right hand x', G.Motion.item(4), 26.6, 0.05);
// モード 9: 投擲チャージ。-298 を超えたら打ち切り（Menu[66] = 1）
G.Motion.replace(2, '9'); G.Motion.replace(1, '-290');
rt.mouse.down = false;
drive(pen.Set_motion());
expectEq('setmotion 9: phase', G.Motion.item(1), '-310');
expectEq('setmotion 9: finished flag', G.Menu.item(66), '1');
expectEq('setmotion 9: weapon motion re-enabled', G.Menu.item(46), '0');
// モード 8: 手を前に固定し、副手情報を消す
fill(G.Motion, Array(10).fill('0'));
G.Motion.replace(2, '8'); G.Motion.replace(3, '90'); G.Motion.replace(10, '40');
G.Speed_x = '0'; G.Speed_y = '0';
drive(pen.Set_motion());
expectEq('setmotion 8: hand forward', G.Motion.item(4), '40');
expectEq('setmotion 8: sub hand cleared', G.Motion.item(7), '0');

// ---- Team invitation: パネルの開閉（Menu[113]）と人数チェック ----
// 招待なし: Menu[113] は 233（開いた位置）へ M 追随
G.Menu.replace(112, '0'); G.Menu.replace(113, '200');
G.Team.deleteAll(); pen.Mouse_touch = 'Shot';
rt.mouse.x = 0; rt.mouse.y = 0;
drive(pen.Team_invitation());
expectEq('invitation: panel eases open', G.Menu.item(113), '211');
// メンバーが5人居るチームへの招待は自動で閉じる
fill(G.Team, ['25555', 'a', 'b', 'c', 'd', 'e']);
G.Menu.replace(112, '5555'); G.Menu.replace(113, '200');
drive(pen.Team_invitation());
expectEq('invitation: full team auto-ignored', G.Menu.item(112), '0');
// 空きがある招待は Confirm ボタンにホバーで触れる
fill(G.Team, ['25555']);
G.IDs.deleteAll(); G.ID_num.deleteAll(); G.CLOUD.deleteAll();
G.IDs.add('5555'); G.ID_num.add('1');
addPlayer({ 1: '5555', 28: '1' });
G.Menu.replace(112, '5555'); G.Menu.replace(113, '200');
pen.Mouse_touch = 'Shot';
rt.mouse.x = -180; rt.mouse.y = 150;
drive(pen.Team_invitation());
expectEq('invitation: confirm hover', pen.Mouse_touch, 'Confirm invitation');
expectEq('invitation: confirm target', pen.Touch, '1');
G.Team.deleteAll(); G.CLOUD.deleteAll(); G.IDs.deleteAll(); G.ID_num.deleteAll();

// ---- Mobile: スティック判定とフリック計測 ----
fill(G.Mobile_2, [...Array(24)].map(() => '0'));
G.Mobile_2.replace(1, '0'); G.Mobile_2.replace(2, '0');
G.Mobile_2.replace(3, '300'); G.Mobile_2.replace(4, '-200');
G.Mobile_2.replace(5, '-');
pen.Mouse_touch = 'Shot'; pen.Clicking = '0';
rt.mouse.x = -39; rt.mouse.y = -5; rt.mouse.down = false;
drive(pen.Mobile());
expectEq('mobile: stick region', pen.Mouse_touch, 'Mobile stick');
expectEq('mobile: stick distance', pen.Touch, '0');
// フリック: Shot 中のマウス移動量（二乗距離 / FPS_temp）が Mobile_2[24] へ
G.Mobile_2.replace(1, '-300'); G.Mobile_2.replace(2, '-200');
G.Mobile_2.replace(3, '300'); G.Mobile_2.replace(4, '200');
G.Mobile_2.replace(21, '0'); G.Mobile_2.replace(22, '0');
pen.Mouse_touch = 'Shot';
rt.mouse.x = 30; rt.mouse.y = 40; rt.mouse.down = true;
drive(pen.Mobile());
expectEq('mobile: flick power', G.Mobile_2.item(24), '2500');
expectEq('mobile: flick anchor x', G.Mobile_2.item(21), '30');
expectEq('mobile: flick anchor y', G.Mobile_2.item(22), '40');
rt.mouse.down = false;

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
