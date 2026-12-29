// TEAMMODE サブシステムの単体テスト。
// TEAMMODE_2（23 項目の共有マッチ状態）の初期化、Process players の人数集計・
// ゾーン占有・MVP 集計、Team score modify、Respawn、Result、Battle、Prepare を
// 合成クラウドデータで検証する。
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
function freshTM() {
  const rt = new Runtime();
  rt.username = 'unittest';
  rt.enableDeterministic();
  createProject(rt);
  return { rt, tm: rt.sprites.find(s => s.name === 'TEAMMODE') };
}
function spriteLists(sprite) {
  return Object.values(sprite).filter(v => v instanceof SList);
}
// script1 が作る TEAMMODE_2 の初期レイアウト（23 項目）。
// 17.1: 24 項目（色 2/5、[15]=15、[16]=80、末尾 10/15/5/10/350）
const INIT23 = ['0', '0', '0', '0', '0', '0', '', '2', '5', '3200', '0', '250', '250', '1', '15', '80', '0000', '', '', '10', '15', '5', '10', '350'];
// 59 フィールドのプレイヤーレコードを作る（1 始まりのフィールド番号で指定）。
function playerRec(fields) {
  const rec = new Array(59).fill('0');
  for (const [k, v] of Object.entries(fields)) rec[Number(k) - 1] = v;
  return rec;
}

// ---- script1 前半: TEAMMODE_2 の初期化（日付ゲートで待機する前まで） ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = ['junk'];
  G.Version_name = '17.1';
  const gen = tm.script1();
  let sawWaitUntil = false;
  for (let i = 0; i < 500 && !sawWaitUntil; i++) {
    const r = gen.next();
    if (r.done) break;
    if (r.value && typeof r.value === 'object' && 'waitUntil' in r.value) sawWaitUntil = true;
  }
  expectTrue('script1 reaches the date gate', sawWaitUntil);
  expectEq('TEAMMODE_2 layout', G.TEAMMODE_2.items.map(String).join(','), INIT23.join(','));
  expectEq('TEAMMODE stays 0 before the gate', G.TEAMMODE, '0');
  expectEq('Version_name untouched before the gate', G.Version_name, '17.1');
}

// ---- script3: 開催日以外は Respawn して終了する（期間限定イベント） ----
{
  const { tm } = freshTM();
  G.X = 5000; G.Y = 900; G.Health = 1; G.Max_health = 77;
  G.Menu.items = new Array(60).fill('x');
  drive(tm.script3());
  expectEq('X reset by Respawn', G.X, '0');
  expectEq('Health restored', G.Health, '77');
  expectEq('Menu[2] after Respawn', G.Menu.item(2), '520');
}

// ---- Join team ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = [...INIT23];
  G.ID = '9999';
  drive(tm.Join_team('R'));
  expectEq('R: Team_ID', G.Team_ID, '1000');
  expectEq('R: Team_color = item(8)', G.Team_color, '2'); // 17.1 で色が 3→2
  expectEq('R: Team_menu', G.Team_menu, '1');
  drive(tm.Join_team('B'));
  expectEq('B: Team_ID', G.Team_ID, '2000');
  expectEq('B: Team_color = item(9)', G.Team_color, '5'); // 17.1 で色が 6→5
  drive(tm.Join_team('L'));
  expectEq('L: Team_ID = own ID', G.Team_ID, '9999');
  expectEq('L: Team_color', G.Team_color, '0');
  expectEq('L: Team_menu', G.Team_menu, '0');
}

// ---- Process players: 人数集計 / ゾーン / Score_dif / MVP ----
{
  const { tm } = freshTM();
  const lists = spriteLists(tm);
  const mvpCount = lists[0]; // フィールド宣言順: MVPcount, MVP
  G.Number_of_data = 59;
  G.TEAMMODE_2.items = [...INIT23]; // item(5) = "0"（準備中 = 素の人数集計）
  G.ID = '9999'; G.Team_ID = '1000';
  G.IDs.items = ['AAAA', 'BBBB', 'CCCC'];
  G.ID_num.items = [1, 60, 119];
  const p1 = playerRec({ 1: 'AAAA', 2: '0', 3: 3200, 4: 0, 12: '1000', 59: 'A59' });
  const p2 = playerRec({ 1: 'BBBB', 2: '10', 3: 100, 4: 0, 12: '2000', 59: 'B59' });
  const p3 = playerRec({ 1: 'CCCC', 2: '0', 3: 3300, 4: 10, 12: '1000', 59: 'C59' });
  G.CLOUD.items = [...p1, ...p2, ...p3];
  G.MVPpoint.items = [];
  drive(tm.Process_players());
  expectEq('player_reload set', tm.player_reload, '1');
  expectEq('team R count', G.TEAMMODE_2.item(1), '2');
  expectEq('team B count', G.TEAMMODE_2.item(2), '1');
  // X > 400 のプレイヤーについて field 61（= 次レコードの field 2）を集計し平均。
  // P1: 次レコード P2 の field 2 = 10、P3: 範囲外 = 0 → (10 + 0) / 2 = 5。
  expectEq('Score_dif average', tm.Score_dif, '5');
  // ゾーン内（中心 3200,0 / 250x250）の P1・P3 が MVPpoint へ（集計後に消去される）。
  expectEq('MVPpoint consumed', G.MVPpoint.length, '0');
  const mvp = lists[1];
  // field 60（= 次レコードの field 1）をキーにした出現回数。
  expectEq('MVP tally by next-record name', mvp.items.map(String).join(','), 'BBBB,1,CCCC,1,,1');
  expectEq('MVPcount (own team only)', mvpCount.items.map(String).join(','), '#AAAA,1,#CCCC,1');
  expectEq('MVP display name', G.TEAMMODE_2.item(17), 'AAAA');
  expectEq('R team MVP value = field 59', G.TEAMMODE_2.item(18), 'C59');
  expectEq('B team MVP value = field 59', G.TEAMMODE_2.item(19), 'B59');
}

// ---- Team score modify: 平均スコア差で片側をもう片側へ寄せる ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = [...INIT23];
  G.TEAMMODE_2.replace(3, '100'); G.TEAMMODE_2.replace(4, '50');
  tm.Score_dif = 30.4;
  drive(tm.Team_score_modify());
  expectEq('positive dif: R = B + round(dif)', G.TEAMMODE_2.item(3), '80');
  tm.Score_dif = -20.6;
  drive(tm.Team_score_modify());
  expectEq('negative dif: B = R + |round(dif)|', G.TEAMMODE_2.item(4), '101');
  tm.Score_dif = '-';
  drive(tm.Team_score_modify());
  expectEq('sentinel "-" leaves scores', G.TEAMMODE_2.item(3), '80');
}

// ---- Result: 勝ちで Money / Tektite ドロップ、負けは何も出ない ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = [...INIT23];
  G.TEAMMODE_2.replace(3, '150'); G.TEAMMODE_2.replace(4, '50');
  G.Active_players = 3; G.Team_ID = '1000';
  G.Bullet_and_effect.items = [];
  drive(tm.Result());
  expectEq('state becomes result', G.TEAMMODE_2.item(5), '2');
  expectEq('drop entries (25*10 + 2*10)', G.Bullet_and_effect.length, '270');
  expectEq('first drop', [1, 2, 3].map(i => String(G.Bullet_and_effect.item(i))).join(','), '0000,Money,350');
  G.Team_ID = '2000';
  G.Bullet_and_effect.items = [];
  drive(tm.Result());
  expectEq('loser gets no drops', G.Bullet_and_effect.length, '0');
}

// ---- Battle: 1 ティックで状態・タイマー・ゾーン中心が進む ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = [...INIT23];
  G.Active_players = 1;
  tm.Score_dif = 100;
  tm.Phase = 5;
  const gen = tm.Battle();
  gen.next(); // 1 ティック目（yield まで）
  expectEq('state becomes battle', G.TEAMMODE_2.item(5), '1');
  // 決定論エポック（9821 日）: 分 mod 10 = 0 → 残り (8 - (0 - 2)) * 60 = 600 秒。
  expectEq('battle timer', G.TEAMMODE_2.item(7), '10:00');
  // 17.1: ゾーン中心のドリフトは if (false) で無効化され、中心は 3200 のまま。
  expectEq('zone center fixed (drift disabled in 17.1)', G.TEAMMODE_2.item(10), '3200');
  tm.Phase = 0;
  drive(gen);
  expectTrue('Battle exits when Phase < 2', true);
}

// ---- Prepare: スコアと希望チームを消し、ロビー経由で再編成する ----
{
  const { tm } = freshTM();
  G.TEAMMODE_2.items = [...INIT23];
  G.TEAMMODE_2.replace(3, '500'); G.TEAMMODE_2.replace(4, '300');
  G.TEAMMODE_2.replace(17, 'XXXX');
  G.TEAMMODE_2.replace(1, '2'); G.TEAMMODE_2.replace(2, '2');
  G.X = 0; G.ID = '9999'; G.Active_players = 4;
  drive(tm.Prepare());
  expectEq('state stays prepare', G.TEAMMODE_2.item(5), '0');
  expectEq('scores reset', [3, 4].map(i => String(G.TEAMMODE_2.item(i))).join(','), '0,0');
  expectEq('MVP name reset', G.TEAMMODE_2.item(17), '0000');
  expectTrue('assigned to a team', G.Team_ID === '1000' || G.Team_ID === '2000');
  expectEq('team menu on', G.Team_menu, '1');
}

if (failures) {
  console.error(`TEAMMODE TEST: FAIL (${failures})`);
  process.exit(1);
}
console.log('TEAMMODE TEST: PASS');
