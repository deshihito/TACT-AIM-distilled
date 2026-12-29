// Scratch 意味論ランタイム: スケジューラ（generator ベースのスレッド）、
// スプライト、入力、サウンド、クラウド変数。
//
// スレッドモデル（scratch-vm 相当）:
// - 各スクリプト/手順は generator 関数になる
// - 非 warp のループ境界では `yield` して次フレームへ回す
// - warp 手順内ではループ境界で yield しない（画面更新なしで最後まで走る）
// - wait 系は YieldCmd を返してスケジューラが再開条件を見る
import { SVal, toNumber, toString, setRngSource } from "./cast.js";
import { PenLayer, PenState, defaultPenState, setPenColorToColor, setPenParam, changePenParam } from "./pen.js";

export type YieldCmd =
  | undefined
  | { waitSeconds: number }
  | { waitUntil: () => boolean };

/** Scratch の画像効果（color / brightness）をピクセル単位で再現する。
 *  本作のフォントコスチュームは真っ赤 (#ff0000) で、ゲームは color 効果（色相回転）と
 *  brightness 効果（白/黒への加算シフト）で文字色を作る。CSS filter の brightness()
 *  は乗算なので赤を白くできず、スタンプに至っては効果未適用だったため、全ての文字が
 *  赤いまま表示されていた（2026-11-22、ユーザーのスクショ比較で判明）。
 *  Scratch (scratch-render) のシェーダと同じ計算: color = HSV 色相を (値/200) 回転、
 *  brightness = RGB に (値/100)*255 を加算。結果は (画像, 効果値) でキャッシュする。 */
const _tintCache = new WeakMap<object, Map<string, HTMLCanvasElement>>();
export function scratchTintedImage(img: HTMLImageElement, colorEff: number, brightnessEff: number): CanvasImageSource {
  const colorQ = ((Math.round(colorEff) % 200) + 200) % 200;
  const brightQ = Math.max(-100, Math.min(100, Math.round(brightnessEff)));
  if (colorQ === 0 && brightQ === 0) return img;
  let perImg = _tintCache.get(img);
  if (!perImg) {
    perImg = new Map();
    _tintCache.set(img, perImg);
  }
  const key = colorQ + "/" + brightQ;
  const hit = perImg.get(key);
  if (hit) return hit;
  const w = img.naturalWidth, h = img.naturalHeight;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const cx2 = cv.getContext("2d", { willReadFrequently: true });
  if (!cx2) return img;
  cx2.drawImage(img, 0, 0);
  let data: ImageData;
  try {
    data = cx2.getImageData(0, 0, w, h);
  } catch {
    return img;
  }
  const px = data.data;
  const brightAdd = (brightQ / 100) * 255;
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] === 0) continue;
    let r = px[i], g = px[i + 1], b = px[i + 2];
    if (colorQ !== 0) {
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      if (d !== 0) {
        let hh: number;
        if (mx === r) hh = (((g - b) / d) % 6) * 60;
        else if (mx === g) hh = ((b - r) / d + 2) * 60;
        else hh = ((r - g) / d + 4) * 60;
        if (hh < 0) hh += 360;
        hh = (hh + colorQ * 1.8) % 360;
        const ss = mx === 0 ? 0 : d / mx, vv = mx / 255;
        const c = vv * ss, x = c * (1 - Math.abs(((hh / 60) % 2) - 1)), m = vv - c;
        let rr = 0, gg = 0, bb = 0;
        if (hh < 60) { rr = c; gg = x; }
        else if (hh < 120) { rr = x; gg = c; }
        else if (hh < 180) { gg = c; bb = x; }
        else if (hh < 240) { gg = x; bb = c; }
        else if (hh < 300) { rr = x; bb = c; }
        else { rr = c; bb = x; }
        r = (rr + m) * 255;
        g = (gg + m) * 255;
        b = (bb + m) * 255;
      }
    }
    if (brightQ !== 0) {
      r += brightAdd;
      g += brightAdd;
      b += brightAdd;
    }
    px[i] = r < 0 ? 0 : r > 255 ? 255 : r;
    px[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
    px[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }
  cx2.putImageData(data, 0, 0);
  if (perImg.size > 64) perImg.clear();
  perImg.set(key, cv);
  return cv;
}

export type ScriptGen = Generator<YieldCmd, void, unknown>;

interface Thread {
  gen: ScriptGen;
  sprite: Sprite;
  hatKey: string;
  hatId: number; // どのハット登録から起動したか（ブロードキャストの再起動判定は登録単位）
  done: boolean;
  wakeAt: number; // performance.now() ベース。これより前は再開しない
  waitUntil: (() => boolean) | null;
  warpDepth: number; // warp 手順の呼び出し深さ（warp は呼び出し先へ伝播する）
}

export interface CostumeInfo {
  name: string;
  assetFile: string; // assets/<拡張子>/ 内の md5ext ファイル名
  rotationCenterX: number;
  rotationCenterY: number;
}

export interface SoundInfo {
  name: string;
  assetFile: string;
}

// アセットは拡張子別に assets/svg/・assets/wav/・assets/png/ へ置く（Scratch の md5ext 名がそのままファイル名）
function assetPath(assetFile: string): string {
  const ext = assetFile.slice(assetFile.lastIndexOf(".") + 1);
  return `assets/${ext}/${assetFile}`;
}

export class Sprite {
  rt: Runtime;
  name: string;
  x = 0;
  y = 0;
  direction = 90;
  size = 100;
  visible = true;
  rotationStyle = "all around";
  costumeIndex = 0;
  costumes: CostumeInfo[] = [];
  costumeImages: (HTMLImageElement | null)[] = [];
  sounds: SoundInfo[] = [];
  effects = new Map<string, number>();
  pen: PenState = defaultPenState();

  constructor(rt: Runtime, name: string) {
    this.rt = rt;
    this.name = name;
  }

  /** 生成クラスが override する。 */
  registerHats(): void {}

  /** sensing_of 用: 元の変数名でローカル変数を引く（生成クラスが override）。 */
  varByName(_name: string): SVal {
    return 0;
  }

  /** 名前で音を鳴らす（引数で名前が渡る sound_play 用）。 */
  playSoundByName(name: string): void {
    const s = this.sounds.find((snd) => snd.name === name);
    if (s) this.rt.soundPlay(s.assetFile);
  }

  // ---- 動き（ペン描画フック付き） ----
  private moveTo(nx: number, ny: number): void {
    const ox = this.x, oy = this.y;
    this.x = nx;
    this.y = ny;
    if (this.pen.penDown && (ox !== nx || oy !== ny)) {
      this.rt.penLayer.drawLine(this.pen, ox, oy, nx, ny);
    }
  }
  setX(v: SVal): void { this.moveTo(toNumber(v), this.y); }
  setY(v: SVal): void { this.moveTo(this.x, toNumber(v)); }
  changeXBy(v: SVal): void { this.moveTo(this.x + toNumber(v), this.y); }
  changeYBy(v: SVal): void { this.moveTo(this.x, this.y + toNumber(v)); }
  gotoXY(xv: SVal, yv: SVal): void { this.moveTo(toNumber(xv), toNumber(yv)); }
  moveSteps(v: SVal): void {
    const n = toNumber(v);
    const rad = (this.direction * Math.PI) / 180;
    this.moveTo(this.x + n * Math.sin(rad), this.y + n * Math.cos(rad));
  }
  pointInDirection(v: SVal): void {
    let d = toNumber(v);
    // Scratch の向きは -180..180 に正規化される
    d = ((d + 180) % 360 + 360) % 360 - 180;
    if (d === -180) d = 180;
    this.direction = d;
  }
  turnRight(v: SVal): void { this.pointInDirection(this.direction + toNumber(v)); }
  turnLeft(v: SVal): void { this.pointInDirection(this.direction - toNumber(v)); }

  distanceToMouse(): number {
    const dx = this.x - this.rt.mouse.x;
    const dy = this.y - this.rt.mouse.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // ---- 見た目 ----
  loadCostumeImages(): void {
    this.costumeImages = this.costumes.map((c) => {
      const img = new Image();
      img.src = assetPath(c.assetFile);
      return img;
    });
  }
  switchCostume(v: SVal): void {
    if (this.costumes.length === 0) return;
    this.rt.redrawRequested = true;
    if (typeof v === "number" || (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v)))) {
      // 数値（または数値文字列）: 1始まり、範囲外は回り込む
      const n = Math.round(toNumber(v));
      const len = this.costumes.length;
      this.costumeIndex = (((n - 1) % len) + len) % len;
      return;
    }
    const idx = this.costumes.findIndex((c) => c.name === v);
    if (idx >= 0) this.costumeIndex = idx;
  }
  nextCostume(): void {
    if (this.costumes.length === 0) return;
    this.rt.redrawRequested = true;
    this.costumeIndex = (this.costumeIndex + 1) % this.costumes.length;
  }
  costumeNumberName(kind: string): SVal {
    if (kind === "name") return this.costumes[this.costumeIndex]?.name ?? "";
    return this.costumeIndex + 1;
  }
  setEffect(name: string, v: SVal): void { this.effects.set(name, toNumber(v)); }
  changeEffect(name: string, v: SVal): void {
    this.effects.set(name, (this.effects.get(name) ?? 0) + toNumber(v));
  }
  clearEffects(): void { this.effects.clear(); }

  /** このスプライトの描画（ステージ座標→キャンバス変換は呼び出し側）。 */
  draw(ctx: CanvasRenderingContext2D, scale: number): void {
    if (!this.visible) return;
    const img = this.costumeImages[this.costumeIndex];
    const info = this.costumes[this.costumeIndex];
    if (!img || !info || !img.complete || img.naturalWidth === 0) return;
    const w = img.naturalWidth * (this.size / 100);
    const h = img.naturalHeight * (this.size / 100);
    const cx = (this.x + 240) * scale;
    const cy = (180 - this.y) * scale;
    ctx.save();
    ctx.translate(cx, cy);
    // 向き: Scratch は 90 度が右向き。コスチュームは右向きで描かれている前提
    let flipX = false;
    if (this.rotationStyle === "left-right") {
      flipX = this.direction < 0;
    } else if (this.rotationStyle === "all around") {
      ctx.rotate(((this.direction - 90) * Math.PI) / 180);
    }
    if (flipX) ctx.scale(-1, 1);
    const ghost = this.effects.get("ghost") ?? 0;
    ctx.globalAlpha = Math.max(0, Math.min(1, 1 - ghost / 100));
    // color / brightness は CSS filter でなく Scratch のシェーダ計算で適用する
    const brightness = this.effects.get("brightness") ?? 0;
    const color = this.effects.get("color") ?? 0;
    const drawImg = scratchTintedImage(img, color, brightness);
    // fisheye / whirl / pixelate / mosaic は Canvas 2D では再現できない（WebGL シェーダ効果）。
    // 値だけ保持し描画は近似する。docs/COVERAGE.md の既知の差異を参照。
    const rcx = (info.rotationCenterX - img.naturalWidth / 2) * (this.size / 100) * (flipX ? -1 : 1);
    const rcy = (info.rotationCenterY - img.naturalHeight / 2) * (this.size / 100);
    ctx.drawImage(drawImg, (-w / 2 - rcx) * scale, (-h / 2 - rcy) * scale, w * scale, h * scale);
    ctx.restore();
  }

  // ---- ペン ----
  penDown(): void {
    this.pen.penDown = true;
    // Scratch 3 ではペンを下ろした時点で点が描かれる
    this.rt.penLayer.drawLine(this.pen, this.x, this.y, this.x, this.y);
  }
  penUp(): void { this.pen.penDown = false; }
  setPenColor(v: SVal): void { setPenColorToColor(this.pen, v); }
  setPenParam(param: string, v: SVal): void { setPenParam(this.pen, param, v); }
  changePenParam(param: string, v: SVal): void { changePenParam(this.pen, param, v); }
  setPenSize(v: SVal): void { this.pen.penSize = toNumber(v); }
  changePenSize(v: SVal): void { this.pen.penSize += toNumber(v); }
  stamp(): void {
    const img = this.costumeImages[this.costumeIndex];
    const info = this.costumes[this.costumeIndex];
    if (!img || !info || !img.complete || img.naturalWidth === 0) return;
    const w = img.naturalWidth * (this.size / 100);
    const h = img.naturalHeight * (this.size / 100);
    let rot = 0;
    let flipX = false;
    if (this.rotationStyle === "all around") rot = ((this.direction - 90) * Math.PI) / 180;
    else if (this.rotationStyle === "left-right") flipX = this.direction < 0;
    // Scratch のスタンプはスプライトの描画変換そのもの（回転中心オフセット＋画像効果）を
    // 引き継ぐ。回転中心を無視すると、中心が画像外にあるコスチューム（Tutorial 枠など、
    // rotationCenterY ≈ -122）が大きくずれて焼き付く（2026-11-22 判明）。
    const rcx = (info.rotationCenterX - img.naturalWidth / 2) * (this.size / 100) * (flipX ? -1 : 1);
    const rcy = (info.rotationCenterY - img.naturalHeight / 2) * (this.size / 100);
    const ghost = this.effects.get("ghost") ?? 0;
    const alpha = Math.max(0, Math.min(1, 1 - ghost / 100));
    const drawImg = scratchTintedImage(img, this.effects.get("color") ?? 0, this.effects.get("brightness") ?? 0);
    this.rt.penLayer.stampImage(drawImg, w, h, this.x, this.y, rot, flipX, alpha, -rcx, -rcy);
  }
}

/** クラウド変数ストア。TurboWarp cloud-server と同一プロトコル（WebSocket/JSON）を話す。 */
export class CloudStore {
  values = new Map<string, SVal>();
  private ws: WebSocket | null = null;
  private user = "";
  private projectId = "";

  init(name: string, value: SVal): void {
    if (!this.values.has(name)) this.values.set(name, value);
  }
  get(name: string): SVal {
    return this.values.get(name) ?? 0;
  }
  set(name: string, value: SVal): void {
    this.values.set(name, value);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        method: "set", name, value: toString(value),
        user: this.user, project_id: this.projectId,
      }) + "\n");
    }
  }
  connect(url: string, user: string, projectId: string): void {
    this.user = user;
    this.projectId = projectId;
    const ws = new WebSocket(url);
    this.ws = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ method: "handshake", user, project_id: projectId }) + "\n");
    };
    ws.onmessage = (ev) => {
      // プロトコルは改行区切りの JSON 行
      for (const line of String(ev.data).split("\n")) {
        if (!line.trim()) continue;
        try {
          const msg = JSON.parse(line);
          if ((msg.method === "set" || msg.method === "create") && typeof msg.name === "string") {
            this.values.set(msg.name, msg.value as SVal);
          }
        } catch { /* 不正な行は無視（公式プロトコル仕様どおり） */ }
      }
    };
  }
}

/** サウンド: "音を鳴らす" は非同期開始（終わるまで待たない）。 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loading = new Set<string>();

  play(assetFile: string): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    }
    const ctx = this.ctx;
    if (ctx.state === "suspended") void ctx.resume();
    const buf = this.buffers.get(assetFile);
    if (buf) {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start();
      return;
    }
    if (this.loading.has(assetFile)) return;
    this.loading.add(assetFile);
    fetch(assetPath(assetFile))
      .then((r) => r.arrayBuffer())
      .then((ab) => ctx.decodeAudioData(ab))
      .then((decoded) => {
        this.buffers.set(assetFile, decoded);
        this.loading.delete(assetFile);
        const src = ctx.createBufferSource();
        src.buffer = decoded;
        src.connect(ctx.destination);
        src.start();
      })
      .catch(() => this.loading.delete(assetFile));
  }
}

interface HatRegistration {
  id: number;
  sprite: Sprite;
  hatKey: string;
  factory: () => ScriptGen;
}

export class Runtime {
  /** 1フレームの総ステップ数上限（決定論モードの作業予算。暴走防止）。 */
  static readonly FRAME_STEP_BUDGET = 200000;
  sprites: Sprite[] = [];
  penLayer = (() => {
    const pl = new PenLayer(2);
    pl.onDraw = () => { this.redrawRequested = true; };
    return pl;
  })();
  /** 描画要求: ペン描画やコスチューム変更が起きたら立つ (scratch-vm の redrawRequested)。 */
  redrawRequested = false;
  cloud = new CloudStore();
  sound = new SoundEngine();
  mouse = { x: 0, y: 0, down: false };
  keysDown = new Set<string>();
  answer: SVal = "";
  username = "";
  /** translate 拡張の getViewerLanguage 相当（ブラウザ言語の主言語コード）。 */
  language: string = (typeof navigator !== "undefined" ? navigator.language : "en").split("-")[0];
  /** ステージの背景（ステージターゲットのコスチューム） */
  backdrop: { images: (HTMLImageElement | null)[]; index: number } = { images: [], index: 0 };

  private threads: Thread[] = [];
  private hats: HatRegistration[] = [];
  private timerStart: number | null = null;
  private rafId = 0;
  private lastFrameAt = 0;
  /** 目標 FPS。TurboWarp の既定に合わせて 60（docs 参照、要オラクル実測で校正）。 */
  targetFps = 60;
  /** プレイヤーの一時停止（TurboWarp のポーズボタン相当）。true の間はスレッドを進めない。 */
  paused = false;

  // ---- 決定論モード（テスト用） ----
  // 有効時は仮想時計（1フレーム = 1/60 秒で進行）とシード付き RNG を使い、
  // 日時は固定エポック（2026-11-21 UTC）から仮想時刻で進む。同一入力列に対して
  // 状態ダイジェストが完全一致することが Phase 2 の蒸留回帰の前提になる。
  // greenFlag より前に enableDeterministic() を呼ぶこと。
  deterministic = false;
  private virtualNow = 0;
  private static readonly VIRTUAL_EPOCH = Date.UTC(2026, 10, 21, 0, 0, 0);
  enableDeterministic(seed = 12345): void {
    this.deterministic = true;
    let state = seed >>> 0;
    setRngSource(() => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    });
  }
  private nowMs(): number {
    return this.deterministic ? this.virtualNow : performance.now();
  }
  private unimplementedWarned = new Set<string>();
  currentThread: Thread | null = null;

  // 質問（ask and wait）用: main 側が UI を描く
  askState: { question: string; done: boolean } | null = null;

  /** 生成コードからの音再生（名前でなく asset ファイル名で受ける）。 */
  soundPlay(assetFile: string): void {
    this.sound.play(assetFile);
  }

  registerHat(sprite: Sprite, hatKey: string, factory: () => ScriptGen): void {
    this.hats.push({ id: this.hats.length, sprite, hatKey, factory });
  }

  private startThread(hat: HatRegistration): void {
    this.threads.push({
      gen: hat.factory(), sprite: hat.sprite, hatKey: hat.hatKey, hatId: hat.id,
      done: false, wakeAt: 0, waitUntil: null, warpDepth: 0,
    });
  }

  // ---- warp（画面更新なしで実行） ----
  // scratch-vm では warp は手順定義単位ではなくスレッドの実行状態であり、
  // warp 手順から呼ばれた非 warp 手順にも伝播する。本作の Cloud(warp) →
  // Load cloud data(非warp) のような設計はこの伝播が前提。
  private stepStartedAt = 0;
  pushWarp(): void {
    if (this.currentThread) this.currentThread.warpDepth++;
  }
  popWarp(): void {
    if (this.currentThread && this.currentThread.warpDepth > 0) this.currentThread.warpDepth--;
  }
  get warpActive(): boolean {
    return (this.currentThread?.warpDepth ?? 0) > 0;
  }
  /** warp 中でも 100ms 以上連続実行したら 1 フレーム譲る（ブラウザ固着防止の安全弁）。 */
  warpBudgetExceeded(): boolean {
    if (this.deterministic) return false; // 決定論モードでは実時計で譲らない
    return performance.now() - this.stepStartedAt > 100;
  }

  greenFlag(): void {
    this.paused = false;
    this.threads = [];
    this.timerStart = this.nowMs();
    for (const hat of this.hats) {
      if (hat.hatKey === "flag") this.startThread(hat);
    }
  }

  broadcast(name: string): void {
    const key = "broadcast:" + name;
    for (const hat of this.hats) {
      if (hat.hatKey !== key) continue;
      // 実行中の同スクリプトは再起動しない（scratch-vm の挙動）。
      // 判定はハット登録単位: 同じ受け取りハットを持つ別スクリプトは別々に起動する。
      const running = this.threads.some((t) => !t.done && t.hatId === hat.id);
      if (!running) this.startThread(hat);
    }
  }

  keyPressedEvent(keyName: string): void {
    const key = "key:" + keyName;
    for (const hat of this.hats) {
      if (hat.hatKey === key) this.startThread(hat);
    }
  }

  stopAll(): void {
    this.paused = false;
    for (const t of this.threads) t.done = true;
    this.threads = [];
  }

  /** control_stop の "other scripts in sprite" 用（"this script" は生成コード側で return になる）。 */
  stopOtherScriptsInSprite(sprite: Sprite): void {
    for (const t of this.threads) {
      if (t.sprite === sprite && t !== this.currentThread) t.done = true;
    }
  }

  timer(): number {
    if (this.timerStart === null) this.timerStart = this.nowMs();
    return (this.nowMs() - this.timerStart) / 1000;
  }
  resetTimer(): void {
    this.timerStart = this.nowMs();
  }

  daysSince2000(): number {
    if (this.deterministic) {
      const epoch = Date.UTC(2000, 0, 1);
      return (Runtime.VIRTUAL_EPOCH + this.virtualNow - epoch) / (24 * 60 * 60 * 1000);
    }
    const now = new Date();
    const epoch = new Date(2000, 0, 1);
    return (now.getTime() - epoch.getTime()) / (24 * 60 * 60 * 1000);
  }

  current(field: string): number {
    // 決定論モードでは UTC 基準（通常時はローカル時刻。テスト専用の差異として明示）
    const d = this.deterministic ? new Date(Runtime.VIRTUAL_EPOCH + this.virtualNow) : new Date();
    const get = (utc: () => number, local: () => number) => (this.deterministic ? utc() : local());
    switch (field) {
      case "YEAR": return get(() => d.getUTCFullYear(), () => d.getFullYear());
      case "MONTH": return get(() => d.getUTCMonth(), () => d.getMonth()) + 1;
      case "DATE": return get(() => d.getUTCDate(), () => d.getDate());
      case "DAYOFWEEK": return get(() => d.getUTCDay(), () => d.getDay()) + 1; // 1=日曜
      case "HOUR": return get(() => d.getUTCHours(), () => d.getHours());
      case "MINUTE": return get(() => d.getUTCMinutes(), () => d.getMinutes());
      case "SECOND": return get(() => d.getUTCSeconds(), () => d.getSeconds());
      default: return 0;
    }
  }

  keyIsPressed(key: string): boolean {
    const k = key.toLowerCase();
    if (k === "any") return this.keysDown.size > 0;
    return this.keysDown.has(k);
  }

  unimplemented(opcode: string): void {
    if (!this.unimplementedWarned.has(opcode)) {
      this.unimplementedWarned.add(opcode);
      console.warn(`[TACT-AIM] unimplemented opcode: ${opcode}`);
    }
  }

  /** ask and wait 用 generator: 回答が来るまで待つ。 */
  *askGen(question: string): ScriptGen {
    this.askState = { question, done: false };
    yield { waitUntil: () => this.askState === null || this.askState.done };
    this.askState = null;
  }
  submitAnswer(v: string): void {
    this.answer = v;
    if (this.askState) this.askState.done = true;
  }

  /** 1フレーム分スレッドを進める。 */
  stepThreads(): void {
    if (this.paused) return;
    if (this.deterministic) this.virtualNow += 1000 / 60; // 仮想時計は 60fps 固定で進める
    const now = this.nowMs();
    this.redrawRequested = false;
    // TurboWarp (scratch-vm Sequencer) のフレーム意味論に合わせる:
    // - 1フレームは「全スレッドを1ステップずつ進めるパス」の繰り返し。
    // - ループ端の yield は STATUS_YIELD (ソフト yield) で、予算が残っていれば
    //   次のパスで同じフレームのまま再開される。wait 系はフレームをまたぐ
    //   (このフレームでは再評価しない)。
    // - パスの繰り返しは、フレーム時間の 75% を使い切るか、描画要求
    //   (redrawRequested) が立つか、ソフト yield したスレッドが
    //   無くなったら終わる。メインループ All() は先頭でペンを消すため
    //   描画要求が立ち、結果として 1フレームに約1回だけ進む。
    // 旧実装は全 yield をフレーム境界にしていたため、非 warp の反復1回が
    // 1フレームに固定され、起動時の走査ループ (約7,800回) に約7,800フレーム
    // かかっていた (TurboWarp では同じ走査が1フレーム未満で終わる)。
    const deadline = this.deterministic ? Infinity : performance.now() + (1000 / this.targetFps) * 0.75;
    let stepsLeft = Runtime.FRAME_STEP_BUDGET;
    const parked = new Set<Thread>();
    while (true) {
      let anyYielded = false;
      let anyAlive = false;
      for (const t of this.threads) {
        if (t.done) continue;
        anyAlive = true;
        if (parked.has(t)) continue;
        if (t.wakeAt > now || (t.waitUntil && !t.waitUntil())) {
          parked.add(t);
          continue;
        }
        if (stepsLeft <= 0) break;
        t.wakeAt = 0;
        t.waitUntil = null;
        this.currentThread = t;
        this.stepStartedAt = performance.now();
        stepsLeft--;
        let result: IteratorResult<YieldCmd, void>;
        try {
          result = t.gen.next();
        } catch (e) {
          console.error("[TACT-AIM] script error", e);
          t.done = true;
          this.currentThread = null;
          continue;
        }
        this.currentThread = null;
        if (result.done) {
          t.done = true;
          continue;
        }
        const cmd = result.value;
        if (cmd && "waitSeconds" in cmd) {
          t.wakeAt = now + cmd.waitSeconds * 1000;
          parked.add(t);
        } else if (cmd && "waitUntil" in cmd) {
          t.waitUntil = cmd.waitUntil;
          parked.add(t);
        } else {
          anyYielded = true; // ソフト yield: 次のパスで再開可能
        }
      }
      if (!anyAlive || !anyYielded) break;
      if (this.redrawRequested) break;
      if (stepsLeft <= 0) break;
      if (performance.now() >= deadline) break;
    }
    this.threads = this.threads.filter((t) => !t.done);
  }

  get activeThreadCount(): number {
    return this.threads.length;
  }

  /** sensing_of 用: スプライト名で引く。 */
  spriteNamed(name: string): Sprite | undefined {
    return this.sprites.find((s) => s.name === name);
  }

  /** 描画: 背景 → ペン → スプライト（ターゲット順が手前）。 */
  render(ctx: CanvasRenderingContext2D, scale: number): void {
    const bg = this.backdrop.images[this.backdrop.index];
    if (bg && bg.complete && bg.naturalWidth > 0) {
      ctx.drawImage(bg, 0, 0, 480 * scale, 360 * scale);
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 480 * scale, 360 * scale);
    }
    ctx.drawImage(this.penLayer.canvas, 0, 0, 480 * scale, 360 * scale);
    for (const s of this.sprites) s.draw(ctx, scale);
  }

  /** メインループ開始。render 先キャンバスを受け取る。 */
  startLoop(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2d context unavailable");
    const scale = canvas.width / 480;
    const frameInterval = 1000 / this.targetFps;
    const loop = (t: number) => {
      this.rafId = requestAnimationFrame(loop);
      if (t - this.lastFrameAt < frameInterval - 1) return;
      this.lastFrameAt = t;
      this.stepThreads();
      this.render(ctx, scale);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stopLoop(): void {
    cancelAnimationFrame(this.rafId);
  }
}
