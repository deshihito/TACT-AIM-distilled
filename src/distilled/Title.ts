// 蒸留済み: Title（タイトル画面と初期化まわり）
// 生成版 src/generated/Title.ts の置換。挙動は生成版と等価であり、
// tests/sprites/title.test.mjs と npm test のダイジェストで担保する。
//
// 役割:
// - バージョン名とタイトル画像の季節切り替え（12月は Xmas、4/1 は April 表記）
// - 4/1 のエイプリルフール処理（キャラ名シャッフル）
// - Festival フラグの期間判定（2000年からの通算日数による絶対ウィンドウ）
//   ※ 2026-11-22 ユーザー指示により無効化（script4 参照）。原作からの意図的な乖離。
// - "Hide title" でタイトルをゴースト化して消す
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, equals, random } from "../runtime/cast.js";
import { G } from "../generated/globals.js";

export class Title extends Sprite {
  /** 走査位置（script3 のシャッフルで使う。生成版の a） */
  scanIndex: any = 345;
  /** script3 用: シャッフル候補の名前プール。生成版の Temp */
  namePool = new SList([]);

  constructor(rt: Runtime) {
    super(rt, "Title");
    this.costumes = [
      { name: "Title", assetFile: "78e4d38ea6bf7d5ca1565ac16fa3552d.svg", rotationCenterX: 265.0906, rotationCenterY: 253.3113 },
      { name: "Xmas Title", assetFile: "47ff0008abcac7132f31e98aac629530.svg", rotationCenterX: 265.0906, rotationCenterY: 253.3113 },
      { name: "Logo", assetFile: "306fb9857d597730a0c3167b039d028c.svg", rotationCenterX: 152, rotationCenterY: 22.7611 },
    ];
    this.loadCostumeImages();
    this.x = 0;
    this.y = 0;
    this.direction = 90;
    this.size = 100;
    this.visible = true;
  }

  varByName(name: string): any {
    switch (name) {
      case "a": return this.scanIndex;
      default: return 0;
    }
  }

  registerHats(): void {
    this.rt.registerHat(this, "flag", () => this.script1());
    this.rt.registerHat(this, "broadcast:Hide title", () => this.script2());
    this.rt.registerHat(this, "flag", () => this.script3());
    this.rt.registerHat(this, "flag", () => this.script4());
  }

  // 起動時: バージョン表記とタイトル画像を日付で切り替え、ダメージ表を構築する。
  // 後半はモニター表示の切替と待機のみ（モニター未実装のランタイムでは no-op）。
  *script1(): ScriptGen {
      G.Version_name = "v17.1";
      if (B(equals(this.rt.current("MONTH"), "12"))) {
        this.switchCostume("Xmas Title");
        G.Version_name = (S(G.Version_name) + S(" Xmas"));
      } else {
        this.switchCostume("Title");
      }
      if (B((B(equals(this.rt.current("MONTH"), "4")) && B(equals(this.rt.current("DATE"), "1"))))) {
        G.Version_name = (S(G.Version_name) + S(" April"));
      }
      this.visible = true;
      yield { waitSeconds: N(0.5) };
      // Pen/All の Set val が構築したダメージ表への上書き（17.1 で追加。
      // 構築自体は 16.9 までここの Check bullet damage 手順が担っていた）
      G.Bullet_damage.replace((N(G.Bullet_damage.itemNum("魔法の水")) + N(1)), "0");
      G.Bullet_damage.replace((N(G.Bullet_damage.itemNum("BS-0001")) + N(1)), "0");
      G.Inventory_2.replace(31, "1");
      // フェスアクセス表示は 2026-11-22 のユーザー指示で丸ごと削除した（意図的な乖離）。
      // 原作はここで Festival == "1" のときリスト「Nichiumフェス開催中！」
      // （フェス会場への URL 入り。16.9 では「osamepurinフェス開催中！」）を表示し、それ以外では隠していた。
      // リスト自体も globals から削除済み（transpile.py の生成除外を参照）。
      const _cnt1 = Math.max(0, Math.floor(N(8)));
      for (let _rep1 = 0; _rep1 < _cnt1; _rep1++) {
        yield { waitSeconds: N(0.1) };
        if (B(equals(G.Festival, "0"))) {
          if (B((!B(/* arg is turbowarp? */ 0)))) {
            /* モニター表示の切替のみ: 実行時は何もしない */
          }
        }
        if (!this.rt.warpActive) yield;
      }
      yield { waitSeconds: N(10) };
      /* モニター表示の切替のみ: 実行時は何もしない */
  }

  // タイトルを消す合図でゴースト効果 100（透明化）にする
  *script2(): ScriptGen {
      this.setEffect("GHOST", 100);
  }

  // 4/1 のみ: キャラの第2フィールド（名前系）をプール内でシャッフルする。
  // "狙撃ワープ" はプールから除外され、"April Cat" のレコードは書き換えない。
  // プールが (キャラ数 - 1) 件にならなければ（＝除外が起きなければ）何もしない。
  *script3(): ScriptGen {
      yield { waitSeconds: N(1) };
      if (B((B(equals(this.rt.current("MONTH"), "4")) && B(equals(this.rt.current("DATE"), "1"))))) {
        this.namePool.deleteAll();
        this.scanIndex = "0";
        const _cnt2 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
        for (let _rep2 = 0; _rep2 < _cnt2; _rep2++) {
          this.namePool.add(G.Character_2.item((N(this.scanIndex) + N(2))));
          this.scanIndex = N(this.scanIndex) + N(15);
          if (!this.rt.warpActive) yield;
        }
        this.namePool.delete(this.namePool.itemNum("狙撃ワープ"));
        if (B(equals(this.namePool.length, (N((N(G.Character_2.length) / N(15))) - N(1))))) {
          this.scanIndex = "0";
          const _cnt3 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
          for (let _rep3 = 0; _rep3 < _cnt3; _rep3++) {
            if (B((!B(equals(G.Character_2.item((N(this.scanIndex) + N(1))), "April Cat"))))) {
              G.Character_2.replace((N(this.scanIndex) + N(2)), this.namePool.item(random(1, this.namePool.length)));
            }
            this.scanIndex = N(this.scanIndex) + N(15);
            if (!this.rt.warpActive) yield;
          }
        }
      }
  }

  // Festival 期間の判定は 2026-11-22 のユーザー指示で無効化した（意図的な乖離）。
  // 原作の script4 は、2000年からの通算日数（+0.375 は日境界の調整）が
  // 9856 より大きく 9858 より小さい間（＝絶対日数 9857 の 1 日だけ。16.9 では
  // 9821〜9851 の期間に日の偶奇で切り替えていた）だけ G.Festival を
  // "0"/"1" に切り替えていた（フェスの日はタイトルが「Festival!」表示に
  // なり MOD 側へ誘導される）。無効化により Festival は初期値 0
  // （通常モード）のままになる。戻す場合はこの return を外し、
  // 上記の判定ループ（30回、0.1秒間隔）を復元する。
  *script4(): ScriptGen {
    return;
  }

}
