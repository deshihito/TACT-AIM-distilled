// Pen/All 描画コア（チャンク4）の単体テスト。
// Draw players / Draw wall & object / Hit wall / Draw bullet / Draw map object を検証する。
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
function drive(gen) { let r = gen.next(); while (!r.done) r = gen.next(); }
function arr(list) { const out = []; for (let i = 1; i <= list.length; i++) out.push(list.item(i)); return out; }
function fill(list, values) { list.deleteAll(); for (const v of values) list.add(v); }
// CLOUD へ 62 フィールドのプレイヤーレコードを追加する（fields は 1 始まりの項目番号）
function addPlayer(fields) {
  const r = new Array(62).fill('0');
  r[31] = '0000000'; // 32: タレット操作文字列（なし）
  r[45] = '-1';      // 46: ペット（なし）
  r[61] = '';        // 62: 名前
  for (const k of Object.keys(fields)) r[k - 1] = fields[k];
  for (const v of r) G.CLOUD.add(v);
}
// Wall___object へ 7 フィールドのレコードを追加する
function addWall(key, type, gx, gy, f5, f6, f7) {
  for (const v of [key, type, gx, gy, f5, f6, f7]) G.Wall___object.add(v);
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

// ================= Hit wall / mod wall effect =================
// 17.1: Hit wall 前半の壁走査は mod wall effect へ移り、Draw wall & object
// 経由で呼ばれる。ここでは Draw_wall を駆動して同じ効果を検証する。
function hitWall() { drive(pen.Draw_wall___object('100', '10', '10', '2', '3', '1')); drive(pen.Hit_wall()); }
function hitWallSetup() {
  G.Wall___object.deleteAll();
  pen.Wall_position.deleteAll();
  pen.Laser_sight.deleteAll();
  G.X = '100'; G.Y = '150';
  G.Menu.replace(10, '100'); G.Menu.replace(11, '150'); // 前フレーム位置 = 現位置（末尾の移動補正を無力化）
  G.Menu.replace(14, '0');
  G.Speed_x = '0'; G.Speed_y = '0';
  G.Camera_x = '0'; G.Camera_y = '0';
}
// 固体壁の収集 + レーザーサイトの打ち切り
hitWallSetup();
addWall('2/3', '1', '2', '3', '0', '0', '0');
fill(pen.Laser_sight, ['0/0', '2/3', '3/3']);
hitWall();
expectEq('hitwall: wall position', JSON.stringify(arr(pen.Wall_position)), JSON.stringify(['2/3']));
expectEq('hitwall: laser truncated', JSON.stringify(arr(pen.Laser_sight)), JSON.stringify(['0/0']));
expectEq('hitwall: laser length', G.Laser_sight_length, 45);
expectEq('hitwall: camera x', G.All_camera_x, 100);
// 茂み
hitWallSetup();
addWall('2/3', '3', '2', '3', '0', '0', '0');
G.Bush = '0'; G.Hiding = '0';
hitWall();
expectEq('hitwall: bush', G.Bush, '1');
expectEq('hitwall: hiding', G.Hiding, '1');
expectEq('hitwall: bush not solid', pen.Wall_position.length, 0);
// トゲ: 体力 50 → 49、被弾表示。体力 1 は 1 のまま（トゲでは死なない）
hitWallSetup();
addWall('2/3', '6', '2', '3', '0', '0', '0');
G.Health = '50';
hitWall();
expectEq('hitwall: spike damage', G.Health, 49);
expectEq('hitwall: spike menu6', G.Menu.item(6), '1');
expectEq('hitwall: spike menu8', G.Menu.item(8), '1');
G.Health = '1';
hitWall();
expectEq('hitwall: spike cannot kill', G.Health, '1');
// ブースター: 向き 90 → Speed_x += sin(90)*10
hitWallSetup();
addWall('2/3', '19', '2', '3', '90', '0', '0');
hitWall();
expectEq('hitwall: booster x', G.Speed_x, 10);
expectClose('hitwall: booster y', G.Speed_y, 0);
// 泥
hitWallSetup();
addWall('2/3', '27', '2', '3', '0', '0', '0');
pen.Mud = '0';
hitWall();
expectEq('hitwall: mud', pen.Mud, '1');
// 敵陣ジェム: 近づくと負のジェムエネルギー。ギミック減衰 f6 も進む
hitWallSetup();
G.X = '3300'; G.Y = '150';
G.Menu.replace(10, '3300'); G.Menu.replace(11, '150');
G.Team_ID = '1000';
addWall('66/3', '28', '66', '3', '0', '100', '0');
G.Buff_Debuff.deleteAll();
hitWall();
expectEq('hitwall: gem debuff', G.Buff_Debuff.contains('負のジェムエネルギー'), true);
expectEq('hitwall: gimmick decay', G.Wall___object.item(6), 99);
// ギミック減衰のみ（遠方）
hitWallSetup();
G.X = '1000'; G.Y = '0';
G.Menu.replace(10, '1000'); G.Menu.replace(11, '0');
addWall('20/3', '20', '20', '3', '0', '100', '0');
hitWall();
expectEq('hitwall: decay far', G.Wall___object.item(6), 99);
expectEq('hitwall: decay far not solid', pen.Wall_position.length, 0);

// ================= Draw wall & object =================
function drawWallSetup() {
  G.Wall___object.deleteAll();
  G.Lag_cutter = '0';
}
function drawWall() { drive(pen.Draw_wall___object('100', '10', '10', '0', '0', '1')); }
// ワープ: Lag 0 のとき f5 += 5
drawWallSetup();
addWall('0/0', '7', '2', '3', '10', '0', '0');
drawWall();
expectEq('drawwall: warp f5', G.Wall___object.item(5), 15);
// スキルスポット: プレイヤーが同マスなら満タン + クールダウン 300
drawWallSetup();
addWall('2/3', '15', '2', '3', '0', '0', '0');
G.X = '100'; G.Y = '150'; G.Skill_point = '0'; G.Max_skill_point = '300';
drawWall();
expectEq('drawwall: skill point filled', G.Skill_point, '300');
expectEq('drawwall: skill spot cooldown', G.Wall___object.item(6), '299'); // 17.1: f5→f6 へ移動し、同フレームの減衰で 300→299
// ドア: プレイヤーが居なければ閉じる側へ（FPS 60: 810/60=13.5、300/60=5）
drawWallSetup();
addWall('2/3', '2', '2', '3', '0', '50', '0');
G.CLOUD.deleteAll();
drawWall();
expectEq('drawwall: door angle', G.Wall___object.item(5), 13.5);
expectEq('drawwall: door ghost', G.Wall___object.item(6), 45);
expectEq('drawwall: door size', G.Wall___object.item(7), 5);

// ================= Draw players =================
function drawPlayersSetup() {
  G.CLOUD.deleteAll();
  G.X = '0'; G.Y = '0'; G.Team_ID = '1000';
  pen.OtherCP = '0';
}
// CP 集計: 近距離の敵だけ。field59 "0" は 10000 として数える
drawPlayersSetup();
addPlayer({ 1: '2222', 3: '30', 4: '40', 12: '2000', 59: '100' });
addPlayer({ 1: '3333', 3: '60', 4: '80', 12: '2000', 59: '0' });
addPlayer({ 1: '4444', 3: '30', 4: '40', 12: '1000', 59: '500' }); // 味方は除外
addPlayer({ 1: '5555', 3: '1000', 4: '0', 12: '2000', 59: '500' }); // 遠方は除外
drive(pen.Draw_players(false));
expectEq('players: other CP', pen.OtherCP, 10100);
expectEq('players: no turret op', G.Menu.item(73), '-');
// タレット操作者: Menu[73]/[74] へ位置を出す
drawPlayersSetup();
addPlayer({ 1: '2222', 3: '500', 4: '600', 12: '2000', 45: '1' });
drive(pen.Draw_players(false));
expectEq('players: turret op x', G.Menu.item(73), '500');
expectEq('players: turret op y', G.Menu.item(74), '600');
// タレット遠隔操作: field32 "1" + 目標 (550,480) → ワールド (2500,-1000)
drawPlayersSetup();
fill(G.Turrets, new Array(30).fill('0'));
G.Turrets.replace(26, 'Cannon');
addPlayer({ 1: '2222', 3: '500', 4: '0', 12: '2000', 32: '1550480' });
drive(pen.Draw_players(false));
expectEq('players: turret timer reset', G.Turrets.item(22), '0');
expectEq('players: turret operator', G.Turrets.item(19), '2222');
expectEq('players: turret target x', G.Turrets.item(27), 2500);
expectEq('players: turret target y', G.Turrets.item(28), -1000);
expectClose('players: turret rotation', G.Turrets.item(23), Math.atan(2500 / -1000) * 180 / Math.PI + 180);
expectEq('players: turret range', G.Turrets.item(24), 180);
// 仰角は f を射程から弾道係数（-d^2/(2f^2)）へ作り替えてから解く（原作の2段計算）
const fCoef = -7250000 / (2 * 180 * 180);
expectClose('players: turret elevation', G.Turrets.item(25),
  90 - Math.atan(Math.sqrt(7250000 / (4 * fCoef * fCoef) - 1) - Math.sqrt(7250000) / (2 * fCoef)) * 180 / Math.PI);
// ブロック集計: 自分をブロックした人が 5 人で Block_num が立つ
drawPlayersSetup();
for (let i = 0; i < 5; i++) addPlayer({ 1: '600' + i, 51: '1111' });
drive(pen.Draw_players(false));
expectEq('players: block count', G.Menu.item(93), '5');
expectEq('players: block flag', G.Block_num, '1');
drawPlayersSetup();
G.Block_num = '0';
for (let i = 0; i < 4; i++) addPlayer({ 1: '600' + i, 51: '1111' });
drive(pen.Draw_players(false));
expectEq('players: block count 4', G.Menu.item(93), '4');
expectEq('players: block flag off', G.Block_num, '0');
// チーム名簿: リーダー見出し "2"+ID + メンバー枠 4 つ、の 5 件組
drawPlayersSetup();
addPlayer({ 1: '3333', 12: '3333', 28: '1' });
addPlayer({ 1: '4444', 12: '3333', 28: '1' });
addPlayer({ 1: '5555', 12: '6666', 28: '1' });
drive(pen.Draw_players(false));
expectEq('players: team roster', JSON.stringify(arr(G.Team)),
  JSON.stringify(['23333', '4444', '', '', '', '16666', '5555', '', '', '']));
// 描画あり: 最寄りの敵が First に入る（狙撃/最近接の判定は自分の X > 400 が条件）
drawPlayersSetup();
G.X = '500';
G.Menu.replace(69, '0'); // ロックオン判定を切る
G.Not_hit = '0'; G.Health = '100';
addPlayer({ 1: '2222', 3: '530', 4: '40', 5: '90', 12: '2000', 15: '0', 17: '1', 19: '50', 21: '100', 22: '150', 35: '1', 62: 'AB' });
drive(pen.Draw_players(true));
expectEq('players: first number', pen.First_number, '2222');
expectClose('players: first distance', pen.First_distance, 50);
expectEq('players: ui other CP', pen.OtherCP, 10000);

// ================= Draw map object =================
// 車両パッド（num=0）: 操作者が居なければタイマーが進み、仰角は 82 へ寄る
fill(G.Turrets, ['3200', '0', '90', '83', '0', '戦車', '0', '', '0', '0', '0', '0', '0', '0', '0',
                 '4300', '-750', '90', '83', '0', '0', '0', '-', '0', '0', '0', '0', '0', '0', '0']);
G.Menu.replace(73, '-');
G.Active_players = '5';
G.Turrets.replace(7, '10');
drive(pen.Draw_map_object('0', '0', '0'));
expectClose('mapobj: pad timer', G.Turrets.item(7), 10.133);
expectEq('mapobj: pad elevation', G.Turrets.item(4), '82');
// 砲台（num=15）アイドル: タイマー +0.25、仰角リセット、Menu[69] は 520 へ寄る
G.Menu.replace(69, '0');
drive(pen.Draw_map_object('0', '0', '15'));
expectEq('mapobj: turret timer', G.Turrets.item(22), 0.25);
expectEq('mapobj: turret elevation reset', G.Turrets.item(19), '82');
expectEq('mapobj: menu69 approach', G.Menu.item(69), 130);
// 大砲の発射: クールダウン -70 から -71 へ進み迫撃砲弾を撃つ
G.Bullet_and_effect.deleteAll();
G.Turrets.replace(19, '9999'); // 所有者 ID（発射後に 17 へ戻る）
G.Turrets.replace(21, '30');   // 仰角
G.Turrets.replace(23, '45');   // 目標回転（照準中）
G.Turrets.replace(24, '200');  // 射程
G.Turrets.replace(25, '-70');  // クールダウン
G.Turrets.replace(26, 'Cannon');
drive(pen.Draw_map_object('0', '0', '15'));
expectEq('mapobj: mortar owner', G.Bullet_and_effect.item(1), '9999');
expectEq('mapobj: mortar type', G.Bullet_and_effect.item(2), '迫撃砲弾');
expectClose('mapobj: mortar vx', G.Bullet_and_effect.item(6), 100);
expectClose('mapobj: mortar vy', G.Bullet_and_effect.item(7), Math.cos(30 * Math.PI / 180) * 100);
expectEq('mapobj: cannon reset target', G.Turrets.item(23), '-');
expectEq('mapobj: cannon reset elevation', G.Turrets.item(19), '17');

// ================= Draw bullet =================
function drawBulletSetup() {
  G.Bullet_and_effect.deleteAll();
  pen.Bullet_damage = '0'; pen.Bomb_damage = '0';
  pen.Hit_ID = '9999';
  G.Buff_effect.replace(3, '1'); G.Buff_effect.replace(4, '1'); G.Buff_effect.replace(12, '0');
  G.Not_hit = '0'; G.Special_weapon = '0'; G.SURVIVAL = '0';
  G.Shield = '0'; G.Health_timer = '0'; G.Skill_point = '0'; G.Bush_buff = '0';
  G.Combat_data.deleteAll();
  pen.OtherCP = '0'; pen.CP_freq = '0';
  G.Menu.replace(15, '0');
}
function drawBullet() { drive(pen.Draw_bullet('100', false)); }
// ダメージ決済: 30 + 10、バフ係数 1 → 体力 150 → 110
// ※スキルポイントの増分は原作のクセで「攻撃者のキャラ名を数値化した 0 − 被弾後体力」が
//   基礎になる（a > 5 の分岐で b がキャラ名に上書きされる）ため 110/4 = 27.5 になる
drawBulletSetup();
G.Health = '150'; G.Max_health = '150';
fill(G.IDs, ['9999']); fill(G.ID_num, ['1']);
G.CLOUD.deleteAll();
addPlayer({ 1: '9999', 15: '0' }); // 攻撃者レコード（キャラは Character_2[1] = "Cat"）
pen.Bullet_damage = '30'; pen.Bomb_damage = '10';
drawBullet();
expectEq('bullet: health after damage', G.Health, 110);
expectEq('bullet: menu44 hit flag', G.Menu.item(44), '1');
expectEq('bullet: menu6 damage flash', G.Menu.item(6), '1');
expectEq('bullet: menu8 amount', G.Menu.item(8), '40');
expectEq('bullet: skill point gain', G.Skill_point, 27.5);
expectEq('bullet: combat record type', G.Combat_data.item(1), 'Damage');
expectEq('bullet: combat record amount', G.Combat_data.item(4), 40);
expectEq('bullet: damage consumed', pen.Bullet_damage, '0');
// シールド吸収: 体力は減らず、シールドとタイマーだけ動く
// 16.9 で決済冒頭に Shield 上限クランプ（Max_health/4 = 37.5）が入ったため、
// 吸収前の 50 は 37.5 へ切り下げられ、30 吸収後は 7.5 になる（16.8 では 20）
drawBulletSetup();
G.Health = '100'; G.Max_health = '150'; G.Shield = '50';
pen.Bullet_damage = '30';
drawBullet();
expectEq('bullet: shield absorbs', G.Shield, 7.5);
expectEq('bullet: shield keeps health', G.Health, '100');
expectEq('bullet: shield timer quirk', G.Health_timer, '450');
// 死亡: My_hit へ記録し Menu[15]=150、Death レコード
drawBulletSetup();
G.Health = '10'; G.Max_health = '150';
pen.Bullet_damage = '50';
G.My_hit.deleteAll();
drawBullet();
expectEq('bullet: death health', G.Health, '0');
expectEq('bullet: death myhit', G.My_hit.item(1), '999935000');
expectEq('bullet: death menu15', G.Menu.item(15), '150');
expectEq('bullet: death menu16', G.Menu.item(16), '9999');
expectEq('bullet: death record', G.Combat_data.item(1), 'Death');
// ダミーモード: Dummy_damage へ加算し "Damage val" レコードを出す
drawBulletSetup();
G.Not_hit = '1'; G.X = '1000';
pen.Dummy_X = '-550'; pen.Dummy_Y = '400';
pen.DPS_counter = '0'; G.Dummy_damage = '0';
pen.Bullet_damage = '30';
drawBullet();
expectEq('bullet: dummy damage', G.Dummy_damage, 30);
expectEq('bullet: dummy dps', pen.DPS_counter, 30);
expectEq('bullet: damage val type', G.Bullet_and_effect.item(2), 'Damage val');
expectEq('bullet: damage val amount', G.Bullet_and_effect.item(6), 30);
expectEq('bullet: damage val size', G.Bullet_and_effect.item(7), 73);
expectEq('bullet: damage val kind', G.Bullet_and_effect.item(10), '0');
// 解釈系の統合: "Delete" 命令が実行されると弾は自分を削除予約し、末尾処理で消える
drawBulletSetup();
G.X = '1000';
fill(pen.Bullet_name, ['テスト弾']);
fill(pen.Bullet, [0]);
fill(G.Bullet_list, ['Delete', '-', '0', '0', '0', '0', '0', '']);
pen.IF = '1';
G.Bullet_and_effect.add('0000'); G.Bullet_and_effect.add('テスト弾');
G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('90');
for (let i = 0; i < 5; i++) G.Bullet_and_effect.add('0');
drawBullet();
expectEq('bullet: interpreter ran (self delete)', G.Bullet_and_effect.length, 0);
expectEq('bullet: interpreter IF reset', pen.IF, '0');
// 他人の弾（IDs に居ない）は処理しない
drawBulletSetup();
G.X = '1000';
G.IDs.deleteAll(); G.ID_num.deleteAll();
G.Bullet_and_effect.add('8888'); G.Bullet_and_effect.add('テスト弾');
G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('90');
for (let i = 0; i < 5; i++) G.Bullet_and_effect.add('0');
drawBullet();
expectEq('bullet: foreign bullet skipped', G.Bullet_and_effect.length, 10);
expectEq('bullet: foreign bullet no reservation', pen.Delete_bullet.length, 0);
// 画面外（|x| > 5000）の弾は解釈しない（"Guard" の走査だけ行う原作の形）
drawBulletSetup();
G.X = '1000';
fill(G.IDs, ['1111']); fill(G.ID_num, ['1']);
G.Bullet_and_effect.add('1111'); G.Bullet_and_effect.add('テスト弾');
G.Bullet_and_effect.add('6000'); G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('90');
for (let i = 0; i < 5; i++) G.Bullet_and_effect.add('0');
drawBullet();
expectEq('bullet: orphan not interpreted', G.Bullet_and_effect.length, 10);
expectEq('bullet: orphan no reservation', pen.Delete_bullet.length, 0);
// Delete bullet の予約は末尾から処理され、リストは空になる
drawBulletSetup();
G.X = '1000';
fill(G.Bullet_list, ['IF END', '']);
for (let r = 0; r < 2; r++) {
  G.Bullet_and_effect.add('0000'); G.Bullet_and_effect.add('テスト弾');
  G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('0'); G.Bullet_and_effect.add('90');
  for (let i = 0; i < 5; i++) G.Bullet_and_effect.add('0');
}
fill(pen.Delete_bullet, ['10']);
drawBullet();
expectEq('bullet: delete bullet applied', G.Bullet_and_effect.length, 10);
expectEq('bullet: delete bullet cleared', pen.Delete_bullet.length, 0);

console.log(failures === 0 ? '\nALL OK' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
