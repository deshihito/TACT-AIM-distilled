// Pen/All クラウド・同期サブシステムの単体テスト。
// Pick up data / Pick up user name（カーソル共有デコーダ）、Find player、
// Add player movement、Static data、Create user ID、Load cloud data
// （クラウドレコードのデコードと CLOUD へのマージ）、Cloud（同期と
// ハウスキーピング）を合成クラウド文字列で検証する。
// 蒸留（generated → distilled 置換）の前後で同じ期待値が通ることが置換の等価条件。
//
// クラウドレコードのワイヤ形式（"=" 始まりの数字文字列、デコード順）:
//   ID(4) seq(5) version(1) X(4,+5000) Y(4,+5000) motion(3×7,+500)
//   Team_ID(4) f13(4,+1000) shots(7×9) f15(2) f16(1) f17(3,-100) f18(1)
//   f19(2,+1) hits(9×6) f21(4,-2000) f22(4,-2000) f23(2,×Buff10)
//   f24(3,(-100)/100) f25-29(1×5) f30(3,-100) f31(4) f32(7) f33(1)
//   chat(2) skillType(2) skillVal(4) f44(1) f45(1) f47-49(3×3,-500)
//   f50(3,-100) f52(1) f53(1) f54(2,-50) f55(2,-50) f56(4) f61(3,-550)
//   name(名前コード 5 文字)
// デコード結果 Pickupped は 62 項目で、レコードも 62 フィールド構成
// （G.Cloud_memo のフィールド名一覧と一致: 59=Combat Power, 60=MVP rec,
// 61=Team score dif, 62=User name）。G.Number_of_data は起動時に Set val が
// Cloud_memo の長さ 62 に設定する（globals の初期値 59 は起動前の仮値）。
// 新規プレイヤーは項目 1..61 + パックした名前（62 番）で追加される。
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

function resetAll() {
  G.CLOUD.deleteAll(); G.IDs.deleteAll(); G.ID_num.deleteAll();
  G.CSPID.deleteAll(); G.Blocked_player.deleteAll();
  G.DATA.deleteAll(); for (let i = 0; i < 10; i++) G.DATA.add('');
  G.Buff_effect.deleteAll(); for (let i = 0; i < 10; i++) G.Buff_effect.add('1');
  G.Buff_effect.replace(10, '3');
  G.Motion.deleteAll(); for (let i = 0; i < 10; i++) G.Motion.add('0');
  G.ID = '5555'; G.X = '0'; G.Y = '0'; G.Frame = '1'; G.FPS_temp = 0.57;
  G.Number_of_data = '62'; // 起動時に Set val が Cloud_memo の長さへ設定する値
  G.Combat_data.deleteAll(); G.Bullet_and_effect.deleteAll();
  G.Skill_point = '0'; pen.Match_damage = '0';
  pen.Cloud_check.deleteAll(); pen.Pickupped.deleteAll();
  pen.Player_movement.deleteAll(); pen.Players_shot.deleteAll(); pen.Players_hit.deleteAll();
  pen.Temp1_2.deleteAll(); pen.Team_chat.deleteAll(); pen.Skill_counter.deleteAll(); pen.Screen_effect.deleteAll();
  for (let i = 1; i <= 10; i++) G.cloudSet('☁ CLOUD' + i, '');
}

// ---- Pick up data: 共有カーソル b から lange 文字読み、結果は c ----
resetAll();
pen.b = '2';
drive(pen.Pick_up_fixed_4__b_c('=123456')); // 17.1: Pick up data は固定長版へ分割
expectEq('pickup: first read', pen.c, '1234');
expectEq('pickup: cursor advanced', pen.b, '6');
drive(pen.Pick_up_fixed_2__b_c('=123456'));
expectEq('pickup: continuation', pen.c, '56');
expectEq('pickup: cursor at end', pen.b, '8');

// ---- Pick up user name: 2桁コード×2 + 末尾1文字、"00" は "=" ----
resetAll();
const fontNum = (ch) => pen.costumes.findIndex(c => c.name === 'Font ' + ch) + 1;
const codeA = String(fontNum('A') + 10);
const codeB = String(fontNum('B') + 10);
drive(pen.Pick_up_user_name__b_c('0', codeA + codeB + 'Z'));
expectEq('username: decoded ABZ', pen.c, 'ABZ');
drive(pen.Pick_up_user_name__b_c('0', '00' + codeB + 'Z'));
expectEq('username: 00 is =', pen.c, '=BZ');
pen.b = '5';
drive(pen.Pick_up_user_name__b_c('b', '####' + codeA + codeB + 'Z'));
expectEq('username: continue from b', pen.c, 'ABZ');
expectEq('username: cursor after', pen.b, '8');

// ---- Create user ID: ユーザー名（最大20文字）を 2桁コード化した 40 桁。
// 足りない文字数は "00" で埋める（埋め草の回数は文字数基準） ----
resetAll();
rt.username = 'AB';
drive(pen.Create_user_ID());
expectEq('userID: encoded', G.User_ID, codeA + codeB + '00'.repeat(18));
expectEq('userID: length 40', String(G.User_ID).length, '40');
rt.username = 'unittest';

// ---- Find player [a]: レコード先頭オフセット（0始まり）か -1 ----
resetAll();
for (let i = 0; i < 124; i++) G.CLOUD.add('0');
G.CLOUD.replace(1, '1111'); G.CLOUD.replace(63, '2222');
pen.Pickupped.add('2222');
drive(pen.Find_player__a());
expectEq('find: second record offset', pen.a, '62');
pen.Pickupped.replace(1, '9999');
drive(pen.Find_player__a());
expectEq('find: missing is -1', pen.a, '-1');

// ---- Add player movement: [ID, a, b, c]、既存 ID は 4 項目目だけ差し替え ----
resetAll();
pen.a = '0'; pen.b = '3'; pen.c = 1100;
drive(pen.Add_player_movement('@3'));
expectEq('movement: new record', JSON.stringify(arr(pen.Player_movement)), JSON.stringify(['@3', '0', '3', 1100]));
pen.c = 1200;
drive(pen.Add_player_movement('@3'));
expectEq('movement: target replaced', JSON.stringify(arr(pen.Player_movement)), JSON.stringify(['@3', '0', '3', 1200]));

// ---- Static data: Temp1_2 の先頭を Pickupped へ（修飾子つき） ----
resetAll();
pen.Temp1_2.add('5'); pen.Temp1_2.add('-'); pen.Temp1_2.add('7');
drive(pen.Static_data('-1'));
expectEq('static: modified pop', JSON.stringify(arr(pen.Pickupped)), JSON.stringify([4]));
drive(pen.Static_data('0'));
expectEq('static: dash verbatim', JSON.stringify(arr(pen.Pickupped)), JSON.stringify([4, '-']));
drive(pen.Static_data(''));
expectEq('static: plain pop', JSON.stringify(arr(pen.Pickupped)), JSON.stringify([4, '-', '7']));
expectEq('static: queue drained', pen.Temp1_2.length, '0');

// ---- Load cloud data: 合成レコードのデコードと新規追加 ----
function buildRecord(over = {}) {
  const seg = {
    id: '1234', seq: '10000', ver: '0', // 17.1: Version 初期値 5→0
    x: '6000', y: '4000',
    motion: ['600', '400', '500', '500', '500', '500', '500'],
    team: '1234', f13: '2000',
    shots: Array(9).fill('0000000'),
    f15: '20', f16: '3', f17: '250', f18: '2', f19: '09',
    hits: Array(6).fill('000000000'),
    f21: '5000', f22: '6000', f23: '07', f24: '350',
    f25_29: ['1', '2', '3', '4', '5'],
    f30: '200', f31: '1234', f32: '7654321', f33: '9',
    chat: '00', skillType: '21', skillVal: '0000',
    f44: '6', f45: '7',
    f47_49: ['600', '700', '800'], f50: '150',
    f52: '8', f53: '9', f54: '60', f55: '70', f56: '9999',
    f61: '600', name: '0000Z',
    ...over,
  };
  return seg.id + seg.seq + seg.ver + seg.x + seg.y + seg.motion.join('') +
    seg.team + seg.f13 + seg.shots.join('') +
    seg.f15 + seg.f16 + seg.f17 + seg.f18 + seg.f19 + seg.hits.join('') +
    seg.f21 + seg.f22 + seg.f23 + seg.f24 + seg.f25_29.join('') +
    seg.f30 + seg.f31 + seg.f32 + seg.f33 +
    seg.chat + seg.skillType + seg.skillVal +
    seg.f44 + seg.f45 + seg.f47_49.join('') + seg.f50 +
    seg.f52 + seg.f53 + seg.f54 + seg.f55 + seg.f56 +
    seg.f61 + seg.name;
}

resetAll();
drive(pen.Load_cloud_data('1', '=' + buildRecord()));
expectEq('load: Pickupped is 62 items', pen.Pickupped.length, '62');
expectEq('load: [1] id', pen.Pickupped.item(1), '1234');
expectEq('load: [3] X -5000', pen.Pickupped.item(3), '1000');
expectEq('load: [4] Y -5000', pen.Pickupped.item(4), '-1000');
expectEq('load: [5] motion -500', pen.Pickupped.item(5), '100');
expectEq('load: [13] -1000', pen.Pickupped.item(13), '1000');
expectEq('load: [15] (v-10)*15', pen.Pickupped.item(15), '150');
expectEq('load: [21] -2000', pen.Pickupped.item(21), '3000');
expectEq('load: [23] x Buff[10]', pen.Pickupped.item(23), '21');
expectEq('load: [24] (-100)/100', pen.Pickupped.item(24), '2.5');
expectEq('load: [51] static slot', pen.Pickupped.item(51), '0000');
expectEq('load: [61] -550', pen.Pickupped.item(61), '50');
expectEq('load: [62] name decoded', pen.Pickupped.item(62), '==Z');
expectEq('load: CLOUD is one record', G.CLOUD.length, '62');
expectEq('load: CLOUD f1', G.CLOUD.item(1), '1234');
expectEq('load: CLOUD f59 verbatim', G.CLOUD.item(59), '-');
expectEq('load: CLOUD f60 dash', G.CLOUD.item(60), '-');
expectEq('load: CLOUD f61', G.CLOUD.item(61), '50');
expectEq('load: CLOUD f62 packed name', G.CLOUD.item(62), '==!!!!!!!!!!!!!!!!!!');
expectEq('load: Cloud_check added', JSON.stringify(arr(pen.Cloud_check)), JSON.stringify(['0']));
expectEq('load: no blocked entry', G.Blocked_player.length, '0');

// 同じデータは DATA 一致で即 return（再処理しない）
const snap1 = JSON.stringify(arr(G.CLOUD));
drive(pen.Load_cloud_data('1', '=' + buildRecord()));
expectEq('load: unchanged data is no-op', JSON.stringify(arr(G.CLOUD)), snap1);

// バージョン不一致は ID と seq だけ読んで打ち切り
drive(pen.Load_cloud_data('1', '=' + buildRecord({ seq: '10001', ver: '4' })));
expectEq('load: version gate keeps CLOUD', JSON.stringify(arr(G.CLOUD)), snap1);
expectEq('load: version gate stops early', pen.Pickupped.length, '2');

// ---- マージ経路: 補間キュー / スナップ / 自レコード内フィールド ----
drive(pen.Load_cloud_data('2', '=' + buildRecord({ id: '7777', team: '7777', f31: '7777' })));
expectEq('merge: second record appended', G.CLOUD.length, '124');
G.IDs.deleteAll(); G.IDs.add('1234'); G.IDs.add('7777');
G.ID_num.deleteAll(); G.ID_num.add('1'); G.ID_num.add('63');
drive(pen.Load_cloud_data('1', '=' + buildRecord({ seq: '10001', x: '6100', y: '4600' })));
expectEq('merge: X queued, not replaced', G.CLOUD.item(3), '1000');
expectEq('merge: Y snapped over 500', G.CLOUD.item(4), '-400');
const mv = arr(pen.Player_movement);
expectEq('merge: 8 movement records', mv.length, '32');
expectEq('merge: @3 target', JSON.stringify(mv.slice(0, 4)), JSON.stringify(['@3', '0', 3, 1100]));
expectEq('merge: own f60 from queue', G.CLOUD.item(60), '-');
expectEq('merge: own f61 updated', G.CLOUD.item(61), '50');
// 名前マージは c=0 で letter 0（""）を読むため先頭ペアがずれて "==" が増える（原作のクセ）
expectEq('merge: packed name rebuilt', G.CLOUD.item(62), '====!!!!!!!!!!!!!!!!');
expectEq('merge: next rec f2 intact', G.CLOUD.item(64), '10000');
expectEq('merge: next rec f3 intact', G.CLOUD.item(65), '1000');

// 古い seq は IDY チェックで棄却
const snap2 = JSON.stringify(arr(G.CLOUD));
drive(pen.Load_cloud_data('1', '=' + buildRecord({ seq: '10001', x: '6200' })));
expectEq('merge: stale seq rejected', JSON.stringify(arr(G.CLOUD)), snap2);

// ---- 被弾イベント（hits）の処理: ダメージとキル ----
resetAll();
for (let i = 0; i < 120; i++) G.Menu.add('0');
G.Menu.replace(67, '1');
G.ID = '5555'; G.X = '1000'; G.Y = '-1000'; G.Lag_cutter = '0';
// 被弾文字列 9 文字: [被弾者 ID(4)][ダメージ+300(3)][種別(2): "00"=キル]
const hitDmg = '5555' + '350' + '01';
drive(pen.Load_cloud_data('1', '=' + buildRecord({
  f15: '10',
  hits: [hitDmg, '000000000', '000000000', '000000000', '000000000', '000000000'],
})));
expectEq('hit dmg: Match_damage', pen.Match_damage, '50');
expectEq('hit dmg: Menu[99] flag', G.Menu.item(99), '1');
expectEq('hit dmg: skill point (50/10)*Buff5', G.Skill_point, '5');
const beDmg = arr(G.Bullet_and_effect);
expectEq('hit dmg: Damage val effect', beDmg[beDmg.length - 9], 'Damage val');
expectEq('hit dmg: effect amount', beDmg[beDmg.length - 5], '50');
expectEq('hit dmg: effect size 70+e/10', beDmg[beDmg.length - 4], '75');
expectEq('hit dmg: combat data type', arr(G.Combat_data).slice(-7)[0], 'Hit');
expectEq('hit dmg: registered once', pen.Players_hit.length, '2');

resetAll();
for (let i = 0; i < 120; i++) G.Menu.add('0');
G.Menu.replace(67, '1');
G.ID = '5555'; G.X = '1000'; G.Y = '-1000'; G.Lag_cutter = '0';
G.Health = '50'; G.Max_health = '100'; G.Kill_counter = '0'; G.Max_kill = '0';
const hitKill = '5555' + '350' + '00';
drive(pen.Load_cloud_data('1', '=' + buildRecord({
  f15: '10',
  hits: [hitKill, '000000000', '000000000', '000000000', '000000000', '000000000'],
})));
expectEq('hit kill: Kill_counter', G.Kill_counter, '1');
expectEq('hit kill: heal +10', G.Health, '60');
expectEq('hit kill: Match_damage', pen.Match_damage, '50');
expectEq('hit kill: skill point 10*Buff5', G.Skill_point, '10');
expectEq('hit kill: combat data type', arr(G.Combat_data).slice(-7)[0], 'Kill');
expectTrue('hit kill: My kill effect', arr(G.Bullet_and_effect).includes('My kill'));
expectEq('hit kill: screen effect', JSON.stringify(arr(pen.Screen_effect).slice(-10)),
  JSON.stringify(['0000', 'Kill message', '0', '0', '90', '', '-315', '-85', '0', '0']));

// ---- Cloud(): ハウスキーピング ----
resetAll();
G.DATA.deleteAll(); for (let i = 0; i < 10; i++) G.DATA.add('=');
for (let i = 0; i < 62; i++) G.CLOUD.add('0');
G.CLOUD.replace(1, '1234'); G.CLOUD.replace(5, '100');
G.ID = '1234'; G.X = '111'; G.Y = '222';
pen.Cloud_check.add('10');
pen.Players_shot.add('shotX'); pen.Players_shot.add('149.9');
pen.Player_movement.add('@5'); pen.Player_movement.add('0'); pen.Player_movement.add('5'); pen.Player_movement.add('101');
drive(pen.Cloud('0'));
expectEq('cloud: IDs rebuilt', JSON.stringify(arr(G.IDs)), JSON.stringify(['1234']));
expectEq('cloud: Active_players', G.Active_players, '1');
expectEq('cloud: own X written', G.CLOUD.item(3), '111');
expectEq('cloud: own Y written', G.CLOUD.item(4), '222');
expectEq('cloud: movement consumed', pen.Player_movement.length, '0');
expectEq('cloud: snapped then eased f5', G.CLOUD.item(5), String(101 + ((0 - 101) / 2.6) * 0.57));
expectEq('cloud: shot aged out', pen.Players_shot.length, '0');
expectEq('cloud: check aged', pen.Cloud_check.item(1), '10.57');

// ワイプ: check が 90 を超えたらレコード消去（自分の記録が無い前提の書き込みクセも含む）
pen.Cloud_check.replace(1, '89.9');
drive(pen.Cloud('0'));
expectEq('wipe: name cleared', G.CLOUD.item(1), '');
expectEq('wipe: check cleared', pen.Cloud_check.item(1), '');
expectEq('wipe: Active_players 0', G.Active_players, '0');
expectEq('wipe: X lands on field 2', G.CLOUD.item(2), '111');
expectEq('wipe: Y lands on field 3', G.CLOUD.item(3), '222');

// セーブ: ID が 4 文字のときだけ、10 本のうちランダムな 1 本へ書く
resetAll();
G.DATA.deleteAll(); for (let i = 0; i < 10; i++) G.DATA.add('=');
for (let i = 0; i < 62; i++) G.CLOUD.add('0');
G.CLOUD.replace(1, '1234');
G.ID = '1234'; G.Cloud_data = 'SAVEDATA';
pen.Cloud_check.add('0');
drive(pen.Cloud('1'));
let saved = 0;
for (let i = 1; i <= 10; i++) if (G.cloudLocal.get('☁ CLOUD' + i) === 'SAVEDATA') saved++;
expectEq('save: exactly one var written', saved, '1');

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
