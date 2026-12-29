// 起動回帰テスト（Phase 2 の比較検証の土台）
//
// DOM スタブ上で生成プロジェクトを起動し、決め打ちの入力列（マウス移動）を与えながら
// 15,000 フレーム回す。原作の無操作検出（マウス無移動で stop all）を避けるため
// マウスは定期的に動かす。同一入力 → 同一状態ダイジェストになることを確認し、
// 将来オラクル（TurboWarp 上の原作）へ同じ入力列を流してダイジェスト比較するための
// 再現可能な土台にする。
//
// 実行: npm run build ののち `node tests/boot.test.mjs`（npm test でも可）

// ---- 最小 DOM スタブ ----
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

const base = new URL('../dist/src/', import.meta.url).pathname;
const { Runtime } = await import(base + 'runtime/runtime.js');
const { createProject } = await import(base + 'generated/project.js');
const { G } = await import(base + 'generated/globals.js');
const { SList } = await import(base + 'runtime/list.js');

const rt = new Runtime();
rt.username = 'boottest';
rt.enableDeterministic(); // 仮想時計＋シード付き RNG: 同一入力列 → 同一ダイジェスト
createProject(rt);
const pen = rt.sprites.find(s => s.name === 'Pen/All');

let penLines = 0, stamps = 0, stopAllCalls = 0;
const pl = rt.penLayer;
const od = pl.drawLine.bind(pl); pl.drawLine = (...a) => { penLines++; return od(...a); };
const os = pl.stampImage.bind(pl); pl.stampImage = (...a) => { stamps++; return os(...a); };
const origStop = rt.stopAll.bind(rt);
rt.stopAll = () => { stopAllCalls++; origStop(); };
let allEntered = 0;
const origAll = pen.All;
pen.All = function (...args) { allEntered++; const inner = origAll.apply(this, args); return (function* () { yield* inner; })(); };

function digest() {
  const parts = [];
  for (const key of Object.keys(G).sort()) {
    const v = G[key];
    if (v instanceof SList) parts.push(`${key}=[${v.items.length}:${v.items.slice(0, 3).join(',')}]`);
    else if (typeof v !== 'function') parts.push(`${key}=${String(v)}`);
  }
  const s = parts.join('|');
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
}

rt.greenFlag();
const FRAMES = 15000;
const digests = {};
let errors = 0;
for (let f = 0; f < FRAMES; f++) {
  // 決め打ち入力列: 90 フレームごとにマウスを往復させる（無操作検出の回避）
  if (f % 90 === 0) {
    const phase = (f / 90) % 2 === 0;
    rt.mouse.x = phase ? -50 : 50;
    rt.mouse.y = phase ? -30 : 30;
  }
  try { rt.stepThreads(); } catch (e) { errors++; if (errors <= 3) console.error('frame', f, e); }
  if (f === 9000 || f === 12000 || f === 14999) digests[f] = digest();
}

const alive = rt.activeThreadCount;
console.log(`frames=${FRAMES} errors=${errors} threads=${alive} All=${allEntered} penLines=${penLines} stamps=${stamps} stopAll=${stopAllCalls}`);
console.log('digests:', JSON.stringify(digests));

const failures = [];
if (errors !== 0) failures.push(`script errors: ${errors}`);
if (allEntered === 0) failures.push('main loop (All) never entered');
if (penLines === 0) failures.push('no pen drawing');
if (stopAllCalls !== 0) failures.push(`unexpected stopAll: ${stopAllCalls}`);
if (alive === 0) failures.push('all threads finished before the end');
// 決定論ダイジェストの固定値。蒸留で挙動が変わったらここが落ちる。
// 意図的な挙動変更のときだけ、オラクル比較のうえで値を更新すること。
// 履歴: 2026-11-21 repeat 回数を「開始時に1回評価」へ修正（Scratch 意味論）したため更新。
//       本体でリストを縮めるループが原作通りの回数だけ回るようになり、描画回数が増えた。
//       2026-11-21 compare の空文字列規則を scratch-vm 通りに修正（"" と "0" は不等）したため更新。
//       従来は "0" フィールドでパースが止まり、マップ等のデータ読み込みが途中で切れていた。
//       2026-11-21 スケジューラを scratch-vm Sequencer の意味論へ修正したため更新。
//       旧実装は全 yield をフレーム境界にしており、非 warp 反復1回＝1フレームで、
//       起動時の走査ループ（約7,800回）だけで約7,800フレームかかっていた。
//       TurboWarp 実測（スマホで起動約10秒）と比較して誤りと判断し、ソフト yield の
//       同一フレーム再開＋描画要求でのフレーム終了に変更。All 初回到達は frame 26、
//       All は 15,000 フレームで 14,974 回（約1回/フレーム）になった。
//       2026-11-22 フェス日判定（Title script6）をユーザー指示で無効化したため更新。
//       決定論エポック（2026-11-21）は原作では Festival="1" になる日で、無効化により
//       Festival は初期値 0 のままになり、タイトル描画経路が通常モードに変わった。
//       原作との意図的な乖離（戻す場合は script6 の return を外す）。
//       2026-11-22 フェスアクセス表示をユーザー指示で丸ごと削除したため更新。
//       リスト「osamepurinフェス開催中！」を globals から削除したことで G のキーが
//       減りハッシュ入力が変わったのみ。Title script1 の表示分岐も削除。
//       penLines/stamps は不変で、ゲーム挙動への影響なし。
//       2026-11-24 原作 16.9 へ更新したため再基準化。
//       新旧 G 状態（frame 14999 のダイジェスト入力）を項目別に全比較し、差分は
//       次の3点だけであることを確認済み: (1) Bullet_list 初期値 6,123→6,203 件
//       （先頭レコードの命令が Step→Draw bullet へ変更を含む）、(2) Blocked_player
//       先頭のクラウド由来 ID 文字列（CLOUD 初期スナップショットの差）、
//       (3) Version_name "v16.8"→"v16.9"。penLines 5,308,362 / stamps 1,935,089 /
//       All 14,974 / threads 34 は 16.8 基準値と完全一致（描画挙動は不変）。
//       純生成版（蒸留フックなし）の 16.9 起動は Festival 有効の原作挙動になるため
//       値が異なるが、それは従来どおり蒸留側の意図的乖離によるもの。
//       2026-12-29 原作 17.1 へ更新したため再基準化。
//       新旧 G 状態（frame 14999）を項目別に全比較し、差分は 150 キー中 14 キーだけ
//       であることを確認済み: ID 割当の変更（9348→3489、UF スロット割当とクラウド
//       初期スナップショット差に伴う ID/IDs/My_IDs/Team_ID/CLOUD/DATA/Cloud_data/
//       Blocked_player）、Buff 1,580→1,620 件、Bullet_list 6,203→6,198 件、
//       TEAMMODE_2 23→24 件、Version 5→0、Version_name "v16.9"→"v17.1"、
//       プレイヤー位置予測機能 0→100。penLines 5,308,362→5,308,368（+6）、
//       stamps 1,935,089→1,287,625（-647,464、テキスト/コスチュームキャッシュと
//       Draw text image による描画経路変更）、All 14,974 / threads 34 / errors 0 は不変。
//       純生成版（蒸留なし）の 17.1 起動とダイジェスト・カウンタ・G 全項目が完全一致
//       することも確認済み（決定論エポックでは新フェス窓 9857 日目に当たらず、
//       フェス無効化の意図的乖離はこの基準では現れない）。
const EXPECTED_DIGESTS = { 9000: 'c3d4abba', 12000: 'd5b6482a', 14999: 'd46d3f2e' };
for (const [frame, expected] of Object.entries(EXPECTED_DIGESTS)) {
  if (digests[frame] !== expected) {
    failures.push(`digest mismatch at frame ${frame}: got ${digests[frame]}, expected ${expected}`);
  }
}
if (failures.length) {
  console.error('BOOT TEST: FAIL —', failures.join('; '));
  process.exit(1);
}
console.log('BOOT TEST: PASS');
