// このファイルは tools/transpile.py による自動生成。手で編集しないこと。
// 元ターゲット: Title
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop } from "../runtime/cast.js";
import { G } from "./globals.js";


export class Title extends Sprite {
  a: any = 345;
  Temp = new SList([]);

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
      case "a": return this.a;
      default: return 0;
    }
  }

  registerHats(): void {
    this.rt.registerHat(this, "flag", () => this.script1());
    this.rt.registerHat(this, "broadcast:Hide title", () => this.script2());
    this.rt.registerHat(this, "flag", () => this.script3());
    this.rt.registerHat(this, "flag", () => this.script4());
  }

  // hat: event_whenflagclicked (flag)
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
      G.Bullet_damage.replace((N(G.Bullet_damage.itemNum("魔法の水")) + N(1)), "0");
      G.Bullet_damage.replace((N(G.Bullet_damage.itemNum("BS-0001")) + N(1)), "0");
      G.Inventory_2.replace(31, "1");
      if (B(equals(G.Festival, "1"))) {
        /* モニター表示の切替のみ: 実行時は何もしない */
      } else {
        /* モニター表示の切替のみ: 実行時は何もしない */
      }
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

  // hat: event_whenbroadcastreceived (broadcast:Hide title)
  *script2(): ScriptGen {
      this.setEffect("GHOST", 100);
  }

  // hat: event_whenflagclicked (flag)
  *script3(): ScriptGen {
      yield { waitSeconds: N(1) };
      if (B((B(equals(this.rt.current("MONTH"), "4")) && B(equals(this.rt.current("DATE"), "1"))))) {
        this.Temp.deleteAll();
        this.a = "0";
        const _cnt2 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
        for (let _rep2 = 0; _rep2 < _cnt2; _rep2++) {
          this.Temp.add(G.Character_2.item((N(this.a) + N(2))));
          this.a = N(this.a) + N(15);
          if (!this.rt.warpActive) yield;
        }
        this.Temp.delete(this.Temp.itemNum("狙撃ワープ"));
        if (B(equals(this.Temp.length, (N((N(G.Character_2.length) / N(15))) - N(1))))) {
          this.a = "0";
          const _cnt3 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
          for (let _rep3 = 0; _rep3 < _cnt3; _rep3++) {
            if (B((!B(equals(G.Character_2.item((N(this.a) + N(1))), "April Cat"))))) {
              G.Character_2.replace((N(this.a) + N(2)), this.Temp.item(random(1, this.Temp.length)));
            }
            this.a = N(this.a) + N(15);
            if (!this.rt.warpActive) yield;
          }
        }
      }
  }

  // hat: event_whenflagclicked (flag)
  *script4(): ScriptGen {
      const _cnt4 = Math.max(0, Math.floor(N(30)));
      for (let _rep4 = 0; _rep4 < _cnt4; _rep4++) {
        if (B((B((compare("9856", mathop("floor", (N(this.rt.daysSince2000()) + N(0.375)))) < 0)) && B((compare(mathop("floor", (N(this.rt.daysSince2000()) + N(0.375))), "9858") < 0))))) {
          if (B(equals(mod(mathop("floor", (N(this.rt.daysSince2000()) + N(0.375))), 2), "0"))) {
            G.Festival = "0";
          } else {
            G.Festival = "1";
          }
        }
        yield { waitSeconds: N(0.1) };
        if (!this.rt.warpActive) yield;
      }
  }

}
