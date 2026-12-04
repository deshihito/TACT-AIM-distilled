// Pen/All Draw UI の単体テスト。
// Draw UI（Chat / What's new / Shop 各面 / Team / Computer / Map pointer /
// Cheat stopper の分岐と当たり判定＝ Mouse_touch / Touch の決定）を検証する。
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
function setCloud(records) {
  // records: [{id, fields: {fieldNo: value}}] を stride 62 で CLOUD へ構築し IDs/ID_num も同期
  G.CLOUD.deleteAll(); G.IDs.deleteAll(); G.ID_num.deleteAll();
  records.forEach((rec, i) => {
    for (let f = 1; f <= 62; f++) G.CLOUD.add(rec.fields[f] !== undefined ? rec.fields[f] : '');
    G.CLOUD.replace(i * 62 + 1, rec.id);
    G.IDs.add(rec.id);
    G.ID_num.add(i * 62 + 1);
  });
}

const rt = new Runtime();
rt.username = 'unittest';
rt.enableDeterministic();
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');
drive(pen.Set_val());

// ---- ゲート: round(menu) == always_menu のとき何も描かない ----
G.Menu.replace(61, '7');
pen.Mouse_touch = 'KEEP';
drive(pen.Draw_UI('Shop', '160', '160'));
expectEq('gate: Mouse_touch untouched', pen.Mouse_touch, 'KEEP');
expectEq('gate: Menu[61] untouched', G.Menu.item(61), '7');

// ---- Chat: 行ホバーで Touch と Mouse_touch が決まる ----
G.Menu.replace(63, '-');
rt.mouse.x = -150; rt.mouse.y = 136; // パネル原点 (menu+5, 136)、1行目
drive(pen.Draw_UI('Chat', '-200', '0'));
expectEq('chat: row1 Touch', pen.Touch, '1');
expectEq('chat: category select is Chat menu', pen.Mouse_touch, 'Chat menu');
G.Menu.replace(63, '0');
pen.Mouse_touch = 'KEEP';
drive(pen.Draw_UI('Chat', '-200', '0'));
expectEq('chat: phrase select is Chat button', pen.Mouse_touch, 'Chat button');
rt.mouse.x = -180; rt.mouse.y = 100; // パネル内だが行の外
pen.Mouse_touch = 'KEEP';
drive(pen.Draw_UI('Chat', '-200', '0'));
expectEq('chat: panel body is UI', pen.Mouse_touch, 'UI');

// ---- What's new: Mobile 切替と Next のホバー ----
G.Menu.replace(50, '0');
G.Festival = '0';
rt.mouse.x = 140; rt.mouse.y = 140;
drive(pen.Draw_UI("What's new", '160', '0'));
expectEq('news: mobile toggle hover', pen.Mouse_touch, 'Mobile on/off');
rt.mouse.x = 180; rt.mouse.y = -150;
drive(pen.Draw_UI("What's new", '160', '0'));
expectEq('news: next hover', pen.Mouse_touch, 'First UI next');

// ---- Shop リスト面: 行ホバーで Shop weapon ----
G.Menu.replace(19, '1');
G.Menu.replace(25, '1');
G.Menu.replace(26, '1');
G.Menu.replace(27, '1');
G.Menu.replace(28, '0');
rt.mouse.x = 0; rt.mouse.y = 90;
pen.Mouse_touch = 'KEEP'; pen.Touch = '';
drive(pen.Draw_UI('Shop', '160', '0'));
expectEq('shop: row hover', pen.Mouse_touch, 'Shop weapon');
expectTrue('shop: Touch set', String(pen.Touch) !== '');

// ---- プレイヤープロフィール: Menu[19] が 4 文字 ID のとき ----
setCloud([
  { id: '1234', fields: { 28: '0', 62: 'Leader' } },
  { id: '5678', fields: { 28: '0', 45: '0', 62: 'Bob' } },
]);
G.ID = '1234';
G.Menu.replace(19, '5678');
G.Move_lock = '0';
drive(pen.Draw_UI('Shop', '160', '0'));
expectEq('profile: closes via Mouse_touch', pen.Mouse_touch, 'Close profile');
expectEq('profile: Move_lock on', G.Move_lock, '1');

// ---- Pet shop: Temp1 は選択ペットのオフセット ----
G.Menu.replace(19, '4');
G.Menu.replace(25, '1');
drive(pen.Draw_UI('Shop', '160', '0'));
expectEq('pet: Temp1 = page x10', pen.Temp1, '10');

// ---- Character select: ツリー面とステータス面が描ける ----
G.Menu.replace(19, '3');
G.Menu.replace(25, '1');
rt.mouse.x = 0; rt.mouse.y = 170;
drive(pen.Draw_UI('Shop', '160', '0'));
expectEq('chara tree: no hover far away', pen.Mouse_touch, 'UI');
G.Menu.replace(25, '2');
drive(pen.Draw_UI('Shop', '160', '0'));
expectEq('chara status: drawn', pen.Mouse_touch, 'UI');

// ---- Team 一覧: 既存チーム行のホバー ----
// Team は Set val では初期化されない（空）。5件組×5 で構築する
G.TEAMMODE = '0';
G.Menu.replace(40, '0');
G.Team.deleteAll();
G.Team.add('21234'); // 見出し "2"+リーダーID
G.Team.add('5678');
G.Team.add(''); G.Team.add(''); G.Team.add('');
for (let i = 0; i < 20; i++) G.Team.add('');
rt.mouse.x = 0; rt.mouse.y = 65; // menu=160 の1行目中心
drive(pen.Draw_UI('Team', '160', '0'));
expectEq('team list: About team', pen.Mouse_touch, 'About team');
expectEq('team list: Touch is leader id', pen.Touch, '1234');

// ---- Team 詳細: 自分のチームのスキル切替 ----
G.Menu.replace(40, '1234');
G.Team_menu = '1';
rt.mouse.x = 103; rt.mouse.y = 38; // スキルボタン (menu-122)
drive(pen.Draw_UI('Team', '160', '0'));
expectEq('team detail: skill off -> turn on', pen.Mouse_touch, 'Turn on team skill');
expectEq('team detail: Touch flags own team', pen.Touch, '1');
G.Team_menu = '2';
drive(pen.Draw_UI('Team', '160', '0'));
expectEq('team detail: skill on -> turn off', pen.Mouse_touch, 'Turn off team skill');

// ---- Computer: MVP 集計は field36 降順に並ぶ ----
setCloud([
  { id: '1234', fields: { 36: '5', 62: 'Alice' } },
  { id: '5678', fields: { 36: '9', 62: 'Bob' } },
]);
G.Menu.replace(96, '3');
drive(pen.Draw_UI('Computer', '160', '0'));
expectEq('computer MVP: sorted desc', JSON.stringify(arr(pen.Temp2_2)), JSON.stringify(['Bob', '9', 'Alice', '5']));

// ---- Computer: Average は field36 をそのまま集める ----
G.Menu.replace(96, '4');
G.Max_kill = '9';
drive(pen.Draw_UI('Computer', '160', '0'));
expectEq('computer average: raw values', JSON.stringify(arr(pen.Temp1_2)), JSON.stringify(['5', '9']));

// ---- Map pointer: マウス位置がスポーン座標 (Menu[3]/[4]) になる ----
pen.Player_wall.deleteAll();
rt.mouse.x = 0; rt.mouse.y = 0;
drive(pen.Draw_UI('Map pointer', '160', '0'));
expectEq('map: Menu[3] from mouse', G.Menu.item(3), '3200');
expectEq('map: Menu[4] from mouse', G.Menu.item(4), '0');
expectEq('map: plain cell is not spawn', pen.Mouse_touch, 'UI');
// ワープマス (type 7) のミニマップマーカーに重ねると Spawn area になる
G.Wall___object.add('70/0'); G.Wall___object.add('7'); G.Wall___object.add(70); G.Wall___object.add(0);
G.Wall___object.add(0); G.Wall___object.add(0); G.Wall___object.add(0);
rt.mouse.x = 41.4; rt.mouse.y = 0; // (70-64)*6.9 = 41.4
drive(pen.Draw_UI('Map pointer', '160', '0'));
expectEq('map: warp marker is Spawn area', pen.Mouse_touch, 'Spawn area');
expectTrue('map: Menu[3] follows warp x', Math.abs(Number(G.Menu.item(3)) - 3500.15) < 0.01);

// ---- Turret map pointer: 照準 Touch の符号化 ----
rt.mouse.x = 0; rt.mouse.y = 0;
drive(pen.Draw_UI('Turret map pointer', '160', '0'));
expectEq('turret map: Turreting on', pen.Turreting, '1');
expectEq('turret map: Mouse_touch', pen.Mouse_touch, 'Turret shot');
expectEq('turret map: Touch encodes target', pen.Touch, '1564500');

// ---- Cheat stopper: 中央ホバーで Player block ----
G.Menu.replace(85, '0000');
rt.mouse.x = 0; rt.mouse.y = 0;
drive(pen.Draw_UI('Cheat stopper', '160', '0'));
expectEq('cheat: center hover', pen.Mouse_touch, 'Player block');

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
