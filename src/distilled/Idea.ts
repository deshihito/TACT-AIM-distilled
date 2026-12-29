// 蒸留済み: Idea（設定入力）
// 生成版 src/generated/Idea.ts の置換。挙動は生成版と等価であり、
// tests/sprites/april-idea.test.mjs と npm test のダイジェストで担保する。
//
// 'l' キーで「プレイヤーの位置予測度」を 0〜100 で入力させ、
// G.プレイヤー位置予測機能 に保存する。16.9 までは恒 false の条件で
// 無効化されていたが、17.1 で有効化された（位置予測の初期値も 100 になった）。
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { toString as S, toBoolean as B, compare, equals } from "../runtime/cast.js";
import { G } from "../generated/globals.js";

export class Idea extends Sprite {

  constructor(rt: Runtime) {
    super(rt, "Idea");
    this.costumes = [
      { name: "Idea", assetFile: "0b2526f8f7264a76277bde0ed0ca84d7.svg", rotationCenterX: 0, rotationCenterY: 0 },
    ];
    this.loadCostumeImages();
    this.x = 0;
    this.y = 0;
    this.direction = 90;
    this.size = 100;
    this.visible = false;
  }

  registerHats(): void {
    this.rt.registerHat(this, "key:l", () => this.script1());
  }

  // 'l' キー: 位置予測度の入力（0〜100 の範囲内だけ保存する）
  *script1(): ScriptGen {
      yield* this.rt.askGen(S("プレイヤーの位置予測度を半角数字で入力してください。(0~100)"));
      if (B((B(equals(this.rt.answer, "0")) || B((B((B((compare("0", this.rt.answer) < 0)) && B((compare(this.rt.answer, "100") < 0)))) || B(equals(this.rt.answer, "100"))))))) {
        G.プレイヤー位置予測機能 = this.rt.answer;
      }
  }

}
