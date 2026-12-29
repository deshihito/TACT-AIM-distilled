// Pen/All サブモジュール（draw）: ペン描画・テキスト・プレイヤー/マップ/HUD/エフェクト描画
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_Combat } from "./combat.js";

export class Pen_All_Draw extends Pen_All_Combat {
  // procedure: "Draw text %s %s %s %s"
  *Draw_text(text: any, size: any, position: any, X: any): ScriptGen {
      this.Text_cache___scale = (N(size) / N(100));
      this.rotationStyle = "don't rotate";
      if (B((B(equals(position, "R")) || B(equals(position, "C"))))) {
        this.setX(-220);
        this.Font_size___Draw.replace(88, "0");
        const textLen = Math.max(0, Math.floor(N(S(text).length)));
        for (let r = 0; r < textLen; r++) {
          this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
          this.Text_cache___character = letterOf(text, this.Font_size___Draw.item(88));
          if (B(equals(this.Text_cache___character, "`"))) {
            this.setX(X);
            this.changeYBy((N(size) * N(-0.28)));
          } else {
            if (B(equals(this.Text_cache___character, " "))) {
              this.changeXBy((N(size) * N(0.08)));
            } else {
              this.switchCostume((S("Font ") + S(this.Text_cache___character)));
              this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
              this.Text_cache___glyph_width = (N(this.Text_cache___scale) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))));
              this.changeXBy(this.Text_cache___glyph_width);
              this.changeXBy((N(this.Text_cache___glyph_width) + N((N(size) * N(0.02)))));
            }
          }
          if (!this.rt.warpActive) yield;
        }
      }
      yield* this.Pen_mode();
      if (B(equals(position, "R"))) {
        this.setX((N(X) - N((N(this.x) + N(220)))));
      }
      if (B(equals(position, "C"))) {
        this.setX((N(X) - N((N((N(this.x) + N(220))) / N(2)))));
      }
      this.Font_size___Draw.replace(88, "0");
      // 本描画パス（計測パスと同じ走査でスタンプする）。画面外は丸ごと省く
      if (B((B((compare(mathop("abs", this.y), 300) < 0)) && B((B((compare(this.x, 350) < 0)) && B((compare(this.x, -700) > 0))))))) {
        const textLen = Math.max(0, Math.floor(N(S(text).length)));
        for (let r = 0; r < textLen; r++) {
          this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
          this.Text_cache___character = letterOf(text, this.Font_size___Draw.item(88));
          if (B(equals(this.Text_cache___character, "`"))) {
            yield* this.Pen_mode();
            this.setX(X);
            this.changeYBy((N(size) * N(-0.28)));
          } else {
            if (B(equals(this.Text_cache___character, " "))) {
              yield* this.Pen_mode();
              this.changeXBy((N(size) * N(0.08)));
            } else {
              this.switchCostume((S("Font ") + S(this.Text_cache___character)));
              this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
              yield* this.Pen_mode();
              this.Text_cache___glyph_width = (N(this.Text_cache___scale) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))));
              this.changeXBy(this.Text_cache___glyph_width);
              this.switchCostume(this.Font_size___Draw.item(89));
              this.size = N(size);
              if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 300) < 0)) && B((compare(mathop("abs", this.y), 240) < 0))))))) {
                this.stamp();
              }
              yield* this.Pen_mode();
              this.changeXBy((N(this.Text_cache___glyph_width) + N((N(size) * N(0.02)))));
            }
          }
          if (!this.rt.warpActive) yield;
        }
      }
      this.rotationStyle = "all around";
      this.setX(X);
      yield* this.Pen_mode();
  }

  // procedure: "Pen mode"
  *Pen_mode(): ScriptGen {
    // ペン描画用のコスチュームに戻す。size = 1/0 = Infinity は原作の常套で、
    // スタンプ系の前後に挟んで描画状態をリセットする役割。
      this.switchCostume(this.Costume_cache___Pen);
      this.size = N((N(1) / N(0)));
  }

  // procedure: "Draw players %b"
  *Draw_players(UI_closed: any): ScriptGen {
      // 全プレイヤーの走査と描画。CLOUD の 62 フィールドレコードを 1 件ずつ
      // Temp1_2 へ読み（Set player data temp)、次を処理する:
      //   - OtherCP 集計（距離 300 以内の敵の戦闘力。59 番が "0" なら 10000 で数える）
      //   - タレット操作（45 番 = "1" の位置を Menu[73]/[74] へ、32 番の操作文字列で遠隔照準）
      //   - ブロック集計（51 番 = 自分の ID が 5 件超で Block_num が立つ）
      //   - チーム名簿（Team リスト: "2"+リーダーID の見出し + メンバー 4 枠 = 5 件組）
      //   - UI_closed のとき各プレイヤーの本体・武器・ペット・名前を描画し、
      //     狙撃検知（IDY / Menu[90]）と最近接の敵（First number / distance）、
      //     ロックオン候補（IDX）を更新する
      // フィールド番号は Pickupped と同じ 62 項目（3=X, 4=Y, 12=Team, 21=Health,
      // 32=タレット操作， 51=ブロック元， 59=戦闘力， 62=名前）。
      this.rotationStyle = "all around";
      this.a = "0";
      this.First_distance = "99999";
      this.First_number = "0000";
      this.IDX = "99999";
      this.IDY = "99999";
      this.OtherCP = "0";
      G.Menu.replace(73, "-");
      G.Menu.replace(74, "-");
      G.Menu.replace(90, "0");
      G.Menu.replace(93, "0");
      G.Team.deleteAll();
      const records = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
      for (let r = 0; r < records; r++) {
        if (B(!B(equals(G.CLOUD.item((N(this.a) + N(1))), "")))) {
          yield* this.Set_player_data_temp__b();
          const T = this.Temp1_2;
          const dx = (N(T.item(3)) - N(G.X));
          const dy = (N(T.item(4)) - N(G.Y));
          if (B(compare((N((N(dx) * N(dx))) + N((N(dy) * N(dy)))), "90000") < 0)) {
            if (B(!B(equals(G.Team_ID, T.item(12))))) {
              if (B(equals(T.item(59), "0"))) {
                this.OtherCP = N(this.OtherCP) + N(10000);
              } else {
                this.OtherCP = N(this.OtherCP) + N(T.item(59));
              }
            }
          }
          if (B(compare("400", T.item(3)) < 0)) {
            if (B(equals(T.item(45), "1"))) {
              G.Menu.replace(73, T.item(3));
              G.Menu.replace(74, T.item(4));
            }
            if (B(!B(equals(T.item(32), "0000000")))) {
              // タレット遠隔操作: 32 番 = [番号][目標X 3桁][目標Y 3桁]（−500 オフセット、×50 でワールド座標）
              const tBase = (N(letterOf(T.item(32), 1)) * N(15));
              G.Turrets.replace((N(tBase) + N(7)), "0");
              if (B(equals(letterOf(T.item(32), 1), "0"))) {
                G.Turrets.replace((N(tBase) + N(5)), "0");
              } else {
                G.Turrets.replace((N(tBase) + N(4)), T.item(1));
                let tx = (N((N((S(letterOf(T.item(32), 2)) + S((S(letterOf(T.item(32), 3)) + S(letterOf(T.item(32), 4)))))) - N(500))) * N(50));
                let ty = (N((N((S(letterOf(T.item(32), 5)) + S((S(letterOf(T.item(32), 6)) + S(letterOf(T.item(32), 7)))))) - N(500))) * N(50));
                G.Turrets.replace((N(tBase) + N(12)), tx);
                G.Turrets.replace((N(tBase) + N(13)), ty);
                tx = (N(tx) - N(G.Turrets.item((N(tBase) + N(1)))));
                ty = (N(ty) - N(G.Turrets.item((N(tBase) + N(2)))));
                G.Turrets.replace((N(tBase) + N(8)), (N(mathop("atan", (N(tx) / N(ty)))) + N((N((compare(ty, "0") < 0)) * N(180)))));
                G.Turrets.replace((N(tBase) + N(10)), "0");
                const tDist = mathop("sqrt", (N((N(tx) * N(tx))) + N((N(ty) * N(ty)))));
                if (B(equals(Math.round(N(tDist)), "0"))) {
                  G.Turrets.replace((N(tBase) + N(8)), G.Turrets.item((N(tBase) + N(3))));
                }
                if (B(equals(G.Turrets.item((N(tBase) + N(11))), "Cannon"))) {
                  // 仰角は射程（30 + 距離500 ごとに 30）から弾道の2段計算で解く
                  let range = (N(30) + N((N(mathop("floor", (N(tDist) / N(500)))) * N(30))));
                  G.Turrets.replace((N(tBase) + N(9)), range);
                  if (B(equals(Math.round(N(tDist)), "0"))) {
                    G.Turrets.replace((N(tBase) + N(10)), "0");
                  } else {
                    range = (N((N(-1) * N((N(tDist) * N(tDist))))) / N((N(2) * N((N(range) * N(range))))));
                    G.Turrets.replace((N(tBase) + N(10)), (N(90) - N(mathop("atan", (N(mathop("sqrt", (N((N((N(tDist) * N(tDist))) / N((N(4) * N((N(range) * N(range))))))) + N(-1)))) - N((N(tDist) / N((N(2) * N(range))))))))));
                  }
                }
              }
            }
          }
          if (B(equals(T.item(51), G.ID))) {
            G.Menu.replace(93, (N(G.Menu.item(93)) + N(1)));
            if (B(compare("4", G.Menu.item(93)) < 0)) {
              G.Block_num = "1";
            }
          }
          if (B(!B(equals(T.item(28), "0")))) {
            // チーム名簿: 見出し "1"+チームID（未確定）/ "2"+リーダーID（確定）+ 4 枠
            this.UF_list_idx = G.Team.itemNum((S("1") + S(T.item(12))));
            if (B((compare(this.UF_list_idx, 0) > 0))) {
              let slot = this.UF_list_idx;
              this.c = this.UF_list_idx;
              if (B(equals(T.item(1), T.item(12)))) {
                G.Team.replace(slot, (S("2") + S(T.item(1))));
              } else {
                let placed = "0";
                for (let k = 0; k < 4; k++) {
                  slot = N(slot) + N(1);
                  if (B(equals(placed, "0"))) {
                    if (B(equals(G.Team.item(slot), ""))) {
                      placed = "1";
                      G.Team.replace(slot, T.item(1));
                    }
                  }
                  if (!this.rt.warpActive) yield;
                }
              }
            } else {
              this.UF_list_idx = G.Team.itemNum((S("2") + S(T.item(12))));
              if (B((compare(this.UF_list_idx, 0) > 0))) {
                let slot = this.UF_list_idx;
                this.c = this.UF_list_idx;
                let placed = "0";
                for (let k = 0; k < 4; k++) {
                  slot = N(slot) + N(1);
                  if (B(equals(placed, "0"))) {
                    if (B(equals(G.Team.item(slot), ""))) {
                      placed = "1";
                      G.Team.replace(slot, T.item(1));
                    }
                  }
                  if (!this.rt.warpActive) yield;
                }
              } else {
                if (B(equals(T.item(1), T.item(12)))) {
                  G.Team.add((S("2") + S(T.item(1))));
                  G.Team.add("");
                } else {
                  G.Team.add((S("1") + S(T.item(12))));
                  G.Team.add(T.item(1));
                }
                for (let k = 0; k < 3; k++) {
                  G.Team.add("");
                  if (!this.rt.warpActive) yield;
                }
              }
            }
          }
          if (B(UI_closed)) {
            if (B(equals(T.item(1), G.ID))) {
              T.replace(3, G.X);
              T.replace(4, G.Y);
            }
            if (B(compare("0", T.item(21)) < 0)) {
              if (B(compare("400", G.X) < 0) && B(!B(equals(T.item(12), G.Team_ID)))) {
                // 狙撃検知と最近接の敵（自分が対戦側 X > 400 のときだけ）
                this.b = mathop("sqrt", (N((N((N(T.item(3)) - N(G.X))) * N((N(T.item(3)) - N(G.X))))) + N((N((N(T.item(4)) - N(G.Y))) * N((N(T.item(4)) - N(G.Y)))))));
                if (B(equals(T.item(31), G.ID))) {
                  if (B(equals(T.item(44), "1")) || B((B((B(equals(T.item(18), "1")) || B(equals(T.item(26), "1")))) && B(compare(this.b, this.IDY) < 0)))) {
                    if (B(equals(T.item(44), "1"))) {
                      this.IDY = "0";
                    } else {
                      this.IDY = this.b;
                    }
                    G.Menu.replace(90, "1");
                    G.Sniping_player = T.item(1);
                  }
                }
                if (B(compare(this.b, this.First_distance) < 0)) {
                  this.First_distance = this.b;
                  this.First_number = T.item(1);
                }
              }
              this.b = (N(100) * N(G.Zoom_temp));
              yield* this.Pen_mode();
              if (B(compare("0", T.item(13)) < 0)) {
                // レーザーサイトの線（US-144 は緑、それ以外は赤。ランチャーは手元オフセット 9）
                this.setPenSize(4);
                if (B(equals(G.Weapon_name.item(T.item(17)), "US-144"))) {
                  this.setPenColor("#00ff6a");
                  this.setPenParam(S("transparency"), 100);
                  this.gotoXY((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                } else {
                  this.setPenColor("#ff0000");
                  this.setPenParam(S("transparency"), 100);
                  if (B(S(G.Item_list.item((N(G.Weapon.item(T.item(17))) + N(1)))).toLowerCase().includes(S("ランチャー")))) {
                    this.c = "9";
                  } else {
                    this.c = "7";
                  }
                  this.gotoXY((N((N((N(T.item(3)) + N((N(mathop("sin", (N(T.item(5)) + N(90)))) * N(this.c))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N((N(mathop("cos", (N(T.item(5)) + N(90)))) * N(this.c))))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                }
                this.pointInDirection(T.item(5));
                this.moveSteps(35);
                this.penDown();
                this.setPenParam(S("transparency"), 40);
                this.moveSteps((N(T.item(13)) * N(G.Zoom_temp)));
                this.penUp();
              }
              this.gotoXY((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
              if (B(compare(mathop("abs", this.x), "280") < 0) && B(compare(mathop("abs", this.y), "200") < 0)) {
                this.c = mathop("sqrt", (N((N((N(T.item(3)) - N(G.X))) * N((N(T.item(3)) - N(G.X))))) + N((N((N(T.item(4)) - N(G.Y))) * N((N(T.item(4)) - N(G.Y)))))));
                if (B(compare("400", T.item(3)) < 0) && B(equals(T.item(16), "1"))) {
                  // 対戦中で行動中: 水色のオーラ
                  this.setPenColor("#00f2ff");
                  this.setPenSize((N(75) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 50);
                  this.penDown();
                  this.penUp();
                } else {
                  if (B(equals(T.item(1), G.ID))) {
                    this.setPenColor("#0f4d00");
                    this.setPenSize((N(90) * N(G.Zoom_temp)));
                    this.setPenParam(S("transparency"), (N(100) / N((N(180) / N((N(180) - N(G.Bush_buff)))))));
                    this.penDown();
                    this.penUp();
                  }
                  if (B(equals(T.item(18), "1"))) {
                    this.setPenColor("#ff00dc");
                    this.setPenSize((N(75) * N(G.Zoom_temp)));
                    this.setPenParam(S("transparency"), (N((N(100) - N(T.item(23)))) + N((N(100) / N((N((N(G.Character_2.item((N(G.Character) + N(7)))) * N(G.Buff_effect.item(9)))) / N(this.c)))))));
                    this.penDown();
                    this.penUp();
                  }
                }
                // 透明度: 味方かロビー側なら 19 番 × 0.7、敵は距離で隠蔽が解ける式
                if (B(equals(T.item(12), G.Team_ID)) || B(compare(G.X, "400") < 0)) {
                  this.e = (N(T.item(19)) * N(0.7));
                } else {
                  if (B(compare("75", this.c) < 0)) {
                    this.c = "75";
                  }
                  this.e = (N((N(T.item(19)) + N(1))) - N((N(G.Hide_ghost) * N((N(0.3) / N((N(75) / N((N(75) - N(this.c))))))))));
                }
                this.setEffect("GHOST", this.e);
                this.d = G.Character_2.item((N(T.item(15)) + N(1)));
                if (B(!B(equals(T.item(46), "-1")))) {
                  // ペット: リード線 + コスチュームの存在確認でアニメフレームを探す
                  // （"~名前" が無ければ "~名前1", "2"... と連番を探す原作の方式）
                  this.c = "-";
                  this.gotoXY((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.setPenColor("#000000");
                  this.setPenSize(5);
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.setPenParam(S("transparency"), (N(70) + N((N(30) / N((N(100) / N(this.e)))))));
                  if (B(equals(T.item(1), G.ID))) {
                    this.gotoXY((N((N(G.Pet_x) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(G.Pet_y) - N(G.Camera_y))) * N(G.Zoom_temp)));
                  } else {
                    this.gotoXY((N((N((N(T.item(3)) + N(T.item(47)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(48)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  }
                  this.penUp();
                  this.pointInDirection(T.item(49));
                  while (!B(equals(this.c, "0"))) {
                    this.f = G.Pet_data.item((N((N(T.item(46)) * N(10))) + N(1)));
                    if (B(equals(this.c, "1"))) {
                      this.g = N(this.g) + N(1);
                      this.switchCostume(this.Costume_cache___Pen);
                      this.switchCostume((S("~") + S((S(this.f) + S(this.g)))));
                      if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                        this.c = "0";
                      } else {
                        if (B(equals(this.costumeNumberName("name"), "~uk-4002"))) {
                          this.pointInDirection((N(0) - N(this.direction)));
                        }
                      }
                    }
                    if (B(equals(this.c, "-"))) {
                      this.switchCostume(this.Costume_cache___Pen);
                      this.switchCostume((S("~") + S(this.f)));
                      if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                        this.c = "1";
                        this.g = "1";
                        this.switchCostume(this.Costume_cache___Pen);
                        this.switchCostume((S("~") + S((S(this.f) + S("1")))));
                      } else {
                        this.c = "0";
                      }
                    }
                    if (B(!B(equals(this.costumeNumberName("name"), "Pen")))) {
                      yield* this.Stamp(this.x, this.y, this.b, this.costumeNumberName("name"));
                    }
                    if (!this.rt.warpActive) yield;
                  }
                }
                this.gotoXY((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                if (B(!B(equals(T.item(1), G.ID)))) {
                  if (B(compare("400", T.item(3)) < 0)) {
                    // バフ/デバフの個数だけアイコンを回して置く
                    this.pointInDirection((N(this.rt.timer()) * N(80)));
                    if (B(compare("0", T.item(52)) < 0)) {
                      const buffs = Math.max(0, Math.floor(N(T.item(52))));
                      for (let k = 0; k < buffs; k++) {
                        yield* this.Stamp(this.x, this.y, this.b, "Buff");
                        this.turnRight(90);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                    this.pointInDirection((N((N(this.rt.timer()) * N(80))) + N(45)));
                    if (B(compare("0", T.item(53)) < 0)) {
                      const debuffs = Math.max(0, Math.floor(N(T.item(53))));
                      for (let k = 0; k < debuffs; k++) {
                        yield* this.Stamp(this.x, this.y, this.b, "Debuff");
                        this.turnRight(90);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                  }
                }
                this.c = G.Weapon_name.item(T.item(17));
                this.pointInDirection(T.item(11));
                if (B(equals(T.item(45), "1"))) {
                  // 特殊武器（車両・ガーディアン・シールドキャノン）は専用スプライトで描く
                  if (B(equals(this.c, "戦車主砲")) || B((B(equals(this.c, "戦車重機関銃")) || B(equals(this.c, "戦車発火弾"))))) {
                    yield* this.Stamp((N((N((N(T.item(3)) + N(T.item(9)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(10)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank hand2");
                    this.pointInDirection(T.item(8));
                    yield* this.Stamp((N((N((N(T.item(3)) + N(T.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank hand1");
                    this.pointInDirection(T.item(5));
                    yield* this.Stamp((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank body");
                  } else {
                    if (B(equals(this.c, "ガーディアンスラッシュ")) || B((B(equals(this.c, "ガーディアンクイック")) || B(equals(this.c, "ガーディアンバースト"))))) {
                      yield* this.Stamp((N((N((N(T.item(3)) + N((N(T.item(9)) * N(2))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N((N(T.item(10)) * N(2))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian hand2");
                      this.pointInDirection(T.item(8));
                      yield* this.Stamp((N((N((N(T.item(3)) + N((N(T.item(6)) * N(2))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N((N(T.item(7)) * N(2))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian hand1");
                      this.pointInDirection(T.item(5));
                      yield* this.Stamp((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian body");
                    } else {
                      if (B(equals(this.c, "シールドキャノン")) || B((B(equals(this.c, "シールドバッシュ")) || B(equals(this.c, "シールドファンネル"))))) {
                        this.pointInDirection(T.item(8));
                        yield* this.Stamp((N((N((N(T.item(3)) + N(T.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Shield Cannon");
                        this.pointInDirection(T.item(5));
                        yield* this.Stamp((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Shield Cannon body");
                      } else {
                      }
                    }
                  }
                } else {
                  // 通常: 手（25 番で + 版）→ 武器 → 体の順に重ねる
                  this.switchCostume(this.Costume_cache___Pen);
                  if (B(equals(T.item(25), "1"))) {
                    this.switchCostume((S(this.d) + S(" hand+")));
                  }
                  if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                    this.f = "";
                  } else {
                    this.f = "+";
                  }
                  yield* this.Stamp((N((N((N(T.item(3)) + N(T.item(9)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(10)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S((S(" hand") + S(this.f)))));
                  if (B(!B(equals(this.d, "The Player")))) {
                    yield* this.Stamp(this.x, this.y, this.b, (S("<") + S(this.c)));
                  }
                  this.gotoXY((N((N((N(T.item(3)) + N(T.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(T.item(4)) + N(T.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.pointInDirection(T.item(8));
                  yield* this.Stamp(this.x, this.y, this.b, (S(this.d) + S((S(" hand") + S(this.f)))));
                  if (B(!B(equals(this.d, "The Player")))) {
                    this.h = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + N(1)));
                    if (B(S(this.h).toLowerCase().includes(S("物理")))) {
                      if (B(equals(T.item(27), "1"))) {
                        this.moveSteps((N(35) * N(G.Zoom_temp)));
                        this.switchCostume((S(":") + S(this.c)));
                        this.size = N(this.b);
                        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
                          this.stamp();
                        }
                        yield* this.Pen_mode();
                        this.moveSteps((N(-35) * N(G.Zoom_temp)));
                      }
                    }
                    if (B(S(this.h).toLowerCase().includes(S("オーバーヒート")))) {
                      if (B(equals(T.item(27), "0"))) {
                        this.switchCostume((S("×") + S(this.c)));
                      } else {
                        this.switchCostume(this.c);
                      }
                    } else {
                      this.switchCostume(this.c);
                    }
                    this.size = N(this.b);
                    if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
                      this.stamp();
                    }
                    yield* this.Pen_mode();
                  }
                  this.pointInDirection(T.item(5));
                  if (B(equals(T.item(25), "1"))) {
                    yield* this.Stamp((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S(" body+")));
                  } else {
                    yield* this.Stamp((N((N(T.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S(" body")));
                  }
                }
                if (B(equals(Math.round(N(G.Menu.item(69))), "520"))) {
                  // ロックオン候補: マウスに一番近い敵
                  this.h = this.distanceToMouse();
                  if (B(!B(equals(T.item(12), G.Team_ID)))) {
                    if (B(compare(this.h, (N(130) * N(G.Zoom_temp))) < 0)) {
                      if (B(compare("0", G.Health) < 0)) {
                        if (B(compare(this.h, this.IDX) < 0)) {
                          this.IDX = this.h;
                          G.Lock_on_player = T.item(1);
                        }
                      }
                    }
                  }
                }
                this.changeYBy((N(35) * N(G.Zoom_temp)));
                this.setEffect("BRIGHTNESS", -100);
                this.e = N(this.e) + N(2);
                if (B(compare("400", T.item(3)) < 0) && B((B(!B(equals(T.item(1), G.ID))) && B((B(equals(T.item(12), G.Team_ID)) || B((B(equals(G.Character_name, "Cat Bot")) && B(equals(G.Scoping, "1"))))))))) {
                  // 味方（または Cat Bot でスコープ中）の体力バー
                  if (B(equals(T.item(12), G.Team_ID))) {
                    this.f = "0";
                    this.g = "0";
                  } else {
                    this.g = (N((N(3) / N((N(100) / N(G.Menu.item(21)))))) * N(G.Zoom_temp));
                    this.f = random((N(0) - N(this.g)), this.g);
                    this.g = random((N(0) - N(this.g)), this.g);
                  }
                  this.changeXBy(this.f);
                  this.changeYBy(this.g);
                  this.setPenColor("#272727");
                  this.setPenSize((N(12) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 100);
                  this.changeXBy((N(-26) * N(G.Zoom_temp)));
                  this.penDown();
                  this.setPenParam(S("transparency"), this.e);
                  this.changeXBy((N(52) * N(G.Zoom_temp)));
                  this.penUp();
                  this.changeXBy((N(-52) * N(G.Zoom_temp)));
                  this.changeXBy((N(this.f) * N(-2)));
                  this.changeYBy((N(this.g) * N(-2)));
                  this.setPenColor("#2aff00");
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.setPenParam(S("transparency"), this.e);
                  this.changeXBy((N((N(52) / N((N(T.item(22)) / N(T.item(21)))))) * N(G.Zoom_temp)));
                  this.penUp();
                  this.changeXBy((N((N(26) + N((N(-52) / N((N(T.item(22)) / N(T.item(21)))))))) * N(G.Zoom_temp)));
                  this.changeXBy(this.f);
                  this.changeYBy(this.g);
                  this.changeYBy((N(13) * N(G.Zoom_temp)));
                }
                if (B(equals(T.item(34), "00"))) {
                  // チャット表示タイマーの減算と掃除（Chat_user は [ID, 残り] の組）
                  this.UF_list_idx = this.Chat_user.itemNum(T.item(1));
                  if (B((compare(this.UF_list_idx, 0) > 0))) {
                    this.f = this.UF_list_idx;
                    this.Chat_user.replace((N(this.f) + N(1)), (N(this.Chat_user.item((N(this.f) + N(1)))) - N(G.FPS_temp)));
                    if (B(compare(this.Chat_user.item((N(this.f) + N(1))), "1") < 0)) {
                      for (let k = 0; k < 2; k++) {
                        this.Chat_user.delete(this.f);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                  }
                }
                if (B(equals(T.item(33), "1"))) {
                  this.setPenColor("#ffffff");
                  this.setPenSize((N(18) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 100);
                  this.changeXBy((N(-36) * N(G.Zoom_temp)));
                  this.penDown();
                  this.setPenParam(S("transparency"), this.e);
                  this.changeXBy((N(72) * N(G.Zoom_temp)));
                  this.penUp();
                  this.changeXBy((N(-36) * N(G.Zoom_temp)));
                }
                if (B(!B(S(T.item(G.Number_of_data)).toLowerCase().includes(S("!"))))) {
                  if (B(compare(this.h, "15") < 0) && B(equals(G.Not_hit, "1"))) {
                    // マウスが近いダミーモード時: ランクプレート + クリックでプロフィール
                    this.setEffect("BRIGHTNESS", 0);
                    this.pointInDirection(90);
                    yield* this.Stamp(this.x, this.y, (N(55) * N(G.Zoom_temp)), (S("Rank plate") + S(T.item(35))));
                    if (B(compare(T.item(3), "400") < 0)) {
                      if (B(equals(this.Clicking, "1"))) {
                        this.Touch = T.item(1);
                        this.Mouse_touch = "Player profile";
                      }
                    }
                  } else {
                    if (B(!B(equals(T.item(28), "0")))) {
                      this.setEffect("BRIGHTNESS", 0);
                      this.setEffect("COLOR", (N(G.Team_color_2.item(T.item(28))) * N(2)));
                    }
                    if (B(equals(G.Lag_cutter, "0")) || B((B(equals(G.Lag_cutter, "1")) && B(equals(T.item(12), G.Team_ID))))) {
                      // 名前の描画幅をフォント実測で積算（最小 94）
                      this.c = "0";
                      this.d = "0";
                      const nameLen = Math.max(0, Math.floor(N(S(T.item(G.Number_of_data)).length)));
                      for (let k = 0; k < nameLen; k++) {
                        this.c = N(this.c) + N(1);
                        this.switchCostume((S("Font ") + S(letterOf(T.item(G.Number_of_data), this.c))));
                        this.d = N(this.d) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
                        if (!this.rt.warpActive) yield;
                      }
                      if (B(compare(this.d, "94") < 0)) {
                        this.d = "94";
                      }
                      yield* this.Draw_text(T.item(G.Number_of_data), (N((N((N(65.8) / N(this.d))) * N(100))) * N(G.Zoom_temp)), "C", this.x);
                    }
                  }
                }
                this.rotationStyle = "all around";
                this.setEffect("BRIGHTNESS", 0);
                this.setEffect("GHOST", 0);
                this.setEffect("COLOR", 0);
              }
            }
          }
        }
        this.a = N(this.a) + N(G.Number_of_data);
        if (!this.rt.warpActive) yield;
      }
      // チームカラーの解散判定: リーダーの自分にメンバーが居なければ時間切れで解散
      if (B(!B(equals(G.Team_color, "0"))) && B(equals(G.ID, G.Team_ID))) {
        if (B(equals(G.Team.item((N(G.Team.itemNum((S("2") + S(G.ID)))) + N(1))), ""))) {
          if (B(equals(G.TEAMMODE, "0"))) {
            yield* this.CSM_menu("43", "-1", "C", "0");
            if (B(compare(G.Menu.item(43), "1") < 0)) {
              G.Team_color = "0";
              G.Team_ID = G.ID;
            }
          }
        } else {
          G.Menu.replace(43, "3600");
        }
      }
      yield* this.Pen_mode();
  }

  // procedure: "Set player data temp [b]"
  *Set_player_data_temp__b(): ScriptGen {
    // a が指すレコード（CLOUD の a+1 .. a+Number_of_data）を Temp1_2 へ丸ごとコピーする。
      this.Temp1_2.deleteAll();
      this.b = "0";
      const fields = Math.max(0, Math.floor(N(G.Number_of_data)));
      for (let r = 0; r < fields; r++) {
        this.b = N(this.b) + N(1);
        this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(this.b))));
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw square" (warp)
  *Draw_square(): ScriptGen {
    this.rt.pushWarp();
    try {
    // 画面にグリッド線（50px 間隔）を引く（warp）。カメラ位置の mod 50 でスクロールに追随する。
        this.a = mathop("floor", (N((N((N(-240) / N(G.Zoom_temp))) + N(25))) / N(50)));
        this.setPenColor("#b5b5b5");
        this.setPenSize((N(2) * N(G.Zoom_temp)));
        this.Render_cache___grid_offset = mod((N(0) - N(G.All_camera_x)), 50);
        const vLines = Math.max(0, Math.floor(N((N((N(mathop("abs", this.a)) * N(2))) + N(1)))));
        for (let r = 0; r < vLines; r++) {
          this.Render_cache___grid_coordinate = (N((N((N((N(this.a) * N(50))) - N(25))) + N(this.Render_cache___grid_offset))) * N(G.Zoom_temp));
          this.gotoXY(this.Render_cache___grid_coordinate, 180);
          this.penDown();
          this.gotoXY(this.Render_cache___grid_coordinate, -180);
          this.penUp();
          this.a = N(this.a) + N(1);
          if (!this.rt.warpActive) yield;
        }
        this.a = mathop("floor", (N((N((N(180) / N(G.Zoom_temp))) + N(25))) / N(50)));
        this.Render_cache___grid_offset = mod((N(0) - N(G.All_camera_y)), 50);
        const hLines = Math.max(0, Math.floor(N((N((N(this.a) * N(2))) + N(1)))));
        for (let r = 0; r < hLines; r++) {
          this.Render_cache___grid_coordinate = (N((N((N((N(this.a) * N(50))) - N(25))) + N(this.Render_cache___grid_offset))) * N(G.Zoom_temp));
          this.gotoXY(-240, this.Render_cache___grid_coordinate);
          this.penDown();
          this.gotoXY(240, this.Render_cache___grid_coordinate);
          this.penUp();
          this.a = N(this.a) + N(-1);
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Draw wall & object %s %s %s %s %s %s"
  // 17.1 で mod wall 系のゲート/キャッシュ判定が前段に追加され構造が大きく
  // 変わったため、この手順は生成コードのまま取り込んだ（蒸留の表化は未実施）。
  *Draw_wall___object(size: any, Max_X: any, Max_Y: any, X: any, Y: any, Zoom_temp: any): ScriptGen {
      this.Wall_position.deleteAll();
      this.a = "0";
      yield* this.Pen_mode();
      if (B((!B((compare("400", G.X) < 0))))) {
        this.mod_wall_c_min = "-999999";
        this.mod_wall_c_max = "9";
      } else {
        if (B((compare(G.X, "450") < 0))) {
          this.mod_wall_c_min = "-999999";
          this.mod_wall_c_max = "999999";
        } else {
          this.mod_wall_c_min = "8";
          this.mod_wall_c_max = "999999";
        }
      }
      if (B((compare(this.Laser_sight.length, 0) > 0))) {
        this.mod_wall_gate_types = "04 05 11 16 17 23 28 01 06 20 21 22 24";
      } else {
        this.mod_wall_gate_types = "04 05 11 16 17 23 28";
      }
      if (B((compare(this.Laser_sight.length, 0) > 0))) {
        if (B((B((!B((compare(400, G.All_camera_x) < 0)))) && B((!B((compare(400, G.X) < 0))))))) {
          this.mod_wall_new_mode = 0;
        } else {
          if (B((B((compare(G.All_camera_x, 1300) > 0)) && B((compare(G.X, 1300) > 0))))) {
            this.mod_wall_new_mode = 2;
          } else {
            this.mod_wall_new_mode = 1;
          }
        }
        if (B((!B(equals(G.Wall___object.length, this.mod_wall_cached_len))))) {
          this.mod_wall_battle_start = G.Wall___object.length;
          this.mod_wall_battle_end = G.Wall___object.length;
          this.mod_wall_lobby_end = G.Wall___object.length;
          this.a = 0;
          const _cnt87 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep87 = 0; _rep87 < _cnt87; _rep87++) {
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            if (B((B((compare(this.c, 8) > 0)) && B(equals(this.mod_wall_lobby_end, G.Wall___object.length))))) {
              this.mod_wall_lobby_end = this.a;
            }
            if (B((compare(this.c, 26) > 0))) {
              if (B(equals(this.mod_wall_battle_start, G.Wall___object.length))) {
                this.mod_wall_battle_start = this.a;
              }
              this.mod_wall_battle_end = (N(this.a) + N(7));
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          this.mod_wall_cached_len = G.Wall___object.length;
          this.mod_wall_timer_battle = 0;
        }
        if (B((!B(equals(this.mod_wall_new_mode, this.mod_wall_mode))))) {
          if (B((!B(equals(this.mod_wall_new_mode, 0))))) {
            if (B((compare(this.mod_wall_timer_battle, 0) > 0))) {
              this.a = 0;
              const _cnt88 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
              for (let _rep88 = 0; _rep88 < _cnt88; _rep88++) {
                this.b = G.Wall___object.item((N(this.a) + N(2)));
                if (B(equals(S(this.b).length, 1))) {
                  this.b = (S("0") + S(this.b));
                }
                this.c = G.Wall___object.item((N(this.a) + N(3)));
                if (B((B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase())) && B((compare(this.c, 26) > 0))))) {
                  G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(this.mod_wall_timer_battle)));
                }
                this.a = N(this.a) + N(7);
                if (!this.rt.warpActive) yield;
              }
            }
            this.mod_wall_timer_battle = 0;
          }
          if (B((!B(equals(this.mod_wall_new_mode, 2))))) {
            if (B((compare(this.mod_wall_timer_lobby, 0) > 0))) {
              this.a = 0;
              const _cnt89 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
              for (let _rep89 = 0; _rep89 < _cnt89; _rep89++) {
                this.b = G.Wall___object.item((N(this.a) + N(2)));
                if (B(equals(S(this.b).length, 1))) {
                  this.b = (S("0") + S(this.b));
                }
                this.c = G.Wall___object.item((N(this.a) + N(3)));
                if (B((B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase())) && B((compare(this.c, 9) < 0))))) {
                  G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(this.mod_wall_timer_lobby)));
                }
                this.a = N(this.a) + N(7);
                if (!this.rt.warpActive) yield;
              }
            }
            this.mod_wall_timer_lobby = 0;
          }
          this.mod_wall_mode = this.mod_wall_new_mode;
        }
        if (B(equals(this.mod_wall_mode, 0))) {
          this.mod_wall_timer_battle = N(this.mod_wall_timer_battle) + N(G.FPS_temp);
        }
        if (B(equals(this.mod_wall_mode, 2))) {
          this.mod_wall_timer_lobby = N(this.mod_wall_timer_lobby) + N(G.FPS_temp);
        }
        if (B(equals(this.mod_wall_mode, 2))) {
          this.a = this.mod_wall_lobby_end;
        } else {
          this.a = 0;
        }
        while (!B((!B((compare(this.a, G.Wall___object.length) < 0))))) {
          this.b = G.Wall___object.item((N(this.a) + N(2)));
          this.c = G.Wall___object.item((N(this.a) + N(3)));
          if (B(equals(S(this.b).length, "1"))) {
            this.b = (S("0") + S(this.b));
          }
          yield* this.mod_wall_effect();
          this.IDX = (N(G.Wall___object.item((N(this.a) + N(3)))) - N(X));
          if (B((B((compare(mathop("abs", this.IDX), Max_X) < 0)) || B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))))) {
            if (B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(G.FPS_temp)));
            }
            this.IDY = (N(G.Wall___object.item((N(this.a) + N(4)))) - N(Y));
            if (B((B((compare(mathop("abs", this.IDX), Max_X) < 0)) && B((compare(mathop("abs", this.IDY), Max_Y) < 0))))) {
              this.gotoXY((N(this.IDX) * N(Zoom_temp)), (N(this.IDY) * N(Zoom_temp)));
              this.pointInDirection(90);
              if (B(equals(this.b, "07"))) {
                this.switchCostume("Warp1");
                yield* this.Set_size(size, this.costumeNumberName("name"));
                this.stamp();
                if (B(equals(G.Lag_cutter, "0"))) {
                  this.switchCostume("Warp2");
                  this.setEffect("GHOST", (N((N(mathop("sin", G.Wall___object.item((N(this.a) + N(5))))) * N(20))) + N(20)));
                  this.stamp();
                  this.setEffect("GHOST", 0);
                  G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) + N(5)));
                }
              } else {
                if (B(equals(this.b, "02"))) {
                  if (B(equals(G.Lag_cutter, "0"))) {
                    this.b = "0";
                    this.Temp1_2.deleteAll();
                    const _cnt90 = Math.max(0, Math.floor(N(7)));
                    for (let _rep90 = 0; _rep90 < _cnt90; _rep90++) {
                      this.b = N(this.b) + N(1);
                      this.Temp1_2.add(G.Wall___object.item((N(this.a) + N(this.b))));
                      if (!this.rt.warpActive) yield;
                    }
                    this.IDX = (N((N(this.Temp1_2.item(3)) * N(50))) - N(G.X));
                    this.IDY = (N((N(this.Temp1_2.item(4)) * N(50))) - N(G.Y));
                    this.b = "0";
                    this.First_distance = "999999999";
                    const _cnt91 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
                    for (let _rep91 = 0; _rep91 < _cnt91; _rep91++) {
                      if (B(equals(G.CLOUD.item((N(this.b) + N(16))), "1"))) {
                        this.c = (N((N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))))) + N((N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50))))))));
                        if (B((compare(this.c, this.First_distance) < 0))) {
                          this.First_distance = this.c;
                        }
                      }
                      this.b = N(this.b) + N(G.Number_of_data);
                      if (!this.rt.warpActive) yield;
                    }
                    if (B((compare(this.First_distance, "16900") < 0))) {
                      if (B((compare(this.Temp1_2.item(6), "100") < 0))) {
                        this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(810) / N(G.FPS)))));
                        this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(300) / N(G.FPS)))));
                        this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(-300) / N(G.FPS)))));
                      } else {
                        this.Temp1_2.replace(5, "270");
                        this.Temp1_2.replace(6, "100");
                        this.Temp1_2.replace(7, "0");
                      }
                    } else {
                      if (B((compare("0", this.Temp1_2.item(6)) < 0))) {
                        this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(810) / N(G.FPS)))));
                        this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(-300) / N(G.FPS)))));
                        this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(300) / N(G.FPS)))));
                      } else {
                        this.Temp1_2.replace(5, "0");
                        this.Temp1_2.replace(6, "0");
                        this.Temp1_2.replace(7, "100");
                      }
                    }
                    this.pointInDirection(this.Temp1_2.item(5));
                    this.setEffect("GHOST", this.Temp1_2.item(6));
                    this.switchCostume(this.Costume_cache___Door);
                    yield* this.Set_size((N((N(this.Temp1_2.item(7)) + N(3))) * N(G.Zoom_temp)), this.costumeNumberName("name"));
                    this.stamp();
                    this.setEffect("GHOST", 0);
                    this.b = "0";
                    const _cnt92 = Math.max(0, Math.floor(N(7)));
                    for (let _rep92 = 0; _rep92 < _cnt92; _rep92++) {
                      this.b = N(this.b) + N(1);
                      G.Wall___object.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
                      if (!this.rt.warpActive) yield;
                    }
                  }
                } else {
                  if (B(equals(this.b, "01"))) {
                    this.switchCostume(this.Costume_cache___Wall);
                  } else {
                    if (B(equals(this.b, "03"))) {
                      this.switchCostume(this.Costume_cache___Bush);
                    } else {
                      if (B(equals(this.b, "04"))) {
                        this.switchCostume("Map pointer");
                      } else {
                        if (B(equals(this.b, "05"))) {
                          this.switchCostume("PVP manager");
                        } else {
                          if (B(equals(this.b, "06"))) {
                            this.switchCostume(this.Costume_cache___Spike_wall);
                          } else {
                            if (B(equals(this.b, "08"))) {
                              this.switchCostume("Auto buffer");
                            } else {
                              if (B(equals(this.b, "09"))) {
                                this.switchCostume("Teaming machine");
                              } else {
                                if (B(equals(this.b, "10"))) {
                                  this.switchCostume("Information base");
                                } else {
                                  if (B(equals(this.b, "11"))) {
                                    this.switchCostume("Locker");
                                  } else {
                                    if (B(equals(this.b, "12"))) {
                                      this.switchCostume("Minigame hub1");
                                    } else {
                                      if (B(equals(this.b, "13"))) {
                                        this.switchCostume("Minigame hub2");
                                      } else {
                                        if (B(equals(this.b, "14"))) {
                                          this.switchCostume("Telescope");
                                        } else {
                                          if (B(equals(this.b, "15"))) {
                                            if (B((compare("0", G.Wall___object.item((N(this.a) + N(6)))) < 0))) {
                                              this.switchCostume("Skill spot0");
                                            } else {
                                              this.switchCostume("Skill spot1");
                                            }
                                          } else {
                                            if (B(equals(this.b, "16"))) {
                                              this.switchCostume("Reporter");
                                            } else {
                                              if (B(equals(this.b, "17"))) {
                                                this.switchCostume("Computer");
                                              } else {
                                                if (B(equals(this.b, "18"))) {
                                                  this.switchCostume(this.Costume_cache___Grid_wall);
                                                } else {
                                                  if (B(equals(this.b, "19"))) {
                                                    this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                    this.switchCostume("Booster");
                                                  } else {
                                                    if (B(equals(this.b, "25"))) {
                                                      this.switchCostume("Shield");
                                                    } else {
                                                      if (B(equals(this.b, "26"))) {
                                                        this.switchCostume("Record player");
                                                      } else {
                                                        if (B(equals(this.b, "27"))) {
                                                          this.switchCostume(this.Costume_cache___Mud);
                                                        } else {
                                                          if (B(S("20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
                                                            this.c = (N((compare(G.Wall___object.item((N(this.a) + N(6))), "0") < 0)) + N(0));
                                                            if (B(equals(this.b, "20"))) {
                                                              this.switchCostume((S("Flash wall") + S(this.c)));
                                                            }
                                                            if (B(equals(this.b, "21"))) {
                                                              this.switchCostume((S("Heal wall") + S(this.c)));
                                                            }
                                                            if (B(equals(this.b, "22"))) {
                                                              this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                              if (B(equals(mod(this.direction, 90), "0"))) {
                                                                yield* this.Set_size(size, "Wall");
                                                              } else {
                                                                yield* this.Set_size(size, "Laser wall");
                                                              }
                                                              this.stamp();
                                                              this.switchCostume((S("Laser wall") + S(this.c)));
                                                            }
                                                            if (B(equals(this.b, "23"))) {
                                                              this.switchCostume((S("Warp floor") + S(this.c)));
                                                              yield* this.Set_size(size, this.costumeNumberName("name"));
                                                              this.stamp();
                                                              this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                              this.switchCostume("Warp light");
                                                              this.setEffect("GHOST", (N(100) - N((N(100) / N((N(2250) / N(G.Wall___object.item((N(this.a) + N(5))))))))));
                                                            }
                                                            if (B(equals(this.b, "24"))) {
                                                              this.switchCostume((S("Energy wall") + S(this.c)));
                                                            }
                                                            if (B(equals(this.b, "28"))) {
                                                              yield* this.Set_size(size, "Wall");
                                                              this.stamp();
                                                              this.switchCostume((S("Team gem") + S(this.c)));
                                                              this.setEffect("BRIGHTNESS", (N(50) / N((N(G.TEAMMODE_2.item(24)) / N(G.Wall___object.item((N(this.a) + N(7))))))));
                                                              this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item((N(8) + N((compare("64", G.Wall___object.item((N(this.a) + N(3)))) < 0)))))) * N(2)));
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  yield* this.Set_size(size, this.costumeNumberName("name"));
                  this.stamp();
                  this.clearEffects();
                }
              }
              yield* this.Pen_mode();
            }
          }
          this.a = N(this.a) + N(7);
          if (B((B(equals(this.mod_wall_mode, 0)) && B(equals(this.a, this.mod_wall_battle_start))))) {
            this.a = this.mod_wall_battle_end;
          }
          if (!this.rt.warpActive) yield;
        }
      } else {
        if (B((!B(equals(G.Wall___object.length, this.mod_wall_col_cached_len))))) {
          this.mod_wall_col_offsets.deleteAll();
          this.mod_wall_col_starts.deleteAll();
          this.mod_wall_col_cursor.deleteAll();
          this.mod_wall_timer_offsets.deleteAll();
          this.mod_wall_gate_offsets.deleteAll();
          this.mod_wall_col_min = 999999;
          this.mod_wall_col_max = -999999;
          this.a = 0;
          const _cnt93 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep93 = 0; _rep93 < _cnt93; _rep93++) {
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            if (B((compare(this.c, this.mod_wall_col_min) < 0))) {
              this.mod_wall_col_min = this.c;
            }
            if (B((compare(this.c, this.mod_wall_col_max) > 0))) {
              this.mod_wall_col_max = this.c;
            }
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, 1))) {
              this.b = (S("0") + S(this.b));
            }
            if (B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.mod_wall_timer_offsets.add(this.a);
            }
            if (B(S("04 05 11 16 17 23 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.mod_wall_gate_offsets.add(this.a);
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          const _cnt94 = Math.max(0, Math.floor(N((N((N(this.mod_wall_col_max) - N(this.mod_wall_col_min))) + N(2)))));
          for (let _rep94 = 0; _rep94 < _cnt94; _rep94++) {
            this.mod_wall_col_starts.add(0);
            if (!this.rt.warpActive) yield;
          }
          this.a = 0;
          const _cnt95 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep95 = 0; _rep95 < _cnt95; _rep95++) {
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            this.e = (N((N(this.c) - N(this.mod_wall_col_min))) + N(1));
            this.mod_wall_col_starts.replace(this.e, (N(this.mod_wall_col_starts.item(this.e)) + N(1)));
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          this.d = 1;
          this.e = 1;
          const _cnt96 = Math.max(0, Math.floor(N((N((N(this.mod_wall_col_max) - N(this.mod_wall_col_min))) + N(1)))));
          for (let _rep96 = 0; _rep96 < _cnt96; _rep96++) {
            this.f = this.mod_wall_col_starts.item(this.e);
            this.mod_wall_col_starts.replace(this.e, this.d);
            this.d = N(this.d) + N(this.f);
            this.e = N(this.e) + N(1);
            if (!this.rt.warpActive) yield;
          }
          this.mod_wall_col_starts.replace(this.e, this.d);
          const _cnt97 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep97 = 0; _rep97 < _cnt97; _rep97++) {
            this.mod_wall_col_offsets.add(0);
            if (!this.rt.warpActive) yield;
          }
          this.e = 1;
          const _cnt98 = Math.max(0, Math.floor(N(this.mod_wall_col_starts.length)));
          for (let _rep98 = 0; _rep98 < _cnt98; _rep98++) {
            this.mod_wall_col_cursor.add(this.mod_wall_col_starts.item(this.e));
            this.e = N(this.e) + N(1);
            if (!this.rt.warpActive) yield;
          }
          this.a = 0;
          const _cnt99 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep99 = 0; _rep99 < _cnt99; _rep99++) {
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            this.e = (N((N(this.c) - N(this.mod_wall_col_min))) + N(1));
            this.mod_wall_col_offsets.replace(this.mod_wall_col_cursor.item(this.e), this.a);
            this.mod_wall_col_cursor.replace(this.e, (N(this.mod_wall_col_cursor.item(this.e)) + N(1)));
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          this.mod_wall_col_cached_len = G.Wall___object.length;
        }
        if (B((compare(this.mod_wall_timer_battle, 0) > 0))) {
          this.a = 0;
          const _cnt100 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep100 = 0; _rep100 < _cnt100; _rep100++) {
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, 1))) {
              this.b = (S("0") + S(this.b));
            }
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            if (B((B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase())) && B((compare(this.c, 26) > 0))))) {
              G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(this.mod_wall_timer_battle)));
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
        }
        this.mod_wall_timer_battle = 0;
        if (B((compare(this.mod_wall_timer_lobby, 0) > 0))) {
          this.a = 0;
          const _cnt101 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep101 = 0; _rep101 < _cnt101; _rep101++) {
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, 1))) {
              this.b = (S("0") + S(this.b));
            }
            this.c = G.Wall___object.item((N(this.a) + N(3)));
            if (B((B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase())) && B((compare(this.c, 9) < 0))))) {
              G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(this.mod_wall_timer_lobby)));
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
        }
        this.mod_wall_timer_lobby = 0;
        this.mod_wall_mode = 1;
        this.mod_wall_r1_lo = mathop("floor", (N(X) - N(Max_X)));
        this.mod_wall_r1_hi = mathop("ceiling", (N(X) + N(Max_X)));
        this.mod_wall_r2_lo = mathop("floor", (N((N(G.X) - N(150))) / N(50)));
        this.mod_wall_r2_hi = mathop("ceiling", (N((N(G.X) + N(150))) / N(50)));
        if (B((B((!B((compare(this.mod_wall_r2_lo, (N(this.mod_wall_r1_hi) + N(1))) > 0)))) && B((!B((compare(this.mod_wall_r1_lo, (N(this.mod_wall_r2_hi) + N(1))) > 0))))))) {
          if (B((compare(this.mod_wall_r2_lo, this.mod_wall_r1_lo) < 0))) {
            this.mod_wall_r1_lo = this.mod_wall_r2_lo;
          }
          if (B((compare(this.mod_wall_r2_hi, this.mod_wall_r1_hi) > 0))) {
            this.mod_wall_r1_hi = this.mod_wall_r2_hi;
          }
          this.mod_wall_r2_lo = 0;
          this.mod_wall_r2_hi = -1;
        }
        if (B((compare(this.mod_wall_r1_lo, this.mod_wall_col_min) < 0))) {
          this.mod_wall_r1_lo = this.mod_wall_col_min;
        }
        if (B((compare(this.mod_wall_r1_hi, this.mod_wall_col_max) > 0))) {
          this.mod_wall_r1_hi = this.mod_wall_col_max;
        }
        if (B((compare(this.mod_wall_r2_lo, this.mod_wall_col_min) < 0))) {
          this.mod_wall_r2_lo = this.mod_wall_col_min;
        }
        if (B((compare(this.mod_wall_r2_hi, this.mod_wall_col_max) > 0))) {
          this.mod_wall_r2_hi = this.mod_wall_col_max;
        }
        this.mod_wall_r_y_lo = mathop("floor", (N(Y) - N(Max_Y)));
        this.mod_wall_r_y_hi = mathop("ceiling", (N(Y) + N(Max_Y)));
        this.mod_wall_r_y_tmp = mathop("floor", (N((N(G.Y) - N(150))) / N(50)));
        if (B((compare(this.mod_wall_r_y_tmp, this.mod_wall_r_y_lo) < 0))) {
          this.mod_wall_r_y_lo = this.mod_wall_r_y_tmp;
        }
        this.mod_wall_r_y_tmp = mathop("ceiling", (N((N(G.Y) + N(150))) / N(50)));
        if (B((compare(this.mod_wall_r_y_tmp, this.mod_wall_r_y_hi) > 0))) {
          this.mod_wall_r_y_hi = this.mod_wall_r_y_tmp;
        }
        this.mod_wall_idx = 1;
        const _cnt102 = Math.max(0, Math.floor(N(this.mod_wall_gate_offsets.length)));
        for (let _rep102 = 0; _rep102 < _cnt102; _rep102++) {
          this.a = this.mod_wall_gate_offsets.item(this.mod_wall_idx);
          this.c = G.Wall___object.item((N(this.a) + N(3)));
          if (B((B((!B((B((B((!B((compare(this.c, this.mod_wall_r1_lo) < 0)))) && B((!B((compare(this.c, this.mod_wall_r1_hi) > 0)))))) || B((B((!B((compare(this.c, this.mod_wall_r2_lo) < 0)))) && B((!B((compare(this.c, this.mod_wall_r2_hi) > 0)))))))))) || B((B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_lo) < 0)) || B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_hi) > 0))))))) {
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, 1))) {
              this.b = (S("0") + S(this.b));
            }
            yield* this.mod_wall_effect();
          }
          this.mod_wall_idx = N(this.mod_wall_idx) + N(1);
          if (!this.rt.warpActive) yield;
        }
        this.mod_wall_pass = 0;
        while (!B((compare(this.mod_wall_pass, 1) > 0))) {
          if (B(equals(this.mod_wall_pass, 0))) {
            this.mod_wall_col = this.mod_wall_r1_lo;
            this.mod_wall_col_end = this.mod_wall_r1_hi;
          } else {
            this.mod_wall_col = this.mod_wall_r2_lo;
            this.mod_wall_col_end = this.mod_wall_r2_hi;
          }
          while (!B((compare(this.mod_wall_col, this.mod_wall_col_end) > 0))) {
            this.mod_wall_idx = this.mod_wall_col_starts.item((N((N(this.mod_wall_col) - N(this.mod_wall_col_min))) + N(1)));
            this.mod_wall_idx_end = this.mod_wall_col_starts.item((N((N(this.mod_wall_col) - N(this.mod_wall_col_min))) + N(2)));
            while (!B((!B((compare(this.mod_wall_idx, this.mod_wall_idx_end) < 0))))) {
              this.a = this.mod_wall_col_offsets.item(this.mod_wall_idx);
              if (B((B((!B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_lo) < 0)))) && B((!B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_hi) > 0))))))) {
                this.b = G.Wall___object.item((N(this.a) + N(2)));
                this.c = G.Wall___object.item((N(this.a) + N(3)));
                if (B(equals(S(this.b).length, "1"))) {
                  this.b = (S("0") + S(this.b));
                }
                yield* this.mod_wall_effect();
                this.IDX = (N(G.Wall___object.item((N(this.a) + N(3)))) - N(X));
                if (B((B((compare(mathop("abs", this.IDX), Max_X) < 0)) || B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))))) {
                  if (B(S("15 20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
                    G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(G.FPS_temp)));
                  }
                  this.IDY = (N(G.Wall___object.item((N(this.a) + N(4)))) - N(Y));
                  if (B((B((compare(mathop("abs", this.IDX), Max_X) < 0)) && B((compare(mathop("abs", this.IDY), Max_Y) < 0))))) {
                    this.gotoXY((N(this.IDX) * N(Zoom_temp)), (N(this.IDY) * N(Zoom_temp)));
                    this.pointInDirection(90);
                    if (B(equals(this.b, "07"))) {
                      this.switchCostume("Warp1");
                      yield* this.Set_size(size, this.costumeNumberName("name"));
                      this.stamp();
                      if (B(equals(G.Lag_cutter, "0"))) {
                        this.switchCostume("Warp2");
                        this.setEffect("GHOST", (N((N(mathop("sin", G.Wall___object.item((N(this.a) + N(5))))) * N(20))) + N(20)));
                        this.stamp();
                        this.setEffect("GHOST", 0);
                        G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) + N(5)));
                      }
                    } else {
                      if (B(equals(this.b, "02"))) {
                        if (B(equals(G.Lag_cutter, "0"))) {
                          this.b = "0";
                          this.Temp1_2.deleteAll();
                          const _cnt103 = Math.max(0, Math.floor(N(7)));
                          for (let _rep103 = 0; _rep103 < _cnt103; _rep103++) {
                            this.b = N(this.b) + N(1);
                            this.Temp1_2.add(G.Wall___object.item((N(this.a) + N(this.b))));
                            if (!this.rt.warpActive) yield;
                          }
                          this.IDX = (N((N(this.Temp1_2.item(3)) * N(50))) - N(G.X));
                          this.IDY = (N((N(this.Temp1_2.item(4)) * N(50))) - N(G.Y));
                          this.b = "0";
                          this.First_distance = "999999999";
                          const _cnt104 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
                          for (let _rep104 = 0; _rep104 < _cnt104; _rep104++) {
                            if (B(equals(G.CLOUD.item((N(this.b) + N(16))), "1"))) {
                              this.c = (N((N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))))) + N((N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50))))))));
                              if (B((compare(this.c, this.First_distance) < 0))) {
                                this.First_distance = this.c;
                              }
                            }
                            this.b = N(this.b) + N(G.Number_of_data);
                            if (!this.rt.warpActive) yield;
                          }
                          if (B((compare(this.First_distance, "16900") < 0))) {
                            if (B((compare(this.Temp1_2.item(6), "100") < 0))) {
                              this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(810) / N(G.FPS)))));
                              this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(300) / N(G.FPS)))));
                              this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(-300) / N(G.FPS)))));
                            } else {
                              this.Temp1_2.replace(5, "270");
                              this.Temp1_2.replace(6, "100");
                              this.Temp1_2.replace(7, "0");
                            }
                          } else {
                            if (B((compare("0", this.Temp1_2.item(6)) < 0))) {
                              this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(810) / N(G.FPS)))));
                              this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(-300) / N(G.FPS)))));
                              this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(300) / N(G.FPS)))));
                            } else {
                              this.Temp1_2.replace(5, "0");
                              this.Temp1_2.replace(6, "0");
                              this.Temp1_2.replace(7, "100");
                            }
                          }
                          this.pointInDirection(this.Temp1_2.item(5));
                          this.setEffect("GHOST", this.Temp1_2.item(6));
                          this.switchCostume(this.Costume_cache___Door);
                          yield* this.Set_size((N((N(this.Temp1_2.item(7)) + N(3))) * N(G.Zoom_temp)), this.costumeNumberName("name"));
                          this.stamp();
                          this.setEffect("GHOST", 0);
                          this.b = "0";
                          const _cnt105 = Math.max(0, Math.floor(N(7)));
                          for (let _rep105 = 0; _rep105 < _cnt105; _rep105++) {
                            this.b = N(this.b) + N(1);
                            G.Wall___object.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
                            if (!this.rt.warpActive) yield;
                          }
                        }
                      } else {
                        if (B(equals(this.b, "01"))) {
                          this.switchCostume(this.Costume_cache___Wall);
                        } else {
                          if (B(equals(this.b, "03"))) {
                            this.switchCostume(this.Costume_cache___Bush);
                          } else {
                            if (B(equals(this.b, "04"))) {
                              this.switchCostume("Map pointer");
                            } else {
                              if (B(equals(this.b, "05"))) {
                                this.switchCostume("PVP manager");
                              } else {
                                if (B(equals(this.b, "06"))) {
                                  this.switchCostume(this.Costume_cache___Spike_wall);
                                } else {
                                  if (B(equals(this.b, "08"))) {
                                    this.switchCostume("Auto buffer");
                                  } else {
                                    if (B(equals(this.b, "09"))) {
                                      this.switchCostume("Teaming machine");
                                    } else {
                                      if (B(equals(this.b, "10"))) {
                                        this.switchCostume("Information base");
                                      } else {
                                        if (B(equals(this.b, "11"))) {
                                          this.switchCostume("Locker");
                                        } else {
                                          if (B(equals(this.b, "12"))) {
                                            this.switchCostume("Minigame hub1");
                                          } else {
                                            if (B(equals(this.b, "13"))) {
                                              this.switchCostume("Minigame hub2");
                                            } else {
                                              if (B(equals(this.b, "14"))) {
                                                this.switchCostume("Telescope");
                                              } else {
                                                if (B(equals(this.b, "15"))) {
                                                  if (B((compare("0", G.Wall___object.item((N(this.a) + N(6)))) < 0))) {
                                                    this.switchCostume("Skill spot0");
                                                  } else {
                                                    this.switchCostume("Skill spot1");
                                                  }
                                                } else {
                                                  if (B(equals(this.b, "16"))) {
                                                    this.switchCostume("Reporter");
                                                  } else {
                                                    if (B(equals(this.b, "17"))) {
                                                      this.switchCostume("Computer");
                                                    } else {
                                                      if (B(equals(this.b, "18"))) {
                                                        this.switchCostume(this.Costume_cache___Grid_wall);
                                                      } else {
                                                        if (B(equals(this.b, "19"))) {
                                                          this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                          this.switchCostume("Booster");
                                                        } else {
                                                          if (B(equals(this.b, "25"))) {
                                                            this.switchCostume("Shield");
                                                          } else {
                                                            if (B(equals(this.b, "26"))) {
                                                              this.switchCostume("Record player");
                                                            } else {
                                                              if (B(equals(this.b, "27"))) {
                                                                this.switchCostume(this.Costume_cache___Mud);
                                                              } else {
                                                                if (B(S("20 21 22 23 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
                                                                  this.c = (N((compare(G.Wall___object.item((N(this.a) + N(6))), "0") < 0)) + N(0));
                                                                  if (B(equals(this.b, "20"))) {
                                                                    this.switchCostume((S("Flash wall") + S(this.c)));
                                                                  }
                                                                  if (B(equals(this.b, "21"))) {
                                                                    this.switchCostume((S("Heal wall") + S(this.c)));
                                                                  }
                                                                  if (B(equals(this.b, "22"))) {
                                                                    this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                                    if (B(equals(mod(this.direction, 90), "0"))) {
                                                                      yield* this.Set_size(size, "Wall");
                                                                    } else {
                                                                      yield* this.Set_size(size, "Laser wall");
                                                                    }
                                                                    this.stamp();
                                                                    this.switchCostume((S("Laser wall") + S(this.c)));
                                                                  }
                                                                  if (B(equals(this.b, "23"))) {
                                                                    this.switchCostume((S("Warp floor") + S(this.c)));
                                                                    yield* this.Set_size(size, this.costumeNumberName("name"));
                                                                    this.stamp();
                                                                    this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                                                                    this.switchCostume("Warp light");
                                                                    this.setEffect("GHOST", (N(100) - N((N(100) / N((N(2250) / N(G.Wall___object.item((N(this.a) + N(5))))))))));
                                                                  }
                                                                  if (B(equals(this.b, "24"))) {
                                                                    this.switchCostume((S("Energy wall") + S(this.c)));
                                                                  }
                                                                  if (B(equals(this.b, "28"))) {
                                                                    yield* this.Set_size(size, "Wall");
                                                                    this.stamp();
                                                                    this.switchCostume((S("Team gem") + S(this.c)));
                                                                    this.setEffect("BRIGHTNESS", (N(50) / N((N(G.TEAMMODE_2.item(24)) / N(G.Wall___object.item((N(this.a) + N(7))))))));
                                                                    this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item((N(8) + N((compare("64", G.Wall___object.item((N(this.a) + N(3)))) < 0)))))) * N(2)));
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                        yield* this.Set_size(size, this.costumeNumberName("name"));
                        this.stamp();
                        this.clearEffects();
                      }
                    }
                    yield* this.Pen_mode();
                  }
                }
              }
              this.mod_wall_idx = N(this.mod_wall_idx) + N(1);
              if (!this.rt.warpActive) yield;
            }
            this.mod_wall_col = N(this.mod_wall_col) + N(1);
            if (!this.rt.warpActive) yield;
          }
          this.mod_wall_pass = N(this.mod_wall_pass) + N(1);
          if (!this.rt.warpActive) yield;
        }
        this.mod_wall_idx = 1;
        const _cnt106 = Math.max(0, Math.floor(N(this.mod_wall_timer_offsets.length)));
        for (let _rep106 = 0; _rep106 < _cnt106; _rep106++) {
          this.a = this.mod_wall_timer_offsets.item(this.mod_wall_idx);
          this.c = G.Wall___object.item((N(this.a) + N(3)));
          if (B((B((!B((B((B((!B((compare(this.c, this.mod_wall_r1_lo) < 0)))) && B((!B((compare(this.c, this.mod_wall_r1_hi) > 0)))))) || B((B((!B((compare(this.c, this.mod_wall_r2_lo) < 0)))) && B((!B((compare(this.c, this.mod_wall_r2_hi) > 0)))))))))) || B((B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_lo) < 0)) || B((compare(G.Wall___object.item((N(this.a) + N(4))), this.mod_wall_r_y_hi) > 0))))))) {
            G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(G.FPS_temp)));
          }
          this.mod_wall_idx = N(this.mod_wall_idx) + N(1);
          if (!this.rt.warpActive) yield;
        }
      }
  }

  // procedure: "Draw inventory [a,b,c] %s %s"
  *Draw_inventory__a_b_c(number: any, v_length: any): ScriptGen {
    // インベントリ1スロットの描画: 枠（選択中は赤、呪いは色が明滅）、
    // 残量バー 18 段、アイコンのスタンプ、サブ武器のチャージピップ。
    // number はスロット先頭オフセット（0/6/12/18/24）、v_length は枠の横幅。
      this.c = (N(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("呪い").toLowerCase())) - N(0));
      if (B(equals(G.Inventory_2.item(31), (N((N(number) / N(6))) + N(1))))) {
        this.setPenColor("#ff0000");
        if (B(equals(this.c, "1"))) {
          this.setPenParam(S("color"), (N(40) + N((N(mathop("sin", (N(this.rt.timer()) * N(300)))) * N(5)))));
          this.setPenParam(S("saturation"), 75);
        }
      } else {
        this.setPenColor("#000000");
        if (B(equals(this.c, "1"))) {
          this.setPenColor("#009a3f");
          this.setPenParam(S("brightness"), (N(10) + N((N(mathop("sin", (N(this.rt.timer()) * N(300)))) * N(10)))));
        }
      }
      this.setPenParam(S("transparency"), 100);
      this.setPenSize(6);
      this.penDown();
      this.setPenParam(S("transparency"), 50);
      this.changeXBy(v_length);
      this.changeYBy(-40);
      this.changeXBy((N(0) - N(v_length)));
      this.changeYBy(40);
      this.penUp();
      this.changeXBy(4);
      this.changeYBy(-36);
      this.b = G.Inventory_2.item((N(number) + N(4)));
      this.c = G.Inventory_2.item((N(number) + N(3)));
      if (B(equals(G.Inventory_2.item((N(number) + N(4))), "0"))) {
        if (B(equals(G.Inventory_2.item((N(number) + N(1))), ""))) {
          this.a = "0";
        } else {
          this.a = "18";
        }
      } else {
        this.a = mathop("floor", (N(18) / N((N(this.b) / N(mathop("abs", this.c))))));
        if (B((compare("0", this.a) < 0))) {
          this.a = (N(mod((N(this.a) - N(1)), 18)) + N(1));
        }
      }
      if (B((compare("0", G.Inventory_2.item((N(number) + N(5)))) < 0))) {
        this.setPenColor("#00eaea");
        this.a = mathop("floor", (N(18) / N((N(100) / N(G.Inventory_2.item((N(number) + N(5))))))));
      } else {
        if (B((compare(this.c, "0") < 0))) {
          this.setPenColor("#158000");
        } else {
          this.setPenColor("#2aff00");
        }
      }
      this.setPenSize(3);
      this.Render_cache___inventory_width = (N(v_length) - N(9));
      this.Render_cache___inventory_reverse = (N(0) - N(this.Render_cache___inventory_width));
      const segs = Math.max(0, Math.floor(N(this.a)));
      for (let r = 0; r < segs; r++) {
        this.penDown();
        this.changeXBy(this.Render_cache___inventory_width);
        this.penUp();
        this.changeXBy(this.Render_cache___inventory_reverse);
        this.changeYBy(1.84);
        if (!this.rt.warpActive) yield;
      }
      if (B((compare("0", G.Inventory_2.item((N(number) + N(5)))) < 0))) {
        this.setPenColor("#23da00");
      } else {
        this.setPenColor("#9a9a9a");
      }
      const rest = Math.max(0, Math.floor(N((N(18) - N(this.a)))));
      for (let r = 0; r < rest; r++) {
        this.penDown();
        this.changeXBy(this.Render_cache___inventory_width);
        this.penUp();
        this.changeXBy(this.Render_cache___inventory_reverse);
        this.changeYBy(1.84);
        if (!this.rt.warpActive) yield;
      }
      this.changeXBy((N(16) + N((N((N(v_length) - N(40))) / N(2)))));
      this.changeYBy(-17.6);
      this.pointInDirection(90);
      this.switchCostume((S("@") + S(G.Inventory_2.item((N(number) + N(1))))));
      this.size = N(85);
      if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 360) < 0)) && B((compare(mathop("abs", this.y), 280) < 0))))))) {
        this.stamp();
      }
      yield* this.Pen_mode();
      this.changeYBy(-20);
      if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))) {
        this.a = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Inventory_2.item((N(number) + N(1)))))) + N(4)));
        if (B((compare("1", this.a) < 0))) {
          this.changeXBy((N((N(this.a) - N(1))) * N(-6)));
          this.b = "0";
          this.setPenSize(10);
          const pips = Math.max(0, Math.floor(N(this.a)));
          for (let r = 0; r < pips; r++) {
            this.b = N(this.b) + N(1);
            if (B((compare(this.b, (N(mathop("floor", (N(G.Inventory_2.item((N(number) + N(3)))) / N(G.Inventory_2.item((N(number) + N(4))))))) + N(1))) < 0))) {
              this.setPenColor("#ffb700");
            } else {
              this.setPenColor("#4e3800");
            }
            this.penDown();
            this.penUp();
            this.changeXBy(12);
            if (!this.rt.warpActive) yield;
          }
          this.changeXBy((N((N((N(this.a) - N(1))) * N(-6))) - N(12)));
        }
      }
      this.changeYBy(40.5);
      this.changeXBy((N(28) + N((N((N(v_length) - N(40))) / N(2)))));
  }

  // procedure: "Set size %s %s"
  *Set_size(size: any, costume: any): ScriptGen {
      // サイズを設定する。100 未満なら "Small"、それ以外は "Pen" コスチュームに
      // 一瞬切り替えてから（当たり判定用のサイズ計測）目的のコスチュームへ戻す。
      if (B(compare(size, "100") < 0)) {
        this.switchCostume(this.Costume_cache___Small);
      } else {
        this.switchCostume(this.Costume_cache___Pen);
      }
      this.size = N(size);
      this.switchCostume(costume);
  }

  // procedure: "Draw lock on"
  *Draw_lock_on(): ScriptGen {
    // 照準マーカー。マウス方向へ d だけ進んだ位置に中央マーカーを置き、
    // 武器の拡散角（Item_list[+7]）があれば tan(拡散) × d で広がるサイドマーカーも描く。
    // 二丁拳銃は構え位置にもう1つ中央マーカーを出す。
      if (B((B(equals(G.Mouse_camera_lock, "0")) && B((B((compare(G.Menu.item(15), "1") < 0)) && B(equals(G.Menu.item(56), "0"))))))) {
        yield* this.Pen_mode();
        this.gotoXY((N((N(0) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.Camera_y))) * N(G.Zoom_temp)));
        this.pointInDirection(G.Motion.item(3));
        this.d = (N(mathop("sqrt", (N((N((N(G.Camera_x) + N((N((N(this.rt.mouse.x) / N(100))) * N(G.Zoom))))) * N((N(G.Camera_x) + N((N((N(this.rt.mouse.x) / N(100))) * N(G.Zoom))))))) + N((N((N(G.Camera_y) + N((N((N(this.rt.mouse.y) / N(100))) * N(G.Zoom))))) * N((N(G.Camera_y) + N((N((N(this.rt.mouse.y) / N(100))) * N(G.Zoom)))))))))) - N(20));
        this.moveSteps((N((N(this.d) + N(20))) * N(G.Zoom_temp)));
        if (B(equals(G.Inventory_2.item((N(G.Inventory) + N(2))), "シールドキャノン"))) {
          this.turnRight(90);
          this.moveSteps((N(23) * N(G.Zoom_temp)));
          this.turnLeft(90);
        } else {
          if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
            this.turnRight(90);
            this.moveSteps((N(15) * N(G.Zoom_temp)));
            this.turnLeft(90);
          } else {
            if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("二丁拳銃").toLowerCase()))) {
              this.turnRight(90);
              if (B(equals(G.Scoping, "1"))) {
                this.moveSteps((N(3) * N(G.Zoom_temp)));
              } else {
                this.moveSteps((N(10) * N(G.Zoom_temp)));
              }
              this.switchCostume(this.Costume_cache___Center_lock_on);
              this.size = N(100);
              if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
                this.stamp();
              }
              yield* this.Pen_mode();
              if (B(equals(G.Scoping, "1"))) {
                this.moveSteps((N(-6) * N(G.Zoom_temp)));
              } else {
                this.moveSteps((N(-20) * N(G.Zoom_temp)));
              }
              this.turnLeft(90);
            }
          }
        }
        this.pointInDirection(G.Motion.item(3));
        this.a = G.Inventory_2.item((N(G.Inventory) + N(5)));
        if (B(equals(this.a, "0"))) {
          this.switchCostume(this.Costume_cache___Center_lock_on);
        } else {
          if (B((compare(this.a, "33") < 0))) {
            this.switchCostume(this.Costume_cache___Center_lock_on0);
          } else {
            if (B((compare(this.a, "66") < 0))) {
              this.switchCostume(this.Costume_cache___Center_lock_on1);
            } else {
              if (B((compare(this.a, "100") < 0))) {
                this.switchCostume(this.Costume_cache___Center_lock_on2);
              } else {
                this.switchCostume(this.Costume_cache___Center_lock_on3);
              }
            }
          }
        }
        this.size = N(100);
        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
          this.stamp();
        }
        this.a = G.Item_list.item((N(G.Use_Item_ID) + N(7)));
        if (B((B(equals(G.Scoping, "0")) && B((B(equals(G.Item_list.item((N(G.Use_Item_ID) + N(6))), "1")) && B((compare(this.a, "2") < 0))))))) {
          this.a = N(this.a) + N(25);
        }
        if (B((compare("0", this.a) < 0))) {
          this.a = (N(mathop("tan", this.a)) * N(this.d));
          if (B((compare("6", this.a) < 0))) {
            yield* this.Pen_mode();
            this.turnRight(90);
            if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("二丁拳銃").toLowerCase()))) {
              if (B(equals(G.Scoping, "1"))) {
                this.moveSteps((N(3) * N(G.Zoom_temp)));
                this.a = N(this.a) + N(3);
              } else {
                this.moveSteps((N(10) * N(G.Zoom_temp)));
                this.a = N(this.a) + N(10);
              }
            }
            this.moveSteps((N(this.a) * N(G.Zoom_temp)));
            this.switchCostume(this.Costume_cache___Side_lock_on);
            this.size = N(100);
            if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
              this.stamp();
            }
            yield* this.Pen_mode();
            this.turnRight(180);
            this.moveSteps((N((N(this.a) * N(2))) * N(G.Zoom_temp)));
            this.switchCostume(this.Costume_cache___Side_lock_on);
            this.size = N(100);
            if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
              this.stamp();
            }
          }
        }
      }
  }

  // procedure: "Draw my combat status"
  *Draw_my_combat_status(): ScriptGen {
    // 左下の体力バー + ランクプレート + バフアイコン列。
    // Menu[5] は表示用体力（実体力へ M 追随）、Menu[98] は被弾フラッシュの透明度。
      yield* this.CSM_menu("5", G.Health, "M", "4");
      if (B(equals(G.Not_attack, "0"))) {
        yield* this.CSM_menu("98", "10", "C", "0");
        this.gotoXY(-225, -119);
        this.setPenColor("#272727");
        this.setPenSize(20);
        this.penDown();
        this.changeXBy(150);
        this.penUp();
        this.changeXBy(-150);
        if (B(equals(G.Health_timer, "0"))) {
          if (B((compare(G.Health, G.Max_health) < 0))) {
            if (B(equals(G.Special_weapon, "0"))) {
              this.setPenColor("#189a00");
            } else {
              this.setPenColor("#9a7600");
            }
            this.setPenParam(S("saturation"), (N(100) - N((N(100) / N((N(150) / N(G.Menu.item(9))))))));
            this.setPenParam(S("brightness"), (N(60) - N((N(45) / N((N(150) / N(G.Menu.item(9))))))));
            this.penDown();
            this.changeXBy(G.Menu.item(9));
            this.penUp();
            this.changeXBy((N(0) - N(G.Menu.item(9))));
          }
        } else {
          if (B((compare(G.Health_timer, "0") < 0))) {
            this.setPenColor("#807b00");
            this.penDown();
            this.changeXBy((N(150) / N((N((N(mathop("abs", G.Character_2.item((N(G.Character) + N(8))))) * N(40))) / N(mathop("abs", G.Health_timer))))));
            this.penUp();
            this.changeXBy((N(-150) / N((N((N(mathop("abs", G.Character_2.item((N(G.Character) + N(8))))) * N(40))) / N(mathop("abs", G.Health_timer))))));
          } else {
            this.setPenColor("#670000");
            this.penDown();
            this.changeXBy((N(150) / N((N(450) / N(G.Health_timer)))));
            this.penUp();
            this.changeXBy((N(-150) / N((N(450) / N(G.Health_timer)))));
          }
        }
        this.setPenColor("#828282");
        this.setPenSize(10);
        this.penDown();
        this.changeXBy(150);
        this.penUp();
        this.changeXBy(-150);
        if (B((compare(G.Health, G.Menu.item(5)) < 0))) {
          this.setPenColor("#ff6e00");
          this.penDown();
          this.changeXBy((N(150) / N((N(G.Max_health) / N(G.Menu.item(5))))));
          this.penUp();
          this.changeXBy((N(-150) / N((N(G.Max_health) / N(G.Menu.item(5))))));
          if (B(equals(G.Special_weapon, "1"))) {
            this.setPenColor("#ce9700");
          } else {
            this.setPenColor("#21ce00");
          }
          this.penDown();
          this.changeXBy((N(150) / N((N(G.Max_health) / N(G.Health)))));
          this.penUp();
          this.changeXBy((N(-150) / N((N(G.Max_health) / N(G.Health)))));
        } else {
          if (B(equals(G.Special_weapon, "1"))) {
            this.setPenColor("#b58400");
          } else {
            this.setPenColor("#21ce00");
          }
          this.penDown();
          this.changeXBy((N(150) / N((N(G.Max_health) / N(G.Menu.item(5))))));
          this.penUp();
          this.changeXBy((N(-150) / N((N(G.Max_health) / N(G.Menu.item(5))))));
          if (B(equals(G.Special_weapon, "0"))) {
            this.setPenColor("#2aff00");
            this.setPenParam(S("transparency"), 50);
            this.penDown();
            this.changeXBy((N(150) / N((N(G.Max_health) / N(G.Health)))));
            this.penUp();
            this.changeXBy((N(-150) / N((N(G.Max_health) / N(G.Health)))));
          }
        }
        if (B((compare("0", G.Shield) < 0))) {
          this.setPenColor("#00f2ff");
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 50);
          this.changeXBy((N(150) / N((N((N(G.Max_health) / N(4))) / N(G.Shield)))));
          this.penUp();
          this.changeXBy((N(-150) / N((N((N(G.Max_health) / N(4))) / N(G.Shield)))));
        }
        this.setPenColor("#ffffff");
        this.setPenParam(S("transparency"), 100);
        this.penDown();
        this.setPenParam(S("transparency"), G.Menu.item(98));
        this.changeXBy(150);
        this.penUp();
        this.changeXBy(-150);
        this.a = "1";
        this.b = "0";
        this.c = "0";
        // ランク走査: Rank は [名前, 閾値] の組。閾値 - 0.1 を Kill_point が超えた組が現在ランクで、
        // b/d はその組が属する大区分（6 項目）の上限/下限。Max_rank は到達した最大の組番号
        const rankPairs = Math.max(0, Math.floor(N((N(this.Rank.length) / N(2)))));
        for (let r = 0; r < rankPairs; r++) {
          if (B((compare((N(this.Rank.item((N(this.a) + N(1)))) - N(0.1)), this.Kill_point) < 0))) {
            this.b = this.Rank.item((N((N(mathop("ceiling", (N(this.a) / N(6)))) * N(6))) + N(2)));
            this.d = this.Rank.item((N((N(mathop("ceiling", (N(this.a) / N(6)))) * N(6))) - N(4)));
            this.c = this.a;
          }
          this.a = N(this.a) + N(2);
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(this.b, ""))) {
          this.b = this.Rank.item("last");
        }
        if (B((compare(G.Max_rank, (N((N(this.c) + N(1))) / N(2))) < 0))) {
          G.Max_rank = (N((N(this.c) + N(1))) / N(2));
        }
        yield* this.CSM_menu("24", (N(-250) + N((N(250) / N((N((N(this.b) - N(this.d))) / N((N(this.Kill_point) - N(this.d)))))))), "M", "4");
        if (B((!B(equals(Math.round(N(G.Menu.item(23))), "40"))))) {
          yield* this.Stamp("0", G.Menu.item(23), "100", "Rank background");
          yield* this.Stamp(G.Menu.item(24), G.Menu.item(23), "100", "Rank bar");
          yield* this.Stamp("0", G.Menu.item(23), "100", "Rank frame");
          this.setEffect("BRIGHTNESS", 100);
          this.gotoXY(-237, (N(168) + N(G.Menu.item(23))));
          yield* this.Draw_text(this.Rank.item(this.c), "70", "L", "-237");
          this.gotoXY(-236, (N(153) + N(G.Menu.item(23))));
          yield* this.Draw_text((S((N(Math.round(N((N(this.Kill_point) * N(10))))) / N(10))) + S((S("/") + S(this.b)))), "50", "L", "-236");
          this.gotoXY(235, (N(170) + N(G.Menu.item(23))));
          yield* this.Draw_text((S("Money: ") + S(G.Money)), "65", "R", "235");
          this.gotoXY(234, (N(153) + N(G.Menu.item(23))));
          yield* this.Draw_text((S("Kill: ") + S(G.Kill_counter)), "65", "R", "234");
        }
        this.setEffect("BRIGHTNESS", 100);
        this.gotoXY(-225, -119);
        yield* this.Draw_text((S(Math.round(N(G.Health))) + S((S("/") + S(G.Max_health)))), "84", "L", "-225");
        this.setEffect("BRIGHTNESS", 0);
        this.c = "-97";
      } else {
        this.c = "-117";
      }
      this.a = "1";
      this.b = "-223";
      if (B(equals(mod(this.Frame_cutter, 15), "0"))) {
        G.Menu.replace(105, "0");
        G.Menu.replace(106, "0");
      }
      // バフアイコン列: 15 フレームごとに Menu[105]/[106]（バフ/デバフ数）も数え直す
      const buffPairs = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
      for (let r = 0; r < buffPairs; r++) {
        if (B((compare(G.Buff_Debuff.item((N(this.a) + N(1))), "150") < 0))) {
          this.setEffect("GHOST", (N(30) + N((N(mathop("sin", (N(this.rt.timer()) * N(450)))) * N(30)))));
        }
        yield* this.Stamp(this.b, this.c, "100", (S("^") + S(G.Buff_Debuff.item(this.a))));
        this.setEffect("GHOST", 0);
        if (B(equals(mod(this.Frame_cutter, 15), "0"))) {
          if (B(equals(G.Buff.item((N((N((N(this.Buff_name.itemNum(G.Buff_Debuff.item(this.a))) - N(1))) * N(20))) + N(2))), "1"))) {
            if (B((compare(G.Menu.item(105), "4") < 0))) {
              yield* this.CSM_menu("105", (N(G.Menu.item(105)) + N(1)), "S", "");
            }
          } else {
            if (B((compare(G.Menu.item(106), "4") < 0))) {
              yield* this.CSM_menu("106", (N(G.Menu.item(106)) + N(1)), "S", "");
            }
          }
        }
        this.a = N(this.a) + N(2);
        this.b = N(this.b) + N(25);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Damage effect"
  *Damage_effect(): ScriptGen {
      // 被弾時の画面エフェクト。Menu[7] が強さ（0 で無効）、Menu[6] が色、
      // Menu[8] が 49 超なら画面枠、それ以下なら全面の点で描く。
      if (B(compare("0", G.Menu.item(7)) < 0)) {
        yield* this.Pen_mode();
        if (B(equals(G.Menu.item(6), "1"))) this.setPenColor("#ff0000");
        if (B(equals(G.Menu.item(6), "2"))) this.setPenColor("#2aff00");
        if (B(equals(G.Menu.item(6), "3"))) this.setPenColor("#00f2ff");
        if (B(compare("49", G.Menu.item(8)) < 0)) {
          this.gotoXY(0, 0);
          this.setPenSize(800);
          this.setPenParam(S("transparency"), 100 - N(G.Menu.item(7)));
          this.penDown();
          this.penUp();
        } else {
          this.gotoXY(-240, 180);
          this.setPenSize(100);
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 100 - N(G.Menu.item(7)));
          this.changeXBy(480);
          this.changeYBy(-360);
          this.changeXBy(-480);
          this.changeYBy(360);
          this.penUp();
        }
      }
  }

  // procedure: "Draw screen effect"
  *Draw_screen_effect(): ScriptGen {
    // 画面メッセージ（Kill / Money）の表示と決済。レコードは 10 フィールド組で
    // [2]=種別 [6]=相手名 [7..8]=表示位置 [9]=寿命カウンタ [10]=Kill の tier。
    // 位置と寿命は CS val で毎フレーム書き戻され、寿命 210 超で削除される。
      if (B((B((compare("225", this.rt.mouse.x) < 0)) && B((compare("165", this.rt.mouse.y) < 0))))) {
        G.Menu.replace(22, "1");
      } else {
        G.Menu.replace(22, "0");
      }
      this.rotationStyle = "all around";
      this.a = "0";
      const records = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
      for (let r = 0; r < records; r++) {
        this.b = "0";
        this.Temp1_2.deleteAll();
        for (let i = 0; i < 10; i++) {
          this.b = N(this.b) + N(1);
          this.Temp1_2.add(this.Screen_effect.item((N(this.a) + N(this.b))));
          if (!this.rt.warpActive) yield;
        }
        yield* this.Pen_mode();
        if (B((B(equals(this.Temp1_2.item(2), "Kill message")) || B(equals(this.Temp1_2.item(2), "Money message"))))) {
          G.Menu.replace(22, "1");
          this.gotoXY(this.Temp1_2.item(7), this.Temp1_2.item(8));
          this.pointInDirection(90);
          this.size = N(100);
          this.switchCostume("Kill effect");
          if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
            this.stamp();
          }
          if (B(equals(this.Temp1_2.item(2), "Kill message"))) {
            this.b = "0";
            this.c = "0";
            const allRecords = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
            for (let r = 0; r < allRecords; r++) {
              if (B((!B(equals(this.a, this.b))))) {
                if (B(equals(this.Screen_effect.item((N(this.b) + N(2))), "Kill message"))) {
                  if (B((compare(this.a, this.b) < 0))) {
                    this.c = N(this.c) + N(1);
                  } else {
                    this.d = (N(this.Screen_effect.item((N(this.b) + N(10)))) + N(1));
                    if (B((compare(this.Temp1_2.item(10), this.d) < 0))) {
                      yield* this.CS_val("10", this.d, "S");
                    }
                  }
                }
              }
              this.b = N(this.b) + N(10);
              if (!this.rt.warpActive) yield;
            }
            // Kill の決済は初回表示（[9] == 0）のときだけ: tier で Kill_point を加算（特殊武器は 0.5）
            if (B(equals(this.Temp1_2.item(9), "0"))) {
              if (B(equals(G.Special_weapon, "1"))) {
                this.Kill_point = N(this.Kill_point) + N(0.5);
              } else {
                if (B(equals(this.Temp1_2.item(10), "0"))) {
                  this.Kill_point = N(this.Kill_point) + N(1);
                }
                if (B(equals(this.Temp1_2.item(10), "1"))) {
                  this.Kill_point = N(this.Kill_point) + N(2);
                }
                if (B(equals(this.Temp1_2.item(10), "2"))) {
                  this.Kill_point = N(this.Kill_point) + N(2);
                }
                if (B(equals(this.Temp1_2.item(10), "3"))) {
                  this.Kill_point = N(this.Kill_point) + N(3);
                }
                if (B((compare("3", this.Temp1_2.item(10)) < 0))) {
                  this.Kill_point = N(this.Kill_point) + N(3);
                }
              }
              if (B((compare(this.Rank.item("last"), this.Kill_point) < 0))) {
                this.Kill_point = this.Rank.item("last");
              }
            }
            if (B((compare(this.Temp1_2.item(9), "195") < 0))) {
              yield* this.CS_val("7", (N((N(-165) - N(this.Temp1_2.item(7)))) / N(2)), "C");
            } else {
              yield* this.CS_val("7", (N((N(-315) - N(this.Temp1_2.item(7)))) / N(2)), "C");
            }
            yield* this.CS_val("8", (N((N((N(-85) + N((N(this.c) * N(35))))) - N(this.Temp1_2.item(8)))) / N(2)), "C");
            yield* this.CS_val("9", "1", "C");
            if (B((compare("210", this.Temp1_2.item(9)) < 0))) {
              this.Delete_screen_effect.add(this.a);
            }
            yield* this.Pen_mode();
            this.changeXBy(-65);
            this.changeYBy(5);
            this.setEffect("BRIGHTNESS", 100);
            if (B(equals(this.Temp1_2.item(10), "0"))) {
              this.b = "KILL";
            }
            if (B(equals(this.Temp1_2.item(10), "1"))) {
              this.b = "DOUBLE KILL";
            }
            if (B(equals(this.Temp1_2.item(10), "2"))) {
              this.b = "SUPER KILL";
            }
            if (B(equals(this.Temp1_2.item(10), "3"))) {
              this.b = "ULTRA KILL";
            }
            if (B((compare("3", this.Temp1_2.item(10)) < 0))) {
              this.b = "MASTER KILL";
            }
            yield* this.Draw_text(this.b, "50", "L", this.x);
            this.changeXBy(1);
            this.changeYBy(-11);
            if (B((compare("12", S(this.Temp1_2.item(6)).length) < 0))) {
              yield* this.Draw_text(this.Temp1_2.item(6), (N(40) - N((N(15) / N((N(7) / N((N(S(this.Temp1_2.item(6)).length) - N(13)))))))), "L", this.x);
            } else {
              yield* this.Draw_text(this.Temp1_2.item(6), "40", "L", this.x);
            }
            this.setEffect("BRIGHTNESS", 0);
          } else {
            if (B((compare(this.Temp1_2.item(9), "195") < 0))) {
              yield* this.CS_val("7", (N((N(-165) - N(this.Temp1_2.item(7)))) / N(2)), "C");
            } else {
              yield* this.CS_val("7", (N((N(-315) - N(this.Temp1_2.item(7)))) / N(2)), "C");
            }
            yield* this.CS_val("8", (N((N(-85) - N(this.Temp1_2.item(8)))) / N(2)), "C");
            yield* this.CS_val("9", "1", "C");
            if (B((B((compare("210", this.Temp1_2.item(9)) < 0)) || B((compare("400", G.X) < 0))))) {
              this.Delete_screen_effect.add(this.a);
            }
            yield* this.Pen_mode();
            this.changeXBy(-65);
            this.changeYBy(5);
            this.setEffect("BRIGHTNESS", 100);
            yield* this.Draw_text("DAMAGE BONUS", "50", "L", this.x);
            this.changeXBy(1);
            this.changeYBy(-11);
            yield* this.Draw_text((S("Money: ") + S(mathop("floor", (N(this.Match_damage) / N(35))))), "40", "L", this.x);
            this.setEffect("BRIGHTNESS", 0);
          }
        }
        this.clearEffects();
        this.b = "0";
        for (let i = 0; i < 10; i++) {
          this.b = N(this.b) + N(1);
          this.Screen_effect.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      this.a = this.Delete_screen_effect.length;
      const delCount = Math.max(0, Math.floor(N(this.Delete_screen_effect.length)));
      for (let r = 0; r < delCount; r++) {
        for (let i = 0; i < 10; i++) {
          this.Screen_effect.delete((N(this.Delete_screen_effect.item(this.a)) + N(1)));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(-1);
        if (!this.rt.warpActive) yield;
      }
      this.Delete_screen_effect.deleteAll();
  }

  // procedure: "Stamp %s %s %s %s"
  *Stamp(X: any, Y: any, size: any, costume: any): ScriptGen {
      if (B((!B(equals(this.costumeNumberName("name"), "Pen"))))) {
        yield* this.Pen_mode();
      }
      this.gotoXY(X, Y);
      if (B((compare(size, 100) < 0))) {
        yield* this.Set_size(size, costume);
      } else {
        this.size = N(size);
        this.switchCostume(costume);
      }
      if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
        this.stamp();
      }
      yield* this.Pen_mode();
  }

  // procedure: "Draw character status bar %s %s %s %s"
  *Draw_character_status_bar(val: any, min: any, max: any, center: any): ScriptGen {
    // キャラステータスの偏差バー。center からの距離を 13/14 分割に量子化して描き、
    // 末尾で数値（小数2桁）も Draw_text する。
      if (B((compare(val, center) < 0))) {
        this.a = (N(13) - N(Math.round(N((N(13) / N((N((N(min) - N(center))) / N((N(val) - N(center))))))))));
      } else {
        this.a = (N(13) + N(Math.round(N((N(14) / N((N((N(max) - N(center))) / N((N(val) - N(center))))))))));
      }
      const bars = Math.max(0, Math.floor(N(this.a)));
      for (let r = 0; r < bars; r++) {
        this.penDown();
        this.changeYBy(-19);
        this.changeYBy(19);
        this.penUp();
        this.changeXBy(4);
        if (!this.rt.warpActive) yield;
      }
      this.setX(-122);
      this.a = (N(this.y) - N(24));
      this.changeYBy(-10);
      yield* this.Draw_text((N(Math.round(N((N(val) * N(100))))) / N(100)), "75", "L", this.x);
      this.gotoXY(-232, this.a);
  }

  // procedure: "Draw player search"
  *Draw_player_search(): ScriptGen {
    // Menu[73]/[74] への探索線、Cyborg Pico のスコープ透視（相手の体力を透明度に）、
    // Menu[68]/[114] の追跡線。末尾の「My_shot が 40 件超で Inventory_2 全消去」は原作のクセ（そのまま保持）。
      if (B((!B(equals(G.Menu.item(73), "-"))))) {
        this.gotoXY((N((N(0) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.Camera_y))) * N(G.Zoom_temp)));
        this.setPenColor("#00ff6a");
        this.setPenSize((N(7) * N(G.Zoom_temp)));
        this.setPenParam(S("transparency"), 80);
        this.penDown();
        this.gotoXY((N((N(G.Menu.item(73)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Menu.item(74)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        this.penUp();
      }
      if (B((B(equals(G.Scoping, "1")) && B(equals(G.Character_name, "Cyborg Pico"))))) {
        if (B((!B(equals(this.First_number, "0000"))))) {
          this.a = G.ID_num.item(G.IDs.itemNum(this.First_number));
          if (B((compare("20", G.CLOUD.item((N(this.a) + N(22)))) < 0))) {
            this.gotoXY((N((N(0) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.Camera_y))) * N(G.Zoom_temp)));
            this.setPenColor("#ff00dc");
            this.setPenSize((N(10) * N(G.Zoom_temp)));
            this.setPenParam(S("transparency"), (N(100) - N((N(G.CLOUD.item((N(this.a) + N(22)))) - N(20)))));
            this.penDown();
            this.gotoXY((N((N(G.CLOUD.item((N(this.a) + N(2)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.CLOUD.item((N(this.a) + N(3)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
            this.penUp();
          }
        }
      }
      if (B((B((!B(equals(G.Menu.item(68), "0")))) || B((!B(equals(G.Menu.item(114), "0"))))))) {
        if (B(equals(G.Menu.item(114), "0"))) {
          this.a = G.Menu.item(68);
          this.a = G.ID_num.item(G.IDs.itemNum(this.a));
        } else {
          this.a = G.Menu.item(114);
          this.a = G.ID_num.item(G.IDs.itemNum(this.a));
          if (B((compare(G.CLOUD.item((N(this.a) + N(2))), "400") < 0))) {
            G.Menu.replace(114, "0");
          }
        }
        this.gotoXY((N((N(0) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.Camera_y))) * N(G.Zoom_temp)));
        this.setPenColor("#ff0000");
        this.setPenSize((N(10) * N(G.Zoom_temp)));
        this.setPenParam(S("color"), G.Team_color_2.item(G.CLOUD.item((N(this.a) + N(27)))));
        this.setPenParam(S("transparency"), 50);
        this.penDown();
        this.gotoXY((N((N(G.CLOUD.item((N(this.a) + N(2)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.CLOUD.item((N(this.a) + N(3)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        this.penUp();
      }
      if (B((compare("39", G.My_shot.length) < 0))) {
        G.Inventory_2.deleteAll();
      }
  }

  // procedure: "Draw skill gage"
  *Draw_skill_gage(): ScriptGen {
    // スキルゲージの描画と F キー発動。ポイントは Max × Skill_2[+3] でクランプされる。
      if (B((compare((N(G.Max_skill_point) * N(G.Skill_2.item((N(G.Skill) + N(3))))), G.Skill_point) < 0))) {
        G.Skill_point = (N(G.Max_skill_point) * N(G.Skill_2.item((N(G.Skill) + N(3)))));
      }
      if (B((compare("0", G.Menu.item(38)) < 0))) {
        this.setPenColor("#0015ff");
      } else {
        this.setPenColor("#000000");
      }
      this.setPenParam(S("transparency"), 100);
      this.setPenSize(6);
      this.penDown();
      this.setPenParam(S("transparency"), 50);
      this.changeYBy(120);
      this.changeXBy(30);
      this.changeYBy(-160);
      this.changeXBy(-40);
      this.changeYBy(40);
      this.changeXBy(40);
      this.penUp();
      this.changeXBy(-36);
      this.changeYBy(-36);
      if (B((compare(G.Skill_point, G.Max_skill_point) < 0))) {
        this.setPenColor("#9a9a9a");
        this.d = "0";
      } else {
        this.setPenColor("#1d00ff");
        this.setPenParam(S("saturation"), (N(80) + N((N(mathop("sin", (N(this.rt.timer()) * N(250)))) * N(20)))));
        this.d = "1";
      }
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
      this.switchCostume((S("@") + S(G.Skill_2.item((N(G.Skill) + N(1))))));
      this.size = N(85);
      if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 480) < 0)) && B((compare(mathop("abs", this.y), 360) < 0))))))) {
        this.stamp();
      }
      yield* this.Pen_mode();
      this.changeYBy(-20);
      this.a = G.Skill_2.item((N(G.Skill) + N(3)));
      if (B((compare("1", this.a) < 0))) {
        this.changeXBy((N((N(this.a) - N(1))) * N(-6)));
        this.b = "0";
        this.setPenSize(10);
        const pips = Math.max(0, Math.floor(N(this.a)));
        for (let r = 0; r < pips; r++) {
          this.b = N(this.b) + N(1);
          if (B((compare(this.b, (N(mathop("floor", (N(G.Skill_point) / N(G.Max_skill_point)))) + N(1))) < 0))) {
            this.setPenColor("#00ffff");
          } else {
            this.setPenColor("#004e4e");
          }
          this.penDown();
          this.penUp();
          this.changeXBy(12);
          if (!this.rt.warpActive) yield;
        }
        this.changeXBy((N((N((N(this.a) - N(1))) * N(-6))) - N(12)));
      }
      this.changeYBy(40.5);
      this.changeXBy(31);
      this.gotoXY(203.5, -129);
      this.setPenColor("#9a9a9a");
      this.setPenSize(3.3);
      for (let i = 0; i < 8; i++) {
        this.changeXBy(3);
        this.penDown();
        this.changeYBy(112);
        this.penUp();
        this.changeYBy(-112);
        if (!this.rt.warpActive) yield;
      }
      this.penDown();
      this.changeXBy(-21);
      this.changeYBy(112);
      this.changeXBy(21);
      this.penUp();
      this.gotoXY(203.5, -129);
      this.c = (N(112) / N((N(G.Max_skill_point) / N(G.Skill_point))));
      if (B(equals(this.c, "0"))) {
        yield* this.CSM_menu("37", "0", "M", "4");
      } else {
        yield* this.CSM_menu("37", (N(mod((N(this.c) - N(1)), 112)) + N(1)), "M", "4");
      }
      this.a = mathop("floor", (N(G.Skill_point) / N(G.Max_skill_point)));
      if (B((compare(G.Menu.item(39), this.a) < 0))) {
        this.rt.soundPlay("08f870c107b7d9e6d4d128760790c5cd.wav");
      }
      G.Menu.replace(39, this.a);
      this.setPenColor("#7664ff");
      for (let i = 0; i < 8; i++) {
        this.changeXBy(3);
        this.penDown();
        this.changeYBy(G.Menu.item(37));
        this.penUp();
        this.changeYBy((N(0) - N(G.Menu.item(37))));
        if (!this.rt.warpActive) yield;
      }
      this.penDown();
      this.changeXBy(-21);
      this.changeYBy(G.Menu.item(37));
      this.changeXBy(21);
      this.penUp();
      yield* this.Stamp("217", "-13", "120", "スキルゲージアイコン");
      if (B(equals(G.Skill_2.item((N(G.Skill) + N(1))), "狙撃ワープ"))) {
        this.a = G.ID_num.item(G.IDs.itemNum(G.Sniping_player));
        if (B((B((B(equals(G.CLOUD.item((N(this.a) + N(15))), "1")) || B((B((compare(G.CLOUD.item((N(this.a) + N(2))), "400") < 0)) || B((!B((compare("0", G.CLOUD.item((N(this.a) + N(20)))) < 0)))))))) || B(equals(G.Sniping_player, "0000"))))) {
          this.d = "0";
        }
      }
      // F キー発動: d == "1"（満タン表示中）かつ生存時のみ。全消費してスキル弾を撃ち、
      // クールダウン Menu[38] はスキル表 [+5/+7/+9] の最大値。X < 400 では Menu[92] = 600（ワープ待ち）
      if (B(equals(this.F_key, "1"))) {
        this.F_key = "0";
        if (B((B(equals(this.d, "1")) && B((compare("0", G.Health) < 0))))) {
          G.Skill_point = N(G.Skill_point) + N((N(0) - N(G.Max_skill_point)));
          yield* this.Get_mission_point("Skill", "1");
          yield* this.Shot__c((N(Math.round(N((N(G.Skill) / N(15))))) + N(900)), equals("", ""));
          this.a = "3";
          this.b = "0";
          for (let i = 0; i < 3; i++) {
            this.a = N(this.a) + N(2);
            this.c = (N((N(G.Skill_2.item((N(G.Skill) + N(this.a)))) + N(1))) - N(1));
            if (B((compare(this.b, this.c) < 0))) {
              this.b = this.c;
            }
            if (!this.rt.warpActive) yield;
          }
          G.Menu.replace(38, this.b);
          if (B((compare(G.X, "400") < 0))) {
            G.Menu.replace(92, "600");
          }
        }
      }
  }

  // procedure: "Draw teammate"
  *Draw_teammate(): ScriptGen {
    // チームメンバーの行表示（最大5行）。this.c が Team リストの読み開始位置で、
    // All が自チーム見出しの位置を入れて呼ぶ。i は表示行番号。
      this.d = (N(163) + N((N(G.Menu.item(23)) - N(40))));
      this.h = (N((compare("1", G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Team_ID))) + N(28)))) < 0)) + N(0));
      this.i = "0";
      for (let i = 0; i < 5; i++) {
        this.e = G.Team.item(this.c);
        if (B(equals(this.e, ""))) {
          this.i = N(this.i) + N(1);
          G.Menu.replace((N(99) + N(this.i)), "-352");
        } else {
          if (B(equals(S(this.e).length, "5"))) {
            this.e = N(this.e) + N(-20000);
            // 名前が5文字組でない行は ID を4桁0埋めに直す
            const pad = Math.max(0, Math.floor(N((N(4) - N(S(this.e).length)))));
            for (let r = 0; r < pad; r++) {
              this.e = (S("0") + S(this.e));
              if (!this.rt.warpActive) yield;
            }
          }
          if (B((!B(equals(this.e, G.ID))))) {
            this.g = this.e;
            this.e = G.ID_num.item(G.IDs.itemNum(this.e));
            if (B((compare("400", G.CLOUD.item((N(this.e) + N(2)))) < 0))) {
              this.i = N(this.i) + N(1);
              if (B(equals(this.h, "1"))) {
                G.Menu.replace(67, (N(G.Menu.item(67)) + N(1)));
              }
              if (B((B(equals(G.Menu.item(114), this.g)) || B((B((compare(this.rt.mouse.x, "-215") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.d))), "14") < 0))))))) {
                yield* this.CSM_menu((N(99) + N(this.i)), "-237", "M", "4");
                G.Menu.replace(68, this.g);
                if (B((B((compare(this.rt.mouse.x, "-215") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.d))), "14") < 0))))) {
                  this.Mouse_touch = "Teammate marking";
                  this.Touch = this.g;
                }
              } else {
                yield* this.CSM_menu((N(99) + N(this.i)), "-352", "M", "4");
              }
              this.setPenColor("#252525");
              this.setPenSize(28);
              this.gotoXY(G.Menu.item((N(99) + N(this.i))), this.d);
              this.penDown();
              this.changeXBy(120);
              this.penUp();
              this.changeXBy(-120);
              if (B(this.Team_chat.contains(this.g))) {
                this.g = this.Team_chat.itemNum(this.g);
                this.changeXBy(185);
                this.setPenColor("#ffffff");
                this.setPenSize(18);
                this.changeXBy(-36);
                this.penDown();
                this.changeXBy(72);
                this.penUp();
                this.changeXBy(-36);
                if (B(equals(G.Language, "1"))) {
                  yield* this.Stamp(this.x, this.y, "90", (S("Chat ") + S(this.Chat_2.item(this.Team_chat.item((N(this.g) + N(1)))))));
                } else {
                  this.setEffect("BRIGHTNESS", -100);
                  yield* this.Draw_text(this.Chat_2.item((N(this.Team_chat.item((N(this.g) + N(1)))) + N(100))), this.Team_chat.item((N(this.g) + N(2))), "C", this.x);
                  this.setEffect("BRIGHTNESS", 0);
                }
                this.changeXBy(-185);
              }
              this.g = G.Skill_2.itemNum(G.Character_2.item((N(G.CLOUD.item((N(this.e) + N(14)))) + N(2))));
              this.setPenColor("#7664ff");
              this.setPenSize(28);
              this.penDown();
              if (B((compare("0", G.CLOUD.item((N(this.e) + N(29)))) < 0))) {
                this.changeXBy((N(120) / N((N(G.Skill_2.item((N(this.g) + N(1)))) / N((N(mod((N(G.CLOUD.item((N(this.e) + N(29)))) - N(1)), G.Skill_2.item((N(this.g) + N(1))))) + N(1)))))));
              }
              this.penUp();
              if (B(equals(G.CLOUD.item((N(this.e) + N(24))), "1"))) {
                yield* this.Stamp((N(G.Menu.item((N(99) + N(this.i)))) + N(15)), this.d, "60", (S(G.Character_2.item((N(G.CLOUD.item((N(this.e) + N(14)))) + N(1)))) + S(" body+")));
              } else {
                yield* this.Stamp((N(G.Menu.item((N(99) + N(this.i)))) + N(15)), this.d, "60", (S(G.Character_2.item((N(G.CLOUD.item((N(this.e) + N(14)))) + N(1)))) + S(" body")));
              }
              this.f = G.CLOUD.item((N(this.e) + N((N(G.Number_of_data) - N(1)))));
              this.a = "0";
              this.b = "0";
              const nameChars = Math.max(0, Math.floor(N(S(this.f).length)));
              for (let r = 0; r < nameChars; r++) {
                this.a = N(this.a) + N(1);
                this.switchCostume((S("Font ") + S(letterOf(this.f, this.a))));
                this.b = N(this.b) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
                if (!this.rt.warpActive) yield;
              }
              this.b = N(this.b) + N(-2);
              this.b = (N((N(84) / N(this.b))) * N(100));
              this.changeXBy(18);
              this.setY((N(this.d) + N(6)));
              this.setEffect("COLOR", (N(G.Team_color_2.item(G.CLOUD.item((N(this.e) + N(27))))) * N(2)));
              if (B((compare("65", this.b) < 0))) {
                yield* this.Draw_text(this.f, "65", "L", this.x);
              } else {
                yield* this.Draw_text(this.f, this.b, "L", this.x);
              }
              this.setEffect("COLOR", 0);
              if (B((compare("-351", this.x) < 0))) {
                this.setPenColor("#00f2ff");
                this.setPenSize(7);
                this.changeXBy(-32);
                this.setY((N(this.d) - N(14)));
                this.a = "0";
                const pips = Math.max(0, Math.floor(N(G.Skill_2.item((N(this.g) + N(2))))));
                for (let r = 0; r < pips; r++) {
                  this.a = N(this.a) + N(1);
                  if (B((compare(mathop("floor", (N(G.CLOUD.item((N(this.e) + N(29)))) / N(G.Skill_2.item((N(this.g) + N(1)))))), this.a) < 0))) {
                    this.setPenColor("#252525");
                  }
                  this.penDown();
                  this.penUp();
                  this.changeXBy(9);
                  if (!this.rt.warpActive) yield;
                }
                this.j = G.CLOUD.item((N(this.e) + N(20)));
                this.k = G.CLOUD.item((N(this.e) + N(21)));
                if (B((compare(this.j, (N(this.k) / N(4))) < 0))) {
                  this.setPenColor("#674747");
                } else {
                  if (B((compare(this.j, (N(this.k) / N(2))) < 0))) {
                    this.setPenColor("#666747");
                  } else {
                    this.setPenColor("#4c6747");
                  }
                }
                this.setPenSize(8);
                this.gotoXY((N(G.Menu.item((N(99) + N(this.i)))) + N(35)), (N(this.d) - N(7)));
                this.penDown();
                this.changeXBy(85);
                this.penUp();
                this.changeXBy(-85);
                if (B((compare(this.j, (N(this.k) / N(4))) < 0))) {
                  this.setPenColor("#e60000");
                } else {
                  if (B((compare(this.j, (N(this.k) / N(2))) < 0))) {
                    this.setPenColor("#faff00");
                  } else {
                    this.setPenColor("#2aff00");
                  }
                }
                this.penDown();
                this.changeXBy((N(85) / N((N(this.k) / N(this.j)))));
                this.penUp();
              }
              this.d = N(this.d) + N(-35);
            }
          }
        }
        this.c = N(this.c) + N(1);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw screen stamp"
  *Draw_screen_stamp(): ScriptGen {
    // Screen_stamp（6 フィールド組: [コスチューム, X, Y, 向き, サイズ, GHOST]）を
    // カメラ換算して一括スタンプする。
      this.a = "1";
      const records = Math.max(0, Math.floor(N((N(this.Screen_stamp.length) / N(6)))));
      for (let r = 0; r < records; r++) {
        this.setEffect("GHOST", this.Screen_stamp.item((N(this.a) + N(5))));
        this.pointInDirection(this.Screen_stamp.item((N(this.a) + N(3))));
        yield* this.Stamp((N((N(this.Screen_stamp.item((N(this.a) + N(1)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Screen_stamp.item((N(this.a) + N(2)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), (N(this.Screen_stamp.item((N(this.a) + N(4)))) * N(G.Zoom_temp)), this.Screen_stamp.item(this.a));
        this.setEffect("GHOST", 0);
        this.a = N(this.a) + N(6);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw map object %s %s %s"
  *Draw_map_object(X: any, Y: any, num: any): ScriptGen {
      // タレット / 車両パッドの状態更新と描画。G.Turrets は 15 フィールドレコードで、
      // num はその先頭オフセット（0 = 車両パッド、15 = 砲台）。
      // レコード: [1]=x [2]=y [3]=砲身の現在回転 [4]=仰角（搭載時は所有者 ID が入ることもある）
      //   [5]=透明度 [6]=車両名 or 仰角の現在値 [7]=タイマー（0..360 で 1 周）
      //   [8]=目標回転（"-" はアイドル） [9]=射程 [10]=発射クールダウン
      //   [11]=種別（Cannon / Missile） [12..13]=目標位置 [14]=リロード量
      // Temp1_2 へコピーして処理し、最後に書き戻す。引数 X/Y は描画用の画面座標。
      this.Temp1_2.deleteAll();
      for (let k = 1; k <= 15; k++) {
        this.Temp1_2.add(G.Turrets.item((N(num) + N(k))));
        if (!this.rt.warpActive) yield;
      }
      const T = this.Temp1_2;
      if (B(equals(this.rt.username, "uk-400"))) {
        if (B(this.rt.keyIsPressed(S("m")))) {
          T.replace(7, (N(T.item(7)) + N((N(5) * N(G.FPS_temp)))));
        }
      }
      if (B(equals(num, "0"))) {
        // 車両パッド: 操作者（Menu[73]）が居ない間タイマーが進む
        if (B(equals(G.Menu.item(73), "-")) && B((B(equals(this.rt.username, "uk-400")) || B(compare("3", G.Active_players) < 0)))) {
          T.replace(7, (N(T.item(7)) + N((N(0.133) * N(G.FPS_temp)))));
        } else {
          T.replace(3, "90");
          T.replace(4, "83");
          T.replace(7, "0");
        }
        if (B(compare("360", T.item(7)) < 0)) {
          // 搭乗: 同じグリッドセルに居て体力があれば車両の武器セットへ乗り換える
          if (B(equals(Math.round(N((N(T.item(1)) / N(50)))), Math.round(N((N(G.X) / N(50))))))
              && B(equals(Math.round(N((N(T.item(2)) / N(50)))), Math.round(N((N(G.Y) / N(50))))))) {
            if (B(compare("0", G.Health) < 0)) {
              G.Object_trigger = (S((N(num) / N(10))) + S("100000"));
              let sw = G.Special_weapon_2.itemNum(T.item(6));
              G.Max_health = Math.round(N((N(G.Character_2.item((N(G.Character) + N(4)))) * N(G.Special_weapon_2.item((N(sw) + N(1)))))));
              G.Health = G.Max_health;
              G.Temp_inventory.deleteAll();
              for (let k = 1; k <= 31; k++) {
                G.Temp_inventory.add(G.Inventory_2.item(k));
                if (!this.rt.warpActive) yield;
              }
              G.Special_weapon = "1";
              G.Inventory_2.deleteAll();
              for (let s = 0; s < 5; s++) {
                G.Inventory_2.add("");
                G.Inventory_2.add("");
                for (let k = 0; k < 4; k++) {
                  G.Inventory_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                if (!this.rt.warpActive) yield;
              }
              G.Inventory_2.add("1");
              sw = N(sw) + N(2);
              let slot: any = "0";
              const weapons = Math.max(0, Math.floor(N(G.Special_weapon_2.item(sw))));
              for (let w = 0; w < weapons; w++) {
                sw = N(sw) + N(1);
                const wname = G.Special_weapon_2.item(sw);
                G.Inventory_2.replace((N(slot) + N(1)), wname);
                const wtype = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(wname))) + N(1)));
                G.Inventory_2.replace((N(slot) + N(2)), wtype);
                const capacity = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(wname))) + N(2)));
                if (B(S(wtype).toLowerCase().includes(S("サブ")))) {
                  G.Inventory_2.replace((N(slot) + N(3)), (N(capacity) * N(G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(wname))) + N(4))))));
                } else {
                  G.Inventory_2.replace((N(slot) + N(3)), capacity);
                }
                G.Inventory_2.replace((N(slot) + N(4)), capacity);
                slot = N(slot) + N(6);
                if (!this.rt.warpActive) yield;
              }
              T.replace(5, "0");
              T.replace(7, "0");
              G.Menu.replace(35, "0");
              G.Menu.replace(36, "0");
              yield* this.Put_buff("平和", "90");
            }
          }
          if (B(compare(T.item(4), "82") < 0)) {
            T.replace(4, (N(T.item(4)) + N((N(2) * N(G.FPS_temp)))));
          } else {
            T.replace(4, "82");
          }
        } else {
          if (B(compare("348.933", T.item(7)) < 0)) {
            // 搭乗直前: 仰角を 17 へ倒し、透明度を 100 へ
            if (B(compare("17", T.item(4)) < 0)) {
              T.replace(4, (N(T.item(4)) + N((N(-2) * N(G.FPS_temp)))));
            } else {
              T.replace(4, "17");
              if (B(compare(T.item(5), "100") < 0)) {
                T.replace(5, (N(T.item(5)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                T.replace(5, "100");
              }
            }
          } else {
            if (B(compare(T.item(7), "90") < 0)) {
              if (B(compare(T.item(4), "82") < 0)) {
                T.replace(4, (N(T.item(4)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                T.replace(4, "82");
              }
            }
          }
        }
      } else {
        T.replace(7, (N(T.item(7)) + N((N(0.25) * N(G.FPS_temp)))));
        this.c = "0";
        if (B(equals(T.item(8), "-"))) {
          // アイドル: 1 周したら同セルのプレイヤーを検知（c = "1" で接近表示）
          if (B(compare("360", T.item(7)) < 0)) {
            if (B(equals(Math.round(N((N(T.item(1)) / N(50)))), Math.round(N((N(G.X) / N(50))))))
                && B(equals(Math.round(N((N(T.item(2)) / N(50)))), Math.round(N((N(G.Y) / N(50))))))) {
              this.c = "1";
            }
          } else {
            if (B(compare("328", T.item(7)) < 0)) {
              // 328..360: 仰角 17 → 透明度 100 → 回転 90 の順に段階リセット
              if (B(compare("17", T.item(4)) < 0)) {
                T.replace(4, (N(T.item(4)) + N((N(-2) * N(G.FPS_temp)))));
              } else {
                T.replace(4, "17");
                if (B(compare(T.item(5), "100") < 0)) {
                  T.replace(5, (N(T.item(5)) + N((N(2) * N(G.FPS_temp)))));
                } else {
                  T.replace(5, "100");
                  if (B(compare(T.item(6), "90") < 0)) {
                    T.replace(6, (N(T.item(6)) + N((N(2) * N(G.FPS_temp)))));
                  } else {
                    T.replace(6, "90");
                  }
                }
              }
            } else {
              if (B(compare(T.item(7), "120") < 0)) {
                // ..120: リロード → 仰角 → 透明度 → 82 の順に段階リセット
                if (B(compare("0", T.item(14)) < 0)) {
                  T.replace(14, (N(T.item(14)) + N((N(-0.8) * N(G.FPS_temp)))));
                } else {
                  T.replace(14, "0");
                  if (B(compare("0", T.item(6)) < 0)) {
                    T.replace(6, (N(T.item(6)) + N((N(-2) * N(G.FPS_temp)))));
                  } else {
                    T.replace(6, "0");
                    if (B(compare("0", T.item(5)) < 0)) {
                      T.replace(5, (N(T.item(5)) + N((N(-2) * N(G.FPS_temp)))));
                    } else {
                      T.replace(5, "0");
                      if (B(compare(T.item(4), "82") < 0)) {
                        T.replace(4, (N(T.item(4)) + N((N(2) * N(G.FPS_temp)))));
                      } else {
                        T.replace(4, "82");
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          if (B(compare("-1", T.item(10)) < 0)) {
            // 照準中: 砲身（3）と仰角（6、Cannon のみ）を目標（8 / 10）へ回す
            let aligned: any = "0";
            let diff = mod((N((N(T.item(8)) - N(T.item(3)))) + N(180)), 360);
            if (B(compare(mathop("abs", (N(diff) - N(180))), mathop("ceiling", (N(2) * N(G.FPS_temp)))) < 0)) {
              T.replace(3, T.item(8));
              aligned = N(aligned) + N(1);
              if (B(equals(T.item(11), "Missile"))) {
                T.replace(14, (N(T.item(14)) + N((N(0.8) * N(G.FPS_temp)))));
                if (B(compare("60", T.item(14)) < 0)) {
                  T.replace(14, "60");
                  T.replace(10, "-1");
                }
              }
            } else {
              if (B(compare("180", diff) < 0)) {
                T.replace(3, (N(T.item(3)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                T.replace(3, (N(T.item(3)) - N((N(2) * N(G.FPS_temp)))));
              }
            }
            if (B(equals(T.item(11), "Cannon"))) {
              diff = mod((N((N(T.item(10)) - N(T.item(6)))) + N(180)), 360);
              if (B(compare(mathop("abs", (N(diff) - N(180))), mathop("ceiling", (N(2) * N(G.FPS_temp)))) < 0)) {
                T.replace(6, T.item(10));
                aligned = N(aligned) + N(1);
              } else {
                if (B(compare("180", diff) < 0)) {
                  T.replace(6, (N(T.item(6)) + N((N(2) * N(G.FPS_temp)))));
                } else {
                  T.replace(6, (N(T.item(6)) - N((N(2) * N(G.FPS_temp)))));
                }
              }
              if (B(equals(aligned, "2"))) {
                T.replace(10, "-1");
              }
            }
          } else {
            // 発射カウントダウン: item10 が下限を割ったら撃つ
            const savedCd = T.item(10);
            this.a = T.item(10);
            T.replace(10, (N(T.item(10)) - N(G.FPS_temp)));
            if (B(equals(T.item(11), "Cannon"))) {
              if (B(compare(T.item(10), "-60") < 0)) {
                this.rt.soundPlay("cb2303c485b0e35bee97117839f54038.wav");
                G.Bullet_and_effect.add(T.item(4));
                G.Bullet_and_effect.add("迫撃砲弾");
                G.Bullet_and_effect.add(T.item(1));
                G.Bullet_and_effect.add(T.item(2));
                G.Bullet_and_effect.add(T.item(3));
                G.Bullet_and_effect.add((N(mathop("sin", T.item(6))) * N(T.item(9))));
                G.Bullet_and_effect.add((N((N(mathop("cos", T.item(6))) * N(T.item(9)))) / N(2)));
                G.Bullet_and_effect.add("100");
                G.Bullet_and_effect.add("0");
                G.Bullet_and_effect.add("0");
                T.replace(4, "17");
                T.replace(8, "-");
              }
            } else {
              if (B(compare(T.item(10), "-15") < 0)) {
                // ミサイル: 10 フレーム周期の位相が進んだフレームだけ発射する
                T.replace(10, (N(T.item(10)) - N(G.FPS_temp)));
                const phaseB = (N((compare(mod((N(T.item(10)) + N(5)), 10), mod((N(savedCd) + N(5)), 10)) > 0)) + N(0));
                const phaseA = (N((compare(mod(T.item(10), 10), mod(savedCd, 10)) > 0)) + N(0));
                let ang = random(1, 360);
                const spread = random(0, 400);
                const fx = (N((N(T.item(12)) + N((N(mathop("sin", ang)) * N(spread))))) - N(T.item(1)));
                const gy = (N((N(T.item(13)) + N((N(mathop("cos", ang)) * N(spread))))) - N(T.item(2)));
                ang = (N(mathop("sqrt", (N((N(fx) * N(fx))) + N((N(gy) * N(gy)))))) / N(20));
                if (B(compare("0", (N(phaseA) + N(phaseB))) < 0)) {
                  this.rt.soundPlay("d781211549b5e4f1c52329f0137d5094.wav");
                  G.Bullet_and_effect.add(T.item(4));
                  G.Bullet_and_effect.add("ミサイル");
                  G.Bullet_and_effect.add((N((N(T.item(1)) + N((N(mathop("sin", T.item(3))) * N(15))))) + N((N(mathop("sin", (N(T.item(3)) + N(90)))) * N((N(23) - N((N(phaseB) * N(46)))))))));
                  G.Bullet_and_effect.add((N((N(T.item(2)) + N((N(mathop("cos", T.item(3))) * N(15))))) + N((N(mathop("cos", (N(T.item(3)) + N(90)))) * N((N(23) - N((N(phaseB) * N(46)))))))));
                  G.Bullet_and_effect.add(T.item(3));
                  G.Bullet_and_effect.add(ang);
                  G.Bullet_and_effect.add((N(ang) / N(2)));
                  G.Bullet_and_effect.add((N(mathop("atan", (N(fx) / N(gy)))) + N((N((compare(gy, "0") < 0)) * N(180)))));
                  G.Bullet_and_effect.add("0");
                  G.Bullet_and_effect.add("100");
                }
                if (B(compare(T.item(10), "-165") < 0)) {
                  T.replace(4, "17");
                  T.replace(8, "-");
                }
              }
            }
          }
        }
        if (B(equals(this.c, "1"))) {
          yield* this.CSM_menu("69", "160", "M", "4");
        } else {
          yield* this.CSM_menu("69", "520", "M", "4");
        }
      }
      if (B(compare("360", T.item(7)) < 0)) {
        T.replace(7, "360");
      }
      // 描画: 土台の円とタイマーの弧、土台スタンプ、ゲージ
      this.gotoXY(X, Y);
      this.pointInDirection(90);
      this.setPenColor("#000000");
      this.setPenSize((N(80) * N(G.Zoom_temp)));
      this.penDown();
      this.penUp();
      this.setPenColor("#737373");
      this.setPenSize((N(12.3) * N(G.Zoom_temp)));
      if (B(equals(S(T.item(4)).length, "4"))) {
        this.b = "17";
      } else {
        this.b = T.item(4);
      }
      this.a = this.b;
      this.c = mathop("floor", (N(this.a) / N(18)));
      for (let side = 0; side < 2; side++) {
        const ticks = Math.max(0, Math.floor(N(this.c)));
        for (let k = 0; k < ticks; k++) {
          this.gotoXY((N(X) + N((N(mathop("sin", this.a)) * N((N(43) * N(G.Zoom_temp)))))), (N(Y) + N((N(mathop("cos", this.a)) * N((N(43) * N(G.Zoom_temp)))))));
          this.penDown();
          this.gotoXY((N(X) + N((N(mathop("sin", this.a)) * N((N(-43) * N(G.Zoom_temp)))))), (N(Y) + N((N(mathop("cos", this.a)) * N((N(43) * N(G.Zoom_temp)))))));
          this.a = N(this.a) + N(-18);
          if (!this.rt.warpActive) yield;
        }
        this.penUp();
        this.a = (N(this.b) + N(180));
        if (!this.rt.warpActive) yield;
      }
      this.penUp();
      yield* this.Stamp(X, Y, (N(100) * N(G.Zoom_temp)), "Turret base");
      this.a = T.item(7);
      if (B(compare("180", this.a) < 0)) {
        this.pointInDirection((N(this.a) - N(180)));
        yield* this.Stamp(X, Y, (N(100) * N(G.Zoom_temp)), "Turret gage1");
      } else {
        this.pointInDirection(this.a);
        yield* this.Stamp(X, Y, (N(100) * N(G.Zoom_temp)), "Turret gage2");
      }
      this.a = (N((N(50) + N((N(T.item(5)) / N(2))))) * N(G.Zoom_temp));
      if (B(equals(num, "0"))) {
        if (B(compare("353.35", T.item(7)) < 0)) {
          this.rotationStyle = "don't rotate";
          this.setEffect("GHOST", (N(100) - N(T.item(5))));
          if (B(equals(T.item(6), "戦車"))) {
            yield* this.Stamp(X, Y, this.a, (S("+") + S(T.item(6))));
          } else {
            yield* this.Stamp(X, Y, (N(this.a) * N((N(1.3) + N((N(mathop("sin", (N(this.rt.timer()) * N(150)))) * N(0.05)))))), (S("+") + S(T.item(6))));
          }
          this.setEffect("GHOST", 0);
          this.rotationStyle = "all around";
        }
      } else {
        if (B(equals(Math.round(N(this.b)), "17"))) {
          const scale = (N(this.a) / N(100));
          this.c = scale;
          this.pointInDirection(T.item(3));
          if (B(equals(T.item(11), "Missile"))) {
            this.moveSteps((N(-17) * N(scale)));
            this.turnLeft(90);
            this.moveSteps((N((N(20) - N((N(14) / N((N(60) / N(T.item(14)))))))) * N(scale)));
            this.turnRight(90);
            this.setPenColor("#5a5a5a");
            this.setPenSize((N(18) * N(scale)));
            for (let k = 0; k < 2; k++) {
              this.penDown();
              this.moveSteps((N(34) * N(scale)));
              this.moveSteps((N(-34) * N(scale)));
              this.penUp();
              this.turnRight(90);
              this.moveSteps((N((N(2) * N((N(20) - N((N(14) / N((N(60) / N(T.item(14)))))))))) * N(scale)));
              this.turnLeft(90);
              if (!this.rt.warpActive) yield;
            }
            yield* this.Stamp(X, Y, this.a, "Turret2");
            this.moveSteps((N(17) * N(scale)));
            if (B(compare("0", T.item(14)) < 0)) {
              this.d = (N(0) - N(T.item(14)));
              this.moveSteps((N(T.item(14)) * N(scale)));
              if (B(compare("30", T.item(14)) < 0)) {
                if (B(equals(T.item(14), "60"))) {
                  // 満タン時は目標へ赤い照準線を引く
                  this.setPenColor("#ff0000");
                  this.setPenSize((N(15) * N(scale)));
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.d = this.x;
                  this.e = this.y;
                  this.gotoXY((N((N(T.item(12)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(T.item(13)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 50);
                  this.gotoXY(this.d, this.e);
                  this.penUp();
                }
                this.setPenColor("#404040");
                this.setPenSize((N(10) * N(scale)));
                this.penDown();
                this.moveSteps((N((N((N(0) - N(T.item(14)))) + N(30))) * N(scale)));
                this.penUp();
                this.d = "-30";
              }
              this.setPenColor("#5a5a5a");
              this.setPenSize((N(15) * N(scale)));
              this.penDown();
              this.moveSteps((N(this.d) * N(scale)));
              this.penUp();
            }
            this.moveSteps((N(-24) * N(scale)));
            this.setPenColor("#737373");
            this.setPenSize((N(20) * N(scale)));
            this.penDown();
            for (let k = 0; k < 20; k++) {
              this.moveSteps((N(mathop("sin", T.item(6))) * N((N(1.2) * N(scale)))));
              this.changePenParam(S("brightness"), (N(mathop("cos", T.item(6))) * N(1.25)));
              if (!this.rt.warpActive) yield;
            }
          } else {
            yield* this.Stamp(X, Y, this.a, "Turret1");
            this.setPenColor("#737373");
            this.setPenSize((N(16) * N(scale)));
            this.penDown();
            for (let k = 0; k < 20; k++) {
              this.moveSteps((N(mathop("sin", T.item(6))) * N((N(2) * N(scale)))));
              this.changePenParam(S("brightness"), (N(mathop("cos", T.item(6))) * N(1.25)));
              if (!this.rt.warpActive) yield;
            }
          }
          this.penUp();
          this.gotoXY(X, Y);
          this.setPenColor("#000000");
          this.setPenSize((N(70.5) * N(G.Zoom_temp)));
          this.setPenParam(S("transparency"), T.item(5));
          this.penDown();
          this.penUp();
        }
      }
      for (let k = 1; k <= 15; k++) {
        G.Turrets.replace((N(num) + N(k)), T.item(k));
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw arrow"
  *Draw_arrow(): ScriptGen {
    // チュートリアル用の誘導矢印。Menu[48] が位相（毎フレーム -1、負で 180 に巻き戻し）、
    // Menu[45] = (cos(位相)+1) × 距離 が矢印の進行量。ステップ 1/8/9 で経路が違う。
    // Menu[79] は作成者チェック用のカウンタで、90 に達すると Create_user_ID を作り直す。
      if (B((compare(G.Tutorial.item(2), "10") < 0))) {
        if (B(S("1 8 9").toLowerCase().includes(S(G.Tutorial.item(2)).toLowerCase()))) {
          yield* this.Pen_mode();
          this.setPenColor("#ff0000");
          this.setPenSize((N(8) * N(G.Zoom_temp)));
          yield* this.CSM_menu("48", "-1", "C", "0");
          if (B((compare(G.Menu.item(48), "0") < 0))) {
            G.Menu.replace(45, "0");
            G.Menu.replace(48, "180");
          }
          if (B(equals(G.Tutorial.item(2), "1"))) {
            G.Menu.replace(45, (N((N(mathop("cos", G.Menu.item(48))) + N(1))) * N(600)));
            this.gotoXY((N((N(0) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.All_camera_y))) * N(G.Zoom_temp)));
            this.penDown();
            yield* this.Arrow_bar("0", "0", "50");
            yield* this.Arrow_bar("-90", "50", "750");
            yield* this.Arrow_bar("0", "750", "850");
            yield* this.Arrow_bar("90", "850", "1000");
            yield* this.Arrow_bar("0", "1000", "1200");
          }
          if (B(equals(G.Tutorial.item(2), "8"))) {
            G.Menu.replace(45, (N((N(mathop("cos", G.Menu.item(48))) + N(1))) * N(325)));
            this.gotoXY((N((N(-550) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(350) - N(G.All_camera_y))) * N(G.Zoom_temp)));
            this.penDown();
            yield* this.Arrow_bar("90", "0", "650");
            this.setPenColor("#ff0000");
            this.setPenSize((N(160) * N(G.Zoom_temp)));
            this.setPenParam(S("transparency"), 80);
            this.penDown();
            this.penUp();
            this.a = (N(100) / N((N(29) / N((N(58) - N((N(G.Tutorial.item(4)) + N(29))))))));
            if (B((compare(this.a, "0") < 0))) {
              this.a = "0";
            }
            this.setEffect("BRIGHTNESS", 100);
            yield* this.Draw_text((S((N(Math.round(N((N(this.a) * N(10))))) / N(10))) + S("%")), (N(120) * N(G.Zoom_temp)), "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
            this.setPenColor("#ff0000");
            this.setPenSize((N(8) * N(G.Zoom_temp)));
            this.penDown();
          }
          if (B(equals(G.Tutorial.item(2), "9"))) {
            G.Menu.replace(45, (N((N(mathop("cos", G.Menu.item(48))) + N(1))) * N(425)));
            this.gotoXY((N((N(100) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(350) - N(G.All_camera_y))) * N(G.Zoom_temp)));
            this.penDown();
            yield* this.Arrow_bar("90", "0", "100");
            yield* this.Arrow_bar("180", "100", "200");
            yield* this.Arrow_bar("90", "200", "350");
            yield* this.Arrow_bar("180", "350", "450");
            yield* this.Arrow_bar("-90", "450", "600");
            yield* this.Arrow_bar("180", "600", "750");
            yield* this.Arrow_bar("90", "750", "850");
          }
          this.setPenParam(S("transparency"), 60);
          this.turnRight(135);
          this.moveSteps((N(15) * N(G.Zoom_temp)));
          this.penUp();
          this.moveSteps((N(-15) * N(G.Zoom_temp)));
          this.turnRight(90);
          this.penDown();
          this.moveSteps((N(15) * N(G.Zoom_temp)));
          this.penUp();
        }
      }
      if (B((!B(equals(G.Menu.item(79), "-"))))) {
        if (B((compare(G.Menu.item(79), "90") < 0))) {
          if (B(equals(G.Menu.item(50), "2"))) {
            G.Menu.replace(79, (N(G.Menu.item(79)) + N(G.FPS_temp)));
          }
        } else {
          if (B((B(equals(G.Creator, "1")) && B((compare((N(G.Menu.item(77)) + N(G.Menu.item(78))), "2") < 0))))) {
            this.rt.stopAll();
            return;
          }
          yield* this.Create_user_ID();
          G.Menu.replace(79, "-");
        }
      }
  }

  // procedure: "Arrow bar %s %s %s"
  *Arrow_bar(direction: any, start: any, finish: any): ScriptGen {
    // 矢印の1区間。Menu[45] が区間内なら矢じりを描いて残りを進み、外なら区間全長を素通りする。
      this.pointInDirection(direction);
      if (B((compare(start, G.Menu.item(45)) < 0))) {
        if (B((compare(G.Menu.item(45), finish) < 0))) {
          this.moveSteps((N((N(G.Menu.item(45)) - N(start))) * N(G.Zoom_temp)));
          this.turnRight(135);
          this.moveSteps((N(15) * N(G.Zoom_temp)));
          this.penUp();
          this.moveSteps((N(-15) * N(G.Zoom_temp)));
          this.turnRight(90);
          this.penDown();
          this.moveSteps((N(15) * N(G.Zoom_temp)));
          this.penUp();
          this.moveSteps((N(-15) * N(G.Zoom_temp)));
          this.turnRight(135);
          this.setPenParam(S("transparency"), 60);
          this.penDown();
          this.moveSteps((N((N(finish) - N(G.Menu.item(45)))) * N(G.Zoom_temp)));
        } else {
          this.moveSteps((N((N(finish) - N(start))) * N(G.Zoom_temp)));
        }
      } else {
        this.setPenParam(S("transparency"), 60);
        this.moveSteps((N((N(finish) - N(start))) * N(G.Zoom_temp)));
      }
  }

  // procedure: "Draw tutorial"
  *Draw_tutorial(): ScriptGen {
    // チュートリアル枠のスタンプ。末尾の Check != "TACT-AIM" での stopAll は改竄検出（原作のまま）。
      if (B((compare(G.Tutorial.item(2), "10") < 0))) {
        this.pointInDirection(90);
        yield* this.Stamp("0", G.Tutorial.item(1), "100", "Tutorial frame");
        yield* this.Stamp("0", (N(G.Tutorial.item(1)) - N(G.Tutorial.item(3))), "100", "Tutorial bar");
        if (B(equals(G.Language, "1"))) {
          yield* this.Stamp("0", G.Tutorial.item(1), "100", (S("チュートリアル") + S(G.Tutorial.item(2))));
        } else {
          yield* this.Stamp("0", G.Tutorial.item(1), "100", (S("Tutorial") + S(G.Tutorial.item(2))));
        }
      }
      if (B((!B(equals(G.Check, "TACT-AIM"))))) {
        this.rt.stopAll();
        return;
      }
  }

  // procedure: "Hand position %s %s %s %s %s %s"
  *Hand_position(X: any, Y: any, direction: any, distance: any, hand_direction: any, num: any): ScriptGen {
    // 手の位置を Motion[num .. num+2] へ書く: 向き Motion[3] 基準で sin/cos 配置し、手の向きも記録する。
      G.Motion.replace(num, (N(X) + N((N(mathop("sin", (N(G.Motion.item(3)) + N(direction)))) * N(distance)))));
      G.Motion.replace((N(num) + N(1)), (N(Y) + N((N(mathop("cos", (N(G.Motion.item(3)) + N(direction)))) * N(distance)))));
      G.Motion.replace((N(num) + N(2)), mod((N(G.Motion.item(3)) + N(hand_direction)), 360));
  }

  // procedure: "Draw dummy rail"
  *Draw_dummy_rail(): ScriptGen {
    // ダミーの移動レール。Menu[49] の 120 フレーム周期で形が 3 種（なし/四角/ジグザグ）に変わる。
      this.a = (N(mod(mathop("floor", (N(G.Menu.item(49)) / N(120))), 3)) + N(1));
      if (B((compare("1", this.a) < 0))) {
        this.gotoXY((N((N(-550) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(400) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        this.setPenColor("#272727");
        this.setPenSize((N(8) * N(G.Zoom_temp)));
        this.setPenParam(S("transparency"), 100);
        this.penDown();
        this.setPenParam(S("transparency"), 20);
      }
      if (B(equals(this.a, "2"))) {
        this.gotoXY((N(this.x) + N((N(100) * N(G.Zoom_temp)))), (N(this.y) + N((N(100) * N(G.Zoom_temp)))));
        this.gotoXY((N(this.x) + N((N(100) * N(G.Zoom_temp)))), (N(this.y) - N((N(100) * N(G.Zoom_temp)))));
        this.gotoXY((N(this.x) - N((N(100) * N(G.Zoom_temp)))), (N(this.y) - N((N(100) * N(G.Zoom_temp)))));
        this.gotoXY((N(this.x) - N((N(100) * N(G.Zoom_temp)))), (N(this.y) + N((N(100) * N(G.Zoom_temp)))));
      }
      if (B(equals(this.a, "3"))) {
        this.changeXBy((N(200) * N(G.Zoom_temp)));
        this.changeYBy((N(100) * N(G.Zoom_temp)));
        this.changeXBy((N(-100) * N(G.Zoom_temp)));
        this.changeYBy((N(-200) * N(G.Zoom_temp)));
        this.changeXBy((N(-100) * N(G.Zoom_temp)));
        this.changeYBy((N(100) * N(G.Zoom_temp)));
      }
      this.penUp();
  }

  // procedure: "Draw ship"
  *Draw_ship(): ScriptGen {
    // 帰還ヘリのカットシーン。Menu[56] が残り時間で、1 未満になると "OK"（着陸完了:
    // プレイヤーを原点へ戻し、カメラをヘリ位置へ）。Menu[57] が Menu[60] から 900 進んだら Respawn。
      if (B((compare("0", G.Menu.item(56)) < 0))) {
        this.pointInDirection(90);
        yield* this.Stamp((N((N(G.Menu.item(57)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Menu.item(58)) - N(G.All_camera_y))) * N(G.Zoom_temp)), "120", "帰還用ヘリコプター胴体");
        this.pointInDirection(G.Menu.item(59));
        yield* this.Stamp((N((N(G.Menu.item(57)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Menu.item(58)) - N(G.All_camera_y))) * N(G.Zoom_temp)), "120", "帰還用ヘリコプター羽");
        this.pointInDirection(90);
        G.Menu.replace(57, (N(G.Menu.item(57)) + N((N(10) * N(G.FPS_temp)))));
        G.Menu.replace(59, (N(G.Menu.item(59)) + N((N(30) * N(G.FPS_temp)))));
        if (B((B((compare(mod(G.Menu.item(59), 180), "90") < 0)) && B((compare("90", mod((N(G.Menu.item(59)) - N((N(30) * N(G.FPS_temp)))), 180)) < 0))))) {
          this.rt.soundPlay("7ab638fa69c195bb946651c3c005f6e9.wav");
        }
        if (B((!B(equals(G.Menu.item(56), "OK"))))) {
          G.Menu.replace(56, (N(G.Menu.item(56)) - N(G.FPS_temp)));
          if (B((compare(G.Menu.item(56), "1") < 0))) {
            G.Menu.replace(56, "OK");
            G.Menu.replace(2, "520");
            G.X = "0";
            G.Y = "0";
            G.Speed_x = "0";
            G.Speed_y = "0";
            G.Camera_x = G.Menu.item(57);
            G.Camera_y = G.Menu.item(58);
          }
        }
        // ヘリが発進位置から 900 進んだら帰還完了として Respawn
        if (B((compare("900", (N(G.Menu.item(57)) - N(G.Menu.item(60)))) < 0))) {
          this.rt.soundPlay("2d5191d05c09d1e96a43283d3c3b4915.wav");
          yield* this.Respawn();
          G.Menu.replace(56, "0");
          yield* this.Add_combat_data("Back", "", "");
        }
        this.gotoXY((N((N((N(0) - N(G.Camera_x))) - N(40))) * N(G.Zoom_temp)), (N((N((N(0) - N(G.Camera_y))) - N(60))) * N(G.Zoom_temp)));
        this.setPenColor("#272727");
        this.setPenSize((N(20) * N(G.Zoom_temp)));
        this.penDown();
        this.changeXBy((N(80) * N(G.Zoom_temp)));
        this.penUp();
        this.changeXBy((N(-80) * N(G.Zoom_temp)));
        this.setPenColor("#828282");
        this.setPenSize((N(10) * N(G.Zoom_temp)));
        this.penDown();
        this.changeXBy((N(80) * N(G.Zoom_temp)));
        this.penUp();
        this.changeXBy((N(-80) * N(G.Zoom_temp)));
        this.setPenColor("#00f2ff");
        this.penDown();
        this.changeXBy((N((N(80) - N((N(80) / N((N(300) / N(G.Menu.item(56)))))))) * N(G.Zoom_temp)));
        this.penUp();
      }
  }

  // procedure: "Draw character mission"
  *Draw_character_mission(): ScriptGen {
    // 画面下端のミッション進捗バー。Character_tree[Tree+5] が上限、[+6] が現在値。
      this.a = G.Character_tree.item((N(G.Tree) + N(5)));
      this.b = G.Character_tree.item((N(G.Tree) + N(6)));
      if (B((!B(equals(this.a, this.b))))) {
        if (B((compare(this.b, (N(this.a) / N(10))) < 0))) {
          this.setPenColor("#424242");
        } else {
          this.setPenColor("#423200");
        }
        this.setPenSize(4);
        this.gotoXY(-240, -180);
        this.penDown();
        this.changeXBy(480);
        this.penUp();
        this.setPenColor("#e8aa00");
        this.gotoXY(-240, -180);
        this.penDown();
        this.changeXBy((N(480) / N((N(this.a) / N(this.b)))));
        this.penUp();
      }
  }

  // procedure: "Draw team point"
  *Draw_team_point(): ScriptGen {
    // TEAMMODE の上部表示。TEAMMODE_2[5] が "0" のときはチーム選択
    // （ホバーで Mouse_touch = "Red team" / "Blue team"）、他はスコアバーと勝敗表示。
      this.setPenColor("#000000");
      this.setPenSize(50);
      this.setPenParam(S("transparency"), 100);
      this.gotoXY(-240, 170);
      this.penDown();
      this.setPenParam(S("transparency"), 80);
      this.changeXBy(480);
      this.changeXBy(-480);
      this.penUp();
      if (B(equals(G.TEAMMODE_2.item(5), "0"))) {
        this.gotoXY(-230, 160);
        this.setEffect("BRIGHTNESS", 100);
        yield* this.Draw_text("Team select", "100", "L", "-230");
        this.setEffect("BRIGHTNESS", 0);
        this.a = "0";
        this.gotoXY(-30, 160);
        this.setPenSize(20);
        for (let i = 0; i < 2; i++) {
          if (B(equals(G.TEAMMODE_2.item(6), (N(this.a) + N(1))))) {
            this.setPenColor("#ff0000");
          } else {
            if (B((B((B(equals(this.a, "0")) && B((B((B((compare("-40", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "80") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(160))), "11") < 0)))))) || B((B(equals(this.a, "1")) && B((B((B((compare("100", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "220") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(160))), "11") < 0))))))))) {
              if (B(equals(this.a, "0"))) {
                this.Mouse_touch = "Red team";
              } else {
                this.Mouse_touch = "Blue team";
              }
              this.setPenColor("#c10000");
            } else {
              this.setPenColor("#820000");
            }
          }
          this.setPenParam(S("color"), G.Team_color_2.item(G.TEAMMODE_2.item((N(this.a) + N(8)))));
          this.penDown();
          this.changeXBy(100);
          this.penUp();
          this.changeXBy(40);
          this.a = N(this.a) + N(1);
          if (!this.rt.warpActive) yield;
        }
      } else {
        this.a = (N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(4)));
        if (B((compare(this.a, "200") < 0))) {
          this.a = "200";
        }
        this.setPenColor("#000000");
        this.setPenSize(6);
        this.gotoXY(-220, 155);
        this.penDown();
        this.changeXBy(440);
        this.changeXBy(-440);
        this.penUp();
        this.setPenColor("#9a0000");
        this.setPenParam(S("color"), G.Team_color_2.item(G.TEAMMODE_2.item(8)));
        this.penDown();
        this.changeXBy((N(440) / N((N(this.a) / N(G.TEAMMODE_2.item(3))))));
        this.penUp();
        this.setPenParam(S("color"), G.Team_color_2.item(G.TEAMMODE_2.item(9)));
        this.gotoXY(220, 155);
        this.penDown();
        this.changeXBy((N(-440) / N((N(this.a) / N(G.TEAMMODE_2.item(4))))));
        this.penUp();
        this.gotoXY(-220, 165);
        this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item(8))) * N(2)));
        yield* this.Draw_text(G.TEAMMODE_2.item(3), "100", "L", "-220");
        this.gotoXY(220, 165);
        this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item(9))) * N(2)));
        yield* this.Draw_text(G.TEAMMODE_2.item(4), "100", "R", "220");
        this.setEffect("COLOR", 0);
        this.gotoXY(0, 165);
        this.setEffect("BRIGHTNESS", 100);
        if (B(equals(G.TEAMMODE_2.item(5), "2"))) {
          if (B((compare("400", G.X) < 0))) {
            yield* this.Put_buff("平和", "5");
          }
          if (B((B(equals(G.TEAMMODE_2.item(3), G.TEAMMODE_2.item(4))) || B((compare((N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(4))), "100") < 0))))) {
            this.b = "DRAW";
          } else {
            if (B((B((B(equals(letterOf(G.Team_ID, 1), "1")) && B((compare(G.TEAMMODE_2.item(4), G.TEAMMODE_2.item(3)) < 0)))) || B((B(equals(letterOf(G.Team_ID, 1), "2")) && B((compare(G.TEAMMODE_2.item(3), G.TEAMMODE_2.item(4)) < 0))))))) {
              this.b = "WIN";
            } else {
              this.b = "LOSE";
            }
          }
          yield* this.Draw_text(this.b, (N(90) + N((N(mathop("sin", (N(this.rt.timer()) * N(300)))) * N(5)))), "C", "0");
          if (B((!B(equals(this.b, "DRAW"))))) {
            this.gotoXY(0, 150);
            if (B((compare(G.TEAMMODE_2.item(4), G.TEAMMODE_2.item(3)) < 0))) {
              yield* this.Draw_text((S("MVP: ") + S(G.TEAMMODE_2.item(18))), "50", "C", "0");
            } else {
              yield* this.Draw_text((S("MVP: ") + S(G.TEAMMODE_2.item(19))), "50", "C", "0");
            }
          }
        } else {
          yield* this.Draw_text(G.TEAMMODE_2.item(7), "100", "C", "0");
        }
        this.setEffect("BRIGHTNESS", 0);
      }
  }

  // procedure: "Draw item box %s"
  // 17.1 新設: アイテムスロット枠＋アイコンの共通描画（旧 slotFrame 相当）。
  *Draw_item_box(Item: any): ScriptGen {
      this.setPenSize(5);
      this.setPenParam(S("transparency"), 100);
      this.changeYBy(12.5);
      this.penDown();
      this.setPenParam(S("transparency"), 50);
      this.changeXBy(35);
      this.changeYBy(-35);
      this.changeXBy(-35);
      this.changeYBy(35);
      this.penUp();
      this.changeYBy(-30);
      this.changeXBy(5);
      this.setPenColor("#29ff00");
      this.setPenSize(6);
      this.penDown();
      const _cnt273 = Math.max(0, Math.floor(N(5)));
      for (let _rep273 = 0; _rep273 < _cnt273; _rep273++) {
        this.changeXBy(25);
        this.changeXBy(-25);
        this.changeYBy(5);
        if (!this.rt.warpActive) yield;
      }
      this.changeXBy(25);
      this.changeYBy(-25);
      this.penUp();
      this.changeXBy(-12.5);
      this.changeYBy(11.5);
      yield* this.Stamp(this.x, this.y, "77", (S("@") + S(Item)));
      this.changeYBy(1);
  }

  // procedure: "Build costume cache"
  // 17.1 新設 (warp): コスチューム名→番号のキャッシュを構築する。
  *Build_costume_cache(): ScriptGen {
    this.rt.pushWarp();
    try {
        this.Costume_cache___previous_costume = this.costumeNumberName("number");
        this.Costume_cache____Money_star = ":Money star";
        this.switchCostume(this.Costume_cache____Money_star);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache____Money_star))) {
          this.Costume_cache____Money_star = this.costumeNumberName("number");
        }
        this.Costume_cache___Bush = "Bush";
        this.switchCostume(this.Costume_cache___Bush);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Bush))) {
          this.Costume_cache___Bush = this.costumeNumberName("number");
        }
        this.Costume_cache___Center_lock_on = "Center lock on";
        this.switchCostume(this.Costume_cache___Center_lock_on);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Center_lock_on))) {
          this.Costume_cache___Center_lock_on = this.costumeNumberName("number");
        }
        this.Costume_cache___Center_lock_on0 = "Center lock on0";
        this.switchCostume(this.Costume_cache___Center_lock_on0);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Center_lock_on0))) {
          this.Costume_cache___Center_lock_on0 = this.costumeNumberName("number");
        }
        this.Costume_cache___Center_lock_on1 = "Center lock on1";
        this.switchCostume(this.Costume_cache___Center_lock_on1);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Center_lock_on1))) {
          this.Costume_cache___Center_lock_on1 = this.costumeNumberName("number");
        }
        this.Costume_cache___Center_lock_on2 = "Center lock on2";
        this.switchCostume(this.Costume_cache___Center_lock_on2);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Center_lock_on2))) {
          this.Costume_cache___Center_lock_on2 = this.costumeNumberName("number");
        }
        this.Costume_cache___Center_lock_on3 = "Center lock on3";
        this.switchCostume(this.Costume_cache___Center_lock_on3);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Center_lock_on3))) {
          this.Costume_cache___Center_lock_on3 = this.costumeNumberName("number");
        }
        this.Costume_cache___Door = "Door";
        this.switchCostume(this.Costume_cache___Door);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Door))) {
          this.Costume_cache___Door = this.costumeNumberName("number");
        }
        this.Costume_cache___Grid_wall = "Grid wall";
        this.switchCostume(this.Costume_cache___Grid_wall);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Grid_wall))) {
          this.Costume_cache___Grid_wall = this.costumeNumberName("number");
        }
        this.Costume_cache___Guy = "Guy";
        this.switchCostume(this.Costume_cache___Guy);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Guy))) {
          this.Costume_cache___Guy = this.costumeNumberName("number");
        }
        this.Costume_cache___Mud = "Mud";
        this.switchCostume(this.Costume_cache___Mud);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Mud))) {
          this.Costume_cache___Mud = this.costumeNumberName("number");
        }
        this.Costume_cache___Pen = "Pen";
        this.switchCostume(this.Costume_cache___Pen);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Pen))) {
          this.Costume_cache___Pen = this.costumeNumberName("number");
        }
        this.Costume_cache___Side_lock_on = "Side lock on";
        this.switchCostume(this.Costume_cache___Side_lock_on);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Side_lock_on))) {
          this.Costume_cache___Side_lock_on = this.costumeNumberName("number");
        }
        this.Costume_cache___Small = "Small";
        this.switchCostume(this.Costume_cache___Small);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Small))) {
          this.Costume_cache___Small = this.costumeNumberName("number");
        }
        this.Costume_cache___Spike_wall = "Spike wall";
        this.switchCostume(this.Costume_cache___Spike_wall);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Spike_wall))) {
          this.Costume_cache___Spike_wall = this.costumeNumberName("number");
        }
        this.Costume_cache___Wall = "Wall";
        this.switchCostume(this.Costume_cache___Wall);
        if (B(equals(this.costumeNumberName("name"), this.Costume_cache___Wall))) {
          this.Costume_cache___Wall = this.costumeNumberName("number");
        }
        this.switchCostume(this.Costume_cache___previous_costume);
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Draw text image %s %s %s %s %s %s %s %s %s %s"
  // 17.1 新設: 事前描画済み UI ラベル画像でテキストを描く。
  *Draw_text_image(text: any, size: any, position: any, X: any, image_costume: any, image_shift: any, text_advance: any, last_glyph: any, last_width: any, text_length: any): ScriptGen {
      this.Text_cache___scale = (N(size) / N(100));
      this.rotationStyle = "don't rotate";
      if (B((B(equals(position, "R")) || B(equals(position, "C"))))) {
        this.setX(-220);
        this.Font_size___Draw.replace(88, "0");
        yield* this.Pen_mode();
        const _cnt276 = Math.max(0, Math.floor(N(S(text).length)));
        for (let _rep276 = 0; _rep276 < _cnt276; _rep276++) {
          this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
          this.Text_cache___character = letterOf(text, this.Font_size___Draw.item(88));
          if (B(equals(this.Text_cache___character, "`"))) {
            yield* this.Pen_mode();
            this.setX(X);
            this.changeYBy((N(size) * N(-0.28)));
          } else {
            if (B(equals(this.Text_cache___character, " "))) {
              yield* this.Pen_mode();
              this.changeXBy((N(size) * N(0.08)));
            } else {
              this.switchCostume((S("Font ") + S(this.Text_cache___character)));
              this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
              yield* this.Pen_mode();
              this.Text_cache___glyph_width = (N(this.Text_cache___scale) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))));
              this.changeXBy(this.Text_cache___glyph_width);
              yield* this.Pen_mode();
              this.changeXBy((N(this.Text_cache___glyph_width) + N((N(size) * N(0.02)))));
            }
          }
          if (!this.rt.warpActive) yield;
        }
      }
      yield* this.Pen_mode();
      if (B(equals(position, "R"))) {
        this.setX((N(X) - N((N(this.x) + N(220)))));
      }
      if (B(equals(position, "C"))) {
        this.setX((N(X) - N((N((N(this.x) + N(220))) / N(2)))));
      }
      this.Font_size___Draw.replace(88, "0");
      if (B((B((B((compare(this.x, -215) > 0)) && B((compare((N(this.x) + N(text_advance)), 220) < 0)))) && B((compare(mathop("abs", this.y), 125) < 0))))) {
        this.changeXBy(image_shift);
        this.switchCostume(image_costume);
        this.size = N(size);
        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 360) < 0)) && B((compare(mathop("abs", this.y), 280) < 0))))))) {
          this.stamp();
        }
        yield* this.Pen_mode();
        this.changeXBy((N(text_advance) - N(image_shift)));
        this.Font_size___Draw.replace(88, text_length);
        this.Font_size___Draw.replace(89, last_glyph);
        this.Text_cache___character = letterOf(text, text_length);
        this.Text_cache___glyph_width = last_width;
      } else {
        const _cnt277 = Math.max(0, Math.floor(N(S(text).length)));
        for (let _rep277 = 0; _rep277 < _cnt277; _rep277++) {
          this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
          this.Text_cache___character = letterOf(text, this.Font_size___Draw.item(88));
          if (B(equals(this.Text_cache___character, "`"))) {
            yield* this.Pen_mode();
            this.setX(X);
            this.changeYBy((N(size) * N(-0.28)));
          } else {
            if (B(equals(this.Text_cache___character, " "))) {
              yield* this.Pen_mode();
              this.changeXBy((N(size) * N(0.08)));
            } else {
              this.switchCostume((S("Font ") + S(this.Text_cache___character)));
              this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
              yield* this.Pen_mode();
              this.Text_cache___glyph_width = (N(this.Text_cache___scale) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))));
              this.changeXBy(this.Text_cache___glyph_width);
              this.switchCostume(this.Font_size___Draw.item(89));
              this.size = N(size);
              if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 360) < 0)) && B((compare(mathop("abs", this.y), 280) < 0))))))) {
                this.stamp();
              }
              yield* this.Pen_mode();
              this.changeXBy((N(this.Text_cache___glyph_width) + N((N(size) * N(0.02)))));
            }
          }
          if (!this.rt.warpActive) yield;
        }
      }
      this.rotationStyle = "all around";
      this.setX(X);
      yield* this.Pen_mode();
  }

  // procedure: "mod wall effect"
  // 17.1 新設: 旧 Hit wall 前半の壁走査（mod wall ゲート/キャッシュ付き）。
  *mod_wall_effect(): ScriptGen {
      if (B((B((compare(this.c, this.mod_wall_c_min) > 0)) && B((compare(this.c, this.mod_wall_c_max) < 0))))) {
        this.IDX = (N((N(this.c) * N(50))) - N(G.X));
        this.IDY = (N((N(G.Wall___object.item((N(this.a) + N(4)))) * N(50))) - N(G.Y));
        if (B((B((B((compare(mathop("abs", this.IDX), "150") < 0)) && B((compare(mathop("abs", this.IDY), "150") < 0)))) || B(S(this.mod_wall_gate_types).toLowerCase().includes(S(this.b).toLowerCase()))))) {
          if (B(S("01 04 05 06 08 09 10 11 12 13 16 17 18 20 21 22 24 26 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
            this.d = G.Wall___object.item((N(this.a) + N(1)));
            if (B(S("01 06 20 21 22 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              if (B((compare(this.Laser_sight.length, 0) > 0))) {
                if (B(this.Laser_sight.contains(this.d))) {
                  this.c = this.Laser_sight.itemNum(this.d);
                  const _cnt278 = Math.max(0, Math.floor(N((N((N(this.Laser_sight.length) - N(this.c))) + N(1)))));
                  for (let _rep278 = 0; _rep278 < _cnt278; _rep278++) {
                    this.Laser_sight.delete(this.c);
                    if (!this.rt.warpActive) yield;
                  }
                }
              }
            }
            if (B((B((compare(mathop("abs", this.IDX), "100") < 0)) && B((compare(mathop("abs", this.IDY), "100") < 0))))) {
              this.Wall_position.add(this.d);
            }
          }
          if (B(equals(this.b, "28"))) {
            this.f = (N(this.Gem_wall.itemNum(G.Wall___object.item((N(this.a) + N(1))))) + N(1));
            if (B((compare(0, G.Wall___object.item((N(this.a) + N(6)))) < 0))) {
              G.Wall___object.replace((N(this.a) + N(7)), "0");
              this.Gem_wall.replace(this.f, "0");
            } else {
              if (B((compare("0", this.Gem_wall.item(this.f)) < 0))) {
                this.rt.soundPlay("973391be977e36a49510ff084d6be8d4.wav");
                G.Wall___object.replace((N(this.a) + N(7)), (N(G.Wall___object.item((N(this.a) + N(7)))) + N(this.Gem_wall.item(this.f))));
                G.Wall___object.replace((N(this.a) + N(5)), "0");
                this.Gem_wall.replace(this.f, "0");
                if (B((compare(G.TEAMMODE_2.item(24), G.Wall___object.item((N(this.a) + N(7)))) < 0))) {
                  yield* this.Shot_roll();
                  G.My_shot.add((S((N(this.Gimmick_wall.itemNum(G.Wall___object.item((N(this.a) + N(1))))) + N(800))) + S((S(G.Shot) + S("00")))));
                }
              }
            }
            if (B((B((compare(mathop("abs", this.IDX), "500") < 0)) && B((compare(mathop("abs", this.IDY), "500") < 0))))) {
              if (B((B((B(equals(letterOf(G.Team_ID, 1), "1")) && B((compare("3200", G.X) < 0)))) || B((B(equals(letterOf(G.Team_ID, 1), "2")) && B((compare(G.X, "3200") < 0))))))) {
                yield* this.Put_buff("負のジェムエネルギー", "5");
              }
              G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) + N(G.FPS_temp)));
              if (B((compare("150", G.Wall___object.item((N(this.a) + N(5)))) < 0))) {
                G.Wall___object.replace((N(this.a) + N(7)), "0");
              }
            }
          }
          if (B((B((compare(mathop("abs", this.IDX), "150") < 0)) && B((compare(mathop("abs", this.IDY), "150") < 0))))) {
            if (B(equals(this.b, "03"))) {
              this.d = (N(26) + N((N(equals(G.Character_name, "Military Pico")) * N(75))));
              if (B((B((compare(mathop("abs", this.IDX), this.d) < 0)) && B((compare(mathop("abs", this.IDY), this.d) < 0))))) {
                G.Bush = "1";
                G.Hiding = "1";
              }
            }
            if (B(equals(this.b, "06"))) {
              if (B((B((B((compare(mathop("abs", this.IDX), "60") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0)))) || B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "60") < 0))))))) {
                G.Health = N(G.Health) + N((N(-1) * N(G.FPS_temp)));
                if (B((compare(G.Health, "1") < 0))) {
                  G.Health = "1";
                }
                this.rt.soundPlay("c88062c14a33b3862fd63e922f22f8ab.wav");
                G.Menu.replace(6, "1");
                G.Menu.replace(7, "100");
                G.Menu.replace(8, "1");
              }
            }
            if (B(equals(this.b, "19"))) {
              if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
                this.rt.soundPlay("03fdd47e033ee79e7873032d7ed1442a.wav");
                G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", G.Wall___object.item((N(this.a) + N(5))))) * N((N(10) * N(G.FPS_temp)))));
                G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", G.Wall___object.item((N(this.a) + N(5))))) * N((N(10) * N(G.FPS_temp)))));
              }
            }
            if (B(equals(this.b, "27"))) {
              if (B((B((compare(mathop("abs", this.IDX), "26") < 0)) && B((compare(mathop("abs", this.IDY), "26") < 0))))) {
                this.Mud = "1";
              }
            }
          }
          if (B(equals(this.b, "23"))) {
            if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
              if (B((compare(G.Wall___object.item((N(this.a) + N(6))), "0") < 0))) {
                if (B(equals(G.Special_weapon, "0"))) {
                  G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) + N((N(15) * N(G.FPS_temp)))));
                  if (B((compare("2250", G.Wall___object.item((N(this.a) + N(5)))) < 0))) {
                    this.rt.soundPlay("2d5191d05c09d1e96a43283d3c3b4915.wav");
                    yield* this.Put_buff("平和", "60");
                    this.d = G.Wall___object.item((N(this.a) + N(7)));
                    G.X = (N((N((S(letterOf(this.d, 1)) + S((S(letterOf(this.d, 2)) + S(letterOf(this.d, 3)))))) - N(500))) * N(50));
                    G.Y = (N((N((S(letterOf(this.d, 4)) + S((S(letterOf(this.d, 5)) + S(letterOf(this.d, 6)))))) - N(500))) * N(50));
                    G.Wall___object.replace((N(this.a) + N(5)), "0");
                    G.Wall___object.replace((N(this.a) + N(6)), "300");
                    G.Wall___object.replace((N(G.Wall___object.itemNum((S((N((S(letterOf(this.d, 1)) + S((S(letterOf(this.d, 2)) + S(letterOf(this.d, 3)))))) - N(500))) + S((S("/") + S((N((S(letterOf(this.d, 4)) + S((S(letterOf(this.d, 5)) + S(letterOf(this.d, 6)))))) - N(500)))))))) + N(5)), "300");
                  }
                }
              }
            } else {
              G.Wall___object.replace((N(this.a) + N(5)), "0");
            }
          }
          if (B(equals(this.b, "04"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("2", "160", "M", "5");
            } else {
              yield* this.CSM_menu("2", "520", "M", "5");
            }
          }
          if (B(equals(this.b, "05"))) {
            if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("95", "160", "M", "4");
            } else {
              yield* this.CSM_menu("95", "520", "M", "4");
            }
          }
          if (B(equals(this.b, "11"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              if (B(equals(G.Menu.item(19), "0"))) {
                this.d = G.Got_weapon.length;
                this.f = "0";
                const _cnt279 = Math.max(0, Math.floor(N(G.Got_weapon.length)));
                for (let _rep279 = 0; _rep279 < _cnt279; _rep279++) {
                  this.e = (N(S(G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Got_weapon.item(this.d)))) + N(1)))).toLowerCase().includes(S("サブ").toLowerCase())) + N(0));
                  if (B(equals(this.e, "1"))) {
                    G.Got_weapon.insert(G.Got_weapon.item(this.d), (N((N(G.Got_weapon.length) - N(this.f))) + N(1)));
                    G.Got_weapon.delete(this.d);
                    this.f = N(this.f) + N(1);
                  }
                  this.d = N(this.d) + N(-1);
                  if (!this.rt.warpActive) yield;
                }
                G.Menu.replace(25, (N(G.Got_weapon.length) - N(this.f)));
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
          if (B((B(equals(this.b, "15")) && B((!B((compare("0", G.Wall___object.item((N(this.a) + N(6)))) < 0))))))) {
            if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
              G.Skill_point = G.Max_skill_point;
              G.Wall___object.replace((N(this.a) + N(6)), "300");
            }
          }
          if (B(equals(this.b, "16"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("86", "160", "M", "4");
            } else {
              yield* this.CSM_menu("86", "520", "M", "4");
            }
          }
          if (B(equals(this.b, "17"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
              yield* this.CSM_menu("94", "160", "M", "4");
            } else {
              yield* this.CSM_menu("94", "520", "M", "4");
            }
          }
        }
      }
  }

}
