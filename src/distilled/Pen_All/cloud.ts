// Pen/All サブモジュール（cloud）: クラウド同期・エンコード/デコード・ID管理・チーム招待
import type { ScriptGen } from "../../runtime/runtime.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { Pen_All_State } from "./state.js";

export class Pen_All_Cloud extends Pen_All_State {
  // procedure: "Cloud %s" (warp)
  *Cloud(Save: any): ScriptGen {
    this.rt.pushWarp();
    try {
        // クラウド同期の本体。毎フレーム All から呼ばれる。
        // 1. 全クラウド変数（CLOUD1..10）を読み直し、レコードを G.CLOUD へ反映する。
        //    Load cloud data へは "=" + 生文字列を渡す（先頭 "=" が番兵）。
        //    ※原作どおり10回の直書きを保つ。変数名を動的に組み立てる形（ループ化）に
        //    すると、逆変換でクラウド変数参照を復元できず読み取りが 0 に化ける
        //    （Stage D 検証で実証）。ブロック構造との 1:1 対応が往復の前提。
        yield* this.Load_cloud_data("1", (S("=") + S(G.cloudGet("☁ CLOUD1"))));
        yield* this.Load_cloud_data("2", (S("=") + S(G.cloudGet("☁ CLOUD2"))));
        yield* this.Load_cloud_data("3", (S("=") + S(G.cloudGet("☁ CLOUD3"))));
        yield* this.Load_cloud_data("4", (S("=") + S(G.cloudGet("☁ CLOUD4"))));
        yield* this.Load_cloud_data("5", (S("=") + S(G.cloudGet("☁ CLOUD5"))));
        yield* this.Load_cloud_data("6", (S("=") + S(G.cloudGet("☁ CLOUD6"))));
        yield* this.Load_cloud_data("7", (S("=") + S(G.cloudGet("☁ CLOUD7"))));
        yield* this.Load_cloud_data("8", (S("=") + S(G.cloudGet("☁ CLOUD8"))));
        yield* this.Load_cloud_data("9", (S("=") + S(G.cloudGet("☁ CLOUD9"))));
        yield* this.Load_cloud_data("10", (S("=") + S(G.cloudGet("☁ CLOUD10"))));
        // 2. スロットごとの最終確認タイマ（Cloud check）を進める。
        //    "" は「消失を確認済み」の印。消失したのに名前が残っていたら名前だけ消す。
        //    値がある間は FPS_temp ずつ加算し、90 を超えたらレコード全体を消去して "" に戻す。
        this.a = "0";
        this.c = "0";
        const slotCount = Math.max(0, Math.floor(N(this.Cloud_check.length)));
        for (let s = 0; s < slotCount; s++) {
          this.a = N(this.a) + 1;
          const recStart = (N(this.a) - 1) * N(G.Number_of_data);
          if (B(equals(this.Cloud_check.item(this.a), ""))) {
            if (!B(equals(G.CLOUD.item(recStart + 1), ""))) {
              G.CLOUD.replace(recStart + 1, "");
            }
          } else {
            this.Cloud_check.replace(this.a, (N(this.Cloud_check.item(this.a)) + N(G.FPS_temp)));
            if (B((compare("90", this.Cloud_check.item(this.a)) < 0))) {
              this.UF_expired_id = G.CLOUD.item((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(1)));
              if (B((B((compare(this.Clock_skew.length, 0) > 0)) && B((!B(equals(this.UF_expired_id, ""))))))) {
                this.UF_skew_idx = this.Clock_skew.itemNum(this.UF_expired_id);
                if (B((compare(this.UF_skew_idx, 0) > 0))) {
                  this.Clock_skew.delete(this.UF_skew_idx);
                  this.Clock_skew.delete(this.UF_skew_idx);
                }
              }
              this.b = "0";
              const fieldCount = Math.max(0, Math.floor(N(G.Number_of_data)));
              for (let j = 0; j < fieldCount; j++) {
                this.b = N(this.b) + 1;
                G.CLOUD.replace(recStart + N(this.b), "");
                if (!this.rt.warpActive) yield;
              }
              this.Cloud_check.replace(this.a, "");
            }
          }
          if (!this.rt.warpActive) yield;
        }
        // 3. 在席プレイヤー一覧（G.IDs / G.ID_num）を CLOUD から再構築する。
        this.a = "1";
        G.IDs.deleteAll();
        G.ID_num.deleteAll();
        const recordCount = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
        for (let r = 0; r < recordCount; r++) {
          if (!B(equals(G.CLOUD.item(this.a), ""))) {
            G.IDs.add(G.CLOUD.item(this.a));
            G.ID_num.add(this.a);
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        G.Active_players = G.IDs.length;
        // 4. 発射イベントの既読管理（Players shot = [キー, 経過] の組）を進め、150 超で組ごと消す。
        this.a = "0";
        const shotPairs = Math.max(0, Math.floor(N(this.Players_shot.length) / 2));
        for (let p = 0; p < shotPairs; p++) {
          this.a = N(this.a) + 2;
          this.Players_shot.replace(this.a, N(this.Players_shot.item(this.a)) + N(G.FPS_temp));
          if (B(compare("150", this.Players_shot.item(this.a)) < 0)) {
            for (let j = 0; j < 2; j++) {
              this.Players_shot.delete(N(this.a) - 1);
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) - 2;
          }
          if (!this.rt.warpActive) yield;
        }
        // 5. 3 フレームに 1 回だけ: チームチャットの表示寿命とスキルカウンタを進める。
        if (B(equals(mod(G.Frame, 3), "0"))) {
          // Team chat = [名前, コード, 幅, 残り寿命] の 4 つ組。寿命は 3 * FPS_temp ずつ減る。
          this.a = "0";
          const chatCount = Math.max(0, Math.floor(N(this.Team_chat.length) / 4));
          for (let p = 0; p < chatCount; p++) {
            this.a = N(this.a) + 4;
            this.Team_chat.replace(this.a, N(this.Team_chat.item(this.a)) - N(3) * N(G.FPS_temp));
            if (B(compare(this.Team_chat.item(this.a), "0") < 0)) {
              for (let j = 0; j < 4; j++) {
                this.Team_chat.delete(N(this.a) - 3);
                if (!this.rt.warpActive) yield;
              }
              this.a = N(this.a) - 4;
            }
            if (!this.rt.warpActive) yield;
          }
          // Skill counter = [?, ?, 残り] の 3 つ組。3 つ目が 0 未満で組ごと消す。
          this.a = "0";
          const skillCount = Math.max(0, Math.floor(N(this.Skill_counter.length) / 3));
          for (let p = 0; p < skillCount; p++) {
            this.Skill_counter.replace(N(this.a) + 3, N(this.Skill_counter.item(N(this.a) + 3)) - N(3) * N(G.FPS_temp));
            if (B(compare(this.Skill_counter.item(N(this.a) + 3), "0") < 0)) {
              for (let j = 0; j < 3; j++) {
                this.Skill_counter.delete(N(this.a) + 1);
                if (!this.rt.warpActive) yield;
              }
              this.a = N(this.a) - 3;
            }
            this.a = N(this.a) + 3;
            if (!this.rt.warpActive) yield;
          }
        }
        // 6. 通報リスト（Blocked player = [対象 "#ID", 通報者 ID の連結, 経過] の 3 つ組）。
        //    経過を進めて 9000 超で消す。在席が 5 人を超え、通報者の数が
        //    (ceil(在席/3*2) - 1) * 2 文字（= ID の個数換算）を超えたら対象を CSPID へ入れる。
        //    自分が通報した対象（Menu[85]）が成立したら Menu[87] = "1"。
        this.a = "0";
        G.Menu.replace(87, "0");
        const blockedCount = Math.max(0, Math.floor(N(G.Blocked_player.length) / 3));
        for (let p = 0; p < blockedCount; p++) {
          const base = N(this.a);
          G.Blocked_player.replace(base + 3, N(G.Blocked_player.item(base + 3)) + N(G.FPS_temp));
          if (B(compare("5", G.Active_players) < 0) &&
              B(compare((N(mathop("ceiling", N(G.Active_players) / N(3) * N(2))) - 1) * 2, S(G.Blocked_player.item(base + 2)).length) < 0)) {
            if (B(equals(S("#") + S(G.Menu.item(85)), G.Blocked_player.item(base + 1)))) {
              G.Menu.replace(87, "1");
            }
            // 対象文字列の 2..5 文字目 = 通報した相手のプレイヤー番号
            this.b = S(letterOf(G.Blocked_player.item(base + 1), 2)) + S(S(letterOf(G.Blocked_player.item(base + 1), 3)) + S(S(letterOf(G.Blocked_player.item(base + 1), 4)) + S(letterOf(G.Blocked_player.item(base + 1), 5))));
            if (!B(G.CSPID.contains(this.b))) {
              G.CSPID.add(this.b);
            }
          }
          if (B(compare("9000", G.Blocked_player.item(base + 3)) < 0)) {
            for (let j = 0; j < 3; j++) {
              G.Blocked_player.delete(base + 1);
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) - 3;
          }
          this.a = N(this.a) + 3;
          if (!this.rt.warpActive) yield;
        }
        // 7. 補間キュー（Player movement）を消費する。
        //    目標との差が 2 未満、または自分のレコードなら即確定して組ごと消す。
        //    それ以外は角度フィールド（5 / 8 / 11）は差を ±180 に丸めて 2.6 で割り、
        //    それ以外は差の半分を、FPS_temp 倍して近づける（行き過ぎ防止のクランプつき）。
        this.a = "2";
        this.b = G.ID_num.item(G.IDs.itemNum(G.ID));
        const moveCount = Math.max(0, Math.floor(N(this.Player_movement.length) / 4));
        for (let p = 0; p < moveCount; p++) {
          this.c = this.Player_movement.item(N(this.a) + 1);
          this.f = N(this.Player_movement.item(this.a)) + N(this.c);
          this.e = G.CLOUD.item(this.f);
          this.d = N(this.Player_movement.item(N(this.a) + 2)) - N(this.e);
          if (B(compare(mathop("abs", this.d), "2") < 0) || B(equals(N(this.b) - 1, this.Player_movement.item(this.a)))) {
            G.CLOUD.replace(this.f, N(this.d) + N(this.e));
            for (let j = 0; j < 4; j++) {
              this.Player_movement.delete(N(this.a) - 1);
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) - 4;
          } else {
            if (B(equals(this.c, "5")) || B(equals(this.c, "8")) || B(equals(this.c, "11"))) {
              this.g = N(mod(N(this.d) + 180, 360) - 180) / N(2.6);
            } else {
              if (B((B(equals(this.c, 3)) || B(equals(this.c, 4))))) {
                this.g = (N(this.d) / N(1.5));
              } else {
                this.g = (N(this.d) / N(2));
              }
            }
            this.g = N(this.g) * N(G.FPS_temp);
            if (B(compare(mathop("abs", this.d), mathop("abs", this.g)) < 0)) {
              this.g = this.d;
            }
            G.CLOUD.replace(this.f, N(this.e) + N(this.g));
          }
          this.a = N(this.a) + 4;
          if (!this.rt.warpActive) yield;
        }
        // 8. 自分の位置とモーションを自分のレコードへ書き戻す。
        //    モーション 7 フィールド（レコードの 5..11 番 = Motion[3..9] に対応）は
        //    差の 1/2.6 を FPS_temp 倍して追従させ、a が 4 / 7 / 10 のときは角度として ±180 に丸める。
        G.CLOUD.replace(N(this.b) + 2, G.X);
        G.CLOUD.replace(N(this.b) + 3, G.Y);
        this.a = "3";
        for (let k = 0; k < 7; k++) {
          this.a = N(this.a) + 1;
          this.c = N(this.b) + N(this.a);
          this.d = N(G.Motion.item(N(this.a) - 1)) - N(G.CLOUD.item(this.c));
          if (B(equals(this.a, "4")) || B(equals(this.a, "7")) || B(equals(this.a, "10"))) {
            this.d = mod(N(this.d) + 180, 360) - 180;
          }
          G.CLOUD.replace(this.c, N(G.CLOUD.item(this.c)) + N(this.d) / N(2.6) * N(G.FPS_temp));
          if (!this.rt.warpActive) yield;
        }
        // 9. 保存: Save が "1" で自分の ID が 4 文字のときだけ、10 本のクラウド変数から
        //    ランダムな 1 本へ Cloud data を書く（書き込み競合の分散）。
        //    ※読み取り側と同じく直書きを保つ。動的な変数名（"☁ CLOUD" + n）は
        //    逆変換で復元できず、保存が無言で消える（Stage D 検証で実証）。
        if (B(equals(Save, "1"))) {
          if (B(equals(S(G.ID).length, "4"))) {
            this.Temp1 = (N(mod(G.ID, 10)) + N(1));
            if (B((compare(this.Temp1, "6") < 0))) {
              if (B((compare(this.Temp1, "4") < 0))) {
                if (B((compare(this.Temp1, "3") < 0))) {
                  if (B((compare(this.Temp1, "2") < 0))) {
                    if (B(equals(this.Temp1, "1"))) {
                      G.cloudSet("☁ CLOUD1", G.Cloud_data);
                    }
                  } else {
                    if (B(equals(this.Temp1, "2"))) {
                      G.cloudSet("☁ CLOUD2", G.Cloud_data);
                    }
                  }
                } else {
                  if (B(equals(this.Temp1, "3"))) {
                    G.cloudSet("☁ CLOUD3", G.Cloud_data);
                  }
                }
              } else {
                if (B((compare(this.Temp1, "5") < 0))) {
                  if (B(equals(this.Temp1, "4"))) {
                    G.cloudSet("☁ CLOUD4", G.Cloud_data);
                  }
                } else {
                  if (B(equals(this.Temp1, "5"))) {
                    G.cloudSet("☁ CLOUD5", G.Cloud_data);
                  }
                }
              }
            } else {
              if (B((compare(this.Temp1, "9") < 0))) {
                if (B((compare(this.Temp1, "8") < 0))) {
                  if (B((compare(this.Temp1, "7") < 0))) {
                    if (B(equals(this.Temp1, "6"))) {
                      G.cloudSet("☁ CLOUD6", G.Cloud_data);
                    }
                  } else {
                    if (B(equals(this.Temp1, "7"))) {
                      G.cloudSet("☁ CLOUD7", G.Cloud_data);
                    }
                  }
                } else {
                  if (B(equals(this.Temp1, "8"))) {
                    G.cloudSet("☁ CLOUD8", G.Cloud_data);
                  }
                }
              } else {
                if (B((compare(this.Temp1, "10") < 0))) {
                  if (B(equals(this.Temp1, "9"))) {
                    G.cloudSet("☁ CLOUD9", G.Cloud_data);
                  }
                } else {
                  if (B(equals(this.Temp1, "10"))) {
                    G.cloudSet("☁ CLOUD10", G.Cloud_data);
                  }
                }
              }
            }
          }
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Pick up user name [b,c] %s %s"
  *Pick_up_user_name__b_c(number: any, data: any): ScriptGen {
      // 名前コードの復号: 2 桁コード ×2 + 末尾 1 文字で最大 3 文字の名前になる。
      // コード "00" は "="（詰め物）、それ以外はコスチューム (コード - 10) 番の
      // 名前の 6 文字目が復号文字（Create user ID の符号化と対）。
      // number が "b" のときは現在のカーソル b の続きから、数値ならその位置から読む。
      // 結果は c、カーソルは b に残る。
      this.b = N(this.b) - 1;
      if (!B(equals(number, "b"))) {
        this.b = number;
      }
      this.c = "";
      for (let i = 0; i < 2; i++) {
        const pair = S(letterOf(data, N(this.b) + 1)) + S(letterOf(data, N(this.b) + 2));
        if (B(equals(pair, "00"))) {
          this.c = S(this.c) + "=";
        } else {
          this.switchCostume(N(pair) - 10);
          this.c = S(this.c) + S(letterOf(this.costumeNumberName("name"), 6));
        }
        this.b = N(this.b) + 2;
        if (!this.rt.warpActive) yield;
      }
      this.c = S(this.c) + S(letterOf(data, N(this.b) + 1));
  }

  // procedure: "Load cloud data %s %s"
  *Load_cloud_data(number: any, v_var: any): ScriptGen {
      // クラウド変数 number の内容（"=" + 数字文字列）を解読し、G.CLOUD へ反映する。
      // G.DATA と一致する（変更なし）場合は即 return。解読結果は Pickupped に積まれ、
      // レコードとして配置・マージされる。レコードは 62 フィールド構成で、
      // G.Cloud_memo のフィールド名一覧と一致する（59=Combat Power, 60=MVP rec,
      // 61=Team score dif, 62=User name）。G.Number_of_data は起動時に Set val が
      // Cloud_memo の長さ（62）へ設定する（globals の初期値 59 は起動前の仮値）。
      //
      // ワイヤ形式（"=" の後ろ、デコード順）:
      //   ID(4) seq(5) version(1) X(4) Y(4) motion(3×7) Team_ID(4) f13(4)
      //   shots(7×9) f15(2) f16(1) f17(3) f18(1) f19(2) hits(9×6)
      //   f21(4) f22(4) f23(2) f24(3) f25..29(1×5) f30(3) f31(4) f32(7) f33(1)
      //   chat(2) skillType(2) skillVal(4) f44(1) f45(1) f47..49(3×3) f50(3)
      //   f52(1) f53(1) f54(2) f55(2) f56(4) f61(3) name(5)
      // Pickupped の主な項目: 1=ID, 2=seq, 3=X(-5000), 4=Y(-5000), 5..11=motion(-500),
      //   12=Team_ID, 13(-1000), 14=最後の発射文字列, 15=(v-10)*15, 17(-100), 19(+1),
      //   20=最後の被弾文字列, 21/22(-2000), 23(×Buff[10]), 24=(-100)/100, 30(-100),
      //   34=チャットコード, 35..43=スキル節（"-" 詰め）, 46/51/57..60=Static data 経由,
      //   61(-550), 62=表示名（復号済み）
      if (B(equals(v_var, G.DATA.item(number)))) {
        return;
      }
      if (B((compare(S(v_var).length, 10) < 0))) {
        G.DATA.replace(number, v_var);
        return;
      }
      G.DATA.replace(number, v_var);
      this.Pickupped.deleteAll();
      this.b = "2";
      // [1] プレイヤー ID。ついでに送信者の既存レコード位置（senderBase）と
      // 名前フィールド（IDX = 59 番）を引いておく
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      const senderId = this.Pickupped.item(1);
      const senderBase = N(G.ID_num.item(G.IDs.itemNum(senderId)));
      this.IDX = G.CLOUD.item(senderBase + (N(G.Number_of_data) - 1));
      // [2] シーケンス番号。在席中なら前回値との差（±45000 でラップ）で鮮度を判定し、
      // 進んでいなければ棄却する（再送・遅延パケット対策）
      yield* this.Pick_up_fixed_5__b_c(v_var);
      this.Pickupped.add(this.c);
      if (B(G.IDs.contains(senderId))) {
        this.IDY = mod(N(this.Pickupped.item(2)) - N(G.CLOUD.item(senderBase + 1)) + 45000, 89999) - 45000;
        if (B(compare(this.IDY, "1") < 0)) {
          return;
        }
      }
      // バージョン（保存しない）。不一致なら打ち切り
      yield* this.Pick_up_fixed_1__b_c(v_var);
      if (!B(equals(this.c, G.Version))) {
        return;
      }
      // [3][4] X / Y
      for (let k = 0; k < 2; k++) {
        yield* this.Pick_up_fixed_4__b_c(v_var);
        this.Pickupped.add(N(this.c) - 5000);
        if (!this.rt.warpActive) yield;
      }
      // [5..11] モーション 7 つ
      for (let k = 0; k < 7; k++) {
        yield* this.Pick_up_fixed_3__b_c(v_var);
        this.Pickupped.add(N(this.c) - 500);
        if (!this.rt.warpActive) yield;
      }
      // [12] Team_ID
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      // 棄却ゲート: 送信者が CSPID 入り / 自分の通報対象として成立済み /
      // 既存レコードの 58 番（日付）が 2 桁で今日と違う、のいずれかなら反映しない
      this.d = G.CLOUD.item(senderBase + 57);
      if (B(G.CSPID.contains(senderId)) ||
          (B(equals(this.c, G.Menu.item(85))) && B(equals(G.Menu.item(87), "1"))) ||
          (B(equals(S(this.d).length, "2")) && !B(equals(this.d, G.Date)))) {
        return;
      }
      // [13]
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(N(this.c) - 1000);
      // 発射イベントの処理可否フラグ i: 送信者の名前フィールドに "!" を含む（特殊状態）か
      // 通報成立済みの相手なら 1 になり、発射は処理されない
      this.d = "";
      this.i = N(B(
        S(G.CLOUD.item(senderBase + (N(G.Number_of_data) - 1))).toLowerCase().includes("!") ||
        (B(equals(senderId, G.Menu.item(85))) && B(equals(G.Menu.item(87), "1")))
      ));
      // 発射イベント ×9（7 文字のパック形式）。既読は Players shot で管理する。
      // 先頭が "7" なら投擲・特殊武器（チャージ=2..4 文字目、武器=5..7 文字目 - 100）、
      // それ以外は通常武器（チャージ=6..7 文字目、武器コード=1..3 文字目、700 未満なら
      // Weapon リストで名前へ変換）。どちらも BU（連射検出ログ）へ記録し Player shot を呼ぶ。
      for (let s = 0; s < 9; s++) {
        yield* this.Pick_up_fixed_7__b_c(v_var);
        if (B(equals(this.i, "0"))) {
          if (!B(equals(this.c, "0000000"))) {
            this.d = S(senderId) + S(this.c);
            if (!B(this.Players_shot.contains(this.d))) {
              this.Players_shot.add(this.d);
              this.Players_shot.add("0");
              if (!B(G.CSPID.contains(senderId)) && !B(G.CSPID.contains(this.IDX))) {
                if (B(equals(letterOf(this.c, 1), "7"))) {
                  this.f = "2";
                  G.Charge = S(letterOf(this.c, 2)) + S(S(letterOf(this.c, 3)) + S(letterOf(this.c, 4)));
                  this.c = N(S(letterOf(this.c, 5)) + S(S(letterOf(this.c, 6)) + S(letterOf(this.c, 7)))) - 100;
                  G.BU.add(senderId);
                  G.BU.add(this.IDX);
                  G.BU.add("weapon");
                } else {
                  this.f = "0";
                  G.Charge = S(letterOf(this.c, 6)) + S(letterOf(this.c, 7));
                  this.c = S(letterOf(this.c, 1)) + S(S(letterOf(this.c, 2)) + S(letterOf(this.c, 3)));
                  if (B(compare(this.c, "700") < 0)) {
                    this.c = G.Weapon.item(N(this.c) - 100);
                    this.f = "1";
                    G.BU.add(senderId);
                    G.BU.add(this.IDX);
                    G.BU.add(this.c);
                  }
                  // 拡散 e: Item_list の +7。相手の 26 番が "0" で武器種別（+6）が "1"
                  // かつ拡散が 2 未満なら +25 する
                  this.e = G.Item_list.item(N(this.c) + 7);
                  if (B(equals(G.CLOUD.item(senderBase + 25), "0")) &&
                      B(equals(G.Item_list.item(N(this.c) + 6), "1")) &&
                      B(compare(this.e, "2") < 0)) {
                    this.e = N(this.e) + 25;
                  }
                }
                yield* this.Player_shot(
                  G.Item_list.item(N(this.c) + 10),
                  G.Item_list.item(N(this.c) + 11),
                  G.Item_list.item(N(this.c) + 12),
                  N(this.Pickupped.item(5)) + N(random(0 - N(this.e), this.e))
                );
              }
            }
          }
        }
        if (!this.rt.warpActive) yield;
      }
      this.Pickupped.add(this.c); // [14] 最後の発射文字列（武器名等へ変換後の c）
      // [15] (v - 10) * 15
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add((N(this.c) - 10) * 15);
      // [16]
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      // [17] -100
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add(N(this.c) - 100);
      // [18]
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      // [19] +1
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add(N(this.c) + 1);
      // 被弾イベント ×6（9 文字: [被弾者 ID(4)][ダメージ+300(3)][種別(2)、"00"=キル]）。
      // 既読は Players hit で管理する。g は攻撃者との距離で、初回の自分への被弾で
      // 計算して以後使い回す（"-" が未計算の印）。
      this.d = "";
      this.g = "-";
      for (let s = 0; s < 6; s++) {
        yield* this.Pick_up_fixed_9__b_c(v_var);
        if (!B(equals(this.c, "000000000"))) {
          if (!B(this.Players_hit.contains(this.c))) {
            this.Players_hit.add(this.c);
            this.Players_hit.add("0");
            this.e = N(S(letterOf(this.c, 5)) + S(S(letterOf(this.c, 6)) + S(letterOf(this.c, 7)))) - 300;
            // Spiky Gobo の棘反撃: 自分のキャラが Spiky Gobo でダメージ > 9 なら
            // 種別下 2 桁 mod 3 で決まる向きから 72 度ずつ 5 方向へ棘を出す
            if (B(equals(G.Character_2.item(N(this.Pickupped.item(15)) + 1), "Spiky Gobo"))) {
              if (B(compare("9", this.e) < 0)) {
                this.f = mod(S(letterOf(this.c, 8)) + S(letterOf(this.c, 9)), 3);
                if (B(equals(this.f, "0"))) {
                  this.f = "0";
                } else if (B(equals(this.f, "1"))) {
                  this.f = "120";
                } else {
                  this.f = "240";
                }
                for (let k = 0; k < 5; k++) {
                  yield* this.Fire(senderId, "Gobo spike", this.Pickupped.item(3), this.Pickupped.item(4), this.f, "0", "0", "0", "0", "0");
                  this.f = N(this.f) + 72;
                  if (!this.rt.warpActive) yield;
                }
              }
            }
            if (B(equals(S(letterOf(this.c, 1)) + S(S(letterOf(this.c, 2)) + S(S(letterOf(this.c, 3)) + S(letterOf(this.c, 4)))), G.ID))) {
              // 被弾したのは自分
              if (B(equals(this.g, "-"))) {
                this.g = mathop("sqrt", (N(this.Pickupped.item(3)) - N(G.X)) * (N(this.Pickupped.item(3)) - N(G.X)) + (N(this.Pickupped.item(4)) - N(G.Y)) * (N(this.Pickupped.item(4)) - N(G.Y)));
              }
              if (B(equals(S(letterOf(this.c, 8)) + S(letterOf(this.c, 9)), "00"))) {
                // キルされた。ただし IDX（送信者の名前フィールド）と自分のユーザー名が
                // 一致する場合はブロック全体が無効（原作の判定のまま）
                if (!B(equals(this.rt.username, this.IDX))) {
                  this.rt.soundPlay("d8f5787416a113b53319289f302ff456.wav");
                  if (B(equals(G.TEAMMODE_2.item(5), "1"))) {
                    G.MVPpoint.add(G.ID);
                    G.MVPpoint.add(G.TEAMMODE_2.item(21));
                    if (B(equals(letterOf(G.Team_ID, 1), "1"))) {
                      G.TEAMMODE_2.replace(3, N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(15)));
                      if (B(compare(this.Pickupped.item(3), "2400") < 0)) {
                        G.MVPpoint.add(G.ID);
                        G.MVPpoint.add(G.TEAMMODE_2.item(20));
                      }
                    } else {
                      G.TEAMMODE_2.replace(4, N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(15)));
                      if (B(compare("4000", this.Pickupped.item(3)) < 0)) {
                        G.MVPpoint.add(G.ID);
                        G.MVPpoint.add(G.TEAMMODE_2.item(20));
                      }
                    }
                  }
                  yield* this.Get_mission_point("Kill", "1");
                  this.Match_damage = N(this.Match_damage) + N(this.e);
                  yield* this.Get_mission_point("Damage", this.e);
                  if (B(compare("1", this.Pickupped.item(19)) < 0)) {
                    yield* this.Get_mission_point("Surprise attack", this.g);
                  }
                  if (B(compare("49", this.e) < 0)) {
                    yield* this.Get_mission_point("Big damage", "1");
                    if (B(compare("400", this.g) < 0)) {
                      yield* this.Get_mission_point("Snipe", "1");
                    }
                  }
                  if (B(compare("0", G.Hide_ghost) < 0)) {
                    yield* this.Get_mission_point("Assassin kill", "1");
                  }
                  yield* this.Get_skill_point("1", "0");
                  yield* this.Add_combat_data("Kill", this.e, senderId);
                  G.Kill_counter = N(G.Kill_counter) + 1;
                  if (B(compare(G.Max_kill, G.Kill_counter) < 0)) {
                    G.Max_kill = G.Kill_counter;
                    if (B(compare("899", G.Max_kill) < 0)) {
                      G.Max_kill = "899";
                    }
                  }
                  // キル報酬の回復（最大値を超えない）
                  if (B(compare(G.Health, G.Max_health) < 0)) {
                    G.Health = N(G.Health) + 10;
                    if (B(compare(G.Max_health, G.Health) < 0)) {
                      G.Health = G.Max_health;
                    }
                  }
                  G.Menu.replace(72, "150");
                  yield* this.Fire("0000", "My kill", this.Pickupped.item(3), this.Pickupped.item(4), "120", "300", "100", "0", "0", "0");
                  // 12 月限定: 在席 4 人以上で 1/2 の確率でプレゼントを落とす
                  if (B(equals(this.rt.current("MONTH"), "12")) && B(compare("3", G.Active_players) < 0) && B(equals(random(1, 2), "1"))) {
                    yield* this.Fire("0000", "Present", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                  }
                  // お金ドロップ（Menu[67] はドロップ倍率の逆数）
                  const moneyDrops = Math.max(0, Math.floor(N(mathop("ceiling", random(6, 8) / N(G.Menu.item(67))))));
                  for (let k = 0; k < moneyDrops; k++) {
                    yield* this.Get_mission_point("Money", "1");
                    yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                    if (!this.rt.warpActive) yield;
                  }
                  // 特殊武器キル、または相手の 45 番が "1" なら追加ドロップ + テクタイト
                  this.f = G.CLOUD.item(senderBase + 44);
                  if ((B(equals(G.Special_weapon, "1")) && B(equals(random(1, 3), "1"))) || B(equals(this.f, "1"))) {
                    if (B(equals(this.f, "1"))) {
                      const bonusDrops = Math.max(0, Math.floor(N(random(2, 3))));
                      for (let k = 0; k < bonusDrops; k++) {
                        yield* this.Get_mission_point("Money", "1");
                        yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                        if (!this.rt.warpActive) yield;
                      }
                    }
                    yield* this.Fire("0000", "Tektite", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                  }
                  this.Screen_effect.add("0000");
                  this.Screen_effect.add("Kill message");
                  this.Screen_effect.add("0");
                  this.Screen_effect.add("0");
                  this.Screen_effect.add("90");
                  this.Screen_effect.add(G.CLOUD.item(senderBase + N(G.Number_of_data) - 1));
                  this.Screen_effect.add("-315");
                  this.Screen_effect.add("-85");
                  this.Screen_effect.add("0");
                  this.Screen_effect.add("0");
                }
              } else {
                // ダメージを受けただけの場合
                if (B(compare(this.e, "0") < 0)) {
                  // ダメージが負なら何もしない（音は if(false) で無効化済み）
                  if (B(false)) {
                    this.rt.soundPlay("de994ee677141f898077875c6c8ae30a.wav");
                  }
                } else {
                  G.Menu.replace(99, "1");
                  this.Match_damage = N(this.Match_damage) + N(this.e);
                  yield* this.Get_mission_point("Damage", this.e);
                  yield* this.Add_combat_data("Hit", this.e, senderId);
                  if (B(compare("1", this.Pickupped.item(19)) < 0)) {
                    yield* this.Get_mission_point("Surprise attack", this.g);
                  }
                  if (B(compare("49", this.e) < 0)) {
                    yield* this.Get_mission_point("Big damage", "1");
                    if (B(compare("400", this.g) < 0)) {
                      yield* this.Get_mission_point("Snipe", "1");
                    }
                    this.rt.soundPlay("815820848bdc4d6f27538eddc7e967f0.wav");
                  } else {
                    this.rt.soundPlay("1015724b2b32fd24c55455630777c95e.wav");
                  }
                  if (B(equals(G.Lag_cutter, "0"))) {
                    yield* this.Fire("0", "Damage val", this.Pickupped.item(3), this.Pickupped.item(4), "90", this.e, 70 + N(this.e) / 10, random(80, 100) / 10, random(-20, 20) / 10, "0");
                  }
                }
                if (B(compare("1", G.Menu.item(67)) < 0)) {
                  yield* this.Get_skill_point("0", N(this.e) / N(G.Menu.item(67)) * 3);
                } else {
                  yield* this.Get_skill_point("0", this.e);
                }
              }
            } else {
              // 他人同士の被弾。g は被弾者 ID、f は被弾者の Team_ID（12 番）
              this.g = S(letterOf(this.c, 1)) + S(S(letterOf(this.c, 2)) + S(S(letterOf(this.c, 3)) + S(letterOf(this.c, 4))));
              this.f = G.CLOUD.item(N(G.ID_num.item(G.IDs.itemNum(this.g))) + 11);
              if (B(compare("1", G.Menu.item(67)) < 0)) {
                if (B(equals(this.f, G.Team_ID))) {
                  if (B(equals(S(letterOf(this.c, 8)) + S(letterOf(this.c, 9)), "00"))) {
                    // 味方のキルへの報酬ドロップ
                    const mateDrops = Math.max(0, Math.floor(N(mathop("ceiling", random(4, 6) / N(G.Menu.item(67))))));
                    for (let k = 0; k < mateDrops; k++) {
                      yield* this.Get_mission_point("Money", "1");
                      yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                      if (!this.rt.warpActive) yield;
                    }
                  } else {
                    yield* this.Get_skill_point("0", N(this.e) / N(G.Menu.item(67)) * 3);
                  }
                }
              }
              if (B(equals(S(letterOf(this.c, 8)) + S(letterOf(this.c, 9)), "00"))) {
                // キルフィード表示（Players hit へ二重に登録されるのは原作通り）
                this.Players_hit.add(this.c);
                this.Players_hit.add("0");
                G.Bullet_and_effect.add("0000");
                if (B(equals(G.Team_ID, this.f))) {
                  G.Bullet_and_effect.add("Team kill");
                } else {
                  G.Bullet_and_effect.add("Other kill");
                }
                G.Bullet_and_effect.add(this.Pickupped.item(3));
                G.Bullet_and_effect.add(this.Pickupped.item(4));
                G.Bullet_and_effect.add("120");
                G.Bullet_and_effect.add("300");
                G.Bullet_and_effect.add("100");
                G.Bullet_and_effect.add("0");
                G.Bullet_and_effect.add("0");
                G.Bullet_and_effect.add("0");
                if (B(equals(G.TEAMMODE_2.item(5), "1"))) {
                  G.MVPpoint.add(this.g);
                  G.MVPpoint.add(G.TEAMMODE_2.item(21));
                  if (B(equals(letterOf(this.f, 1), "1"))) {
                    G.TEAMMODE_2.replace(3, N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(15)));
                    if (B(compare(this.Pickupped.item(3), "2400") < 0)) {
                      G.MVPpoint.add(this.g);
                      G.MVPpoint.add(G.TEAMMODE_2.item(20));
                    }
                  } else {
                    G.TEAMMODE_2.replace(4, N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(15)));
                    if (B(compare("4000", this.Pickupped.item(3)) < 0)) {
                      G.MVPpoint.add(this.g);
                      G.MVPpoint.add(G.TEAMMODE_2.item(20));
                    }
                  }
                }
              }
            }
          }
        }
        this.d = S(senderId) + S(this.c);
        if (!this.rt.warpActive) yield;
      }
      this.Pickupped.add(this.c); // [20] 最後の被弾文字列
      // [21][22]（-2000）。範囲チェック: 21 が 3000 を超える、または 22 < 21 なら棄却
      for (let k = 0; k < 2; k++) {
        yield* this.Pick_up_fixed_4__b_c(v_var);
        this.Pickupped.add(N(this.c) - 2000);
        if (!this.rt.warpActive) yield;
      }
      if (B(compare("3000", this.Pickupped.item(21)) < 0) || B(compare(this.Pickupped.item(22), this.Pickupped.item(21)) < 0)) {
        return;
      }
      // [23] × Buff[10]
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add(N(this.c) * N(G.Buff_effect.item(10)));
      // [24] (-100) / 100
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N(this.c) - 100) / 100);
      // [25..29]
      for (let k = 0; k < 5; k++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      // [30] -100
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add(N(this.c) - 100);
      // [31]
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      // [32]
      yield* this.Pick_up_fixed_7__b_c(v_var);
      this.Pickupped.add(this.c);
      // [33]
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      // [34] チャットコード。"00" 以外で初見の相手なら発言として処理し、
      // 同じチームなら Team chat へ（英語定型文はフォント幅から表示幅を計算する）
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add(this.c);
      if (!B(equals(this.c, "00")) && !B(this.Chat_user.contains(senderId))) {
        this.f = "1";
        yield* this.Player_shot("Chat", "Chat", "Chat", "90");
        this.Chat_user.add(senderId);
        this.Chat_user.add("15");
        if (B(equals(G.Team_ID, this.Pickupped.item(12)))) {
          this.Team_chat.add(senderId);
          this.Team_chat.add(this.c);
          if (B(equals(G.Language, "1"))) {
            this.Team_chat.add("0");
          } else {
            this.Temp1 = this.Chat_2.item(N(this.c) + 100);
            this.Temp2 = "0";
            this.Temp3 = "-2";
            const textLen = Math.max(0, Math.floor(N(S(this.Temp1).length)));
            for (let k = 0; k < textLen; k++) {
              this.Temp2 = N(this.Temp2) + 1;
              this.switchCostume(S("Font ") + S(letterOf(this.Temp1, this.Temp2)));
              this.Temp3 = N(this.Temp3) + (N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * 2 + 2);
              if (!this.rt.warpActive) yield;
            }
            this.Temp1 = 100 * (72 / N(this.Temp3));
            if (B(compare("75", this.Temp1) < 0)) {
              this.Temp1 = "75";
            }
            this.Team_chat.add(this.Temp1);
          }
          this.Team_chat.add("120");
        }
      }
      // スキル節: 種別 e（2 桁 - 10）と値（4 桁）から Pickupped[35..43] の 9 項目と
      // Temp1_2 の 6 項目（保留値キュー）を組み立てる。"-" は「前回値を保持」の印。
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.e = N(this.c) - 10;
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Temp1_2.deleteAll();
      if (B(compare(this.e, "10") < 0)) {
        this.c = N(this.c) - 1000;
        if (B(equals(this.e, "9"))) {
          // 武器の真正性チェック: [17] の武器の性能値（×30 の場合あり）と一致しなければ
          // 送信者を CSPID へ入れる（Menu[85] への記録は if(false) で無効化済み）
          if (!B(equals(this.Pickupped.item(17), "0"))) {
            this.d = G.Item_list.item(N(G.Weapon.item(this.Pickupped.item(17))) + 2);
            if (B(compare(this.d, "900") < 0)) {
              if (!B(equals(this.c, this.d))) {
                G.CSPID.add(this.Pickupped.item(12));
                G.CSPID.add(this.IDX);
              }
            } else if (!B(equals(N(this.c) * 30, this.d))) {
              if (!B(equals(this.d, ""))) {
                if (B(false)) {
                  G.Menu.replace(85, this.Pickupped.item(12));
                }
              }
            }
          }
          for (let k = 0; k < 9; k++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        } else {
          const headCount = Math.max(0, Math.floor(N(this.e)));
          for (let k = 0; k < headCount; k++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
          this.Pickupped.add(this.c);
          if (B(false)) {
            // 無効化済みの特殊武器チェック（原作のまま保持）
            if (B(compare("1", this.e) < 0) && B(compare(this.e, "7") < 0)) {
              if (B(equals(letterOf(v_var, N(this.b) + 1), "0"))) {
                if (!B(equals(this.Pickupped.item("last"), "0"))) {
                  if (B(G.Special_weapon_2.contains(G.Weapon_name.item(this.Pickupped.item("last"))))) {
                    G.Menu.replace(85, senderId);
                  }
                }
              }
            }
          }
          const tailCount = Math.max(0, Math.floor(N(8) - N(this.e)));
          for (let k = 0; k < tailCount; k++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        }
        for (let k = 0; k < 6; k++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      } else {
        for (let k = 0; k < 9; k++) {
          this.Pickupped.add("-");
          if (!this.rt.warpActive) yield;
        }
        if (!B(equals(this.e, "11")) && !B(equals(this.e, "15"))) {
          this.c = N(this.c) - 1000;
        }
        const headCount = Math.max(0, Math.floor(N(this.e) - 10));
        for (let k = 0; k < headCount; k++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.c);
        const tailCount = Math.max(0, Math.floor(N(15) - N(this.e)));
        for (let k = 0; k < tailCount; k++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      }
      // [44][45]
      for (let k = 0; k < 2; k++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("-1"); // [46] 保留キューの先頭（-1 修飾）
      // [47..49] -500
      for (let k = 0; k < 3; k++) {
        yield* this.Pick_up_fixed_3__b_c(v_var);
        this.Pickupped.add(N(this.c) - 500);
        if (!this.rt.warpActive) yield;
      }
      // [50] -100
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add(N(this.c) - 100);
      // 通報の集計: Temp1_2 の先頭（保留値の 2 つ目）が "0000" でなく IDX に "!" が
      // 無ければ、その相手への通報者として送信者を Blocked player へ記録する
      if (!B(equals(this.Temp1_2.item(1), "0000"))) {
        if (!B(S(this.IDX).toLowerCase().includes("!"))) {
          if (B(G.Blocked_player.contains(S("#") + S(this.Temp1_2.item(1))))) {
            this.d = "0";
            this.e = "0";
            this.f = G.Blocked_player.itemNum(S("#") + S(this.Temp1_2.item(1)));
            const voterChars = Math.max(0, Math.floor(N(S(G.Blocked_player.item(N(this.f) + 1)).length) / 4));
            for (let k = 0; k < voterChars; k++) {
              const voters = G.Blocked_player.item(N(this.f) + 1);
              if (B(equals(
                S(letterOf(voters, N(this.d) + 1)) +
                S(S(letterOf(voters, N(this.d) + 2)) +
                  S(S(letterOf(voters, N(this.d) + 3)) +
                    S(letterOf(voters, N(this.d) + 4)))),
                senderId))) {
                this.e = "1";
              }
              this.d = N(this.d) + 4;
              if (!this.rt.warpActive) yield;
            }
            if (B(equals(this.e, "0"))) {
              G.Blocked_player.replace(N(this.f) + 1, S(G.Blocked_player.item(N(this.f) + 1)) + S(senderId));
            }
            G.Blocked_player.replace(N(this.f) + 2, "0");
          } else {
            G.Blocked_player.add(S("#") + S(this.Temp1_2.item(1)));
            G.Blocked_player.add(senderId);
            G.Blocked_player.add("0");
          }
        }
      }
      yield* this.Static_data(""); // [51]
      // [52][53]
      for (let k = 0; k < 2; k++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      // [54][55] -50（マージ時の位置予測にも使う）
      for (let k = 0; k < 2; k++) {
        yield* this.Pick_up_fixed_2__b_c(v_var);
        this.Pickupped.add(N(this.c) - 50);
        if (!this.rt.warpActive) yield;
      }
      // [56] 自分へのチーム招待なら通知する
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      if (B(equals(this.c, G.ID))) {
        if (B(compare("0", G.ID) < 0)) {
          if (!B(G.Team.contains(S("2") + S(G.Team_ID)))) {
            if (!B(G.Ignored_invitation.contains(senderId))) {
              if (!B(equals(G.Menu.item(112), senderId))) {
                this.rt.soundPlay("f0a0b778ba0ef03014e0ce52261a07dc.wav");
                G.Menu.replace(112, senderId);
              }
            }
          }
        }
      }
      // [57..59][60] 保留値キューの残りを移す
      for (let k = 0; k < 3; k++) {
        yield* this.Static_data("0");
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("");
      // [61] -550
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add(N(this.c) - 550);
      // [62] 表示名（カーソル継続で復号）
      yield* this.Pick_up_user_name__b_c("b", v_var);
      this.Pickupped.add(this.c);
      // 配置: 既存レコードがあればそこへ、無ければ空きスロットか末尾へ
      yield* this.Find_player__a();
      if (B(equals(this.a, "-1"))) {
        this.a = "1";
        this.b = "0";
        const slotCount = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
        for (let k = 0; k < slotCount; k++) {
          if (B(equals(G.CLOUD.item(this.a), ""))) {
            this.b = this.a;
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(this.b, "0"))) {
          // 末尾に追加: 1..58 は Pickupped そのまま、59 は名前パック
          // （3 文字目が前置する "!!" の個数、残りは後置して 20 文字に揃える）
          this.a = "0";
          const preCount = Math.max(0, Math.floor(N(G.Number_of_data) - 1));
          for (let k = 0; k < preCount; k++) {
            this.a = N(this.a) + 1;
            G.CLOUD.add(this.Pickupped.item(this.a));
            if (!this.rt.warpActive) yield;
          }
          this.a = N(this.a) + 1;
          this.b = letterOf(this.Pickupped.item(this.a), 3);
          this.c = S(letterOf(this.Pickupped.item(this.a), 1)) + S(letterOf(this.Pickupped.item(this.a), 2));
          const preBang = Math.max(0, Math.floor(N(this.b)));
          for (let k = 0; k < preBang; k++) {
            this.c = S("!!") + S(this.c);
            if (!this.rt.warpActive) yield;
          }
          const postBang = Math.max(0, Math.floor(N(9) - N(this.b)));
          for (let k = 0; k < postBang; k++) {
            this.c = S(this.c) + "!!";
            if (!this.rt.warpActive) yield;
          }
          G.CLOUD.add(this.c);
          this.Cloud_check.add("0");
          return;
        } else {
          // 空きスロットを再利用: 名前フィールドを "!" 埋めにしてマージへ合流する
          this.a = N(this.b) - 1;
          this.Cloud_check.replace(N(this.a) / N(G.Number_of_data) + 1, "0");
          G.CLOUD.replace(N(this.a) + N(G.Number_of_data), "!!!!!!!!!!!!!!!!!!!!");
          if (B(compare("400", this.Pickupped.item(3)) < 0)) {
            G.Respawned_player.add(senderId);
          }
        }
      } else {
        this.Cloud_check.replace(N(this.a) / N(G.Number_of_data) + 1, "0");
      }
      // マージ: Pickupped の全項目をレコードへ反映する。
      //   3..11（位置・モーション）: 差が 500 を超えたら即反映、それ以外は補間キューへ。
      //     自分のレコードの 5..11 は対象外（自分のモーションは入力側が正）。
      //     3・4 には位置予測の補正（[54]/[55] × 経過 × 予測機能%）がかかる。
      //   59（名前）: 現在値が "!" を含む場合はパック形式のまま部分更新する。
      //   それ以外: "-" の項目は前回値を保持し、他はそのまま差し替える。
      // 17.1: 送信者ごとの時計ずれ（Clock skew）を推定し、位置予測のリード量を決める
      this.UF_prev_seq = G.CLOUD.item((N(this.a) + N(2)));
      this.UF_raw_delta = (N(mod((N((N(G.World_timer) - N(this.Pickupped.item(2)))) + N(45000)), 89999)) - N(45000));
      this.UF_skew_idx = this.Clock_skew.itemNum(this.Pickupped.item(1));
      this.UF_min_off = this.UF_raw_delta;
      if (B((compare(this.UF_skew_idx, 0) > 0))) {
        this.UF_old_min = this.Clock_skew.item((N(this.UF_skew_idx) + N(1)));
        if (B((compare(this.UF_raw_delta, this.UF_old_min) < 0))) {
          this.UF_min_off = this.UF_raw_delta;
        } else {
          this.UF_min_off = (N(this.UF_old_min) + N((N((N(this.UF_raw_delta) - N(this.UF_old_min))) * N(0.005))));
        }
        this.Clock_skew.replace((N(this.UF_skew_idx) + N(1)), this.UF_min_off);
      } else {
        this.Clock_skew.add(this.Pickupped.item(1));
        this.Clock_skew.add(this.UF_raw_delta);
      }
      this.UF_jitter = (N(this.UF_raw_delta) - N(this.UF_min_off));
      if (B((compare(this.UF_jitter, 0) < 0))) {
        this.UF_jitter = 0;
      }
      if (B((compare(this.UF_jitter, 30) > 0))) {
        this.UF_jitter = 30;
      }
      this.UF_base_lead = (N(12) + N(this.UF_jitter));
      if (B((compare(this.UF_base_lead, 25) > 0))) {
        this.UF_base_lead = 25;
      }
      this.UF_d_seq = (N(mod((N((N(this.Pickupped.item(2)) - N(this.UF_prev_seq))) + N(45000)), 89999)) - N(45000));
      this.b = "0";
      const totalFields = Math.max(0, Math.floor(N(this.Pickupped.length)));
      for (let k = 0; k < totalFields; k++) {
        this.b = N(this.b) + 1;
        this.f = G.CLOUD.item(N(this.a) + N(this.b));
        if (B(compare("2", this.b) < 0) && B(compare(this.b, "12") < 0)) {
          if (!B(B(equals(senderId, G.ID)) && B(compare("4", this.b) < 0))) {
            if (B(compare("500", mathop("abs", N(this.f) - N(this.Pickupped.item(this.b)))) < 0)) {
              G.CLOUD.replace(N(this.a) + N(this.b), this.Pickupped.item(this.b));
            } else {
              this.c = this.Pickupped.item(this.b);
              if (B(equals(this.b, "3")) || B(equals(this.b, "4"))) {
                // 17.1: 速度をクランプし、観測速度と食い違う・符号が反転した場合は
                // 予測を止める（UF 系の位置予測）
                if (B((compare(G.プレイヤー位置予測機能, 0) > 0))) {
                  this.UF_vel = this.Pickupped.item((N(this.b) + N(51)));
                  if (B((compare(this.UF_vel, -20) < 0))) {
                    this.UF_vel = -20;
                  }
                  if (B((compare(this.UF_vel, 20) > 0))) {
                    this.UF_vel = 20;
                  }
                  if (B((compare(this.UF_d_seq, 0) > 0))) {
                    this.UF_obs_vel = (N((N(this.Pickupped.item(this.b)) - N(this.f))) / N(this.UF_d_seq));
                    if (B((compare(mathop("abs", (N(this.UF_vel) - N(this.UF_obs_vel))), 10) > 0))) {
                      this.UF_vel = 0;
                    }
                  }
                  this.UF_lead = this.UF_base_lead;
                  this.UF_old_vel = G.CLOUD.item((N((N(this.a) + N(this.b))) + N(51)));
                  if (B((compare((N(this.UF_old_vel) * N(this.UF_vel)), 0) < 0))) {
                    this.UF_lead = 0;
                  }
                  this.UF_proj = (N((N(this.UF_vel) * N(this.UF_lead))) * N((N(G.プレイヤー位置予測機能) / N(100))));
                  if (B((compare(this.UF_proj, -60) < 0))) {
                    this.UF_proj = -60;
                  }
                  if (B((compare(this.UF_proj, 60) > 0))) {
                    this.UF_proj = 60;
                  }
                  this.c = N(this.c) + N(this.UF_proj);
                }
              }
              yield* this.Add_player_movement(S("@") + S(N(this.a) + N(this.b)));
            }
          }
        } else if (B(equals(this.b, G.Number_of_data))) {
          if (B(S(this.f).toLowerCase().includes("!"))) {
            this.c = "0";
            this.d = "";
            for (let j = 0; j < 10; j++) {
              if (B(equals(this.c, letterOf(this.Pickupped.item(this.b), 3)))) {
                this.d = S(this.d) + S(S(letterOf(this.Pickupped.item(this.b), 1)) + S(letterOf(this.Pickupped.item(this.b), 2)));
              } else if (B(equals(letterOf(this.f, N(this.c) * 2), "="))) {
                this.d = S(this.d) + "==";
              } else {
                this.d = S(this.d) + S(S(letterOf(this.f, N(this.c) * 2 + 1)) + S(letterOf(this.f, N(this.c) * 2 + 2)));
              }
              this.c = N(this.c) + 1;
              if (!this.rt.warpActive) yield;
            }
            if (B(S(this.d).toLowerCase().includes("!"))) {
              G.CLOUD.replace(N(this.a) + N(this.b), this.d);
            } else {
              // "!" が消えたら "=" を除いた実名だけを残す
              this.c = "0";
              this.e = "";
              for (let j = 0; j < 20; j++) {
                this.c = N(this.c) + 1;
                if (!B(equals(letterOf(this.d, this.c), "="))) {
                  this.e = S(this.e) + S(letterOf(this.d, this.c));
                }
                if (!this.rt.warpActive) yield;
              }
              G.CLOUD.replace(N(this.a) + N(this.b), this.e);
            }
          }
        } else if (!B(equals(this.Pickupped.item(this.b), "-"))) {
          G.CLOUD.replace(N(this.a) + N(this.b), this.Pickupped.item(this.b));
        }
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Pick up fixed 1 [b,c] %s"
  // 17.1: Pick up data の固定長版。カーソル b から 1 文字を c へ取り出す。
  *Pick_up_fixed_1__b_c(data: any): ScriptGen {
      this.c = letterOf(data, this.b);
      this.b = N(this.b) + N(1);
  }

  // procedure: "Pick up fixed 2 [b,c] %s"
  *Pick_up_fixed_2__b_c(data: any): ScriptGen {
      this.c = (S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))));
      this.b = N(this.b) + N(2);
  }

  // procedure: "Pick up fixed 3 [b,c] %s"
  *Pick_up_fixed_3__b_c(data: any): ScriptGen {
      this.c = (S((S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))))) + S(letterOf(data, (N(this.b) + N(2)))));
      this.b = N(this.b) + N(3);
  }

  // procedure: "Pick up fixed 4 [b,c] %s"
  *Pick_up_fixed_4__b_c(data: any): ScriptGen {
      this.c = (S((S((S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))))) + S(letterOf(data, (N(this.b) + N(2)))))) + S(letterOf(data, (N(this.b) + N(3)))));
      this.b = N(this.b) + N(4);
  }

  // procedure: "Pick up fixed 5 [b,c] %s"
  *Pick_up_fixed_5__b_c(data: any): ScriptGen {
      this.c = (S((S((S((S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))))) + S(letterOf(data, (N(this.b) + N(2)))))) + S(letterOf(data, (N(this.b) + N(3)))))) + S(letterOf(data, (N(this.b) + N(4)))));
      this.b = N(this.b) + N(5);
  }

  // procedure: "Pick up fixed 7 [b,c] %s"
  *Pick_up_fixed_7__b_c(data: any): ScriptGen {
      this.c = (S((S((S((S((S((S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))))) + S(letterOf(data, (N(this.b) + N(2)))))) + S(letterOf(data, (N(this.b) + N(3)))))) + S(letterOf(data, (N(this.b) + N(4)))))) + S(letterOf(data, (N(this.b) + N(5)))))) + S(letterOf(data, (N(this.b) + N(6)))));
      this.b = N(this.b) + N(7);
  }

  // procedure: "Pick up fixed 9 [b,c] %s"
  *Pick_up_fixed_9__b_c(data: any): ScriptGen {
      this.c = (S((S((S((S((S((S((S((S(letterOf(data, this.b)) + S(letterOf(data, (N(this.b) + N(1)))))) + S(letterOf(data, (N(this.b) + N(2)))))) + S(letterOf(data, (N(this.b) + N(3)))))) + S(letterOf(data, (N(this.b) + N(4)))))) + S(letterOf(data, (N(this.b) + N(5)))))) + S(letterOf(data, (N(this.b) + N(6)))))) + S(letterOf(data, (N(this.b) + N(7)))))) + S(letterOf(data, (N(this.b) + N(8)))));
      this.b = N(this.b) + N(9);
  }

  // procedure: "Find player [a]"
  *Find_player__a(): ScriptGen {
      // Pickupped[1] のプレイヤー ID を G.CLOUD（59 フィールド × n のレコード列）から探し、
      // レコード先頭のオフセット（0 始まり）を a に返す。見つからなければ -1。
      this.a = "0";
      const records = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
      for (let i = 0; i < records; i++) {
        if (B(equals(this.Pickupped.item(1), G.CLOUD.item(N(this.a) + 1)))) {
          return;
        }
        this.a = N(this.a) + N(G.Number_of_data);
        if (!this.rt.warpActive) yield;
      }
      this.a = "-1";
  }

  // procedure: "Data cut 3 to 2 %s"
  *Data_cut_3_to_2(data: any): ScriptGen {
      // 数値を round(data - 1) して [0, 99] に丸め、1 桁なら 0 埋めして
      // Temp1_2 の末尾へ追加する（クラウド送信用の 2 桁パック部品）。
      // 2 桁に整った場合は数値のまま、0 埋めした場合は文字列になる。
      this.a = Math.round(N(data) - 1);
      if (B(compare(this.a, "0") < 0)) {
        this.a = "0";
      }
      if (B(compare("99", this.a) < 0)) {
        this.a = "99";
      }
      if (B(equals(S(this.a).length, "1"))) {
        this.a = S("0") + S(this.a);
      }
      this.Temp1_2.add(this.a);
  }

  // procedure: "ID check %s" (warp)
  *ID_check(level: any): ScriptGen {
    this.rt.pushWarp();
    try {
        // 自分のプレイヤー ID（4 桁）の重複チェックと振り直し。
        // 禁止 ID は "0000" とチーム ID の "1000" / "2000"。
        // level "1": まず振り直し、CLOUD に同 ID が無くなるまで繰り返す。
        // level "2": 同 ID のレコードがちょうど 1 つ（自分だけ）なら維持し、
        //   それ以外なら 1 回だけ振り直して終わる。
        const rt = this.rt;
        const rollId = function* (this: any): ScriptGen {
          G.ID = "0000";
          while (B(equals(G.ID, "0000")) || B(equals(G.ID, "1000")) || B(equals(G.ID, "2000"))) {
            G.ID = S(random(0, 9)) + S(S(random(0, 9)) + S(S(random(0, 9)) + S(this.UF_best_slot)));
            if (!rt.warpActive) yield;
          }
        }.bind(this);
        this.b = "1";
        this.UF_best_slot = random(0, 9);
        this.UF_start_slot = this.UF_best_slot;
        this.UF_best_count = 99999;
        this.UF_total_recs = (N(G.CLOUD.length) / N(G.Number_of_data));
        this.UF_slot_s = 0;
        if (B((compare(this.UF_total_recs, 0) > 0))) {
          const _cnt1 = Math.max(0, Math.floor(N(10)));
          for (let _rep1 = 0; _rep1 < _cnt1; _rep1++) {
            this.UF_cand_slot = mod((N(this.UF_start_slot) + N(this.UF_slot_s)), 10);
            this.UF_slot_count = 0;
            this.UF_scan_off = 0;
            const _cnt2 = Math.max(0, Math.floor(N(this.UF_total_recs)));
            for (let _rep2 = 0; _rep2 < _cnt2; _rep2++) {
              if (B((B((!B(equals(G.CLOUD.item((N(this.UF_scan_off) + N(1))), "")))) && B(equals(mod(G.CLOUD.item((N(this.UF_scan_off) + N(1))), 10), this.UF_cand_slot))))) {
                this.UF_slot_count = N(this.UF_slot_count) + N(1);
              }
              this.UF_scan_off = N(this.UF_scan_off) + N(G.Number_of_data);
              if (!this.rt.warpActive) yield;
            }
            if (B((compare(this.UF_slot_count, this.UF_best_count) < 0))) {
              this.UF_best_count = this.UF_slot_count;
              this.UF_best_slot = this.UF_cand_slot;
            }
            this.UF_slot_s = N(this.UF_slot_s) + N(1);
            if (!this.rt.warpActive) yield;
          }
        }
        while (!B(equals(this.b, "0"))) {
          if (B(equals(level, "1"))) {
            yield* rollId();
          }
          // CLOUD 内で同じ ID のレコード数を数える（b がその数になる）
          this.a = "0";
          this.b = "0";
          const records = Math.max(0, Math.floor(N(G.CLOUD.length) / N(G.Number_of_data)));
          for (let i = 0; i < records; i++) {
            if (B(equals(G.CLOUD.item(N(this.a) + 1), G.ID))) {
              this.b = N(this.b) + 1;
            }
            this.a = N(this.a) + N(G.Number_of_data);
            if (!this.rt.warpActive) yield;
          }
          if (B(equals(level, "2"))) {
            if (!B(equals(this.b, "1"))) {
              yield* rollId();
            }
            this.b = "0";
          }
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Create user ID"
  *Create_user_ID(): ScriptGen {
      // ユーザー名を「Font <文字>」コスチューム番号 + 10 の 2 桁コード列に変換し、
      // 20 文字分（40 桁）になるまで "00" で埋めて G.User_ID にする。
      // Pick up user name の復号と対になる符号化。
      this.a = "0";
      G.User_ID = "";
      const nameLen = Math.max(0, Math.floor(N(S(this.rt.username).length)));
      for (let i = 0; i < nameLen; i++) {
        this.a = N(this.a) + 1;
        this.switchCostume(S("Font ") + S(letterOf(this.rt.username, this.a)));
        G.User_ID = S(G.User_ID) + S(N(this.costumeNumberName("number")) + 10);
        if (!this.rt.warpActive) yield;
      }
      const pad = Math.max(0, Math.floor(N(20) - N(S(this.rt.username).length)));
      for (let i = 0; i < pad; i++) {
        G.User_ID = S(G.User_ID) + "00";
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Add player movement %s"
  *Add_player_movement(ID: any): ScriptGen {
      this.UF_list_idx = this.Player_movement.itemNum(ID);
      if (B((compare(this.UF_list_idx, 0) > 0))) {
        this.Player_movement.replace((N(this.UF_list_idx) + N(3)), this.c);
      } else {
        this.Player_movement.add(ID);
        this.Player_movement.add(this.a);
        this.Player_movement.add(this.b);
        this.Player_movement.add(this.c);
      }
  }

  // procedure: "Team invitation"
  *Team_invitation(): ScriptGen {
    // チーム招待パネル。Menu[112] が招待元 ID（"0" でなし）、Menu[113] はパネルの
    // Y 位置（招待なし 233 / あり 183 へ M 追随）。表示中に対象チームのメンバーが
    // 5 人を超えたら招待を自動で破棄する。Confirm / Ignore のホバー判定もここ。
      if (B(equals(G.Menu.item(112), "0"))) {
        if (B((compare(G.Menu.item(113), "232") < 0))) {
          yield* this.CSM_menu("113", "233", "M", "3");
        }
      } else {
        yield* this.CSM_menu("113", "183", "M", "3");
      }
      if (B((compare(G.Menu.item(113), "232") < 0))) {
        this.a = G.Team.itemNum((S("2") + S(G.Menu.item(112))));
        this.b = "0";
        for (let i = 0; i < 5; i++) {
          this.a = N(this.a) + N(1);
          if (B((!B(equals(G.Team.item(this.a), ""))))) {
            this.b = N(this.b) + N(1);
            if (B((compare("4", this.b) < 0))) {
              G.Menu.replace(112, "0");
            }
          }
          if (!this.rt.warpActive) yield;
        }
        this.gotoXY(-220, G.Menu.item(113));
        this.setPenColor("#404040");
        this.setPenSize(20);
        this.penDown();
        for (let i = 0; i < 4; i++) {
          this.changeXBy(150);
          this.changeXBy(-150);
          this.changeYBy(-10);
          if (!this.rt.warpActive) yield;
        }
        this.changeXBy(150);
        this.changeYBy(40);
        this.penUp();
        this.changeXBy(-155);
        this.changeYBy(-12);
        if (B((!B(equals(G.Menu.item(112), "0"))))) {
          this.setEffect("COLOR", (N(G.Team_color_2.item(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Menu.item(112)))) + N(27))))) * N(2)));
          yield* this.Draw_text("Team invitation", "65", "L", "-225");
          this.setEffect("COLOR", 0);
        }
        this.changeXBy(10);
        this.changeYBy(-18);
        if (B((B((B((compare("-221", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-148") < 0)))) && B((B((compare("140", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "160") < 0))))))) {
          if (B((!B(equals(G.Menu.item(112), "0"))))) {
            this.Touch = G.ID_num.item(G.IDs.itemNum(G.Menu.item(112)));
            this.Mouse_touch = "Confirm invitation";
          }
          this.setPenColor("#138200");
        } else {
          this.setPenColor("#083500");
        }
        this.setPenSize(12);
        this.penDown();
        this.changeXBy(60);
        this.changeYBy(-8);
        this.changeXBy(-60);
        this.changeYBy(8);
        this.penUp();
        this.changeXBy(80);
        if (B((B((B((compare("-141", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "-68") < 0)))) && B((B((compare("140", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "160") < 0))))))) {
          if (B((!B(equals(G.Menu.item(112), "0"))))) {
            this.Mouse_touch = "Ignore invitation";
          }
          this.setPenColor("#820000");
        } else {
          this.setPenColor("#350000");
        }
        this.penDown();
        this.changeXBy(60);
        this.changeYBy(-8);
        this.changeXBy(-60);
        this.changeYBy(8);
        this.penUp();
        this.changeYBy(-4);
        this.setEffect("BRIGHTNESS", 100);
        yield* this.Draw_text("Ignore", "65", "C", "-105");
        yield* this.Draw_text("Confirm", "60", "C", "-185");
        this.setEffect("BRIGHTNESS", 0);
      }
  }

  // procedure: "Static data %s"
  *Static_data(modificate: any): ScriptGen {
      // Temp1_2（Load cloud data のスキル節で積んだ保留値キュー）の先頭を
      // Pickupped の末尾へ移す。modificate が "" のとき、または値が "-"
      // （プレースホルダ）のときはそのまま、それ以外は modificate を加算して移す。
      // 移した分はキューから消える（シフトレジスタとして働く）。
      if (B(equals(modificate, "")) || B(equals(this.Temp1_2.item(1), "-"))) {
        this.Pickupped.add(this.Temp1_2.item(1));
      } else {
        this.Pickupped.add(N(this.Temp1_2.item(1)) + N(modificate));
      }
      this.Temp1_2.delete(1);
  }

  // procedure: "Fire %s %s %s %s %s %s %s %s %s %s"
  *Fire(ID: any, Name: any, X: any, Y: any, D: any, temp1: any, temp2: any, temp3: any, temp4: any, temp5: any): ScriptGen {
      // 16.9 で新設された共通手順: Bullet_and_effect へ10フィールドの
      // レコード [ID, Name, X, Y, D, temp1..temp5] を追加する。
      // 16.8 で各所に直書きされていた add 10 連がこの手順へ集約された。
      G.Bullet_and_effect.add(ID);
      G.Bullet_and_effect.add(Name);
      G.Bullet_and_effect.add(X);
      G.Bullet_and_effect.add(Y);
      G.Bullet_and_effect.add(D);
      G.Bullet_and_effect.add(temp1);
      G.Bullet_and_effect.add(temp2);
      G.Bullet_and_effect.add(temp3);
      G.Bullet_and_effect.add(temp4);
      G.Bullet_and_effect.add(temp5);
  }
}
