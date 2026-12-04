// Pen/All メインループ（All）、入力処理（Button）、Bullet wall の単体テスト。
// All は 1 フレーム分の決定論的な進行、Button は Mouse_touch に対する
// 状態遷移、Bullet wall は壁/ガード判定を検証する。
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
G.FPS = '60';

// ---- Bullet wall: 壁リストにあれば即 "1" ----
G.Bullet_wall.deleteAll(); G.Bullet_wall.add('8/1');
pen.Temp1_2.replace(1, '9999');
drive(pen.Bullet_wall_2('8/1', '0'));
expectEq('bulletwall: wall hit', pen.Bullet_wall, '1');
drive(pen.Bullet_wall_2('3/3', '0'));
expectEq('bulletwall: no wall no guard', pen.Bullet_wall, '0');

// ---- Bullet wall: ギミック壁は自分の弾で My_shot に 800 番台を記録 ----
pen.Gimmick_wall.deleteAll(); pen.Gimmick_wall.add('8/1');
G.ID = '1234';
pen.Temp1_2.replace(1, '1234');
G.Shot = '0';
G.My_shot.deleteAll();
drive(pen.Bullet_wall_2('8/1', '1'));
expectEq('bulletwall: gimmick shot counter', G.Shot, '01');
expectEq('bulletwall: gimmick My_shot entry', G.My_shot.item(1), '8010100');

// ---- Bullet wall: ガードが弾を受け止め耐久が増える ----
setCloud([{ id: '1234', fields: { 24: '2' } }]);
G.Guard.deleteAll();
G.Guard.add('5/5'); G.Guard.add('A'); G.Guard.add('100');
G.Bullet_damage.deleteAll();
G.Bullet_damage.add('タイプX'); G.Bullet_damage.add('5'); G.Bullet_damage.add('0');
pen.Temp1_2.replace(1, '1234');
pen.Temp1_2.replace(2, 'タイプX');
drive(pen.Bullet_wall_2('5/5', '1'));
expectEq('bulletwall: guard blocks', pen.Bullet_wall, '1');
expectEq('bulletwall: guard durability += dmg x field24', G.Guard.item(3), '110');

// ---- Button: ロッカのカメラスクロール（押し続け） ----
rt.mouse.down = true;
G.FPS_temp = '1';
G.Menu.replace(26, '10');
pen.Mouse_touch = 'Locker camera1 right';
drive(pen.Button());
expectEq('button: locker cam right', G.Menu.item(26), '25');
pen.Mouse_touch = 'Locker camera1 left';
G.Menu.replace(26, '5');
drive(pen.Button());
expectEq('button: locker cam left clamps at 0', G.Menu.item(26), '0');
rt.mouse.down = false;

// ---- Button: クリック系ディスパッチ ----
function click(touch, t) {
  pen.Clicking = '1';
  pen.Mouse_touch = touch;
  if (t !== undefined) pen.Touch = t;
  drive(pen.Button());
  pen.Clicking = '0';
}
G.Mobile = '0';
click('Mobile on/off');
expectEq('button: mobile on', G.Mobile, '1');
click('Mobile on/off');
expectEq('button: mobile off', G.Mobile, '0');

G.Menu.replace(63, '2');
click('Chat button', '3');
expectEq('button: chat phrase queued', pen.Chat, '23');
expectEq('button: chat closes panel flag', G.Menu.item(61), '0');
click('Chat menu', '1');
expectEq('button: chat category = Touch-1', G.Menu.item(63), '0');

G.Menu.replace(96, '4');
click('Computer right');
expectEq('button: computer tab wraps', G.Menu.item(96), '0');
click('Computer left');
expectEq('button: computer tab wraps back', G.Menu.item(96), '4');

// ペット購入: ページ 0 の Pet_data は [名前, 価格, 所持, ...]
G.Pet_data.deleteAll();
['petA', '30', '0', 'x', '10', '10', '0', '0', '0', '0'].forEach(v => G.Pet_data.add(v));
G.Menu.replace(25, '0');
G.Money = '100';
click('Pet buy');
expectEq('button: pet buy pays price', G.Money, '70');
expectEq('button: pet owned flag', G.Pet_data.item(3), '1');
click('Pet set');
expectEq('button: pet set', G.Select_pet, '0');
click('Pet remove');
expectEq('button: pet removed', G.Select_pet, '-1');

// チームスキル/タイプ: Team_menu は bit0=Private, bit1=スキルON
G.Team_menu = '0';
click('Turn on team skill', '1');
expectEq('button: team skill on (free)', G.Team_menu, '2');
click('Change team type', '1');
expectEq('button: team type to private', G.Team_menu, '3');
click('Turn off team skill', '1');
expectEq('button: team skill off keeps type', G.Team_menu, '1');

// チーム参加: Touch は相手レコードの先頭位置
setCloud([{ id: '1234', fields: { 12: '2000', 28: '3' } }]);
click('Join team', '1');
expectEq('button: join sets Team_ID from field12', G.Team_ID, '2000');
expectEq('button: join sets Team_color from field28', G.Team_color, '3');
expectEq('button: join closes menu', G.Menu.item(40), '0');

// ショップのページ送り（武器店）: ページ開始位置が Menu[26]/[27] に揃う
G.Menu.replace(19, '1');
G.Menu.replace(25, '1');
G.Menu.replace(29, '7');
click('Shop page right');
expectEq('button: shop page advances', G.Menu.item(25), '2');
expectEq('button: shop page start synced', G.Menu.item(26), G.Menu.item(27));
expectEq('button: shop scroll reset', G.Menu.item(28), '0');
expectTrue('button: shop page start > 1', Number(G.Menu.item(27)) > 1);

// ---- Button: インベントリのドラッグ&ドロップ ----
G.Inventory_2.replace(1, 'ピストル');
rt.mouse.down = true;
pen.Drag_touch = '';
pen.Mouse_touch = 'Inventory weapon';
pen.Touch = '1';
drive(pen.Button());
expectEq('button: drag picks weapon', pen.Drag_x, 'ピストル');
expectEq('button: drag clears slot name', G.Inventory_2.item(1), '');
expectEq('button: drag remembers slot', pen.Drag_y, '1');
rt.mouse.down = false;
pen.Mouse_touch = 'Inventory weapon';
pen.Touch = '7';
drive(pen.Button());
expectEq('button: drop sets slot', G.Inventory_2.item(7), 'ピストル');
expectEq('button: drag state cleared', pen.Drag_touch, '');

// ---- All: 1 フレームの基本進行 ----
setCloud([{ id: '1234', fields: {} }]);
G.ID = '1234';
const frameBefore = Number(G.Frame);
drive(pen.All(true));
expectEq('all: Frame advances', Number(G.Frame), frameBefore + 1);
expectEq('all: FPS_temp at 60fps', G.FPS_temp, '0.57');
expectEq('all: Zoom_temp at zoom 100', G.Zoom_temp, '1');
expectEq('all: Menu[10] syncs X', G.Menu.item(10), G.X);
expectEq('all: Menu[11] syncs Y', G.Menu.item(11), G.Y);
expectEq('all: Clicking cleared', pen.Clicking, '0');
expectEq('all: Mouse_wheel cleared', pen.Mouse_wheel, '0');

// ---- All: Menu[115] で壁リストを再構築する ----
G.Wall___object.deleteAll();
[['8/1', '1'], ['9/2', '7'], ['10/3', '20']].forEach(([key, type]) => {
  const [x, y] = key.split('/');
  G.Wall___object.add(key); G.Wall___object.add(type);
  G.Wall___object.add(x); G.Wall___object.add(y);
  G.Wall___object.add(0); G.Wall___object.add(0); G.Wall___object.add(0);
});
G.Menu.replace(115, '1');
drive(pen.All(true));
expectEq('all: Bullet_wall rebuilt', JSON.stringify(arr(G.Bullet_wall)), JSON.stringify(['8/1', '10/3']));
expectEq('all: Player_wall rebuilt', JSON.stringify(arr(pen.Player_wall)), JSON.stringify(['8/1', '10/3']));
expectEq('all: Gimmick_wall rebuilt', JSON.stringify(arr(pen.Gimmick_wall)), JSON.stringify(['10/3']));
expectEq('all: Menu[115] consumed', G.Menu.item(115), '0');

// ---- All: 死亡タイマー中は位置がリセットされる ----
G.Menu.replace(15, '100');
G.Menu.replace(16, '0000');
G.X = '777'; G.Y = '555';
drive(pen.All(true));
expectEq('all: death timer resets X', G.X, '0');
expectEq('all: death timer resets Y', G.Y, '0');
expectEq('all: death timer closes shop UI', G.Menu.item(2), '520');

console.log(failures === 0 ? 'ALL OK' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
