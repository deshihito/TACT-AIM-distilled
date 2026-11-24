// このファイルは tools/transpile.py による自動生成。手で編集しないこと。
// 元ターゲット: Idea
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../runtime/cast.js";
import { G } from "./globals.js";


export class Idea extends Sprite {

  constructor(rt: Runtime) {
    super(rt, "Idea");
    this.costumes = [
      { name: "Idea", assetFile: "91dac11021510de0e6187f8507732b8c.svg", rotationCenterX: 0, rotationCenterY: 0 },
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

  // hat: event_whenkeypressed (key:l)
  *script1(): ScriptGen {
      if (B(false)) {
        yield* this.rt.askGen(S("プレイヤーの位置予測度を半角数字で入力してください。(0~100)"));
        if (B((B(equals(this.rt.answer, "0")) || B((B((B((compare("0", this.rt.answer) < 0)) && B((compare(this.rt.answer, "100") < 0)))) || B(equals(this.rt.answer, "100"))))))) {
          G.プレイヤー位置予測機能 = this.rt.answer;
        }
      }
  }

}
