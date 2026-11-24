// Pen/All サブモジュール（world）: 初期値構築・インベントリ・壁判定・モーション・バフ・サウンド
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_Cloud } from "./cloud.js";

export class Pen_All_World extends Pen_All_Cloud {
  // procedure: "Hit wall"
  *Hit_wall(): ScriptGen {
      // 壁との相互作用と移動補正を毎フレーム行う。
      // 前半: Wall___object を走査し、当たり判定キー（Wall_position）と
      //   近接オブジェクトの効果（茂み・トゲ・ブースター・泥・ジェム・ワープ床・
      //   ロッカー、施設メニューの接近アニメーション）を処理する。
      //   対象ゾーンは (X < 450 かつ gridX < 9) || (X > 400 かつ gridX > 8)
      //   （ロビー側と対戦側で見るグリッド範囲が切り替わる）。
      // 後半: 前フレーム位置（Menu[10]/[11]）からの移動量を小刻みに再現し、
      //   Fix position で壁へめり込まない位置まで進める。f/g は Fix position が
      //   読む共有フィールド（1 ステップの移動量）なので this.f / this.g のまま渡す。
      // ギミック壁（20〜24, 28）の f6 はゾーン外でも毎フレーム減衰する。
      this.Wall_position.deleteAll();
      this.a = "0";
      const records = Math.max(0, Math.floor(N(G.Wall___object.length) / N(7)));
      for (let r = 0; r < records; r++) {
        const base = N(this.a);
        const gridX = G.Wall___object.item(base + 3);
        let type = S(G.Wall___object.item(base + 2));
        if (B(equals(S(type).length, "1"))) {
          type = (S("0") + S(type));
        }
        const inZone = (B(compare(G.X, "450") < 0) && B(compare(gridX, "9") < 0))
          || (B(compare("400", G.X) < 0) && B(compare("8", gridX) < 0));
        if (inZone) {
          this.IDX = (N((N(gridX) * N(50))) - N(G.X));
          this.IDY = (N((N(G.Wall___object.item(base + 4)) * N(50))) - N(G.Y));
          if (B(S("01 04 05 06 08 09 10 11 12 13 16 17 18 20 21 22 24 26 28").includes(S(type)))) {
            const key = G.Wall___object.item(base + 1);
            if (B(S("01 06 20 21 22 24 28").includes(S(type)))) {
              // レーザーで切断できる壁は、照準線（Laser_sight）に入った時点で
              // そのキー以降の照準を全部打ち切る
              if (B(this.Laser_sight.contains(key))) {
                const cut = this.Laser_sight.itemNum(key);
                const tail = Math.max(0, Math.floor(N((N(this.Laser_sight.length) - N(cut)) + N(1))));
                for (let k = 0; k < tail; k++) {
                  this.Laser_sight.delete(cut);
                  if (!this.rt.warpActive) yield;
                }
              }
            }
            if (B(compare(mathop("abs", this.IDX), "100") < 0) && B(compare(mathop("abs", this.IDY), "100") < 0)) {
              this.Wall_position.add(key);
            }
          }
          if (B(equals(type, "28"))) {
            // 敵陣ジェム: 相手側の陣地に居ると負のジェムエネルギーが溜まる
            if (B(compare(mathop("abs", this.IDX), "500") < 0) && B(compare(mathop("abs", this.IDY), "500") < 0)) {
              if (B((B(equals(letterOf(G.Team_ID, 1), "1")) && B(compare("3200", G.X) < 0))
                  || (B(equals(letterOf(G.Team_ID, 1), "2")) && B(compare(G.X, "3200") < 0)))) {
                yield* this.Put_buff("負のジェムエネルギー", "5");
              }
            }
          }
          if (B(compare(mathop("abs", this.IDX), "150") < 0) && B(compare(mathop("abs", this.IDY), "150") < 0)) {
            if (B(equals(type, "03"))) {
              // 茂み: 半径内（Military Pico は広い）で隠れる
              const radius = (N(26) + N((N(equals(G.Character_name, "Military Pico")) * N(75))));
              if (B(compare(mathop("abs", this.IDX), radius) < 0) && B(compare(mathop("abs", this.IDY), radius) < 0)) {
                G.Bush = "1";
                G.Hiding = "1";
              }
            }
            if (B(equals(type, "06"))) {
              // トゲ: 十字（60×25 / 25×60）内で毎フレーム 1 ダメージ。
              // 1 未満から減ったときだけ 0 になり、1 からは 1 に戻る（トゲでは死なない）
              if (B((B(compare(mathop("abs", this.IDX), "60") < 0) && B(compare(mathop("abs", this.IDY), "25") < 0))
                  || (B(compare(mathop("abs", this.IDX), "25") < 0) && B(compare(mathop("abs", this.IDY), "60") < 0)))) {
                const wasBelow1 = B(compare(G.Health, "1") < 0) ? "1" : "0";
                G.Health = N(G.Health) + N((N(-1) * N(G.FPS_temp)));
                if (B(compare(G.Health, "1") < 0)) {
                  G.Health = B(equals(wasBelow1, "1")) ? "0" : "1";
                }
                this.rt.soundPlay("93d6d2b73d6779247a2eb6a5011deb8a.wav");
                G.Menu.replace(6, "1");
                G.Menu.replace(7, "100");
                G.Menu.replace(8, "1");
              }
            }
            if (B(equals(type, "19"))) {
              // ブースター: f5 の向きへ加速
              if (B(compare(mathop("abs", this.IDX), "25") < 0) && B(compare(mathop("abs", this.IDY), "25") < 0)) {
                this.rt.soundPlay("2fb648a0cd07fbef0a8819d8e3bae0d9.wav");
                G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", G.Wall___object.item(base + 5))) * N((N(10) * N(G.FPS_temp)))));
                G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", G.Wall___object.item(base + 5))) * N((N(10) * N(G.FPS_temp)))));
              }
            }
            if (B(equals(type, "27"))) {
              if (B(compare(mathop("abs", this.IDX), "26") < 0) && B(compare(mathop("abs", this.IDY), "26") < 0)) {
                this.Mud = "1";
              }
            }
          }
          if (B(equals(type, "23"))) {
            // ワープ床: f6 が負のあいだ踏み続けると f5 が溜まり、2250 超で
            // f7 の 6 桁（行き先グリッド×2、−500 オフセット）へ転送される
            if (B(compare(mathop("abs", this.IDX), "25") < 0) && B(compare(mathop("abs", this.IDY), "25") < 0)) {
              if (B(compare(G.Wall___object.item(base + 6), "0") < 0)) {
                if (B(equals(G.Special_weapon, "0"))) {
                  G.Wall___object.replace(base + 5, (N(G.Wall___object.item(base + 5)) + N((N(15) * N(G.FPS_temp)))));
                  if (B(compare("2250", G.Wall___object.item(base + 5)) < 0)) {
                    this.rt.soundPlay("ca59bd66b9a2dd04c17bd3658227b194.wav");
                    yield* this.Put_buff("平和", "60");
                    const dest = G.Wall___object.item(base + 7);
                    const destX = (N((S(letterOf(dest, 1)) + S((S(letterOf(dest, 2)) + S(letterOf(dest, 3)))))) - N(500));
                    const destY = (N((S(letterOf(dest, 4)) + S((S(letterOf(dest, 5)) + S(letterOf(dest, 6)))))) - N(500));
                    G.X = (N(destX) * N(50));
                    G.Y = (N(destY) * N(50));
                    G.Wall___object.replace(base + 5, "0");
                    G.Wall___object.replace(base + 6, "300");
                    G.Wall___object.replace((N(G.Wall___object.itemNum((S(destX) + S((S("/") + S(destY)))))) + N(5)), "300");
                  }
                }
              }
            } else {
              G.Wall___object.replace(base + 5, "0");
            }
          }
          if (B(equals(type, "04"))) {
            const near = B(compare(mathop("abs", this.IDX), "75") < 0) && B(compare(mathop("abs", this.IDY), "75") < 0);
            yield* this.CSM_menu("2", near ? "160" : "520", "M", "5");
          }
          if (B(equals(type, "05"))) {
            const near = B(compare(mathop("abs", this.IDX), "25") < 0) && B(compare(mathop("abs", this.IDY), "75") < 0);
            yield* this.CSM_menu("95", near ? "160" : "520", "M", "4");
          }
          if (B(equals(type, "11"))) {
            // ロッカー: 近づいたら所持武器をサブ武器が前へ来るよう並べ替える（1 回だけ）
            if (B(compare(mathop("abs", this.IDX), "75") < 0) && B(compare(mathop("abs", this.IDY), "75") < 0)) {
              if (B(equals(G.Menu.item(19), "0"))) {
                let d = G.Got_weapon.length;
                let moved: any = "0";
                const count = Math.max(0, Math.floor(N(G.Got_weapon.length)));
                for (let k = 0; k < count; k++) {
                  const isSub = (N(S(G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Got_weapon.item(d)))) + N(1)))).toLowerCase().includes(S("サブ"))) + N(0));
                  if (B(equals(isSub, "1"))) {
                    G.Got_weapon.insert(G.Got_weapon.item(d), (N((N(G.Got_weapon.length) - N(moved))) + N(1)));
                    G.Got_weapon.delete(d);
                    moved = N(moved) + N(1);
                  }
                  d = N(d) + N(-1);
                  if (!this.rt.warpActive) yield;
                }
                G.Menu.replace(25, (N(G.Got_weapon.length) - N(moved)));
                G.Menu.replace(26, "0");
                G.Menu.replace(27, "0");
                G.Menu.replace(19, "5");
              }
            } else {
              if (B(equals(G.Menu.item(19), "5"))) {
                G.Menu.replace(19, "0");
              }
            }
          }
          if (B(equals(type, "16"))) {
            const near = B(compare(mathop("abs", this.IDX), "75") < 0) && B(compare(mathop("abs", this.IDY), "75") < 0);
            yield* this.CSM_menu("86", near ? "160" : "520", "M", "4");
          }
          if (B(equals(type, "17"))) {
            const near = B(compare(mathop("abs", this.IDX), "75") < 0) && B(compare(mathop("abs", this.IDY), "25") < 0);
            yield* this.CSM_menu("94", near ? "160" : "520", "M", "4");
          }
        }
        if (B(S("20 21 22 23 24 28").includes(S(type)))) {
          G.Wall___object.replace(base + 6, (N(G.Wall___object.item(base + 6)) - N(G.FPS_temp)));
        }
        this.a = N(this.a) + N(7);
        if (!this.rt.warpActive) yield;
      }
      // 移動補正: 前フレーム位置からの差分を 1 ずつ刻んで Fix position に通す
      let dx = (N(G.X) - N(G.Menu.item(10)));
      let dy = (N(G.Y) - N(G.Menu.item(11)));
      const total = (N(mathop("abs", dx)) + N(mathop("abs", dy)));
      const speedSum = (N(mathop("abs", G.Speed_x)) + N(mathop("abs", G.Speed_y)));
      if (B(compare(G.FPS, "15") < 0) || B(compare("1.5", speedSum) < 0) || B(compare(total, "100") < 0)) {
        if (B(compare("10", speedSum) < 0) && B(compare("100", total) < 0)) {
          // 速すぎる移動は前位置へ戻す（壁抜け・テレポート対策）
          G.X = G.Menu.item(10);
          G.Y = G.Menu.item(11);
        } else {
          if (B(compare("7", (N(mathop("abs", dx)) / N(G.FPS_temp))) < 0) || B(compare("7", (N(mathop("abs", dy)) / N(G.FPS_temp))) < 0)) {
            if (B(compare("15", total) < 0)) {
              yield* this.Get_mission_point("Dash", "15");
            } else {
              yield* this.Get_mission_point("Dash", total);
            }
          }
          const steps = mathop("ceiling", (N(total) / N(1)));
          this.f = (N(dx) / N(steps));
          this.g = (N(dy) / N(steps));
          if (B(equals(dx, "0"))) {
            dx = (N((N((compare(mod(G.X, 50), "25") < 0)) * N(2))) - N(1));
          } else {
            dx = (N(dx) / N(mathop("abs", dx)));
          }
          if (B(equals(dy, "0"))) {
            dy = (N((N((compare(mod(G.Y, 50), "25") < 0)) * N(2))) - N(1));
          } else {
            dy = (N(dy) / N(mathop("abs", dy)));
          }
          G.X = G.Menu.item(10);
          G.Y = G.Menu.item(11);
          yield* this.Fix_position(steps, (N(this.Temp1_2.item(3)) * N(50)), (N(this.Temp1_2.item(4)) * N(50)), (N((N((compare("0", dx) < 0)) * N(30))) - N(15)), (N((N((compare("0", dy) < 0)) * N(30))) - N(15)));
        }
      }
      // カメラ: シェイク中（Menu[14] > 0）は乱数を足してカウンタを減らす
      if (B(compare("0", G.Menu.item(14)) < 0)) {
        G.All_camera_x = (N(G.X) + N((N(G.Camera_x) + N(random(-3, 3)))));
        G.All_camera_y = (N(G.Y) + N((N(G.Camera_y) + N(random(-3, 3)))));
        yield* this.CSM_menu("14", "-1", "C", "0");
      } else {
        G.All_camera_x = (N(G.X) + N(G.Camera_x));
        G.All_camera_y = (N(G.Y) + N(G.Camera_y));
      }
      if (B(compare("0", this.Laser_sight.length) < 0)) {
        G.Laser_sight_length = (N((N(this.Laser_sight.length) * N(50))) - N(5));
      } else {
        G.Laser_sight_length = "0";
      }
  }

  // procedure: "Reload inventory %s"
  *Reload_inventory(number: any): ScriptGen {
      // 残弾の回復とチャージ蓄積（毎フレーム呼ばれる）。
      // スロットレイアウトは Set weapon と同じ [+1]=名前 [+2]=種別 [+3]=残弾
      // [+4]=容量（発射時は消費量も兼ねる） [+5]=チャージ蓄積。
      const type = S(G.Inventory_2.item(N(number) + 2));
      const ammoIdx = N(number) + 3, capIdx = N(number) + 4, chargeIdx = N(number) + 5;
      if (type.toLowerCase().includes(S("オーバーヒート").toLowerCase())) {
        // オーバーヒート: 負値が蓄熱中。冷え切るまで負方向へ進み、
        // 正値のまま非選択なら符号を反転して冷却を始める
        if (B(compare(G.Inventory_2.item(ammoIdx), "0") < 0)) {
          G.Inventory_2.replace(ammoIdx, N(G.Inventory_2.item(ammoIdx)) - N(G.FPS_temp));
          if (B(compare(G.Inventory_2.item(capIdx), mathop("abs", G.Inventory_2.item(ammoIdx))) < 0)) {
            G.Inventory_2.replace(ammoIdx, G.Inventory_2.item(capIdx));
          }
        } else if (B(!B(equals(number, G.Inventory))) && B(!B(equals(G.Inventory_2.item(ammoIdx), G.Inventory_2.item(capIdx))))) {
          G.Inventory_2.replace(ammoIdx, 0 - N(G.Inventory_2.item(ammoIdx)));
        }
        return;
      }
      // 実効容量: サブ武器は Item_list の倍率（名前インデックス+4）が掛かる
      if (type.toLowerCase().includes(S("サブ").toLowerCase())) {
        this.b = G.Item_list.item(N(G.Weapon.item(G.Weapon_name.itemNum(G.Inventory_2.item(N(number) + 1)))) + 4);
        this.b = B(compare("1", this.b) < 0) ? N(G.Inventory_2.item(capIdx)) * N(this.b) : G.Inventory_2.item(capIdx);
      } else {
        this.b = G.Inventory_2.item(capIdx);
      }
      if (B(compare(G.Inventory_2.item(ammoIdx), G.Inventory_2.item(capIdx)) < 0)) {
        this.a = "0"; // 満タンでない
      } else {
        this.a = "1"; // 満タン: チャージ蓄積フェーズ
        if (type.toLowerCase().includes(S("チャージ").toLowerCase())) {
          this.d = G.Inventory_2.item(N(number) + 2);
          this.c = S(this.d).length;
          this.e = "0";
          if (type.toLowerCase().includes(S("サブ").toLowerCase())) {
            this.e = "1";
          } else if (B(equals(G.Scoping, "0"))) {
            G.Inventory_2.replace(chargeIdx, "0");
          } else {
            this.e = "1";
          }
          if (B(equals(this.e, "1"))) {
            // チャージ速度は種別名の末尾4桁-1000 で決まる
            this.f = G.Inventory_2.item(chargeIdx);
            this.g = this.f;
            const tail4 = S(letterOf(this.d, N(this.c) - 3)) + S(S(letterOf(this.d, N(this.c) - 2)) + S(S(letterOf(this.d, N(this.c) - 1)) + S(letterOf(this.d, this.c))));
            this.f = N(this.f) + N(100) / (N(tail4) - 1000) * N(G.FPS_temp);
            if (B(compare("100", this.f) < 0)) this.f = "100";
            G.Inventory_2.replace(chargeIdx, this.f);
            // 33 ごとの区切りを跨いだらチャージ音
            if (B(!type.toLowerCase().includes(S("サブ").toLowerCase()))) {
              if (B(compare(mod(this.f, 33), mod(this.g, 33)) < 0)) {
                this.rt.soundPlay(B(compare("99", this.f) < 0) ? "a6e6fc72f8ae8041291a30933682b661.wav" : "37613abfa9192f6928021ff88984b2c1.wav");
              }
            }
          }
        } else {
          G.Inventory_2.replace(chargeIdx, "0");
        }
      }
      // 回復: サブ武器か選択中スロットは FPS_temp ずつ、それ以外は 7/FPS ずつ
      const fastRecovery = type.toLowerCase().includes(S("サブ").toLowerCase()) || B(equals(number, G.Inventory));
      if (fastRecovery) {
        const rate = type.toLowerCase().includes(S("二丁拳銃").toLowerCase()) && B(equals(G.Scoping, "1")) ? 1.5 * N(G.FPS_temp) : N(G.FPS_temp);
        G.Inventory_2.replace(ammoIdx, N(G.Inventory_2.item(ammoIdx)) + rate);
      } else if (B(!type.toLowerCase().includes(S("呪い").toLowerCase()))) {
        G.Inventory_2.replace(ammoIdx, N(G.Inventory_2.item(ammoIdx)) + 7 / N(G.FPS));
        if (B(!type.toLowerCase().includes(S("サブ").toLowerCase()))) G.Inventory_2.replace(chargeIdx, "0");
      }
      // 実効容量でクランプ。サブ武器が空から満タンになったら音
      if (B(compare(this.b, G.Inventory_2.item(ammoIdx)) < 0)) {
        G.Inventory_2.replace(ammoIdx, this.b);
        if (B(equals(this.a, "0")) && type.toLowerCase().includes(S("サブ").toLowerCase())) {
          this.rt.soundPlay("f177de53591bce5e0f43d3c66eb3b2c9.wav");
        }
      }
  }

  // procedure: "Set val" (warp)
  *Set_val(): ScriptGen {
    this.rt.pushWarp();
    try {
        // 全体初期化。起動時に一度だけ呼ばれる。
        // レコード長は Cloud memo（フィールド名一覧）の項目数 = 62 が正。
        this.visible = false;
        G.Number_of_data = G.Cloud_memo.length;
        yield* this.Create_user_ID();
        // 作業用リストをすべて空にする
        G.CLOUD.deleteAll();
        this.Cloud_check.deleteAll();
        this.Player_movement.deleteAll();
        G.Bullet_and_effect.deleteAll();
        this.Delete_bullet.deleteAll();
        this.Screen_effect.deleteAll();
        this.Delete_screen_effect.deleteAll();
        this.Players_shot.deleteAll();
        this.Laser_sight.deleteAll();
        G.Got_weapon.deleteAll();
        G.Buff_Debuff.deleteAll();
        this.Chat_user.deleteAll();
        this.Screen_stamp.deleteAll();
        G.Blocked_player.deleteAll();
        this.Skill_counter.deleteAll();
        G.Ignored_invitation.deleteAll();
        G.My_IDs.deleteAll();
        // Menu（116 項目の状態配列）の初期値。[値, 個数] の並びで組み立てる。
        // 意味のある位置: 2=520（基準幅）, 23=40, 24=-250, 51=160, 62=270,
        // 63="-", 85="0000"（通報対象の初期値）, 98=100, 100..103="-352"。
        // 組み立て後に 49=経過秒数, 76="-1", 111="0000", 113="233", 116="-" を差し替え、
        // 29/30 はショップ集計、88 はペット集計で後から書く。
        G.Menu.deleteAll();
        const menuInit: [string, number][] = [
          ["0", 1], ["520", 1], ["0", 17], ["520", 1], ["0", 2], ["40", 1], ["-250", 1],
          ["0", 16], ["520", 1], ["0", 9], ["160", 1], ["0", 10], ["270", 1], ["-", 1],
          ["0", 5], ["520", 2], ["0", 14], ["0000", 1], ["520", 1], ["0", 7], ["520", 2],
          ["0", 2], ["100", 1], ["0", 1], ["-352", 4], ["0", 13],
        ];
        for (const [value, count] of menuInit) {
          for (let i = 0; i < count; i++) {
            G.Menu.add(value);
            if (!this.rt.warpActive) yield;
          }
        }
        G.Menu.replace(49, N(this.rt.daysSince2000()) * 86400);
        G.Menu.replace(76, "-1");
        G.Menu.replace(111, "0000");
        G.Menu.replace(113, "233");
        G.Menu.replace(116, "-");
        // Inventory mode: 先頭 "1" + 空 6 + （"", "", 0, 0, 0, 0）× 15 = 97 項目
        this.Inventory_mode.deleteAll();
        this.Inventory_mode.add("1");
        for (let i = 0; i < 6; i++) {
          this.Inventory_mode.add("");
          if (!this.rt.warpActive) yield;
        }
        for (let i = 0; i < 15; i++) {
          this.Inventory_mode.add("");
          this.Inventory_mode.add("");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          if (!this.rt.warpActive) yield;
        }
        // Turrets: 15 フィールド × 2 基の初期配置（x, y, 向き, ?, ?, 名前, ...）
        G.Turrets.deleteAll();
        const turretInit = [
          "3200", "0", "90", "83", "0", "戦車", "0", "", "", "", "", "", "", "", "",
          "4300", "-750", "90", "83", "0", "0", "0", "-", "0", "0", "0", "0", "0", "0", "0",
        ];
        for (const v of turretInit) G.Turrets.add(v);
        this.Team_chat.deleteAll();
        // 自分の発射・被弾イベントの送信バッファ（空イベントで初期化）
        G.My_shot.deleteAll();
        for (let i = 0; i < 9; i++) {
          G.My_shot.add("0000000");
          if (!this.rt.warpActive) yield;
        }
        this.Players_hit.deleteAll();
        G.My_hit.deleteAll();
        for (let i = 0; i < 6; i++) {
          G.My_hit.add("000000000");
          if (!this.rt.warpActive) yield;
        }
        G.DATA.deleteAll();
        for (let i = 0; i < 10; i++) {
          G.DATA.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Motion.deleteAll();
        for (let i = 0; i < 10; i++) {
          G.Motion.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.Buff_name.deleteAll();
        // Mobile_2: タッチ UI のレイアウト初期値
        G.Mobile_2.deleteAll();
        G.Mobile_2.add("-100");
        G.Mobile_2.add("0");
        G.Mobile_2.add("100");
        G.Mobile_2.add("0");
        G.Mobile_2.add("-");
        for (let i = 0; i < 19; i++) {
          G.Mobile_2.add("0");
          if (!this.rt.warpActive) yield;
        }
        // Buff name: Buff（20 フィールド × n）から名前だけ抜く
        this.a = "1";
        const buffCount = Math.max(0, Math.floor(N(G.Buff.length) / 20));
        for (let i = 0; i < buffCount; i++) {
          this.Buff_name.add(G.Buff.item(this.a));
          this.a = N(this.a) + 20;
          if (!this.rt.warpActive) yield;
        }
        // Bullet name: Bullet list の "" 区切りの直後にある名前を集める。
        // Bullet にはその名前の Bullet list 内の位置（先頭オフセット）を入れる。
        this.Bullet_name.deleteAll();
        this.a = "0";
        const bulletFields = Math.max(0, Math.floor(N(G.Bullet_list.length)));
        for (let i = 0; i < bulletFields; i++) {
          this.a = N(this.a) + 1;
          if (B(equals(G.Bullet_list.item(N(this.a) - 1), ""))) {
            this.Bullet_name.add(G.Bullet_list.item(this.a));
          }
          if (!this.rt.warpActive) yield;
        }
        this.Bullet.deleteAll();
        this.a = "0";
        const bulletNames = Math.max(0, Math.floor(N(this.Bullet_name.length)));
        for (let i = 0; i < bulletNames; i++) {
          this.a = N(this.a) + 1;
          this.Bullet.add(G.Bullet_list.itemNum(this.Bullet_name.item(this.a)));
          if (!this.rt.warpActive) yield;
        }
        // Character tree の進行度（10 ごとに並ぶ 6 番目）を 0 に戻す
        this.a = "6";
        const treeCount = Math.max(0, Math.floor(N(G.Character_tree.length) / 10));
        for (let i = 0; i < treeCount; i++) {
          G.Character_tree.replace(this.a, "0");
          this.a = N(this.a) + 10;
          if (!this.rt.warpActive) yield;
        }
        // Weapon name / Weapon: Item list（14 フィールド × n）から武器名と
        // レコード先頭オフセットを集める。ついでに期間限定武器の価格フィールド
        // （+3、"m" を含む形式）: 対象月なら "10"、それ以外は "60" に書き換える。
        G.Weapon_name.deleteAll();
        G.Weapon.deleteAll();
        this.a = "1";
        const itemCount = Math.max(0, Math.floor(N(G.Item_list.length) / 14));
        for (let i = 0; i < itemCount; i++) {
          this.b = G.Item_list.item(this.a);
          G.Weapon_name.add(this.b);
          this.b = G.Item_list.item(N(this.a) + 3);
          if (B(S(this.b).toLowerCase().includes("m"))) {
            if (B(equals(this.rt.current("MONTH"), S(letterOf(this.b, 2)) + S(letterOf(this.b, 3))))) {
              G.Item_list.replace(N(this.a) + 3, "10");
            } else {
              G.Item_list.replace(N(this.a) + 3, "60");
            }
          }
          G.Weapon.add(this.a);
          this.a = N(this.a) + 14;
          if (!this.rt.warpActive) yield;
        }
        // Shop menu: "*カテゴリ名" コスチュームを順にたどり、先頭 1 文字を除いた
        // 名前を並べる。武器名簿に無いカテゴリの前には "" の区切りを入れ、
        // カテゴリ数を数える（通常は c、Bomb 系は d。e は現在のセクションを保持し、
        // Bomb で 1、Curse で 2 になる。Curse 系はどちらにも数えない）。
        // f は直前に区切りが入ったカテゴリ名で、"Team" の間は後続の全項目が
        // Team sub にも入る（原作の判定のまま）。
        G.Shop_menu.deleteAll();
        G.Team_sub.deleteAll();
        this.c = "1";
        this.d = "0";
        this.e = "0";
        this.f = "0";
        this.switchCostume("*Gun");
        while (!B(!B(S(this.costumeNumberName("name")).toLowerCase().includes("*")))) {
          this.a = "1";
          this.b = "";
          const nameLen = Math.max(0, Math.floor(N(S(this.costumeNumberName("name")).length) - 1));
          for (let i = 0; i < nameLen; i++) {
            this.a = N(this.a) + 1;
            this.b = S(this.b) + S(letterOf(this.costumeNumberName("name"), this.a));
            if (!this.rt.warpActive) yield;
          }
          if (!B(equals(this.b, "Gun")) && !B(G.Weapon_name.contains(this.b))) {
            G.Shop_menu.add("");
            this.f = this.b;
            if (B(equals(this.b, "Bomb"))) {
              this.e = "1";
            }
            if (B(equals(this.b, "Curse"))) {
              this.e = "2";
            }
            if (B(equals(this.e, "0"))) {
              this.c = N(this.c) + 1;
            } else if (B(equals(this.e, "1"))) {
              this.d = N(this.d) + 1;
            }
          }
          G.Shop_menu.add(this.b);
          if (B(equals(this.f, "Team"))) {
            G.Team_sub.add(this.b);
          }
          this.nextCostume();
          if (!this.rt.warpActive) yield;
        }
        G.Menu.replace(29, this.c);
        G.Menu.replace(30, this.d);
        // 作者（uk-400）だけが使えるキャラ。それ以外では "-" に潰す
        // （61 番への代入はどちらの分岐も if(false) で無効化済み）
        if (B(equals(this.rt.username, "uk-400"))) {
          if (B(false)) {
            G.Character_tree.replace(61, "Spiky Gobo");
          }
          G.Character_tree.replace(231, "Crystal Gobo");
          G.Character_tree.replace(241, "Gem Cat");
        } else {
          if (B(false)) {
            G.Character_tree.replace(61, "-");
          }
          G.Character_tree.replace(231, "-");
          G.Character_tree.replace(241, "-");
        }
        // 作者以外ではショップから一部の武器を外す
        if (!B(equals(this.rt.username, "uk-400"))) {
          G.Shop_menu.delete(G.Shop_menu.itemNum("コインガン"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("ワープボム"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("サンライトボム"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("ショルダーファン"));
        }
        // Starter（初期所持品）: 固定枠 + 季節枠 + 日替わり枠で組み立てる
        this.Starter.deleteAll();
        this.Starter.add("ピストル");
        if (B(equals(this.rt.current("MONTH"), "8")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))) {
          this.Starter.add("スイカSMG");
        } else {
          this.Starter.add("マシンガン");
        }
        if (B(equals(this.rt.current("MONTH"), "12")) && B(equals(mod(this.rt.current("DATE"), 2), "0"))) {
          this.Starter.add("スノーボールキャノン");
        } else {
          this.Starter.add("アサルトライフル");
        }
        // 日替わり枠 1: サブでも呪いでもない武器から 2 つ（候補プールは Temp1_2。
        // プール構築中は d を種別フィールドの一時置き場に使う）
        this.b = "0";
        this.Temp1_2.deleteAll();
        const weaponCount1 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let i = 0; i < weaponCount1; i++) {
          this.b = N(this.b) + 1;
          this.c = G.Weapon_name.item(this.b);
          if (!B(equals(this.c, ""))) {
            this.d = G.Item_list.item(N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + 1);
            if (!B(S(this.d).toLowerCase().includes("サブ") || S(this.d).toLowerCase().includes("呪い")) &&
                B(G.Shop_menu.contains(this.c)) && !B(this.Starter.contains(this.c))) {
              this.Temp1_2.add(this.c);
            }
          }
          if (!this.rt.warpActive) yield;
        }
        if (!B(0)) {
          this.Temp1_2.delete(this.Temp1_2.itemNum("コインガン"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("ショルダーファン"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("アキュレートスナイパー"));
        }
        // 日替わりインデックス d: 日数（2000 年からの経過 + 0.2666）の下 2 桁から作る
        this.b = mathop("floor", N(this.rt.daysSince2000()) + 0.2666);
        this.d = N(S(letterOf(this.b, N(S(this.b).length) - 1)) + S(letterOf(this.b, S(this.b).length))) + (N(letterOf(this.b, S(this.b).length)) - N(letterOf(this.b, N(S(this.b).length) - 1)));
        this.Starter.add(this.Temp1_2.item(N(mod(this.d, this.Temp1_2.length)) + 1));
        this.Starter.add(this.Temp1_2.item(N(mod(N(this.d) + (N(letterOf(this.b, S(this.b).length)) + 1), this.Temp1_2.length)) + 1));
        this.Starter.add("");
        this.a = N(this.Starter.length) + 1;
        if (B(equals(this.rt.current("MONTH"), "12")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))) {
          this.Starter.add("幸福のポーチ");
          this.Starter.add("アイスブーツ");
          this.Starter.add("かまくら");
        } else {
          this.Starter.add("手榴弾");
          if (B(equals(this.rt.current("MONTH"), "10")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))) {
            this.Starter.add("トリック");
            this.Starter.add("トリート");
          } else {
            this.Starter.add("ミニ手榴弾");
            this.Starter.add("フラッシュボム");
          }
        }
        // 日替わり枠 2: サブ武器から 1 つ
        this.b = "0";
        this.Temp1_2.deleteAll();
        const weaponCount2 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let i = 0; i < weaponCount2; i++) {
          this.b = N(this.b) + 1;
          this.c = G.Weapon_name.item(this.b);
          if (!B(equals(this.c, ""))) {
            if (B(S(G.Item_list.item(N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + 1)).toLowerCase().includes("サブ")) &&
                B(G.Shop_menu.contains(this.c)) && !B(this.Starter.contains(this.c))) {
              this.Temp1_2.add(this.c);
            }
          }
          if (!this.rt.warpActive) yield;
        }
        if (!B(0)) {
          if (B(false)) {
            this.Temp1_2.delete(this.Temp1_2.itemNum("賢者の石"));
          }
          this.Temp1_2.delete(this.Temp1_2.itemNum("ラバーチャーム"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("ワープボム"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("マジックワープ"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("サンライトボム"));
        }
        this.b = mathop("floor", N(this.rt.daysSince2000()) + 0.2666);
        this.Starter.add(this.Temp1_2.item(N(mod(N(this.d) - (N(letterOf(this.b, S(this.b).length)) + 1), this.Temp1_2.length)) + 1));
        this.Starter.add("1");
        this.Starter.add(this.a);
        // ペット集計: Pet data（10 フィールド × n）の 3・6 番を 0 に戻しつつ、
        // Menu[88] に解放済みペット数を数える（作者のエントリより前は作者以外なら
        // 一律 3 に上書きされる。自分のエントリがあれば Menu[89] にその番号）
        G.Guard.deleteAll();
        this.a = "0";
        const petCount = Math.max(0, Math.floor(N(G.Pet_data.length) / 10));
        for (let i = 0; i < petCount; i++) {
          G.Pet_data.replace(N(this.a) + 3, "0");
          G.Pet_data.replace(N(this.a) + 6, "0");
          if (B(compare(N(this.a) + 1, G.Pet_data.itemNum("uk-400")) < 0)) {
            G.Menu.replace(88, N(G.Menu.item(88)) + 1);
            if (!B(equals(this.rt.username, "uk-400"))) {
              G.Menu.replace(88, "3");
            }
          } else if (B(equals(G.Pet_data.item(N(this.a) + 1), this.rt.username))) {
            G.Menu.replace(88, N(G.Menu.item(88)) + 1);
            G.Menu.replace(89, N(this.a) / 10);
          }
          this.a = N(this.a) + 10;
          if (!this.rt.warpActive) yield;
        }
        // Character status: Character_2（15 フィールド × n）の属性列 3..8 ごとに
        // 最小値と最大値を集める（12 項目 = min/max × 6）
        this.Character_status.deleteAll();
        this.a = "2";
        for (let col = 0; col < 6; col++) {
          this.a = N(this.a) + 1;
          this.b = "0";
          this.c = "99999";
          this.d = "-99999";
          const charCount = Math.max(0, Math.floor(N(G.Character_2.length) / 15));
          for (let i = 0; i < charCount; i++) {
            if (!B(equals(G.Character_2.item(N(mathop("floor", (N(this.b) + N(this.a)) / 15)) * 15 + 1), "-"))) {
              this.e = G.Character_2.item(N(this.b) + N(this.a));
              if (B(compare(this.e, this.c) < 0)) {
                this.c = this.e;
              }
              if (B(compare(this.d, this.e) < 0)) {
                this.d = this.e;
              }
            }
            this.b = N(this.b) + 15;
            if (!this.rt.warpActive) yield;
          }
          this.Character_status.add(this.c);
          this.Character_status.add(this.d);
          if (!this.rt.warpActive) yield;
        }
        // Inventory_2: 5 スロット × 6 フィールド（名前 2 + 数値 4）の空枠 + 末尾 "1"
        G.Inventory_2.deleteAll();
        for (let slot = 0; slot < 5; slot++) {
          for (let i = 0; i < 2; i++) {
            G.Inventory_2.add("");
            if (!this.rt.warpActive) yield;
          }
          for (let i = 0; i < 4; i++) {
            G.Inventory_2.add("0");
            if (!this.rt.warpActive) yield;
          }
          if (!this.rt.warpActive) yield;
        }
        G.Inventory_2.add("1");
        G.Temp_inventory.deleteAll();
        // スカラーの初期値
        G.X = "0";
        G.Y = "0";
        G.X_Y = "0/0";
        G.Speed_x = "0";
        G.Speed_y = "0";
        G.Camera_x = "0";
        G.Camera_y = "0";
        G.Zoom = "100";
        this.Hold_click = "0";
        G.Shot = "0";
        G.Mobile = "0";
        G.Bush_buff = "0";
        this.Bullet_damage = "0";
        this.Bomb_damage = "0";
        G.Not_hit = "1";
        G.Not_attack = "1";
        G.Use_item = "100";
        G.Mouse_camera_lock = "0";
        this.Mouse_wheel = "0";
        G.Hide_ghost = "0";
        G.Max_health = "150";
        G.Health = "150";
        G.Health_timer = "0";
        G.Sound = "0";
        G.Character = "0";
        G.Special_skin = "0";
        G.Money = "0";
        G.Tektite = "0";
        G.Kill_counter = "0";
        G.Max_kill = "0";
        this.Kill_point = "0";
        G.Max_rank = "1";
        this.Match_damage = "0";
        G.Shield = "0";
        G.Team_color = "0";
        G.Team_menu = "0";
        G.Lock_on_player = "0000";
        this.Turreting = "0";
        G.Special_weapon = "0";
        G.Charge = "00";
        this.Drag_touch = "";
        this.Dummy_X = "-550";
        this.Dummy_Y = "400";
        this.Frame_cutter = "0";
        this.Chat = "00";
        G.Select_pet = "-1";
        G.Pet_animation = "0";
        G.Frame = "0";
        // Creator フラグ: 作者と協力者のユーザー名かどうか
        G.Creator = N(B(S(this.rt.username).toLowerCase().includes("k-400")) || B(equals(this.rt.username, "uk-300")) || B(equals(this.rt.username, "kz-104")) || B(equals(this.rt.username, "urukazu")) || B(equals(this.rt.username, "Takomaru-s")) || B(equals(this.rt.username, "011208tree")) || B(equals(this.rt.username, "TACT-AIM")) || B(equals(this.rt.username, "Nichium"))) - 0;
        if (B(equals(this.rt.language, "日本語"))) {
          G.Language = "1";
        } else {
          G.Language = "2";
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Set motion"
  *Set_motion(): ScriptGen {
    // 手のポーズ決定。Motion[2] がポーズ種別で、Hand_position 経由で Motion[4..9] を書く。
    // 0=待機の揺れ、1/2=構え、3/4=背負い、5=両手、6=照準、7=固定、8=盾、12=両手固定、13〜15=反動。
    // 9〜11/16/17 はチャージ系で、位相が上限を超えると Menu[66] = 1（打ち切り）と
    // Menu[46] = 0（武器モーション再開）を置く（マウスを押し続けていれば位相を巻き戻して継続）。
      G.Menu.replace(66, "0");
      if (B(equals(G.Motion.item(2), "0"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(170) / N(G.FPS)))));
        this.a = (N(62) + N((N(mathop("sin", G.Motion.item(1))) * N(5))));
        yield* this.Hand_position("0", "0", this.a, "30", (N(this.a) / N(2)), "4");
        if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("近接武装").toLowerCase()))) {
          yield* this.Hand_position("0", "0", (N(0) - N(this.a)), "30", (N(0) - N(this.a)), "7");
        } else {
          yield* this.Hand_position("0", "0", (N(0) - N(this.a)), "30", (N(this.a) / N(-2)), "7");
        }
        G.Motion.replace(10, "0");
      }
      if (B((B(equals(G.Motion.item(2), "1")) || B(equals(G.Motion.item(2), "2"))))) {
        this.a = (N(62) + N(G.Motion.item(1)));
        this.b = (N(30) + N(G.Motion.item(10)));
        yield* this.Hand_position("0", "0", this.a, this.b, (N(this.a) / N(2)), "4");
        if (B(equals(G.Motion.item(2), "1"))) {
          yield* this.Hand_position("0", "0", (N(0) - N(this.a)), this.b, (N(this.a) / N(-2)), "7");
        }
        if (B(equals(G.Motion.item(2), "2"))) {
          yield* this.Hand_position("0", "0", (N(0) - N(this.a)), (N(this.b) - N(10)), (N(this.a) / N(-2)), "7");
        }
      }
      if (B(equals(G.Motion.item(2), "3"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(170) / N(G.FPS)))));
        this.a = (N((N(mathop("sin", G.Motion.item(1))) * N(2.5))) - N(5));
        yield* this.Hand_position((N(mathop("sin", G.Motion.item(3))) * N(25)), (N(mathop("cos", G.Motion.item(3))) * N(25)), "-70", this.a, "-70", "4");
        G.Motion.replace(7, (N(G.Motion.item(4)) + N((N(mathop("sin", G.Motion.item(6))) * N(-10)))));
        G.Motion.replace(8, (N(G.Motion.item(5)) + N((N(mathop("cos", G.Motion.item(6))) * N(-10)))));
        G.Motion.replace(9, G.Motion.item(6));
        G.Motion.replace(10, "0");
      }
      if (B(equals(G.Motion.item(2), "4"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(170) / N(G.FPS)))));
        this.a = (N((N(mathop("sin", G.Motion.item(1))) * N(10))) + N(10));
        yield* this.Hand_position("0", "0", this.a, "25", (N(this.a) - N(70)), "4");
        G.Motion.replace(7, (N(G.Motion.item(4)) + N((N(mathop("sin", G.Motion.item(6))) * N(-10)))));
        G.Motion.replace(8, (N(G.Motion.item(5)) + N((N(mathop("cos", G.Motion.item(6))) * N(-10)))));
        G.Motion.replace(9, G.Motion.item(6));
        G.Motion.replace(10, "0");
      }
      if (B(equals(G.Motion.item(2), "5"))) {
        this.a = (N(62) + N(G.Motion.item(1)));
        this.b = (N(-62) + N((N(G.Motion.item(1)) / N(2))));
        yield* this.Hand_position("0", "0", this.a, "30", (N(this.a) / N(2)), "4");
        yield* this.Hand_position("0", "0", this.b, "30", this.b, "7");
      }
      if (B(equals(G.Motion.item(2), "6"))) {
        this.a = (N(62) + N(G.Motion.item(1)));
        this.b = (N(mathop("sin", G.Motion.item(3))) * N((N(G.Motion.item(10)) - N(5))));
        this.d = (N(mathop("cos", G.Motion.item(3))) * N((N(G.Motion.item(10)) - N(5))));
        this.c = (N(62) + N((N(G.Motion.item(1)) / N(2))));
        yield* this.Hand_position(this.b, this.d, this.c, "30", (N(this.a) / N(2)), "4");
        this.e = (N(30) + N((N(mathop("abs", G.Motion.item(1))) / N(5))));
        this.c = (N(62) + N((N(G.Motion.item(1)) * N(1.2))));
        yield* this.Hand_position(this.b, this.d, (N(0) - N(this.c)), this.e, (N(this.a) / N(-2)), "7");
      }
      if (B(equals(G.Motion.item(2), "7"))) {
        this.a = (N(mathop("sin", G.Motion.item(3))) * N((N(G.Motion.item(10)) + N(6))));
        this.b = (N(mathop("cos", G.Motion.item(3))) * N((N(G.Motion.item(10)) + N(6))));
        yield* this.Hand_position(this.a, this.b, "90", "23", "0", "4");
        G.Motion.replace(7, "0");
        G.Motion.replace(8, "0");
        G.Motion.replace(9, "0");
      }
      if (B(equals(G.Motion.item(2), "8"))) {
        yield* this.Hand_position("0", "0", "0", G.Motion.item(10), "0", "4");
        G.Motion.replace(7, "0");
        G.Motion.replace(8, "0");
        if (B((compare("0.5", (N(mathop("abs", G.Speed_x)) + N(mathop("abs", G.Speed_y)))) < 0))) {
          this.a = (N(mathop("atan", (N(G.Speed_x) / N(G.Speed_y)))) + N((N((compare(G.Speed_y, "0") < 0)) * N(180))));
          if (B((compare("130", mathop("abs", (N(mod((N((N(this.a) - N(G.Motion.item(9)))) + N(180)), 360)) - N(180)))) < 0))) {
            this.a = N(this.a) + N(180);
          }
          G.Motion.replace(9, (N(G.Motion.item(9)) + N((N((N(mod((N((N(this.a) - N(G.Motion.item(9)))) + N(180)), 360)) - N(180))) / N(4)))));
        }
        G.Motion.replace(9, mod(G.Motion.item(9), 360));
      }
      if (B(equals(G.Motion.item(2), "9"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(-20) * N(G.FPS_temp)))));
        yield* this.Hand_position("0", "0", G.Motion.item(1), "30", (N(G.Motion.item(1)) * N(2.5)), "4");
        this.a = (N(G.Motion.item(1)) - N(124));
        yield* this.Hand_position("0", "0", this.a, "30", (N(this.a) * N(2.5)), "7");
        if (B((compare(G.Motion.item(1), "-298") < 0))) {
          if (B(this.rt.mouse.down)) {
            G.Motion.replace(1, (N(G.Motion.item(1)) + N(360)));
          } else {
            G.Menu.replace(66, "1");
            G.Menu.replace(46, "0");
          }
        }
      }
      if (B(equals(G.Motion.item(2), "10"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(45) * N(G.FPS_temp)))));
        this.a = (N(mathop("sin", G.Motion.item(1))) * N(5));
        yield* this.Hand_position("0", "0", "62", (N(30) + N(this.a)), "31", "4");
        yield* this.Hand_position("0", "0", "-62", (N(30) - N(this.a)), "-31", "7");
        if (B((compare("2700", G.Motion.item(1)) < 0))) {
          if (B(this.rt.mouse.down)) {
            G.Motion.replace(1, (N(G.Motion.item(1)) - N(2700)));
          } else {
            G.Menu.replace(66, "1");
            G.Menu.replace(46, "0");
          }
        }
      }
      if (B(equals(G.Motion.item(2), "11"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(20) * N(G.FPS_temp)))));
        this.a = (N(mathop("sin", G.Motion.item(1))) * N(62));
        yield* this.Hand_position("0", "0", this.a, "30", this.a, "4");
        yield* this.Hand_position("0", "0", "-62", "30", "-31", "7");
        if (B((compare("810", G.Motion.item(1)) < 0))) {
          if (B(this.rt.mouse.down)) {
            G.Motion.replace(1, (N(G.Motion.item(1)) - N(720)));
          } else {
            G.Menu.replace(66, "1");
            G.Menu.replace(46, "0");
          }
        }
      }
      if (B(equals(G.Motion.item(2), "12"))) {
        yield* this.Hand_position("0", "0", "62", "30", "31", "4");
        yield* this.Hand_position("0", "0", "0", "30", "0", "7");
      }
      if (B((B((compare("12", G.Motion.item(2)) < 0)) && B((compare(G.Motion.item(2), "16") < 0))))) {
        if (B(equals(G.Scoping, "1"))) {
          this.a = (N(G.Motion.item(1)) * N(-0.1));
          this.c = "5";
        } else {
          this.a = (N(G.Motion.item(1)) * N(-0.3));
          this.c = "0";
        }
        this.b = (N((N(62) + N(G.Motion.item(1)))) / N(2));
        if (B(equals(G.Motion.item(2), "13"))) {
          yield* this.Hand_position((N(mathop("sin", G.Motion.item(3))) * N(G.Motion.item(10))), (N(mathop("cos", G.Motion.item(3))) * N(G.Motion.item(10))), this.a, (N(30) + N(this.c)), (N(this.b) + N(4)), "4");
        } else {
          yield* this.Hand_position("0", "0", this.a, (N(30) + N(this.c)), this.b, "4");
        }
        this.a = (N(0) - N(this.a));
        this.b = (N(0) - N(this.b));
        if (B(equals(G.Motion.item(2), "14"))) {
          yield* this.Hand_position((N(mathop("sin", G.Motion.item(3))) * N(G.Motion.item(10))), (N(mathop("cos", G.Motion.item(3))) * N(G.Motion.item(10))), this.a, (N(30) - N(this.c)), (N(this.b) - N(4)), "7");
        } else {
          yield* this.Hand_position("0", "0", this.a, (N(30) - N(this.c)), this.b, "7");
        }
      }
      if (B(equals(G.Motion.item(2), "16"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(60) * N(G.FPS_temp)))));
        yield* this.Hand_position("0", "0", "0", "30", G.Motion.item(1), "4");
        yield* this.Hand_position("0", "0", "0", "30", (N(G.Motion.item(1)) + N(180)), "7");
        if (B((compare("1800", G.Motion.item(1)) < 0))) {
          if (B(this.rt.mouse.down)) {
            G.Motion.replace(1, (N(G.Motion.item(1)) - N(1800)));
          } else {
            G.Menu.replace(66, "1");
            G.Menu.replace(46, "0");
          }
        }
      }
      if (B(equals(G.Motion.item(2), "17"))) {
        G.Motion.replace(1, (N(G.Motion.item(1)) + N(G.FPS_temp)));
        if (B((compare("6", mod(G.Motion.item(1), 13)) < 0))) {
          yield* this.Hand_position("0", "0", "0", "30", "0", "4");
          yield* this.Hand_position("0", "0", "0", "30", "0", "7");
        } else {
          yield* this.Hand_position((N(mathop("sin", (N(G.Motion.item(3)) + N(90)))) * N(10)), (N(mathop("cos", (N(G.Motion.item(3)) + N(90)))) * N(10)), "0", "30", "0", "4");
          yield* this.Hand_position((N(mathop("sin", (N(G.Motion.item(3)) - N(90)))) * N(10)), (N(mathop("cos", (N(G.Motion.item(3)) - N(90)))) * N(10)), "0", "30", "0", "7");
        }
        if (B((compare("90", G.Motion.item(1)) < 0))) {
          if (B(this.rt.mouse.down)) {
            G.Motion.replace(1, (N(G.Motion.item(1)) - N(90)));
          } else {
            G.Menu.replace(66, "1");
            G.Menu.replace(46, "0");
          }
        }
      }
  }

  // procedure: "Sound %s"
  *Sound(volume: any): ScriptGen {
    // 足音・物音の大きさ G.Sound を最大値で更新する。茂み（Bush == "1"）の外では 1.3 倍。
    // 係数は Character_2[+6] × Buff_effect[8]、上限は 150。
      if (B(equals(G.Bush, "0"))) {
        if (B((compare(G.Sound, (N(1.3) * N((N(volume) * N((N(G.Character_2.item((N(G.Character) + N(6)))) * N(G.Buff_effect.item(8)))))))) < 0))) {
          G.Sound = (N(1.3) * N((N(volume) * N((N(G.Character_2.item((N(G.Character) + N(6)))) * N(G.Buff_effect.item(8)))))));
        }
      } else {
        if (B((compare(G.Sound, (N(volume) * N((N(G.Character_2.item((N(G.Character) + N(6)))) * N(G.Buff_effect.item(8)))))) < 0))) {
          G.Sound = (N(volume) * N((N(G.Character_2.item((N(G.Character) + N(6)))) * N(G.Buff_effect.item(8)))));
        }
      }
      if (B((compare("150", G.Sound) < 0))) {
        G.Sound = "150";
      }
  }

  // procedure: "Fix position %s %s %s %s %s"
  *Fix_position(speed: any, X: any, Y: any, sen_x: any, sen_y: any): ScriptGen {
    // 共有フィールド f/g の1ステップ移動を speed 回試行し、Wall_position に当たる軸だけ巻き戻す。
    // 引数 X/Y は本体で使われない（原作のまま）。sen_x/sen_y は当たり判定の先読みオフセット。
      const steps = Math.max(0, Math.floor(N(speed)));
      for (let r = 0; r < steps; r++) {
        if (B((!B(equals(this.f, "0"))))) {
          this.e = G.X;
          G.X = N(G.X) + N(this.f);
          if (B((B(this.Wall_position.contains((S(Math.round(N((N((N(G.X) + N(sen_x))) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Y) / N(50)))))))))) || B(this.Wall_position.contains((S(Math.round(N((N((N(G.X) + N(sen_x))) / N(50))))) + S((S("/") + S(Math.round(N((N((N(G.Y) + N(sen_y))) / N(50))))))))))))) {
            G.X = this.e;
          }
        }
        if (B((!B(equals(this.g, "0"))))) {
          this.e = G.Y;
          G.Y = N(G.Y) + N(this.g);
          if (B((B(this.Wall_position.contains((S(Math.round(N((N(G.X) / N(50))))) + S((S("/") + S(Math.round(N((N((N(G.Y) + N(sen_y))) / N(50)))))))))) || B(this.Wall_position.contains((S(Math.round(N((N((N(G.X) + N(sen_x))) / N(50))))) + S((S("/") + S(Math.round(N((N((N(G.Y) + N(sen_y))) / N(50))))))))))))) {
            G.Y = this.e;
          }
        }
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Set weapon"
  *Set_weapon(): ScriptGen {
      // c に入れた武器名を、インベントリの最初の空きスロットへ Item_list から構築する。
      // スロットは [+1]=名前 [+2]=種別 [+3]=残弾 [+4]=容量 [+5..6]=0。
      // サブ武器は残弾が 容量×倍率（Item_list の名前+4）になる。
      // 注意: c は種別文字列で上書きされる（呼び出し側は毎回入れ直す）。
      this.a = "0";
      this.b = "";
      for (let i = 0; i < 5; i++) {
        if (B(equals(this.b, "")) && B(equals(G.Inventory_2.item(N(this.a) + 1), ""))) {
          this.b = this.a;
        }
        this.a = N(this.a) + 6;
        if (!this.rt.warpActive) yield;
      }
      if (B(!B(equals(this.b, "")))) {
        this.a = G.Weapon.item(G.Weapon_name.itemNum(this.c));
        G.Inventory_2.replace(N(this.b) + 1, this.c);
        this.c = G.Item_list.item(N(this.a) + 1);
        G.Inventory_2.replace(N(this.b) + 2, this.c);
        if (S(this.c).toLowerCase().includes(S("サブ").toLowerCase())) {
          G.Inventory_2.replace(N(this.b) + 3, N(G.Item_list.item(N(this.a) + 2)) * N(G.Item_list.item(N(this.a) + 4)));
          G.Inventory_2.replace(N(this.b) + 4, G.Item_list.item(N(this.a) + 2));
        } else {
          G.Inventory_2.replace(N(this.b) + 3, G.Item_list.item(N(this.a) + 2));
          G.Inventory_2.replace(N(this.b) + 4, G.Item_list.item(N(this.a) + 2));
        }
        G.Inventory_2.replace(N(this.b) + 5, "0");
        G.Inventory_2.replace(N(this.b) + 6, "0");
      }
  }

  // procedure: "Put buff %s %s"
  *Put_buff(buff_name: any, frame: any): ScriptGen {
    // バフ付与。Buff_Debuff は [名前, 残りフレーム] の組で、既存なら長い方を残す。
    // 新規付与は、Buff_effect[7] が立ち、かつ Buff 表の [+2] が "1" でないバフだけ半減する。
      if (B(G.Buff_Debuff.contains(buff_name))) {
        if (B((compare(G.Buff_Debuff.item((N(G.Buff_Debuff.itemNum(buff_name)) + N(1))), frame) < 0))) {
          G.Buff_Debuff.replace((N(G.Buff_Debuff.itemNum(buff_name)) + N(1)), frame);
        }
      } else {
        G.Buff_Debuff.add(buff_name);
        if (B(equals(G.Buff_effect.item(7), "0"))) {
          G.Buff_Debuff.add(frame);
        } else {
          if (B(equals(G.Buff.item((N((N((N(this.Buff_name.itemNum(buff_name)) - N(1))) * N(20))) + N(2))), "1"))) {
            G.Buff_Debuff.add(frame);
          } else {
            G.Buff_Debuff.add((N(frame) / N(2)));
          }
        }
      }
  }

  // procedure: "Get skill point %s %s"
  *Get_skill_point(kill: any, damage: any): ScriptGen {
    // スキルポイント加算。キルは 10、ダメージは damage / 10。どちらも Buff_effect[5] 倍。
      if (B(equals(kill, "1"))) {
        G.Skill_point = N(G.Skill_point) + N((N(10) * N(G.Buff_effect.item(5))));
      } else {
        G.Skill_point = N(G.Skill_point) + N((N((N(damage) / N(10))) * N(G.Buff_effect.item(5))));
      }
  }

  // procedure: "Reset dummy damage %s"
  *Reset_dummy_damage(damage: any): ScriptGen {
      // 2秒後に、ダミーダメージ表示がそのままなら 0 へ戻す。
      yield { waitSeconds: N(2) };
      if (B(equals(damage, G.Dummy_damage))) {
        G.Dummy_damage = "0";
      }
  }

  // procedure: "Get mission point %s %s"
  *Get_mission_point(mission_name: any, point: any): ScriptGen {
    // ミッション進捗。G.Mission が一致し point > 0 のときだけ加算する。
    // Money 以外は対戦エリア（X > 400）限定。Character_tree[Tree+6] へ加え、[+5] で頭打ち。
      if (B(equals(G.Mission, mission_name))) {
        if (B((compare("0", point) < 0))) {
          if (B((B(equals(mission_name, "Money")) || B((B((!B(equals(mission_name, "Money")))) && B((compare("400", G.X) < 0))))))) {
            if (B((compare(G.Character_tree.item((N(G.Tree) + N(6))), G.Character_tree.item((N(G.Tree) + N(5)))) < 0))) {
              G.Character_tree.replace((N(G.Tree) + N(6)), (N(G.Character_tree.item((N(G.Tree) + N(6)))) + N(point)));
              if (B((compare(G.Character_tree.item((N(G.Tree) + N(5))), G.Character_tree.item((N(G.Tree) + N(6)))) < 0))) {
                G.Character_tree.replace((N(G.Tree) + N(6)), G.Character_tree.item((N(G.Tree) + N(5))));
              }
            }
          }
        }
      }
  }

  // procedure: "Make sound %s %s %s"
  *Make_sound(X: any, Y: any, sound: any): ScriptGen {
    // 距離が聞き取り範囲（Character_2[+7]）未満なら、名前付きサウンドを鳴らす。
      if (B((compare(mathop("sqrt", (N((N((N(X) - N(G.X))) * N((N(X) - N(G.X))))) + N((N((N(Y) - N(G.Y))) * N((N(Y) - N(G.Y))))))), G.Character_2.item((N(G.Character) + N(7)))) < 0))) {
        this.playSoundByName(S(sound));
      }
  }

  // procedure: "Respawn"
  *Respawn(): ScriptGen {
    // 死亡からの復帰。無キル（Kill_counter < 1）かつ Match_damage > 29 なら
    // floor(Match_damage / 35) 個のお金が落ち、Money message がキューに入る。
    // 体力は全回復し、特殊武器 / SURVIVAL 中は Temp_inventory から装備を復元する。
      if (B((B((compare(G.Kill_counter, "1") < 0)) && B((compare("29", this.Match_damage) < 0))))) {
        const moneyDrops = Math.max(0, Math.floor(N(mathop("floor", (N(this.Match_damage) / N(35))))));
        for (let r = 0; r < moneyDrops; r++) {
          yield* this.Get_mission_point("Money", "1");
          G.Bullet_and_effect.add("0000");
          G.Bullet_and_effect.add("Money");
          G.Bullet_and_effect.add("350");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add(random(0, 360));
          G.Bullet_and_effect.add(random(5, 10));
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.Screen_effect.add("0000");
        this.Screen_effect.add("Money message");
        this.Screen_effect.add("0");
        this.Screen_effect.add("0");
        this.Screen_effect.add("90");
        this.Screen_effect.add("0");
        this.Screen_effect.add("-315");
        this.Screen_effect.add("-85");
        this.Screen_effect.add("0");
        this.Screen_effect.add("0");
      }
      G.Menu.replace(22, "0");
      G.Menu.replace(56, "0");
      G.Health = G.Max_health;
      if (B((B(equals(G.Special_weapon, "1")) || B(equals(G.SURVIVAL, "1"))))) {
        this.a = "0";
        for (let i = 0; i < 31; i++) {
          this.a = N(this.a) + N(1);
          G.Inventory_2.replace(this.a, G.Temp_inventory.item(this.a));
          if (!this.rt.warpActive) yield;
        }
        G.Special_weapon = "0";
      }
  }

  // procedure: "Set inventory [T1, T2, T3] %s %s"
  *Set_inventory__T1__T2__T3(num: any, weapon_name: any): ScriptGen {
    // スロット（オフセット num）へ武器を Item_list から構築する。
    // [+1]=名前 [+2]=種別 [+3]=残量（サブは 容量 × 倍率、他は容量） [+4]=容量 [+5..6]=0。
      this.Temp1 = G.Weapon.item(G.Weapon_name.itemNum(weapon_name));
      G.Inventory_2.replace((N(num) + N(1)), weapon_name);
      this.Temp2 = G.Item_list.item((N(this.Temp1) + N(1)));
      G.Inventory_2.replace((N(num) + N(2)), this.Temp2);
      this.Temp3 = G.Item_list.item((N(this.Temp1) + N(2)));
      if (B(S(this.Temp2).toLowerCase().includes(S("サブ").toLowerCase()))) {
        G.Inventory_2.replace((N(num) + N(3)), (N(this.Temp3) * N(G.Item_list.item((N(this.Temp1) + N(4))))));
      } else {
        G.Inventory_2.replace((N(num) + N(3)), this.Temp3);
      }
      G.Inventory_2.replace((N(num) + N(4)), this.Temp3);
      G.Inventory_2.replace((N(num) + N(5)), "0");
      G.Inventory_2.replace((N(num) + N(6)), "0");
  }

  // procedure: "Set pet position"
  *Set_pet_position(): ScriptGen {
      // 選択中のペットの表示位置（Menu[80..84]）を更新する。
      // Pet data の 7 番がモード: "2" は頭上追従（角度 Menu[84] の周囲 50 px）、
      // それ以外は一定間隔でランダムな近傍へ。実際の座標は CSM menu の
      // "M"（目標へ speed 分の 1 ずつ FPS_temp 倍で接近）で Menu[82]/[83] に滑らかに入り、
      // Pet x / Pet y は自分との相対位置（±400 でクランプ）。
      if (!B(equals(G.Select_pet, "-1"))) {
        this.a = G.Pet_data.item(N(G.Select_pet) * 10 + 7);
        if (B(equals(this.a, "2"))) {
          G.Menu.replace(80, N(G.X) + N(mathop("sin", G.Menu.item(84))) * 50);
          G.Menu.replace(81, N(G.Y) + N(mathop("cos", G.Menu.item(84))) * 50);
          this.b = "8";
        } else {
          if (B(equals(mod(this.Frame_cutter, N(0.75) * N(G.FPS)), "0"))) {
            G.Menu.replace(80, N(G.X) + N(random(-75, 75)));
            G.Menu.replace(81, N(G.Y) + N(random(-75, 75)));
          }
          this.b = "6";
        }
        yield* this.CSM_menu("82", G.Menu.item(80), "M", this.b);
        yield* this.CSM_menu("83", G.Menu.item(81), "M", this.b);
        G.Pet_x = N(G.Menu.item(82)) - N(G.X);
        G.Pet_y = N(G.Menu.item(83)) - N(G.Y);
        if (B(compare(G.Pet_x, "-400") < 0)) {
          G.Pet_x = "-400";
        }
        if (B(compare("400", G.Pet_x) < 0)) {
          G.Pet_x = "400";
        }
        if (B(compare(G.Pet_y, "-400") < 0)) {
          G.Pet_y = "-400";
        }
        if (B(compare("400", G.Pet_y) < 0)) {
          G.Pet_y = "400";
        }
        if (B(equals(this.a, "0"))) {
          // モード 0 は目標方向へ Pet direction を 1/4 ずつ回す
          this.b = N(G.Menu.item(80)) - N(G.Menu.item(82));
          this.c = N(G.Menu.item(81)) - N(G.Menu.item(83));
          this.b = N(mathop("atan", N(this.b) / N(this.c))) + N(compare(this.c, "0") < 0) * 180;
          G.Pet_direction = N(G.Pet_direction) + (mod(N(this.b) - N(G.Pet_direction) + 180, 360) - 180) / 4;
        }
        if (B(equals(this.a, "1")) || B(equals(this.a, "2"))) {
          yield* this.CSM_menu("84", "2", "C", "");
          G.Pet_direction = G.Menu.item(84);
        }
      }
  }

  // procedure: "Reset val %s %s %s"
  *Reset_val(v_name: any, sec: any, before: any): ScriptGen {
      // 遅延リセット: sec 秒待ってから、値が before のまま変わっていなければ戻す。
      // スクリプト側が broadcast 等で並行に起動する前提の手順。
      yield { waitSeconds: N(sec) };
      if (B(equals(v_name, "Sniping player"))) {
        if (B(equals(before, "0"))) {
          if (B(equals(G.Menu.item(90), "0"))) {
            G.Sniping_player = "0000";
          }
        }
      }
      if (B(equals(v_name, "Team"))) {
        if (B(equals(before, "1"))) {
          // チームに自分 1 人だけが残っていたら解散してソロに戻る
          if (B(equals(N(G.Team.contains(S("1") + S(G.Team_ID))) - 0, "1"))) {
            if (B(equals(G.TEAMMODE, "0"))) {
              G.Team_color = "0";
              G.Team_ID = G.ID;
            }
          }
        }
      }
  }

  // procedure: "Add combat data %s %s %s"
  *Add_combat_data(type: any, val1: any, val2: any): ScriptGen {
      // 戦闘レコードを G.Combat data へ 7 フィールドで追加する
      // [種別, OtherCP, CP_freq, val1, val2（相手 ID）, Special weapon,
      //  相手レコードの 45 番フィールド]。Combat rating が集計に使う。
      // 追加のたびに CP_freq は 0 に戻る。
      G.Combat_data.add(type);
      G.Combat_data.add(this.OtherCP);
      G.Combat_data.add(G.CP_freq);
      G.Combat_data.add(val1);
      G.Combat_data.add(val2);
      G.Combat_data.add(G.Special_weapon);
      G.Combat_data.add(G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(val2))) + 44));
      G.CP_freq = "0";
  }

}
