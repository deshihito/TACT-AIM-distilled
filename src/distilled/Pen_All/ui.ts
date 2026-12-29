// Pen/All サブモジュール（ui）: ボタン・ショップ/メニューUI・ロビーNPC・モバイルUI
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_Draw } from "./draw.js";

export class Pen_All_UI extends Pen_All_Draw {
  // procedure: "Button"
  *Button(): ScriptGen {
      // 入力処理の本体。Draw UI が決めた Mouse_touch / Touch を読んで状態を書き換える。
      // 押し続け（ロッカーのスクロールとドラッグ）、ドラッグ終了時のドロップ、
      // クリック（Clicking == "1"、スクリプト側で立てる）の 3 種類を扱う
      if (B(this.rt.mouse.down)) {
        if (B(equals(this.Mouse_touch, "Locker camera1 right"))) {
          G.Menu.replace(26, (N(G.Menu.item(26)) + N((N(15) * N(G.FPS_temp)))));
        }
        if (B(equals(this.Mouse_touch, "Locker camera1 left"))) {
          G.Menu.replace(26, (N(G.Menu.item(26)) - N((N(15) * N(G.FPS_temp)))));
          if (B((compare(G.Menu.item(26), "0") < 0))) {
            G.Menu.replace(26, "0");
          }
        }
        if (B(equals(this.Mouse_touch, "Locker camera2 right"))) {
          G.Menu.replace(27, (N(G.Menu.item(27)) + N((N(15) * N(G.FPS_temp)))));
        }
        if (B(equals(this.Mouse_touch, "Locker camera2 left"))) {
          G.Menu.replace(27, (N(G.Menu.item(27)) - N((N(15) * N(G.FPS_temp)))));
          if (B((compare(G.Menu.item(27), "0") < 0))) {
            G.Menu.replace(27, "0");
          }
        }
        if (B(equals(this.Drag_touch, ""))) {
          this.Drag_touch = this.Mouse_touch;
          if (B((B(equals(this.Drag_touch, "Character display")) || B((B(equals(this.Drag_touch, "Mobile control drag")) || B(equals(this.Drag_touch, "Mobile command drag"))))))) {
            this.Drag_x = this.rt.mouse.x;
            this.Drag_y = this.rt.mouse.y;
          }
          if (B(equals(this.Drag_touch, "Inventory weapon"))) {
            this.Drag_x = G.Inventory_2.item(this.Touch);
            this.Drag_y = this.Touch;
            G.Inventory_2.replace(this.Touch, "");
            G.Inventory_2.replace((N(this.Touch) + N(1)), "");
            G.Inventory_2.replace((N(this.Touch) + N(2)), "0");
            G.Inventory_2.replace((N(this.Touch) + N(3)), "0");
            G.Inventory_2.replace((N(this.Touch) + N(4)), "0");
            G.Inventory_2.replace((N(this.Touch) + N(5)), "0");
          }
          if (B(equals(this.Drag_touch, "Got weapon"))) {
            this.Drag_x = G.Got_weapon.item(this.Touch);
          }
        } else {
          if (B(equals(this.Drag_touch, "Character display"))) {
            if (B(equals(G.Menu.item(19), "3"))) {
              G.Menu.replace(27, (N(G.Menu.item(27)) + N((N(this.Drag_x) - N(this.rt.mouse.x)))));
              G.Menu.replace(31, (N(G.Menu.item(31)) + N((N(this.Drag_y) - N(this.rt.mouse.y)))));
              this.Drag_x = this.rt.mouse.x;
              this.Drag_y = this.rt.mouse.y;
            }
          }
          if (B(equals(this.Drag_touch, "Mobile control drag"))) {
            G.Mobile_2.replace(1, (N(G.Mobile_2.item(1)) + N((N(this.rt.mouse.x) - N(this.Drag_x)))));
            G.Mobile_2.replace(2, (N(G.Mobile_2.item(2)) + N((N(this.rt.mouse.y) - N(this.Drag_y)))));
            this.Drag_x = this.rt.mouse.x;
            this.Drag_y = this.rt.mouse.y;
          }
          if (B(equals(this.Drag_touch, "Mobile command drag"))) {
            G.Mobile_2.replace(3, (N(G.Mobile_2.item(3)) + N((N(this.rt.mouse.x) - N(this.Drag_x)))));
            G.Mobile_2.replace(4, (N(G.Mobile_2.item(4)) + N((N(this.rt.mouse.y) - N(this.Drag_y)))));
            this.Drag_x = this.rt.mouse.x;
            this.Drag_y = this.rt.mouse.y;
          }
        }
      } else {
        if (B((!B(equals(this.Drag_touch, ""))))) {
          if (B(equals(this.Mouse_touch, "Inventory weapon"))) {
            if (B((!B(equals(this.Drag_x, ""))))) {
              this.rt.soundPlay("936e5d795126580e4539c4d40dabb4cc.wav");
              if (B(equals(this.Drag_touch, "Inventory weapon"))) {
                if (B((!B(equals(G.Inventory_2.item(this.Touch), ""))))) {
                  yield* this.Set_inventory__T1__T2__T3((N(this.Drag_y) - N(1)), G.Inventory_2.item(this.Touch));
                }
              } else {
                if (B(equals(G.Menu.item(19), "5"))) {
                  this.a = G.Inventory_2.item(this.Touch);
                  if (B((!B(equals(this.a, ""))))) {
                    this.b = G.Got_weapon.itemNum(this.a);
                    if (B((compare(G.Menu.item(25), this.b) < 0))) {
                      G.Got_weapon.insert(this.a, (N(G.Menu.item(25)) + N(1)));
                    } else {
                      G.Got_weapon.insert(this.a, 1);
                    }
                    G.Got_weapon.delete((N(this.b) + N(1)));
                  }
                }
              }
              yield* this.Set_inventory__T1__T2__T3((N(this.Touch) - N(1)), this.Drag_x);
            }
          } else {
            if (B(equals(G.Menu.item(19), "5"))) {
              if (B(equals(this.Drag_touch, "Inventory weapon"))) {
                this.a = this.Drag_x;
                if (B((!B(equals(this.a, ""))))) {
                  this.b = G.Got_weapon.itemNum(this.a);
                  if (B((compare(G.Menu.item(25), this.b) < 0))) {
                    G.Got_weapon.insert(this.a, (N(G.Menu.item(25)) + N(1)));
                  } else {
                    G.Got_weapon.insert(this.a, 1);
                  }
                  G.Got_weapon.delete((N(this.b) + N(1)));
                }
              }
            }
          }
          this.Drag_touch = "";
          this.Drag_x = "";
          this.Drag_y = "";
        }
      }
      if (B((B((B(equals(this.Clicking, "1")) && B(equals(this.Mouse_touch, "First UI next")))) || B((compare("0", mathop("abs", this.Mouse_wheel)) < 0))))) {
        if (B((compare(G.Menu.item(50), "2") < 0))) {
          this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
          G.Menu.replace(50, (N(G.Menu.item(50)) + N(1)));
          if (B(equals(G.Menu.item(50), "2"))) {
            if (B((B((compare(this.Starter.item((N(this.Starter.length) - N(1))), "4") < 0)) && B((compare(this.Starter.item("last"), (N(this.Starter.itemNum("")) + N(4))) < 0))))) {
              yield* this.Put_buff("スタートダッシュ", "5400");
              G.Money = N(G.Money) + N(8);
            }
            G.Got_weapon.add(this.Starter.item(this.Starter.item((N(this.Starter.length) - N(1)))));
            G.Got_weapon.add(this.Starter.item(this.Starter.item("last")));
            yield* this.Set_inventory__T1__T2__T3("0", G.Got_weapon.item(1));
            yield* this.Set_inventory__T1__T2__T3("6", G.Got_weapon.item(2));
            G.Menu.replace(110, (N(1) - N((N(equals(this.Mouse_wheel, "-1")) * N(2)))));
          }
        }
      }
      if (B(equals(this.Clicking, "1"))) {
        if (B(equals(G.開発者ツール, "1"))) {
          this.a = Math.round(N((N((N(G.X) + N((N(G.Camera_x) + N((N(this.rt.mouse.x) / N(G.Zoom_temp))))))) / N(50))));
          this.b = Math.round(N((N((N(G.Y) + N((N(G.Camera_y) + N((N(this.rt.mouse.y) / N(G.Zoom_temp))))))) / N(50))));
          if (B(G.Wall___object.contains((S(this.a) + S((S("/") + S(this.b))))))) {
            this.a = G.Wall___object.itemNum((S(this.a) + S((S("/") + S(this.b)))));
            for (let i = 0; i < 7; i++) {
              G.Wall___object.delete(this.a);
              if (!this.rt.warpActive) yield;
            }
          } else {
            G.Wall___object.add((S(this.a) + S((S("/") + S(this.b)))));
            G.Wall___object.add(G.開発者ツール_オブジェクト);
            G.Wall___object.add(this.a);
            G.Wall___object.add(this.b);
            if (B((B(equals(G.開発者ツール_オブジェクト, "19")) || B(equals(G.開発者ツール_オブジェクト, "22"))))) {
              G.Wall___object.add((N(Math.round(N((N(G.Motion.item(3)) / N(45))))) * N(45)));
            } else {
              G.Wall___object.add("0");
            }
            G.Wall___object.add("0");
            G.Wall___object.add("0");
          }
        } else {
          // スポーン確定: ワープ先へ移動してリスポーン扱い（体力・記録リセット）
          if (B(equals(this.Mouse_touch, "Spawn area"))) {
            if (B((compare(G.Menu.item(92), "0") < 0))) {
              this.rt.soundPlay("2d5191d05c09d1e96a43283d3c3b4915.wav");
              this.rt.broadcast(S("Warp"));
              G.X = G.Menu.item(3);
              G.Y = G.Menu.item(4);
              G.Health = G.Max_health;
              G.Shield = "0";
              G.Health_timer = "0";
              G.Kill_counter = "0";
              this.Kill_point = "0";
              this.Match_damage = "0";
              G.Menu.replace(6, "3");
              G.Menu.replace(7, "100");
              G.Menu.replace(8, "999");
              yield* this.Put_buff("平和", "90");
              yield* this.Add_combat_data("Run", "", "");
            }
          }
          if (B(equals(this.Mouse_touch, "Turret shot"))) {
            if (B(equals(G.Object_trigger, "0000000"))) {
              this.rt.soundPlay("fd721661547da62efacb4d628fbf6df9.wav");
              G.Object_trigger = this.Touch;
            }
          }
          if (B(S(this.Mouse_touch).toLowerCase().includes(S("Inventory mode").toLowerCase()))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Shield = "0";
            G.Health_timer = "0";
            this.a = letterOf(this.Mouse_touch, S(this.Mouse_touch).length);
            this.Inventory_mode.replace(1, this.a);
            if (B((!B(equals(this.Inventory_mode.item((N(this.a) + N(1))), ""))))) {
              G.Character = (N(this.Inventory_mode.item((N(this.a) + N(1)))) * N(15));
              G.Special_skin = this.Inventory_mode.item((N(this.a) + N(4)));
              G.Inventory_2.deleteAll();
              this.b = (N(7) + N((N((N(this.a) - N(1))) * N(30))));
              for (let i = 0; i < 30; i++) {
                this.b = N(this.b) + N(1);
                G.Inventory_2.add(this.Inventory_mode.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              G.Inventory_2.add("1");
            }
          }
          if (B(equals(this.Mouse_touch, "Player profile"))) {
            if (B(equals(G.Menu.item(19), "0"))) {
              this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
              G.Menu.replace(19, this.Touch);
            }
          }
          if (B(equals(this.Mouse_touch, "Close profile"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(19, "0");
          }
          if (B(equals(this.Mouse_touch, "Mobile stick"))) {
            if (B((compare(this.Touch, "10") < 0))) {
              G.Mobile_2.replace(12, "0");
              G.Mobile_2.replace(13, "0");
              G.Mobile_2.replace(5, "-");
            } else {
              G.Mobile_2.replace(12, (N((N(this.rt.mouse.x) + N(39))) - N(G.Mobile_2.item(1))));
              G.Mobile_2.replace(13, (N((N(this.rt.mouse.y) + N(5))) - N(G.Mobile_2.item(2))));
              G.Mobile_2.replace(5, (N(mathop("atan", (N(G.Mobile_2.item(12)) / N(G.Mobile_2.item(13))))) + N((N((compare(G.Mobile_2.item(13), "0") < 0)) * N(180)))));
            }
          }
          if (B(equals(this.Mouse_touch, "Mobile on/off"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            if (B(equals(G.Mobile, "0"))) {
              G.Mobile = "1";
            } else {
              G.Mobile = "0";
            }
          }
          if (B(equals(this.Mouse_touch, "Chat menu"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(63, (N(this.Touch) - N(1)));
            G.Menu.replace(91, "0");
          }
          if (B(equals(this.Mouse_touch, "Chat button"))) {
            G.Menu.replace(61, "0");
            this.Chat = (S(G.Menu.item(63)) + S(this.Touch));
          }
          if (B(equals(this.Mouse_touch, "Chat page"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            if (B(equals(G.Menu.item(91), "0"))) {
              G.Menu.replace(91, "1");
            } else {
              G.Menu.replace(91, "0");
            }
          }
          if (B(equals(this.Mouse_touch, "Teammate marking"))) {
            if (B(equals(G.Menu.item(114), this.Touch))) {
              G.Menu.replace(114, "0");
            } else {
              G.Menu.replace(114, this.Touch);
            }
          }
          if (B(equals(this.Mouse_touch, "Pet page right"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            if (B((compare(G.Menu.item(25), (N(G.Menu.item(88)) - N(1))) < 0))) {
              G.Menu.replace(25, (N(G.Menu.item(25)) + N(1)));
              if (B((B((!B(equals(G.Menu.item(89), "0")))) && B(equals((N(G.Menu.item(25)) + N(1)), G.Menu.item(88)))))) {
                G.Menu.replace(25, G.Menu.item(89));
              }
            } else {
              G.Menu.replace(25, "0");
            }
          }
          if (B(equals(this.Mouse_touch, "Pet page left"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            if (B((compare("0", G.Menu.item(25)) < 0))) {
              if (B((B((!B(equals(G.Menu.item(89), "0")))) && B(equals(G.Menu.item(25), G.Menu.item(89)))))) {
                G.Menu.replace(25, (N(G.Menu.item(88)) - N(2)));
              } else {
                G.Menu.replace(25, (N(G.Menu.item(25)) - N(1)));
              }
            } else {
              if (B(equals(G.Menu.item(89), "0"))) {
                G.Menu.replace(25, (N(G.Menu.item(88)) - N(1)));
              } else {
                G.Menu.replace(25, G.Menu.item(89));
              }
            }
          }
          if (B(equals(this.Mouse_touch, "Pet page button"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(25, this.Touch);
          }
          if (B(equals(this.Mouse_touch, "Pet buy"))) {
            this.rt.soundPlay("b52f15ded3035b4b4d9b53618809ccc9.wav");
            G.Money = N(G.Money) + N((N(0) - N(G.Pet_data.item((N((N(G.Menu.item(25)) * N(10))) + N(2))))));
            G.Pet_data.replace((N((N(G.Menu.item(25)) * N(10))) + N(3)), "1");
          }
          if (B(equals(this.Mouse_touch, "Pet remove"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Select_pet = "-1";
          }
          if (B(equals(this.Mouse_touch, "Pet set"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Select_pet = G.Menu.item(25);
          }
          if (B(equals(this.Mouse_touch, "Computer right"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(96, (N(G.Menu.item(96)) + N(1)));
            if (B((compare("4", G.Menu.item(96)) < 0))) {
              G.Menu.replace(96, "0");
            }
          }
          if (B(equals(this.Mouse_touch, "Computer left"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(96, (N(G.Menu.item(96)) - N(1)));
            if (B((compare(G.Menu.item(96), "0") < 0))) {
              G.Menu.replace(96, "4");
            }
          }
          if (B(equals(this.Mouse_touch, "First UI weapon"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            if (B((compare(this.Touch, this.Starter.itemNum("")) < 0))) {
              this.Starter.replace((N(this.Starter.length) - N(1)), this.Touch);
            } else {
              this.Starter.replace("last", this.Touch);
            }
          }
          if (B(equals(this.Mouse_touch, "Character info start"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(76, "1");
          }
          if (B(equals(this.Mouse_touch, "Character info"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            if (B((compare("0", this.rt.mouse.x) < 0))) {
              G.Menu.replace(76, (N(G.Menu.item(76)) + N(1)));
            } else {
              G.Menu.replace(76, (N(G.Menu.item(76)) - N(1)));
            }
            if (B((compare(G.Menu.item(76), "1") < 0))) {
              G.Menu.replace(76, "1");
            }
            if (B((compare("12", G.Menu.item(76)) < 0))) {
              G.Menu.replace(76, "-1");
            }
          }
          if (B(equals(this.Mouse_touch, "Character change page"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            if (B(equals(G.Menu.item(25), "1"))) {
              G.Menu.replace(25, "2");
            } else {
              G.Menu.replace(25, "1");
            }
          }
          if (B(equals(this.Mouse_touch, "Character special skin"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            if (B(equals(G.Special_skin, "0"))) {
              G.Special_skin = "1";
            } else {
              G.Special_skin = "0";
            }
          }
          if (B(equals(this.Mouse_touch, "Character set"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Character = (N((N(this.Touch) / N(10))) * N(15));
            G.Special_skin = "0";
            G.Shield = "0";
            G.Health_timer = "0";
          }
          // 購入: ショップ画面が開いている（Menu[20] が 160）ときだけ。
          // 通貨は "6" 面が Tektite、それ以外は Money。買った武器名は this.c 経由で
          // Got_weapon の先頭へ入れ、Set weapon が装備まで面倒を見る
          if (B(equals(this.Mouse_touch, "Shop buy"))) {
            if (B(equals(Math.round(N(G.Menu.item(20))), "160"))) {
              if (B(equals(G.Menu.item(19), "6"))) {
                this.Temp1 = (N(G.Tektite) + N(1));
              } else {
                this.Temp1 = (N(G.Money) + N(1));
              }
              if (B((compare(this.Touch, this.Temp1) < 0))) {
                this.rt.soundPlay("b52f15ded3035b4b4d9b53618809ccc9.wav");
                if (B(equals(G.Menu.item(19), "6"))) {
                  G.Tektite = N(G.Tektite) + N((N(0) - N(this.Touch)));
                } else {
                  G.Money = N(G.Money) + N((N(0) - N(this.Touch)));
                }
                this.c = G.Shop_menu.item(G.Menu.item(26));
                G.Got_weapon.insert(this.c, 1);
                yield* this.Set_weapon();
              }
            }
          }
          // 装備中（Inventory_2 に同名がある）なら 6 フィールドを消して外し、
          // 未装備なら this.c に名前を置いて Set weapon で装備する
          if (B(equals(this.Mouse_touch, "Shop set"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            this.a = G.Shop_menu.item(G.Menu.item(26));
            if (B(G.Inventory_2.contains(this.a))) {
              this.a = G.Inventory_2.itemNum(this.a);
              G.Inventory_2.replace(this.a, "");
              G.Inventory_2.replace((N(this.a) + N(1)), "");
              G.Inventory_2.replace((N(this.a) + N(2)), "0");
              G.Inventory_2.replace((N(this.a) + N(3)), "0");
              G.Inventory_2.replace((N(this.a) + N(4)), "0");
              G.Inventory_2.replace((N(this.a) + N(5)), "0");
            } else {
              this.c = this.a;
              yield* this.Set_weapon();
            }
          }
          if (B(equals(this.Mouse_touch, "Shop scroll bar"))) {
            G.Menu.replace(33, this.rt.mouse.y);
            G.Menu.replace(34, G.Menu.item(28));
          }
          if (B(equals(this.Mouse_touch, "Shop weapon"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Menu.replace(26, this.Touch);
          }
          // ページ切替: ページ番号を Touch に変えた後、そのページの先頭項目を
          // Menu[26]/[27] にそろえる。先頭の探し方は武器店（"1"）が Shop_menu 先頭から
          // "Bomb" までの "" の数、サブ店は "Bomb" 以降の "" の数で数える
          if (B(equals(this.Mouse_touch, "Shop page button"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Menu.replace(25, this.Touch);
            if (B(equals(G.Menu.item(19), "1"))) {
              this.a = "0";
              this.b = "0";
              while (!B(equals(G.Shop_menu.item(this.a), "Bomb"))) {
                this.a = N(this.a) + N(1);
                if (B(equals(G.Shop_menu.item((N(this.a) - N(1))), ""))) {
                  this.b = N(this.b) + N(1);
                  if (B(equals(this.b, G.Menu.item(25)))) {
                    this.c = this.a;
                  }
                }
                if (!this.rt.warpActive) yield;
              }
            } else {
              this.a = (N(G.Shop_menu.itemNum("Bomb")) - N(1));
              this.b = "0";
              const seps = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let r = 0; r < seps; r++) {
                this.a = N(this.a) + N(1);
                if (B(equals(G.Shop_menu.item((N(this.a) - N(1))), ""))) {
                  this.b = N(this.b) + N(1);
                  if (B(equals(this.b, G.Menu.item(25)))) {
                    this.c = this.a;
                  }
                }
                if (!this.rt.warpActive) yield;
              }
            }
            G.Menu.replace(26, this.c);
            G.Menu.replace(27, this.c);
            G.Menu.replace(28, "0");
          }
          if (B((B(equals(this.Mouse_touch, "Shop page right")) || B(equals(this.Mouse_touch, "Shop page left"))))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            // ページ送り（右/左）: 番号を進めて範囲外は巻き戻し（武器店は Menu[29]、
            // サブ店は Menu[30] がページ数）、先頭項目の探し方はページ切替と同じ
            if (B(equals(this.Mouse_touch, "Shop page right"))) {
              G.Menu.replace(25, (N(G.Menu.item(25)) + N(1)));
            } else {
              G.Menu.replace(25, (N(G.Menu.item(25)) - N(1)));
            }
            if (B(equals(G.Menu.item(19), "1"))) {
              if (B(equals(this.Mouse_touch, "Shop page right"))) {
                if (B((compare(G.Menu.item(29), G.Menu.item(25)) < 0))) {
                  G.Menu.replace(25, "1");
                }
              } else {
                if (B((compare(G.Menu.item(25), "1") < 0))) {
                  G.Menu.replace(25, G.Menu.item(29));
                }
              }
              this.a = "0";
              this.b = "0";
              while (!B(equals(G.Shop_menu.item(this.a), "Bomb"))) {
                this.a = N(this.a) + N(1);
                if (B(equals(G.Shop_menu.item((N(this.a) - N(1))), ""))) {
                  this.b = N(this.b) + N(1);
                  if (B(equals(this.b, G.Menu.item(25)))) {
                    this.c = this.a;
                  }
                }
                if (!this.rt.warpActive) yield;
              }
            } else {
              if (B(equals(this.Mouse_touch, "Shop page right"))) {
                if (B((compare(G.Menu.item(30), G.Menu.item(25)) < 0))) {
                  G.Menu.replace(25, "1");
                }
              } else {
                if (B((compare(G.Menu.item(25), "1") < 0))) {
                  G.Menu.replace(25, G.Menu.item(30));
                }
              }
              this.a = (N(G.Shop_menu.itemNum("Bomb")) - N(1));
              this.b = "0";
              const seps = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let r = 0; r < seps; r++) {
                this.a = N(this.a) + N(1);
                if (B(equals(G.Shop_menu.item((N(this.a) - N(1))), ""))) {
                  this.b = N(this.b) + N(1);
                  if (B(equals(this.b, G.Menu.item(25)))) {
                    this.c = this.a;
                  }
                }
                if (!this.rt.warpActive) yield;
              }
            }
            G.Menu.replace(26, this.c);
            G.Menu.replace(27, this.c);
            G.Menu.replace(28, "0");
          }
          // チーム設定の値エンコーディングは bit0=Private、bit1=スキルON。
          // Touch == "1" が自チーム（Team_menu）、それ以外は Menu[42]（他チーム/作成中）
          if (B(equals(this.Mouse_touch, "Turn on team skill"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            if (B(equals(this.Touch, "1"))) {
              if (B(equals(mod(G.Team_menu, 2), "0"))) {
                G.Team_menu = "2";
              } else {
                G.Team_menu = "3";
              }
            } else {
              if (B(equals(mod(G.Menu.item(42), 2), "0"))) {
                G.Menu.replace(42, "2");
              } else {
                G.Menu.replace(42, "3");
              }
            }
          }
          if (B(equals(this.Mouse_touch, "Turn off team skill"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            if (B(equals(this.Touch, "1"))) {
              if (B(equals(mod(G.Team_menu, 2), "0"))) {
                G.Team_menu = "0";
              } else {
                G.Team_menu = "1";
              }
            } else {
              if (B(equals(mod(G.Menu.item(42), 2), "0"))) {
                G.Menu.replace(42, "0");
              } else {
                G.Menu.replace(42, "1");
              }
            }
          }
          if (B(equals(this.Mouse_touch, "Change team type"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            if (B(equals(this.Touch, "1"))) {
              if (B((compare(G.Team_menu, "2") < 0))) {
                if (B(equals(mod(G.Team_menu, 2), "0"))) {
                  G.Team_menu = "1";
                } else {
                  G.Team_menu = "0";
                }
              } else {
                if (B(equals(mod(G.Team_menu, 2), "0"))) {
                  G.Team_menu = "3";
                } else {
                  G.Team_menu = "2";
                }
              }
            } else {
              if (B((compare(G.Menu.item(42), "2") < 0))) {
                if (B(equals(mod(G.Menu.item(42), 2), "0"))) {
                  G.Menu.replace(42, "1");
                } else {
                  G.Menu.replace(42, "0");
                }
              } else {
                if (B(equals(mod(G.Menu.item(42), 2), "0"))) {
                  G.Menu.replace(42, "3");
                } else {
                  G.Menu.replace(42, "2");
                }
              }
            }
          }
          if (B((B(equals(this.Mouse_touch, "About team")) || B(equals(this.Mouse_touch, "Change color"))))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.Menu.replace(40, this.Touch);
          }
          if (B(equals(this.Mouse_touch, "Back team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.Menu.replace(40, "0");
          }
          if (B(equals(this.Mouse_touch, "Make team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.Team_color = G.Menu.item(40);
            G.Team_menu = G.Menu.item(42);
            G.Menu.replace(40, "0");
            G.Menu.replace(43, "3600");
          }
          if (B((B(equals(this.Mouse_touch, "Join team")) || B(equals(this.Mouse_touch, "Confirm invitation"))))) {
            if (B(equals(this.Mouse_touch, "Join team"))) {
              this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            } else {
              this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            }
            G.Team_ID = G.CLOUD.item((N(this.Touch) + N(11)));
            G.Team_color = G.CLOUD.item((N(this.Touch) + N(27)));
            G.Menu.replace(40, "0");
            G.Menu.replace(112, "0");
          }
          if (B(equals(this.Mouse_touch, "Send invitation"))) {
            this.rt.soundPlay("f0a0b778ba0ef03014e0ce52261a07dc.wav");
            G.Menu.replace(111, G.Menu.item(19));
          }
          if (B(equals(this.Mouse_touch, "Ignore invitation"))) {
            this.rt.soundPlay("40c2a4b5d07ecc629244b8afe87005ba.wav");
            G.Ignored_invitation.add(G.Menu.item(112));
            G.Menu.replace(112, "0");
          }
          if (B(equals(this.Mouse_touch, "Leave team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.Team_ID = G.ID;
            G.Team_color = "0";
            G.Menu.replace(40, "0");
          }
          // 作成開始: チーム一覧（5 件組）のリーダー行から各チームのカラー
          // （相手レコード field 27）を Temp1_2 に印し、空いている最初のカラーを Menu[40] へ
          if (B(equals(this.Mouse_touch, "New team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            this.Temp1_2.deleteAll();
            for (let i = 0; i < 8; i++) {
              this.Temp1_2.add("0");
              if (!this.rt.warpActive) yield;
            }
            this.a = "1";
            for (let i = 0; i < 5; i++) {
              if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                this.Temp1_2.replace(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum((N(G.Team.item(this.a)) - N(20000))))) + N(27))), "1");
              }
              this.a = N(this.a) + N(5);
              if (!this.rt.warpActive) yield;
            }
            G.Menu.replace(40, this.Temp1_2.itemNum("0"));
          }
          if (B(equals(this.Mouse_touch, "Red team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.TEAMMODE_2.replace(6, "1");
          }
          if (B(equals(this.Mouse_touch, "Blue team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            G.TEAMMODE_2.replace(6, "2");
          }
          if (B(equals(this.Mouse_touch, "Report player"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            G.Menu.replace(85, G.Menu.item(16));
          }
          // ブロック切替: Menu[85] が "0000" なら対象（Menu[16]）を入れ、他は "0000" に戻す
          if (B(equals(this.Mouse_touch, "Player block"))) {
            this.rt.soundPlay("6f86ee4eddbd170e23d3fe4280bd6cd8.wav");
            if (B(equals(G.Menu.item(85), "0000"))) {
              G.Menu.replace(85, G.Menu.item(16));
            } else {
              G.Menu.replace(85, "0000");
            }
          }
        }
      }
      if (B(equals(Math.round(N(G.Menu.item(20))), "160"))) {
        if (B((B(this.rt.mouse.down) && B((!B(equals(G.Menu.item(33), ""))))))) {
          G.Menu.replace(28, (N(G.Menu.item(34)) + N((N((N(this.rt.mouse.y) - N(G.Menu.item(33)))) * N(4)))));
        } else {
          G.Menu.replace(33, "");
        }
      }
  }

  // procedure: "CSM menu %s %s %s %s"
  *CSM_menu(num: any, val: any, C_S_M: any, speed: any): ScriptGen {
    // Menu[num] への値操作。type: "S" = 代入、"C" = += val × FPS_temp、
    // それ以外（"M"）= ((val − 現在値) / speed) × FPS_temp だけ接近する。UI の開閉位置の追随が主な用途。
      if (B(equals(C_S_M, "S"))) {
        G.Menu.replace(num, val);
      } else {
        if (B(equals(C_S_M, "C"))) {
          G.Menu.replace(num, (N(G.Menu.item(num)) + N((N(val) * N(G.FPS_temp)))));
        } else {
          G.Menu.replace(num, (N(G.Menu.item(num)) + N((N((N((N(val) - N(G.Menu.item(num)))) / N(speed))) * N(G.FPS_temp)))));
        }
      }
  }

  // procedure: "Draw UI %s %s %s"
  *Draw_UI(UI_name: any, menu: any, always_menu: any): ScriptGen {
      // 全画面メニュー UI の描画と当たり判定。menu はパネル上端の Y 座標で、
      // round(menu) == always_menu のときは「閉じている」として何もしない。
      // 描画しながらマウス位置で Mouse_touch / Touch を決めるのが仕事で、
      // 実際の動作（購入・切替など）は Button 手順が Mouse_touch を読んで行う。
      // 面の種類: Chat / What's new / Shop（Menu[19] で
      //   1=武器店 2=サブ武器店 3=キャラ選択 4=ペット店 5=ロッカー 6=呪い店、
      //   4 文字ならプレイヤープロフィール）/ Team / Computer /
      //   Map pointer / Turret map pointer / Cheat stopper。
      if (B((!B(equals(Math.round(N(menu)), always_menu))))) {
        const my = N(menu); // パネル上端 Y（数値）
        // 半透明パネル地（Team / Computer / Map pointer 共通、色だけ違う）
        const panelFill = function*(color: any): ScriptGen {
          this.gotoXY(-215, (my - 30));
          this.setPenColor(color);
          this.setPenSize(31);
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 5);
          for (let i = 0; i < 4; i++) {
            this.changeXBy(430);
            this.changeYBy(-30);
            this.changeXBy(-430);
            this.changeYBy(-30);
            if (!this.rt.warpActive) yield;
          }
          this.changeXBy(430);
          this.changeYBy(-30);
          this.changeXBy(-430);
          this.penUp();
        }.bind(this);
        // パネルの灰色枠
        const panelBorder = () => {
          this.gotoXY(-220, menu);
          this.setPenColor("#676767");
          this.setPenSize(30);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-320);
          this.changeXBy(-440);
          this.changeYBy(320);
          this.penUp();
        };
        // 武器/ペットのスロット枠は 17.1 で手順 Draw_item_box へ切り出された。

        if (B(equals(UI_name, "Chat"))) {
          // Chat だけはパネルに触れたときだけ UI 扱い（他は開いていれば常に UI）
          if (B((B((compare((my - 12), this.rt.mouse.x) < 0)) && B((B((compare("-4", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "172") < 0))))))) {
            this.Mouse_touch = "UI";
          }
        } else {
          this.Mouse_touch = "UI";
          G.Mouse_camera_lock = "1";
          G.Menu.replace(61, "0");
        }
        this.pointInDirection(90);
        if (B(equals(UI_name, "Chat"))) {
          // 定型文チャットの吹き出しパネル。Menu[63] がカテゴリ
          // （"-"=カテゴリ選択、0=呼びかけ、1=返事、2=チーム、3=エモート）
          this.gotoXY(menu, 160);
          this.setPenColor("#272727");
          this.setPenSize(25);
          this.penDown();
          this.changeXBy(140);
          this.changeYBy(-150);
          this.changeXBy(-140);
          this.changeYBy(150);
          for (let i = 0; i < 7; i++) {
            this.changeYBy(-20);
            this.changeXBy(140);
            this.changeXBy(-140);
            if (!this.rt.warpActive) yield;
          }
          this.penUp();
          this.setPenSize(20);
          this.gotoXY((my + 5), 136);
          if (B(equals(G.Menu.item(63), "-"))) {
            this.b = (S("Chat menu") + S(G.Language));
            this.c = "4";
          }
          if (B(equals(G.Menu.item(63), "0"))) {
            this.b = (S("Chat 呼びかけ") + S(G.Language));
            this.c = "6";
          }
          if (B(equals(G.Menu.item(63), "1"))) {
            this.b = (S("Chat 返事") + S(G.Language));
            this.c = "5";
          }
          if (B(equals(G.Menu.item(63), "2"))) {
            this.b = (S("Chat チーム") + S(G.Language));
            this.c = "6";
          }
          if (B(equals(G.Menu.item(63), "3"))) {
            this.b = (S("Chat エモート") + S(G.Language));
            this.c = "5";
          }
          this.a = "0";
          const rows = Math.max(0, Math.floor(N(this.c)));
          for (let r = 0; r < rows; r++) {
            this.a = N(this.a) + N(1);
            if (B((B((B((compare("-10", (N(this.rt.mouse.x) - N(this.x))) < 0)) && B((compare((N(this.rt.mouse.x) - N(this.x)), "90") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "10") < 0))))) {
              this.Touch = this.a;
              if (B(equals(G.Menu.item(63), "-"))) {
                this.Mouse_touch = "Chat menu";
              } else {
                this.Mouse_touch = "Chat button";
              }
            }
            // Quick chat に登録済みの行は黄色
            if (B(this.Quick_chat.contains((S(G.Menu.item(63)) + S(this.a))))) {
              this.setPenColor("#fdffb0");
            } else {
              this.setPenColor("#ffffff");
            }
            this.penDown();
            this.changeXBy(80);
            this.penUp();
            this.changeXBy(-80);
            this.changeYBy(-24);
            if (!this.rt.warpActive) yield;
          }
          yield* this.Stamp(menu, "160", "100", this.b);
          this.gotoXY((my - 6), 158);
          this.setEffect("BRIGHTNESS", 100);
          yield* this.Draw_text("Chat", "80", "L", this.x);
          this.setEffect("BRIGHTNESS", 0);
        }
        if (B((B(equals(UI_name, "Shop")) || B(equals(UI_name, "What's new"))))) {
          // 共通枠: ヘッダー帯＋本体＋罫線
          this.gotoXY(-220, menu);
          this.setPenColor("#333333");
          this.setPenSize(31);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-23);
          this.changeXBy(-440);
          this.changeYBy(23);
          this.penUp();
          this.gotoXY(-220, (my - 60));
          this.setPenColor("#5a5a5a");
          this.setPenSize(31);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-260);
          this.changeXBy(-440);
          this.changeYBy(260);
          for (let i = 0; i < 8; i++) {
            this.changeYBy(-30);
            this.changeXBy(440);
            this.changeXBy(-440);
            if (!this.rt.warpActive) yield;
          }
          this.penUp();
          this.gotoXY(-225, (my - 12));
          this.setEffect("BRIGHTNESS", 100);
          if (B(equals(UI_name, "What's new"))) {
            if (B(equals(G.Menu.item(50), "0"))) {
              // ニュース面: タイトルと Mobile 切替ボタン
              if (B(equals(G.Festival, "0"))) {
                yield* this.Draw_text("What's new", "120", "L", "-225");
              } else {
                yield* this.Draw_text("Festival!", "120", "L", "-225");
              }
              if (B((B((B((compare("56", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "228") < 0)))) && B((B((compare("128", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "153") < 0))))))) {
                this.setPenColor("#9a9a9a");
                this.Mouse_touch = "Mobile on/off";
              } else {
                this.setPenColor("#676767");
              }
              this.setPenSize(18);
              this.gotoXY(65, (my - 24));
              this.penDown();
              this.changeXBy(155);
              this.changeYBy(7);
              this.changeXBy(-155);
              this.changeYBy(-7);
              this.penUp();
              this.changeYBy(3);
              if (B(equals(G.Mobile, "0"))) {
                yield* this.Draw_text_image("Mobile: OFF", "80", "L", "65", "UI label / Mobile: OFF", 62.800000000000004, 124.80000000000001, 32, 5.6000000000000005, 11);
              } else {
                yield* this.Draw_text_image("Mobile: ON", "80", "L", "65", "UI label / Mobile: ON", 56.800000000000004, 113.60000000000001, 40, 6.4, 10);
              }
            }
            if (B(equals(G.Menu.item(50), "1"))) {
              yield* this.Draw_text("Choose starter", "120", "L", "-225");
            }
            if (B(equals(G.Festival, "0"))) {
              // Next ボタン（Festival 中は出ない）
              if (B((B((B((compare("150", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "227") < 0)))) && B((B((compare("-167", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-130") < 0))))))) {
                this.setPenColor("#9a9a9a");
                this.Mouse_touch = "First UI next";
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(23);
              this.gotoXY(163, (my - 301));
              this.penDown();
              this.changeXBy(53);
              this.changeYBy(-15);
              this.changeXBy(-53);
              this.changeYBy(15);
              this.penUp();
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(-7, (my - 60));
              this.penDown();
              this.changeYBy(-260);
              this.penUp();
              this.gotoXY(189, (my - 309));
              yield* this.Draw_text_image("Next", "88", "C", "189", "UI label / Next", 28.16, 56.32, 20, 5.28, 4);
            }
            if (B(equals(G.Menu.item(50), "0"))) {
              this.setEffect("BRIGHTNESS", 0);
              if (B(equals(G.Festival, "0"))) {
                yield* this.Stamp("0", (my - 160), "100", "What's new");
              } else {
                yield* this.Stamp("0", (my - 160), "100", "What's festival");
              }
            }
            if (B(equals(G.Menu.item(50), "1"))) {
              // 初期武器の選択: Starter を Main 列 / Sub 列の 2 列に並べる。
              // Starter の末尾2件が選択中スロット（[len-1]=Main、[len]=Sub）
              this.gotoXY(-225, (my - 66));
              yield* this.Draw_text("Main", "120", "L", "-225");
              this.changeXBy(229);
              yield* this.Draw_text("Sub", "120", "L", "4");
              this.a = "0";
              this.b = "0";
              this.c = "60";
              const starterRows = Math.max(0, Math.floor(N((N(this.Starter.length) - N(3)))));
              for (let r = 0; r < starterRows; r++) {
                this.a = N(this.a) + N(1);
                this.gotoXY((N(this.b) - N(222)), this.c);
                if (B((B(equals(this.Starter.item((N(this.Starter.length) - N(1))), this.a)) || B(equals(this.Starter.item("last"), this.a))))) {
                  this.setPenColor("#ff0000");
                } else {
                  this.setPenColor("#000000");
                }
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Draw_item_box(this.Starter.item(this.a));
                this.changeXBy(40);
                // テキスト地色: 列の上側（メイン武器側）は黒、それ以外は暗緑
                if (B((B((B(equals(this.b, "0")) && B((compare(this.a, "4") < 0)))) || B((B(equals(this.b, "229")) && B((compare(this.a, (N(this.Starter.itemNum("")) + N(4))) < 0))))))) {
                  this.setPenColor("#000000");
                } else {
                  this.setPenColor("#3f4200");
                }
                this.setPenSize(27);
                this.setPenParam(S("transparency"), 100);
                this.penDown();
                this.setPenParam(S("transparency"), 10);
                this.changeXBy(134);
                this.penUp();
                if (B((B((B((compare((N(this.b) - N(226)), this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, (N(this.b) - N(18))) < 0)))) && B((compare(mathop("abs", (N(this.y) - N(this.rt.mouse.y))), "20") < 0))))) {
                  this.Mouse_touch = "First UI weapon";
                  this.Touch = this.a;
                }
                this.changeXBy(-142);
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text(G.English_weapon_name.item(G.Weapon_name.itemNum(this.Starter.item(this.a))), "60", "L", this.x);
                this.c = N(this.c) + N(-48);
                if (B(equals(this.Starter.item((N(this.a) + N(1))), ""))) {
                  // "" 区切りで次の列へ
                  this.a = N(this.a) + N(1);
                  this.b = N(this.b) + N(229);
                  this.c = "60";
                }
                if (!this.rt.warpActive) yield;
              }
              if (B((B((compare(this.Starter.item((N(this.Starter.length) - N(1))), "4") < 0)) && B((compare(this.Starter.item("last"), (N(this.Starter.itemNum("")) + N(4))) < 0))))) {
                this.gotoXY(45, -140);
                yield* this.Draw_text("Starter buff`Money: 8", "60", "L", "45");
              }
              this.setEffect("BRIGHTNESS", 0);
            }
          } else {
            // Shop 面: Menu[19] でタイトルが変わる
            if (B(equals(G.Menu.item(19), "1"))) {
              yield* this.Draw_text("Weapon shop", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "2"))) {
              yield* this.Draw_text("Sub weapon shop", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "3"))) {
              yield* this.Draw_text("Character select", "120", "L", "-225");
              // 右上の "?"（キャラ説明オーバーレイの入口）
              this.gotoXY(215, (my - 20));
              if (B((compare(this.distanceToMouse(), "15") < 0))) {
                this.Mouse_touch = "Character info start";
                this.setPenColor("#8e8e8e");
              } else {
                this.setPenColor("#676767");
              }
              this.setPenSize(30);
              this.penDown();
              this.penUp();
              this.changeXBy(-7);
              yield* this.Draw_text("?", "100", "L", "210");
            }
            if (B(equals(G.Menu.item(19), "4"))) {
              yield* this.Draw_text("Pet shop", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "5"))) {
              yield* this.Draw_text("Locker", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "6"))) {
              yield* this.Draw_text("@(#+/,%", "120", "L", "-225");
            }
            if (B(equals(S(G.Menu.item(19)).length, "4"))) {
              // プレイヤープロフィール（Menu[19] が 4 文字のプレイヤー ID）
              // a = 対象レコードの先頭位置（ID_num）
              G.Move_lock = "1";
              this.Mouse_touch = "Close player profile";
              this.a = G.ID_num.item(G.IDs.itemNum(G.Menu.item(19)));
              this.b = G.CLOUD.item((N(this.a) + N(27)));
              if (B(equals(G.CLOUD.item((N(this.a) + N(44))), "1"))) {
                G.Menu.replace(19, "0");
              }
              if (B((!B(equals(this.b, "0"))))) {
                this.setEffect("BRIGHTNESS", 0);
                this.setEffect("COLOR", (N(G.Team_color_2.item(this.b)) * N(2)));
              }
              // 名前の "*" 印: 自分自身でバッジ条件を満たすときだけ付く。
              // ユニーク ID 数 < 4 の分岐は if(false) で無効化されている（原作のまま）
              this.Temp1_2.deleteAll();
              this.c = "0";
              const recs = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
              for (let r = 0; r < recs; r++) {
                this.c = N(this.c) + N(G.Number_of_data);
                this.d = G.CLOUD.item(this.c);
                if (B((!B(equals(this.d, ""))))) {
                  if (B((!B(this.Temp1_2.contains(this.d))))) {
                    this.Temp1_2.add(this.d);
                  }
                }
                if (!this.rt.warpActive) yield;
              }
              this.c = "*";
              if (B((!B(equals(G.ID, G.Menu.item(19)))))) {
                this.c = "";
              }
              if (B(equals(G.Badge, "0"))) {
                this.c = "";
              }
              yield* this.Draw_text((S(G.CLOUD.item((N(this.a) + N((N(G.Number_of_data) - N(1)))))) + S(this.c)), "120", "L", "-225");
              if (B(equals(this.c, "*"))) {
                this.changeYBy(-20);
                yield* this.Draw_text(G.Version_name, "40", "R", "228");
                this.changeYBy(10);
                yield* this.Draw_text((S("#") + S(G.ID)), "40", "R", "228");
              }
              this.setEffect("COLOR", 0);
            }
            this.setEffect("BRIGHTNESS", 0);
            if (B(equals(S(G.Menu.item(19)).length, "4"))) {
              // プロフィール本体: ランクプレート、キャラ体と手、ロードアウト 5 件、
              // 所持率バー、チーム招待ボタン
              this.Mouse_touch = "Close profile";
              if (B(equals(G.CLOUD.item((N(this.a) + N(56))), "1"))) {
                if (B(equals(G.ID, G.Menu.item(19)))) {
                  yield* this.Stamp("215", (my - 2), "33", "Mobile");
                } else {
                  yield* this.Stamp("205", (my - 12), "45", "Mobile");
                }
              }
              yield* this.Stamp("-110", (my - 86), "170", (S("Rank plate") + S(G.CLOUD.item((N(this.a) + N(34))))));
              this.b = G.Character_2.item((N(G.CLOUD.item((N(this.a) + N(14)))) + N(1)));
              // 手は "hand+" コスチュームが存在すればそちら（field24 が素手指定なら通常手）
              this.switchCostume(this.Costume_cache___Pen);
              this.switchCostume((S(this.b) + S(" hand+")));
              if (B((B(equals(this.costumeNumberName("name"), "Pen")) || B(equals(G.CLOUD.item((N(this.a) + N(24))), "0"))))) {
                yield* this.Stamp("-195", (my - 160), "65", (S(this.b) + S(" hand")));
                yield* this.Stamp("-195", (my - 192), "65", (S(this.b) + S(" hand")));
              } else {
                yield* this.Stamp("-195", (my - 160), "65", (S(this.b) + S(" hand+")));
                yield* this.Stamp("-195", (my - 192), "65", (S(this.b) + S(" hand+")));
              }
              if (B(equals(G.CLOUD.item((N(this.a) + N(24))), "1"))) {
                yield* this.Stamp("-206", (my - 176), "65", (S(this.b) + S(" body+")));
              } else {
                yield* this.Stamp("-206", (my - 176), "65", (S(this.b) + S(" body")));
              }
              this.b = "-180";
              this.c = "0";
              this.d = (my - 170);
              for (let r = 0; r < 5; r++) {
                this.gotoXY(this.b, this.d);
                this.setPenColor("#000000");
                yield* this.Draw_item_box(G.Weapon_name.item(G.CLOUD.item((N(this.a) + N((N(36) + N(this.c)))))));
                this.b = N(this.b) + N(45);
                this.c = N(this.c) + N(1);
                if (!this.rt.warpActive) yield;
              }
              this.setEffect("BRIGHTNESS", 100);
              this.gotoXY(23, (my - 73));
              yield* this.Draw_text((S("Max kill:`") + S(G.CLOUD.item((N(this.a) + N(35))))), "100", "L", "23");
              this.gotoXY(-220, (my - 140));
              yield* this.Draw_text("Loadout", "105", "L", "-220");
              // 所持率の分母: Shop_menu のうち実在する武器名の件数
              this.b = "0";
              this.c = "0";
              const shopLen = Math.max(0, Math.floor(N(G.Shop_menu.length)));
              for (let r = 0; r < shopLen; r++) {
                this.b = N(this.b) + N(1);
                if (B((B((!B(equals(G.Shop_menu.item(this.b), "")))) && B(G.Weapon_name.contains(G.Shop_menu.item(this.b)))))) {
                  this.c = N(this.c) + N(1);
                }
                if (!this.rt.warpActive) yield;
              }
              this.gotoXY(-220, (my - 220));
              yield* this.Draw_text((S("Weapons (") + S((S(G.CLOUD.item((N(this.a) + N(41)))) + S((S("/") + S((S(this.c) + S(")")))))))), "105", "L", "-220");
              this.gotoXY(-207, (my - 247));
              this.setPenColor("#333333");
              this.setPenSize(25);
              this.penDown();
              this.changeXBy(414);
              this.penUp();
              this.changeXBy(-414);
              this.setPenColor("#ff0000");
              this.penDown();
              this.changeXBy((N(414) / N((N(this.c) / N(G.CLOUD.item((N(this.a) + N(41))))))));
              this.penUp();
              this.gotoXY(-220, (my - 286));
              yield* this.Draw_text((S("Characters (") + S((S((N(G.CLOUD.item((N(this.a) + N(42)))) / N(2))) + S((S("/") + S((S((N(G.Character_tree.length) / N(10))) + S(")")))))))), "105", "L", "-220");
              this.gotoXY(-207, (my - 313));
              this.setPenColor("#333333");
              this.setPenSize(25);
              this.penDown();
              this.changeXBy(414);
              this.penUp();
              this.changeXBy(-414);
              this.setPenColor("#e6a800");
              this.penDown();
              this.changeXBy((N(414) / N((N((N(G.Character_tree.length) / N(5))) / N(G.CLOUD.item((N(this.a) + N(42))))))));
              this.penUp();
              // 招待ボタン: 相手が自チームに居らず、自分がチーム持ちのときだけ。
              // c は自チームの人数（見出しの後 5 枠の非空数）
              if (B((!B(G.Team.contains((S("2") + S(G.CLOUD.item((N(this.a) + N(11)))))))))) {
                if (B(G.Team.contains((S("2") + S(G.ID))))) {
                  this.b = G.Team.itemNum((S("2") + S(G.ID)));
                  this.c = "0";
                  for (let r = 0; r < 5; r++) {
                    this.b = N(this.b) + N(1);
                    if (B((!B(equals(G.Team.item(this.b), ""))))) {
                      this.c = N(this.c) + N(1);
                    }
                    if (!this.rt.warpActive) yield;
                  }
                  if (B((B((!B(equals(G.Menu.item(111), "0000")))) || B((compare("4", this.c) < 0))))) {
                    this.setPenColor("#350000");
                  } else {
                    if (B((B((B((compare("35", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "210") < 0)))) && B((B((compare("-65", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-45") < 0))))))) {
                      this.Mouse_touch = "Send invitation";
                      this.setPenColor("#158000");
                    } else {
                      this.setPenColor("#083500");
                    }
                  }
                  this.setPenSize(22);
                  this.gotoXY(45, (my - 215));
                  this.penDown();
                  this.changeXBy(155);
                  this.penUp();
                  this.changeXBy(-155);
                  if (B((compare("4", this.c) < 0))) {
                    yield* this.Draw_text_image("Team is full", "85", "L", "45", "UI label / Team is full", 69.27499999999999, 136, 12, 3.4, 12);
                  } else {
                    if (B(equals(G.Menu.item(111), "0000"))) {
                      yield* this.Draw_text_image("Team request", "85", "L", "45", "UI label / Team request", 78.625, 156.4, 20, 5.1, 12);
                    } else {
                      yield* this.Draw_text_image("Sending...", "85", "L", "45", "UI label / Sending...", 56.525, 110.5, 82, 2.55, 10);
                    }
                  }
                }
              }
              this.setEffect("BRIGHTNESS", 0);
              if (B(equals(this.a, ""))) {
                G.Menu.replace(19, "0");
              }
            }
            if (B(equals(G.Menu.item(19), "4"))) {
              // ペット店: Temp1 = 選択中ペットの Pet_data オフセット（ページ×10）
              // Pet_data の並び: [+1]=名前 [+2]=価格 [+3]=所持 [+5]=最大HP [+6]=現在HP
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(-220, (my - 160));
              this.penDown();
              this.changeXBy(440);
              this.penUp();
              this.Temp1 = (N(G.Menu.item(25)) * N(10));
              this.switchCostume(this.Costume_cache___Pen);
              this.switchCostume((S("~") + S(G.Pet_data.item((N(this.Temp1) + N(1))))));
              if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                yield* this.Stamp("-175", (my - 100), "200", (S(this.costumeNumberName("name")) + S("*")));
              } else {
                yield* this.Stamp("-175", (my - 100), "200", this.costumeNumberName("name"));
              }
              yield* this.Stamp("0", (my - 160), "100", (S("*") + S(G.Pet_data.item((N(this.Temp1) + N(1))))));
              this.setPenColor("#333333");
              this.setPenSize(25);
              this.gotoXY(-210, (my - 207));
              this.penDown();
              this.changeXBy(420);
              this.penUp();
              this.changeXBy(-420);
              this.setPenColor("#9a9a9a");
              this.setPenSize(15);
              this.penDown();
              this.changeXBy(420);
              this.penUp();
              this.changeXBy(-420);
              this.setPenColor("#ff00dc");
              this.penDown();
              this.changeXBy((N(420) / N((N(G.Pet_data.item((N(this.Temp1) + N(5)))) / N(G.Pet_data.item((N(this.Temp1) + N(6))))))));
              this.penUp();
              // 購入/設定ボタンは HP が満タンのときだけ有効（原作の条件のまま）
              if (B(equals(G.Pet_data.item((N(this.Temp1) + N(5))), G.Pet_data.item((N(this.Temp1) + N(6)))))) {
                if (B((B((B((compare("-223", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-130") < 0)))) && B((B((compare("-109", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-66") < 0))))))) {
                  if (B(equals(G.Pet_data.item((N(this.Temp1) + N(3))), "0"))) {
                    if (B((compare((N(G.Pet_data.item((N(this.Temp1) + N(2)))) - N(1)), G.Money) < 0))) {
                      this.Mouse_touch = "Pet buy";
                    }
                  } else {
                    if (B(equals(G.Menu.item(25), G.Select_pet))) {
                      this.Mouse_touch = "Pet remove";
                    } else {
                      this.Mouse_touch = "Pet set";
                    }
                  }
                  this.Touch = G.Pet_data.item((N(this.Temp1) + N(2)));
                  this.setPenColor("#9a9a9a");
                } else {
                  this.setPenColor("#333333");
                }
              } else {
                this.setPenColor("#4e4b00");
              }
              this.setPenSize(28);
              this.gotoXY(-209, (my - 240));
              this.penDown();
              this.changeXBy(65);
              this.changeYBy(-15);
              this.changeXBy(-65);
              this.changeYBy(15);
              this.penUp();
              // ページ送り矢印（右）
              this.gotoXY(196, (my - 317));
              if (B((B((B((compare("185", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "227") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(157))), "11") < 0))))) {
                this.Mouse_touch = "Pet page right";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(22);
              this.penDown();
              this.changeXBy(20);
              this.penUp();
              this.changeXBy(-13);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(5);
              this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
              this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
              this.changeYBy(5);
              this.changeXBy(4.5);
              this.penUp();
              // ページ送り矢印（左）
              this.gotoXY(-216, (my - 317));
              if (B((B((B((compare("-227", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-185") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(157))), "11") < 0))))) {
                this.Mouse_touch = "Pet page left";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(22);
              this.penDown();
              this.changeXBy(20);
              this.penUp();
              this.changeXBy(-6);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(5);
              this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
              this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
              this.changeYBy(5);
              this.changeXBy(-4.5);
              this.penUp();
              // ページドット: Menu[88] 件。ホバー中のドットには吹き出しとペット名
              this.setPenSize(10);
              this.a = "0";
              this.b = "-99999";
              this.gotoXY((N((N(G.Menu.item(88)) - N(1))) * N(-7)), (my - 317));
              const petPages = Math.max(0, Math.floor(N(G.Menu.item(88))));
              for (let r = 0; r < petPages; r++) {
                if (B((compare(this.distanceToMouse(), "5") < 0))) {
                  this.setPenColor("#ff7fed");
                  this.b = this.x;
                  this.Touch = this.a;
                  this.Mouse_touch = "Pet page button";
                } else {
                  this.setPenColor("#9a9a9a");
                }
                if (B(equals(G.Menu.item(25), this.a))) {
                  this.setPenColor("#ff00dc");
                }
                this.penDown();
                this.penUp();
                this.changeXBy(14);
                this.a = N(this.a) + N(1);
                if (B((!B(equals(G.Menu.item(89), "0"))))) {
                  if (B(equals(this.a, (N(G.Menu.item(88)) - N(1))))) {
                    this.a = G.Menu.item(89);
                  }
                }
                if (!this.rt.warpActive) yield;
              }
              if (B((compare("-99999", this.b) < 0))) {
                this.setX(this.b);
                this.changeYBy(10);
                this.setPenColor("#353535");
                this.setPenSize(8);
                this.penDown();
                this.gotoXY((N(this.x) + N(5)), (N(this.y) + N(7)));
                this.gotoXY((N(this.x) - N(5)), (N(this.y) - N(7)));
                this.gotoXY((N(this.x) - N(5)), (N(this.y) + N(7)));
                this.changeXBy(25);
                this.changeYBy(25);
                this.changeXBy(-40);
                this.changeYBy(-25);
                this.changeXBy(20);
                for (let i = 0; i < 3; i++) {
                  this.changeYBy(7);
                  this.changeXBy(19);
                  this.changeXBy(-38);
                  this.changeXBy(19);
                  if (!this.rt.warpActive) yield;
                }
                this.penUp();
                this.changeYBy(-9);
                yield* this.Stamp(this.x, this.y, "70", (S("~") + S(G.Pet_data.item((N((N(this.Touch) * N(10))) + N(1))))));
              }
              this.setEffect("BRIGHTNESS", 100);
              this.gotoXY(-220, (my - 180));
              yield* this.Draw_text(G.Pet_data.item((N(this.Temp1) + N(4))), "110", "L", "-220");
              this.gotoXY(-210, (my - 207));
              yield* this.Draw_text((S(G.Pet_data.item((N(this.Temp1) + N(6)))) + S((S("/") + S(G.Pet_data.item((N(this.Temp1) + N(5))))))), "85", "L", "-220");
              this.gotoXY(230, (my - 260));
              yield* this.Draw_text((S("Money: ") + S(G.Money)), "70", "R", "230");
              if (B((B((compare(G.Money, G.Pet_data.item((N(this.Temp1) + N(2)))) < 0)) && B(equals(G.Pet_data.item((N(this.Temp1) + N(3))), "0"))))) {
                this.setEffect("BRIGHTNESS", 0);
              }
              this.gotoXY(-177, (my - 248));
              if (B(equals(G.Pet_data.item((N(this.Temp1) + N(3))), "0"))) {
                yield* this.Draw_text("Buy", "115", "C", "-177");
              } else {
                if (B(equals(G.Menu.item(25), G.Select_pet))) {
                  yield* this.Draw_text("Remove", "75", "C", "-177");
                } else {
                  yield* this.Draw_text("Set", "115", "C", "-177");
                }
              }
              this.gotoXY(-123, (my - 248));
              yield* this.Draw_text((S("Cost: ") + S(G.Pet_data.item((N(this.Temp1) + N(2))))), "100", "L", "-123");
              this.setEffect("BRIGHTNESS", 0);
            }
            if (B(equals(G.Menu.item(19), "5"))) {
              // ロッカー: 装備中 5 スロット（Inventory_2、stride 6）、
              // 所持武器 2 行（Menu[26]/[27] が各行のスクロール量）、
              // モードタブ 3 つ。表示しながら Inventory_mode へ現在値を同期する
              this.setPenColor("#9a9a9a");
              this.setPenSize(35);
              this.gotoXY(-216, (my - 215));
              this.penDown();
              this.changeXBy(432);
              this.penUp();
              this.changeYBy(-80);
              this.changeXBy(-432);
              this.penDown();
              this.changeXBy(432);
              this.penUp();
              this.a = "1";
              this.b = "-216";
              this.c = (my - 115);
              this.Temp1_2.deleteAll();
              for (let r = 0; r < 5; r++) {
                this.gotoXY(this.b, this.c);
                this.setPenColor("#000000");
                this.d = G.Inventory_2.item(this.a);
                this.Temp1_2.add(this.d);
                yield* this.Draw_item_box(this.d);
                if (B((compare(this.distanceToMouse(), "17") < 0))) {
                  this.Mouse_touch = "Inventory weapon";
                  this.Touch = this.a;
                }
                this.b = N(this.b) + N(45);
                this.a = N(this.a) + N(6);
                if (!this.rt.warpActive) yield;
              }
              // 所持武器 行1（先頭 Menu[25] 件）
              this.a = "0";
              this.b = "-180";
              this.c = (my - 215);
              const row1 = Math.max(0, Math.floor(N(G.Menu.item(25))));
              for (let r = 0; r < row1; r++) {
                this.a = N(this.a) + N(1);
                this.d = G.Got_weapon.item(this.a);
                if (B((!B(this.Temp1_2.contains(this.d))))) {
                  if (B((!B(equals(this.d, this.Drag_x))))) {
                    if (B((compare(mathop("abs", (N(this.b) - N(G.Menu.item(26)))), "215") < 0))) {
                      yield* this.Stamp((N(this.b) - N(G.Menu.item(26))), this.c, "77", (S("@") + S(this.d)));
                      if (B((compare(this.distanceToMouse(), "17") < 0))) {
                        this.Mouse_touch = "Got weapon";
                        this.Touch = this.a;
                      }
                    }
                    this.b = N(this.b) + N(35);
                  }
                }
                if (!this.rt.warpActive) yield;
              }
              // 所持武器 行2（残り）
              this.c = N(this.c) + N(-80);
              this.b = "-180";
              const row2 = Math.max(0, Math.floor(N((N(G.Got_weapon.length) - N(this.a)))));
              for (let r = 0; r < row2; r++) {
                this.a = N(this.a) + N(1);
                this.d = G.Got_weapon.item(this.a);
                if (B((!B(this.Temp1_2.contains(this.d))))) {
                  if (B((!B(equals(this.d, this.Drag_x))))) {
                    if (B((compare(mathop("abs", (N(this.b) - N(G.Menu.item(27)))), "215") < 0))) {
                      yield* this.Stamp((N(this.b) - N(G.Menu.item(27))), this.c, "77", (S("@") + S(this.d)));
                      if (B((compare(this.distanceToMouse(), "17") < 0))) {
                        this.Mouse_touch = "Got weapon";
                        this.Touch = this.a;
                      }
                    }
                    this.b = N(this.b) + N(35);
                  }
                }
                if (!this.rt.warpActive) yield;
              }
              // 行スクロールの矢印 4 つ（camera1 = 行1、camera2 = 行2）
              this.setPenColor("#5a5a5a");
              this.setPenSize(35);
              this.gotoXY(-218, (my - 195));
              this.penDown();
              this.changeYBy(-120);
              this.penUp();
              this.changeXBy(436);
              this.changeYBy(120);
              this.penDown();
              this.changeYBy(-120);
              this.penUp();
              const lockerArrow = (x: any, dy: any, touch: any, mirror: boolean) => {
                this.gotoXY(x, (my - dy));
                const inX = mirror
                  ? (B((compare(mathop("abs", (N(this.rt.mouse.x) - N(215))), "9") < 0)))
                  : (B((compare(mathop("abs", (N(this.rt.mouse.x) + N(215))), "9") < 0)));
                const yLo = dy === 221 ? "-70" : "-150";
                const yHi = dy === 221 ? "-40" : "-120";
                if (B((B(inX) && B((B((compare(yLo, this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, yHi) < 0))))))) {
                  this.Mouse_touch = touch;
                  this.setPenColor("#9a9a9a");
                } else {
                  this.setPenColor("#333333");
                }
                this.setPenSize(18);
                this.penDown();
                this.changeYBy(12);
                this.penUp();
                this.changeXBy(mirror ? -3 : 3);
                this.changeYBy(-6);
                this.setPenColor("#ffffff");
                this.setPenSize(4);
                this.penDown();
                this.changeYBy(4);
                if (mirror) {
                  this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
                  this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
                  this.changeYBy(4);
                  this.changeXBy(3.5);
                } else {
                  this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
                  this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
                  this.changeYBy(4);
                  this.changeXBy(-3.5);
                }
                this.penUp();
              };
              lockerArrow(-215, 221, "Locker camera1 left", false);
              lockerArrow(215, 221, "Locker camera1 right", true);
              lockerArrow(-215, 301, "Locker camera2 left", false);
              lockerArrow(215, 301, "Locker camera2 right", true);
              // Inventory_mode 同期: [現在モード+1] = キャラ番号、[+4] = スキン、
              // その後 Inventory_2 の 30 項目をモード別領域へコピー
              this.Inventory_mode.replace((N(this.Inventory_mode.item(1)) + N(1)), (N(G.Character) / N(15)));
              this.Inventory_mode.replace((N(this.Inventory_mode.item(1)) + N(4)), G.Special_skin);
              this.a = (N(7) + N((N((N(this.Inventory_mode.item(1)) - N(1))) * N(30))));
              this.b = "0";
              for (let i = 0; i < 30; i++) {
                this.a = N(this.a) + N(1);
                this.b = N(this.b) + N(1);
                this.Inventory_mode.replace(this.a, G.Inventory_2.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              // モードタブ（選択中は赤）とキャラプレビュー
              this.gotoXY(35, (my - 70));
              this.a = "0";
              for (let r = 0; r < 3; r++) {
                this.a = N(this.a) + N(1);
                if (B(equals(this.Inventory_mode.item(1), this.a))) {
                  this.setPenColor("#ff0000");
                } else {
                  this.setPenColor("#000000");
                }
                this.setPenSize(35);
                this.setPenParam(S("transparency"), 100);
                this.penDown();
                this.setPenParam(S("transparency"), 50);
                this.changeXBy(160);
                this.penUp();
                this.changeXBy(-160);
                this.setPenColor("#8e8e8e");
                this.setPenSize(25);
                if (B((B((B((compare("23", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "207") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "17") < 0))))) {
                  this.Mouse_touch = (S("Inventory mode") + S(this.a));
                }
                this.penDown();
                this.changeXBy(160);
                this.penUp();
                this.changeXBy(-160);
                if (B((!B(equals(this.Inventory_mode.item((N(this.a) + N(1))), ""))))) {
                  this.c = this.x;
                  this.d = this.y;
                  this.setEffect("BRIGHTNESS", 0);
                  this.b = G.Character_2.item((N((N(this.Inventory_mode.item((N(this.a) + N(1)))) * N(15))) + N(1)));
                  this.pointInDirection(90);
                  if (B(equals(this.Inventory_mode.item((N(this.a) + N(4))), "1"))) {
                    yield* this.Stamp((N(this.x) + N(110)), this.y, "55", (S(this.b) + S(" body+")));
                    this.switchCostume((S(this.b) + S(" hand+")));
                    if (B(S(this.costumeNumberName("name")).toLowerCase().includes(S("+").toLowerCase()))) {
                      this.b = (S(this.b) + S(" hand+"));
                    } else {
                      this.b = (S(this.b) + S(" hand"));
                    }
                  } else {
                    yield* this.Stamp((N(this.x) + N(110)), this.y, "55", (S(this.b) + S(" body")));
                    this.b = (S(this.b) + S(" hand"));
                  }
                  this.pointInDirection(60);
                  yield* this.Stamp((N(this.x) + N(8)), (N(this.y) + N(14)), "55", this.b);
                  this.pointInDirection(120);
                  yield* this.Stamp(this.x, (N(this.y) - N(28)), "55", this.b);
                  this.gotoXY(this.c, this.d);
                }
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text((S("Mode") + S(this.a)), "100", "L", "35");
                this.changeYBy(-42);
                if (!this.rt.warpActive) yield;
              }
              this.gotoXY(-216, (my - 85));
              this.pointInDirection(90);
              yield* this.Draw_text("Inventory", "115", "L", "-226");
              this.gotoXY(-226, (my - 185));
              yield* this.Draw_text("Main (Drag to set)", "90", "L", "-226");
              this.gotoXY(-226, (my - 265));
              yield* this.Draw_text("Sub", "90", "L", "-226");
              this.setEffect("BRIGHTNESS", 0);
              // ドラッグ中の武器はマウス位置に付いてくる
              yield* this.Stamp(this.rt.mouse.x, this.rt.mouse.y, "77", (S("@") + S(this.Drag_x)));
            }
            if (B((B(equals(G.Menu.item(19), "1")) || B((B(equals(G.Menu.item(19), "2")) || B(equals(G.Menu.item(19), "6"))))))) {
              // ショップの商品リスト: Shop_menu を Menu[27] から "" まで数え、
              // Menu[28] のスクロールで流す。行色は 選択中=赤 / 装備中=水色 /
              // 所持=黄色 / それ以外=黒
              this.a = G.Menu.item(27);
              this.c = "0";
              while (!B(equals(G.Shop_menu.item((N(this.a) + N(1))), ""))) {
                this.a = N(this.a) + N(1);
                this.c = N(this.c) + N(1);
                if (!this.rt.warpActive) yield;
              }
              this.Temp1 = this.c;
              if (B((compare(this.Temp1, "5") < 0))) {
                G.Menu.replace(28, "0");
              } else {
                if (B((!B(equals(this.Mouse_wheel, "0"))))) {
                  G.Menu.replace(32, (N(this.Mouse_wheel) * N(25)));
                }
                yield* this.CSM_menu("28", G.Menu.item(32), "C", "0");
                yield* this.CSM_menu("32", "0", "M", "4");
                if (B((compare("0", G.Menu.item(28)) < 0))) {
                  G.Menu.replace(28, "0");
                }
                this.a = (N(-84) - N((N((N(this.Temp1) - N(6))) * N(48))));
                if (B((compare(G.Menu.item(28), this.a) < 0))) {
                  G.Menu.replace(28, this.a);
                }
              }
              this.a = "102";
              this.b = G.Menu.item(27);
              const shopRows = Math.max(0, Math.floor(N(this.c)));
              for (let r = 0; r < shopRows; r++) {
                this.a = N(this.a) + N(-48);
                this.b = N(this.b) + N(1);
                this.c = (N(this.a) - N(G.Menu.item(28)));
                if (B((B((compare("-148", this.c) < 0)) && B((compare(this.c, "95") < 0))))) {
                  this.gotoXY(-224, (N(this.c) + N((my - 160))));
                  if (B(equals(G.Menu.item(26), this.b))) {
                    this.setPenColor("#ff0000");
                  } else {
                    if (B(G.Got_weapon.contains(G.Shop_menu.item(this.b)))) {
                      if (B(G.Inventory_2.contains(G.Shop_menu.item(this.b)))) {
                        this.setPenColor("#00ffff");
                      } else {
                        this.setPenColor("#fff600");
                      }
                    } else {
                      this.setPenColor("#000000");
                    }
                  }
                  yield* this.Draw_item_box(G.Shop_menu.item(this.b));
                  this.changeXBy(45);
                  this.setPenColor("#000000");
                  this.setPenSize(40);
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.setPenParam(S("transparency"), 10);
                  this.changeXBy(190);
                  this.penUp();
                  if (B((B((B((compare("-226", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "50") < 0)))) && B((compare(mathop("abs", (N(this.y) - N(this.rt.mouse.y))), "20") < 0))))) {
                    this.Mouse_touch = "Shop weapon";
                    this.Touch = this.b;
                  }
                  this.changeXBy(-195);
                  this.changeYBy(8);
                  // 価格は Item_list の名前インデックス +3
                  this.c = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Shop_menu.item(this.b)))) + N(3)));
                  if (B(equals(G.Menu.item(19), "6"))) {
                    if (B((B((compare(this.c, (N(G.Tektite) + N(1))) < 0)) || B(G.Got_weapon.contains(G.Shop_menu.item(this.b)))))) {
                      this.setEffect("BRIGHTNESS", 100);
                    }
                    yield* this.Draw_text((S(G.English_weapon_name.item(G.Weapon_name.itemNum(G.Shop_menu.item(this.b)))) + S((S("`Tektite: ") + S(this.c)))), "60", "L", this.x);
                  } else {
                    if (B((B((compare(this.c, (N(G.Money) + N(1))) < 0)) || B(G.Got_weapon.contains(G.Shop_menu.item(this.b)))))) {
                      this.setEffect("BRIGHTNESS", 100);
                    }
                    yield* this.Draw_text((S(G.English_weapon_name.item(G.Weapon_name.itemNum(G.Shop_menu.item(this.b)))) + S((S("`Cost: ") + S(this.c)))), "60", "L", this.x);
                  }
                  this.setEffect("BRIGHTNESS", 0);
                }
                if (!this.rt.warpActive) yield;
              }
              if (B((B((B((compare("-236", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "50") < 0)))) && B((B((compare("70", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "115") < 0))))))) {
                this.Mouse_touch = "Shop weapon";
                this.Touch = G.Menu.item(27);
              }
              if (B(equals(G.Menu.item(19), "1"))) {
                yield* this.Stamp("0", (my - 160), "100", "Weapon shop background");
              } else {
                if (B(equals(G.Menu.item(19), "2"))) {
                  yield* this.Stamp("0", (my - 160), "100", "Sub weapon shop background");
                } else {
                  yield* this.Stamp("0", (my - 160), "100", "Cursed shop background");
                }
              }
              yield* this.Stamp("0", (my - 160), "100", (S("*") + S(G.Shop_menu.item(G.Menu.item(26)))));
              this.gotoXY(220, (my - 318));
              this.setEffect("BRIGHTNESS", 100);
              if (B(equals(G.Menu.item(19), "6"))) {
                yield* this.Draw_text(G.Tektite, "82", "R", "220");
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Stamp("165", (my - 318), "70", "Tektite icon");
              } else {
                yield* this.Draw_text((S("Money: ") + S(G.Money)), "82", "R", "220");
              }
              this.setEffect("BRIGHTNESS", 0);
              if (B((!B(equals(G.Menu.item(19), "6"))))) {
                // ページ送り矢印とページドット（"6" の呪い店には無い）
                this.gotoXY(8, (my - 314));
                if (B((B((B((compare("-3", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "39") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(154))), "11") < 0))))) {
                  this.Mouse_touch = "Shop page right";
                  this.setPenColor("#9a9a9a");
                } else {
                  this.setPenColor("#737373");
                }
                this.setPenSize(22);
                this.penDown();
                this.changeXBy(20);
                this.penUp();
                this.changeXBy(-13);
                this.setPenColor("#ffffff");
                this.setPenSize(4);
                this.penDown();
                this.changeYBy(5);
                this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
                this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
                this.changeYBy(5);
                this.changeXBy(4.5);
                this.penUp();
                this.gotoXY(-210, (my - 314));
                if (B((B((B((compare("-221", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-179") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(154))), "11") < 0))))) {
                  this.Mouse_touch = "Shop page left";
                  this.setPenColor("#9a9a9a");
                } else {
                  this.setPenColor("#737373");
                }
                this.setPenSize(22);
                this.penDown();
                this.changeXBy(20);
                this.penUp();
                this.changeXBy(-6);
                this.setPenColor("#ffffff");
                this.setPenSize(4);
                this.penDown();
                this.changeYBy(5);
                this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
                this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
                this.changeYBy(5);
                this.changeXBy(-4.5);
                this.penUp();
                if (B(equals(G.Menu.item(19), "1"))) {
                  this.a = G.Menu.item(29);
                } else {
                  this.a = G.Menu.item(30);
                }
                this.gotoXY((N(-91) - N((N((N(this.a) - N(1))) * N(7.5)))), (my - 314));
                this.setPenColor("#5a5a5a");
                this.setPenSize(10);
                this.b = "0";
                const pageDots = Math.max(0, Math.floor(N(this.a)));
                for (let r = 0; r < pageDots; r++) {
                  this.b = N(this.b) + N(1);
                  if (B((compare(this.distanceToMouse(), "5") < 0))) {
                    this.Mouse_touch = "Shop page button";
                    this.Touch = this.b;
                  }
                  this.penDown();
                  this.penUp();
                  this.changeXBy(15);
                  if (!this.rt.warpActive) yield;
                }
                // 現在ページのスライダーは CSM_menu の "M"（割合接近）で滑らかに動く
                this.setPenColor("#9a9a9a");
                this.setX((N((N(-91) - N((N((N(this.a) - N(1))) * N(7.5))))) + N((N((N(G.Menu.item(25)) - N(1))) * N(15)))));
                this.penDown();
                yield* this.CSM_menu("31", this.x, "M", "4");
                this.setX(G.Menu.item(31));
                this.penUp();
              }
              // スクロールバー（x=63）
              this.setPenColor("#9a9a9a");
              this.setPenSize(8);
              this.gotoXY(63, (my - 62));
              if (B((compare(this.Temp1, "5") < 0))) {
                this.penDown();
                this.changeYBy(-260);
                G.Menu.replace(28, "0");
              } else {
                this.changeYBy((N(G.Menu.item(28)) / N(4)));
                this.a = (N(-260) + N((N((N(-84) - N((N((N(this.Temp1) - N(6))) * N(48))))) / N(-4))));
                if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(63))), "5") < 0)) && B((B((compare((N((N(this.y) + N(this.a))) - N(5)), this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, (N(this.y) + N(5))) < 0))))))) {
                  this.Mouse_touch = "Shop scroll bar";
                }
                this.penDown();
                this.changeYBy(this.a);
              }
              this.penUp();
              // 購入パネル: 先頭行以外を選択しているときだけ出る
              this.gotoXY(95, (my - 267));
              if (B((!B(equals(G.Menu.item(26), G.Menu.item(27)))))) {
                this.a = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Shop_menu.item(G.Menu.item(26))))) + N(3)));
                this.b = (N(G.Got_weapon.contains(G.Shop_menu.item(G.Menu.item(26)))) - N(0));
                if (B((B((B((compare("85", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "168") < 0)))) && B((B((compare("-132", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-97") < 0))))))) {
                  if (B(equals(this.b, "0"))) {
                    this.Mouse_touch = "Shop buy";
                    this.Touch = this.a;
                  } else {
                    this.Mouse_touch = "Shop set";
                  }
                  this.setPenColor("#9a9a9a");
                } else {
                  this.setPenColor("#737373");
                }
                this.setPenSize(20);
                this.penDown();
                this.changeXBy(63);
                this.changeYBy(-15);
                this.changeXBy(-63);
                this.changeYBy(15);
                this.penUp();
                this.gotoXY(126.5, (my - 274.5));
                if (B(equals(G.Menu.item(19), "6"))) {
                  if (B((B((compare(this.a, (N(G.Tektite) + N(1))) < 0)) || B(G.Got_weapon.contains(G.Shop_menu.item(G.Menu.item(26))))))) {
                    this.setEffect("BRIGHTNESS", 100);
                  }
                } else {
                  if (B((B((compare(this.a, (N(G.Money) + N(1))) < 0)) || B(G.Got_weapon.contains(G.Shop_menu.item(G.Menu.item(26))))))) {
                    this.setEffect("BRIGHTNESS", 100);
                  }
                }
                if (B(equals(this.b, "0"))) {
                  yield* this.Draw_text("Buy", "95", "C", this.x);
                } else {
                  if (B(G.Inventory_2.contains(G.Shop_menu.item(G.Menu.item(26))))) {
                    yield* this.Draw_text((S("Remove (") + S((S((N((N((N(G.Inventory_2.itemNum(G.Shop_menu.item(G.Menu.item(26)))) - N(1))) / N(6))) + N(1))) + S(")")))), "50", "C", this.x);
                  } else {
                    this.a = (N((N((N(G.Inventory_2.itemNum("")) - N(1))) / N(6))) + N(1));
                    if (B(G.Inventory_2.contains(""))) {
                      yield* this.Draw_text((S("Set (") + S((S(this.a) + S(")")))), "70", "C", this.x);
                    } else {
                      yield* this.Draw_text("Full", "90", "C", this.x);
                    }
                  }
                }
                this.setEffect("BRIGHTNESS", 0);
              }
            }
            if (B(equals(G.Menu.item(19), "3"))) {
              // キャラ選択: Character_tree は 10 件組レコード
              // [+1]=名前 [+2,+3]=ツリー座標 [+5]=現在値 [+6]=上限 [+7]=親ノード。
              // Menu[25] がページ（1=ツリー、2=ステータス）
              this.gotoXY(110, (my - 317));
              if (B((B((B((compare("99", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "225") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(157))), "11") < 0))))) {
                this.Mouse_touch = "Character change page";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#737373");
              }
              this.setPenSize(22);
              this.penDown();
              this.changeXBy(104);
              this.penUp();
              this.changeXBy(-104);
              // 進捗バー共通の前計算: a=バー長（満タン 280）、c=表示文字列、d=上限到達の近さ
              this.a = G.Character_tree.item((N(G.Tree) + N(5)));
              this.b = G.Character_tree.item((N(G.Tree) + N(6)));
              this.d = "0";
              if (B(equals(this.a, this.b))) {
                this.c = "Max";
                this.a = "280";
              } else {
                if (B((compare(this.b, (N(this.a) / N(10))) < 0))) {
                  this.a = (N(this.a) / N(10));
                  this.d = "1";
                }
                this.c = (S(mathop("floor", this.b)) + S((S("/") + S(Math.round(N(this.a))))));
                this.a = (N(280) / N((N(this.a) / N(this.b))));
              }
              if (B(equals(G.Menu.item(25), "1"))) {
                // ツリー面: 進捗バー、接続線、ノード
                this.gotoXY(-205, (my - 313));
                if (B(equals(this.d, "1"))) {
                  this.setPenColor("#424242");
                } else {
                  this.setPenColor("#423200");
                }
                this.setPenSize(25);
                this.penDown();
                this.changeXBy(280);
                this.penUp();
                this.changeXBy(-280);
                this.setPenColor("#828282");
                this.setPenSize(13);
                this.penDown();
                this.changeXBy(280);
                this.penUp();
                this.changeXBy(-280);
                this.setPenColor("#e8aa00");
                this.penDown();
                this.changeXBy(this.a);
                this.penUp();
                this.changeXBy((N(0) - N(this.a)));
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text(this.c, "100", "L", "-205");
                this.setEffect("BRIGHTNESS", 0);
                this.gotoXY(-220, (my - 60));
                this.setPenColor("#0a4000");
                this.setPenSize(31);
                this.penDown();
                for (let i = 0; i < 7; i++) {
                  this.changeYBy(-30);
                  this.changeXBy(440);
                  this.changeXBy(-440);
                  if (!this.rt.warpActive) yield;
                }
                this.penUp();
                if (B((B((compare(mathop("abs", this.rt.mouse.x), "204") < 0)) && B((B((compare("-108", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "85") < 0))))))) {
                  this.Mouse_touch = "Character display";
                }
                // 接続線: ノードから親ノードへ 11 点の補間線。
                // 解放条件は「親の現在値/10 < 親の上限+1」
                this.setPenSize(12);
                this.a = "0";
                const linkCount = Math.max(0, Math.floor(N((N((N(G.Character_tree.length) / N(10))) - N(1)))));
                for (let r = 0; r < linkCount; r++) {
                  this.a = N(this.a) + N(10);
                  if (B((!B((B(equals(G.Character_tree.item((N(this.a) + N(1))), "-")) || B(equals(letterOf(G.Character_tree.item((N(this.a) + N(7))), 1), "m"))))))) {
                    this.d = G.Character_tree.item((N(this.a) + N(7)));
                    if (B(equals((N((compare((N(G.Character_tree.item((N(this.d) + N(5)))) / N(10)), (N(G.Character_tree.item((N(this.d) + N(6)))) + N(1))) < 0)) - N(0)), "1"))) {
                      this.setPenColor("#0e6700");
                    } else {
                      this.setPenColor("#031b00");
                    }
                    this.IDX = (N(G.Character_tree.item((N(this.a) + N(2)))) - N(G.Menu.item(27)));
                    this.IDY = (N(G.Character_tree.item((N(this.a) + N(3)))) - N(G.Menu.item(31)));
                    this.b = (N(G.Character_tree.item((N(this.d) + N(2)))) - N(G.Menu.item(27)));
                    this.c = (N(G.Character_tree.item((N(this.d) + N(3)))) - N(G.Menu.item(31)));
                    this.d = (my - 173);
                    this.e = "0";
                    for (let k = 0; k < 11; k++) {
                      this.f = (N((N((N(this.IDX) * N(this.e))) + N((N(this.b) * N((N(10) - N(this.e))))))) / N(10));
                      this.g = (N((N((N(this.IDY) * N(this.e))) + N((N(this.c) * N((N(10) - N(this.e))))))) / N(10));
                      if (B((B((compare(mathop("abs", this.f), "220") < 0)) && B((compare(mathop("abs", this.g), "112") < 0))))) {
                        this.gotoXY(this.f, (N(this.g) + N(this.d)));
                        this.penDown();
                      } else {
                        this.penUp();
                      }
                      this.e = N(this.e) + N(1);
                      if (!this.rt.warpActive) yield;
                    }
                    this.penUp();
                  }
                  if (!this.rt.warpActive) yield;
                }
                // ノード: 色は 状態（解放済み/選択中/到達可能/ロック）で決まる。
                // d は到達可能フラグ（"m" 始まりの親は月替わり/所持条件の特殊判定）
                this.a = "0";
                const nodeCount = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
                for (let r = 0; r < nodeCount; r++) {
                  if (B((!B(equals(G.Character_tree.item((N(this.a) + N(1))), "-"))))) {
                    this.IDX = (N(G.Character_tree.item((N(this.a) + N(2)))) - N(G.Menu.item(27)));
                    this.IDY = (N(G.Character_tree.item((N(this.a) + N(3)))) - N(G.Menu.item(31)));
                    if (B((B((compare(mathop("abs", this.IDX), "220") < 0)) && B((compare(mathop("abs", this.IDY), "112") < 0))))) {
                      this.gotoXY(this.IDX, (N(this.IDY) + N((my - 173))));
                      this.IDX = (N(220) - N(mathop("abs", this.IDX)));
                      this.IDY = (N(112) - N(mathop("abs", this.IDY)));
                      if (B((B((compare(this.IDX, "10") < 0)) || B((compare(this.IDY, "10") < 0))))) {
                        if (B((compare(this.IDX, this.IDY) < 0))) {
                          this.b = (N(30) + N(this.IDX));
                        } else {
                          this.b = (N(30) + N(this.IDY));
                        }
                      } else {
                        this.b = "40";
                      }
                      if (B(equals(this.a, "0"))) {
                        this.d = "1";
                      } else {
                        this.d = G.Character_tree.item((N(this.a) + N(7)));
                        if (B(equals(letterOf(this.d, 1), "m"))) {
                          if (B(equals((S(letterOf(this.d, 2)) + S(letterOf(this.d, 3))), this.rt.current("MONTH")))) {
                            this.d = "1";
                          } else {
                            if (B((compare("5", G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.ID))) + N(42)))) < 0))) {
                              this.d = "1";
                            } else {
                              this.d = "0";
                            }
                          }
                        } else {
                          this.d = (N((compare((N(G.Character_tree.item((N(this.d) + N(5)))) / N(10)), (N(G.Character_tree.item((N(this.d) + N(6)))) + N(1))) < 0)) - N(0));
                        }
                      }
                      if (B(equals(G.Character_tree.item((N(this.a) + N(5))), G.Character_tree.item((N(this.a) + N(6)))))) {
                        if (B(equals((N(this.a) / N(10)), (N(G.Character) / N(15))))) {
                          this.setPenColor("#fff600");
                        } else {
                          this.setPenColor("#676300");
                          if (B((compare(this.distanceToMouse(), "20") < 0))) {
                            this.Mouse_touch = "Character set";
                            this.Touch = this.a;
                          }
                        }
                      } else {
                        if (B(equals((N(this.a) / N(10)), (N(G.Character) / N(15))))) {
                          this.setPenColor("#27ff00");
                        } else {
                          if (B(equals(this.d, "1"))) {
                            this.setPenColor("#0e6700");
                            if (B((compare(this.distanceToMouse(), "20") < 0))) {
                              this.Mouse_touch = "Character set";
                              this.Touch = this.a;
                            }
                          } else {
                            this.setPenColor("#031b00");
                          }
                        }
                      }
                      this.setPenSize(this.b);
                      this.penDown();
                      this.penUp();
                      this.setPenColor("#333333");
                      this.setPenSize((N(this.b) * N(0.7)));
                      this.penDown();
                      this.penUp();
                      this.c = (N(this.b) / N(50));
                      if (B(equals(this.d, "0"))) {
                        this.setEffect("BRIGHTNESS", -100);
                      }
                      this.d = G.Character_tree.item((N(this.a) + N(1)));
                      this.pointInDirection(0);
                      yield* this.Stamp(this.x, this.y, (N(this.b) * N(1.5)), (S(this.d) + S(" body")));
                      this.pointInDirection(30);
                      yield* this.Stamp((N(this.x) + N((N(19) * N(this.c)))), (N(this.y) + N((N(10) * N(this.c)))), (N(this.b) * N(1.5)), (S(this.d) + S(" hand")));
                      this.pointInDirection(-30);
                      yield* this.Stamp((N(this.x) - N((N(38) * N(this.c)))), this.y, (N(this.b) * N(1.5)), (S(this.d) + S(" hand")));
                      this.pointInDirection(90);
                      this.setEffect("BRIGHTNESS", 0);
                    }
                  }
                  this.a = N(this.a) + N(10);
                  if (!this.rt.warpActive) yield;
                }
                this.gotoXY(-220, (my - 60));
                this.setPenColor("#5a5a5a");
                this.setPenSize(31);
                this.penDown();
                this.changeXBy(440);
                this.changeYBy(-225);
                this.changeXBy(-440);
                this.changeYBy(225);
                this.penUp();
                this.setEffect("BRIGHTNESS", 100);
                this.gotoXY(162, (my - 317));
                yield* this.Draw_text_image("Status", "85", "C", "162", "UI label / Status", 38.25, 76.5, 19, 5.1, 6);
                this.gotoXY(-227, (my - 60));
                yield* this.Draw_text("Drag to scroll", "95", "L", "-227");
                this.gotoXY(-215, (my - 285));
                yield* this.Draw_text((S("Mission [") + S((S(G.Character_tree.item((N((N((N(G.Character) / N(15))) * N(10))) + N(4)))) + S("]")))), "95", "L", "-215");
                this.setEffect("BRIGHTNESS", 0);
              }
              if (B(equals(G.Menu.item(25), "2"))) {
                // ステータス面: 進捗バー（幅 168 に換算）、特殊スキン切替、
                // キャラ立ち絵とスキル玉、6 本のステータスバー
                this.gotoXY(-220, (my - 317));
                if (B(equals(this.d, "1"))) {
                  this.setPenColor("#424242");
                } else {
                  this.setPenColor("#423200");
                }
                this.setPenSize(22);
                this.penDown();
                this.changeXBy(168);
                this.penUp();
                this.changeXBy(-168);
                this.setPenColor("#828282");
                this.setPenSize(11);
                this.penDown();
                this.changeXBy(168);
                this.penUp();
                this.changeXBy(-168);
                this.setPenColor("#e8aa00");
                this.penDown();
                this.changeXBy((N(this.a) / N(1.6666666666666667)));
                this.penUp();
                this.changeXBy((N((N(0) - N(this.a))) / N(1.6666666666666667)));
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text(this.c, "100", "L", "-205");
                this.setEffect("BRIGHTNESS", 0);
                this.gotoXY(-21, (my - 317));
                if (B(equals(G.Character_tree.item((N(G.Tree) + N(5))), G.Character_tree.item((N(G.Tree) + N(6)))))) {
                  if (B((B((B((compare("-32", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "94") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(157))), "11") < 0))))) {
                    this.Mouse_touch = "Character special skin";
                    this.setPenColor("#9a9a9a");
                  } else {
                    this.setPenColor("#737373");
                  }
                } else {
                  this.setPenColor("#736f00");
                }
                this.setPenSize(22);
                this.penDown();
                this.changeXBy(104);
                this.penUp();
                this.gotoXY(-65, (my - 296));
                this.setPenColor("#333333");
                this.setPenSize(5);
                this.penDown();
                this.changeYBy(125);
                this.penUp();
                // 装飾の虹ライン
                this.gotoXY(-54, (my - 168));
                this.setPenColor("#000000");
                this.setPenParam(S("transparency"), 100);
                this.setPenSize(6);
                this.penDown();
                this.setPenParam(S("transparency"), 50);
                this.changeXBy(40);
                this.changeYBy(-40);
                this.changeXBy(-40);
                this.changeYBy(40);
                this.penUp();
                this.changeXBy(4);
                this.changeYBy(-36);
                this.setPenColor("#1d00ff");
                this.setPenParam(S("saturation"), (N(80) + N((N(mathop("sin", (N(this.rt.timer()) * N(250)))) * N(20)))));
                this.setPenSize(3);
                for (let i = 0; i < 18; i++) {
                  this.penDown();
                  this.changeXBy(31);
                  this.penUp();
                  this.changeXBy(-31);
                  this.changeYBy(1.84);
                  if (!this.rt.warpActive) yield;
                }
                this.changeXBy(16);
                this.changeYBy(-17.6);
                this.pointInDirection(90);
                this.a = G.Character_2.item((N(G.Character) + N(2)));
                this.switchCostume((S("@") + S(this.a)));
                this.size = N(85);
                if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
                  this.stamp();
                }
                yield* this.Pen_mode();
                this.changeYBy(-20);
                // スキル玉（Skill_2[Skill+3] 個）
                this.b = G.Skill_2.item((N(G.Skill) + N(3)));
                if (B((compare("1", this.b) < 0))) {
                  this.changeXBy((N((N(this.b) - N(1))) * N(-6)));
                  this.setPenColor("#00ffff");
                  this.setPenSize(10);
                  const orbs = Math.max(0, Math.floor(N(this.b)));
                  for (let r = 0; r < orbs; r++) {
                    this.penDown();
                    this.penUp();
                    this.changeXBy(12);
                    if (!this.rt.warpActive) yield;
                  }
                  this.changeXBy((N((N((N(this.b) - N(1))) * N(-6))) - N(12)));
                }
                yield* this.Stamp("0", (my - 160), "100", (S("*") + S(this.a)));
                yield* this.Stamp("0", (my - 102), "100.2", (S(G.Character_name) + S(" banner")));
                yield* this.Stamp("-180", (my - 233), "85", "Status background");
                this.gotoXY(-232, (my - 164));
                this.setEffect("BRIGHTNESS", 100);
                this.setPenSize(4);
                this.setPenColor("#ff0000");
                yield* this.Draw_character_status_bar(G.Character_2.item((N(G.Character) + N(3))), this.Character_status.item(1), this.Character_status.item(2), "1");
                this.setPenColor("#2aff00");
                yield* this.Draw_character_status_bar(G.Character_2.item((N(G.Character) + N(4))), this.Character_status.item(3), this.Character_status.item(4), "150");
                this.setPenColor("#00ffff");
                yield* this.Draw_character_status_bar(G.Character_2.item((N(G.Character) + N(5))), this.Character_status.item(5), this.Character_status.item(6), "5");
                this.setPenColor("#ff00dc");
                yield* this.Draw_character_status_bar((N(1) - N(G.Character_2.item((N(G.Character) + N(6))))), (N(1) - N(this.Character_status.item(8))), (N(1) - N(this.Character_status.item(7))), "0");
                this.setPenColor("#ff6e00");
                yield* this.Draw_character_status_bar(G.Character_2.item((N(G.Character) + N(7))), this.Character_status.item(9), this.Character_status.item(10), "600");
                this.setPenColor("#00ff6a");
                yield* this.Draw_character_status_bar((N(0) - N(G.Character_2.item((N(G.Character) + N(8))))), (N(0) - N(this.Character_status.item(12))), (N(0) - N(this.Character_status.item(11))), "1");
                this.gotoXY(162, (my - 317));
                yield* this.Draw_text("Tree", "85", "C", "162");
                this.gotoXY(31, (my - 317));
                if (B(equals(G.Special_skin, "1"))) {
                  yield* this.Draw_text("Skin: ON", "75", "C", "31");
                } else {
                  yield* this.Draw_text("Skin: OFF", "75", "C", "31");
                }
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Stamp("-180", (my - 233), "85", "Status frame");
              }
              if (B((compare("0", G.Menu.item(76)) < 0))) {
                // キャラ説明オーバーレイ（Menu[76] がページ番号、開くほど透明に）
                this.setEffect("GHOST", (N(100) - N((N(100) / N((N(360) / N((N(520) - N(menu)))))))));
                this.pointInDirection(90);
                if (B(equals(G.Language, "1"))) {
                  yield* this.Stamp("0", (my - 160), "100", (S("キャラUI説明") + S(G.Menu.item(76))));
                } else {
                  yield* this.Stamp("0", (my - 160), "100", (S("Character info") + S(G.Menu.item(76))));
                }
                this.setEffect("GHOST", 0);
                this.Mouse_touch = "Character info";
              }
            }
          }
        }
        if (B(equals(UI_name, "Team"))) {
          // チーム管理（TEAMMODE 中は出ない）。Team リストは 5 件組×5:
          // [見出し "2"+リーダーID, メンバー×4]。Menu[40] が "0" なら一覧、
          // それ以外はそのチーム（または新規作成）の詳細
          if (B(equals(G.TEAMMODE, "0"))) {
            yield* panelFill("#00064d");
            panelBorder();
            if (B(equals(G.Menu.item(40), "0"))) {
              // 一覧: 5 行のバーとチーム名
              this.gotoXY(-173, (my - 45));
              this.setPenColor("#333333");
              this.setPenSize(46);
              this.penDown();
              this.changeXBy(173);
              this.penUp();
              this.gotoXY(-177, (my - 50));
              this.setPenSize(36);
              this.a = "1";
              for (let r = 0; r < 5; r++) {
                this.changeYBy(-45);
                this.setX(-177);
                if (B((B((compare(mathop("abs", this.rt.mouse.x), "195") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "18") < 0))))) {
                  this.setPenColor("#b3b3b3");
                  if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                    this.Mouse_touch = "About team";
                    this.Touch = (N(G.Team.item(this.a)) - N(20000));
                    const pad = Math.max(0, Math.floor(N((N(4) - N(S(this.Touch).length)))));
                    for (let k = 0; k < pad; k++) {
                      this.Touch = (S("0") + S(this.Touch));
                      if (!this.rt.warpActive) yield;
                    }
                  } else {
                    if (B((B(equals(G.Team_color, "0")) && B((compare(G.Team.length, "25") < 0))))) {
                      this.Mouse_touch = "New team";
                    }
                  }
                } else {
                  this.setPenColor("#4d4d4d");
                }
                this.penDown();
                this.changeXBy(354);
                this.penUp();
                this.a = N(this.a) + N(5);
                if (!this.rt.warpActive) yield;
              }
              this.setEffect("BRIGHTNESS", 100);
              this.gotoXY(-180, (my - 45));
              yield* this.Draw_text("Team", "150", "L", "-180");
              this.setEffect("BRIGHTNESS", 0);
              this.a = "1";
              this.b = (my - 95);
              for (let r = 0; r < 5; r++) {
                if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                  this.c = G.ID_num.item(G.IDs.itemNum((N(G.Team.item(this.a)) - N(20000))));
                  this.gotoXY(-185, this.b);
                  this.setEffect("COLOR", (N(G.Team_color_2.item(G.CLOUD.item((N(this.c) + N(27))))) * N(2)));
                  this.d = G.CLOUD.item((N(this.c) + N((N(G.Number_of_data) - N(1)))));
                  if (B((compare("10", S(this.d).length) < 0))) {
                    yield* this.Draw_text(this.d, (N(115) - N((N((N(S(this.d).length) - N(10))) * N(5.3)))), "L", "-185");
                  } else {
                    yield* this.Draw_text(this.d, "115", "L", "-185");
                  }
                  this.setEffect("COLOR", 0);
                  this.gotoXY(185, (N(this.b) - N(4)));
                  this.setEffect("BRIGHTNESS", 100);
                  if (B(equals(mod(G.CLOUD.item((N(this.c) + N(28))), 2), "0"))) {
                    yield* this.Draw_text("Free", "66", "R", "185");
                  } else {
                    yield* this.Draw_text("Private", "66", "R", "185");
                  }
                  this.setEffect("BRIGHTNESS", 0);
                } else {
                  this.setEffect("BRIGHTNESS", 100);
                  this.gotoXY(-185, this.b);
                  yield* this.Draw_text("New team+", "115", "L", "-185");
                  this.setEffect("BRIGHTNESS", 0);
                }
                this.a = N(this.a) + N(5);
                this.b = N(this.b) + N(-45);
                if (!this.rt.warpActive) yield;
              }
            }
            if (B((compare("0", G.Menu.item(40)) < 0))) {
              // 詳細: Temp1 = 対象リーダーのレコード位置。
              // スキル/タイプの値 a の出所は、自分のチームなら Team_menu、
              // 新規（Menu[40] < 9）なら Menu[42]、他人のチームなら field 28
              this.Temp1 = G.ID_num.item(G.IDs.itemNum(G.Menu.item(40)));
              this.setPenColor("#676767");
              this.setPenSize(45);
              this.gotoXY(-173, (my - 45));
              this.penDown();
              this.setX(100);
              this.penUp();
              this.gotoXY(-185, (my - 45));
              if (B(equals(S(G.Menu.item(40)).length, "4"))) {
                this.setEffect("COLOR", (N(G.Team_color_2.item(G.CLOUD.item((N(this.Temp1) + N(27))))) * N(2)));
                this.a = G.CLOUD.item((N(this.Temp1) + N((N(G.Number_of_data) - N(1)))));
                if (B((compare("8", S(this.a).length) < 0))) {
                  yield* this.Draw_text(this.a, (N(140) - N((N((N(S(this.a).length) - N(8))) * N(6.5)))), "L", "-185");
                } else {
                  yield* this.Draw_text(this.a, "140", "L", "-185");
                }
                this.setEffect("COLOR", 0);
                this.setEffect("BRIGHTNESS", 100);
              } else {
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text_image("New team", "140", "L", "-185", "UI label / New team", 89.6, 184.79999999999998, 13, 14, 8);
              }
              this.setPenColor("#4d4d4d");
              this.setPenSize(20);
              this.gotoXY(-188, (my - 88));
              this.penDown();
              this.setX(188);
              this.setY((my - 286));
              this.setX(-188);
              this.setY((my - 88));
              this.penUp();
              this.gotoXY(-178, (my - 117));
              this.setPenSize(40);
              this.penDown();
              for (let i = 0; i < 2; i++) {
                this.changeXBy(356);
                this.changeYBy(-38);
                this.changeXBy(-356);
                this.changeYBy(-38);
                if (!this.rt.warpActive) yield;
              }
              this.changeXBy(356);
              this.penUp();
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(60, (my - 89));
              this.penDown();
              this.setY((my - 230));
              this.penUp();
              this.gotoXY(70, (my - 96));
              yield* this.Draw_text_image("Team skill", "80", "L", "70", "UI label / Team skill", 56.400000000000006, 110.4, 12, 3.2, 10);
              this.changeYBy(-66);
              yield* this.Draw_text("Team type", "80", "L", "70");
              if (B(equals(G.ID, G.Menu.item(40)))) {
                this.a = G.Team_menu;
              } else {
                if (B((compare(G.Menu.item(40), "9") < 0))) {
                  this.a = G.Menu.item(42);
                } else {
                  this.a = G.CLOUD.item((N(this.Temp1) + N(28)));
                }
              }
              // スキル ON/OFF ボタン（a < 2 が OFF）。操作できるのは自チームか新規だけ
              this.gotoXY(125, (my - 122));
              if (B((B((compare(G.Menu.item(40), "9") < 0)) || B(equals(G.ID, G.Menu.item(40)))))) {
                if (B((compare(this.a, "2") < 0))) {
                  if (B((B((B((compare("68.5", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "137.5") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "12.5") < 0))))) {
                    this.setPenColor("#820000");
                    this.Mouse_touch = "Turn on team skill";
                    this.Touch = (N(equals(G.ID, G.Menu.item(40))) - N(0));
                  } else {
                    this.setPenColor("#330000");
                  }
                } else {
                  if (B((B((B((compare("68.5", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "137.5") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "12.5") < 0))))) {
                    this.setPenColor("#158200");
                    this.Mouse_touch = "Turn off team skill";
                    this.Touch = (N(equals(G.ID, G.Menu.item(40))) - N(0));
                  } else {
                    this.setPenColor("#083300");
                  }
                }
              } else {
                this.setPenColor("#4e4a00");
              }
              this.setPenSize(25);
              this.penDown();
              this.setX(81);
              this.penUp();
              this.setX(103);
              if (B((compare(this.a, "2") < 0))) {
                yield* this.Draw_text_image("OFF", "80", "C", "103", "UI label / OFF", 20.8, 41.6, 32, 5.6000000000000005, 3);
              } else {
                yield* this.Draw_text_image("ON", "80", "C", "103", "UI label / ON", 14.8, 30.400000000000002, 40, 6.4, 2);
              }
              // タイプ切替ボタン（a の偶奇が Free / Private）
              this.gotoXY(160, (my - 188));
              if (B((B((compare(G.Menu.item(40), "9") < 0)) || B(equals(G.ID, G.Menu.item(40)))))) {
                if (B((B((B((compare("68.5", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "172.5") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "12.5") < 0))))) {
                  this.setPenColor("#b3b3b3");
                  this.Mouse_touch = "Change team type";
                  this.Touch = (N(equals(G.ID, G.Menu.item(40))) - N(0));
                } else {
                  this.setPenColor("#333333");
                }
              } else {
                this.setPenColor("#4e4a00");
              }
              this.penDown();
              this.setX(81);
              this.penUp();
              this.setX(120);
              if (B(equals(mod(this.a, 2), "0"))) {
                yield* this.Draw_text_image("Free", "80", "C", "120", "UI label / Free", 23.200000000000003, 48, 5, 5.6000000000000005, 4);
              } else {
                yield* this.Draw_text_image("Private", "80", "C", "120", "UI label / Private", 38.800000000000004, 78.4, 5, 5.6000000000000005, 7);
              }
              // 戻るボタン
              this.setPenSize(46);
              this.gotoXY(-165, (my - 265));
              if (B((B((B((compare("-188", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-72") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "23") < 0))))) {
                this.setPenColor("#b3b3b3");
                this.Mouse_touch = "Back team";
              } else {
                this.setPenColor("#333333");
              }
              this.penDown();
              this.setX(-95);
              this.penUp();
              if (B(equals(S(G.Menu.item(40)).length, "4"))) {
                // メンバー名簿 c（"`" 区切り、13 文字超は省略）と主ボタンの状態
                this.a = G.Team.itemNum((S("2") + S(G.Menu.item(40))));
                this.b = "1";
                this.d = G.CLOUD.item((N(this.Temp1) + N((N(G.Number_of_data) - N(1)))));
                if (B((compare("13", S(this.d).length) < 0))) {
                  this.e = "0";
                  this.f = "";
                  for (let k = 0; k < 12; k++) {
                    this.e = N(this.e) + N(1);
                    this.f = (S(this.f) + S(letterOf(this.d, this.e)));
                    if (!this.rt.warpActive) yield;
                  }
                  this.d = (S(this.f) + S("..."));
                }
                this.c = (S(this.d) + S("`"));
                if (B(equals(this.a, "0"))) {
                  G.Menu.replace(40, "0");
                }
                for (let r = 0; r < 4; r++) {
                  this.a = N(this.a) + N(1);
                  if (B((!B(equals(G.Team.item(this.a), ""))))) {
                    this.b = N(this.b) + N(1);
                    this.d = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Team.item(this.a)))) + N((N(G.Number_of_data) - N(1)))));
                    if (B((compare("13", S(this.d).length) < 0))) {
                      this.e = "0";
                      this.f = "";
                      for (let k = 0; k < 12; k++) {
                        this.e = N(this.e) + N(1);
                        this.f = (S(this.f) + S(letterOf(this.d, this.e)));
                        if (!this.rt.warpActive) yield;
                      }
                      this.d = (S(this.f) + S("..."));
                    }
                    this.c = (S(this.c) + S((S(this.d) + S("`"))));
                  }
                  if (!this.rt.warpActive) yield;
                }
                if (B(equals(G.Team_ID, G.Menu.item(40)))) {
                  if (B((B((B((compare("-64", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "188") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "23") < 0))))) {
                    this.setPenColor("#800000");
                    this.Mouse_touch = "Leave team";
                  } else {
                    this.setPenColor("#330000");
                  }
                } else {
                  if (B((compare("4", this.b) < 0))) {
                    this.setPenColor("#330000");
                  } else {
                    if (B((B((!B(equals(G.Team_color, "0")))) || B(equals(mod(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Menu.item(40)))) + N(28))), 2), "1"))))) {
                      this.setPenColor("#4c4e00");
                    } else {
                      if (B((B((B((compare("-64", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "188") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "23") < 0))))) {
                        this.setPenColor("#178000");
                        this.Mouse_touch = "Join team";
                        this.Touch = this.Temp1;
                      } else {
                        this.setPenColor("#0a3300");
                      }
                    }
                  }
                }
              } else {
                if (B((B((B((compare("-64", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "188") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "23") < 0))))) {
                  this.setPenColor("#178000");
                  if (B((compare(G.Team.length, "25") < 0))) {
                    this.Mouse_touch = "Make team";
                  }
                } else {
                  this.setPenColor("#0a3300");
                }
              }
              this.setX(-41);
              this.penDown();
              this.setX(165);
              this.penUp();
              this.gotoXY(-130, (my - 265));
              yield* this.Draw_text_image("Back", "110", "C", "-130", "UI label / Back", 33.550000000000004, 68.2, 11, 7.700000000000001, 4);
              if (B(equals(S(G.Menu.item(40)).length, "4"))) {
                this.gotoXY(62, (my - 265));
                if (B(equals(G.Team_ID, G.Menu.item(40)))) {
                  if (B(equals(G.ID, G.Menu.item(40)))) {
                    yield* this.Draw_text("Delete", "130", "C", "62");
                  } else {
                    yield* this.Draw_text("Leave", "130", "C", "62");
                  }
                } else {
                  if (B(equals(mod(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Menu.item(40)))) + N(28))), 2), "1"))) {
                    yield* this.Draw_text("Private", "130", "C", "62");
                  } else {
                    if (B((compare("4", this.b) < 0))) {
                      yield* this.Draw_text("Full", "130", "C", "62");
                    } else {
                      yield* this.Draw_text((S("Join(") + S((S(this.b) + S("/5)")))), "130", "C", "62");
                    }
                  }
                }
                this.gotoXY(-185, (my - 100));
                yield* this.Draw_text("Member", "130", "L", "-185");
                this.gotoXY(-185, (my - 132));
                yield* this.Draw_text(this.c, "75", "L", "-185");
              } else {
                // 新規作成: 主ボタンは Make、下段はチームカラーの選択グリッド（3×3）。
                // 使用中カラーは Temp1_2 に印を付け、選べない＆暗くする
                this.gotoXY(62, (my - 265));
                yield* this.Draw_text("Make", "130", "C", "62");
                this.gotoXY(-185, (my - 100));
                yield* this.Draw_text("Team color", "130", "L", "-185");
                this.Temp1_2.deleteAll();
                for (let i = 0; i < 8; i++) {
                  this.Temp1_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                this.a = "1";
                for (let r = 0; r < 5; r++) {
                  if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                    this.Temp1_2.replace(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum((N(G.Team.item(this.a)) - N(20000))))) + N(27))), "1");
                  }
                  this.a = N(this.a) + N(5);
                  if (!this.rt.warpActive) yield;
                }
                this.a = "0";
                this.setPenColor("#ff0000");
                this.setPenSize(20);
                this.gotoXY(-171, (my - 136));
                for (let row = 0; row < 3; row++) {
                  for (let col = 0; col < 3; col++) {
                    this.a = N(this.a) + N(1);
                    if (B((!B(equals(G.Team_color_2.item(this.a), ""))))) {
                      if (B(equals(this.a, G.Menu.item(40)))) {
                        this.setPenColor("#000000");
                        this.setPenSize(30);
                        this.setPenParam(S("transparency"), 100);
                        this.penDown();
                        this.setPenParam(S("transparency"), 20);
                        this.changeXBy(42);
                        this.penUp();
                        this.changeXBy(-42);
                        this.setPenColor("#ff0000");
                        this.setPenSize(20);
                      }
                      this.setPenParam(S("color"), G.Team_color_2.item(this.a));
                      if (B(equals(this.Temp1_2.item(this.a), "1"))) {
                        this.setPenParam(S("brightness"), 50);
                      } else {
                        this.setPenParam(S("brightness"), 100);
                      }
                      this.penDown();
                      this.changeXBy(42);
                      if (B(equals(this.Temp1_2.item(this.a), "0"))) {
                        if (B((B((B((compare((N(this.x) - N(52)), this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, (N(this.x) + N(10))) < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "10") < 0))))) {
                          this.Mouse_touch = "Change color";
                          this.Touch = this.a;
                        }
                      }
                      this.penUp();
                      this.changeXBy(34);
                    }
                    if (!this.rt.warpActive) yield;
                  }
                  this.setX(-171);
                  this.changeYBy(-44);
                  if (!this.rt.warpActive) yield;
                }
              }
              this.setEffect("BRIGHTNESS", 0);
            }
          }
        }
        if (B(equals(UI_name, "Computer"))) {
          // 戦績コンピュータ: Menu[96] がタブ
          // （0=武器使用数、1=サブ使用数、2=キャラ使用数、3=MVP、4=平均キルと偏差値）。
          // 0–3 は CLOUD 全レコードを集計して [名前, 件数] を降順ソートする
          yield* panelFill("#004d4d");
          panelBorder();
          this.setEffect("BRIGHTNESS", 100);
          if (B((compare(G.Menu.item(96), "4") < 0))) {
            this.Temp1_2.deleteAll();
            this.a = "0";
            const recs = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let r = 0; r < recs; r++) {
              if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), ""))))) {
                if (B(equals(G.Menu.item(96), "3"))) {
                  this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(G.Number_of_data))));
                  this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(36))));
                } else {
                  if (B(equals(G.Menu.item(96), "2"))) {
                    this.c = (S(G.Character_2.item((N(G.CLOUD.item((N(this.a) + N(15)))) + N(1)))) + S(" body"));
                    if (B(this.Temp1_2.contains(this.c))) {
                      this.Temp1_2.replace((N(this.Temp1_2.itemNum(this.c)) + N(1)), (N(this.Temp1_2.item((N(this.Temp1_2.itemNum(this.c)) + N(1)))) + N(1)));
                    } else {
                      this.Temp1_2.add(this.c);
                      this.Temp1_2.add("1");
                    }
                  } else {
                    // 武器タブ: ロードアウト 5 件（field 37–41）のうち
                    // Item_list の種別に「サブ」を含むかどうかで 0/1 タブに振り分ける。
                    // 特殊武器（Special_weapon_2）は集計から外す
                    this.b = "36";
                    for (let k = 0; k < 5; k++) {
                      this.b = N(this.b) + N(1);
                      this.c = G.CLOUD.item((N(this.a) + N(this.b)));
                      this.d = (N(S(G.Item_list.item((N(G.Weapon.item(this.c)) + N(1)))).toLowerCase().includes(S("サブ").toLowerCase())) + N(0));
                      if (B(equals(G.Menu.item(96), this.d))) {
                        if (B((!B(G.Special_weapon_2.contains(G.Weapon_name.item(this.c)))))) {
                          this.c = (S("@") + S(G.Weapon_name.item(this.c)));
                          if (B(this.Temp1_2.contains(this.c))) {
                            this.Temp1_2.replace((N(this.Temp1_2.itemNum(this.c)) + N(1)), (N(this.Temp1_2.item((N(this.Temp1_2.itemNum(this.c)) + N(1)))) + N(1)));
                          } else {
                            this.Temp1_2.add(this.c);
                            this.Temp1_2.add("1");
                          }
                        }
                      }
                      if (!this.rt.warpActive) yield;
                    }
                  }
                }
              }
              this.a = N(this.a) + N(G.Number_of_data);
              if (!this.rt.warpActive) yield;
            }
            // 挿入ソート（件数降順）で Temp2_2 へ
            this.Temp2_2.deleteAll();
            this.a = "0";
            const pairs = Math.max(0, Math.floor(N((N(this.Temp1_2.length) / N(2)))));
            for (let r = 0; r < pairs; r++) {
              this.a = N(this.a) + N(2);
              this.b = "0";
              this.c = "0";
              const sorted = Math.max(0, Math.floor(N((N(this.Temp2_2.length) / N(2)))));
              for (let k = 0; k < sorted; k++) {
                if (B(equals(this.c, "0"))) {
                  this.b = N(this.b) + N(2);
                  if (B((compare(this.Temp2_2.item(this.b), this.Temp1_2.item(this.a)) < 0))) {
                    this.c = "1";
                    this.Temp2_2.insert(this.Temp1_2.item((N(this.a) - N(1))), (N(this.b) - N(1)));
                    this.Temp2_2.insert(this.Temp1_2.item(this.a), this.b);
                  }
                }
                if (!this.rt.warpActive) yield;
              }
              if (B(equals(this.c, "0"))) {
                this.Temp2_2.add(this.Temp1_2.item((N(this.a) - N(1))));
                this.Temp2_2.add(this.Temp1_2.item(this.a));
              }
              if (!this.rt.warpActive) yield;
            }
            if (B((compare(G.Menu.item(96), "3") < 0))) {
              // 棒グラフ（最大 8 件、最大値を高さ 230 に正規化）
              this.gotoXY(-185, (my - 275));
              this.a = "0";
              this.setPenColor("#00b7b7");
              this.setPenSize(20);
              for (let r = 0; r < 8; r++) {
                if (B((!B(equals(this.Temp2_2.item((N(this.a) + N(2))), "0"))))) {
                  this.b = (N(230) / N((N(this.Temp2_2.item(2)) / N(this.Temp2_2.item((N(this.a) + N(2)))))));
                  this.penDown();
                  this.changeYBy(this.b);
                  this.changeXBy(19);
                  this.penUp();
                  this.changeYBy(20);
                  yield* this.Draw_text(this.Temp2_2.item((N(this.a) + N(2))), "80", "C", (N(this.x) - N(9.5)));
                  this.changeYBy(-20);
                  this.changeXBy(9.5);
                  this.penDown();
                  this.changeYBy((N(0) - N(this.b)));
                  this.penUp();
                  this.setEffect("BRIGHTNESS", 0);
                  if (B(equals(G.Menu.item(96), "2"))) {
                    this.pointInDirection(0);
                    yield* this.Stamp((N(this.x) - N(9.5)), (N(this.y) + N((N(this.b) - N(7)))), "70", this.Temp2_2.item((N(this.a) + N(1))));
                    this.pointInDirection(90);
                  } else {
                    yield* this.Stamp((N(this.x) - N(9.5)), (N(this.y) + N((N(this.b) - N(10)))), "80", this.Temp2_2.item((N(this.a) + N(1))));
                  }
                  this.setEffect("BRIGHTNESS", 100);
                  this.setY((my - 275));
                  this.changeXBy(40.5);
                  this.a = N(this.a) + N(2);
                }
                if (!this.rt.warpActive) yield;
              }
            } else {
              // MVP タブは名前リスト（10 文字超は省略）
              this.gotoXY(-195, (my - 35));
              this.a = "0";
              for (let r = 0; r < 5; r++) {
                if (B((compare("0", this.Temp2_2.item((N(this.a) + N(2)))) < 0))) {
                  if (B((compare("10", S(this.Temp2_2.item((N(this.a) + N(1)))).length) < 0))) {
                    this.b = "";
                    this.c = "0";
                    for (let k = 0; k < 10; k++) {
                      this.c = N(this.c) + N(1);
                      this.b = (S(this.b) + S(letterOf(this.Temp2_2.item((N(this.a) + N(1))), this.c)));
                      if (!this.rt.warpActive) yield;
                    }
                    this.b = (S(this.b) + S("..."));
                  } else {
                    this.b = this.Temp2_2.item((N(this.a) + N(1)));
                  }
                  yield* this.Draw_text((S(this.b) + S((S(": ") + S(this.Temp2_2.item((N(this.a) + N(2))))))), "110", "L", "-195");
                  this.changeYBy(-50);
                }
                this.a = N(this.a) + N(2);
                if (!this.rt.warpActive) yield;
              }
            }
          }
          if (B(equals(G.Menu.item(96), "4"))) {
            // 平均タブ: 全員の field 36（最大キル）の平均と標準偏差から
            // 自分の偏差値 = 10×(Max_kill − 平均)/標準偏差 + 50
            this.a = "0";
            this.Temp1_2.deleteAll();
            const recs = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let r = 0; r < recs; r++) {
              if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), ""))))) {
                this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(36))));
              }
              this.a = N(this.a) + N(G.Number_of_data);
              if (!this.rt.warpActive) yield;
            }
            this.a = "0";
            this.b = "0";
            const n1 = Math.max(0, Math.floor(N(this.Temp1_2.length)));
            for (let r = 0; r < n1; r++) {
              this.a = N(this.a) + N(1);
              this.b = N(this.b) + N(this.Temp1_2.item(this.a));
              if (!this.rt.warpActive) yield;
            }
            this.b = (N(this.b) / N(this.Temp1_2.length));
            this.a = "0";
            this.c = "0";
            for (let r = 0; r < n1; r++) {
              this.a = N(this.a) + N(1);
              this.c = N(this.c) + N((N((N(this.Temp1_2.item(this.a)) - N(this.b))) * N((N(this.Temp1_2.item(this.a)) - N(this.b)))));
              if (!this.rt.warpActive) yield;
            }
            this.c = mathop("sqrt", (N(this.c) / N(this.Temp1_2.length)));
            this.c = (N((N((N(10) * N((N(G.Max_kill) - N(this.b))))) / N(this.c))) + N(50));
            this.gotoXY(-190, (my - 100));
            this.setPenColor("#00b7b7");
            this.setPenSize(10);
            this.penDown();
            this.changeXBy(380);
            this.penUp();
            this.gotoXY(-195, (my - 75));
            yield* this.Draw_text((S("Average kill: ") + S((N(Math.round(N((N(this.b) * N(10))))) / N(10)))), "120", "L", "-195");
            this.gotoXY(-185, (my - 125));
            yield* this.Draw_text((S("Your kill: ") + S((S(G.Max_kill) + S((S("`Your deviation: ") + S((N(Math.round(N((N(this.c) * N(10))))) / N(10)))))))), "100", "L", "-185");
          }
          // フッター: プレイヤー数とタブ名、左右のページ矢印
          this.gotoXY(-220, (my - 280));
          this.setPenColor("#676767");
          this.setPenSize(30);
          this.penDown();
          this.changeXBy(440);
          this.changeXBy(-440);
          this.changeYBy(-20);
          this.changeXBy(440);
          this.changeXBy(-440);
          this.penUp();
          this.gotoXY(-225, (my - 280));
          yield* this.Draw_text((S("Players: ") + S(G.Active_players)), "85", "L", "-225");
          this.gotoXY(0, (my - 310));
          if (B(equals(G.Menu.item(96), "0"))) {
            yield* this.Draw_text("Weapon", "150", "C", "0");
          }
          if (B(equals(G.Menu.item(96), "1"))) {
            yield* this.Draw_text("Sub", "150", "C", "0");
          }
          if (B(equals(G.Menu.item(96), "2"))) {
            yield* this.Draw_text("Character", "150", "C", "0");
          }
          if (B(equals(G.Menu.item(96), "3"))) {
            yield* this.Draw_text("MVP", "150", "C", "0");
          }
          if (B(equals(G.Menu.item(96), "4"))) {
            yield* this.Draw_text("Average", "150", "C", "0");
          }
          this.setEffect("BRIGHTNESS", 0);
          this.gotoXY(215, (my - 305));
          if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(215))), "11") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(153))), "19") < 0))))) {
            this.Mouse_touch = "Computer right";
            this.setPenColor("#9a9a9a");
          } else {
            this.setPenColor("#333333");
          }
          this.setPenSize(22);
          this.penDown();
          this.changeYBy(-15);
          this.penUp();
          this.changeXBy(-4);
          this.changeYBy(7);
          this.setPenColor("#ffffff");
          this.setPenSize(4);
          this.penDown();
          this.changeYBy(5);
          this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
          this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
          this.changeYBy(5);
          this.changeXBy(4.5);
          this.penUp();
          this.gotoXY(-215, (my - 305));
          if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) + N(215))), "11") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) + N(153))), "19") < 0))))) {
            this.Mouse_touch = "Computer left";
            this.setPenColor("#9a9a9a");
          } else {
            this.setPenColor("#333333");
          }
          this.setPenSize(22);
          this.penDown();
          this.changeYBy(-15);
          this.penUp();
          this.changeXBy(4);
          this.changeYBy(7);
          this.setPenColor("#ffffff");
          this.setPenSize(4);
          this.penDown();
          this.changeYBy(5);
          this.gotoXY((N(this.x) - N(9)), (N(this.y) - N(5)));
          this.gotoXY((N(this.x) + N(9)), (N(this.y) - N(5)));
          this.changeYBy(5);
          this.changeXBy(-4.5);
          this.penUp();
        }
        if (B((B(equals(UI_name, "Map pointer")) || B(equals(UI_name, "Turret map pointer"))))) {
          // ミニマップ: 壁（タイプ 01 06 07 18 20 21 22 24、x > 8 のみ）、
          // ライフクリスタル、プレイヤーのドットを 1/7.25 縮尺で描く。
          // Map pointer はスポーン地点の選択（Menu[3]/[4] へ書き戻す）、
          // Turret map pointer はタレットの照準（Lock_on_player と Touch 符号化）
          yield* panelFill("#0f4d00");
          this.setEffect("BRIGHTNESS", 100);
          this.a = "0";
          this.c = "0";
          const wallRecs = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let r = 0; r < wallRecs; r++) {
            this.d = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.d).length, "1"))) {
              this.d = (S("0") + S(this.d));
            }
            if (B(S("01 06 07 18 20 21 22 24").toLowerCase().includes(S(this.d).toLowerCase()))) {
              if (B((compare("8", G.Wall___object.item((N(this.a) + N(3)))) < 0))) {
                yield* this.Pen_mode();
                this.gotoXY((N((N(G.Wall___object.item((N(this.a) + N(3)))) - N(64))) * N(6.9)), (N((N(G.Wall___object.item((N(this.a) + N(4)))) * N(6.9))) + N((my - 160))));
                this.b = G.Wall___object.item((N(this.a) + N(2)));
                if (B((B(equals(this.b, "1")) || B((B(equals(this.b, "20")) || B((B(equals(this.b, "21")) || B((B(equals(this.b, "22")) || B(equals(this.b, "24"))))))))))) {
                  this.switchCostume(this.Costume_cache___Wall);
                }
                if (B(equals(this.b, "6"))) {
                  this.switchCostume(this.Costume_cache___Spike_wall);
                }
                if (B(equals(this.b, "18"))) {
                  this.switchCostume(this.Costume_cache___Grid_wall);
                }
                if (B((B(equals(this.b, "7")) && B(equals(UI_name, "Map pointer"))))) {
                  // ワープマスはドットで描き、自陣側のものに重ねると c が立つ
                  // （TEAMMODE 中は自チーム側だけ）
                  if (B((B(equals(G.TEAMMODE, "0")) || B((B(equals(G.TEAMMODE_2.item(5), "1")) && B((B((B(equals(letterOf(G.Team_ID, 1), "1")) && B((compare(this.x, "0") < 0)))) || B((B(equals(letterOf(G.Team_ID, 1), "2")) && B((compare("0", this.x) < 0))))))))))) {
                    this.setPenColor("#00f2ff");
                    this.setPenSize(7);
                    this.penDown();
                    this.penUp();
                    this.setPenSize(30);
                    this.setPenParam(S("transparency"), 50);
                    this.penDown();
                    this.penUp();
                    if (B((compare(this.distanceToMouse(), "15") < 0))) {
                      this.c = "1";
                    }
                  }
                } else {
                  this.size = N(15);
                  if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
                    this.stamp();
                  }
                }
              }
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          this.setEffect("BRIGHTNESS", 0);
          yield* this.Pen_mode();
          if (B(equals(UI_name, "Map pointer"))) {
            // 味方のライフクリスタル（残量 150 超）も同じく c を立てる
            this.a = "0";
            const beRecs = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
            for (let r = 0; r < beRecs; r++) {
              if (B(equals(G.Bullet_and_effect.item((N(this.a) + N(2))), "Gライフクリスタル"))) {
                if (B((compare("150", G.Bullet_and_effect.item((N(this.a) + N(8)))) < 0))) {
                  if (B(equals(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Bullet_and_effect.item((N(this.a) + N(1)))))) + N(11))), G.Team_ID))) {
                    this.gotoXY((N((N(G.Bullet_and_effect.item((N(this.a) + N(3)))) - N(3200))) / N(7.25)), (N((N(G.Bullet_and_effect.item((N(this.a) + N(4)))) / N(7.25))) + N((my - 160))));
                    this.setPenColor("#00f2ff");
                    this.setPenSize(7);
                    this.penDown();
                    this.penUp();
                    this.setPenSize(20);
                    this.setPenParam(S("transparency"), 50);
                    this.penDown();
                    this.penUp();
                    if (B((compare(this.distanceToMouse(), "10") < 0))) {
                      this.c = "1";
                    }
                  }
                }
              }
              this.a = N(this.a) + N(10);
              if (!this.rt.warpActive) yield;
            }
          }
          // プレイヤードット: 味方はチーム色、敵は体力で透明度。
          // Turret map pointer では最寄りの敵を Lock_on_player にする
          this.a = "0";
          this.b = "99999";
          const recs = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let r = 0; r < recs; r++) {
            if (B((compare("400", G.CLOUD.item((N(this.a) + N(3)))) < 0))) {
              this.gotoXY((N((N(G.CLOUD.item((N(this.a) + N(3)))) - N(3200))) / N(7.25)), (N((N(G.CLOUD.item((N(this.a) + N(4)))) / N(7.25))) + N((my - 160))));
              if (B((B(equals(G.CLOUD.item((N(this.a) + N(12))), G.Team_ID)) && B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), G.ID))))))) {
                if (B(equals(G.CLOUD.item((N(this.a) + N(45))), "1"))) {
                  this.setPenColor("#00ffb6");
                  this.setPenSize(14);
                  this.setPenParam(S("transparency"), 50);
                  this.penDown();
                  this.penUp();
                }
                this.setPenColor("#ff0000");
                this.setPenParam(S("color"), G.Team_color_2.item(G.Team_color));
                this.setPenSize(7);
                this.penDown();
                this.penUp();
              } else {
                if (B(equals(UI_name, "Turret map pointer"))) {
                  if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), G.ID))))) {
                    this.c = this.distanceToMouse();
                    if (B((compare(this.c, "50") < 0))) {
                      if (B((compare(this.c, this.b) < 0))) {
                        this.b = this.c;
                        G.Lock_on_player = G.CLOUD.item((N(this.a) + N(1)));
                      }
                    }
                  }
                }
                this.setPenColor("#ff00dc");
                this.setPenSize(14);
                this.setPenParam(S("transparency"), (N(100) - N((N(G.CLOUD.item((N(this.a) + N(23)))) - N(20)))));
                this.penDown();
                this.penUp();
                if (B(equals(G.CLOUD.item((N(this.a) + N(45))), "1"))) {
                  this.setPenColor("#00ffb6");
                  this.setPenSize(7);
                  this.penDown();
                  this.penUp();
                }
              }
            }
            this.a = N(this.a) + N(G.Number_of_data);
            if (!this.rt.warpActive) yield;
          }
          this.a = this.rt.mouse.x;
          this.b = this.rt.mouse.y;
          if (B(equals(UI_name, "Map pointer"))) {
            // 照準位置をワールド座標へ戻して Menu[3]/[4] に書く。
            // 緑（Spawn area）になるのはワープ/クリスタルに重ねて壁でないときだけ
            if (B((compare("220", this.a) < 0))) {
              this.a = "220";
            }
            if (B((compare(this.a, "-220") < 0))) {
              this.a = "-220";
            }
            if (B((compare("160", this.b) < 0))) {
              this.b = "160";
            }
            if (B((compare(this.b, "-160") < 0))) {
              this.b = "-160";
            }
            yield* this.CSM_menu("3", (N((N(this.a) * N(7.25))) + N(3200)), "S", "0");
            yield* this.CSM_menu("4", (N((N(this.b) - N((my - 160)))) * N(7.25)), "S", "0");
            if (B(this.Player_wall.contains((S(Math.round(N((N(G.Menu.item(3)) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Menu.item(4)) / N(50))))))))))) {
              this.c = "0";
            }
            this.gotoXY(-220, (N(this.b) + N((my - 160))));
            if (B(equals(this.c, "1"))) {
              this.setPenColor("#2aff00");
              this.Mouse_touch = "Spawn area";
            } else {
              this.setPenColor("#ff0000");
            }
            this.setPenSize(5);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 50);
            this.changeXBy(440);
            this.penUp();
            this.gotoXY(this.a, (my - 320));
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 50);
            this.changeYBy(320);
          } else {
            // タレット照準: Touch に目標座標を符号化して Button 側へ渡す
            this.Turreting = "1";
            if (B((compare("165", this.a) < 0))) {
              this.a = "165";
            }
            if (B((compare(this.a, "-165") < 0))) {
              this.a = "-165";
            }
            if (B((compare("105", this.b) < 0))) {
              this.b = "105";
            }
            if (B((compare(this.b, "-105") < 0))) {
              this.b = "-105";
            }
            this.Mouse_touch = "Turret shot";
            this.Touch = (S("1") + S((N(Math.round(N((N(this.a) * N(0.145))))) + N(564))) + S((N(Math.round(N(((N(this.b) - (my - 160))) * N(0.145)))) + N(500))));
            this.a = Math.round(N((N(this.a) / N(6.89))));
            this.b = Math.round(N((N(this.b) / N(6.89))));
            this.d = (N(G.Turrets.item(16)) - N(3200));
            this.c = (N(Math.round(N((N(mathop("sqrt", (N((N((N(this.a) - N((N(this.d) / N(50))))) * N((N(this.a) - N((N(this.d) / N(50))))))) + N((N((N(this.b) - N((N(G.Turrets.item(17)) / N(50))))) * N((N(this.b) - N((N(G.Turrets.item(17)) / N(50)))))))))) * N(10))))) / N(10));
            this.a = (N(this.a) * N(6.89));
            this.b = (N(this.b) * N(6.89));
            this.gotoXY((N(this.d) / N(7.25)), (N((N(G.Turrets.item(17)) / N(7.25))) + N((my - 160))));
            this.setPenColor("#ff0000");
            this.setPenSize(5);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 70);
            this.gotoXY(this.a, (N(this.b) + N((my - 160))));
            this.penUp();
            this.changeXBy(-5);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 50);
            this.changeXBy(10);
            this.penUp();
            this.changeXBy(-5);
            this.changeYBy(5);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 50);
            this.changeYBy(-10);
            this.penUp();
            this.changeYBy(5);
            this.setPenColor("#ff0000");
            this.setPenSize(110.34482758620689);
            this.setPenParam(S("transparency"), 70);
            this.penDown();
            this.penUp();
            this.changeYBy(20);
            this.setEffect("BRIGHTNESS", mod((N(this.rt.timer()) * N(150)), 101));
            yield* this.Draw_text((S(this.c) + S("m")), "70", "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
          }
          this.penUp();
          panelBorder();
          if (B(equals(UI_name, "Map pointer"))) {
            this.setEffect("BRIGHTNESS", 100);
            this.gotoXY(-225, menu);
            yield* this.Draw_text((S("Players: ") + S(G.Active_players)), "95", "L", "-225");
          }
        }
        if (B(equals(UI_name, "Cheat stopper"))) {
          // チート検出時の全画面オーバーレイ。中央の円がブロックボタンで、
          // Menu[85] が対象 ID のときはブロック人数（Blocked_player の組数）を出す
          this.setPenColor("#333333");
          this.setPenSize(40);
          this.gotoXY(-300, menu);
          this.penDown();
          this.changeXBy(600);
          this.penUp();
          this.gotoXY(-300, (my - 320));
          this.penDown();
          this.changeXBy(600);
          this.penUp();
          this.setPenColor("#000a4e");
          this.setPenSize(281);
          this.setPenParam(S("transparency"), 10);
          this.gotoXY(-500, (my - 160));
          this.penDown();
          this.changeXBy(1000);
          this.penUp();
          yield* this.Stamp("-143", (my - 123), "100", "Cheat stopper info");
          this.gotoXY(0, (my - 160));
          if (B(equals(G.Menu.item(85), "0000"))) {
            this.setPenColor("#ff0000");
          } else {
            this.setPenColor("#b70000");
          }
          this.setPenSize(100);
          this.penDown();
          this.penUp();
          this.setEffect("BRIGHTNESS", 100);
          if (B((!B(equals(G.Menu.item(85), "0000"))))) {
            yield* this.Draw_text((N(S(G.Blocked_player.item((N(G.Blocked_player.itemNum((S("#") + S(G.Menu.item(85))))) + N(1)))).length) / N(4)), "150", "C", "0");
          }
          if (B((compare(mathop("sqrt", (N((N(this.rt.mouse.x) * N(this.rt.mouse.x))) + N((N(this.rt.mouse.y) * N(this.rt.mouse.y))))), "50") < 0))) {
            this.Mouse_touch = "Player block";
          }
        }
        this.setEffect("BRIGHTNESS", 0);
      }
  }

  // procedure: "Draw NPC %s %s %s %s %s"
  *Draw_NPC(X: any, Y: any, direction: any, costume: any, num: any): ScriptGen {
    // ロビーの NPC 描画。プレイヤーが 75 以内かつショップ UI が閉じている
    // （Menu[20] が 520）とき、NPC ごとのショップ初期状態を Menu に書き込んで開く。
    // this.c は「触れた」フラグで、All が NPC 全体の表示可否に使う。
      yield* this.Pen_mode();
      this.gotoXY((N((N(X) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(Y) - N(G.All_camera_y))) * N(G.Zoom_temp)));
      if (B((B((compare(mathop("abs", (N(X) - N(G.X))), "75") < 0)) && B((compare(mathop("abs", (N(Y) - N(G.Y))), "75") < 0))))) {
        if (B(equals(Math.round(N(G.Menu.item(20))), "520"))) {
          if (B(equals(num, "1"))) {
            G.Menu.replace(25, "1");
            G.Menu.replace(26, "1");
            G.Menu.replace(27, "1");
            G.Menu.replace(31, (N(-91) - N((N((N(G.Menu.item(29)) - N(1))) * N(7.5)))));
          }
          if (B(equals(num, "2"))) {
            G.Menu.replace(25, "1");
            G.Menu.replace(26, G.Shop_menu.itemNum("Bomb"));
            G.Menu.replace(27, G.Shop_menu.itemNum("Bomb"));
            G.Menu.replace(31, (N(-91) - N((N((N(G.Menu.item(29)) - N(1))) * N(7.5)))));
          }
          if (B(equals(num, "3"))) {
            G.Menu.replace(25, "2");
            G.Menu.replace(26, "0");
            G.Menu.replace(27, "0");
            G.Menu.replace(31, "20");
            if (B(equals(G.Menu.item(76), "0"))) {
              G.Menu.replace(76, "1");
            }
          }
          if (B(equals(num, "4"))) {
            G.Menu.replace(25, "0");
          }
          if (B(equals(num, "6"))) {
            G.Menu.replace(25, "1");
            G.Menu.replace(26, G.Shop_menu.itemNum("Curse"));
            G.Menu.replace(27, G.Shop_menu.itemNum("Curse"));
            G.Menu.replace(31, (N(-91) - N((N((N(G.Menu.item(29)) - N(1))) * N(7.5)))));
          }
          G.Menu.replace(28, "0");
          G.Menu.replace(19, num);
        }
        this.c = "1";
      }
      if (B((B((compare(mathop("abs", this.x), (N(250) / N(G.Zoom_temp))) < 0)) && B((compare(mathop("abs", this.y), (N(190) / N(G.Zoom_temp))) < 0))))) {
        this.pointInDirection(direction);
        yield* this.Stamp(this.x, this.y, this.b, (S(costume) + S(" body")));
        yield* this.Stamp((N((N((N(X) + N((N(mathop("sin", (N(direction) + N(this.a)))) * N(30))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(Y) + N((N(mathop("cos", (N(direction) + N(this.a)))) * N(30))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(costume) + S(" hand")));
        yield* this.Stamp((N((N((N(X) + N((N(mathop("sin", (N(direction) - N(this.a)))) * N(30))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(Y) + N((N(mathop("cos", (N(direction) - N(this.a)))) * N(30))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(costume) + S(" hand")));
      }
  }

  // procedure: "Mobile"
  *Mobile(): ScriptGen {
    // モバイル UI の描画と入力。左が移動スティック（Mobile_2[1..2] が基点、[12..13] が
    // スティック変位、[5] が角度）、右がコマンドボタン群（[3..4] が基点）。
    // ボタンの状態は Mobile_2[6..24] の各フラグへ書かれ、All や他スクリプトが読む。
    // 末尾はフリック計測（二乗距離 / FPS_temp → [24]）。
      this.gotoXY(0, 0);
      yield* this.Stamp(G.Mobile_2.item(1), G.Mobile_2.item(2), "100", "Mobile control");
      yield* this.Stamp((N((N(G.Mobile_2.item(1)) - N(39))) + N(G.Mobile_2.item(12))), (N((N(G.Mobile_2.item(2)) - N(5))) + N(G.Mobile_2.item(13))), "100", "Mobile cursor");
      this.a = (N(this.rt.mouse.x) - N(G.Mobile_2.item(1)));
      this.b = (N(this.rt.mouse.y) - N(G.Mobile_2.item(2)));
      if (B((B((compare(mathop("abs", this.a), "92") < 0)) && B((compare(mathop("abs", this.b), "56") < 0))))) {
        this.Mouse_touch = "Mobile control";
        if (B((compare("45", this.b) < 0))) {
          this.Mouse_touch = "Mobile control drag";
        }
        this.c = mathop("sqrt", (N((N((N(this.a) + N(39))) * N((N(this.a) + N(39))))) + N((N((N(this.b) + N(5))) * N((N(this.b) + N(5)))))));
        if (B((compare(this.c, "39") < 0))) {
          this.Mouse_touch = "Mobile stick";
          this.Touch = this.c;
        }
      }
      this.setY((N(G.Mobile_2.item(2)) + N(35)));
      this.setPenSize(20);
      this.a = "7";
      for (let i = 0; i < 3; i++) {
        this.setX((N(G.Mobile_2.item(1)) + N(17)));
        this.setPenColor("#828282");
        this.penDown();
        this.changeXBy(40);
        this.penUp();
        this.changeXBy(20);
        if (B(equals(G.Mobile_2.item(this.a), "1"))) {
          this.setPenColor("#9a0000");
        }
        if (B((B(equals(this.Clicking, "1")) && B((compare(this.distanceToMouse(), "10") < 0))))) {
          if (B(equals(G.Mobile_2.item(this.a), "1"))) {
            G.Mobile_2.replace(this.a, "0");
          } else {
            G.Mobile_2.replace(this.a, "1");
          }
        }
        this.penDown();
        this.penUp();
        this.changeYBy(-26);
        this.a = N(this.a) + N(1);
        if (!this.rt.warpActive) yield;
      }
      this.setEffect("BRIGHTNESS", 100);
      this.setX((N(G.Mobile_2.item(1)) + N(7)));
      this.setPenColor("#828282");
      this.a = "10";
      for (let i = 0; i < 4; i++) {
        this.penDown();
        if (B((B(equals(this.Clicking, "1")) && B((compare(this.distanceToMouse(), "10") < 0))))) {
          if (B((compare("11", this.a) < 0))) {
            G.Mobile_2.replace(6, (N(this.a) - N(8)));
          } else {
            G.Mobile_2.replace(this.a, "1");
          }
        }
        this.penUp();
        yield* this.Draw_text(letterOf("         SF45", this.a), "65", "C", (N(this.x) + N(1)));
        this.changeXBy(22);
        this.a = N(this.a) + N(1);
        if (!this.rt.warpActive) yield;
      }
      this.gotoXY((N(G.Mobile_2.item(1)) + N(37)), (N(G.Mobile_2.item(2)) + N(35)));
      this.a = "0";
      for (let i = 0; i < 3; i++) {
        this.a = N(this.a) + N(1);
        if (B((B(equals(this.Clicking, "1")) && B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(this.x))), "30") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "10") < 0))))))) {
          G.Mobile_2.replace(6, this.a);
        }
        yield* this.Draw_text(this.a, "65", "C", (N(this.x) + N(1)));
        this.changeXBy(-1);
        this.changeYBy(-26);
        if (!this.rt.warpActive) yield;
      }
      this.setEffect("BRIGHTNESS", 0);
      yield* this.Stamp(G.Mobile_2.item(3), G.Mobile_2.item(4), "100", "Mobile command");
      this.setY((N(G.Mobile_2.item(4)) + N(17)));
      this.setPenColor("#828282");
      this.setPenSize(13);
      this.a = "3";
      for (let i = 0; i < 2; i++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const cells = Math.max(0, Math.floor(N(this.a)));
        for (let r = 0; r < cells; r++) {
          this.penDown();
          this.changeXBy(13);
          this.changeYBy(-13);
          this.changeXBy(-13);
          this.changeYBy(13);
          this.penUp();
          this.changeXBy(30);
          if (!this.rt.warpActive) yield;
        }
        this.changeYBy(-30);
        this.a = N(this.a) + N(1);
        if (!this.rt.warpActive) yield;
      }
      this.a = "3";
      this.b = "0";
      this.setY((N(G.Mobile_2.item(4)) + N(10)));
      this.setEffect("BRIGHTNESS", 100);
      for (let i = 0; i < 2; i++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const cells = Math.max(0, Math.floor(N(this.a)));
        for (let r = 0; r < cells; r++) {
          this.b = N(this.b) + N(1);
          if (B((B(equals(this.b, "2")) || B((compare("3", this.b) < 0))))) {
            G.Mobile_2.replace((N(this.b) + N(13)), "0");
          }
          if (B((B(this.rt.mouse.down) && B((B((B((compare((N(this.x) - N(7)), this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, (N(this.x) + N(19))) < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "13") < 0))))))) {
            if (B((B(equals(this.b, "1")) || B(equals(this.b, "3"))))) {
              if (B(equals(this.Clicking, "1"))) {
                G.Mobile_2.replace((N(this.b) + N(13)), "1");
              }
            } else {
              G.Mobile_2.replace((N(this.b) + N(13)), "1");
            }
          }
          yield* this.Draw_text(letterOf("THPZXCV", this.b), "80", "L", this.x);
          this.changeXBy(30);
          if (!this.rt.warpActive) yield;
        }
        this.changeYBy(-30);
        this.a = N(this.a) + N(1);
        if (!this.rt.warpActive) yield;
      }
      this.setEffect("BRIGHTNESS", 0);
      this.a = (N(this.rt.mouse.x) - N(G.Mobile_2.item(3)));
      this.b = (N(this.rt.mouse.y) - N(G.Mobile_2.item(4)));
      if (B((B((compare(mathop("abs", this.a), "61") < 0)) && B((compare(mathop("abs", this.b), "43") < 0))))) {
        this.Mouse_touch = "Mobile command";
        if (B((compare("31", this.b) < 0))) {
          this.Mouse_touch = "Mobile command drag";
        }
      }
      if (B((B(this.rt.mouse.down) && B(equals(this.Mouse_touch, "Shot"))))) {
        G.Mobile_2.replace(24, (N((N((N((N(this.rt.mouse.x) - N(G.Mobile_2.item(21)))) * N((N(this.rt.mouse.x) - N(G.Mobile_2.item(21)))))) + N((N((N(this.rt.mouse.y) - N(G.Mobile_2.item(22)))) * N((N(this.rt.mouse.y) - N(G.Mobile_2.item(22)))))))) / N(G.FPS_temp)));
        G.Mobile_2.replace(21, this.rt.mouse.x);
        G.Mobile_2.replace(22, this.rt.mouse.y);
      } else {
        G.Mobile_2.replace(24, "0");
      }
      G.Mobile_2.replace(23, "0");
      if (B((compare(G.Inventory_2.item(31), "4") < 0))) {
        G.Mobile_2.replace(23, G.Mobile_2.item((N(G.Inventory_2.item(31)) + N(6))));
      }
  }

}
