// Pen/All サブモジュール（index）: メインループ All() および Pen_All エントリポイント
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_UI } from "./ui.js";

export class Pen_All extends Pen_All_UI {
  // procedure: "All %b" (warp)
  *All(UI_closed: any): ScriptGen {
    this.rt.pushWarp();
    try {
        // メインループ本体（warp）。毎フレーム、描画と状態更新の全部をここから回す。
        // UI_closed は「UI が閉じている＝通常プレイ中」フラグで、開いている間は
        // 回復・バフ・武器モーション等の実処理を止めて描画だけにする箇所が多い。
        // 画面クリア: めまい（Buff_effect[13]）中は消さずに灰色のベールを重ねる
        if (B(equals(G.Buff_effect.item(13), "0"))) {
          this.rt.penLayer.clear();
        } else {
          this.gotoXY(0, 0);
          this.setPenColor("#9a9a9a");
          this.setPenSize(800);
          this.setPenParam(S("transparency"), 95);
          this.penDown();
          this.penUp();
        }
        // マップ差し替え（Menu[115]）で壁リスト 3 種を Wall___object から再構築する。
        // Bullet_wall=弾が当たる、Player_wall=人が当たる、Gimmick_wall=ギミック
        if (B(equals(G.Menu.item(115), "1"))) {
          G.Menu.replace(115, "0");
          G.Bullet_wall.deleteAll();
          this.Player_wall.deleteAll();
          this.Gimmick_wall.deleteAll();
          this.Gem_wall.deleteAll();
          this.a = "0";
          const wallRecs = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let r = 0; r < wallRecs; r++) {
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, "1"))) {
              this.b = (S("0") + S(this.b));
            }
            this.c = G.Wall___object.item((N(this.a) + N(1)));
            if (B(S("01 02 06 20 21 22 24 25 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              G.Bullet_wall.add(this.c);
            }
            if (B(S("01 04 05 06 08 09 10 11 12 13 16 17 18 20 21 22 24 26 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.Player_wall.add(this.c);
            }
            if (B(S("20 21 22 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.Gimmick_wall.add(this.c);
            }
            if (B(equals(this.b, "28"))) {
              this.Gem_wall.add(this.c);
              this.Gem_wall.add("0");
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
        }
        // フレーム基礎値: ズームは Target_zoom へイージング（開発者ツール中は固定）
        G.Frame = N(G.Frame) + N(1);
        if (B(equals(G.開発者ツール, "0"))) {
          if (B((compare(G.Target_zoom, "50") < 0))) {
            G.Target_zoom = "50";
          }
          if (B((compare("300", G.Target_zoom) < 0))) {
            G.Target_zoom = "300";
          }
          G.Zoom = N(G.Zoom) + N((N((N(G.Target_zoom) - N(G.Zoom))) / N((N(2) * N((N(G.FPS) / N(34)))))));
        }
        G.Zoom_temp = (N(Math.round(N((N((N(100) / N(G.Zoom))) * N(100))))) / N(100));
        G.Target_zoom = "100";
        G.FPS_temp = (N(mathop("ceiling", (N((N(34) / N(G.FPS))) * N(100)))) / N(100));
        G.Skill = (N(G.Skill_2.itemNum(G.Character_2.item((N(G.Character) + N(2))))) - N(1));
        G.Tree = (N((N(G.Character) / N(15))) * N(10));
        G.CP_freq = N(G.CP_freq) + N(G.FPS_temp);
        this.Frame_cutter = N(this.Frame_cutter) + N(1);
        if (B(equals(mod(this.Frame_cutter, 300), "0"))) {
          if (B(false)) {
            yield* this.ID_check("2");
          }
        }
        if (B((compare("0", G.Menu.item(7)) < 0))) {
          yield* this.CSM_menu("7", "-5", "C", "0");
        }
        // 死亡タイマー（Menu[15]）: 尽きたらリスポーン、残り 135 未満では
        // 位置を原点へ戻し、カメラをキラー（Menu[16]）へ寄せる
        if (B((compare("0", G.Menu.item(15)) < 0))) {
          yield* this.CSM_menu("15", "-1", "C", "0");
          if (B((compare(G.Menu.item(15), "0.1") < 0))) {
            this.rt.soundPlay("6d4c56c575b5ea49a97b20ddde0bdc2e.wav");
            yield* this.Respawn();
          }
          if (B((compare(G.Menu.item(15), "135") < 0))) {
            G.X = "0";
            G.Y = "0";
            G.Speed_x = "0";
            G.Speed_y = "0";
            G.Menu.replace(2, "520");
          }
          G.Camera_x = N(G.Camera_x) + N((N((N((N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Menu.item(16)))) + N(2)))) - N(G.X))) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
          G.Camera_y = N(G.Camera_y) + N((N((N((N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Menu.item(16)))) + N(3)))) - N(G.Y))) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
        }
        if (B((compare(G.Menu.item(15), "1") < 0))) {
          // 生存中の処理
          if (B(UI_closed)) {
            if (B((compare("0", G.Sound) < 0))) {
              G.Sound = N(G.Sound) + N((N(-0.8) * N(G.FPS_temp)));
            }
            if (B((compare(G.Sound, "1") < 0))) {
              G.Sound = "0";
            }
            if (B((compare("0", G.Menu.item(21)) < 0))) {
              yield* this.CSM_menu("21", "-5", "C", "0");
            }
            // 回復レート a: キャラ固有値（Character_2[+8]、負値）×バフ。
            // Health_timer は「回復待ちプール」で、溜まった分だけ体力が戻る
            this.a = G.Character_2.item((N(G.Character) + N(8)));
            this.a = (N(this.a) * N((N(1) - N(G.Buff_effect.item(6)))));
            if (B(equals(G.Special_weapon, "1"))) {
              this.a = (N(this.a) * N(0.3));
            }
            if (B((compare("0", this.a) < 0))) {
              this.a = "0";
            }
            if (B((compare(G.Health_timer, "300") < 0))) {
              if (B(equals(G.Character_name, "Shield Pico"))) {
                G.Shield = N(G.Shield) + N((N(-0.5) * N((N(this.a) * N(G.FPS_temp)))));
              }
            }
            if (B((compare("0", G.Health_timer) < 0))) {
              G.Health_timer = N(G.Health_timer) + N((N(this.a) * N(G.FPS_temp)));
              if (B((compare(G.Health_timer, "0") < 0))) {
                G.Health_timer = "0";
              }
            } else {
              if (B((compare(G.Health, G.Max_health) < 0))) {
                if (B(equals(G.Character_name, "Sacred Tera"))) {
                  if (B((compare((N(G.Character_2.item((N(G.Character) + N(8)))) * N(40)), G.Health_timer) < 0))) {
                    G.Health_timer = N(G.Health_timer) + N((N(0.1) * N((N(this.a) * N(G.FPS_temp)))));
                  }
                }
                this.a = (N((N(-0.2) * N(this.a))) * N(G.FPS_temp));
                G.Health = N(G.Health) + N(this.a);
                if (B((compare(G.Max_health, G.Health) < 0))) {
                  G.Health = G.Max_health;
                }
                yield* this.Get_mission_point("Heal", this.a);
                yield* this.CSM_menu("9", "150", "M", "4");
                if (B(equals(Math.round(N(G.Menu.item(9))), "150"))) {
                  yield* this.CSM_menu("9", "0", "S", "0");
                }
              }
            }
            // カメラ: カットシーン（Menu[56]）中は指定座標へ、それ以外は
            // 武器の照準係数（Item_list[+4]）だけマウス方向へ寄せる
            if (B((B((B((compare("0", G.Menu.item(56)) < 0)) && B((compare(G.Menu.item(56), "90") < 0)))) || B(equals(G.Menu.item(56), "OK"))))) {
              G.Camera_x = N(G.Camera_x) + N((N((N((N(G.Menu.item(57)) - N(G.X))) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
              G.Camera_y = N(G.Camera_y) + N((N((N((N(G.Menu.item(58)) - N(G.Y))) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
              G.Target_zoom = "135";
            } else {
              if (B(equals(G.Mouse_camera_lock, "0"))) {
                this.a = G.Inventory_2.item((N(G.Inventory) + N(1)));
                if (B((B(equals(this.a, "")) || B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
                  // 素手/サブ武器: メイン武器（Menu[17] 切替中のみ）を見るか原点へ
                  this.b = G.Inventory_2.item((N((N((N(G.Menu.item(18)) - N(1))) * N(6))) + N(1)));
                  if (B((B(equals(G.Menu.item(17), "1")) && B((!B(equals(this.b, ""))))))) {
                    this.b = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(this.b))) + N(4)));
                    G.Camera_x = N(G.Camera_x) + N((N((N((N(this.rt.mouse.x) * N(this.b))) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                    G.Camera_y = N(G.Camera_y) + N((N((N((N(this.rt.mouse.y) * N(this.b))) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                  } else {
                    G.Camera_x = N(G.Camera_x) + N((N((N(0) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                    G.Camera_y = N(G.Camera_y) + N((N((N(0) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                  }
                  G.Target_zoom = "100";
                } else {
                  if (B(equals(G.X_Y, "6/-5"))) {
                    // ショップ前の特定マスではマウス×4 の強い寄せ＋距離ズーム
                    G.Camera_x = N(G.Camera_x) + N((N((N((N(this.rt.mouse.x) * N(4))) - N(G.Camera_x))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                    G.Camera_y = N(G.Camera_y) + N((N((N((N(this.rt.mouse.y) * N(4))) - N(G.Camera_y))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                    G.Target_zoom = (N(100) + N((N(mathop("sqrt", (N((N(this.rt.mouse.x) * N(this.rt.mouse.x))) + N((N(this.rt.mouse.y) * N(this.rt.mouse.y)))))) / N(12))));
                  } else {
                    if (B(equals(G.Item_list.item(G.Use_Item_ID), G.Inventory_2.item((N(G.Inventory) + N(1)))))) {
                      if (B((B(equals(G.Scoping, "1")) && B(equals(G.Item_list.item((N(G.Use_Item_ID) + N(6))), "1"))))) {
                        // スコープ対応武器: 係数 Item_list[+5] で寄せ、ズームも距離連動
                        G.Camera_x = N(G.Camera_x) + N((N((N((N(this.rt.mouse.x) * N(G.Item_list.item((N(G.Use_Item_ID) + N(5)))))) - N(G.Camera_x))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                        G.Camera_y = N(G.Camera_y) + N((N((N((N(this.rt.mouse.y) * N(G.Item_list.item((N(G.Use_Item_ID) + N(5)))))) - N(G.Camera_y))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                        G.Target_zoom = (N(100) + N((N(mathop("sqrt", (N((N(this.rt.mouse.x) * N(this.rt.mouse.x))) + N((N(this.rt.mouse.y) * N(this.rt.mouse.y)))))) / N(12))));
                      } else {
                        if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("戦車").toLowerCase()))) {
                          this.a = "1.2";
                        } else {
                          this.a = G.Item_list.item((N(G.Use_Item_ID) + N(4)));
                        }
                        G.Camera_x = N(G.Camera_x) + N((N((N((N(this.rt.mouse.x) * N(this.a))) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                        G.Camera_y = N(G.Camera_y) + N((N((N((N(this.rt.mouse.y) * N(this.a))) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
                        if (B(equals(G.開発者ツール, "0"))) {
                          if (B(equals(G.Scoping, "1"))) {
                            G.Target_zoom = G.Item_list.item((N(G.Use_Item_ID) + N(5)));
                          } else {
                            G.Target_zoom = "100";
                          }
                        }
                      }
                    }
                  }
                }
                if (B(equals(G.Menu.item(52), "1"))) {
                  G.Target_zoom = N(G.Target_zoom) + N(-15);
                }
              }
            }
          }
          G.Target_zoom = (N(G.Target_zoom) * N(G.Buff_effect.item(14)));
          this.gotoXY((N(0) - N(G.Camera_x)), (N(0) - N(G.Camera_y)));
          this.pointInDirection(Math.atan2(this.rt.mouse.x - this.x, this.rt.mouse.y - this.y) * 180 / Math.PI);
          if (B(equals(G.gamePad, "1"))) {
            this.pointInDirection((N(mathop("atan", (N((N(this.rt.mouse.x) - N(G.Menu.item(54)))) / N((N(this.rt.mouse.y) - N(G.Menu.item(55))))))) + N((N((compare(this.rt.mouse.y, G.Menu.item(55)) < 0)) * N(180)))));
          }
          // Motion[3] = 向き（"The player" は 45° 刻みに丸める）。
          // ゲームパッドのスティックがほぼ原点なら向きを維持する
          if (B((B(equals(G.gamePad, "0")) || B((B(equals(G.gamePad, "1")) && B((compare("4", mathop("sqrt", (N((N((N(this.rt.mouse.x) - N(G.Menu.item(54)))) * N((N(this.rt.mouse.x) - N(G.Menu.item(54)))))) + N((N((N(this.rt.mouse.y) - N(G.Menu.item(55)))) * N((N(this.rt.mouse.y) - N(G.Menu.item(55))))))))) < 0))))))) {
            if (B(equals(G.Character_2.item((N(G.Character) + N(1))), "The player"))) {
              G.Motion.replace(3, (N(Math.round(N((N(this.direction) / N(45))))) * N(45)));
            } else {
              G.Motion.replace(3, this.direction);
            }
          }
          yield* this.Set_motion();
          // チャージ（Motion[10]、負値）の回復: 戦車は 1/s、それ以外は 2/s
          if (B((compare(G.Motion.item(10), "0") < 0))) {
            if (B(equals(G.Inventory_2.item((N(G.Inventory) + N(2))), "戦車"))) {
              G.Motion.replace(10, (N(G.Motion.item(10)) + N((N(1) * N(G.FPS_temp)))));
            } else {
              G.Motion.replace(10, (N(G.Motion.item(10)) + N((N(2) * N(G.FPS_temp)))));
            }
          } else {
            G.Motion.replace(10, "0");
          }
          this.Attack_power = G.Character_2.item((N(G.Character) + N(3)));
          this.Attack_power = N(this.Attack_power) + N(G.Buff_effect.item(1));
          if (B((compare(this.Attack_power, "0") < 0))) {
            this.Attack_power = "0";
          }
          // 移動速度: キャラ固有値に所持品の鈍足（Item_list[+8]）、
          // スコープ中の補正、重火器の射撃中補正、バフを順に掛ける
          G.Speed = (N(G.Character_2.item((N(G.Character) + N(5)))) - N(1));
          if (B(equals(G.Use_item, "100"))) {
            this.a = "0";
          } else {
            this.a = G.Item_list.item((N(G.Use_Item_ID) + N(8)));
          }
          G.Speed = (N((N(G.Speed) / N((N(100) / N((N(100) - N(this.a))))))) + N(1));
          if (B(equals(G.Scoping, "1"))) {
            if (B(equals(G.Character_name, "Ninja Giga"))) {
              G.Hiding = "1";
              G.Speed = (N(G.Speed) * N(1.1));
            }
            if (B(equals(G.Inventory_2.item((N(G.Inventory) + N(1))), "シールドキャノン"))) {
              G.Speed = "0";
              if (B(equals(mod(this.Frame_cutter, (N(50) + N((N((compare("45", G.FPS) < 0)) * N(50))))), "0"))) {
                G.Shield = N(G.Shield) + N(4);
              }
            } else {
              if (B((!B((B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) || B(equals(G.Inventory_2.item((N(G.Inventory) + N(1))), ""))))))) {
                G.Speed = (N(G.Speed) * N(0.7));
              }
            }
          }
          if (B((B(S(G.Item_list.item((N(G.Use_Item_ID) + N(1)))).toLowerCase().includes(S("重").toLowerCase())) && B(equals(G.Shooting, "1"))))) {
            G.Speed = (N(G.Speed) * N(0.7));
          }
          if (B((compare(G.Buff_effect.item(2), "0.1") < 0))) {
            G.Buff_effect.replace(2, "0");
          }
          G.Speed = (N(G.Speed) * N(G.Buff_effect.item(2)));
          if (B((B((compare("0", G.Menu.item(56)) < 0)) || B((compare("0", G.Menu.item(76)) < 0))))) {
            G.Speed = "0";
          }
          // 移動入力（Menu[50]=="2" のプレイ画面のみ、Move_lock が無いとき）。
          // Buff_effect[11] が 0.15（通常）なら位置を直接、そうでなければ
          // 速度へ加算する（氷上など）。モバイルはスティック角度（45° 刻み）
          if (B((B(equals(G.Menu.item(50), "2")) && B(equals(G.Move_lock, "0"))))) {
            if (B(equals(G.Mobile, "0"))) {
              if (B(equals(G.Buff_effect.item(11), "0.15"))) {
                G.X = N(G.X) + N((N((N((B(this.rt.keyIsPressed(S("right arrow"))) || B(this.rt.keyIsPressed(S("d"))))) - N((B(this.rt.keyIsPressed(S("left arrow"))) || B(this.rt.keyIsPressed(S("a"))))))) * N((N(G.Speed) * N(G.FPS_temp)))));
                G.Y = N(G.Y) + N((N((N((B(this.rt.keyIsPressed(S("up arrow"))) || B(this.rt.keyIsPressed(S("w"))))) - N((B(this.rt.keyIsPressed(S("down arrow"))) || B(this.rt.keyIsPressed(S("s"))))))) * N((N(G.Speed) * N(G.FPS_temp)))));
              } else {
                G.Speed = (N(G.Speed) * N(G.Buff_effect.item(11)));
                G.Speed_x = N(G.Speed_x) + N((N((N((B(this.rt.keyIsPressed(S("right arrow"))) || B(this.rt.keyIsPressed(S("d"))))) - N((B(this.rt.keyIsPressed(S("left arrow"))) || B(this.rt.keyIsPressed(S("a"))))))) * N((N(G.Speed) * N(G.FPS_temp)))));
                G.Speed_y = N(G.Speed_y) + N((N((N((B(this.rt.keyIsPressed(S("up arrow"))) || B(this.rt.keyIsPressed(S("w"))))) - N((B(this.rt.keyIsPressed(S("down arrow"))) || B(this.rt.keyIsPressed(S("s"))))))) * N((N(G.Speed) * N(G.FPS_temp)))));
              }
            } else {
              if (B((!B(equals(G.Mobile_2.item(5), "-"))))) {
                this.a = mathop("sin", (N(Math.round(N((N(G.Mobile_2.item(5)) / N(45))))) * N(45)));
                this.b = mathop("cos", (N(Math.round(N((N(G.Mobile_2.item(5)) / N(45))))) * N(45)));
                if (B(equals(G.Buff_effect.item(11), "0.15"))) {
                  if (B((!B(equals(this.a, "0"))))) {
                    G.X = N(G.X) + N((N((N((N((compare("0", this.a) < 0)) * N(2))) - N(1))) * N((N(G.Speed) * N(G.FPS_temp)))));
                  }
                  if (B((!B(equals(this.b, "0"))))) {
                    G.Y = N(G.Y) + N((N((N((N((compare("0", this.b) < 0)) * N(2))) - N(1))) * N((N(G.Speed) * N(G.FPS_temp)))));
                  }
                } else {
                  G.Speed = (N(G.Speed) * N(G.Buff_effect.item(11)));
                  if (B((!B(equals(this.a, "0"))))) {
                    G.Speed_x = N(G.Speed_x) + N((N((N((N((compare("0", this.a) < 0)) * N(2))) - N(1))) * N((N(G.Speed) * N(G.FPS_temp)))));
                  }
                  if (B((!B(equals(this.b, "0"))))) {
                    G.Speed_y = N(G.Speed_y) + N((N((N((N((compare("0", this.b) < 0)) * N(2))) - N(1))) * N((N(G.Speed) * N(G.FPS_temp)))));
                  }
                }
              }
            }
          }
          G.Move_lock = "0";
          G.X = N(G.X) + N((N(G.Speed_x) * N(G.FPS_temp)));
          G.Y = N(G.Y) + N((N(G.Speed_y) * N(G.FPS_temp)));
          this.a = (N(1) - N((N(G.Buff_effect.item(11)) * N(G.FPS_temp))));
          G.Speed_x = (N(G.Speed_x) * N(this.a));
          G.Speed_y = (N(G.Speed_y) * N(this.a));
          G.X_Y = (S(Math.round(N((N(G.X) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Y) / N(50))))))));
          // 足音と無操作検出: 前フレーム位置（Menu[10]/[11]）からの移動量を見る
          this.a = mathop("sqrt", (N((N((N(G.X) - N(G.Menu.item(10)))) * N((N(G.X) - N(G.Menu.item(10)))))) + N((N((N(G.Y) - N(G.Menu.item(11)))) * N((N(G.Y) - N(G.Menu.item(11))))))));
          if (B((compare("0.5", this.a) < 0))) {
            yield* this.Sound("10");
            if (B(equals(G.Inventory_2.item(2), "戦車"))) {
              this.rt.soundPlay("6642bb14c1f6bf8cd63e34ebb787f1b3.wav");
            }
          }
          if (B((B((compare("0.5", this.a) < 0)) || B((compare("0.5", (N(mathop("abs", (N(this.rt.mouse.x) - N(G.Menu.item(54))))) + N(mathop("abs", (N(this.rt.mouse.y) - N(G.Menu.item(55))))))) < 0))))) {
            G.Menu.replace(13, "0");
            G.Menu.replace(54, this.rt.mouse.x);
            G.Menu.replace(55, this.rt.mouse.y);
          } else {
            yield* this.CSM_menu("13", "1", "C", "0");
            if (B((B((B((compare(G.Tutorial.item(2), "2") < 0)) && B((compare("450", G.Menu.item(13)) < 0)))) || B((B((compare("1", G.Tutorial.item(2)) < 0)) && B((compare("10000", G.Menu.item(13)) < 0))))))) {
              // 無操作が続いたら全停止（チュートリアル前 450、以降 10000 フレーム）
              this.rt.stopAll();
              return;
            }
          }
          // 武器切替: Menu[12] は切替クールダウン。選択スロットは Inventory_2[31]。
          // キー 1–5 / e / q / ホイール / モバイル（Mobile_2[6]）で変わる
          this.a = "2";
          if (B((compare("0", G.Menu.item(12)) < 0))) {
            yield* this.CSM_menu("12", "-1", "C", "0");
          } else {
            if (B((B(equals(G.Menu.item(17), "0")) && B((compare(G.Menu.item(35), "1") < 0))))) {
              this.b = "0";
              this.c = "5";
              if (B((B(this.rt.keyIsPressed(S("1"))) || B((B(this.rt.keyIsPressed(S("2"))) || B((B(this.rt.keyIsPressed(S("3"))) || B((B(this.rt.keyIsPressed(S("4"))) || B((B(this.rt.keyIsPressed(S("5"))) || B((B(this.rt.keyIsPressed(S("e"))) || B((B(this.rt.keyIsPressed(S("q"))) || B((B((!B(equals(this.Mouse_wheel, "0")))) || B((compare("0", G.Mobile_2.item(6)) < 0))))))))))))))))))) {
                this.a = G.Item_list.item((N(G.Use_Item_ID) + N(6)));
                this.b = G.Inventory_2.item(31);
                if (B(equals(G.Special_weapon, "1"))) {
                  this.c = G.Special_weapon_2.item((N(G.Special_weapon_2.itemNum(G.Inventory_2.item(2))) + N(2)));
                }
                G.Menu.replace(12, "6");
              }
              G.Menu.replace(78, (N((B(this.rt.keyIsPressed(S("w"))) && B((B((B(equals(this.rt.username, "uk-400")) && B(this.rt.keyIsPressed(S("y"))))) || B((B((!B(equals(this.rt.username, "uk-400")))) && B(this.rt.keyIsPressed(S("o"))))))))) - N(0)));
              if (B(UI_closed)) {
                if (B(equals(G.Mobile, "0"))) {
                  if (B(this.rt.keyIsPressed(S("1")))) {
                    G.Inventory_2.replace(31, "1");
                  }
                  if (B(this.rt.keyIsPressed(S("2")))) {
                    G.Inventory_2.replace(31, "2");
                  }
                  if (B(this.rt.keyIsPressed(S("3")))) {
                    G.Inventory_2.replace(31, "3");
                  }
                  if (B(this.rt.keyIsPressed(S("4")))) {
                    G.Inventory_2.replace(31, "4");
                  }
                  if (B(this.rt.keyIsPressed(S("5")))) {
                    G.Inventory_2.replace(31, "5");
                  }
                  if (B((B(this.rt.keyIsPressed(S("e"))) || B((B(equals(this.Mouse_wheel, (N(1) * N(G.Menu.item(110))))) && B(equals(this.Mouse_touch, "Shot"))))))) {
                    G.Inventory_2.replace(31, (N(G.Inventory_2.item(31)) + N(1)));
                    if (B((compare(this.c, G.Inventory_2.item(31)) < 0))) {
                      G.Inventory_2.replace(31, "1");
                    }
                  }
                  if (B((B(this.rt.keyIsPressed(S("q"))) || B((B(equals(this.Mouse_wheel, (N(-1) * N(G.Menu.item(110))))) && B(equals(this.Mouse_touch, "Shot"))))))) {
                    G.Inventory_2.replace(31, (N(G.Inventory_2.item(31)) - N(1)));
                    if (B((compare(G.Inventory_2.item(31), "1") < 0))) {
                      G.Inventory_2.replace(31, this.c);
                    }
                  }
                } else {
                  if (B((compare("0", G.Mobile_2.item(6)) < 0))) {
                    G.Inventory_2.replace(31, G.Mobile_2.item(6));
                    if (B((compare(G.Inventory_2.item(31), "1") < 0))) {
                      G.Inventory_2.replace(31, this.c);
                    }
                    if (B((compare(this.c, G.Inventory_2.item(31)) < 0))) {
                      G.Inventory_2.replace(31, "1");
                    }
                    G.Mobile_2.replace(6, "0");
                  }
                }
                if (B((!B(equals(this.b, "0"))))) {
                  if (B((!B(equals(this.b, G.Inventory_2.item(31)))))) {
                    yield* this.Sound("30");
                    this.b = (N((N(G.Inventory_2.item(31)) - N(1))) * N(6));
                    // 切替先がサブ/オーバーヒート系でなければ熱量を 85% に抑える
                    if (B((!B((B(S(G.Inventory_2.item((N(this.b) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) || B(S(G.Inventory_2.item((N(this.b) + N(2)))).toLowerCase().includes(S("オーバーヒート").toLowerCase()))))))) {
                      if (B((compare((N(G.Inventory_2.item((N(this.b) + N(4)))) * N(0.85)), G.Inventory_2.item((N(this.b) + N(3)))) < 0))) {
                        G.Inventory_2.replace((N(this.b) + N(3)), (N(G.Inventory_2.item((N(this.b) + N(4)))) * N(0.85)));
                      }
                    }
                  }
                  if (B(equals(G.Special_weapon, "1"))) {
                    if (B((compare(this.c, G.Inventory_2.item(31)) < 0))) {
                      if (B((compare(this.c, this.b) < 0))) {
                        G.Inventory_2.replace(31, "1");
                      } else {
                        G.Inventory_2.replace(31, this.b);
                      }
                    }
                  }
                }
              }
              this.b = G.Inventory_2.item((N((N((N(G.Inventory_2.item(31)) - N(1))) * N(6))) + N(1)));
              if (B(equals(this.b, ""))) {
                G.Use_Item_ID = "0";
              } else {
                G.Use_Item_ID = G.Weapon.item(G.Weapon_name.itemNum(this.b));
              }
              if (B((!B(equals(this.a, "2"))))) {
                if (B((B(equals(this.a, "0")) && B(equals(G.Item_list.item((N(G.Use_Item_ID) + N(6))), "1"))))) {
                  G.Scoping = "0";
                }
                G.Menu.replace(53, "0");
              }
            }
          }
          G.Inventory = (N((N(G.Inventory_2.item(31)) - N(1))) * N(6));
          yield* this.Reload_inventory("0");
          yield* this.Reload_inventory("6");
          yield* this.Reload_inventory("12");
          yield* this.Reload_inventory("18");
          yield* this.Reload_inventory("24");
          // Combat Nano: スコープ中、チャージが満タンに近いとスキルポイントへ変換
          if (B(equals(G.Character_name, "Combat Nano"))) {
            if (B((B(equals(G.Scoping, "1")) && B((compare("1", G.Skill_point) < 0))))) {
              this.a = G.Inventory_2.item((N(G.Inventory) + N(3)));
              if (B((compare("6", (N(G.Inventory_2.item((N(G.Inventory) + N(4)))) - N(mathop("abs", this.a)))) < 0))) {
                G.Skill_point = N(G.Skill_point) + N((N(-0.23) * N(G.FPS_temp)));
                if (B((compare("0", this.a) < 0))) {
                  G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(this.a) + N((N(0.8) * N(G.FPS_temp)))));
                } else {
                  G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(this.a) - N((N(0.8) * N(G.FPS_temp)))));
                }
              }
            }
          }
        }
        G.Character_name = G.Character_2.item((N(G.Character) + N(1)));
        G.Mission = G.Character_tree.item((N(G.Tree) + N(4)));
        G.Mouse_camera_lock = "0";
        // 発射/被弾のリングバッファ: 3 フレームごとに先頭を落として末尾を補充
        if (B((compare(mod(this.Frame_cutter, 3), "1") < 0))) {
          G.My_shot.delete(1);
          if (B((compare(G.My_shot.length, "9") < 0))) {
            G.My_shot.add("0000000");
          }
        }
        if (B(equals(mod(this.Frame_cutter, 3), "0"))) {
          G.My_hit.delete(1);
          if (B((compare(G.My_hit.length, "6") < 0))) {
            G.My_hit.add("000000000");
          }
        }
        // 被弾記録（Players_hit）のエージング: [相手, 経過] の組、60 超で削除
        this.a = this.Players_hit.length;
        const hitPairs = Math.max(0, Math.floor(N((N(this.Players_hit.length) / N(2)))));
        for (let r = 0; r < hitPairs; r++) {
          this.a = N(this.a) + N(-2);
          this.Players_hit.replace((N(this.a) + N(2)), (N(this.Players_hit.item((N(this.a) + N(2)))) + N(1)));
          if (B((compare("60", this.Players_hit.item((N(this.a) + N(2)))) < 0))) {
            for (let k = 0; k < 2; k++) {
              this.Players_hit.delete((N(this.a) + N(1)));
              if (!this.rt.warpActive) yield;
            }
          }
          if (!this.rt.warpActive) yield;
        }
        yield* this.Hit_wall();
        if (B(UI_closed)) {
          yield* this.CSM_menu("38", "-1", "C", "0");
          // Buff_effect の再構築（基礎値）: [1]=攻撃補正 [2]=速度倍率（泥で低下）
          // [3..5]=弾/爆/回復係数 [6]=回復抑制 [7..9]=係数 [10]=ステップ（戦車 0.1/他 0.15）
          // [11]=摩擦 [12]=平和 [13]=めまい [14]=ズーム倍率
          G.Buff_effect.deleteAll();
          G.Buff_effect.add("0");
          G.Buff_effect.add((N(1) - N((N(this.Mud) * N(0.35)))));
          this.Mud = "0";
          const _cnt4 = Math.max(0, Math.floor(N(3)));
          for (let _rep4 = 0; _rep4 < _cnt4; _rep4++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          G.Buff_effect.add("0");
          G.Buff_effect.add("0");
          for (let i = 0; i < 3; i++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("戦車").toLowerCase()))) {
            G.Buff_effect.add("0.1");
          } else {
            G.Buff_effect.add("0.15");
          }
          for (let i = 0; i < 2; i++) {
            G.Buff_effect.add("0");
            if (!this.rt.warpActive) yield;
          }
          G.Buff_effect.add("1");
          // ショップエリア（X -750..400, Y -500..600）: 被弾無効。
          // 内側（X > -650 かつ Y < 200）は攻撃も可、それ以外は攻撃不可＋全回復
          if (B((B((B((compare("-750", G.X) < 0)) && B((compare(G.X, "400") < 0)))) && B((B((compare("-500", G.Y) < 0)) && B((compare(G.Y, "600") < 0))))))) {
            yield* this.CSM_menu("92", "-1", "C", "0");
            G.Not_hit = "1";
            if (B((B((compare("-650", G.X) < 0)) && B((compare("200", G.Y) < 0))))) {
              G.Not_attack = "0";
            } else {
              G.Not_attack = "1";
              G.Max_health = G.Character_2.item((N(G.Character) + N(4)));
              G.Health = G.Max_health;
              G.Max_skill_point = G.Skill_2.item((N(G.Skill) + N(2)));
              G.Skill_point = (N(G.Max_skill_point) / N(2));
              yield* this.Put_buff("ショップ", "5");
              G.Buff_effect.replace(2, (N(G.Buff_effect.item(2)) + N(0.3)));
            }
          } else {
            G.Not_hit = "0";
            G.Not_attack = "0";
            if (B(equals(G.Menu.item(22), "1"))) {
              yield* this.CSM_menu("23", "0", "M", "4");
            } else {
              yield* this.CSM_menu("23", "40", "M", "4");
            }
            // "h" キー: カットシーン（Menu[56]）で自位置の 3000 左へカメラを飛ばす
            if (B((B((B(this.rt.keyIsPressed(S("h"))) || B(equals(G.Mobile_2.item(15), "1")))) && B(equals(G.Menu.item(56), "0"))))) {
              G.Menu.replace(56, "300");
              G.Menu.replace(57, (N(G.X) - N(3000)));
              G.Menu.replace(58, G.Y);
              G.Menu.replace(60, G.X);
            }
            // タレット配置は 300 フレームごと、日付から決まる位置へ回る
            if (B(equals(mod(this.Frame_cutter, 300), "0"))) {
              this.a = mathop("floor", (N(this.rt.daysSince2000()) + N(0.2666)));
              this.b = (N(mod(this.a, 4)) * N(2));
              G.Turrets.replace(16, G.Turret_position.item((N(this.b) + N(1))));
              G.Turrets.replace(17, G.Turret_position.item((N(this.b) + N(2))));
              if (B(equals(mod(this.a, 2), "0"))) {
                G.Turrets.replace(6, "シールドキャノン");
              } else {
                G.Turrets.replace(6, "戦車");
              }
              if (B((compare(mod((N(this.a) + N(1)), 4), "2") < 0))) {
                G.Turrets.replace(26, "Missile");
              } else {
                G.Turrets.replace(26, "Cannon");
              }
            }
          }
          if (B(equals(G.Not_attack, "0"))) {
            // バフ/デバフの適用（攻撃可能なときだけ効果を出す）。
            // Buff_Debuff は [名前, 残りフレーム] の組を後ろから処理する。
            // 汎用バフは Buff テーブル（stride 20）の [+5..] を Buff_effect へ合成し、
            // [+4] は定期回復/ダメージ、[+3] は終了時の下位バフへの連鎖
            this.a = G.Buff_Debuff.length;
            const buffPairs = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let r = 0; r < buffPairs; r++) {
              this.b = G.Buff_Debuff.item(this.a);
              G.Buff_Debuff.replace(this.a, (N(G.Buff_Debuff.item(this.a)) - N(G.FPS_temp)));
              this.c = G.Buff_Debuff.item((N(this.a) - N(1)));
              if (B((B(S(this.c).toLowerCase().includes(S("シールド").toLowerCase())) && B(equals(G.Menu.item(44), "1"))))) {
                G.Buff_Debuff.replace(this.a, "0");
              }
              if (B((B(S(this.c).toLowerCase().includes(S("ソード").toLowerCase())) && B(equals(G.Menu.item(99), "1"))))) {
                G.Buff_Debuff.replace(this.a, "0");
              }
              if (B(equals(this.c, "アサシン"))) {
                G.Buff_effect.replace(1, (N(G.Buff_effect.item(1)) + N((N(0.3) / N((N(100) / N((N(100) - N(G.Sound)))))))));
                G.Buff_effect.replace(2, (N(G.Buff_effect.item(2)) + N((N(0.5) / N((N(100) / N((N(100) - N(G.Sound)))))))));
              } else {
                if (B(equals(this.c, "めまい"))) {
                  G.Buff_effect.replace(13, "1");
                } else {
                  if (B(equals(this.c, "平和"))) {
                    G.Buff_effect.replace(1, "-10");
                    G.Buff_effect.replace(12, "1");
                  } else {
                    this.c = (N((N(this.Buff_name.itemNum(this.c)) - N(1))) * N(20));
                    this.d = "4";
                    const effLen = Math.max(0, Math.floor(N(G.Buff_effect.length)));
                    for (let k = 0; k < effLen; k++) {
                      this.d = N(this.d) + N(1);
                      if (B((B(equals(this.d, "11")) || B(equals(this.d, "16"))))) {
                        this.e = G.Buff.item((N(this.c) + N(this.d)));
                        if (B(equals(this.e, "1"))) {
                          G.Buff_effect.replace((N(this.d) - N(4)), this.e);
                        }
                      } else {
                        if (B(equals(this.d, "15"))) {
                          this.e = G.Buff.item((N(this.c) + N(this.d)));
                          if (B((!B(equals(this.e, "0"))))) {
                            if (B((compare(this.e, G.Buff_effect.item((N(this.d) - N(4)))) < 0))) {
                              G.Buff_effect.replace((N(this.d) - N(4)), this.e);
                            }
                          }
                        } else {
                          G.Buff_effect.replace((N(this.d) - N(4)), (N(G.Buff_effect.item((N(this.d) - N(4)))) + N(G.Buff.item((N(this.c) + N(this.d))))));
                        }
                      }
                      if (!this.rt.warpActive) yield;
                    }
                  }
                }
              }
              if (B((!B(equals(G.Buff.item((N(this.c) + N(4))), "0"))))) {
                if (B((B((compare(G.Buff_Debuff.item(this.a), "1") < 0)) || B((compare("0", (N(mathop("floor", (N(this.b) / N(30)))) - N(mathop("floor", (N(G.Buff_Debuff.item(this.a)) / N(30)))))) < 0))))) {
                  // 16.9: バフ量を d_2 へ一度だけ読み、Menu[7] は固定 100 から
                  // 「10×|バフ量|（上限 100）」へ変更。負側の発動条件も Health>0 から Health>1 へ
                  this.d_2 = G.Buff.item((N(this.c) + N(4)));
                  if (B((compare("0", this.d_2) < 0))) {
                    G.Menu.replace(6, "2");
                    G.Health = N(G.Health) + N(this.d_2);
                    if (B((compare(G.Max_health, G.Health) < 0))) {
                      G.Health = G.Max_health;
                    }
                  } else {
                    G.Menu.replace(6, "1");
                    if (B((compare("1", G.Health) < 0))) {
                      G.Health = N(G.Health) + N(this.d_2);
                      if (B((compare(G.Health, "1") < 0))) {
                        G.Health = "1";
                      }
                    }
                  }
                  G.Menu.replace(7, (N(40) * N(mathop("abs", this.d_2))));
                  if (B((compare("100", G.Menu.item(7)) < 0))) {
                    G.Menu.replace(7, "100");
                  }
                  G.Menu.replace(8, "5");
                }
              }
              if (B((compare(G.Buff_Debuff.item(this.a), "1") < 0))) {
                if (B((!B(equals(G.Buff.item((N(this.c) + N(3))), "0"))))) {
                  // 連鎖: 名前の末尾1文字を 1 段下げた名前で付け直す
                  this.d = "0";
                  this.e = "";
                  const nameLen = Math.max(0, Math.floor(N((N(S(G.Buff.item((N(this.c) + N(1)))).length) - N(1)))));
                  for (let k = 0; k < nameLen; k++) {
                    this.d = N(this.d) + N(1);
                    this.e = (S(this.e) + S(letterOf(G.Buff.item((N(this.c) + N(1))), this.d)));
                    if (!this.rt.warpActive) yield;
                  }
                  yield* this.Put_buff((S(this.e) + S((N(letterOf(G.Buff.item((N(this.c) + N(1))), S(G.Buff.item((N(this.c) + N(1)))).length)) - N(1)))), G.Buff.item((N(this.c) + N(3))));
                }
                for (let k = 0; k < 2; k++) {
                  G.Buff_Debuff.delete((N(this.a) - N(1)));
                  if (!this.rt.warpActive) yield;
                }
              }
              this.a = N(this.a) + N(-2);
              if (!this.rt.warpActive) yield;
            }
          } else {
            // 攻撃不可エリアではタイマーだけ進めて期限切れを捨てる
            this.a = G.Buff_Debuff.length;
            const buffPairs2 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let r = 0; r < buffPairs2; r++) {
              this.b = G.Buff_Debuff.item(this.a);
              G.Buff_Debuff.replace(this.a, (N(G.Buff_Debuff.item(this.a)) - N(G.FPS_temp)));
              this.c = G.Buff_Debuff.item((N(this.a) - N(1)));
              if (B((compare(G.Buff_Debuff.item(this.a), "1") < 0))) {
                for (let k = 0; k < 2; k++) {
                  G.Buff_Debuff.delete((N(this.a) - N(1)));
                  if (!this.rt.warpActive) yield;
                }
              }
              this.a = N(this.a) + N(-2);
              if (!this.rt.warpActive) yield;
            }
          }
        }
        yield* this.Set_pet_position();
        // クラウド送信用パックの組み立て（Temp1_2）:
        // [1]=Motion[3..9] の 3 桁パック [2]=My_shot [3]=My_hit
        // [4]=Hide_ghost [5]=Sound（どちらも Data cut 3 to 2 で 2 桁化）
        // [6]=User_ID の 4 文字 + 抜き出し位置 [7]=リロード一致フラグ
        // [8]=ローテーション統計（下記） [9]=チームスコア差
        this.Mouse_touch = "Shot";
        this.Touch = "0";
        this.a = G.Inventory_2.item((N(G.Inventory) + N(1)));
        if (B(equals(this.a, ""))) {
          G.Use_item = "100";
        } else {
          G.Use_item = (N(G.Weapon_name.itemNum(this.a)) + N(100));
        }
        this.Temp1_2.deleteAll();
        this.a = "2";
        this.b = "";
        for (let i = 0; i < 7; i++) {
          this.a = N(this.a) + N(1);
          this.b = (S(this.b) + S((N(Math.round(N(G.Motion.item(this.a)))) + N(500))));
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        this.a = "0";
        this.b = "";
        for (let i = 0; i < 9; i++) {
          this.a = N(this.a) + N(1);
          if (B(equals(G.Block_num, "0"))) {
            this.b = (S(this.b) + S(G.My_shot.item(this.a)));
          } else {
            this.b = (S(this.b) + S("0000000"));
          }
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        this.a = "0";
        this.b = "";
        for (let i = 0; i < 6; i++) {
          this.a = N(this.a) + N(1);
          this.b = (S(this.b) + S(G.My_hit.item(this.a)));
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        yield* this.Data_cut_3_to_2(G.Hide_ghost);
        yield* this.Data_cut_3_to_2(G.Sound);
        // User_ID から 4 文字を抜く（位置はユーザー名の長さで変わる）
        if (B((compare("16", S(this.rt.username).length) < 0))) {
          this.a = random(0, 9);
        } else {
          this.a = random(0, mathop("ceiling", (N(S(this.rt.username).length) / N(2))));
        }
        this.Temp1_2.add((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(1)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(2)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(3)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(4)))) + S(this.a)))))))));
        this.Temp1_2.add((N(equals(G.Inventory_2.item((N(G.Inventory) + N(3))), G.Inventory_2.item((N(G.Inventory) + N(4))))) - N(0)));
        // ローテーション統計: a = 10..25 のどれか 1 つだけを毎フレーム送る。
        // 作者アカウントなのに User_ID が作者のものでなければ全停止する（原作の保護）
        if (B(equals(G.User_ID, "3121736763630000000000000000000000000000"))) {
          this.a = random(10, 25);
        } else {
          this.a = random(10, 25);
          if (B(equals(this.rt.username, "uk-400"))) {
            this.rt.stopAll();
            return;
          }
        }
        if (B(equals(this.a, "10"))) {
          this.Temp1_2.add((S("10") + S((N(G.Max_rank) + N(1000)))));
        }
        if (B(equals(this.a, "11"))) {
          this.Temp1_2.add((S("11") + S((N(G.Max_kill) + N(1000)))));
        }
        if (B((B((compare("11", this.a) < 0)) && B((compare(this.a, "17") < 0))))) {
          this.Temp1_2.add((S(this.a) + S((N(G.Weapon_name.itemNum(G.Inventory_2.item((N((N((N(this.a) - N(12))) * N(6))) + N(1))))) + N(1000)))));
        }
        if (B(equals(this.a, "17"))) {
          this.Temp1_2.add((S("17") + S((N(G.Got_weapon.length) + N(1000)))));
        }
        if (B(equals(this.a, "18"))) {
          this.c = "5";
          this.b = "0";
          const treeNodes = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
          for (let r = 0; r < treeNodes; r++) {
            if (B((compare((N(G.Character_tree.item(this.c)) / N(10)), (N(G.Character_tree.item((N(this.c) + N(1)))) + N(1))) < 0))) {
              this.b = N(this.b) + N(1);
              if (B(equals(G.Character_tree.item(this.c), G.Character_tree.item((N(this.c) + N(1)))))) {
                this.b = N(this.b) + N(1);
              }
            }
            this.c = N(this.c) + N(10);
            if (!this.rt.warpActive) yield;
          }
          this.Temp1_2.add((S("18") + S((N(this.b) + N(1000)))));
        }
        if (B(equals(this.a, "19"))) {
          this.b = G.Inventory_2.item((N(G.Inventory) + N(4)));
          if (B((compare(this.b, "900") < 0))) {
            this.Temp1_2.add((S("19") + S((N(this.b) + N(1000)))));
          } else {
            this.Temp1_2.add((S("19") + S((N(Math.round(N((N(this.b) / N(30))))) + N(1000)))));
          }
        }
        if (B(equals(this.a, "20"))) {
          this.Temp1_2.add((S("20") + S((N(G.Select_pet) + N(1001)))));
        }
        if (B(equals(this.a, "21"))) {
          this.Temp1_2.add((S("21") + S(G.Menu.item(85))));
        }
        if (B(equals(this.a, "22"))) {
          this.Temp1_2.add((S("22") + S((N(G.Mobile) + N(1000)))));
        }
        if (B(equals(this.a, "23"))) {
          this.Temp1_2.add((S("23") + S((N(G.Date) + N(1000)))));
        }
        if (B(equals(this.a, "24"))) {
          this.Temp1_2.add((S("24") + S((N(Math.round(N(G.Combat_Power))) + N(1000)))));
        }
        if (B(equals(this.a, "25"))) {
          this.Temp1_2.add((S("25") + S(G.TEAMMODE_2.item(17))));
        }
        this.a = (N((N(G.TEAMMODE_2.item(3)) - N(G.TEAMMODE_2.item(4)))) + N(550));
        if (B((compare(this.a, "100") < 0))) {
          this.a = "100";
        }
        if (B((compare("999", this.a) < 0))) {
          this.a = "999";
        }
        this.Temp1_2.add(this.a);
        // 速度推定（Menu[107]/[108]）: World_timer の差分から割り出す。
        // 差分の基準に Menu[108] を使うのは原作のまま（107 側も同じ a で割る）
        G.World_timer = (N(mod(mathop("floor", (N(this.rt.daysSince2000()) * N(8640000))), 90000)) + N(10000));
        this.a = (N(mod((N((N(G.World_timer) - N(G.Menu.item(109)))) + N(45000)), 89999)) - N(45000));
        if (B((B((compare(this.a, 4) > 0)) || B((compare(this.a, 0) < 0))))) {
          if (B((compare(this.a, 0) > 0))) {
            this.UF_vx = (N(mathop("round", (N((N(G.X) - N(G.Menu.item(107)))) / N(this.a)))) + N(50));
            this.UF_vy = (N(mathop("round", (N((N(G.Y) - N(G.Menu.item(108)))) / N(this.a)))) + N(50));
            if (B((compare(this.UF_vx, 10) < 0))) {
              this.UF_vx = 10;
            }
            if (B((compare(this.UF_vx, 90) > 0))) {
              this.UF_vx = 90;
            }
            if (B((compare(this.UF_vy, 10) < 0))) {
              this.UF_vy = 10;
            }
            if (B((compare(this.UF_vy, 90) > 0))) {
              this.UF_vy = 90;
            }
            this.a = this.UF_vx;
            this.b = this.UF_vy;
          } else {
            this.a = 50;
            this.b = 50;
          }
          G.Menu.replace(107, G.X);
          G.Menu.replace(108, G.Y);
          G.Menu.replace(109, G.World_timer);
        }
        if (B((!B((B(equals(S(this.a).length, 2)) && B(equals(S(this.b).length, 2))))))) {
          this.a = 50;
          this.b = 50;
        }
        G.Cloud_data = (S(G.ID) + S((S(G.World_timer) + S((S(G.Version) + S((S((N(Math.round(N(G.X))) + N(5000))) + S((S((N(Math.round(N(G.Y))) + N(5000))) + S((S(this.Temp1_2.item(1)) + S((S(G.Team_ID) + S((S((N(G.Laser_sight_length) + N(1000))) + S((S(this.Temp1_2.item(2)) + S((S((N((N(G.Character) / N(15))) + N(10))) + S((S((N((B(equals(G.Not_hit, "1")) || B(equals(G.Buff_effect.item(12), "1")))) - N(0))) + S((S(G.Use_item) + S((S(G.Hiding) + S((S(this.Temp1_2.item(4)) + S((S(this.Temp1_2.item(3)) + S((S((N(Math.round(N(G.Health))) + N(2000))) + S((S((N(Math.round(N(G.Max_health))) + N(2000))) + S((S(this.Temp1_2.item(5)) + S((S(Math.round(N((N((N(this.Attack_power) * N(100))) + N(100))))) + S((S(G.Special_skin) + S((S(G.Scoping) + S((S(this.Temp1_2.item(7)) + S((S(G.Team_color) + S((S(G.Team_menu) + S((S((N(Math.round(N(G.Skill_point))) + N(100))) + S((S(G.Lock_on_player) + S((S(G.Object_trigger) + S((S(G.Menu.item(65)) + S((S(this.Chat) + S((S(this.Temp1_2.item(8)) + S((S(this.Turreting) + S((S(G.Special_weapon) + S((S((N(Math.round(N(G.Pet_x))) + N(500))) + S((S((N(Math.round(N(G.Pet_y))) + N(500))) + S((S((N(mod(Math.round(N(G.Pet_direction)), 360)) + N(500))) + S((S((N(Math.round(N(G.Pet_animation))) + N(100))) + S((S(G.Menu.item(105)) + S((S(G.Menu.item(106)) + S((S(this.a) + S((S(this.b) + S((S(G.Menu.item(111)) + S((S(this.Temp1_2.item(9)) + S(this.Temp1_2.item(6)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))));
        G.Lock_on_player = "0000";
        this.Turreting = "0";
        G.Menu.replace(52, "0");
        // 隠れ（Hiding）: 茂み（Bush_buff）と連動。茂みは音で薄れる
        if (B(equals(G.Hiding, "0"))) {
          if (B((compare("0", G.Hide_ghost) < 0))) {
            G.Hide_ghost = N(G.Hide_ghost) + N((N(-10) * N(G.FPS_temp)));
          } else {
            G.Hide_ghost = "0";
          }
        } else {
          if (B((compare("0", G.Health) < 0))) {
            if (B(UI_closed)) {
              G.Menu.replace(52, "1");
            }
          }
          if (B((compare(G.Hide_ghost, "100") < 0))) {
            G.Hide_ghost = N(G.Hide_ghost) + N((N(10) * N(G.FPS_temp)));
          } else {
            G.Hide_ghost = "100";
          }
        }
        G.Menu.replace(99, "0");
        if (B(equals(G.Bush, "1"))) {
          G.Bush_buff = N(G.Bush_buff) + N((N(2) * N(G.FPS_temp)));
        }
        G.Bush = "0";
        G.Bush_buff = N(G.Bush_buff) + N((N((N(-1) - N((N(G.Sound) * N(0.05))))) * N(G.FPS_temp)));
        if (B((compare(G.Bush_buff, "0") < 0))) {
          G.Bush_buff = "0";
        }
        if (B((compare("180", G.Bush_buff) < 0))) {
          G.Bush_buff = "180";
        }
        G.Hiding = (N((compare("0", G.Bush_buff) < 0)) + N(0));
        yield* this.Cloud("1");
        // ---- 描画フェーズ ----
        if (B(equals(G.Buff_effect.item(13), "0"))) {
          yield* this.Draw_square();
        }
        yield* this.Laser_sight_2();
        yield* this.Draw_wall___object((N(103) * N(G.Zoom_temp)), (N(6) * N((N(G.Zoom) / N(100)))), (N(5) * N((N(G.Zoom) / N(100)))), (N(G.All_camera_x) / N(50)), (N(G.All_camera_y) / N(50)), (N(50) * N(G.Zoom_temp)));
        if (B(equals(G.TEAMMODE, "0"))) {
          if (B(equals(G.SURVIVAL, "0"))) {
            yield* this.Draw_map_object((N((N(3200) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.All_camera_y))) * N(G.Zoom_temp)), "0");
          }
        } else {
          // TEAMMODE のゾーン枠
          yield* this.Pen_mode();
          this.gotoXY((N((N((N(G.TEAMMODE_2.item(10)) - N((N(G.TEAMMODE_2.item(12)) / N(2))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(G.TEAMMODE_2.item(11)) - N((N(G.TEAMMODE_2.item(13)) / N(2))))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
          this.setPenColor("#fbff19");
          this.setPenSize((N(5) * N(G.Zoom_temp)));
          this.setPenParam(S("saturation"), (N(90) + N((N(mathop("sin", (N(this.rt.timer()) * N(100)))) * N(10)))));
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 50);
          this.changeXBy((N(G.TEAMMODE_2.item(12)) * N(G.Zoom_temp)));
          this.changeYBy((N(G.TEAMMODE_2.item(13)) * N(G.Zoom_temp)));
          this.changeXBy((N((N(0) - N(G.TEAMMODE_2.item(12)))) * N(G.Zoom_temp)));
          this.changeYBy((N((N(0) - N(G.TEAMMODE_2.item(13)))) * N(G.Zoom_temp)));
          this.penUp();
        }
        yield* this.Draw_map_object((N((N(G.Turrets.item(16)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Turrets.item(17)) - N(G.All_camera_y))) * N(G.Zoom_temp)), "15");
        if (B((B((compare(G.X, "400") < 0)) && B(UI_closed)))) {
          yield* this.Draw_dummy_rail();
        }
        yield* this.Draw_arrow();
        if (B((compare("400", G.X) < 0))) {
          yield* this.Draw_player_search();
        }
        G.Menu.replace(116, "-");
        yield* this.Draw_bullet((N(100) * N(G.Zoom_temp)), equals(G.Character_name, "Golden Bot"));
        if (B((compare(G.X, "400") < 0))) {
          // ロビー（X < 400）の NPC と、ショップ/チーム UI の開閉位置の追随
          this.a = (N(62) + N((N(mathop("sin", (N(this.rt.timer()) * N(150)))) * N(5))));
          this.b = (N(100) * N(G.Zoom_temp));
          this.rotationStyle = "all around";
          this.c = "0";
          G.Menu.replace(77, (N((B((B((!B(equals(this.rt.username, "uk-400")))) && B(equals(G.X_Y, "2/1")))) || B((B(equals(this.rt.username, "uk-400")) && B(equals(G.X_Y, "-2/1")))))) - N(0)));
          yield* this.Draw_NPC("0", "150", "180", "Gobo", "1");
          yield* this.Draw_NPC("-200", "150", "180", "Nano", "2");
          yield* this.Draw_NPC("0", "-150", "0", "Cat", "3");
          yield* this.Draw_NPC("-200", "-150", "0", "Giga", "4");
          yield* this.Draw_NPC("350", "-400", "-90", "Alien", "6");
          if (B((B((B((compare(G.Menu.item(19), "5") < 0)) || B(equals(G.Menu.item(19), "6")))) && B(equals(this.c, "0"))))) {
            G.Menu.replace(19, "0");
          }
          if (B(equals(G.Menu.item(19), "0"))) {
            yield* this.CSM_menu("20", "520", "M", "4");
          } else {
            yield* this.CSM_menu("20", "160", "M", "4");
          }
          if (B(equals(G.X_Y, "-8/-3"))) {
            yield* this.CSM_menu("41", "160", "M", "4");
          } else {
            yield* this.CSM_menu("41", "520", "M", "4");
          }
          if (B(equals(Math.round(N(G.Menu.item(41))), "520"))) {
            G.Menu.replace(40, "0");
          }
        }
        if (B(equals((this.rt.spriteNamed("開発者ツール")?.varByName("a") ?? 0), "0"))) {
          G.Item_list.deleteAll();
        }
        yield* this.Draw_players(UI_closed);
        if (B(UI_closed)) {
          yield* this.Draw_screen_stamp();
          if (B(equals(G.Not_attack, "0"))) {
            yield* this.Draw_lock_on();
          }
          yield* this.Draw_ship();
          yield* this.Damage_effect();
          yield* this.Pen_mode();
          // Golden Bot の狙撃センサー警告（点滅スタンプ＋音）
          if (B((B(equals(G.Character_name, "Golden Bot")) && B((B((!B(equals(G.Sniping_player, "0000")))) && B((compare("400", G.X) < 0))))))) {
            this.a = mod(Math.round(N((N(this.rt.timer()) * N(10)))), 8);
            if (B((compare(this.a, "4") < 0))) {
              this.gotoXY(0, 0);
              this.pointInDirection(90);
              this.switchCostume("狙撃センサー");
              this.size = N(100);
              if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
                this.stamp();
              }
              if (B(equals(G.Menu.item(47), "0"))) {
                this.rt.soundPlay("7a9c59e18b8f271586870d428c566e8a.wav");
              }
              G.Menu.replace(47, "1");
            } else {
              G.Menu.replace(47, "0");
            }
            yield* this.Pen_mode();
          }
          // インベントリ描画: 特殊武器はスロット数が可変
          this.gotoXY(-232, -133);
          if (B(equals(G.Special_weapon, "1"))) {
            this.Temp1 = G.Special_weapon_2.item((N(G.Special_weapon_2.itemNum(G.Inventory_2.item(2))) + N(2)));
            this.Temp2 = "0";
            for (let r = 0; r < 5; r++) {
              if (B((compare(this.Temp2, (N(this.Temp1) * N(6))) < 0))) {
                if (B(equals(this.Temp2, "0"))) {
                  yield* this.Draw_inventory__a_b_c(this.Temp2, (N(40) + N((N((N(5) - N(this.Temp1))) * N(48)))));
                } else {
                  yield* this.Draw_inventory__a_b_c(this.Temp2, "40");
                }
              }
              this.Temp2 = N(this.Temp2) + N(6);
              if (!this.rt.warpActive) yield;
            }
          } else {
            yield* this.Draw_inventory__a_b_c("0", "40");
            yield* this.Draw_inventory__a_b_c("6", "40");
            yield* this.Draw_inventory__a_b_c("12", "40");
            yield* this.Draw_inventory__a_b_c("18", "40");
            yield* this.Draw_inventory__a_b_c("24", "40");
          }
          if (B(equals(G.Not_attack, "0"))) {
            this.gotoXY(202, -133);
            yield* this.Draw_skill_gage();
            yield* this.Draw_character_mission();
          }
          if (B(equals(G.TEAMMODE, "1"))) {
            yield* this.Draw_team_point();
          }
          yield* this.Draw_my_combat_status();
          yield* this.Draw_screen_effect();
          G.Menu.replace(67, "1");
          G.Menu.replace(68, "0");
          // チーム結束バフ: 自チームが居れば常時、TEAMMODE では人数/スコア条件つき
          this.c = G.Team.itemNum((S("2") + S(G.Team_ID)));
          if (B((!B(equals(this.c, "0"))))) {
            if (B(equals(G.TEAMMODE, "0"))) {
              yield* this.Put_buff("結束の代償", "5");
              if (B((compare("400", G.X) < 0))) {
                yield* this.Draw_teammate();
              }
            }
          }
          if (B(equals(G.TEAMMODE, "1"))) {
            if (B((compare((N(G.TEAMMODE_2.item(2)) * N(1.25)), G.TEAMMODE_2.item(1)) < 0))) {
              yield* this.Put_buff("結束の代償", "5");
            }
            if (B((B((B(equals(letterOf(G.Team_ID, 1), "1")) && B((compare((N(G.TEAMMODE_2.item(4)) * N(1.5)), G.TEAMMODE_2.item(3)) < 0)))) || B((B(equals(letterOf(G.Team_ID, 1), "2")) && B((compare((N(G.TEAMMODE_2.item(3)) * N(1.5)), G.TEAMMODE_2.item(4)) < 0))))))) {
              yield* this.Put_buff("結束の代償+", "5");
            }
          }
          if (B(equals(G.Mobile, "1"))) {
            yield* this.Put_buff("モバイル", "5");
          }
        }
        // 通報ボタン（死亡タイマー明け、6 人以上、まだ通報されていない相手）
        if (B((compare("15", G.Menu.item(15)) < 0))) {
          if (B((compare("5", G.Active_players) < 0))) {
            if (B((compare("1", (N(S(G.Blocked_player.item((N(G.Blocked_player.itemNum((S("#") + S(G.Menu.item(16))))) + N(1)))).length) / N(4))) < 0))) {
              this.gotoXY(-220, -150);
              this.setPenSize(15);
              if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(-180))), "48") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(-148))), "16") < 0))))) {
                this.Mouse_touch = "Report player";
              }
              if (B(equals(G.Menu.item(16), G.Menu.item(85)))) {
                this.setPenColor("#670000");
              } else {
                this.setPenColor("#b30000");
              }
              this.penDown();
              this.changeXBy(80);
              this.changeYBy(-15);
              this.changeXBy(-80);
              this.changeYBy(15);
              this.penUp();
              this.setEffect("BRIGHTNESS", 100);
              this.gotoXY(-190, -158);
              yield* this.Draw_text("Report", "70", "C", "-190");
              this.setEffect("BRIGHTNESS", 0);
              yield* this.Stamp("-145", "-158", "50", "Report bell");
            }
          }
        }
        yield* this.Draw_tutorial();
        yield* this.Draw_UI("Chat", G.Menu.item(62), "270");
        if (B((compare(G.X, "400") < 0))) {
          yield* this.Draw_UI("Map pointer", G.Menu.item(2), "520");
          yield* this.Draw_UI("Team", G.Menu.item(41), "520");
          yield* this.Draw_UI("Shop", G.Menu.item(20), "520");
          yield* this.Draw_UI("Cheat stopper", G.Menu.item(86), "520");
          yield* this.Draw_UI("Computer", G.Menu.item(94), "520");
        } else {
          yield* this.Draw_UI("Turret map pointer", G.Menu.item(69), "520");
        }
        if (B((!B(equals(Math.round(N(G.Menu.item(51))), "520"))))) {
          if (B((compare("1", G.Menu.item(50)) < 0))) {
            yield* this.CSM_menu("51", "520", "M", "4");
          }
          yield* this.Draw_UI("What's new", G.Menu.item(51), "520");
        }
        G.Menu.replace(65, G.Menu.item(61));
        if (B(equals(G.Menu.item(61), "1"))) {
          yield* this.CSM_menu("62", "140", "M", "4");
        } else {
          yield* this.CSM_menu("62", "270", "M", "4");
        }
        this.Screen_stamp.deleteAll();
        // セッション時間制限: ロビー 7200 秒 / 対戦 1 秒（Menu[49] 起点）。
        // Creator は対象外。対戦側の 1 秒は実質「入室直後の再計測」の原作仕様
        this.a = (N((N(this.rt.daysSince2000()) * N(86400))) - N(G.Menu.item(49)));
        if (B((B((B((!B((compare("400", G.X) < 0)))) && B((compare("7200", this.a) < 0)))) || B((B((compare("400", G.X) < 0)) && B((compare("1", this.a) < 0))))))) {
          if (B(equals(G.Creator, "0"))) {
            this.rt.stopAll();
            return;
          }
        }
        G.Menu.replace(49, (N(this.rt.daysSince2000()) * N(86400)));
        // 自分の ID 履歴（My_IDs）: 10 個を超えたら Block_num が立つ（多重起動検出）
        if (B((!B(equals(G.My_IDs.item("last"), G.ID))))) {
          G.My_IDs.add(G.ID);
          if (B((compare("10", G.My_IDs.length) < 0))) {
            G.Block_num = "1";
          }
        }
        yield* this.Team_invitation();
        if (B(equals(G.Mobile, "1"))) {
          yield* this.Mobile();
        }
        G.Charge = "00";
        yield* this.Button();
        this.Mouse_wheel = "0";
        G.Shooting = "0";
        if (B(equals(G.Menu.item(46), "0"))) {
          this.a = G.Inventory_2.item((N(G.Inventory) + N(2)));
          yield* this.Weapon_motion((B(equals(G.Not_attack, "0")) && B(equals(G.Buff_effect.item(12), "0"))), (!B((compare(G.Inventory_2.item((N(G.Inventory) + N(3))), G.Inventory_2.item((N(G.Inventory) + N(4)))) < 0))), (B((!B((B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) || B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("剣").toLowerCase())))))) && B(equals(G.Scoping, "1"))), (B(this.rt.mouse.down) && B(equals(this.Mouse_touch, "Shot"))));
        }
        G.Menu.replace(10, G.X);
        G.Menu.replace(11, G.Y);
        this.Clicking = "0";
    } finally {
      this.rt.popWarp();
    }
  }

}
