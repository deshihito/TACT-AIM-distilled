// Pen/All サブモジュール（combat）: 弾シミュレーション・ダメージ決済・武器発射・ガード・レーザー
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_World } from "./world.js";

export class Pen_All_Combat extends Pen_All_World {
  // procedure: "Shot [c] %s %b"
  *Shot__c(number: any, Full: any): ScriptGen {
      // 発射。number はインベントリのスロット位置（0始まりのオフセット）。
      // c は「音を鳴らしたか」のフラグ（Weapon motion が読む）。
      // My_shot へ [武器番号+100][連番2桁][チャージ2桁] を記録し、
      // クラウド経由で他プレイヤーへ伝わる。
      if (B(equals(G.Block_num, "0"))) {
        G.Shooting = "1";
        this.c = "0";
        const burstReady = B(Full) || (compare("0", G.Menu.item(35)) < 0 && compare(G.Menu.item(36), "1") < 0);
        if (burstReady) {
          G.Menu.replace(56, "0");
          if (B(compare(number, "800") < 0)) {
            yield* this.Sound(G.Item_list.item(N(G.Item_list.itemNum(G.Inventory_2.item(N(number) + 1))) + 9));
            this.c = "1";
          }
          yield* this.Shot_roll();
          if (B(compare(number, "800") < 0)) {
            // チャージ: 蓄積が2以上なら floor(蓄積)-1 を消費して確定する
            if (B(equals(G.Charge, "00"))) {
              if (B(compare(G.Inventory_2.item(N(number) + 5), "2") < 0)) {
                G.Charge = "00";
              } else {
                G.Charge = N(mathop("floor", G.Inventory_2.item(N(number) + 5))) - 1;
                if (B(compare(S(G.Charge).length, "2") < 0)) G.Charge = S("0") + S(G.Charge);
              }
            }
            if (B(!B(equals(G.Inventory_2.item(N(number) + 1), "")))) {
              G.My_shot.add(S(N(G.Weapon_name.itemNum(G.Inventory_2.item(N(number) + 1))) + 100) + S(S(G.Shot) + S(G.Charge)));
            }
            // 残弾消費: オーバーヒート武器は末尾2桁-10 を消費し -1 まで下がる
            if (B(S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
              const heatCost = N(S(letterOf(this.a, N(S(this.a).length) - 1)) + S(letterOf(this.a, S(this.a).length))) - 10;
              G.Inventory_2.replace(N(number) + 3, N(G.Inventory_2.item(N(number) + 3)) - heatCost);
              if (B(compare(G.Inventory_2.item(N(number) + 3), "1") < 0)) G.Inventory_2.replace(N(number) + 3, "-1");
            } else {
              G.Inventory_2.replace(N(number) + 3, N(G.Inventory_2.item(N(number) + 3)) - N(G.Inventory_2.item(N(number) + 4)));
              if (B(compare(G.Inventory_2.item(N(number) + 3), "1") < 0)) G.Inventory_2.replace(N(number) + 3, "0");
            }
            G.Inventory_2.replace(N(number) + 5, "0");
          } else {
            // 800以上は投擲系: 番号そのまま + 連番 + "00"
            G.My_shot.add(S(number) + S(S(G.Shot) + S("00")));
          }
        }
      }
  }

  // procedure: "Draw bullet %s %b"
  *Draw_bullet(size: any, Golden_Bot: any): ScriptGen {
      // 弾・エフェクトの描画と解釈、それに被弾の決済までを担う中核手順。
      // Bullet_and_effect は 10 フィールドレコード [所有者， 種別， X, Y, 向き， 値1..5]。
      // 所有者が "0000"（地形・ギミック）か IDs に居る弾だけを処理する:
      //   コスチューム ":" + 種別 をスタンプし、Bullet_list の振る舞いスクリプトを
      //   Bullet action で 1 命令ずつ実行する（IF / IF_T_F / IF_ACT が実行ゲート）。
      // 画面外（|x| か |y| が 5000 超）か所有者不明の弾は解釈せず、
      //   スクリプトに "Guard" が含まれるか走査だけする（削除ブロックは
      //   equals("", "0") という常に偽の条件で、原作でも死んでいる）。
      // 後半は Delete_bullet の削除予約処理と、Bullet_damage / Bomb_damage の決済。
      this.rotationStyle = "all around";
      this.a = "0";
      const records = Math.max(0, Math.floor(N(G.Bullet_and_effect.length) / N(10)));
      for (let r = 0; r < records; r++) {
        const base = N(this.a);
        this.Temp1_2.deleteAll();
        for (let k = 1; k <= 10; k++) {
          this.Temp1_2.add(G.Bullet_and_effect.item(base + k));
          if (!this.rt.warpActive) yield;
        }
        const T = this.Temp1_2;
        if (B(equals(T.item(1), "0000")) || B(G.IDs.contains(T.item(1)))) {
          yield* this.Pen_mode();
          this.IDX = (N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp));
          this.IDY = (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp));
          this.pointInDirection(T.item(5));
          if (B((B((compare(mathop("abs", this.IDX), 2800) < 0)) && B((compare(mathop("abs", this.IDY), 2000) < 0))))) {
            if (B(equals(T.item(2), "Money")) && B(equals(this.rt.current("MONTH"), "12"))) {
              this.switchCostume(this.Costume_cache____Money_star);
            } else {
              this.switchCostume((S(":") + S(T.item(2))));
            }
            if (B(!B(equals(this.costumeNumberName("name"), "Pen")))) {
              yield* this.Stamp(this.IDX, this.IDY, size, this.costumeNumberName("name"));
            }
          }
          this.First_number = "-";
          this.First_type = "0";
          this.b = this.Bullet.item(this.Bullet_name.itemNum(T.item(2)));
          this.c = "0";
          this.IF = "0";
          this.IF_ACT = "1";
          this.Bullet_team_ID = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + N(11)));
          this.Hit = "0";
          const orphan = (B(!B(equals(T.item(1), "0000"))) && B(!B(G.IDs.contains(T.item(1)))))
            || B(compare("5000", mathop("abs", T.item(3))) < 0) || B(compare("5000", mathop("abs", T.item(4))) < 0);
          if (orphan) {
            this.d = "0";
            while (!B(equals(G.Bullet_list.item((N(this.b) + N((N(this.c) + N(1))))), ""))) {
              this.c = N(this.c) + N(1);
              if (B(equals(G.Bullet_list.item((N(this.b) + N(this.c))), "Guard"))) {
                this.d = "1";
              }
              if (!this.rt.warpActive) yield;
            }
            if (B(equals("", "0"))) {
              yield* this.Delete("-", "-", "-", "-", "-", "-");
            }
          } else {
            while (!B(equals(G.Bullet_list.item((N(this.b) + N((N(this.c) + N(1))))), ""))) {
              this.IF_ACT = (N((B(equals(this.IF, "0")) || B((B(equals(this.IF, "1")) && B(equals(this.IF_T_F, "T")))))) - N(0));
              this.c = N(this.c) + N(1);
              this.d = (N(this.b) + N(this.c));
              yield* this.Bullet_action(G.Bullet_list.item(this.d), size, Golden_Bot);
              if (!this.rt.warpActive) yield;
            }
          }
          this.IF_ACT = "1";
          this.clearEffects();
          for (let k = 1; k <= 10; k++) {
            G.Bullet_and_effect.replace(base + k, T.item(k));
            if (!this.rt.warpActive) yield;
          }
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      // 削除予約を末尾から処理する（削除で位置がずれないように）
      this.a = this.Delete_bullet.length;
      const reservations = Math.max(0, Math.floor(N(this.Delete_bullet.length)));
      for (let r = 0; r < reservations; r++) {
        for (let k = 0; k < 10; k++) {
          G.Bullet_and_effect.delete((N(this.Delete_bullet.item(this.a)) + N(1)));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(-1);
        if (!this.rt.warpActive) yield;
      }
      this.Delete_bullet.deleteAll();
      // ===== ダメージ決済 =====
      // b = バフ前の合計、a = バフ後の合計。差分は Block damage ミッションへ
      G.Menu.replace(44, "0");
      // 16.9 で上限クランプがここへ集約（Shield は Max_health/4、Health_timer は
      // キャラの回復上限×40）。旧来は All / Bullet action の各加算箇所に散っていた
      if (B(compare(N(G.Max_health) / 4, G.Shield) < 0)) {
        G.Shield = N(G.Max_health) / 4;
      }
      if (B(compare(G.Health_timer, N(G.Character_2.item(N(G.Character) + 8)) * 40) < 0)) {
        G.Health_timer = N(G.Character_2.item(N(G.Character) + 8)) * 40;
      }
      this.b = (N(this.Bullet_damage) + N(this.Bomb_damage));
      if (B(compare("0", this.Bullet_damage) < 0)) {
        this.Bullet_damage = (N(this.Bullet_damage) * N(G.Buff_effect.item(3)));
        if (B(compare(this.Bullet_damage, "1") < 0)) {
          this.Bullet_damage = "1";
        }
      }
      if (B(compare("0", this.Bomb_damage) < 0)) {
        this.Bomb_damage = (N(this.Bomb_damage) * N(G.Buff_effect.item(4)));
        if (B(compare(this.Bomb_damage, "0") < 0)) {
          this.Bomb_damage = "0";
        }
      }
      this.a = (N(this.Bullet_damage) + N(this.Bomb_damage));
      yield* this.Get_mission_point("Block damage", Math.round(N((N(this.b) - N(this.a)))));
      if (B(equals(G.Special_weapon, "1")) && B(compare(this.a, "0") < 0)) {
        this.a = "0";
      }
      if (B(!B(equals(this.a, "0")))) {
        if (B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))) {
          // 本人モード
          if (B(compare("0", G.Health) < 0)) {
            this.b = G.Health;
            if (B(compare("0", this.Bullet_damage) < 0)) {
              G.Menu.replace(44, "1");
              if (B(Golden_Bot)) {
                yield* this.Put_buff("ブースト", "30");
              }
            }
            if (B(compare("0", G.Shield) < 0) && B(compare("0", this.a) < 0)) {
              // シールドが全量吸収する（体力は減らない）
              this.rt.soundPlay("14bbad0f0930073ea4d56b7fc29314d9.wav");
              G.Menu.replace(98, "0");
              G.Shield = N(G.Shield) + N((N(0) - N(this.a)));
              if (B(compare(G.Shield, "0") < 0)) {
                G.Shield = "0";
              }
            } else {
              G.Health = N(G.Health) + N((N(0) - N(this.Bullet_damage)));
              G.Health = N(G.Health) + N((N(0) - N(this.Bomb_damage)));
              if (B(compare("0", this.a) < 0)) {
                this.rt.soundPlay("c88062c14a33b3862fd63e922f22f8ab.wav");
                G.Bush_buff = N(G.Bush_buff) + N((N(this.a) * N(-5)));
                if (B(compare(G.Health, "0") < 0)) {
                  G.Health = "0";
                } else {
                  yield* this.Add_combat_data("Damage", Math.round(N(this.a)), this.Hit_ID);
                }
                G.Health_timer = N(G.Health_timer) + N(this.a);
                if (B(compare("0", G.Health_timer) < 0)) {
                  G.Health_timer = "450";
                }
              } else {
                // 回復側: Max_health で頭打ち
                this.rt.soundPlay("6d4c56c575b5ea49a97b20ddde0bdc2e.wav");
                if (B(compare(G.Max_health, G.Health) < 0)) {
                  G.Health = G.Max_health;
                }
              }
            }
            // 16.9 で新設: ダメージを受けた分は分岐を問わず Health_timer へ積む
            // （被弾の回復プール。ダメージ分岐では内部の加算と合わせて二重に積まれる原作仕様）
            if (B(compare("0", this.a) < 0)) {
              G.Health_timer = N(G.Health_timer) + N(this.a);
              if (B(compare("0", G.Health_timer) < 0)) {
                G.Health_timer = "450";
              }
            }
            if (B(compare("699", this.a) < 0)) {
              this.a = "699";
            }
            if (B(compare(this.a, "-200") < 0)) {
              this.a = "-200";
            }
            if (B(compare(G.Health, "1") < 0)) {
              if (B(compare(G.Menu.item(15), "100") < 0)) {
                // 死亡: 撃破記録・戦績・（SURVIVAL なら）武器ドロップ抽選
                this.rt.soundPlay("e1c0b19f4acf9b5e8912d7c550325f4b.wav");
                G.My_hit.add((S(this.Hit_ID) + S((S((N(Math.round(N(this.a))) + N(300))) + S("00")))));
                G.Menu.replace(15, "150");
                G.Menu.replace(16, this.Hit_ID);
                yield* this.Get_mission_point("Death", "1");
                yield* this.Add_combat_data("Death", this.a, this.Hit_ID);
                if (B(equals(G.SURVIVAL, "1"))) {
                  this.b = "1";
                  this.Temp1_2.deleteAll();
                  for (let s = 0; s < 5; s++) {
                    if (B(!B(equals(G.Inventory_2.item(this.b), "")))) {
                      this.Temp1_2.add(G.Inventory_2.item(this.b));
                    }
                    this.b = N(this.b) + N(6);
                    if (!this.rt.warpActive) yield;
                  }
                  this.c = random(0, this.Temp1_2.length);
                  if (B(compare("3", this.c) < 0)) {
                    this.c = "3";
                  }
                  const drops = Math.max(0, Math.floor(N(this.c)));
                  for (let s = 0; s < drops; s++) {
                    this.b = random(1, this.Temp1_2.length);
                    G.My_shot.insert((S("7") + S((S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S((N(G.Weapon_name.itemNum(this.Temp1_2.item(this.b))) + N(100)))))))))), (N(10) - N(this.c)));
                    this.Temp1_2.delete(this.b);
                    if (!this.rt.warpActive) yield;
                  }
                }
              }
            } else {
              if (B(compare("5", this.a) < 0)) {
                // 被弾記録 + 攻撃者キャラ固有のデバフ抽選。
                // ※この代入で b（体力）がキャラ名に上書きされるため、後段の
                //   体力変化量は「0 − 被弾後体力」になる（原作のクセ）
                G.My_hit.add((S(this.Hit_ID) + S((S((N(Math.round(N(this.a))) + N(300))) + S((S(random(0, 9)) + S(random(1, 9))))))));
                G.Menu.replace(14, "5");
                this.b = G.Character_2.item((N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Hit_ID))) + N(14)))) + N(1)));
                if (B(equals(this.b, "Bio Tera"))) {
                  if (B(equals(random(1, 2), "1"))) {
                    yield* this.Put_buff("テラ毒", "130");
                  }
                }
                if (B(equals(this.b, "Snowman"))) {
                  if (B(equals(random(1, 3), "1"))) {
                    yield* this.Put_buff("粉雪", "150");
                  }
                }
              }
            }
            this.b = (N(this.b) - N(G.Health));
            if (B(!B(equals(this.b, "0")))) {
              if (B(compare("0", this.a) < 0)) {
                G.Menu.replace(6, "1");
                G.Skill_point = N(G.Skill_point) + N((N(mathop("abs", this.b)) / N(4)));
              } else {
                G.Menu.replace(6, "2");
                G.Skill_point = N(G.Skill_point) + N((N(mathop("abs", this.b)) / N(10)));
                yield* this.Get_mission_point("Heal", mathop("abs", this.b));
              }
              G.Menu.replace(7, "100");
              G.Menu.replace(8, mathop("abs", this.a));
            }
            yield* this.Sound("15");
          }
        } else {
          // ダミーモード: ダミー人形への累積ダメージと数値表示レコード
          if (B(compare("0", this.a) < 0)) {
            if (B(compare("49", this.a) < 0)) {
              yield* this.Make_sound(this.Dummy_X, this.Dummy_Y, "重ヒット音");
            } else {
              yield* this.Make_sound(this.Dummy_X, this.Dummy_Y, "軽ヒット音");
            }
          }
          this.a = Math.round(N(this.a));
          this.DPS_counter = N(this.DPS_counter) + N(this.a);
          G.Dummy_damage = N(G.Dummy_damage) + N(this.a);
          if (B(compare("99999", G.Dummy_damage) < 0)) {
            G.Dummy_damage = "99999";
          }
          if (B(compare(G.Dummy_damage, "-99999") < 0)) {
            G.Dummy_damage = "-99999";
          }
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("Damage val");
          G.Bullet_and_effect.add(this.Dummy_X);
          G.Bullet_and_effect.add(this.Dummy_Y);
          G.Bullet_and_effect.add("90");
          if (B(compare(this.a, "0") < 0)) {
            G.Bullet_and_effect.add((S("+") + S(mathop("abs", this.a))));
          } else {
            G.Bullet_and_effect.add(mathop("abs", this.a));
          }
          G.Bullet_and_effect.add((N(70) + N((N(mathop("abs", this.a)) / N(10)))));
          G.Bullet_and_effect.add((N(random(80, 100)) / N(10)));
          G.Bullet_and_effect.add((N(random(-20, 20)) / N(10)));
          if (B(compare(this.a, "0") < 0)) {
            G.Bullet_and_effect.add("60");
          } else {
            G.Bullet_and_effect.add("0");
          }
        }
      }
      this.Bullet_damage = "0";
      this.Bomb_damage = "0";
      yield* this.Pen_mode();
      if (B(compare(G.X, "400") < 0)) {
        // ロビー側: ダミー人形・バフ一覧・スケジュール（Menu[49] の 2 分周期で 3 巡）を描く
        this.a = (N(mod(mathop("floor", (N(G.Menu.item(49)) / N(120))), 3)) + N(1));
        if (B(compare("0", G.Menu.item(1)) < 0)) {
          this.gotoXY((N((N((N(this.Dummy_X) + N(random(-2, 2)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Dummy_Y) + N(random(-2, 2)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        } else {
          this.gotoXY((N((N(this.Dummy_X) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Dummy_Y) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        }
        G.Menu.replace(1, (N(G.Menu.item(1)) - N(G.FPS_temp)));
        this.switchCostume(this.Costume_cache___Guy);
        this.size = N(size);
        this.pointInDirection(90);
        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
          this.stamp();
        }
        yield* this.Stamp((N((N(-650) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(400) - N(G.All_camera_y))) * N(G.Zoom_temp)), size, (S("Schedule") + S(this.a)));
        yield* this.Stamp((N((N(-755) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(480) - N(G.All_camera_y))) * N(G.Zoom_temp)), size, "Display buff");
        // バフ表示の対応表: [Buff_effect の番号， 表示変換（2/4 は −1、3/4 は符号反転）]
        this.Temp1_2.deleteAll();
        this.Temp2_2.deleteAll();
        const buffIdx = ["1", "2", "3", "4", "5", "6", "8", "14"];
        const buffKind = ["1", "2", "4", "4", "2", "3", "4", "2"];
        for (let k = 0; k < 8; k++) {
          this.Temp1_2.add(buffIdx[k]);
          this.Temp2_2.add(buffKind[k]);
        }
        this.gotoXY((N((N(-740) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(480) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        this.b = "0";
        for (let k = 0; k < 8; k++) {
          this.b = N(this.b) + N(1);
          this.c = G.Buff_effect.item(this.Temp1_2.item(this.b));
          if (B(equals(this.Temp2_2.item(this.b), "2")) || B(equals(this.Temp2_2.item(this.b), "4"))) {
            this.c = (N(this.c) - N(1));
          }
          if (B(equals(this.Temp2_2.item(this.b), "3")) || B(equals(this.Temp2_2.item(this.b), "4"))) {
            this.c = (N(0) - N(this.c));
          }
          this.c = Math.round(N((N(this.c) * N(100))));
          if (B(!B(compare(this.c, "0") < 0))) {
            this.setEffect("BRIGHTNESS", 25);
            this.setEffect("COLOR", 130);
            this.c = (S("+") + S(this.c));
          }
          if (B(equals(this.c, "0"))) {
            this.setEffect("BRIGHTNESS", 100);
          }
          this.c = (S(this.c) + S("%"));
          yield* this.Draw_text(this.c, (N(65) * N(G.Zoom_temp)), "L", this.x);
          this.setEffect("COLOR", 0);
          this.setEffect("BRIGHTNESS", 0);
          this.changeYBy((N(-22.4) * N(G.Zoom_temp)));
          if (!this.rt.warpActive) yield;
        }
        this.gotoXY((N((N(this.Dummy_X) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Dummy_Y) - N(45))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        if (B(compare(G.Dummy_damage, "0") < 0)) {
          this.setEffect("COLOR", 60);
          yield* this.Draw_text((S("+") + S(mathop("floor", mathop("abs", G.Dummy_damage)))), (N(80) * N(G.Zoom_temp)), "C", this.x);
          if (B(equals(this.a, "1"))) {
            this.changeYBy(-20);
            yield* this.Draw_text((S("DPS:") + S((S("+") + S(mathop("abs", G.DPS))))), (N(80) * N(G.Zoom_temp)), "C", this.x);
          }
        } else {
          this.setEffect("BRIGHTNESS", -100);
          yield* this.Draw_text(mathop("floor", G.Dummy_damage), (N(80) * N(G.Zoom_temp)), "C", this.x);
          if (B(equals(this.a, "1"))) {
            this.changeYBy(-20);
            yield* this.Draw_text((S("DPS:") + S(G.DPS)), (N(80) * N(G.Zoom_temp)), "C", this.x);
          }
        }
        // ダミーの移動パターン（スケジュール番号で切替。目標へ半分ずつ寄る）
        if (B(equals(this.a, "1"))) {
          this.Dummy_X = N(this.Dummy_X) + N((N((N(-550) - N(this.Dummy_X))) / N(2)));
          this.Dummy_Y = N(this.Dummy_Y) + N((N((N(400) - N(this.Dummy_Y))) / N(2)));
        }
        if (B(equals(this.a, "2"))) {
          this.b = mod((N(G.Menu.item(49)) * N(90)), 800);
          if (B(compare("400", this.b) < 0)) {
            this.b = (N((N(0) - N(this.b))) + N(800));
          }
          if (B(compare("200", this.b) < 0)) {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N((N(0) - N(this.b))) - N(150))) - N(this.Dummy_X))) / N(2)));
          } else {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N(this.b) - N(550))) - N(this.Dummy_X))) / N(2)));
          }
          if (B(compare(this.b, "100") < 0)) {
            this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(400) - N(this.b))) - N(this.Dummy_Y))) / N(2)));
          } else {
            if (B(compare(this.b, "300") < 0)) {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(300) + N((N(this.b) - N(100))))) - N(this.Dummy_Y))) / N(2)));
            } else {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(500) - N((N(this.b) - N(300))))) - N(this.Dummy_Y))) / N(2)));
            }
          }
        }
        if (B(equals(this.a, "3"))) {
          this.b = mod((N(G.Menu.item(49)) * N(90)), 1600);
          if (B(compare("800", this.b) < 0)) {
            this.b = (N((N(0) - N(this.b))) + N(1600));
          }
          if (B(compare(this.b, "200") < 0)) {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N(this.b) - N(550))) - N(this.Dummy_X))) / N(2)));
          } else {
            if (B(compare("300", this.b) < 0)) {
              if (B(compare(this.b, "400") < 0)) {
                this.Dummy_X = N(this.Dummy_X) + N((N((N((N(-50) - N(this.b))) - N(this.Dummy_X))) / N(2)));
              } else {
                if (B((compare("600", this.b) < 0)) && B(compare(this.b, "700") < 0)) {
                  this.Dummy_X = N(this.Dummy_X) + N((N((N((N(150) - N(this.b))) - N(this.Dummy_X))) / N(2)));
                }
              }
            }
          }
          if (B(compare("200", this.b) < 0)) {
            if (B(compare(this.b, "300") < 0)) {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(this.b) + N(200))) - N(this.Dummy_Y))) / N(2)));
            } else {
              if (B(compare("400", this.b) < 0)) {
                if (B(compare(this.b, "600") < 0)) {
                  this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(900) - N(this.b))) - N(this.Dummy_Y))) / N(2)));
                } else {
                  if (B(compare("700", this.b) < 0)) {
                    this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(-400) + N(this.b))) - N(this.Dummy_Y))) / N(2)));
                  }
                }
              }
            }
          }
        }
      }
      this.rotationStyle = "all around";
      this.setEffect("COLOR", 0);
      this.setEffect("BRIGHTNESS", 0);
  }

  // procedure: "Step %s %s"
  *Step(speed: any, num: any): ScriptGen {
    // Bullet_list 命令 "Step" の実体。IF_ACT のときだけ、弾の位置 Temp1_2[3..4] へ
    // 向き Temp1_2[num] 方向へ speed だけ進める（CS val の "C" なので FPS_temp 倍）。
      if (B(equals(this.IF_ACT, "1"))) {
        yield* this.CS_val("3", (N(mathop("sin", this.Temp1_2.item(num))) * N(speed)), "C");
        yield* this.CS_val("4", (N(mathop("cos", this.Temp1_2.item(num))) * N(speed)), "C");
      }
  }

  // procedure: "Search first [b] %s %s"
  *Search_first__b(type: any, sound: any): ScriptGen {
      // 最寄りのプレイヤーを探し、First number（ID）と First distance（距離）へ返す。
      // 結果はキャッシュされ、sound > 0 のとき、前回と type が違うとき、
      // または未探索（First number が "-"）のときだけ再探索する。
      // 探索は二乗距離で行い、最後に sqrt する（type "M" だけは早期 return のため
      // 二乗のまま返る。原作のクセ）。
      //   type "E": 敵（チームが違う） / "T": 味方（発射者以外） / "U": 同チーム /
      //   "M": 自分自身。候補は CLOUD の 16 番（Not hit）が "0" で、
      //   sound < 相手の 23 番（Sound）のものだけ。
      if (B(compare("0", sound) < 0) || B(equals(this.First_number, "-")) || !B(equals(this.First_type, type))) {
        const dist2 = (x1: any, y1: any, x2: any, y2: any) =>
          (N(x1) - N(x2)) * (N(x1) - N(x2)) + (N(y1) - N(y2)) * (N(y1) - N(y2));
        this.First_number = "0";
        this.First_distance = "99999999";
        if (B(equals(type, "M"))) {
          this.First_number = G.ID;
          this.First_distance = dist2(G.X, G.Y, this.Temp1_2.item(3), this.Temp1_2.item(4));
          this.First_type = type;
          return;
        }
        if (B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))) {
          this.e = "0";
          this.First_type = type;
          const records = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
          for (let i = 0; i < records; i++) {
            const base = N(this.e);
            if (B(equals(G.CLOUD.item(base + 16), "0"))) {
              this.f = dist2(G.CLOUD.item(base + 3), G.CLOUD.item(base + 4), this.Temp1_2.item(3), this.Temp1_2.item(4));
              const sameTeam = B(equals(this.Bullet_team_ID, G.CLOUD.item(base + 12)));
              const matches =
                (B(equals(type, "E")) && !sameTeam) ||
                (B(equals(type, "T")) && !B(equals(this.Temp1_2.item(1), G.CLOUD.item(base + 1))) && sameTeam) ||
                (B(equals(type, "U")) && sameTeam);
              if (B(compare(this.f, this.First_distance) < 0) && matches) {
                if (B(compare(sound, G.CLOUD.item(base + 23)) < 0)) {
                  this.First_number = G.CLOUD.item(base + 1);
                  this.First_distance = this.f;
                }
              }
            }
            this.e = N(this.e) + N(G.Number_of_data);
            if (!this.rt.warpActive) yield;
          }
        } else {
          // ダミーモード: ダミー人形との距離を返す
          this.First_number = G.ID;
          this.First_distance = dist2(this.Dummy_X, this.Dummy_Y, this.Temp1_2.item(3), this.Temp1_2.item(4));
        }
        this.First_distance = mathop("sqrt", this.First_distance);
      }
  }

  // procedure: "Damage %s %s %s %s %s %s %s %s %s"
  *Damage(damage: any, distance: any, all_attack: any, create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
      // 弾・爆発が自分に当たったかの判定とダメージ蓄積。
      // Temp1_2 は呼び出し側（Bullet action）が入れた弾レコードで、
      // [1]=所有者ID [3..4]=弾の位置。distance 0 は密着（判定なしで所有者を見て加算）、
      // all_attack 1 は範囲攻撃（Distance to bullet で測る）。
      // create_type "ND" は毎フレーム加算型（damage × FPS_temp）、"ON"/"ND" は
      // 末尾の Delete（＝生成物への変換）を呼ばない。
      if (B(equals(this.IF_ACT, "1"))) {
        if (B(compare(damage, "0") < 0)) {
          yield* this.Search_first__b("T", "-1");
        } else {
          yield* this.Search_first__b("E", "-1");
        }
        if (B(equals(distance, "0"))) {
          if (B(equals(this.Temp1_2.item(1), G.ID))) {
            const hittable = B(equals(G.Not_hit, "0")) ||
              (B(equals(G.Not_hit, "1")) && B(equals(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + 15), "1")));
            if (hittable) {
              if (B(equals(create_type, "ND"))) {
                this.Bullet_damage = N(this.Bullet_damage) + N(damage) * N(G.FPS_temp);
              } else {
                this.Bullet_damage = N(this.Bullet_damage) + N(damage);
              }
              this.Hit = "1";
            }
          }
        } else if (B(equals(all_attack, "1"))) {
          yield* this.Distance_to_bullet__e();
          if (B(compare(this.e, distance) < 0)) {
            const teamOk = (B(equals(this.First_number, G.ID)) && B(equals(G.Not_hit, "1"))) ||
              (compare("0", damage) < 0 && !B(equals(G.Team_ID, this.Bullet_team_ID))) ||
              (B(compare(damage, "0") < 0) && B(equals(G.Team_ID, this.Bullet_team_ID)));
            if (teamOk) {
              if (B(equals(create_type, "ND"))) {
                this.Bomb_damage = N(this.Bomb_damage) + N(damage) * N(G.FPS_temp);
              } else {
                this.Bomb_damage = N(this.Bomb_damage) + N(damage);
              }
              this.Hit = "1";
              this.Hit_ID = this.Temp1_2.item(1);
            }
          }
        } else {
          if (B(compare(this.First_distance, distance) < 0)) {
            const teamOk = B(equals(this.First_number, G.ID)) &&
              (B(equals(G.Not_hit, "1")) ||
                (compare("0", damage) < 0 && !B(equals(G.Team_ID, this.Bullet_team_ID))) ||
                (B(compare(damage, "0") < 0) && B(equals(G.Team_ID, this.Bullet_team_ID))));
            if (teamOk) {
              if (B(equals(create_type, "ND"))) {
                this.Bullet_damage = N(this.Bullet_damage) + N(damage) * N(G.FPS_temp);
              } else {
                this.Bullet_damage = N(this.Bullet_damage) + N(damage);
              }
              this.Hit = "1";
              this.Hit_ID = this.Temp1_2.item(1);
            }
          }
        }
        // 最寄りプレイヤーが範囲内なら被弾マーカーを立て、生成物へ変換する
        if (B(compare(this.First_distance, distance) < 0)) {
          if (B(equals(G.Not_hit, "1"))) G.Menu.replace(1, "5");
          if (B(!B(B(equals(create_type, "ND")) || B(equals(create_type, "ON"))))) {
            yield* this.Delete(create_type, val1, val2, val3, val4, val5);
          }
        }
      }
  }

  // procedure: "Delete %s %s %s %s %s %s"
  *Delete(create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
      // 弾を削除予約（a = 弾レコードの位置。呼び出し側が入れる）し、
      // 代わりの生成物（爆発・アイテム等）を Create で置く。
      if (B(equals(this.IF_ACT, "1"))) {
        if (B(!this.Delete_bullet.contains(this.a))) {
          this.Delete_bullet.add(this.a);
        }
        yield* this.Create(create_type, val1, val2, val3, val4, val5);
      }
  }

  // procedure: "Create %s %s %s %s %s %s"
  *Create(create_type: any, temp1: any, temp2: any, temp3: any, temp4: any, temp5: any): ScriptGen {
      // 弾の消滅・命中時に生成物（爆発、ガード、ドロップ等）を Bullet_and_effect へ追加する。
      // レコードは10フィールド固定: [所有者, 種別, X, Y, 向き, 値1..値5]。
      // Temp1_2 は元の弾レコード（[1]=所有者 [3..4]=位置 [5]=向き）。
      // 特殊種別はここで分岐し、どれにも当たらなければ素通しで追加する。
      if (B(equals(this.IF_ACT, "1"))) {
        if (B(!B(B(equals(create_type, "")) || B(equals(create_type, "-"))))) {
          if (S(create_type).toLowerCase().includes(S("爆発").toLowerCase())) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "爆発");
          }
          if (S(create_type).toLowerCase().includes(S("ガス").toLowerCase())) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "噴霧");
          }
          const ox = this.Temp1_2.item(3), oy = this.Temp1_2.item(4), odir = this.Temp1_2.item(5), owner = this.Temp1_2.item(1);
          if (B(equals(create_type, "BSガード"))) {
            yield* this.Make_sound(ox, oy, "BSガード");
            this.Temp1 = "A";
            // 50グリッドへスナップしたマスにガードを置く
            this.Temp2 = Math.round(N((N(ox) - N(mathop("sin", odir)) * 20) / 50));
            this.Temp3 = Math.round(N((N(oy) - N(mathop("cos", odir)) * 20) / 50));
            // ここは9フィールドだけ追加し、10番目は Create guard がガード番号を入れる
            G.Bullet_and_effect.add(owner);
            G.Bullet_and_effect.add("BSガード");
            G.Bullet_and_effect.add(N(this.Temp2) * 50);
            G.Bullet_and_effect.add(N(this.Temp3) * 50);
            G.Bullet_and_effect.add("90");
            G.Bullet_and_effect.add("0");
            G.Bullet_and_effect.add("0");
            G.Bullet_and_effect.add("0");
            G.Bullet_and_effect.add("0");
            yield* this.Create_guard(S(this.Temp2) + S(S("/") + S(this.Temp3)));
            return;
          }
          if (B(equals(create_type, "シールドファンネル"))) {
            yield* this.Make_sound(ox, oy, "シールドファンネル");
            this.Temp1 = N(Math.round(N(N(odir) / 45))) * 45;
            for (let i = 0; i < 2; i++) {
              yield* this.Fire(owner, "シールドファンネル",
                N(ox) + N(mathop("sin", this.Temp1)) * 36, N(oy) + N(mathop("cos", this.Temp1)) * 36,
                this.Temp1, this.Temp1, "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + 180;
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "ガード破壊"))) {
            if (B(equals(G.Lag_cutter, "0"))) {
              for (let i = 0; i < 5; i++) {
                yield* this.Fire(owner, "ガード欠片",
                  N(ox) + N(N(mathop("sin", odir)) * 15 + N(random(-8, 8))),
                  N(oy) + N(N(mathop("cos", odir)) * 15 + N(random(-8, 8))),
                  random(0, 360), random(0, 360), random(8, 12), "0", random(90, 110), this.Temp2_2.item(8));
                if (!this.rt.warpActive) yield;
              }
            }
            return;
          }
          if (B(equals(create_type, "ガードレーザー"))) {
            yield* this.Make_sound(ox, oy, "反撃レーザー");
            yield* this.Fire(owner, "ガードレーザー",
              N(ox) + N(mathop("sin", odir)) * 36, N(oy) + N(mathop("cos", odir)) * 36,
              N(odir) + N(random(-15, 15)), "15", "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "BPレーザー"))) {
            yield* this.Fire(owner, "BPレーザー",
              N(ox) + N(mathop("sin", odir)) * 36, N(oy) + N(mathop("cos", odir)) * 36,
              odir, temp1, "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "トリック"))) {
            yield* this.Make_sound(ox, oy, "爆発");
            yield* this.Fire(owner, "フラッシュ爆発",
              N(ox) + N(random(-100, 100)), N(oy) + N(random(-100, 100)),
              "0", temp1, temp2, "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "Money"))) {
            yield* this.Fire("0000", "Money", ox, oy, random(0, 360), random(5, 10), "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "拡散爆発"))) {
            this.Temp1 = odir;
            const cnt = Math.max(0, Math.floor(N(temp2)));
            for (let i = 0; i < cnt; i++) {
              yield* this.Fire(owner, temp1,
                N(ox) + N(mathop("sin", this.Temp1)) * 20, N(oy) + N(mathop("cos", this.Temp1)) * 20,
                this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + 360 / N(temp2);
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "スパイク爆発"))) {
            this.Temp1 = odir;
            for (let i = 0; i < 5; i++) {
              yield* this.Fire(owner, "Gobo spike", ox, oy, this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + 72;
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "クレイモア爆発"))) {
            for (let i = 0; i < 10; i++) {
              this.Temp1 = N(odir) + N(random(-30, 30));
              yield* this.Fire(owner, "鉄球", ox, oy, this.Temp1, temp1, temp2,
                N(temp3) + N(random(-20, 20)) / 10, temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "鉄球爆発"))) {
            const cnt = Math.max(0, Math.floor(N(temp5)));
            for (let i = 0; i < cnt; i++) {
              this.Temp1 = random(1, 360);
              yield* this.Fire(owner, "鉄球", ox, oy, this.Temp1, temp1, temp2,
                N(temp3) + N(random(-20, 20)) / 10, temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "飛び散り爆発"))) {
            yield* this.Fire(owner, "爆発", ox, oy, odir, temp1, temp2, temp3, temp4, temp5);
            for (let i = 0; i < 6; i++) {
              this.Temp1 = random(1, 360);
              yield* this.Fire(owner, "飛び散りボム", ox, oy, this.Temp1, this.Temp1, "2", "8", "10", "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "ラピッドレーザーの光"))) {
            // X と Y で別々に乱数を振る（原作通り）
            yield* this.Fire(owner, "ラピッドレーザーの光",
              N(ox) + N(mathop("sin", N(odir) + N(random(-120, 120)))) * N(random(-75, -10)),
              N(oy) + N(mathop("cos", N(odir) + N(random(-120, 120)))) * N(random(-75, -10)),
              odir, temp1, temp2, temp3, temp4, temp5);
            return;
          }
          yield* this.Fire(owner, create_type, ox, oy, odir, temp1, temp2, temp3, temp4, temp5);
        }
      }
  }

  // procedure: "CS val %s %s %s"
  *CS_val(number: any, degree: any, type: any): ScriptGen {
    // Temp1_2 専用の値操作（IF_ACT が立つときだけ効く）。type の意味:
    // "C" = += degree × FPS_temp、"S" = 代入、"M" = += degree、"*" = 乗算、
    // "G<nn>" = degree 番の値を nn 刻みに丸めた先へスナップ（差が nn を超えるときだけ）、
    // 数値 = その数で割った割合で接近する。
      if (B(equals(this.IF_ACT, "1"))) {
        if (B(equals(type, "C"))) {
          this.Temp1_2.replace(number, (N(this.Temp1_2.item(number)) + N((N(degree) * N(G.FPS_temp)))));
        } else {
          if (B(equals(type, "S"))) {
            this.Temp1_2.replace(number, degree);
          } else {
            if (B(equals(type, "M"))) {
              this.Temp1_2.replace(number, (N(this.Temp1_2.item(number)) + N(degree)));
            } else {
              if (B(equals(type, "*"))) {
                this.Temp1_2.replace(number, (N(this.Temp1_2.item(number)) * N(degree)));
              } else {
                if (B(equals(letterOf(type, 1), "G"))) {
                  this.Temp1 = (S(letterOf(type, 2)) + S(letterOf(type, 3)));
                  this.Temp2 = (N(Math.round(N((N(this.Temp1_2.item(degree)) / N(this.Temp1))))) * N(this.Temp1));
                  if (B((compare(this.Temp1, mathop("abs", (N(this.Temp1_2.item(number)) - N(this.Temp1_2.item(degree))))) < 0))) {
                    this.Temp1_2.replace(number, this.Temp2);
                  }
                } else {
                  this.Temp1_2.replace(number, (N(this.Temp1_2.item(number)) + N((N((N((N(degree) - N(this.Temp1_2.item(number)))) / N(type))) * N(G.FPS_temp)))));
                }
              }
            }
          }
        }
      }
  }

  // procedure: "Distance to bullet [e]"
  *Distance_to_bullet__e(): ScriptGen {
      // 自分（またはダミー）から弾（Temp1_2[3..4]）までの距離を e へ返す。
      if (B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))) {
        this.e = mathop("sqrt", N(N(G.X) - N(this.Temp1_2.item(3))) * N(N(G.X) - N(this.Temp1_2.item(3))) + N(N(G.Y) - N(this.Temp1_2.item(4))) * N(N(G.Y) - N(this.Temp1_2.item(4))));
      } else {
        this.e = mathop("sqrt", N(N(this.Dummy_X) - N(this.Temp1_2.item(3))) * N(N(this.Dummy_X) - N(this.Temp1_2.item(3))) + N(N(this.Dummy_Y) - N(this.Temp1_2.item(4))) * N(N(this.Dummy_Y) - N(this.Temp1_2.item(4))));
      }
  }

  // procedure: "Player shot %s %s %s %s"
  *Player_shot(weapon: any, create_type: any, sound: any, direction: any): ScriptGen {
      // 他プレイヤー（またはスキル・ギミック）の発射を再現する。
      // モードは f で切り替わる: "0" はスキル/ギミック（c が種別番号）、
      // "2" はチャージ弾の後始末、"1" は通常発射（Load cloud data が使う）。
      // Pickupped は発射者のレコード（62フィールド）。
      if (B(equals(this.f, "0"))) {
        if (B(compare("899", this.c) < 0)) {
          // ---- スキル発動（c = 900 + スキル番号） ----
          if (this.Skill_counter.contains(this.Pickupped.item(1))) {
            this.Temp1 = this.Skill_counter.itemNum(this.Pickupped.item(1));
            this.Skill_counter.replace(N(this.Temp1) + 1, N(this.Skill_counter.item(N(this.Temp1) + 1)) + 1);
            this.Temp2 = this.Skill_counter.item(N(this.Temp1) + 1);
            // 10回目以降はクールダウンが 90 → 9000 に伸びる
            this.Skill_counter.replace(N(this.Temp1) + 2, B(compare(this.Temp2, "10") < 0) ? "90" : "9000");
          } else {
            this.Skill_counter.add(this.Pickupped.item(1));
            this.Skill_counter.add("1");
            this.Skill_counter.add("300");
            this.Temp2 = "1";
          }
          if (B(compare(this.Temp2, "10") < 0)) {
            yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), "スキル使用");
            yield* this.Fire(this.Pickupped.item(1), "スキル発動", N(this.Pickupped.item(3)) + N(random(-20, 20)), N(this.Pickupped.item(4)) + N(random(-20, 20)), random(1, 360), "100", "0", "0", "0", "0");
            // Skill_2 は1スキル15フィールド。偶数オフセットに効果名、奇数に値
            this.c = N(N(this.c) - 900) * 15;
            this.Temp2 = "2";
            for (let i = 0; i < 3; i++) {
              this.Temp2 = N(this.Temp2) + 2;
              this.Temp1 = G.Skill_2.item(N(this.c) + N(this.Temp2));
              if (B(!B(equals(this.Temp1, "")))) {
                if (B(equals(this.Temp1, "狙撃ワープ"))) {
                  yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), "ワープ");
                  if (B(equals(this.Pickupped.item(1), G.ID)) && B(!B(equals(G.Sniping_player, "0000")))) {
                    this.Temp3 = G.ID_num.item(G.IDs.itemNum(G.Sniping_player));
                    if (B(compare("400", G.CLOUD.item(N(this.Temp3) + 2)) < 0)) {
                      G.X = G.CLOUD.item(N(this.Temp3) + 2);
                      G.Y = G.CLOUD.item(N(this.Temp3) + 3);
                    }
                  }
                } else if (this.Bullet_name.contains(this.Temp1)) {
                  // 弾として撃てる効果は Player shot を再帰して撃つ
                  this.Temp3 = "";
                  if (B(equals(this.Temp1, "スモーク"))) this.Temp3 = "爆発";
                  if (B(equals(this.Temp1, "スーパーバリア"))) this.Temp3 = "バリア";
                  if (B(equals(this.Temp1, "マキビシ")) || B(equals(this.Temp1, "スパイクボール")) || B(equals(this.Temp1, "ゴ棒"))) this.Temp3 = "投げる";
                  if (B(equals(this.Temp1, "ヒーリングゾーン")) || B(equals(this.Temp1, "神秘のトーテム")) || B(equals(this.Temp1, "デストロイヤー"))) this.Temp3 = "設置";
                  this.f = "1";
                  yield* this.Player_shot(this.Temp1, G.Skill_2.item(N(this.c) + N(N(this.Temp2) + 1)), this.Temp3, this.Pickupped.item(5));
                } else if (B(equals(G.ID, this.Pickupped.item(1)))) {
                  yield* this.Put_buff(this.Temp1, G.Skill_2.item(N(this.c) + N(N(this.Temp2) + 1)));
                }
              }
              if (!this.rt.warpActive) yield;
            }
          }
        } else {
          // ---- マップギミック（c = 800 + ギミック番号） ----
          this.c = G.Wall___object.itemNum(this.Gimmick_wall.item(N(this.c) - 800));
          if (B(compare(G.Wall___object.item(N(this.c) + 5), "0") < 0)) {
            this.Temp1 = G.Wall___object.item(N(this.c) + 1);
            this.g = N(G.Wall___object.item(N(this.c) + 2)) * 50;
            this.h = N(G.Wall___object.item(N(this.c) + 3)) * 50;
            if (B(equals(this.Temp1, "20"))) { this.Temp2 = "450"; this.Temp3 = "爆発"; this.Temp4 = "フラッシュ爆発"; }
            if (B(equals(this.Temp1, "21"))) { this.Temp2 = "600"; this.Temp3 = "爆発"; this.Temp4 = "回復フラッシュ爆発"; }
            if (B(equals(this.Temp1, "22"))) { this.Temp2 = "210"; this.Temp3 = "レーザーキャノン"; this.Temp4 = "レーザーギミック"; }
            if (B(equals(this.Temp1, "24"))) { this.Temp2 = "600"; this.Temp3 = "起動"; this.Temp4 = "エネルギーボール"; }
            if (B(equals(this.Temp1, "28"))) {
              this.Temp2 = "1200"; this.Temp3 = "ジェム破壊"; this.Temp4 = "ジェムエネルギー";
              // ジェムは自陣側では壊せない（R は左半分 x<3200、B は右半分が自陣）
              const ownSide = (B(equals(letterOf(this.Pickupped.item(12), 1), "1")) && B(compare(this.g, "3200") < 0)) ||
                (B(equals(letterOf(this.Pickupped.item(12), 1), "2")) && B(compare("3200", this.g) < 0));
              if (ownSide) return;
              G.MVPpoint.add(this.Pickupped.item(1));
              G.MVPpoint.add(G.TEAMMODE_2.item(16));
              if (B(equals(letterOf(this.Pickupped.item(12), 1), "1"))) {
                G.TEAMMODE_2.replace(3, N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(16)));
              } else {
                G.TEAMMODE_2.replace(4, N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(16)));
              }
            }
            yield* this.Make_sound(this.g, this.h, this.Temp3);
            G.Wall___object.replace(N(this.c) + 5, this.Temp2);
            if ((B(equals(this.Temp1, "24")) && B(equals(this.Pickupped.item(1), G.ID))) || B(!B(equals(this.Temp1, "24")))) {
              if (B(equals(this.Pickupped.item(1), G.ID))) {
                yield* this.Get_mission_point("Gimmick", "1");
              }
              G.Bullet_and_effect.add(this.Pickupped.item(1));
              G.Bullet_and_effect.add(this.Temp4);
              if (B(equals(this.Temp1, "22"))) {
                G.Bullet_and_effect.add(N(this.g) + N(mathop("sin", G.Wall___object.item(N(this.c) + 4))) * 36);
                G.Bullet_and_effect.add(N(this.h) + N(mathop("cos", G.Wall___object.item(N(this.c) + 4))) * 36);
              } else {
                G.Bullet_and_effect.add(this.g);
                G.Bullet_and_effect.add(this.h);
              }
              G.Bullet_and_effect.add(G.Wall___object.item(N(this.c) + 4));
              // 16.9 で if 連鎖から else 入れ子へ再編（20/21/22 以外は 0,0。旧 24/28 の個別分岐は消滅）
              if (B(equals(this.Temp1, "20"))) { G.Bullet_and_effect.add("25"); G.Bullet_and_effect.add("170"); }
              else if (B(equals(this.Temp1, "21"))) { G.Bullet_and_effect.add("-10"); G.Bullet_and_effect.add("140"); }
              else if (B(equals(this.Temp1, "22"))) { G.Bullet_and_effect.add("30"); G.Bullet_and_effect.add("0"); }
              else { G.Bullet_and_effect.add("0"); G.Bullet_and_effect.add("0"); }
              for (let z = 0; z < 3; z++) { G.Bullet_and_effect.add("0"); if (!this.rt.warpActive) yield; }
            }
          }
        }
      } else if (B(equals(this.f, "2"))) {
        if (B(equals(this.c, "899"))) {
          // チャージ弾の消去: Charge が一致するレコードを1件削除する
          this.f = "0";
          const records = Math.max(0, Math.floor(N(G.Bullet_and_effect.length) / 10));
          for (let i = 0; i < records; i++) {
            if (B(equals(G.Bullet_and_effect.item(N(this.f) + 6), G.Charge))) {
              for (let j = 0; j < 10; j++) {
                G.Bullet_and_effect.delete(N(this.f) + 1);
                if (!this.rt.warpActive) yield;
              }
              return;
            }
            this.f = N(this.f) + 10;
            if (!this.rt.warpActive) yield;
          }
        } else {
          // アイテムドロップ
          yield* this.Fire(this.Pickupped.item(1), "Drop item", this.Pickupped.item(3), this.Pickupped.item(4), 360 / (100 / N(S(letterOf(G.Charge, 2)) + S(letterOf(G.Charge, 3)))), G.Charge, this.c, 7 / (9 / N(letterOf(G.Charge, 1))) + 3, "0", "0");
        }
      } else {
        // ---- 通常発射: 音が届く/見える範囲か（g）で生成を間引く ----
        if (G.Remaining_bullet.contains(weapon)) {
          this.g = "1";
        } else if (B(equals(weapon, "Chat"))) {
          this.g = B(equals(N(compare(G.X, "400") < 0) - 0, N(compare(this.Pickupped.item(3), "400") < 0) - 0)) ? "1" : "0";
        } else {
          this.f = N(G.X) - N(this.Pickupped.item(3));
          this.h = N(G.Y) - N(this.Pickupped.item(4));
          if (B(compare(mathop("sqrt", N(this.f) * N(this.f) + N(this.h) * N(this.h)), "500") < 0)) {
            this.g = "1";
          } else if (B(compare(mathop("abs", N(mod(N(N(mathop("atan", N(this.f) / N(this.h))) + N(compare(this.h, "0") < 0) * 180 - N(direction)) + 180, 360)) - 180), "60") < 0)) {
            this.g = "1";
          } else {
            this.g = "0";
            if (B(compare(G.X, "400") < 0)) {
              // Gライフクリスタルの近くで撃たれた弾は例外的に生成する
              if (G.Bullet_damage.contains(weapon)) {
                this.a = "0";
                const records = Math.max(0, Math.floor(N(G.Bullet_and_effect.length) / 10));
                for (let i = 0; i < records; i++) {
                  if (B(equals(G.Bullet_and_effect.item(N(this.a) + 2), "Gライフクリスタル"))) {
                    if (B(compare(mathop("abs", N(this.Pickupped.item(3)) - N(G.Bullet_and_effect.item(N(this.a) + 3))), "350") < 0) &&
                        B(compare(mathop("abs", N(this.Pickupped.item(4)) - N(G.Bullet_and_effect.item(N(this.a) + 4))), "350") < 0)) {
                      this.g = "1";
                    }
                  }
                  this.a = N(this.a) + 10;
                  if (!this.rt.warpActive) yield;
                }
              }
            } else if (B(equals(G.Lag_cutter, "0"))) {
              if (B(compare("800", N(mathop("abs", G.Camera_x)) + N(mathop("abs", G.Camera_y))) < 0)) {
                this.f = N(G.Camera_x) - N(this.Pickupped.item(3));
                this.h = N(G.Camera_y) - N(this.Pickupped.item(4));
                if (B(compare(mathop("sqrt", N(this.f) * N(this.f) + N(this.h) * N(this.h)), "500") < 0)) {
                  this.g = "1";
                }
              }
            }
          }
        }
        if (B(equals(G.Not_attack, "0"))) {
          yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), sound);
        }
        if (B(equals(this.g, "1"))) {
          this.f = G.Bullet_and_effect.length;
          yield* this.Shot_create(weapon, create_type, direction);
          if (S(create_type).toLowerCase().includes(S("チャージ").toLowerCase())) {
            // チャージ弾は生成後に威力フィールドへチャージ量を織り込む
            this.Temp1 = G.Item_list.item(N(G.Weapon.item(G.Weapon_name.itemNum(weapon))) + 1);
            this.Temp2 = S(this.Temp1).length;
            const powerTail = S(letterOf(this.Temp1, N(this.Temp2) - 6)) + S(S(letterOf(this.Temp1, N(this.Temp2) - 5)) + S(letterOf(this.Temp1, N(this.Temp2) - 4)));
            const baseVal = N(S(letterOf(create_type, 6)) + S(S(letterOf(create_type, 7)) + S(letterOf(create_type, 8)))) - 100;
            G.Bullet_and_effect.replace(N(this.f) + N(letterOf(create_type, 5)), baseVal + N(G.Charge) * (N(powerTail) - 100) / 100);
          }
        }
      }
  }

  // procedure: "Break wall [b] %s %s %s %s %s %s"
  *Break_wall__b(create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
    // Bullet_list 命令 "Break wall" の実体。弾のグリッド位置が壁/ガードに当たれば
    // Delete（削除予約 + 生成物）へ渡す。
      if (B(equals(this.IF_ACT, "1"))) {
        yield* this.Bullet_wall_2((S(Math.round(N((N(this.Temp1_2.item(3)) / N(50))))) + S((S("/") + S(Math.round(N((N(this.Temp1_2.item(4)) / N(50)))))))), "1");
        if (B(equals(this.Bullet_wall, "1"))) {
          yield* this.Delete(create_type, val1, val2, val3, val4, val5);
        }
      }
  }

  // procedure: "Set bullet val %s"
  *Set_bullet_val(v_length: any): ScriptGen {
      // Bullet_list の現在位置（d）から v_length 件を読み、Temp2_2 へ展開する。
      // "[nn" で始まる項目は Temp1_2 の nn 番への参照として解決する。
      // 読み終わると c（消費カウンタ）が v_length 進む。
      this.Temp2_2.deleteAll();
      this.e = "0";
      const cnt = Math.max(0, Math.floor(N(v_length)));
      for (let i = 0; i < cnt; i++) {
        this.e = N(this.e) + 1;
        this.f = G.Bullet_list.item(N(this.d) + N(this.e));
        if (B(equals(letterOf(this.f, 1), "["))) {
          this.Temp2_2.add(this.Temp1_2.item(S(letterOf(this.f, 2)) + S(letterOf(this.f, 3))));
        } else {
          this.Temp2_2.add(this.f);
        }
        if (!this.rt.warpActive) yield;
      }
      this.c = N(this.c) + N(v_length);
  }

  // procedure: "Weapon motion %b %b %b %b"
  *Weapon_motion(Attack_ok: any, Full: any, Scoping: any, Click: any): ScriptGen {
      // 武器の構え・発射・切替の状態機械（毎フレーム呼ばれる）。
      // a は現在の武器種別文字列（呼び出し側が入れる）、Motion は
      // [1]=構え位置 [2]=モーション種別 [3]=向き [10]=反動。
      // 発射可否は Shot の c フラグで受け取る。末尾で常に Menu[36]（バースト間隔）を進める。
      this.c = "0";
      if (B(equals(G.Menu.item(17), "1"))) {
        // ---- 武器切替中: Motion[1] が -62 に達したら Shot して持ち替える ----
        if (B(equals(this.a, "サブ"))) {
          G.Motion.replace(2, "5");
        } else if (B(equals(this.a, "戦車サブ"))) {
          G.Motion.replace(1, "-62");
          G.Motion.replace(2, "8");
        } else if (B(equals(this.a, "シールドキャノンサブ"))) {
          G.Motion.replace(1, "-62");
          G.Motion.replace(2, "7");
        }
        if (B(compare("-62", G.Motion.item(1)) < 0)) {
          G.Motion.replace(1, N(G.Motion.item(1)) - 510 / N(G.FPS));
        } else {
          G.Motion.replace(1, "-62");
          yield* this.Shot__c(G.Inventory, Full);
          G.Menu.replace(17, "0");
          G.Inventory_2.replace(31, G.Menu.item(18));
          G.Inventory = N(N(G.Inventory_2.item(31)) - 1) * 6;
        }
      } else {
        if (S(this.a).toLowerCase().includes(S("サブ").toLowerCase()) && B(Attack_ok) && B(Full) && B(Click)) {
          // ---- サブ武器の連射: Menu[75] の間隔で撃つ ----
          if (B(equals(this.a, "戦車サブ"))) {
            G.Motion.replace(1, "-62");
            G.Motion.replace(2, "8");
          } else if (B(equals(this.a, "シールドキャノンサブ"))) {
            G.Motion.replace(1, "0");
            G.Motion.replace(2, "7");
          } else {
            if (B(!B(equals(G.Motion.item(2), "5")))) G.Motion.replace(1, "0");
            G.Motion.replace(2, "5");
          }
          G.Menu.replace(75, N(G.Menu.item(75)) - N(G.FPS_temp));
          if (B(compare(G.Menu.item(75), "0") < 0)) {
            if (B(compare("-62", G.Motion.item(1)) < 0)) {
              G.Motion.replace(1, N(G.Motion.item(1)) - 510 / N(G.FPS));
            } else {
              G.Menu.replace(75, "3");
              G.Motion.replace(1, "0");
              yield* this.Shot__c(G.Inventory, Full);
            }
          }
        } else if (B(!S(this.a).toLowerCase().includes(S("サブ").toLowerCase())) &&
            (compare("0", this.Hold_click) < 0 || (B(equals(this.Hold_click, "0")) && (B(Scoping) || B(equals(G.Menu.item(66), "1")) || B(Click))))) {
          // ---- メイン武器: 長押しで構えが進み、閾値を超えたら発射可能になる ----
          const gateOpen = compare("0", G.Menu.item(53)) < 0 ||
            (((B(Attack_ok) || (B(!B(Attack_ok)) && B(equals(this.a, "パーティー")))) && B(Click)) || B(Scoping)) ||
            compare("0", G.Menu.item(35)) < 0;
          if (gateOpen) {
            this.Hold_click = N(this.Hold_click) + 1;
            if (B(compare(N(0.118) * N(G.FPS), this.Hold_click) < 0)) {
              this.b = G.Motion.item(2);
              if (B(equals(S(this.b).length, "1"))) this.b = S("0") + S(this.b);
              if (B(!S("01 02 05 06 13 14 15").toLowerCase().includes(S(this.b).toLowerCase()))) {
                G.Motion.replace(1, "0");
              }
              if (S(this.a).toLowerCase().includes(S("剣").toLowerCase()) || S(this.a).toLowerCase().includes(S("近接").toLowerCase())) {
                // 近接: Menu[53]（溜め）が残っていれば振り、無ければ構える
                if (B(compare("0", G.Menu.item(53)) < 0)) {
                  yield* this.CSM_menu("53", "-1", "C", "0");
                  G.Motion.replace(1, N(G.Motion.item(1)) - 1500 / N(G.FPS));
                  G.Motion.replace(2, "5");
                  if (B(compare(G.Motion.item(1), "-124") < 0)) G.Motion.replace(1, "-124");
                } else {
                  if (B(Scoping)) {
                    yield* this.Put_buff("耐弾", "5");
                    G.Motion.replace(2, "12");
                  } else {
                    G.Motion.replace(2, "5");
                  }
                  G.Motion.replace(1, "0");
                }
                if (B(Click) && B(Attack_ok)) {
                  yield* this.Shot__c(G.Inventory, Full);
                }
                if (B(equals(this.c, "1"))) {
                  G.Menu.replace(53, "8");
                  yield* this.Put_buff("疲労", G.Inventory_2.item(N(G.Inventory) + 4));
                }
              } else {
                // 種別ごとの構えモーション
                if (S(this.a).toLowerCase().includes(S("片手銃").toLowerCase())) G.Motion.replace(2, "1");
                if (S(this.a).toLowerCase().includes(S("ライフル").toLowerCase())) G.Motion.replace(2, "2");
                if (S(this.a).toLowerCase().includes(S("ランチャー").toLowerCase())) G.Motion.replace(2, "6");
                if (S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase())) {
                  G.Charge = "01";
                  if (B(equals(G.Motion.item(10), "0"))) {
                    G.Motion.replace(2, "15");
                  } else if (B(equals(G.Menu.item(35), "1"))) {
                    G.Charge = "02";
                    G.Motion.replace(2, "13");
                  } else {
                    G.Motion.replace(2, "14");
                  }
                }
                if (S(this.a).toLowerCase().includes(S("シールドキャノン").toLowerCase())) {
                  G.Motion.replace(1, "-62");
                  G.Motion.replace(2, "7");
                }
                if (S(this.a).toLowerCase().includes(S("戦車").toLowerCase())) {
                  G.Motion.replace(1, "-62");
                  G.Motion.replace(2, "8");
                }
                if (B(compare("-62", G.Motion.item(1)) < 0)) {
                  G.Motion.replace(1, N(G.Motion.item(1)) - 782 / N(G.FPS));
                } else {
                  G.Motion.replace(1, "-62");
                  const canFire = (B(Click) && B(Attack_ok) &&
                      (B(equals(G.Mobile_2.item(23), "0")) || (B(equals(G.Mobile_2.item(23), "1")) && B(compare("100", G.Mobile_2.item(24)) < 0)))) ||
                    (compare("0", G.Menu.item(35)) < 0 && compare(G.Menu.item(36), "1") < 0);
                  if (canFire) {
                    if (S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase())) {
                      if (B(compare(G.Menu.item(36), "1") < 0)) {
                        G.Menu.replace(36, N(S(letterOf(this.a, N(S(this.a).length) - 3)) + S(letterOf(this.a, N(S(this.a).length) - 2))) - 10);
                        yield* this.Shot__c(G.Inventory, compare("0", G.Inventory_2.item(N(G.Inventory) + 3)) < 0);
                      }
                    } else {
                      yield* this.Shot__c(G.Inventory, Full);
                      // バースト/二丁拳銃は Menu[35] の残弾数で連射を管理する
                      if (S(this.a).toLowerCase().includes(S("バースト").toLowerCase()) || S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase())) {
                        if (B(Full)) {
                          G.Menu.replace(35, S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase()) ? "2" : letterOf(this.a, N(S(this.a).length) - 1));
                        }
                        if (compare("0", G.Menu.item(35)) < 0 && compare(G.Menu.item(36), "1") < 0) {
                          G.Menu.replace(35, N(G.Menu.item(35)) - 1);
                          G.Menu.replace(36, letterOf(this.a, S(this.a).length));
                        }
                      }
                    }
                    if (B(equals(this.c, "1")) && B(!B(equals(G.Inventory_2.item(N(G.Inventory) + 1), "戦車重機関銃")))) {
                      G.Motion.replace(10, "-10");
                    }
                  } else if (S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase())) {
                    if (B(!B(Full)) && compare("0", G.Inventory_2.item(N(G.Inventory) + 3)) < 0) {
                      G.Inventory_2.replace(N(G.Inventory) + 3, 0 - N(G.Inventory_2.item(N(G.Inventory) + 3)));
                    }
                  }
                }
              }
            }
          } else {
            // 短いタップで満タンのサブ武器へ切り替える
            if (B(!B(B(equals(G.Menu.item(6), "3")) && compare("0", G.Menu.item(7)) < 0)) &&
                compare("0", this.Hold_click) < 0 && compare(this.Hold_click, N(0.176) * N(G.FPS)) < 0) {
              if (B(equals(this.Mouse_touch, "Shot")) && B(!this.rt.keyIsPressed(S("space")))) {
                if (B(equals(G.Mobile_2.item(23), "0")) || (B(equals(G.Mobile_2.item(23), "1")) && B(compare(G.Mobile_2.item(24), "100") < 0))) {
                  this.c = "5";
                  this.d = "-1";
                  for (let i = 0; i < 5; i++) {
                    this.c = N(this.c) - 1;
                    const slotBase = N(this.c) * 6;
                    if (S(G.Inventory_2.item(slotBase + 2)).toLowerCase().includes(S("サブ").toLowerCase()) &&
                        B(!B(compare(G.Inventory_2.item(slotBase + 3), G.Inventory_2.item(slotBase + 4)) < 0))) {
                      this.d = this.c;
                    }
                    if (!this.rt.warpActive) yield;
                  }
                  this.d = N(this.d) + 1;
                  if (B(!B(equals(this.d, "0")))) {
                    this.b = N(N(this.d) - 1) * 6;
                    this.a = G.Inventory_2.item(N(this.b) + 2);
                    if (B(!B(equals(G.Motion.item(2), "5")))) G.Motion.replace(1, "0");
                    G.Menu.replace(17, "1");
                    G.Menu.replace(18, G.Inventory_2.item(31));
                    G.Inventory_2.replace(31, this.d);
                  }
                }
              }
            }
            this.Hold_click = "0";
          }
        }
        // ---- 待機・特殊武器モーション ----
        const idleGate = B(equals(this.a, "")) ||
          (B(!B(Scoping)) && (((B(!B(Click)) || (B(Click) && B(equals(G.Special_weapon, "0")) && compare("0", G.Menu.item(64)) < 0)) || B(!B(Attack_ok))) && compare(G.Menu.item(36), "1") < 0));
        if (idleGate) {
          if (B(equals(G.Special_weapon, "0")) && compare("0", G.Menu.item(64)) < 0) {
            // 特殊武器の使用モーション（Menu[64] が種別）
            if (B(equals(G.Menu.item(64), "1"))) { G.Motion.replace(1, "62"); G.Motion.replace(2, "9"); }
            if (B(equals(G.Menu.item(64), "2"))) { G.Motion.replace(1, "0"); G.Motion.replace(2, "10"); }
            if (B(equals(G.Menu.item(64), "3"))) { G.Motion.replace(1, "90"); G.Motion.replace(2, "11"); }
            if (B(equals(G.Menu.item(64), "4"))) { G.Motion.replace(1, "0"); G.Motion.replace(2, "16"); }
            if (B(equals(G.Menu.item(64), "5"))) { G.Motion.replace(1, "0"); G.Motion.replace(2, "17"); }
            G.Menu.replace(46, "1");
            G.Menu.replace(64, "0");
          } else {
            if (S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase())) {
              if (B(!B(Full)) && compare("0", G.Inventory_2.item(N(G.Inventory) + 3)) < 0) {
                G.Inventory_2.replace(N(G.Inventory) + 3, 0 - N(G.Inventory_2.item(N(G.Inventory) + 3)));
              }
            }
            const rifleLike = S(this.a).toLowerCase().includes(S("ライフル").toLowerCase()) || S(this.a).toLowerCase().includes(S("ランチャー").toLowerCase());
            if (rifleLike && (compare("0.5", mathop("abs", N(G.X) - N(G.Menu.item(10)))) < 0 || compare("0.5", mathop("abs", N(G.Y) - N(G.Menu.item(11)))) < 0)) {
              G.Motion.replace(1, N(G.Motion.item(1)) + 442 / N(G.FPS));
              G.Motion.replace(2, "3");
            } else {
              if (B(!B(B(equals(G.Motion.item(2), "0")) || B(equals(G.Motion.item(2), "4"))))) {
                G.Motion.replace(1, "0");
              }
              if (rifleLike) {
                G.Motion.replace(1, N(G.Motion.item(1)) + N(G.FPS_temp));
                G.Motion.replace(2, "4");
              } else if (S(this.a).toLowerCase().includes(S("シールドキャノン").toLowerCase())) {
                G.Motion.replace(2, "7");
              } else if (S(this.a).toLowerCase().includes(S("戦車").toLowerCase())) {
                if (B(equals(this.a, "戦車サブ"))) {
                  G.Motion.replace(1, "-62");
                  G.Motion.replace(2, "8");
                } else {
                  G.Motion.replace(2, "8");
                }
              } else {
                G.Motion.replace(1, N(G.Motion.item(1)) + 136 / N(G.FPS));
                G.Motion.replace(2, "0");
              }
            }
          }
        }
      }
      yield* this.CSM_menu("36", "-1", "C", "0");
  }

  // procedure: "Direction to bullet [e, f]"
  *Direction_to_bullet__e__f(): ScriptGen {
      // 最寄りプレイヤー（First number）の方向を e へ返す（f は相手の Y）。
      // atan の象限補正つき。ダミーモードではダミーから測る。
      if (B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))) {
        this.e = G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(this.First_number))) + 2);
        this.f = G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(this.First_number))) + 3);
        this.e = N(mathop("atan", N(N(this.e) - N(this.Temp1_2.item(3))) / N(N(this.f) - N(this.Temp1_2.item(4))))) + N(compare(this.f, this.Temp1_2.item(4)) < 0) * 180;
      } else {
        this.e = N(mathop("atan", N(N(this.Dummy_X) - N(this.Temp1_2.item(3))) / N(N(this.Dummy_Y) - N(this.Temp1_2.item(4))))) + N(compare(this.Dummy_Y, this.Temp1_2.item(4)) < 0) * 180;
      }
  }

  // procedure: "Laser sight"
  *Laser_sight_2(): ScriptGen {
      // レーザーサイト装着時、照準方向へ50グリッド単位で40点を Laser_sight へ置く
      // （Draw 系がこの点を辿って線を引く）。ランチャーは照準が横に15ずれる。
      this.Laser_sight.deleteAll();
      if (B(equals(G.Not_attack, "0")) && B(equals(G.Scoping, "1"))) {
        if (S(G.Inventory_2.item(N(G.Inventory) + 2)).toLowerCase().includes(S("レーザーサイト").toLowerCase())) {
          if (B(equals(G.Motion.item(1), "-62"))) {
            if (S(G.Inventory_2.item(N(G.Inventory) + 2)).toLowerCase().includes(S("ランチャー").toLowerCase())) {
              this.c = N(mathop("sin", N(G.Motion.item(3)) + 90)) * 15;
              this.d = N(mathop("cos", N(G.Motion.item(3)) + 90)) * 15;
            } else {
              this.c = "0";
              this.d = "0";
            }
            this.a = Math.round(N(N(N(G.X) + N(this.c)) / 50));
            this.b = Math.round(N(N(N(G.Y) + N(this.d)) / 50));
            for (let i = 0; i < 40; i++) {
              this.a = N(this.a) + N(mathop("sin", G.Motion.item(3)));
              this.b = N(this.b) + N(mathop("cos", G.Motion.item(3)));
              this.Laser_sight.add(S(Math.round(N(this.a))) + S(S("/") + S(Math.round(N(this.b)))));
              if (!this.rt.warpActive) yield;
            }
          }
        }
      }
  }

  // procedure: "Bullet action %s %s %b"
  *Bullet_action(v_name: any, size: any, Golden_Bot: any): ScriptGen {
      // 弾の振る舞いスクリプト（Bullet_list のデータ列）を1命令ずつ実行する解釈系。
      // 呼び出し側が d（読み位置）をセットし、各命令は Set bullet val で
      // 引数を Temp2_2 へ読み込んでから処理する。Temp1_2 は対象の弾レコード
      // （[1]=所有者 [2]=種別 [3..4]=位置 [5]=向き [6]=汎用値 [10]=ガード番号）。
      // IF 系は IF / IF_T_F の組で条件分岐を構成する（IF はラッチ）。
      const V = this.Temp2_2; // 引数レジスタ（Set bullet val が毎回作り直す）
      const T = this.Temp1_2; // 弾レコード
      if (B(equals(v_name, "IF END"))) {
        this.IF = "0";
        return;
      }
      if (B(equals(v_name, "IF"))) {
        yield* this.Set_bullet_val("3");
        const op = V.item(3);
        const cond =
          (B(equals(op, "<")) && compare(V.item(1), V.item(2)) < 0) ||
          (B(equals(op, "=")) && B(equals(V.item(1), V.item(2)))) ||
          (B(equals(op, "%")) && B(equals(mod(Math.round(N(V.item(1))), V.item(2)), "0")) &&
            B(equals(mod(Math.round(N(N(V.item(1)) + N(G.FPS_temp))), V.item(2)), "1")));
        if (cond) {
          if (B(equals(this.IF, "0"))) this.IF_T_F = "T";
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "ELSE"))) {
        this.IF_T_F = B(equals(this.IF_T_F, "T")) ? "F" : "T";
        return;
      }
      if (B(equals(v_name, "Draw circle"))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          this.gotoXY(this.IDX, this.IDY);
          this.setPenColor(this.Temp2_2.item(1));
          this.setPenSize((N((N(this.Temp2_2.item(2)) * N(2))) * N(G.Zoom_temp)));
          this.setPenParam(S("transparency"), this.Temp2_2.item(3));
          this.penDown();
          this.penUp();
        }
        return;
      }
      if (B(equals(v_name, "Draw bullet"))) {
        // 16.9 で新設された命令: IDX/IDY から色 V[1]（"-" は #ff6b00）・
        // 太さ V[3]×Zoom_temp で、長さ V[2] だけ後方（-Zoom）へ線を引く
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          this.gotoXY(this.IDX, this.IDY);
          if (B(equals(V.item(1), "-"))) {
            this.setPenColor("#ff6b00");
          } else {
            this.setPenColor(V.item(1));
          }
          this.setPenSize(N(V.item(3)) * N(G.Zoom_temp));
          this.penDown();
          this.moveSteps(N(V.item(2)) * N(N(G.Zoom_temp) * -1));
          this.penUp();
        }
        return;
      }
      if (B(equals(v_name, "Distance IF"))) {
        yield* this.Set_bullet_val("2");
        yield* this.Search_first__b(V.item(2), "-1");
        if (B(compare(this.First_distance, V.item(1)) < 0)) {
          if (B(equals(this.IF, "0"))) this.IF_T_F = "T";
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "CS val"))) {
        yield* this.Set_bullet_val("3");
        yield* this.CS_val(V.item(1), V.item(2), V.item(3));
        return;
      }
      if (B(equals(v_name, "Sound"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Make_sound(T.item(3), T.item(4), V.item(1));
        }
        return;
      }
      if (B(equals(v_name, "Step"))) {
        yield* this.Set_bullet_val("1");
        yield* this.Step(V.item(1), "5");
        return;
      }
      if (B(equals(v_name, "Roll step"))) {
        yield* this.Set_bullet_val("1");
        yield* this.Step(V.item(1), "6");
        return;
      }
      if (B(equals(v_name, "Length"))) {
        // 汎用値（引数1のフィールド）を進め、制限を超えたら生成物へ変換する
        yield* this.Set_bullet_val("8");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.CS_val(V.item(1), "1", "C");
          if (B(compare(V.item(2), T.item(V.item(1))) < 0)) {
            yield* this.Delete(V.item(3), V.item(4), V.item(5), V.item(6), V.item(7), V.item(8));
          }
        }
        return;
      }
      if (B(equals(v_name, "Damage"))) {
        // ダメージ1以上は所有者レコードの24番（CP頻度係数）が倍率になる
        yield* this.Set_bullet_val("9");
        this.Hit = "0";
        if (B(compare(V.item(1), "1") < 0)) {
          yield* this.Damage(V.item(1), V.item(2), V.item(3), V.item(4), V.item(5), V.item(6), V.item(7), V.item(8), V.item(9));
        } else {
          const scaled = N(V.item(1)) * N(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + 23));
          yield* this.Damage(scaled, V.item(2), V.item(3), V.item(4), V.item(5), V.item(6), V.item(7), V.item(8), V.item(9));
        }
        return;
      }
      if (B(equals(v_name, "Sword damage"))) {
        // 近接攻撃: 壁に当たれば跳ね返り、範囲と扇角で命中を判定する
        yield* this.Set_bullet_val("4");
        yield* this.Break_wall__b("", "", "", "", "", "");
        if (B(equals(this.Bullet_wall, "1"))) {
          G.Speed_x = 0 - N(G.Speed_x);
          G.Speed_y = 0 - N(G.Speed_y);
        }
        this.Hit = "0";
        this.e = G.ID_num.item(G.IDs.itemNum(T.item(1)));
        yield* this.CS_val("3", G.CLOUD.item(N(this.e) + 2), "S");
        yield* this.CS_val("4", G.CLOUD.item(N(this.e) + 3), "S");
        yield* this.CS_val("5", G.CLOUD.item(N(this.e) + 4), "S");
        if (B(equals(G.Not_hit, "1")) || (B(equals(G.Not_hit, "0")) && B(!B(equals(G.Team_ID, this.Bullet_team_ID))))) {
          if (B(equals(G.Not_hit, "1"))) {
            this.e = N(this.Dummy_X) - N(T.item(3));
            this.f = N(this.Dummy_Y) - N(T.item(4));
          } else {
            this.e = N(G.X) - N(T.item(3));
            this.f = N(G.Y) - N(T.item(4));
          }
          this.g = mathop("sqrt", N(this.e) * N(this.e) + N(this.f) * N(this.f));
          if (B(compare(this.g, V.item(2)) < 0)) {
            if (B(compare(this.g, "30") < 0)) this.Hit = "1";
            this.g = N(mathop("atan", N(this.e) / N(this.f))) + N(compare(this.f, "0") < 0) * 180;
            if (B(equals(this.Hit, "0"))) {
              const arc = mathop("abs", N(mod(N(N(this.g) - N(T.item(5))) + 180, 360)) - 180);
              if (B(compare(arc, V.item(3)) < 0)) this.Hit = "1";
            }
            if (B(equals(this.Hit, "1"))) {
              if (B(compare(V.item(1), "1") < 0)) {
                this.Bullet_damage = N(this.Bullet_damage) + N(V.item(1));
              } else {
                this.Bullet_damage = N(this.Bullet_damage) + N(V.item(1)) * N(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + 23));
              }
              if (B(equals(G.Not_hit, "1"))) {
                G.Menu.replace(1, "5");
              } else if (B(equals(G.Buff_effect.item(12), "0"))) {
                this.Hit_ID = T.item(1);
                G.Speed_x = N(G.Speed_x) + N(mathop("sin", this.g)) * N(V.item(4));
                G.Speed_y = N(G.Speed_y) + N(mathop("cos", this.g)) * N(V.item(4));
              }
              yield* this.Delete("-", "-", "-", "-", "-", "-");
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Break wall"))) {
        yield* this.Set_bullet_val("6");
        yield* this.Break_wall__b(V.item(1), V.item(2), V.item(3), V.item(4), V.item(5), V.item(6));
        return;
      }
      if (B(equals(v_name, "Delete"))) {
        yield* this.Set_bullet_val("6");
        yield* this.Delete(V.item(1), V.item(2), V.item(3), V.item(4), V.item(5), V.item(6));
        return;
      }
      if (B(equals(v_name, "Stamp")) || B(equals(v_name, "Team stamp"))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(v_name, "Team stamp"))) {
            // マップ中央（x=3200）で R/B のチームカラーが切り替わる
            if (B(compare(T.item(3), "3200") < 0)) {
              this.setEffect("COLOR", N(G.Team_color_2.item(G.TEAMMODE_2.item(8))) * 2);
            } else {
              this.setEffect("COLOR", N(G.Team_color_2.item(G.TEAMMODE_2.item(9))) * 2);
            }
          }
          this.setEffect("GHOST", V.item(3));
          yield* this.Stamp(this.IDX, this.IDY, N(V.item(2)) * N(G.Zoom_temp), V.item(1));
          this.setEffect("GHOST", 0);
        }
        this.setEffect("COLOR", 0);
        return;
      }
      if (B(equals(v_name, "Create"))) {
        // 向きを一時的にずらして生成し、戻す
        yield* this.Set_bullet_val("7");
        if (B(equals(this.IF_ACT, "1"))) {
          T.replace(5, N(T.item(5)) + N(V.item(2)));
          yield* this.Create(V.item(1), V.item(3), V.item(4), V.item(5), V.item(6), V.item(7));
          T.replace(5, N(T.item(5)) - N(V.item(2)));
        }
        return;
      }
      if (B(equals(v_name, "Set length"))) {
        // 向き方向へ50刻みで壁を辿り、5刻みで戻って到達距離を引数1のフィールドへ書く
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          this.e = T.item(3);
          this.f = T.item(4);
          this.g = "-50";
          this.Bullet_wall = "0";
          while (!B(compare(V.item(2), this.g) < 0 || B(equals(this.Bullet_wall, "1")))) {
            this.g = N(this.g) + 50;
            yield* this.Bullet_wall_2(S(Math.round(N(N(this.e) / 50))) + S(S("/") + S(Math.round(N(N(this.f) / 50)))), "1");
            if (B(equals(this.Bullet_wall, "0"))) {
              this.e = N(this.e) + N(mathop("sin", T.item(5))) * 50;
              this.f = N(this.f) + N(mathop("cos", T.item(5))) * 50;
            }
            if (!this.rt.warpActive) yield;
          }
          while (!B(compare(this.g, "1") < 0 || B(equals(this.Bullet_wall, "0")))) {
            this.e = N(this.e) + N(mathop("sin", T.item(5))) * -5;
            this.f = N(this.f) + N(mathop("cos", T.item(5))) * -5;
            this.g = N(this.g) - 5;
            yield* this.Bullet_wall_2(S(Math.round(N(N(this.e) / 50))) + S(S("/") + S(Math.round(N(N(this.f) / 50)))), "0");
            if (!this.rt.warpActive) yield;
          }
          T.replace(V.item(1), this.g);
        }
        return;
      }
      if (B(equals(v_name, "Bush"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          const dist = mathop("sqrt", N(N(T.item(3)) - N(G.X)) * N(N(T.item(3)) - N(G.X)) + N(N(T.item(4)) - N(G.Y)) * N(N(T.item(4)) - N(G.Y)));
          if (B(compare(dist, V.item(1)) < 0)) {
            G.Bush = "1";
            G.Hiding = "1";
          }
        }
        return;
      }
      if (B(equals(v_name, "Set position"))) {
        // 所有者の座標 + 向きオフセットへ弾を置く
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          const base = G.ID_num.item(G.IDs.itemNum(T.item(1)));
          yield* this.CS_val("3", N(G.CLOUD.item(N(base) + 2)) + N(mathop("sin", V.item(1))) * N(V.item(2)), "S");
          yield* this.CS_val("4", N(G.CLOUD.item(N(base) + 3)) + N(mathop("cos", V.item(1))) * N(V.item(2)), "S");
        }
        return;
      }
      if (B(equals(v_name, "Round slide"))) {
        // 対象フィールドが負なら条件成立、正なら滑らせて反転させる
        yield* this.Set_bullet_val("3");
        if (B(compare(T.item(V.item(2)), "0") < 0)) {
          if (B(equals(this.IF, "0"))) this.IF_T_F = "T";
        } else {
          this.IF_T_F = "F";
          if (B(equals(this.IF_ACT, "1"))) {
            yield* this.Step(T.item(V.item(2)), V.item(1));
            yield* this.CS_val(V.item(2), 0 - N(V.item(3)), "C");
          }
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "Draw laser")) || B(equals(v_name, "Laser"))) {
        if (B(equals(v_name, "Draw laser"))) {
          yield* this.Set_bullet_val("4");
        } else {
          yield* this.Set_bullet_val("6");
        }
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(!B(equals(V.item(1), "-")))) {
            if (B(equals(V.item(1), "Fire"))) {
              // 炎レーザー: 太さが細りながら色が変わる10重描画
              this.setPenColor("#ff0000");
              this.f = "1";
              for (let i = 0; i < 10; i++) {
                this.gotoXY(this.IDX, this.IDY);
                this.setPenSize(N(V.item(3)) * N(this.f) * N(G.Zoom_temp));
                this.setPenParam(S("transparency"), 100);
                this.penDown();
                this.setPenParam(S("transparency"), V.item(4));
                this.moveSteps(N(V.item(2)) * N(G.Zoom_temp));
                this.penUp();
                this.f = N(this.f) - 0.08;
                this.changePenParam(S("color"), 1.5);
                this.changePenParam(S("brightness"), 10);
                if (!this.rt.warpActive) yield;
              }
            } else {
              this.gotoXY(this.IDX, this.IDY);
              this.setPenColor(V.item(1));
              this.setPenSize(N(V.item(3)) * N(G.Zoom_temp));
              this.setPenParam(S("transparency"), 100);
              this.penDown();
              if (B(equals(V.item(4), "T"))) {
                // チームレーザーは味方に薄く、敵には Golden_Bot 時のみ見える
                if (B(equals(this.Bullet_team_ID, G.Team_ID))) {
                  this.setPenParam(S("transparency"), 50);
                } else if (B(Golden_Bot)) {
                  this.setPenParam(S("transparency"), 70);
                }
              } else {
                this.setPenParam(S("transparency"), V.item(4));
              }
              this.moveSteps(N(V.item(2)) * N(G.Zoom_temp));
              this.penUp();
            }
          }
          if (B(equals(v_name, "Laser"))) {
            if (B(equals(V.item(4), "0")) || B(equals(V.item(5), "0"))) {
              this.Hit = "0";
              if (B(equals(V.item(5), "0"))) {
                // 全プレイヤー対象: Laser detect が f を走査カウンタとして使う
                this.f = N(G.CLOUD.length) / N(G.Number_of_data) + 1;
                this.i = this.Dummy_X;
                this.j = this.Dummy_Y;
                yield* this.Laser_detect();
              } else {
                this.f = "1";
                if (B(equals(G.Not_hit, "1"))) {
                  this.i = this.Dummy_X;
                  this.j = this.Dummy_Y;
                } else {
                  this.i = G.X;
                  this.j = G.Y;
                }
                if (B(equals(G.Not_hit, "1")) || B(!B(equals(this.Bullet_team_ID, G.Team_ID)))) {
                  yield* this.Laser_detect();
                }
              }
              if (B(equals(this.e, "-"))) {
                this.Hit = "1";
                if (B(!B(equals(V.item(5), "0")))) {
                  this.Hit_ID = T.item(1);
                  this.e = B(equals(V.item(6), "1")) ? N(V.item(5)) * N(G.FPS_temp) : V.item(5);
                  if (B(compare("1", V.item(5)) < 0)) {
                    this.e = N(this.e) * N(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + 23));
                  }
                  this.Bullet_damage = N(this.Bullet_damage) + N(this.e);
                  if (B(equals(G.Not_hit, "1"))) {
                    G.Menu.replace(1, "5");
                  }
                }
              }
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Put buff"))) {
        // 命中時に確率でバフを付ける
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1")) && B(equals(this.Hit, "1"))) {
          if ((compare(G.X, "400") < 0 || B(equals(G.Not_hit, "0"))) && B(equals(G.Buff_effect.item(12), "0"))) {
            if (B(compare(N(random(1, 1000)) / 10, N(V.item(3)) + 0.01) < 0)) {
              yield* this.Put_buff(V.item(1), V.item(2));
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Put buff+"))) {
        // 範囲バフ: 引数4が 0 なら所有者本人、他は距離と対象（T=味方/E=敵）で判定
        yield* this.Set_bullet_val("5");
        if (B(equals(this.IF_ACT, "1"))) {
          if ((compare(G.X, "400") < 0 || B(equals(G.Not_hit, "0"))) && B(equals(G.Buff_effect.item(12), "0"))) {
            if (B(equals(V.item(4), "0"))) {
              if (B(equals(G.ID, T.item(1)))) {
                if (B(compare(N(random(1, 1000)) / 10, N(V.item(3)) + 0.01) < 0)) {
                  yield* this.Put_buff(V.item(1), V.item(2));
                }
              }
            } else {
              const targetOk = compare(G.X, "400") < 0 ||
                (B(equals(V.item(5), "T")) && B(equals(G.Team_ID, this.Bullet_team_ID))) ||
                (B(equals(V.item(5), "E")) && B(!B(equals(G.Team_ID, this.Bullet_team_ID))));
              if (targetOk) {
                yield* this.Distance_to_bullet__e();
                if (B(compare(this.e, V.item(4)) < 0)) {
                  if (B(compare(N(random(1, 1000)) / 10, N(V.item(3)) + 0.01) < 0)) {
                    yield* this.Put_buff(V.item(1), V.item(2));
                  }
                }
              }
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Guard"))) {
        // ガードとの衝突: 耐久（弾レコードの引数2番フィールド）を削り、
        // 壊れたら生成物へ、耐えたら跳ね返し量をガード側へ蓄える
        yield* this.Set_bullet_val("8");
        this.Hit = "0";
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(V.item(4), "1"))) {
            G.Guard.replace(N(T.item(10)) + 2, "A");
          }
          yield* this.CS_val(V.item(5), "-10", "C");
          if (B(compare(T.item(V.item(5)), "0") < 0)) {
            yield* this.CS_val(V.item(5), "0", "S");
          }
          if (B(equals(random(1, 60), "1"))) {
            if (G.Bullet_wall.contains(S(N(T.item(3)) / 50) + S(S("/") + S(N(T.item(4)) / 50)))) {
              G.Guard.replace(N(T.item(10)) + 1, "");
              if (B(equals(V.item(4), "0")) || B(equals(V.item(4), "1"))) {
                yield* this.Make_sound(T.item(3), T.item(4), "ガード破壊");
                yield* this.Delete("ガード破壊", "-", "-", "-", "-", "-");
              } else {
                yield* this.Delete(V.item(4), "-", "-", "-", "-", "-");
              }
            }
          }
          this.e = N(T.item(10)) + 3;
          if (B(compare("0", G.Guard.item(this.e)) < 0)) {
            this.Hit = "1";
            yield* this.Make_sound(T.item(3), T.item(4), B(compare(G.Guard.item(this.e), "50") < 0) ? "ガード（小）" : "ガード（大）");
            yield* this.CS_val(V.item(5), "50", "S");
            yield* this.CS_val(V.item(2), G.Guard.item(this.e), "M");
            G.Guard.replace(this.e, "0");
          }
          yield* this.CS_val(V.item(2), V.item(3), "C");
          if (B(compare(V.item(1), T.item(V.item(2))) < 0)) {
            G.Guard.replace(N(T.item(10)) + 1, "");
            if (B(equals(V.item(4), "0")) || B(equals(V.item(4), "1"))) {
              yield* this.Make_sound(T.item(3), T.item(4), "ガード破壊");
              yield* this.Delete("ガード破壊", "-", "-", "-", "-", "-");
            } else {
              yield* this.Delete(V.item(4), "-", "-", "-", "-", "-");
            }
          }
          // ガード設置者が自分で敵の弾なら押し戻す
          if (B(equals(G.X_Y, G.Guard.item(N(T.item(10)) + 1)))) {
            if (B(!B(equals(G.Team_ID, this.Bullet_team_ID)))) {
              if (B(compare("400", G.X) < 0)) {
                G.Speed_x = N(G.Speed_x) + N(mathop("sin", T.item(5))) * N(N(V.item(7)) * N(G.FPS_temp));
                G.Speed_y = N(G.Speed_y) + N(mathop("cos", T.item(5))) * N(N(V.item(7)) * N(G.FPS_temp));
              }
            }
          }
          if (B(equals(V.item(6), "-"))) {
            this.e = "";
          } else {
            this.e = V.item(6);
          }
          if (B(equals(V.item(8), "S")) && B(!B(equals(G.Team_ID, this.Bullet_team_ID)))) {
            this.setEffect("GHOST", 100);
          } else {
            this.setEffect("COLOR", V.item(8));
            this.setEffect("BRIGHTNESS", T.item(V.item(5)));
            this.setEffect("GHOST", 70 / (N(V.item(1)) / N(T.item(V.item(2)))));
          }
          yield* this.Stamp(this.IDX, this.IDY, 100 * N(G.Zoom_temp), S(this.e) + S(T.item(2)));
          this.setEffect("COLOR", 0);
          this.setEffect("BRIGHTNESS", 0);
          this.setEffect("GHOST", 0);
        }
        return;
      }
      if (B(equals(v_name, "Screen stamp"))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          this.Screen_stamp.add(V.item(1));
          this.Screen_stamp.add(T.item(3));
          this.Screen_stamp.add(T.item(4));
          this.Screen_stamp.add(T.item(5));
          this.Screen_stamp.add(V.item(2));
          this.Screen_stamp.add(V.item(3));
        }
        return;
      }
      if (B(equals(v_name, "Mine stamp"))) {
        // 地雷は味方（と Golden_Bot）にだけ見える
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(this.Bullet_team_ID, G.Team_ID)) || B(Golden_Bot)) {
            this.setEffect("GHOST", B(Golden_Bot) ? 70 : 50);
            yield* this.Stamp(this.IDX, this.IDY, N(V.item(2)) * N(G.Zoom_temp), V.item(1));
            this.setEffect("GHOST", 0);
          }
        }
        return;
      }
      if (B(equals(v_name, "Color"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          this.setEffect("COLOR", V.item(1));
        }
        return;
      }
      if (B(equals(v_name, "Homing")) || B(equals(v_name, "Team homing")) || B(equals(v_name, "Roll homing"))) {
        // 最寄り（敵/味方）へ旋回しながら進む。回収アイテム類は自分へ直行する
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          const pickupType = B(equals(T.item(2), "Money")) || B(equals(T.item(2), "Tektite")) ||
            B(equals(T.item(2), "Present")) || B(equals(T.item(2), "エネルギーボール"));
          if (pickupType) {
            this.e = N(mathop("atan", N(N(G.X) - N(T.item(3))) / N(N(G.Y) - N(T.item(4))))) + N(compare(G.Y, T.item(4)) < 0) * 180;
          } else {
            if (B(equals(T.item(2), "シェアバリア"))) {
              this.First_number = T.item(1);
            } else if (B(equals(v_name, "Team homing"))) {
              yield* this.Search_first__b("T", "-1");
            } else {
              yield* this.Search_first__b("E", "-1");
            }
            yield* this.Direction_to_bullet__e__f();
          }
          this.g = B(equals(v_name, "Roll homing")) ? "6" : "5";
          this.f = N(mod(N(N(this.e) - N(T.item(this.g))) + 180, 360)) - 180;
          if (B(compare(mathop("abs", this.f), N(V.item(2)) * N(G.FPS_temp)) < 0)) {
            yield* this.CS_val(this.g, this.e, "S");
          } else if (B(compare("0", this.f) < 0)) {
            yield* this.CS_val(this.g, V.item(2), "C");
          } else {
            yield* this.CS_val(this.g, 0 - N(V.item(2)), "C");
          }
          yield* this.Step(V.item(1), this.g);
        }
        return;
      }
      if (B(equals(v_name, "Hit IF"))) {
        if (B(equals(this.Hit, "1"))) {
          if (B(equals(this.IF, "0"))) this.IF_T_F = "T";
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "Search first"))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b(V.item(1), V.item(2));
        }
        return;
      }
      if (B(equals(v_name, "Skill point"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1")) && B(equals(T.item(1), G.ID))) {
          G.Skill_point = N(G.Skill_point) + N(V.item(1));
        }
        return;
      }
      if (B(equals(v_name, "Shield"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b("T", "-1");
          if (B(equals(T.item(1), G.ID))) {
            G.Shield = N(G.Shield) + N(V.item(1));
          }
        }
        return;
      }
      if (B(equals(v_name, "Auto heal"))) {
        // 回復は Health_timer（残り回復量プール）へ積む。正の即時分と
        // 負の継続分（15%ずつ）で積み方が違う
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b("T", "-1");
          if (B(equals(T.item(1), G.ID))) {
            this.e = V.item(1);
            if (B(compare("0", G.Health_timer) < 0)) {
              G.Health_timer = N(G.Health_timer) + N(this.e);
              this.e = N(this.e) + N(G.Health_timer);
              if (B(compare(G.Health_timer, "0") < 0)) G.Health_timer = "0";
            }
            if (B(compare(this.e, "0") < 0)) {
              G.Health_timer = N(G.Health_timer) + N(this.e) * 0.15;
            }
          }
        }
        return;
      }
      if (S(v_name).toLowerCase().includes(S("About").toLowerCase())) {
        // About 系は「オブジェクトの振る舞い」: 描画と取得判定を兼ねる
        if (B(equals(v_name, "About damage val"))) {
          // ダメージ数値の表示
          this.setEffect("COLOR", T.item(10));
          this.gotoXY(this.IDX, this.IDY);
          yield* this.Draw_text(T.item(6), N(T.item(7)) * N(G.Zoom_temp), "C", this.x);
          this.rotationStyle = "all around";
          this.setEffect("COLOR", 0);
          return;
        }
        if (B(equals(v_name, "About drop item"))) {
          // ドロップ武器のアイコンと、近づいたときの取得キー案内
          this.pointInDirection(90);
          yield* this.Stamp(this.IDX, this.IDY, N(90 + N(mathop("sin", N(T.item(9)) * 5)) * 7) * N(G.Zoom_temp), S("@") + S(G.Weapon_name.item(T.item(7))));
          this.e = mathop("sqrt", N(N(G.X) - N(T.item(3))) * N(N(G.X) - N(T.item(3))) + N(N(G.Y) - N(T.item(4))) * N(N(G.Y) - N(T.item(4))));
          if (B(compare(this.e, "35") < 0) && B(equals(G.Menu.item(116), "-"))) {
            G.Menu.replace(116, this.a);
            this.changeYBy(25 * N(G.Zoom_temp));
            this.setEffect("BRIGHTNESS", 100);
            yield* this.Draw_text("R key", 65 * N(G.Zoom_temp), "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
            this.rotationStyle = "all around";
          }
          return;
        }
        if (B(equals(v_name, "About money")) || B(equals(v_name, "About tektite")) || B(equals(v_name, "About present"))) {
          // 回収物: 25以内に入ったら取得して消える
          if (B(equals(this.IF_ACT, "1"))) {
            this.e = mathop("sqrt", N(N(G.X) - N(T.item(3))) * N(N(G.X) - N(T.item(3))) + N(N(G.Y) - N(T.item(4))) * N(N(G.Y) - N(T.item(4))));
            if (B(compare(this.e, "25") < 0)) {
              if (B(equals(v_name, "About money"))) {
                this.rt.soundPlay("10cb089e1f363053b470eff97baf5769.wav");
                G.Money = N(G.Money) + 1;
              } else if (B(equals(v_name, "About tektite"))) {
                this.rt.soundPlay("e30469068edc6015a288d1af1e17de0c.wav");
                G.Tektite = N(G.Tektite) + 1;
              } else {
                this.rt.soundPlay("8e3b323f0713225b7c104b3d2daa952c.wav");
                this.f = B(equals(T.item(1), "0000")) ? random(1, 10) : random(1, 9);
                if (B(equals(this.f, "10"))) {
                  yield* this.Create("サンタ", "0", "0", "0", "0", "0");
                } else {
                  yield* this.Put_buff(S("クリスマス") + S(this.f), "450");
                }
              }
              yield* this.Delete("-", "-", "-", "-", "-", "-");
            }
            return;
          }
        }
        if (B(equals(v_name, "About shield cannon"))) {
          // シールドキャノンの一連の振る舞い: 前進、範囲爆発、溜め、炎の描画
          yield* this.Step("8", "5");
          yield* this.Damage("50", "35", "0", "爆発", "10", "8", "5", "0", "0");
          yield* this.CS_val("6", "10", "C");
          if (B(compare("120", T.item(6)) < 0)) {
            yield* this.CS_val("6", "0", "S");
          }
          this.e = this.IDX;
          this.f = this.IDY;
          this.g = N(T.item(6)) + 180;
          this.k = "0";
          for (let rep = 0; rep < 3; rep++) {
            this.k = N(this.k) + 1;
            this.h = this.e;
            this.i = this.f;
            this.setPenColor("#ff0000");
            this.setPenSize(9 * N(G.Zoom_temp));
            for (let rep2 = 0; rep2 < 10; rep2++) {
              this.j = N(mathop("sin", this.g)) * 18 * N(G.Zoom_temp);
              this.gotoXY(N(this.h) + N(mathop("sin", N(T.item(5)) + 90)) * N(this.j), N(this.i) + N(mathop("cos", N(T.item(5)) + 90)) * N(this.j));
              this.penDown();
              this.changePenParam(S("color"), 1);
              this.changePenParam(S("transparency"), 10);
              this.setPenParam(S("brightness"), 70 + N(mathop("cos", this.g)) * 30);
              this.changePenSize(-0.8 * N(G.Zoom_temp));
              this.g = N(this.g) - 12;
              this.h = N(this.h) + N(mathop("sin", T.item(5))) * -6;
              this.i = N(this.i) + N(mathop("cos", T.item(5))) * -6;
              if (!this.rt.warpActive) yield;
            }
            this.penUp();
            if ((B(equals(this.k, "1")) && B(compare("-0.3", mathop("cos", N(T.item(6)) + 60)) < 0)) ||
                (B(equals(this.k, "2")) && B(compare(mathop("cos", N(T.item(6)) + 60), "-0.3") < 0))) {
              yield* this.Stamp(this.e, this.f, size, "シールドキャノン見た目");
            }
            if (!this.rt.warpActive) yield;
          }
        }
        if (B(equals(v_name, "About JJ-100"))) {
          // 電撃のランダムウォーク描画（半径125まで）
          this.setPenColor("#00ffb6");
          const cnt = Math.max(0, Math.floor(N(random(5, 10))));
          for (let rep = 0; rep < cnt; rep++) {
            this.gotoXY(this.IDX, this.IDY);
            this.setPenSize(N(random(5, 10)) * N(G.Zoom_temp));
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 70);
            this.g = random(0, 360);
            while (!B(compare(N(125) * N(G.Zoom_temp), mathop("sqrt", N(N(this.x) - N(this.IDX)) * N(N(this.x) - N(this.IDX)) + N(N(this.y) - N(this.IDY)) * N(N(this.y) - N(this.IDY)))) < 0)) {
              this.f = random(-60, 60);
              this.pointInDirection(N(this.g) + N(this.f));
              this.moveSteps(N(random(5, 20)) * N(G.Zoom_temp));
              if (!this.rt.warpActive) yield;
            }
            this.penUp();
            if (!this.rt.warpActive) yield;
          }
          return;
        }
        if (B(equals(v_name, "About Chat"))) {
          // チャット吹き出し: フェードしながら持ち主を追い、寿命で消える
          this.gotoXY(this.IDX, this.IDY);
          this.setPenColor("#ffffff");
          this.setPenSize(18 * N(G.Zoom_temp));
          this.setPenParam(S("transparency"), 100);
          this.changeXBy(-36 * N(G.Zoom_temp));
          this.penDown();
          this.e = N(mathop("abs", mathop("cos", T.item(7)))) * 100;
          this.setPenParam(S("transparency"), this.e);
          this.changeXBy(72 * N(G.Zoom_temp));
          this.penUp();
          this.changeXBy(-36 * N(G.Zoom_temp));
          this.setEffect("GHOST", this.e);
          if (B(equals(G.Language, "1"))) {
            yield* this.Stamp(this.x, this.y, 90 * N(G.Zoom_temp), S("Chat ") + S(this.Chat_2.item(T.item(6))));
          } else {
            this.setEffect("BRIGHTNESS", -100);
            yield* this.Draw_text(this.Chat_2.item(N(T.item(6)) + 100), N(T.item(10)) * N(G.Zoom_temp), "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
          }
          this.setEffect("GHOST", 0);
          if (compare(T.item(7), "89") < 0 || compare("89", T.item(8)) < 0) {
            yield* this.CS_val("7", "6", "C");
            yield* this.CS_val("9", N(mathop("abs", mathop("cos", T.item(7)))) * 2, "C");
          } else {
            yield* this.CS_val("8", "1", "C");
          }
          if (B(equals(G.ID, T.item(1)))) {
            this.IDX = G.X;
            this.IDY = G.Y;
          } else {
            this.IDX = G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + 2);
            this.IDY = G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(T.item(1)))) + 3);
          }
          yield* this.CS_val("3", this.IDX, "S");
          yield* this.CS_val("4", N(this.IDY) + N(T.item(9)), "S");
          if (B(compare("180", T.item(7)) < 0)) {
            yield* this.Delete("-", "-", "-", "-", "-", "-");
          }
        }
        return;
      }
  }

  // procedure: "Shot create %s %s %s"
  *Shot_create(weapon: any, create_type: any, direction: any): ScriptGen {
      // 発射された弾・設置物を Bullet_and_effect へ生成する。create_type の
      // キーワードで分岐する（武器データ側の文字列がそのまま仕様）。
      // レコードは Create と同じ10フィールド。Pickupped は発射者レコード。
      // マズル位置は「向き方向へ dist、横へ side」が基本形。
      const P = this.Pickupped;
      const muzzle = (dist: number, side: number) => [
        N(P.item(3)) + N(mathop("sin", P.item(5))) * dist + N(mathop("sin", N(P.item(5)) + 90)) * side,
        N(P.item(4)) + N(mathop("cos", P.item(5))) * dist + N(mathop("cos", N(P.item(5)) + 90)) * side,
      ];
      const isMagic = S(create_type).toLowerCase().includes(S("魔法").toLowerCase());
      // ---- 魔法: 体力をコスト（末尾3桁-100）として払う ----
      // 16.9 で分岐順が先頭へ移動（中央・設置・通常より先に判定され、return する）
      if (isMagic) {
        this.Temp1 = N(S(letterOf(create_type, N(S(create_type).length) - 2)) + S(S(letterOf(create_type, N(S(create_type).length) - 1)) + S(letterOf(create_type, S(create_type).length)))) - 100;
        this.Temp2 = B(equals(G.ID, P.item(1))) ? G.Health : G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(P.item(1)))) + 20);
        if (B(compare(this.Temp1, this.Temp2) < 0)) {
          if (B(equals(G.ID, P.item(1)))) {
            G.Health = N(G.Health) - N(this.Temp1);
            if (B(compare(G.Health, "1") < 0)) G.Health = "1";
            if (S(create_type).toLowerCase().includes(S("呪い").toLowerCase()) && B(equals(weapon, "JJ-100"))) {
              yield* this.Put_buff("リジェネカース", "150");
            }
          }
          if (S(create_type).toLowerCase().includes(S("中央").toLowerCase())) {
            yield* this.Fire(P.item(1), weapon, P.item(3), P.item(4), direction, "0", "0", "0", "0", "0");
          }
          if (S(create_type).toLowerCase().includes(S("普通").toLowerCase()) || S(create_type).toLowerCase().includes(S("回転").toLowerCase())) {
            const [mx, my] = muzzle(50, 0);
            const spin = S(create_type).toLowerCase().includes(S("回転").toLowerCase()) ? direction : "0";
            yield* this.Fire(P.item(1), weapon, mx, my, direction, spin, "0", "0", "0", "0");
          }
          if (S(create_type).toLowerCase().includes(S("背面").toLowerCase())) {
            for (let i = 0; i < 2; i++) {
              const bx = N(P.item(3)) + N(N(mathop("sin", P.item(5))) * -50 + N(random(N(mathop("abs", mathop("cos", P.item(5)))) * 20, N(mathop("abs", mathop("cos", P.item(5)))) * -20)));
              const by = N(P.item(4)) + N(N(mathop("cos", P.item(5))) * -50 + N(random(N(mathop("abs", mathop("sin", P.item(5)))) * 20, N(mathop("abs", mathop("sin", P.item(5)))) * -20)));
              yield* this.Fire(P.item(1), weapon, bx, by, direction, "0", "0", "0", "0", "0");
              if (!this.rt.warpActive) yield;
            }
          }
        }
        return;
      }
      // ---- 設置・中央: その場に置く ----
      if (S(create_type).toLowerCase().includes(S("中央").toLowerCase()) || S(create_type).toLowerCase().includes(S("設置").toLowerCase())) {
        let x = P.item(3), y = P.item(4);
        if (S(create_type).toLowerCase().includes(S("方眼").toLowerCase())) {
          this.Temp2 = Math.round(N(N(P.item(3)) / 50));
          this.Temp3 = Math.round(N(N(P.item(4)) / 50));
          x = N(this.Temp2) * 50;
          y = N(this.Temp3) * 50;
        }
        const dir = S(create_type).toLowerCase().includes(S("設置").toLowerCase()) ? "90" : direction;
        G.Bullet_and_effect.add(P.item(1));
        G.Bullet_and_effect.add(weapon);
        G.Bullet_and_effect.add(x);
        G.Bullet_and_effect.add(y);
        G.Bullet_and_effect.add(dir);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        if (S(create_type).toLowerCase().includes(S("ガード").toLowerCase())) {
          this.Temp1 = "A";
          yield* this.Create_guard(S(this.Temp2) + S(S("/") + S(this.Temp3)));
        } else {
          G.Bullet_and_effect.add("0");
        }
        return;
      }
      // ---- 呪い: 16.9 で通常射撃分岐から独立（種別に「呪い」を含めば自機へバフ） ----
      if (S(create_type).toLowerCase().includes(S("呪い").toLowerCase())) {
        if (B(equals(G.ID, P.item(1)))) {
          if (B(equals(weapon, "US-144"))) yield* this.Put_buff("疲労", "90");
          if (B(equals(weapon, "TM-016"))) yield* this.Put_buff("呪詛", "150");
        }
      }
      // ---- 通常射撃: 反動・煙つき（16.9 で条件は 普通/反動/ランチャー/シールドキャノンへ集約） ----
      const isNormalShot =
        (S(create_type).toLowerCase().includes(S("普通").toLowerCase()) ||
          S(create_type).toLowerCase().includes(S("反動").toLowerCase()) ||
          S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase()) ||
          B(equals(create_type, "シールドキャノン")));
      if (isNormalShot) {
        if (B(equals(P.item(1), G.ID))) {
          if (S(create_type).toLowerCase().includes(S("反動").toLowerCase())) {
            // 反動値は種別名の数字（ランチャーは8-9文字目、他は5-6文字目）-50 の逆向き
            if (S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase())) {
              this.Temp1 = (N(S(letterOf(create_type, 8)) + S(letterOf(create_type, 9))) - 50) * -1;
            } else {
              this.Temp1 = (N(S(letterOf(create_type, 5)) + S(letterOf(create_type, 6))) - 50) * -1;
            }
            if (S(create_type).toLowerCase().includes(S("戦車").toLowerCase())) {
              this.Temp1 = N(mathop("cos", N(direction) - N(G.Motion.item(9)))) * N(this.Temp1);
              G.Speed_x = N(G.Speed_x) + N(mathop("sin", G.Motion.item(9))) * N(this.Temp1);
              G.Speed_y = N(G.Speed_y) + N(mathop("cos", G.Motion.item(9))) * N(this.Temp1);
            } else {
              G.Speed_x = N(G.Speed_x) + N(mathop("sin", direction)) * N(this.Temp1);
              G.Speed_y = N(G.Speed_y) + N(mathop("cos", direction)) * N(this.Temp1);
            }
          }
        }
        let mx: any, my: any;
        if (S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase())) {
          [mx, my] = muzzle(50, 15);
        } else if (B(equals(create_type, "シールドキャノン"))) {
          [mx, my] = muzzle(60, 23);
        } else if (S(create_type).toLowerCase().includes(S("近接").toLowerCase())) {
          mx = P.item(3); my = P.item(4);
        } else {
          [mx, my] = muzzle(50, 0);
        }
        yield* this.Fire(P.item(1), weapon, mx, my, direction, "0", "0", "0", "0", "0");
        // 煙（Lag_cutter 有効時は省略）
        if (B(equals(create_type, "シールドキャノン")) && B(equals(G.Lag_cutter, "0"))) {
          for (let i = 0; i < 8; i++) {
            const [sx, sy] = muzzle(30, 23);
            yield* this.Fire(P.item(1), "煙", sx, sy, N(direction) + N(random(160, 200)), N(random(120, 150)) / 10, "0", "0", "0", "0");
            if (!this.rt.warpActive) yield;
          }
        }
        if (B(equals(create_type, "煙ランチャー")) && B(equals(G.Lag_cutter, "0"))) {
          for (let i = 0; i < 5; i++) {
            const [sx, sy] = muzzle(30, 15);
            yield* this.Fire(P.item(1), "煙", sx, sy, N(direction) + N(random(160, 200)), N(random(110, 140)) / 10, "0", "0", "0", "0");
            if (!this.rt.warpActive) yield;
          }
        }
        return;
      }
      // ---- 二丁拳銃・二種拳銃: 左右交互、拡散つき ----
      if (S(create_type).toLowerCase().includes(S("二丁拳銃").toLowerCase()) || S(create_type).toLowerCase().includes(S("二種拳銃").toLowerCase())) {
        // 手の横オフセットは発射者レコードの26番で変わる
        this.Temp1 = B(equals(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(P.item(1)))) + 25), "1")) ? "3" : "10";
        this.Temp2 = S(create_type).toLowerCase().includes(S("拡散").toLowerCase())
          ? N(S(letterOf(create_type, 7)) + S(letterOf(create_type, 8))) - 10
          : "1";
        const cnt = Math.max(0, Math.floor(N(this.Temp2)));
        for (let i = 0; i < cnt; i++) {
          let name = weapon;
          if (S(create_type).toLowerCase().includes(S("二種拳銃").toLowerCase())) {
            name = S(weapon) + S(B(equals(G.Charge, "01")) ? "1" : "2");
          }
          const [mx, my] = B(equals(G.Charge, "01")) ? muzzle(50, N(this.Temp1)) : muzzle(50, -N(this.Temp1));
          const dir = B(equals(this.Temp2, "1")) ? direction : N(P.item(5)) + N(random(0 - N(this.e), this.e));
          yield* this.Fire(P.item(1), name, mx, my, dir, "0", "0", "0", "0", "0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      // ---- チャット: 頭上に吹き出し（この分岐だけ return せず後続へ落ちる） ----
      if (B(equals(create_type, "Chat"))) {
        yield* this.Make_sound(P.item(3), P.item(4), "Pop");
        if (B(equals(G.ID, P.item(1)))) {
          if (B(equals(letterOf(this.c, 1), "3"))) {
            G.Menu.replace(64, letterOf(this.c, 2));
          }
        }
        G.Bullet_and_effect.add(P.item(1));
        G.Bullet_and_effect.add(weapon);
        G.Bullet_and_effect.add(P.item(3));
        G.Bullet_and_effect.add(N(P.item(4)) + 35);
        G.Bullet_and_effect.add("90");
        G.Bullet_and_effect.add(this.c);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add(B(equals(G.Character_name, "Cat Bot")) && B(equals(G.Scoping, "1")) ? "45" : "35");
        if (B(equals(G.Language, "1"))) {
          G.Bullet_and_effect.add("0");
        } else {
          // 他言語は文字幅を測って吹き出し幅を決める
          this.Temp1 = this.Chat_2.item(N(this.c) + 100);
          this.Temp2 = "0";
          this.Temp3 = "-2";
          const len = Math.max(0, Math.floor(N(S(this.Temp1).length)));
          for (let i = 0; i < len; i++) {
            this.Temp2 = N(this.Temp2) + 1;
            this.switchCostume(S("Font ") + S(letterOf(this.Temp1, this.Temp2)));
            this.Temp3 = N(this.Temp3) + N(N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * 2 + 2);
            if (!this.rt.warpActive) yield;
          }
          this.Temp1 = 100 * (72 / N(this.Temp3));
          if (B(compare("75", this.Temp1) < 0)) this.Temp1 = "75";
          G.Bullet_and_effect.add(this.Temp1);
        }
      }
      if (B(equals(create_type, "戦車重機関銃"))) {
        const [mx, my] = muzzle(10, -2);
        yield* this.Fire(P.item(1), weapon, mx, my, direction, "0", "0", "0", "0", "0");
        return;
      }
      if (B(equals(create_type, "戦車発火弾"))) {
        // 発煙弾（±15°）→ 火炎弾（±20°）を左右1発ずつ
        this.Temp1 = "15";
        this.Temp2 = "戦車発煙弾";
        for (let i = 0; i < 2; i++) {
          const [lx, ly] = muzzle(15, 12);
          yield* this.Fire(P.item(1), this.Temp2, lx, ly, N(direction) + N(this.Temp1), "0", "0", "0", "0", "0");
          const [rx, ry] = muzzle(15, -12);
          yield* this.Fire(P.item(1), this.Temp2, rx, ry, N(direction) - N(this.Temp1), "0", "0", "0", "0", "0");
          this.Temp1 = "20";
          this.Temp2 = "戦車火炎弾";
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (S(create_type).toLowerCase().includes(S("番設定").toLowerCase())) {
        // 「N番設定VVV」: 値 VVV-500 を N 番目の値フィールドへ置く（残りは 0）
        G.Bullet_and_effect.add(P.item(1));
        G.Bullet_and_effect.add(weapon);
        G.Bullet_and_effect.add(P.item(3));
        G.Bullet_and_effect.add(P.item(4));
        G.Bullet_and_effect.add(direction);
        const before = Math.max(0, Math.floor(N(letterOf(create_type, 1)) - 6));
        for (let i = 0; i < before; i++) {
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Bullet_and_effect.add(N(S(letterOf(create_type, 5)) + S(S(letterOf(create_type, 6)) + S(letterOf(create_type, 7)))) - 500);
        const after = Math.max(0, Math.floor(N(10 - N(letterOf(create_type, 1)))));
        for (let i = 0; i < after; i++) {
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      // ---- 左右: 横へ40ずらして2発 ----
      if (S(create_type).toLowerCase().includes(S("左右").toLowerCase())) {
        yield* this.Fire(P.item(1), weapon,
          N(P.item(3)) + N(mathop("sin", N(P.item(5)) + 90)) * 40,
          N(P.item(4)) + N(mathop("cos", N(P.item(5)) + 90)) * 40,
          direction, "0", "0", "0", "0", "0");
        yield* this.Fire(P.item(1), weapon,
          N(P.item(3)) + N(mathop("sin", N(P.item(5)) - 90)) * 40,
          N(P.item(4)) + N(mathop("cos", N(P.item(5)) - 90)) * 40,
          direction, "0", "0", "0", "0", "0");
        return;
      }
      // ---- ショット: 「ショットNN」の NN-10 発を拡散 e でばらまく ----
      if (S(create_type).toLowerCase().includes(S("ショット").toLowerCase())) {
        const cnt = Math.max(0, Math.floor(N(S(letterOf(create_type, 5)) + S(letterOf(create_type, 6))) - 10));
        for (let i = 0; i < cnt; i++) {
          const [mx, my] = muzzle(50, 0);
          yield* this.Fire(P.item(1), weapon, mx, my, N(P.item(5)) + N(random(0 - N(this.e), this.e)), "0", "0", "0", "0", "0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(equals(create_type, "1マスガード"))) {
        // 45°刻みに丸めた正面1マスへ C付きガードを置く
        this.Temp1 = N(Math.round(N(N(P.item(5)) / 45))) * 45;
        G.Bullet_and_effect.add(P.item(1));
        G.Bullet_and_effect.add(S("C") + S(weapon));
        G.Bullet_and_effect.add(N(Math.round(N(N(P.item(3)) + N(mathop("sin", this.Temp1)) * 50) / 50)) * 50);
        G.Bullet_and_effect.add(N(Math.round(N(N(P.item(4)) + N(mathop("cos", this.Temp1)) * 50) / 50)) * 50);
        G.Bullet_and_effect.add(this.Temp1);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        yield* this.Create_guard(S(Math.round(N(N(G.Bullet_and_effect.item(N(G.Bullet_and_effect.length) - 6)) / 50))) + S(S("/") + S(Math.round(N(N(G.Bullet_and_effect.item(N(G.Bullet_and_effect.length) - 5)) / 50)))));
        return;
      }
      if (B(equals(create_type, "3マスガード")) || B(equals(create_type, "半円ガード"))) {
        // 正面マスを中心に横3マス（半円は45°刻みで扇形に）
        this.Temp1 = N(Math.round(N(N(P.item(5)) / 90))) * 90;
        this.Temp2 = N(Math.round(N(N(P.item(3)) + N(mathop("sin", this.Temp1)) * 50) / 50)) * 50;
        this.Temp3 = N(Math.round(N(N(P.item(4)) + N(mathop("cos", this.Temp1)) * 50) / 50)) * 50;
        this.Temp4 = "-50";
        this.Temp5 = this.Temp1;
        if (B(equals(create_type, "半円ガード"))) {
          this.Temp1 = N(this.Temp1) - 90;
        }
        for (let i = 0; i < 3; i++) {
          if (B(equals(create_type, "半円ガード"))) {
            this.Temp1 = N(this.Temp1) + 45;
          }
          G.Bullet_and_effect.add(P.item(1));
          G.Bullet_and_effect.add(S(B(equals(this.Temp4, "0")) ? "C" : "S") + S(weapon));
          G.Bullet_and_effect.add(N(this.Temp2) + N(mathop("sin", N(this.Temp5) + 90)) * N(this.Temp4));
          G.Bullet_and_effect.add(N(this.Temp3) + N(mathop("cos", N(this.Temp5) + 90)) * N(this.Temp4));
          G.Bullet_and_effect.add(this.Temp1);
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          if (B(equals(create_type, "半円ガード"))) {
            G.Bullet_and_effect.add(B(equals(this.Temp4, "0")) ? "0" : N(1) + N(compare("0", this.Temp4) < 0));
          } else {
            G.Bullet_and_effect.add("0");
          }
          yield* this.Create_guard(S(Math.round(N(N(G.Bullet_and_effect.item(N(G.Bullet_and_effect.length) - 6)) / 50))) + S(S("/") + S(Math.round(N(N(G.Bullet_and_effect.item(N(G.Bullet_and_effect.length) - 5)) / 50)))));
          this.Temp4 = N(this.Temp4) + 50;
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(equals(create_type, "ばらまき"))) {
        this.Temp1 = direction;
        for (let i = 0; i < 5; i++) {
          yield* this.Fire(P.item(1), weapon, P.item(3), P.item(4), this.Temp1, this.Temp1, "10", "0", "0", "0");
          this.Temp1 = N(this.Temp1) + 72;
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (S(create_type).toLowerCase().includes(S("回転投げ").toLowerCase())) {
        const [mx, my] = muzzle(50, 0);
        yield* this.Fire(P.item(1), weapon, mx, my, direction, direction, "0", "0", "0", "0");
        return;
      }
      if (S(create_type).toLowerCase().includes(S("特殊投げ").toLowerCase())) {
        const [mx, my] = muzzle(50, 0);
        yield* this.Fire(P.item(1), weapon, mx, my, direction, direction, "20", "-20", "0", "0");
        return;
      }
      if (B(equals(create_type, "シェア投げ"))) {
        yield* this.Fire(P.item(1), weapon, P.item(3), P.item(4), direction, "0", "0", "0", "0", "0");
        const [mx, my] = muzzle(50, 0);
        yield* this.Fire(P.item(1), S("S") + S(weapon), mx, my, direction, B(equals(weapon, "シェアバリア")) ? "15" : "0", "0", "0", "0", "0");
        return;
      }
      if (B(equals(create_type, "自分"))) {
        if (B(equals(P.item(1), G.ID))) {
          const [mx, my] = muzzle(50, 0);
          yield* this.Fire(P.item(1), weapon, mx, my, direction, "0", "0", "0", "0", "0");
        }
        return;
      }
  }

  // procedure: "Laser detect"
  *Laser_detect(): ScriptGen {
    // レーザーの遮断判定（Bullet action の Laser から）。i/j は呼び出し側が入れた目標点。
    // 最初の1周（k = -Number_of_data）は CLOUD を見ず、目標点との幾何判定だけを行う。
    // レーザー帯に目標が入れば e = "-" で return し、途中のプレイヤーが帯に居れば i/j を差し替えて判定し直す。
      this.e = "0";
      this.k = (N(0) - N(G.Number_of_data));
      const steps = Math.max(0, Math.floor(N(this.f)));
      for (let r = 0; r < steps; r++) {
        if (B(equals(this.Temp2_2.item(5), "0"))) {
          if (B((compare("-1", this.k) < 0))) {
            this.f = "0";
            if (B(equals(G.CLOUD.item((N(this.k) + N(16))), "0"))) {
              if (B((!B(equals(this.Bullet_team_ID, G.CLOUD.item((N(this.k) + N(12)))))))) {
                if (B((compare(mathop("sqrt", (N((N((N(G.CLOUD.item((N(this.k) + N(3)))) - N(this.Temp1_2.item(3)))) * N((N(G.CLOUD.item((N(this.k) + N(3)))) - N(this.Temp1_2.item(3)))))) + N((N((N(G.CLOUD.item((N(this.k) + N(4)))) - N(this.Temp1_2.item(4)))) * N((N(G.CLOUD.item((N(this.k) + N(4)))) - N(this.Temp1_2.item(4)))))))), (N(this.Temp2_2.item(2)) + N(30))) < 0))) {
                  this.i = G.CLOUD.item((N(this.k) + N(3)));
                  this.j = G.CLOUD.item((N(this.k) + N(4)));
                  this.f = "1";
                }
              }
            }
          } else {
            this.f = "1";
          }
        } else {
          this.f = "1";
        }
        if (B(equals(this.f, "1"))) {
          this.e = (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(this.Temp2_2.item(2)))));
          this.f = (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(this.Temp2_2.item(2)))));
          this.g = (N((B((compare(mathop("abs", (N(this.j) - N((N((N(this.Temp1_2.item(4)) + N(this.f))) / N(2))))), (N((N(mathop("abs", (N(this.Temp1_2.item(4)) - N(this.f)))) + N((N(this.Temp2_2.item(3)) + N(25))))) / N(2))) < 0)) && B((compare(mathop("abs", (N(this.i) - N((N((N(this.Temp1_2.item(3)) + N(this.e))) / N(2))))), (N((N(mathop("abs", (N(this.Temp1_2.item(3)) - N(this.e)))) + N((N(this.Temp2_2.item(3)) + N(25))))) / N(2))) < 0)))) - N(0));
          this.h = (N((compare((N(mathop("abs", (N((N((N(this.Temp1_2.item(3)) - N(this.i))) * N((N(this.f) - N(this.j))))) - N((N((N(this.Temp1_2.item(4)) - N(this.j))) * N((N(this.e) - N(this.i)))))))) / N(mathop("sqrt", (N((N((N(this.Temp1_2.item(3)) - N(this.e))) * N((N(this.Temp1_2.item(3)) - N(this.e))))) + N((N((N(this.Temp1_2.item(4)) - N(this.f))) * N((N(this.Temp1_2.item(4)) - N(this.f))))))))), (N((N(this.Temp2_2.item(3)) + N(25))) / N(2))) < 0)) - N(0));
          if (B((B(equals(this.g, "1")) && B(equals(this.h, "1"))))) {
            this.e = "-";
            return;
          }
        }
        this.k = N(this.k) + N(G.Number_of_data);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Create guard %s"
  *Create_guard(position: any): ScriptGen {
      // ガード設置マス（Guard リストは [位置, 向き, 状態] の3つ組）を登録する。
      // 空き（"" の位置）があれば再利用し、Bullet_and_effect へはガード番号を積む。
      // Temp1 が "A" なら向きは "A"（BSガード）、それ以外は Temp1+180。
      if (G.Guard.contains("")) {
        G.Bullet_and_effect.add(N(G.Guard.itemNum("")) - 1);
        if (B(equals(this.Temp1, "A"))) {
          G.Guard.replace(N(G.Guard.itemNum("")) + 1, "A");
        } else {
          G.Guard.replace(N(G.Guard.itemNum("")) + 1, N(this.Temp1) + 180);
        }
        G.Guard.replace(N(G.Guard.itemNum("")) + 2, "0");
        G.Guard.replace(G.Guard.itemNum(""), position);
      } else {
        G.Bullet_and_effect.add(G.Guard.length);
        G.Guard.add(position);
        if (B(equals(this.Temp1, "A"))) {
          G.Guard.add("A");
        } else {
          G.Guard.add(N(this.Temp1) + 180);
        }
        G.Guard.add("0");
      }
  }

  // procedure: "Bullet wall %s %s"
  *Bullet_wall_2(position: any, damage: any): ScriptGen {
      // 弾が壁/ギミック/ガードに当たったかの判定（Bullet action から呼ばれる）。
      // 呼び出し前提: Temp1_2 = 弾レコード（[1]=所有者 [2]=種別）、
      // position = 弾のグリッド位置キー、damage = 弾量フラグ。結果は this.Bullet_wall。
      if (B(G.Bullet_wall.contains(position))) {
        this.Bullet_wall = "1";
        // ギミック壁なら、自分が撃った記録として My_shot にも残す
        // （Shot は 00..99 の 2 桁連番）
        if (B(equals(G.ID, this.Temp1_2.item(1)))) {
          if (B(equals(damage, "1"))) {
            if (B(this.Gem_wall.contains(position))) {
              this.Gem_wall.replace((N(this.Gem_wall.itemNum(position)) + N(1)), (N(this.Gem_wall.item((N(this.Gem_wall.itemNum(position)) + N(1)))) + N((N(G.Bullet_damage.item((N(G.Bullet_damage.itemNum(this.Temp1_2.item(2))) + N(1)))) * N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(23))))))));
            } else {
              if (B(this.Gimmick_wall.contains(position))) {
                yield* this.Shot_roll();
                G.My_shot.add((S((N(this.Gimmick_wall.itemNum(position)) + N(800))) + S((S(G.Shot) + S("00")))));
              }
            }
          }
        }
      } else {
        this.Bullet_wall = "0";
        // ガード判定: Guard は [位置, 向き, 耐久] の 3 件組（走査位置は Menu[104]）。
        // 向きが "A"（全方位）か、弾の向きとの角度差 60 未満のときだけ弾を受け、
        // 耐久へ 弾量 × 所有者の field 24 を加算して即 return する。
        // 弾の向きは Bullet_damage テーブルの [+2] が指す Temp1_2 フィールド
        G.Menu.replace(104, "0");
        const guardSlots = Math.max(0, Math.floor(N((N(G.Guard.length) / N(3)))));
        for (let r = 0; r < guardSlots; r++) {
          if (B(equals(G.Guard.item((N(G.Menu.item(104)) + N(1))), position))) {
            if (B((B(equals(G.Guard.item((N(G.Menu.item(104)) + N(2))), "A")) || B((compare(mathop("abs", (N(mod((N((N(G.Guard.item((N(G.Menu.item(104)) + N(2)))) - N(this.Temp1_2.item(G.Bullet_damage.item((N(G.Bullet_damage.itemNum(this.Temp1_2.item(2))) + N(2))))))) + N(180)), 360)) - N(180))), "60") < 0))))) {
              this.Bullet_wall = "1";
              if (B(equals(damage, "1"))) {
                G.Guard.replace((N(G.Menu.item(104)) + N(3)), (N(G.Guard.item((N(G.Menu.item(104)) + N(3)))) + N((N(G.Bullet_damage.item((N(G.Bullet_damage.itemNum(this.Temp1_2.item(2))) + N(1)))) * N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(23))))))));
              }
              return;
            }
          }
          G.Menu.replace(104, (N(G.Menu.item(104)) + N(3)));
          if (!this.rt.warpActive) yield;
        }
      }
  }

  // procedure: "Shot roll"
  // 17.1 新設: Shot 連番を 00..99 で循環させる共通手順。
  *Shot_roll(): ScriptGen {
      G.Shot = N(G.Shot) + N(1);
      if (B((compare("99", G.Shot) < 0))) {
        G.Shot = "0";
      }
      if (B(equals(S(G.Shot).length, "1"))) {
        G.Shot = (S("0") + S(G.Shot));
      }
  }

}
