// このファイルは tools/transpile.py による自動生成。手で編集しないこと。
// 元ターゲット: Pen/All
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../runtime/cast.js";
import { G } from "./globals.js";

// var: "Mouse touch" -> this.Mouse_touch
// var: "Mouse wheel" -> this.Mouse_wheel
// var: "FPS counter" -> this.FPS_counter
// var: "Hold click" -> this.Hold_click
// var: "First number" -> this.First_number
// var: "First distance" -> this.First_distance
// var: "First type" -> this.First_type
// var: "Bomb damage" -> this.Bomb_damage
// var: "Bullet damage" -> this.Bullet_damage
// var: "DPS counter" -> this.DPS_counter
// var: "Hit ID" -> this.Hit_ID
// var: "IF()" -> this.IF
// var: "IF T/F" -> this.IF_T_F
// var: "IF ACT" -> this.IF_ACT
// var: "Attack power" -> this.Attack_power
// var: "Kill point" -> this.Kill_point
// var: "#Touch" -> this.Touch
// var: "Hit?" -> this.Hit
// var: "a" -> this.a_2
// var: "c" -> this.c_2
// var: "d" -> this.d_2
// var: "b" -> this.b_2
// var: "e" -> this.e_2
// var: "F key" -> this.F_key
// var: "@Bullet team ID" -> this.Bullet_team_ID
// var: "Drag x" -> this.Drag_x
// var: "Drag y" -> this.Drag_y
// var: "Drag touch" -> this.Drag_touch
// var: "Match damage" -> this.Match_damage
// var: "Dummy X" -> this.Dummy_X
// var: "Dummy Y" -> this.Dummy_Y
// var: "Frame cutter" -> this.Frame_cutter
// var: "Turreting?" -> this.Turreting
// var: "Bullet wall?" -> this.Bullet_wall
// var: "Mud?" -> this.Mud
// var: "timer temp" -> this.timer_temp
// list: "Font size / Draw" -> this.Font_size___Draw
// list: "@Pickupped" -> this.Pickupped
// list: "@Cloud check" -> this.Cloud_check
// list: "Temp1" -> this.Temp1_2
// list: "Delete bullet" -> this.Delete_bullet
// list: "Players shot" -> this.Players_shot
// list: "Players hit" -> this.Players_hit
// list: "Temp2" -> this.Temp2_2
// list: "Screen effect" -> this.Screen_effect
// list: "Delete screen effect" -> this.Delete_screen_effect
// list: "Laser sight" -> this.Laser_sight
// list: "#Bullet" -> this.Bullet
// list: "Bullet name" -> this.Bullet_name
// list: "Character status" -> this.Character_status
// list: "Wall position" -> this.Wall_position
// list: "Screen stamp" -> this.Screen_stamp
// list: "Buff name" -> this.Buff_name
// list: "Chat" -> this.Chat_2
// list: "Chat user" -> this.Chat_user
// list: "Inventory mode" -> this.Inventory_mode
// list: "Skill counter" -> this.Skill_counter
// list: "Team chat" -> this.Team_chat
// list: "Player movement" -> this.Player_movement
// list: "Player wall" -> this.Player_wall
// list: "Gimmick wall" -> this.Gimmick_wall
// list: "Quick chat" -> this.Quick_chat

export class Pen_All extends Sprite {
  a: any = 2000;
  c: any = 1;
  b: any = 31;
  Temp1: any = 3;
  Mouse_touch: any = "Shot";
  Clicking: any = 0;
  IDX: any = 18;
  IDY: any = 99999;
  Mouse_wheel: any = -1;
  FPS_counter: any = 15;
  Hold_click: any = 0;
  d: any = 94;
  First_number: any = "0000";
  First_distance: any = 99999;
  First_type: any = "E";
  Bomb_damage: any = 0;
  Bullet_damage: any = 0;
  e: any = 2.7;
  f: any = "";
  DPS_counter: any = 0;
  Hit_ID: any = 6802;
  IF: any = 0;
  IF_T_F: any = "T";
  IF_ACT: any = 1;
  Attack_power: any = 1;
  g: any = "-";
  Kill_point: any = 0;
  Touch: any = 0;
  Hit: any = 0;
  a_2: any = 0;
  c_2: any = 0;
  d_2: any = 0;
  b_2: any = 0;
  e_2: any = 0;
  Temp2: any = 0;
  F_key: any = 0;
  Temp3: any = 300;
  h: any = 264.91499703224605;
  Bullet_team_ID: any = 6802;
  i: any = 0;
  j: any = -759.9136700477335;
  k: any = 0;
  Drag_x: any = "";
  Drag_y: any = "";
  Drag_touch: any = "";
  Match_damage: any = 0;
  Dummy_X: any = -437.5064719416598;
  Dummy_Y: any = 487.5064719416598;
  Chat: any = "00";
  Frame_cutter: any = 182;
  Turreting: any = 0;
  Temp4: any = "レーザーギミック";
  Bullet_wall: any = 1;
  Temp5: any = 0;
  OtherCP: any = 0;
  Mud: any = 0;
  timer_temp: any = 0;
  Font_size___Draw = new SList([6, 7, 6, 7, 7, 6, 7, 7, 3, 4, 7, 4, 10, 7, 7, 7, 7, 5, 6, 6, 7, 7, 11, 7, 7, 6, 10, 8, 8, 9, 7, 7, 9, 9, 3, 5, 8, 7, 10, 8, 9, 8, 9, 8, 8, 9, 8, 9, 13, 8, 8, 8, 7, 7, 7, 7, 8, 7, 7, 7, 8, 7, 5, 7, 6, 3, 7, 12, 9, 3, 4, 4, 5, 11, 4, 4, 6, 7, 3, 3, 3, 3, 5, 5, 7, 7, 7, 3, 20]);
  Pickupped = new SList(["", ""]);
  Cloud_check = new SList([0.57]);
  Temp1_2 = new SList(["ピストル"]);
  Delete_bullet = new SList([]);
  Players_shot = new SList([]);
  Players_hit = new SList([]);
  Temp2_2 = new SList([1, 2, 4, 4, 2, 3, 4, 2]);
  Screen_effect = new SList([]);
  Delete_screen_effect = new SList([]);
  Laser_sight = new SList([]);
  Bullet = new SList([1, 31, 61, 82, 103, 133, 160, 220, 158, 280, 328, 345, 386, 423, 440, 457, 478, 500, 533, 564, 574, 604, 635, 665, 695, 716, 746, 776, 829, 846, 874, 902, 932, 957, 974, 1004, 1034, 1065, 1095, 1125, 1155, 1185, 1232, 1286, 1320, 1344, 1384, 1418, 1442, 1477, 1507, 1574, 1627, 1660, 1690, 1720, 1767, 1796, 1833, 1887, 1940, 2006, 2042, 2066, 2107, 2148, 2165, 2201, 2226, 2258, 2301, 2347, 2377, 2421, 2487, 2497, 2515, 2546, 2591, 2608, 2625, 2662, 2698, 2714, 2730, 2801, 2837, 2854, 2889, 2953, 3002, 3005, 3037, 3048, 3066, 3156, 3192, 3222, 3253, 3350, 3392, 3428, 3464, 3491, 3561, 3591, 3627, 3650, 3671, 3701, 3722, 3768, 3804, 3840, 3872, 3900, 3936, 3969, 3992, 4019, 4040, 4075, 4085, 4121, 4151, 4182, 4223, 4253, 4278, 4311, 4356, 4391, 4402, 4413, 4424, 4435, 4446, 4486, 4520, 4556, 4576, 4597, 4622, 4658, 4698, 4738, 4790, 4817, 4857, 4912, 4932, 4959, 4970, 4990, 5037, 5068, 5096, 5149, 5169, 5180, 5191, 5202, 5243, 5260, 5300, 5327, 5344, 5381, 5417, 5451, 5473, 5507, 5543, 5588]);
  Bullet_name = new SList(["ピストル", "マシンガン", "アサルトライフル", "スナイパーライフル", "コンバットライフル", "Damage val", "My kill", "Other kill", "IF END", "爆発", "手榴弾", "中回復エフェクト", "フラッシュ爆発", "フラッシュボム", "ミニ手榴弾", "サイレンサ付スナイパーライフル", "レーザーサイト付スナイパーライフル", "自然回復短縮エフェクト", "Gobo spike", "Money", "サイレンサ付ピストル", "レーザーサイト付ピストル", "ハンドガン", "ウージー", "ヘビーアサルトライフル", "ショットガン", "タクティカルショットガン", "火炎爆発", "モロトフカクテル", "ポテトマッシャー", "強化型ポテトマッシャー", "早打ち銃", "銛スナイパー", "飛び散りボム", "空の魔導書", "マジックスティック", "幻夢のハープ", "コンパクトサブマシンガン", "FA-MAS", "火縄銃", "セミオートライフル", "ロケット", "カースバレット", "鉄球", "地雷", "自然の奇跡", "水晶玉", "クレイモア", "魔法の水", "ヘキサスコープカスタム", "Sマイン", "大地の杖", "テラァシューター", "ダブルバレルショットガン", "煙", "四連ロケットランチャー", "スキル発動", "スモーク", "ヒーリングゾーン", "破壊レーザー", "魔剣", "護身エフェクト", "Sシェアパック", "シェアパック", "回復爆発", "回復スプレー", "シールド3", "スーパーバリア", "シェアバリア", "Sシェアバリア", "ネット爆発", "ネットランチャー", "お祓いエフェクト", "擲弾発射機", "シールドキャノン", "戦車主砲", "戦車重機関銃", "スモーク爆発", "戦車火炎弾", "戦車発煙弾", "マキビシ", "ゼンマイ式ライフル", "大剣", "騎士の剣", "投擲用ナイフ", "シャドウスナイパー", "パワーボム", "スパイクボール", "神秘のトーテム", "死神の鎌", "Chat", "迫撃砲弾", "Tektite", "US-144", "TM-016", "力の塗り薬", "スイカSMG", "コインガン", "レーザートラップ", "スパークリングドリンク", "視野アップエフェクト", "トリート", "トリック", "Pumpkin soul", "スモークマイン", "リジェネタブレット", "力の祭壇", "ショットスナイパー", "バレットミニガン", "エンジンライフル", "パワーマイン", "絆創膏", "ソードポーション", "近接カウンター", "羽衣の加護", "炎の魔導書", "バッテリー", "雷の塔", "灯台", "スノードーム", "サンタ", "Present", "アイスブーツエフェクト", "雪玉", "かまくら", "粉雪爆発", "スノーボールキャノン", "つらら", "マジックインゴット", "救急箱", "ガード欠片", "Cクイックガード", "Cラージガード", "Sラージガード", "Cサークルガード", "Sサークルガード", "CS-M", "追尾ミサイル", "ガードレーザー", "Cレーザーガード", "ゴ棒", "シールドバッシュエフェクト", "シールドバッシュ", "シールドファンネル", "ファンネルポッドガード", "ポイズンチャクラム", "ファイヤーマイン", "デストロイヤーレーザー", "デストロイヤー", "JJ-100", "BS-0001エフェクト", "BSガード", "BS-0002", "BS-0001", "KIPI missile", "KIPI", "毒ガス", "Cポイズンガード", "Gウォールガード", "Cステルスガード", "Gライフクリスタル", "サンライト爆発", "サンライトボム", "レーザーキャノン", "ボールバズーカ", "マジックワープ", "回復フラッシュ爆発", "レーザーギミック", "ミサイル", "エネルギーボール", "AK-47", "BPレーザー", "GBP-080", "Team kill"]);
  Character_status = new SList([0.85, 1.2, 100, 250, 4.5, 6.2, 0.7, 1.5, 200, 2200, -2, -0.7]);
  Rank = new SList(["Wood I", 0, "Wood II", 1, "Wood III", 2, "Stone I", 5, "Stone II", 6, "Stone III", 7, "Iron I", 10, "Iron II", 13, "Iron III", 16, "Gold I", 20, "Gold II", 25, "Gold III", 30, "Ruby I", 50, "Ruby II", 65, "Ruby III", 80]);
  Wall_position = new SList([]);
  Screen_stamp = new SList([]);
  Buff_name = new SList(["怒り", "落石注意", "ダッシュ", "アサシン", "急速充電", "オーバークロック", "力の塗り薬2", "力のポーション", "お守り", "護身", "護身+", "シールド3", "シールド2", "シールド1", "リジェネ", "オーバーヒート", "毒", "負傷", "ネット", "アイスブーツ", "魔改造", "スタートダッシュ", "平和", "ショップ", "耐爆", "めまい", "疲労", "結束の代償", "呪詛", "力の塗り薬1", "防御力減少", "攻撃力アップ", "視野アップ", "ブースト", "トリート", "耐弾", "トーテムの加護", "シェアバリア", "力の祭壇", "鈍化", "再生", "羽衣の加護", "ソード3", "ソード2", "ソード1", "火傷", "灯台", "雷の塔", "スーパーバリア", "粉雪", "スノードーム", "クリスマス1", "クリスマス2", "クリスマス3", "クリスマス4", "クリスマス5", "クリスマス6", "クリスマス7", "クリスマス8", "クリスマス9", "凍傷", "回復中", "弾薬箱", "ポイズンチャクラム", "リジェネカース", "JJ-100", "テラ毒", "熱中症", "マップ開発", "貫通", "BP-080", "モバイル"]);
  Starter = new SList(["ピストル", "マシンガン", "アサルトライフル", "テラァシューター", "騎士の剣", "", "手榴弾", "ミニ手榴弾", "フラッシュボム", "パワーボム", 1, 7]);
  Chat_2 = new SList(["こんにちは", "装備いいね", "こっちにきて", "ちょっと待って", "抜けます", "一旦戻ります", "", "", "", "", "はい", "いいえ", "ありがとう！", "ごめんなさい", "間違えました", "", "", "", "", "", "チームを組もう", "チームに入れて", "パーティーしよう", "チーム抜けます", "ここを守ろう", "編成真似して", "", "", "", "", "ガントリック", "エンジョイ！", "ワイパー", "プロペラ", "拍手！", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Hello!", "You look cool", "Come here", "Wait a minute", "I'll leave game", "I'll go to home", "", "", "", "", "Yes", "No", "Thank you!", "Sorry", "Wrong", "", "", "", "", "", "Team up", "May I join team?", "Let's party!", "I'll leave team", "Let's protect here", "Copy my weapon", "", "", "", "", "[Gun trick]", "[Enjoy!]", "[Wiper]", "[Propeller]", "[Clap!]", "", "", "", "", ""]);
  Chat_user = new SList([]);
  Inventory_mode = new SList([1, "", "", "", "", "", "", "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0, "", "", 0, 0, 0, 0]);
  Skill_counter = new SList([]);
  Team_chat = new SList([]);
  Player_movement = new SList([]);
  Player_wall = new SList(["-2/-2", "-2/-3", "2/-2", "2/-3", "-6/-3", "-6/-2", "2/3", "2/4", "-2/3", "-2/4", "-6/4", "-6/3", "8/1", "1/-4", "0/-4", "-1/-4", "-2/-4", "7/2", "6/2", "2/2", "1/4", "0/4", "-1/4", "-2/2", "-3/4", "-4/4", "-5/4", "-6/2", "-6/-4", "-5/-4", "-4/-4", "-3/-4", "5/2", "-13/2", "-13/-1", "-13/-2", "-13/-3", "-6/-5", "-6/-6", "-13/-5", "-13/-4", "5/4", "-13/9", "-13/8", "-13/7", "-13/5", "-13/4", "-11/2", "-12/2", "6/4", "8/4", "8/5", "8/6", "8/7", "8/8", "8/9", "8/12", "4/12", "3/12", "2/12", "0/12", "1/12", "-5/12", "-13/12", "-13/11", "8/11", "8/-4", "8/-5", "8/-6", "8/-7", "8/-8", "8/-9", "8/-10", "7/-10", "6/-10", "5/-10", "4/-10", "3/-10", "2/-10", "1/-10", "0/-10", "-1/-10", "-2/-10", "-3/-10", "-4/-10", "-5/-10", "-6/-10", "-7/-10", "-8/-10", "-9/-10", "-6/-7", "-5/-7", "-4/-7", "-13/-6", "-13/-7", "-13/-10", "-12/-10", "-11/-10", "-10/-10", "-10/-4", "-9/-4", "-9/-5", "-10/-5", "-15/0", "-15/1", "-15/2", "-15/3", "-15/4", "-14/4", "-13/0", "-14/0", "3/4", "4/4", "-15/-1", "-15/-2", "-15/-3", "-15/-4", "-15/-5", "-15/-6", "-15/-7", "-14/-6", "-14/-5", "-14/-4", "-14/-3", "-14/-2", "-14/-1", "-14/-10", "-15/-10", "-16/-10", "-17/-10", "-18/-10", "-19/-10", "-20/-10", "-21/-10", "-22/-10", "-23/-10", "-24/-10", "-25/-10", "-26/-10", "-27/-10", "-28/-10", "-29/-10", "-29/-9", "-22/-7", "-23/-7", "-21/-7", "-29/-8", "-29/-7", "-29/-6", "-29/-5", "-29/-4", "-29/-3", "-29/-2", "-29/-1", "-29/0", "-29/1", "-29/2", "-29/3", "-29/4", "-29/5", "-29/6", "-29/7", "-29/8", "-29/10", "-29/9", "-29/11", "-29/12", "-28/12", "-27/12", "-26/12", "-25/12", "-24/12", "-23/12", "-22/12", "-21/12", "-20/12", "-19/12", "-18/12", "-16/12", "-17/12", "-15/12", "-15/11", "-15/10", "-15/9", "-15/8", "-15/7", "-15/6", "-15/5", "-14/5", "-14/6", "-14/7", "-14/8", "-14/9", "-14/10", "-14/11", "-14/12", "-17/1", "-22/1", "-23/9", "-22/9", "-21/9", "-27/1", "-25/-3", "-19/-3", "-19/5", "-25/5", "-7/4", "-7/3", "-8/3", "-10/3", "-10/4", "-12/4", "5/8", "5/7", "2/5", "-15/-9", "-14/-7", "8/0", "8/-3", "-26/1", "-18/1", "-15/-8", "-8/2", "-9/2", "-10/2", "-7/2", "8/-2", "-9/-6", "-9/-3", "-4/12", "-6/12", "-7/12", "7/12", "5/12", "-12/12", "5/-2", "7/0", "6/-2", "7/-2", "6/-4", "7/-4", "7/-3", "6/-3", "-9/-2", "-10/-2", "2/-4", "5/-6", "6/-6", "7/-6", "7/-5", "-5/-5", "-10/-3", "1/10", "8/2", "8/3", "1/11", "0/8", "-11/12", "-10/12", "-8/12", "-9/4", "-8/4", "-9/3", "-9/12", "-13/6", "-13/10", "6/12", "8/10", "5/-4", "8/-1", "-1/12", "-2/12", "-3/12", "7/11", "-2/-2", "-2/-3", "2/-2", "2/-3", "-6/-3", "-6/-2", "2/3", "2/4", "-2/3", "-2/4", "-6/4", "-6/3", "8/1", "1/-4", "0/-4", "-1/-4", "-2/-4", "7/2", "6/2", "2/2", "1/4", "0/4", "-1/4", "-2/2", "-3/4", "-4/4", "-5/4", "-6/2", "-6/-4", "-5/-4", "-4/-4", "-3/-4", "5/2", "-13/2", "-13/-1", "-13/-2", "-13/-3", "-6/-5", "-6/-6", "-13/-5", "-13/-4", "5/4", "-13/9", "-13/8", "-13/7", "-13/5", "-13/4", "-11/2", "-12/2", "6/4", "8/4", "8/5", "8/6", "8/7", "8/8", "8/9", "8/12", "4/12", "3/12", "2/12", "0/12", "1/12", "-5/12", "-13/12", "-13/11", "8/11", "8/-4", "8/-5", "8/-6", "8/-7", "8/-8", "8/-9", "8/-10", "7/-10", "6/-10", "5/-10", "4/-10", "3/-10", "2/-10", "1/-10", "0/-10", "-1/-10", "-2/-10", "-3/-10", "-4/-10", "-5/-10", "-6/-10", "-7/-10", "-8/-10", "-9/-10", "-6/-7", "-5/-7", "-4/-7", "-13/-6", "-13/-7", "-13/-10", "-12/-10", "-11/-10", "-10/-10", "-10/-4", "-9/-4", "-9/-5", "-10/-5", "-15/0", "-15/1", "-15/2", "-15/3", "-15/4", "-14/4", "-13/0", "-14/0", "3/4", "4/4", "-15/-1", "-15/-2", "-15/-3", "-15/-4", "-15/-5", "-15/-6", "-15/-7", "-14/-6", "-14/-5", "-14/-4", "-14/-3", "-14/-2", "-14/-1", "-14/-10", "-15/-10", "-16/-10", "-17/-10", "-18/-10", "-19/-10", "-20/-10", "-21/-10", "-22/-10", "-23/-10", "-24/-10", "-25/-10", "-26/-10", "-27/-10", "-28/-10", "-29/-10", "-29/-9", "-22/-7", "-23/-7", "-21/-7", "-29/-8", "-29/-7", "-29/-6", "-29/-5", "-29/-4", "-29/-3", "-29/-2", "-29/-1", "-29/0", "-29/1", "-29/2", "-29/3", "-29/4", "-29/5", "-29/6", "-29/7", "-29/8", "-29/10", "-29/9", "-29/11", "-29/12", "-28/12", "-27/12", "-26/12", "-25/12", "-24/12", "-23/12", "-22/12", "-21/12", "-20/12", "-19/12", "-18/12", "-16/12", "-17/12", "-15/12", "-15/11", "-15/10", "-15/9", "-15/8", "-15/7", "-15/6", "-15/5", "-14/5", "-14/6", "-14/7", "-14/8", "-14/9", "-14/10", "-14/11", "-14/12", "-17/1", "-22/1", "-23/9", "-22/9", "-21/9", "-27/1", "-25/-3", "-19/-3", "-19/5", "-25/5", "-7/4", "-7/3", "-8/3", "-10/3", "-10/4", "-12/4", "5/8", "5/7", "2/5", "-15/-9", "-14/-7", "8/0", "8/-3", "-26/1", "-18/1", "-15/-8", "-8/2", "-9/2", "-10/2", "-7/2", "8/-2", "-9/-6", "-9/-3", "-4/12", "-6/12", "-7/12", "7/12", "5/12", "-12/12", "5/-2", "7/0", "6/-2", "7/-2", "6/-4", "7/-4", "7/-3", "6/-3", "-9/-2", "-10/-2", "2/-4", "5/-6", "6/-6", "7/-6", "7/-5", "-5/-5", "-10/-3", "1/10", "8/2", "8/3", "1/11", "0/8", "-11/12", "-10/12", "-8/12", "-9/4", "-8/4", "-9/3", "-9/12", "-13/6", "-13/10", "6/12", "8/10", "5/-4", "8/-1", "-1/12", "-2/12", "-3/12", "-2/-2", "-2/-3", "2/-2", "2/-3", "-6/-3", "-6/-2", "2/3", "2/4", "-2/3", "-2/4", "-6/4", "-6/3", "8/1", "1/-4", "0/-4", "-1/-4", "-2/-4", "7/2", "6/2", "2/2", "1/4", "0/4", "-1/4", "-2/2", "-3/4", "-4/4", "-5/4", "-6/2", "-6/-4", "-5/-4", "-4/-4", "-3/-4", "5/2", "-13/2", "-13/-1", "-13/-2", "-13/-3", "-6/-5", "-6/-6", "-13/-5", "-13/-4", "5/4", "-13/9", "-13/8", "-13/7", "-13/5", "-13/4", "-11/2", "-12/2", "6/4", "8/4", "8/5", "8/6", "8/7", "8/8", "8/9", "8/12", "4/12", "3/12", "2/12", "0/12", "1/12", "-1/12", "-2/12", "-5/12", "-13/12", "-13/11", "8/11", "8/-4", "8/-5", "8/-6", "8/-7", "8/-8", "8/-9", "8/-10", "7/-10", "6/-10", "5/-10", "4/-10", "3/-10", "2/-10", "1/-10", "0/-10", "-1/-10", "-2/-10", "-3/-10", "-4/-10", "-5/-10", "-6/-10", "-7/-10", "-8/-10", "-9/-10", "-6/-7", "-5/-7", "-4/-7", "-13/-6", "-13/-7", "-13/-10", "-12/-10", "-11/-10", "-10/-10", "-10/-4", "-9/-4", "-9/-5", "-10/-5", "-15/0", "-15/1", "-15/2", "-15/3", "-15/4", "-14/4", "-13/0", "-14/0", "3/4", "4/4", "-15/-1", "-15/-2", "-15/-3", "-15/-4", "-15/-5", "-15/-6", "-15/-7", "-14/-6", "-14/-5", "-14/-4", "-14/-3", "-14/-2", "-14/-1", "-14/-10", "-15/-10", "-16/-10", "-17/-10", "-18/-10", "-19/-10", "-20/-10", "-21/-10", "-22/-10", "-23/-10", "-24/-10", "-25/-10", "-26/-10", "-27/-10", "-28/-10", "-29/-10", "-29/-9", "-22/-7", "-23/-7", "-21/-7", "-29/-8", "-29/-7", "-29/-6", "-29/-5", "-29/-4", "-29/-3", "-29/-2", "-29/-1", "-29/0", "-29/1", "-29/2", "-29/3", "-29/4", "-29/5", "-29/6", "-29/7", "-29/8", "-29/10", "-29/9", "-29/11", "-29/12", "-28/12", "-27/12", "-26/12", "-25/12", "-24/12", "-23/12", "-22/12", "-21/12", "-20/12", "-19/12", "-18/12", "-16/12", "-17/12", "-15/12", "-15/11", "-15/10", "-15/9", "-15/8", "-15/7", "-15/6", "-15/5", "-14/5", "-14/6", "-14/7", "-14/8", "-14/9", "-14/10", "-14/11", "-14/12", "-17/1", "-22/1", "-23/9", "-22/9", "-21/9", "-27/1", "-25/-3", "-19/-3", "-19/5", "-25/5", "-7/4", "-7/3", "-8/3", "-10/3", "-10/4", "-12/4", "4/8", "5/8", "5/7", "2/5", "-15/-9", "93/0", "93/1", "93/2", "-14/-7", "8/0", "8/-3", "-26/1", "-18/1", "-15/-8", "-8/2", "-9/2", "-10/2", "-7/2", "8/-2", "35/4", "35/-4", "35/-10", "35/-6", "35/-11", "35/5", "93/-9", "93/-10", "93/-12", "-9/-6", "-9/-3", "-3/12", "-4/12", "-6/12", "-7/12", "7/12", "5/12", "-12/12", "5/-2", "7/0", "6/-2", "7/-2", "6/-4", "7/-4", "7/-3", "6/-3", "-9/-2", "-10/-2", "2/-4", "5/-6", "6/-6", "7/-6", "7/-5", "-5/-5", "-10/-3", "1/10", "35/2", "35/-5", "8/2", "8/3", "35/3", "93/-11", "1/11", "0/8", "-11/12", "-10/12", "-8/12", "-9/4", "-8/4", "-9/3", "-9/12", "-13/6", "-13/10", "6/12", "8/10", "5/-4", "8/-1", "35/-3", "35/-12", "35/-13", "35/-14", "35/-15", "35/-16", "35/-17", "35/-18", "93/-8", "93/-7", "93/-5", "93/-6", "93/3", "93/4", "93/6", "93/5", "93/7", "93/8", "93/9", "93/10", "93/11", "93/12", "93/13", "93/14", "93/15", "93/16", "35/-19", "35/-20", "36/-20", "37/-20", "61/-20", "64/-20", "63/-20", "62/-20", "60/-20", "59/-20", "58/-20", "57/-20", "56/-20", "44/-20", "43/-20", "42/-20", "41/-20", "40/-20", "39/-20", "38/-20", "52/20", "54/20", "55/20", "56/20", "58/20", "59/20", "60/20", "62/20", "64/20", "65/20", "67/20", "68/20", "80/20", "76/20", "75/20", "51/20", "53/20", "57/20", "61/20", "63/20", "66/20", "69/20", "77/20", "78/20", "79/20", "81/20", "81/-20", "80/-20", "78/-20", "77/-20", "72/-20", "71/-20", "67/-20", "66/-20", "65/-20", "68/-20", "73/-20", "70/-20", "69/-20", "79/-20", "59/-3", "61/-5", "67/-5", "69/-3", "69/3", "67/5", "61/5", "59/3", "58/-7", "57/-7", "57/-6", "57/-5", "57/-4", "57/-3", "59/-7", "61/-7", "60/-7", "57/3", "57/5", "57/6", "57/4", "59/7", "61/7", "60/7", "58/7", "67/7", "68/7", "69/7", "70/7", "71/7", "71/6", "71/4", "71/3", "71/5", "71/-3", "71/-4", "71/-5", "70/-7", "71/-6", "69/-7", "67/-7", "68/-7", "68/-5", "68/-4", "69/-4", "59/-4", "60/-4", "60/-5", "59/4", "60/4", "60/5", "68/5", "68/4", "69/4", "69/-13", "67/-18", "69/-18", "65/-18", "69/-12", "62/-18", "68/-18", "66/-18", "70/-18", "64/-18", "62/-19", "57/-14", "56/-15", "56/-14", "57/-13", "56/-13", "61/-19", "60/-18", "58/-15", "61/-18", "59/-17", "60/-17", "59/-16", "58/-16", "57/-15", "52/-13", "52/-14", "52/-18", "52/-17", "53/-18", "56/-18", "54/-18", "55/-18", "56/-19", "45/-20", "45/-19", "45/-18", "37/-10", "36/-10", "38/-10", "38/-9", "45/-17", "46/-17", "47/-17", "48/-17", "48/-14", "49/-14", "49/-13", "50/-13", "51/-13", "38/-6", "38/-8", "38/-7", "39/-16", "41/-16", "40/-16", "39/-14", "39/-15", "40/-15", "39/-10", "41/-10", "40/-10", "45/-14", "47/-14", "48/-15", "48/-16", "52/-15", "52/-16", "49/-17", "50/-17", "46/-14", "35/-7", "35/-9", "35/-8", "36/-3", "39/-6", "39/-3", "39/-5", "39/-4", "36/-2", "36/-1", "36/0", "36/1", "37/1", "52/-5", "50/-7", "48/-7", "52/-4", "52/-3", "49/-4", "51/-6", "49/-7", "47/-7", "46/-7", "45/-7", "48/-3", "45/-6", "47/-3", "40/-4", "44/-6", "46/-3", "45/-3", "44/-3", "40/1", "46/9", "43/12", "48/7", "47/8", "48/8", "47/7", "50/4", "51/5", "40/5", "39/5", "38/5", "36/5", "37/5", "35/1", "40/6", "40/8", "40/9", "40/10", "39/10", "39/11", "38/12", "38/11", "38/13", "38/15", "38/17", "38/14", "38/16", "40/17", "39/17", "41/17", "42/17", "43/17", "44/17", "44/16", "45/15", "45/16", "46/15", "47/15", "48/15", "49/15", "49/16", "49/17", "50/17", "51/18", "51/17", "51/19", "38/1", "39/1", "70/-13", "70/-12", "55/16", "55/14", "55/15", "56/16", "55/12", "56/12", "57/12", "57/13", "57/14", "57/16", "58/16", "59/16", "60/16", "61/14", "62/14", "62/16", "66/16", "66/14", "70/14", "70/16", "69/16", "71/14", "71/16", "72/16", "72/14", "73/14", "69/17", "60/14", "59/14", "58/14", "68/14", "67/14", "69/14", "71/-7", "57/7", "75/16", "75/14", "74/18", "74/20", "84/16", "82/20", "84/18", "85/16", "86/16", "86/19", "84/20", "83/20", "85/20", "86/20", "86/18", "87/18", "88/17", "88/18", "88/16", "89/16", "90/16", "91/16", "92/16", "89/12", "89/11", "86/14", "87/14", "81/18", "80/18", "79/18", "82/18", "66/15", "86/15", "78/18", "77/18", "83/18", "84/17", "76/18", "74/17", "74/16", "73/16", "73/20", "72/20", "71/20", "70/20", "69/19", "74/19", "74/14", "82/3", "78/7", "86/3", "87/3", "88/3", "89/4", "89/5", "89/6", "78/11", "81/14", "80/14", "78/13", "78/12", "79/14", "88/14", "89/13", "78/6", "78/5", "78/4", "79/3", "80/3", "81/3", "80/5", "81/5", "80/6", "87/12", "87/5", "80/12", "78/14", "89/14", "89/3", "81/-3", "78/-6", "79/-7", "79/-6", "79/-5", "80/-4", "82/-4", "81/-4", "79/-4", "86/-4", "83/-4", "84/-4", "85/-4", "82/-8", "82/-9", "82/-10", "84/-11", "85/-11", "83/-11", "89/-3", "89/-4", "90/-2", "91/-1", "92/0", "92/-1", "91/-2", "90/-3", "73/-19", "74/-19", "76/-19", "75/-19", "77/-19", "81/-19", "81/-18", "81/-17", "81/-15", "81/-16", "83/-15", "82/-15", "84/-15", "86/-15", "85/-15", "87/-15", "88/-15", "90/-15", "89/-15", "90/-14", "90/-13", "90/-12", "91/-12", "92/-12", "93/-1", "93/-2", "93/-3", "93/-4", "76/-15", "75/-15", "77/-12", "76/-12", "77/-14", "77/-13", "75/-13", "75/-14", "76/-13", "76/-14", "78/3", "51/4", "69/18", "85/-8", "84/9", "42/-13", "43/6", "40/7", "7/11", "7/11", "67/-13", "68/-14", "69/-14", "70/-14", "68/-13", "51/-7", "52/-6", "49/-3", "48/-4", "46/8", "45/9", "47/9", "46/10", "44/12", "45/11", "44/10", "43/11", "43/13", "42/13", "42/12", "82/-7", "78/-7", "82/-3", "82/-11", "86/-11"]);
  Gimmick_wall = new SList(["-11/12", "-8/12", "-9/4", "-13/6", "-13/10", "6/12", "8/10", "-1/12", "-2/12", "-3/12", "-11/12", "-8/12", "-9/4", "-13/6", "-13/10", "6/12", "8/10", "-1/12", "-2/12", "-3/12", "-11/12", "-8/12", "-9/4", "-13/6", "-13/10", "6/12", "8/10", "67/-18", "69/-18", "65/-18", "62/-19", "57/-14", "40/-16", "39/-15", "47/-14", "37/1", "51/-6", "49/-7", "46/9", "43/12", "48/7", "71/-7", "57/7", "66/15", "86/15", "74/17", "87/12", "87/5", "80/12", "78/14", "89/14", "89/3", "79/-4", "92/-1", "91/-2", "90/-3", "76/-13", "76/-14", "78/3", "51/4", "69/18", "40/7"]);
  Quick_chat = new SList([13, 14, "04", 15]);
  Creator = new SList(["uk-300", "kz-104", "urukazu", "Takomaru-s", "011208tree", "TACT-AIM", "Nichium"]);

  constructor(rt: Runtime) {
    super(rt, "Pen/All");
    this.costumes = [
      { name: "Font a", assetFile: "905461b6697e99ca379ed5e613f4985b.svg", rotationCenterX: 24.999999999999886, rotationCenterY: 25 },
      { name: "Font b", assetFile: "dae20428107f438ebd004f9f8791e4d4.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font c", assetFile: "7f2f40dae9f6343038140bd113b02a51.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font d", assetFile: "aa24a6c467b3064a68c7519032412b5e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font e", assetFile: "9048cb97c57bdaa106a23413e3977ac8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font f", assetFile: "632b056c527a84db7da97aca69bfe467.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font g", assetFile: "285887b7d8656c9527a9ce03898804ed.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font h", assetFile: "2967df981196e73d2db75bcb0144b074.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font i", assetFile: "af91a455db0912126fec85fa6c6b02a8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font j", assetFile: "e11452567d63c9eefb520f1733090d10.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font k", assetFile: "5fad361353dd58a754b9143adb6318ab.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font l", assetFile: "f821c82eebe6bc2dd8ef744175c27842.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font m", assetFile: "17978ad2f80ba88802156457fa5c8933.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font n", assetFile: "ee6970fbbd08fc7426217c1c7dd3ea0c.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font o", assetFile: "11bedb710cf45671b0ee60796c0f050b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font p", assetFile: "59a9f62fe57f0fbb393f6afba1fb1324.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font q", assetFile: "cb759b4dccdb685a437c2ae2adab79d5.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font r", assetFile: "fcc1a009bf1018d9c47c9f475b806471.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font s", assetFile: "8b1e450b964557176a1455ee748987f4.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font t", assetFile: "5d68f06a8b369b29bb16212b73216f9b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font u", assetFile: "84732e8def80d20290bd667af5c54f6c.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font v", assetFile: "eb0b0337037603a3bac85b972eeb7629.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font w", assetFile: "fcf75f94c77a65812785feb3ef121b9e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font x", assetFile: "e97a918d950857b52c72f48be8a50ac6.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font y", assetFile: "8712d3980d9da4dd063f123b8c3dc045.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font z", assetFile: "f03d03fb62b6e2060184b7fe72c2eb48.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font A", assetFile: "8cc328f9dcf3ca557fbaa07d5895e682.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font B", assetFile: "6233e6b2bc8cd8f503fdf859035883e5.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font C", assetFile: "2a754c43f9dcfbedbdb7924a6373c0ee.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font D", assetFile: "a4d3cb17c07289a407deb0538d9b1c91.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font E", assetFile: "d2f152cad9e3327652d5cce85032eef0.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font F", assetFile: "ac65338d3350000508187d9188a82e92.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font G", assetFile: "be109314415e48372c0fc905cb5661db.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font H", assetFile: "39a441d438670922495e3be2d52dfc2f.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font I", assetFile: "64c9750fc805de9b632a94c2a0ea8fa1.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font J", assetFile: "ad9e38141c5800349634a0e2dad93fec.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font K", assetFile: "2f4f3a125364caf243003124db4376a8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font L", assetFile: "55ad877190bf9b1a6d46ec2b771a2099.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font M", assetFile: "051273d068f858a65c22847666351f1e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font N", assetFile: "2ea1a12a6d97cd30f5d3fe124ddb8dab.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font O", assetFile: "f681d8172f09f647f2eb7bad0378643d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font P", assetFile: "c4d31b46f5aa44cf5b5777094c678a66.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Q", assetFile: "c4cd65cb328fdbd3227a1609a30daccf.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font R", assetFile: "3dbdb6376311711dad4e523c1a559c51.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font S", assetFile: "5de3bb7b5eb5a128a3e908f07f55ca98.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font T", assetFile: "8b606ba902fb79bfd8affed181bca591.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font U", assetFile: "b0997d8c4cf190a752b08e2e90b7a3d9.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font V", assetFile: "216bcfba02341ce790829869ff1e55e3.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font W", assetFile: "2998773537b992668f8b6b09c23c08fe.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font X", assetFile: "59a34ae6ee3e268cee52bd31c79580c4.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Y", assetFile: "0fe0954b9bf5a7db2d00fb91bd1c9103.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Z", assetFile: "992510c04ca03bd73b7b9cf3c722827d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 0", assetFile: "844b24207cc127383e860b12813385e9.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 1", assetFile: "0a7ecbc8bb711956a38c19d217b1b51f.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 2", assetFile: "06a368caee54dd11b444d2f1f8dbf98e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 3", assetFile: "3900d52d52052cf52b0a937e86be1a37.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 4", assetFile: "19568e7c24b6fc14bf00be9a292b5f41.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 5", assetFile: "5f7053cd282ff99c36dc1b5d7740533d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 6", assetFile: "0af74a8ea3ce16e1c0596dcd73ac0402.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 7", assetFile: "cc540b446de0119843fd529069c3d417.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 8", assetFile: "d84b2b9dbc9e0b7b5891bac672949217.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 9", assetFile: "f59b35d7de84ed5e3947793f1943fa34.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font -", assetFile: "81deb42f078dfb880dd1fc0c60379cb6.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ?", assetFile: "fd027759a630a5b52ac540d774ffae08.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font _", assetFile: "2a9619e668819fd303f4a007bcda5a61.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font !", assetFile: "1d35ca22486494fa2bd53a727697467b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font #", assetFile: "38a137dfc70e120b21028de79438b1e8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font %", assetFile: "72fbb0223ba113f96788e787d07d3fbe.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font &", assetFile: "9fc66b99aeec47a1740c492778a2992a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font '", assetFile: "e9a62fd94f30ada5b14c8e6490e5029a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font (", assetFile: "b3a2b372a29f15cbfd47532f41d85e76.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font )", assetFile: "2bb4b55d5996898677f29c9867ab7cc1.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font \"", assetFile: "a24d3202db51ca8eba50505c77ebf0ba.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font @", assetFile: "7535af1d34c5302c980e13dab8ebbf4e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font [", assetFile: "847b852892af6a4d5b3c7b2f5c62c32a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ]", assetFile: "e9aa09f495603b037332f0dbaf735239.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font *", assetFile: "5ca15bbd28323f91c743bfcb2885ed23.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font +", assetFile: "11d458f01a81e5e4724d5debf8337a7d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ;", assetFile: "4cccb1ba0d7bf8ab936855f66713caa8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font :", assetFile: "a17dbdb4d379be11c79dfa448877b636.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ,", assetFile: "c7a01851bcf26105a4231c97212bd1bf.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font .", assetFile: "4ae0abe7aa76d5ed470e6ee0345555e3.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font /", assetFile: "366a05fd83754567df5fc6b3491d07ab.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font \\", assetFile: "0d6aa8c00b8d500c7a25a759970a677c.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font <", assetFile: "407bf974aaf2e4fa36ae94cbc1475a51.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font >", assetFile: "e3bb7cb36af70c4c94ec8829d298bd66.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font =", assetFile: "d0a82bd3aac44db29f844d95d0544aec.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Pen", assetFile: "91dac11021510de0e6187f8507732b8c.svg", rotationCenterX: 0, rotationCenterY: 0 },
      { name: "Small", assetFile: "bf7a2c04f5b1613ccd2dd83b717d7025.svg", rotationCenterX: 265.5495512162164, rotationCenterY: 197.98198364864868 },
      { name: "Wall", assetFile: "4e9260e1c50d9a74d57c9561553edc15.svg", rotationCenterX: 24.928572142857178, rotationCenterY: 24.92857214285712 },
      { name: "Grid wall", assetFile: "65bf2d8f2fdff1f6a1effd2180fc1a5f.svg", rotationCenterX: 24.92857166666667, rotationCenterY: 24.92857166666667 },
      { name: "Shield", assetFile: "6478e2d3b195e057c285306d3eabc6dc.svg", rotationCenterX: 24.303570000000065, rotationCenterY: 24.303570000000008 },
      { name: "Door", assetFile: "7ea045e20087a55b75f857a1b0812598.svg", rotationCenterX: 24.928569999999837, rotationCenterY: 24.92856999999995 },
      { name: "Bush", assetFile: "16fd08f83105b2089a62162fb716765d.svg", rotationCenterX: 24.92857142857187, rotationCenterY: 24.92857035714286 },
      { name: "Mud", assetFile: "383cfebbceaa095c5f70c52af2abc040.svg", rotationCenterX: 24.92857142857187, rotationCenterY: 24.92857035714283 },
      { name: "Booster", assetFile: "bde25eea69173189587b901e2d52ec76.svg", rotationCenterX: 19.845236548284703, rotationCenterY: 14.869627321428652 },
      { name: "Map pointer", assetFile: "c806c5b72aa59d5115180d94f585b17d.svg", rotationCenterX: 25.0173199999999, rotationCenterY: 25.04334245454544 },
      { name: "PVP manager", assetFile: "fc4427a1e031ca7283226951f1d99d12.svg", rotationCenterX: 25.063859999999977, rotationCenterY: 24.996800000000036 },
      { name: "Spike wall", assetFile: "cf2fb853f93ec53a839a04aeb6961f0c.svg", rotationCenterX: 35.357144285714725, rotationCenterY: 35.35714321428574 },
      { name: "Warp1", assetFile: "ec06fe8caa4941aac31b8b2fa45ab6a0.svg", rotationCenterX: 49.85432, rotationCenterY: 49.85432 },
      { name: "Auto buffer", assetFile: "1c6e80ba1c57b85be0790a9dcda3647e.svg", rotationCenterX: 24.428544999999986, rotationCenterY: 24.92855499999999 },
      { name: "Teaming machine", assetFile: "a9b438793b61e10262ffb6f111edfe2c.svg", rotationCenterX: 24.928570000000036, rotationCenterY: 24.928570000000036 },
      { name: "Information base", assetFile: "eb6de3b2d8704690ea6f75f926c711bd.svg", rotationCenterX: 24.996800000000007, rotationCenterY: 25.043340000000057 },
      { name: "Locker", assetFile: "230e2b797a512c377f6c3827064dcab2.svg", rotationCenterX: 24.928570000000008, rotationCenterY: 24.928570000000008 },
      { name: "Minigame hub1", assetFile: "466ecef517e96a142071bc703d142a4a.svg", rotationCenterX: 24.996800000000007, rotationCenterY: 25.043340000000057 },
      { name: "Minigame hub2", assetFile: "90216d219572c2e869f29fb1f0699407.svg", rotationCenterX: 24.996800000000007, rotationCenterY: 25.043340000000057 },
      { name: "Record player", assetFile: "7223e044f704430b4fa1befbbd28accc.svg", rotationCenterX: 25.02500137359661, rotationCenterY: 25.02500137359658 },
      { name: "Flash wall0", assetFile: "f2a51a841ebd2dd73cbee98ac08b9cc4.svg", rotationCenterX: 24.928570000000008, rotationCenterY: 24.92856999999995 },
      { name: "Flash wall1", assetFile: "59f36318645045203289e690774ba799.svg", rotationCenterX: 24.928572142857178, rotationCenterY: 24.928572142857064 },
      { name: "Heal wall0", assetFile: "8ad7bd34e2446240bafa5f1ecaf7237d.svg", rotationCenterX: 24.928570000000008, rotationCenterY: 24.928570000000008 },
      { name: "Heal wall1", assetFile: "8c16f68595b8afff404cd4968ca4a2ab.svg", rotationCenterX: 24.928570000000008, rotationCenterY: 24.92856999999998 },
      { name: "Laser wall", assetFile: "533b8205d3bcb803bb0866d9c61695fd.svg", rotationCenterX: 35.25432178456708, rotationCenterY: 35.254321784567026 },
      { name: "Laser wall0", assetFile: "66ae77a09344df02b2584b574efb755f.svg", rotationCenterX: 18.7457, rotationCenterY: 12.550929999999937 },
      { name: "Laser wall1", assetFile: "e3398d0b8271448de03110560853f4ca.svg", rotationCenterX: 18.7457, rotationCenterY: 12.550929999999994 },
      { name: "Energy wall0", assetFile: "09c957935ed5ccd54774051ecda7961d.svg", rotationCenterX: 24.928569822387715, rotationCenterY: 24.92856999999995 },
      { name: "Energy wall1", assetFile: "f8e3f61409b16c156d09697da3b5a255.svg", rotationCenterX: 24.928569822387715, rotationCenterY: 24.928569999999894 },
      { name: "Warp floor0", assetFile: "3a43a520f5ef9a0ac8e99d3c8afb5336.svg", rotationCenterX: 24.97262333333336, rotationCenterY: 24.972633333333278 },
      { name: "Warp floor1", assetFile: "49ed3df3a2640a8dd5a2014a6e923792.svg", rotationCenterX: 24.972624999999994, rotationCenterY: 24.972634999999997 },
      { name: "Warp light", assetFile: "e21574d5c3bb9613d670f8bd5d1bdf69.svg", rotationCenterX: 46.655864999999835, rotationCenterY: 46.65586499999995 },
      { name: "Team gem0", assetFile: "8eb14bd8c76030d1ce6bdf6cce9ca8e4.svg", rotationCenterX: 20.107640000000004, rotationCenterY: 20.107639999999975 },
      { name: "Team gem1", assetFile: "076379500544b7e4603423f8183eedba.svg", rotationCenterX: 24.555555555555515, rotationCenterY: 24.555555555555628 },
      { name: "Telescope", assetFile: "ff9dd80d79749414d283d44a23807a07.svg", rotationCenterX: 25.523509421828862, rotationCenterY: 25.468055578171203 },
      { name: "Skill spot0", assetFile: "8684d4295169db31a0c36c1cc2cff2df.svg", rotationCenterX: 21.8749999999998, rotationCenterY: 21.87500000000003 },
      { name: "Skill spot1", assetFile: "ffbd6851a0ad01cdeb996180d96a1314.svg", rotationCenterX: 21.8749999999998, rotationCenterY: 21.87500000000003 },
      { name: "Skill spot2", assetFile: "ffbd6851a0ad01cdeb996180d96a1314.svg", rotationCenterX: 21.8749999999998, rotationCenterY: 21.87500000000003 },
      { name: "Reporter", assetFile: "585727f8ff4991117660c954c331a0da.svg", rotationCenterX: 25.238718566902065, rotationCenterY: 25.200752053474048 },
      { name: "Computer", assetFile: "cd81b28d4364a3d05326d886cfa6bc68.svg", rotationCenterX: 25.0173199999999, rotationCenterY: 25.04334245454544 },
      { name: "Turret base", assetFile: "32bd54fe812d25569493901d842e436d.svg", rotationCenterX: 50.14535000000001, rotationCenterY: 50.14535000000001 },
      { name: "Turret gage1", assetFile: "27083653bd1e28cc6f0d1fd7eccad099.svg", rotationCenterX: 45.39535000000001, rotationCenterY: 5.684341886080802e-14 },
      { name: "Turret gage2", assetFile: "6fa39dd95b241fa595b44dfb19407f4f.svg", rotationCenterX: 45.39535000000001, rotationCenterY: 0 },
      { name: "Turret1", assetFile: "1a49a28b251fedc3fedb5d2a96957982.svg", rotationCenterX: 35.49726000000001, rotationCenterY: 35.447810000000004 },
      { name: "Turret2", assetFile: "46b1f9534b5d074fd25088210e9215e9.svg", rotationCenterX: 35.90841499999999, rotationCenterY: 35.447810000000004 },
      { name: "Dart", assetFile: "11339ec0876c003658a0325d7594d2ba.svg", rotationCenterX: 24.92857142857187, rotationCenterY: 24.92857035714283 },
      { name: "Ice", assetFile: "d7e6780df1023c3834a2909102cf3b92.svg", rotationCenterX: 24.92857142857187, rotationCenterY: 24.928570357142803 },
      { name: "Poison", assetFile: "2a67eacd6392cb75ff3429cf0c80e246.svg", rotationCenterX: 24.92857142857187, rotationCenterY: 24.928570357142775 },
      { name: "Warp2", assetFile: "b42ba182bfc9bbe16ca746e2bb478a2f.svg", rotationCenterX: 39.802695, rotationCenterY: 39.802695 },
      { name: "Guy", assetFile: "d2c8143bf31cf81c9f1a037685644fe6.svg", rotationCenterX: 15.5, rotationCenterY: 32.499979999999994 },
      { name: "Schedule1", assetFile: "b88cc0b2b0e6fada91f001292e9c194c.svg", rotationCenterX: 15.056350515339489, rotationCenterY: 48.25 },
      { name: "Schedule2", assetFile: "b8b7fd93fb583b8cadd9f92079268897.svg", rotationCenterX: 15.056351030678968, rotationCenterY: 48.25 },
      { name: "Schedule3", assetFile: "43efa79c24bfcc1f23fca23261b88d1c.svg", rotationCenterX: 15.056351546018448, rotationCenterY: 48.25 },
      { name: "Display buff", assetFile: "d62f04295df68af94863df4f0a10d71a.svg", rotationCenterX: 12.662959999999998, rotationCenterY: 10.74190249999998 },
      { name: "Center lock on", assetFile: "cf8e00ff2f74d8400c78c93a83ccbf5c.svg", rotationCenterX: 13.142857142857167, rotationCenterY: 13.142847142857107 },
      { name: "Center lock on0", assetFile: "d9bcdbf24a3ea2a5ad2cf80f27b6c351.svg", rotationCenterX: 13.142857142857167, rotationCenterY: 13.142847142857079 },
      { name: "Center lock on1", assetFile: "b0aed56a058943a471b61cb841f8b539.svg", rotationCenterX: 13.142857142857167, rotationCenterY: 13.142847142857022 },
      { name: "Center lock on2", assetFile: "fc82566bc42d0fd7ff8447e8998a2e67.svg", rotationCenterX: 13.142857142857167, rotationCenterY: 13.142847142857022 },
      { name: "Center lock on3", assetFile: "d78ea17b002a01adb37e8d3b4d2aa134.svg", rotationCenterX: 13.142857142857167, rotationCenterY: 13.142847142856994 },
      { name: "Side lock on", assetFile: "aa295931ad8689ed818e88bce3e08f46.svg", rotationCenterX: 13.142824999999988, rotationCenterY: 13.142844999999966 },
      { name: "Buff", assetFile: "198ab0db286119d961622e76bed9ceb3.svg", rotationCenterX: -19.875, rotationCenterY: 7.375 },
      { name: "Debuff", assetFile: "eec5a5581a43c16dd89980314a5ec351.svg", rotationCenterX: -19.875, rotationCenterY: 7.375000000000085 },
      { name: "Cat body", assetFile: "e7a524bfce1d1a3cf5c86ce8ddc2e3ee.svg", rotationCenterX: 15.5, rotationCenterY: 21.416656507539926 },
      { name: "Cat body+", assetFile: "1a63604779ee2a658a51132b67f7b415.svg", rotationCenterX: 23.753104854224915, rotationCenterY: 26.1824504165605 },
      { name: "Cat hand", assetFile: "be776874efda25cc2d7217e8a2e071c1.svg", rotationCenterX: 14.048053962371824, rotationCenterY: 14.048045323037002 },
      { name: "Cat Bot body", assetFile: "d8c2354e660ddbeb8e8ba7dcb2c3a883.svg", rotationCenterX: 16.8476, rotationCenterY: 23.278670000000005 },
      { name: "Cat Bot body+", assetFile: "56b644e727aa9cf438ca7d50811912e0.svg", rotationCenterX: 27.196439999999996, rotationCenterY: 23.278670000000005 },
      { name: "Cat Bot hand", assetFile: "a66e66ddc8d18205b35cd20ae2261cb2.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Golden Bot body", assetFile: "974e2b47a448cf6d77efa63b1747b131.svg", rotationCenterX: 16.8476, rotationCenterY: 23.278670000000005 },
      { name: "Golden Bot body+", assetFile: "1385b99b27ccff56037d29c712ccdf7c.svg", rotationCenterX: 19.528141561513763, rotationCenterY: 23.278670000000005 },
      { name: "Golden Bot hand", assetFile: "704eccab541ca4dcf819b23a6ae735cd.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Gobo body", assetFile: "316a71e969e9ebdd31181cf238eb347e.svg", rotationCenterX: 29.500048333333325, rotationCenterY: 21.41665499999999 },
      { name: "Gobo body+", assetFile: "20fe3ed201c45575a8a0f2b23f3ac9c1.svg", rotationCenterX: 29.500050000000073, rotationCenterY: 21.41664499999999 },
      { name: "Gobo hand", assetFile: "b1724cf5863a2ba6ff7d4d3e4777b933.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Spiky Gobo body", assetFile: "a082f8fa0754362dff5983510d9301ff.svg", rotationCenterX: 31.130789127082437, rotationCenterY: 22.2467887625848 },
      { name: "Spiky Gobo body+", assetFile: "712e657143d8c63e7763d61f0b59d646.svg", rotationCenterX: 32.367476742028344, rotationCenterY: 24.1217887625848 },
      { name: "Spiky Gobo hand", assetFile: "926b15fdf390cd429c9bbe93be5926b2.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Spiky Gobo hand+", assetFile: "a66adf82597b5609bba6c93f7e79c626.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Lava Gobo body", assetFile: "dd398efaf7c0d909ffa0d0bf1067ee2b.svg", rotationCenterX: 29.500049999999987, rotationCenterY: 21.514049999999997 },
      { name: "Lava Gobo body+", assetFile: "41706e8a6870aed971c5f2149f90652e.svg", rotationCenterX: 29.500049999999987, rotationCenterY: 21.51406 },
      { name: "Lava Gobo hand", assetFile: "20f523d0bb502e946b46dca36c8c93c7.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Lava Gobo hand+", assetFile: "9f729c4708dcc4c84123744eb510f425.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Giga body", assetFile: "c04866e0bbca61edd2db51d2b4f3ce4b.svg", rotationCenterX: 25.40328500000001, rotationCenterY: 21.456050000000005 },
      { name: "Giga body+", assetFile: "b5f992f8b0f6483b7ae83e93f30219eb.svg", rotationCenterX: 25.403275000000008, rotationCenterY: 21.456050000000005 },
      { name: "Giga hand", assetFile: "01c8d646d1b6c7a1803c968e0aff7775.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Ninja Giga body", assetFile: "7a2ec7ccf3d11a44d04f6c305ca7514a.svg", rotationCenterX: 29.5, rotationCenterY: 25.216340000000002 },
      { name: "Ninja Giga body+", assetFile: "79a329ce6b6c43a5f38c9d3e565191a1.svg", rotationCenterX: 29.5, rotationCenterY: 25.216340000000002 },
      { name: "Ninja Giga hand", assetFile: "6941c06037f3de3f2985c64f7b30c112.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Ninja Giga hand+", assetFile: "e271e408e6702735973d9ad7e908a4c0.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Lightning Giga body", assetFile: "b4e820148c643d36a0f1b49e2c7a9fcc.svg", rotationCenterX: 25.40321, rotationCenterY: 22.482920000000007 },
      { name: "Lightning Giga body+", assetFile: "39168f741874ff1dfc66fe2358b2a9b7.svg", rotationCenterX: 25.40321, rotationCenterY: 22.482920000000007 },
      { name: "Lightning Giga hand", assetFile: "7257bf5a6cf45af4f46702bad59efab1.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Lightning Giga hand+", assetFile: "1a821508121a745ad8541f1dc21482f6.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Nano body", assetFile: "54a379fd126c16756a0d28884337c666.svg", rotationCenterX: 17.894342376136734, rotationCenterY: 21.41664499999999 },
      { name: "Nano body+", assetFile: "9a19f0b24f9f56aeeb925bcf61ea85e7.svg", rotationCenterX: 17.8943463476011, rotationCenterY: 21.41664499999999 },
      { name: "Nano hand", assetFile: "a8794611f3c41d0bcec6e6d194fc86c7.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Dark Nano body", assetFile: "48eeedde4d6192b4834971b61a614667.svg", rotationCenterX: 20.43356, rotationCenterY: 21.59044 },
      { name: "Dark Nano body+", assetFile: "1978a56e93f0ee4ea9bab40eb58db9ce.svg", rotationCenterX: 20.43356, rotationCenterY: 21.59044 },
      { name: "Dark Nano hand", assetFile: "a8794611f3c41d0bcec6e6d194fc86c7.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Combat Nano body", assetFile: "e994f07a73b5545ef9644f83791f2de4.svg", rotationCenterX: 20.11956357142836, rotationCenterY: 21.616664999999983 },
      { name: "Combat Nano body+", assetFile: "0157e10a0a8182d03574bc3e4eaf6b3c.svg", rotationCenterX: 20.119544999999988, rotationCenterY: 21.865920008429953 },
      { name: "Combat Nano hand", assetFile: "3595eaa1f7dd0448436b975c5c9855b9.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000018 },
      { name: "Pico body", assetFile: "b0f2adf1303d12bc121c701dd5edb213.svg", rotationCenterX: 21.616404108830835, rotationCenterY: 24.33333166666668 },
      { name: "Pico body+", assetFile: "d094871652cadc220dd3ba411c6f960c.svg", rotationCenterX: 21.616411163246255, rotationCenterY: 24.33333166666668 },
      { name: "Pico hand", assetFile: "0ea4a6bc7a1dcf3e74c96f1a979c307e.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Cyborg Pico body", assetFile: "2ffd5a54596a4cd351a489643530c0c0.svg", rotationCenterX: 23.199990000000014, rotationCenterY: 24.33332999999999 },
      { name: "Cyborg Pico body+", assetFile: "de0d4611d3754f1af73f415fdd5aa928.svg", rotationCenterX: 29.39999000000003, rotationCenterY: 24.33332999999999 },
      { name: "Cyborg Pico hand", assetFile: "cd52297dead786c9a48dc78cbbb729f1.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Shield Pico body", assetFile: "9820ac730236b37f087d1aeae084407d.svg", rotationCenterX: 21.67183547246728, rotationCenterY: 26.061566430150094 },
      { name: "Shield Pico body+", assetFile: "3c1db1e0a8229642ef367bf617fff787.svg", rotationCenterX: 21.64153205441545, rotationCenterY: 26.061558215075024 },
      { name: "Shield Pico hand", assetFile: "2db72cea881cab37aaa593cb974ea6b1.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Shield Pico hand+", assetFile: "72406f200ec45d7deca02579cfc6bc79.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000018 },
      { name: "Military Pico body", assetFile: "888ad7c5e55b53ebbf457507ca90aed5.svg", rotationCenterX: 21.593917054415414, rotationCenterY: 24.33332999999999 },
      { name: "Military Pico body+", assetFile: "7adf75f872747d3e05b6e34306eccce5.svg", rotationCenterX: 21.593907054415467, rotationCenterY: 24.33332999999999 },
      { name: "Military Pico hand", assetFile: "aae6fa9d3de297a505c21540d0f26a2b.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000046 },
      { name: "Tera body", assetFile: "2d13fb1c785e7a9b2cf6180c3b4bd6c8.svg", rotationCenterX: 25.646189487559894, rotationCenterY: 21.866343233582256 },
      { name: "Tera body+", assetFile: "cde85a61a71dc855288ed780897bb85d.svg", rotationCenterX: 25.099999999999994, rotationCenterY: 26.916664999999995 },
      { name: "Tera hand", assetFile: "3708a09e8e052d1f572d4f17418af89a.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000018 },
      { name: "Bio Tera body", assetFile: "0d91f4f4b9defdb5775563704f28ff52.svg", rotationCenterX: 25.646189829186596, rotationCenterY: 21.866347744527445 },
      { name: "Bio Tera body+", assetFile: "3356117e02f2139d0c00f67a30382053.svg", rotationCenterX: 27.60650000000001, rotationCenterY: 21.866347744527445 },
      { name: "Bio Tera hand", assetFile: "f1c87021e87bef0fcbee54919ce7d6f2.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Sacred Tera body", assetFile: "a641d50aaffe82f14ba31b4541cc4aef.svg", rotationCenterX: 28.152479999999855, rotationCenterY: 25.352480000000014 },
      { name: "Sacred Tera body+", assetFile: "a6adf7990a62332c547aa386ad655c5c.svg", rotationCenterX: 28.582864999999998, rotationCenterY: 25.352480000000014 },
      { name: "Sacred Tera hand", assetFile: "b513cfd8b0e90993754a16ff32dea71a.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.04804999999999 },
      { name: "Pumpkin body", assetFile: "7b1f0d45e31db659d97f6b126a51b5e2.svg", rotationCenterX: 52.62178, rotationCenterY: 52.62178 },
      { name: "Pumpkin body+", assetFile: "61cc6cbdea7b71919facf731e16be07f.svg", rotationCenterX: 52.62178, rotationCenterY: 52.62178 },
      { name: "Pumpkin hand", assetFile: "acabd48b760784b733973b11e76b9b91.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000046 },
      { name: "Snowman body", assetFile: "eab2143a39d2105b574926da74646f88.svg", rotationCenterX: 25.47204399551262, rotationCenterY: 21.41664499999999 },
      { name: "Snowman body+", assetFile: "80430d46f0119e84f2828d2d4e66ada6.svg", rotationCenterX: 25.47205500000001, rotationCenterY: 21.41664499999999 },
      { name: "Snowman hand", assetFile: "c0067b528f41655987f9bce5a8f1d7cb.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000018 },
      { name: "April Cat body", assetFile: "c0411e1b1dfbef2a353776eaa6e99868.svg", rotationCenterX: 15.5, rotationCenterY: 21.41664499999999 },
      { name: "April Cat body+", assetFile: "743af432fed72f4061c57896ee386529.svg", rotationCenterX: 23.547771943750092, rotationCenterY: 21.55949000000001 },
      { name: "April Cat hand", assetFile: "be776874efda25cc2d7217e8a2e071c1.svg", rotationCenterX: 14.048055000000005, rotationCenterY: 14.048045000000002 },
      { name: "The Player body", assetFile: "eff2c3546dffaad1d453411637e294c9.svg", rotationCenterX: 17.07504, rotationCenterY: 17.07504 },
      { name: "The Player body+", assetFile: "60c599570ca1a5de8b6cbd61d3e08236.svg", rotationCenterX: 17.07504, rotationCenterY: 17.07504 },
      { name: "Shield Cannon body", assetFile: "cc90dc5a4c309b49e74fcc93ba15e186.svg", rotationCenterX: 36.00000000000003, rotationCenterY: 33.161287741935524 },
      { name: "Shield Cannon", assetFile: "c554138f7c6218fe286ff7cf6e90c25e.svg", rotationCenterX: 25.038320140584148, rotationCenterY: 30.448049999999995 },
      { name: "Tank body", assetFile: "b8029a5181d26ae10810bb336c5bdcc7.svg", rotationCenterX: 48.82369, rotationCenterY: 18.8709199999999 },
      { name: "Tank hand1", assetFile: "e658ad6a3f74427aeb82a8ebe8a3f300.svg", rotationCenterX: -23.12104999999997, rotationCenterY: 4.774540000000002 },
      { name: "Tank hand2", assetFile: "2d03fa9d4e990afbaf9507b63c5563cb.svg", rotationCenterX: 49.10944989061616, rotationCenterY: 21.850102838352853 },
      { name: "Alien body", assetFile: "47997d9aaf602e5c0bd22ff715c10171.svg", rotationCenterX: 16.8476, rotationCenterY: 23.278670000000005 },
      { name: "Alien hand", assetFile: "cd52297dead786c9a48dc78cbbb729f1.svg", rotationCenterX: 14.04804999999999, rotationCenterY: 14.048050000000018 },
      { name: "^平和", assetFile: "8f301cc9c9f0e6a0883083eaabd51460.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^スタートダッシュ", assetFile: "c3c765a64a68368085e23d2148e494bb.svg", rotationCenterX: 11.374865, rotationCenterY: 11.375 },
      { name: "^モバイル", assetFile: "92a030c8dd96279a9d90d6d7d6c32f70.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ショップ", assetFile: "398eb2953caa60181b9c3c646d789493.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^ジェムエネルギー", assetFile: "f04e55a9bc619daf4b780cca65a044ae.svg", rotationCenterX: 11.374934999999994, rotationCenterY: 11.375 },
      { name: "^怒り", assetFile: "f6938396ca5914a6bb3947404989b90e.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^落石注意", assetFile: "fdbd559ab2f2d8dd2a0f2110b3335de2.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^ダッシュ", assetFile: "15326019cf96c5f2c38542a3bb91030f.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^アサシン", assetFile: "b0d2e702faf4d53bed543fde0dfa1854.svg", rotationCenterX: 11.375004999999987, rotationCenterY: 11.375 },
      { name: "^急速充電", assetFile: "b93cfaa3b6d3072aed1ac324b0fcdb01.svg", rotationCenterX: 11.3749966129744, rotationCenterY: 11.375001019037029 },
      { name: "^雷の塔", assetFile: "6fa486ba680fa5f7beb452b61fd51619.svg", rotationCenterX: 11.3749966129744, rotationCenterY: 11.375001019037029 },
      { name: "^弾薬箱", assetFile: "416923e314b4952ad8eaf1721a9540c8.svg", rotationCenterX: 11.37498500000001, rotationCenterY: 11.375 },
      { name: "^オーバークロック", assetFile: "28cfbc9e0b2196b30ce1c88cfbacb822.svg", rotationCenterX: 11.374995000000013, rotationCenterY: 11.375 },
      { name: "^メイジジェム", assetFile: "aff62c1b52e9f530c488d36dae936b47.svg", rotationCenterX: 11.374975000000006, rotationCenterY: 11.375 },
      { name: "^力の塗り薬2", assetFile: "1cfc7d38fc721f70b6003713f8e59e19.svg", rotationCenterX: 11.374965000000003, rotationCenterY: 11.375 },
      { name: "^お守り", assetFile: "8f1e42ca0124a0b58ad6b4cda1947ca2.svg", rotationCenterX: 11.374965000000003, rotationCenterY: 11.375 },
      { name: "^ブースト", assetFile: "f70ec56c727431927cf2f5bbdbb92bc9.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ライトニングダッシュ", assetFile: "0626d3f7fe2038cd12c2650eafdd2226.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^護身", assetFile: "1caca76ab191a34a149bafdc316f5f6f.svg", rotationCenterX: 11.374955, rotationCenterY: 11.375 },
      { name: "^護身+", assetFile: "509dc67a0c4fe365d3b7df187ad497f0.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^シェアバリア", assetFile: "3c6233fb222557ccdfd0125386898605.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^スーパーバリア", assetFile: "a3dd44228d99fee31d3a9e86939a26bb.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^耐爆", assetFile: "33a17696e80531d761428ce15fdc9604.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^耐弾", assetFile: "baae4b32ef3ad82b91289284c1512032.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^シールド3", assetFile: "a0bef0d20d0e2ed11f94081b4de3c930.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^シールド2", assetFile: "7159daec7e4d25fa00525998820809ff.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^シールド1", assetFile: "428bfbf9ff6624168cd8185c4579fbd9.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^ソード3", assetFile: "e8204f5c9711505077ab4bb0ccf299a9.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^ソード2", assetFile: "8b0f6f55f0e2cd3392ed85c87baa9367.svg", rotationCenterX: 11.37492499999999, rotationCenterY: 11.375 },
      { name: "^ソード1", assetFile: "3fab5061df024bb73ea1e6350ce81da3.svg", rotationCenterX: 11.37492499999999, rotationCenterY: 11.375 },
      { name: "^トーテムの加護", assetFile: "eeb35d1f59d40690ae606f7974121030.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^魔改造", assetFile: "2973cf6fff09bc9954b1b11a56504b62.svg", rotationCenterX: 11.374945000000025, rotationCenterY: 11.375 },
      { name: "^リジェネ", assetFile: "a302de44eb0e8f7931ef4f40b78c41c1.svg", rotationCenterX: 11.374934999999994, rotationCenterY: 11.375 },
      { name: "^再生", assetFile: "913c1fba9b25a287de0fdb64283d8163.svg", rotationCenterX: 11.37492499999999, rotationCenterY: 11.375 },
      { name: "^羽衣の加護", assetFile: "c085336e250c13a547dec45e70af26db.svg", rotationCenterX: 11.374914999999987, rotationCenterY: 11.375 },
      { name: "^攻撃力アップ", assetFile: "c2410d3f4673a7c6cba48dd1c0826a44.svg", rotationCenterX: 11.37492499999999, rotationCenterY: 11.375 },
      { name: "^力の祭壇", assetFile: "7949300b7b51c1765fd91ca08f3bbee5.svg", rotationCenterX: 11.374914999999987, rotationCenterY: 11.375 },
      { name: "^知覚上昇", assetFile: "22ce4047f483654d1e2d9943e5e6a562.svg", rotationCenterX: 11.374905000000012, rotationCenterY: 11.375 },
      { name: "^灯台", assetFile: "64cbf5c42132d086a8e53da89a2c8fca.svg", rotationCenterX: 11.374905000000012, rotationCenterY: 11.375 },
      { name: "^爆破の塔", assetFile: "01d183c704e4f2f5ef73100fd2b617da.svg", rotationCenterX: 11.37489500000001, rotationCenterY: 11.375 },
      { name: "^トリート", assetFile: "2a1a51e68c0a37f939edbd9bf215f779.svg", rotationCenterX: 11.37489499999998, rotationCenterY: 11.375 },
      { name: "^マップ開発", assetFile: "649efbad5917b71d335af06583205f15.svg", rotationCenterX: 11.37489499999998, rotationCenterY: 11.375 },
      { name: "^クリスマス1", assetFile: "8d6bc2aab68f7232c7c1e56f2ab0b104.svg", rotationCenterX: 11.37489499999998, rotationCenterY: 11.375 },
      { name: "^クリスマス2", assetFile: "0e6378de85339efb89610392d1438978.svg", rotationCenterX: 11.37489500000001, rotationCenterY: 11.375 },
      { name: "^クリスマス3", assetFile: "ffa75ab54f948b67f2ce012df4604733.svg", rotationCenterX: 11.374885000000006, rotationCenterY: 11.375 },
      { name: "^クリスマス4", assetFile: "95d11d86cb3b419208975e86f7dec4cb.svg", rotationCenterX: 11.37483499999999, rotationCenterY: 11.375 },
      { name: "^クリスマス5", assetFile: "5507c6c7b73fc058ae2247b8920bad74.svg", rotationCenterX: 11.374855000000025, rotationCenterY: 11.375 },
      { name: "^クリスマス6", assetFile: "504bdc55afed845bab180b202bb30a75.svg", rotationCenterX: 11.374855000000025, rotationCenterY: 11.375 },
      { name: "^クリスマス7", assetFile: "6d26b4494a94503a9440877bef3f7c90.svg", rotationCenterX: 11.374855000000025, rotationCenterY: 11.375 },
      { name: "^クリスマス8", assetFile: "ff6e5c0ea30fd3e0ce4e7c68db9233da.svg", rotationCenterX: 11.374855000000025, rotationCenterY: 11.375 },
      { name: "^クリスマス9", assetFile: "2cf347caf1f34cd5f3701b13063702ca.svg", rotationCenterX: 11.374855000000025, rotationCenterY: 11.375 },
      { name: "^アイスブーツ", assetFile: "974115deb1f463db2443b7d02d6b1eb2.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^オーバーヒート", assetFile: "d2ce12f99760e15611fd02a0d447442f.svg", rotationCenterX: 11.374955, rotationCenterY: 11.375 },
      { name: "^リジェネカース", assetFile: "55deb46396b4783db1ebde7b2f2becf6.svg", rotationCenterX: 11.374944999999997, rotationCenterY: 11.375 },
      { name: "^毒", assetFile: "1337a16b5d8a73c30d4f26fca3c878d1.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^貫通", assetFile: "1e7d4a79c10db107ba8fa02cc024748f.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^テラ毒", assetFile: "71254012c0e6ff2abc3c13143cbabc8d.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^ポイズンチャクラム", assetFile: "7343fbffca6cf2f00c26116f663e6e09.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^ダークデバフ", assetFile: "55f8da27587a18edf4ffec7536521572.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^呪詛", assetFile: "27ac94e400b753cb3ea1fba2df2a15a5.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^BP-080", assetFile: "f3bfa7ae5eee5876a50ccba9f453a452.svg", rotationCenterX: 11.375, rotationCenterY: 11.375000000000057 },
      { name: "^火傷", assetFile: "548caac534b57949fa5e870bdc376257.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^負傷", assetFile: "b27de212d7f06dcad6db0a8b1f7beb21.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ネット", assetFile: "c66f09b8f276a684ba7b2768e3909cd2.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^鈍化", assetFile: "9d30c03344a1b9bd07063d6429a70b4c.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^凍傷", assetFile: "6c0ca66f3d59eba77adaa887fa6a62d3.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^疲労", assetFile: "0ad660de26245740b24cdaf31d9704aa.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^回復中", assetFile: "08a793601a031e3a7a9b837de24739b5.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^結束の代償", assetFile: "317caf0f3b97c5b6cabb393200cccc43.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^結束の代償+", assetFile: "82885b656f2115aa7240ef1b30f2d653.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^負のジェムエネルギー", assetFile: "b185a80b9e59dde2e3565218065c9fb2.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^めまい", assetFile: "658f3242ca2a16e417c8a70944df7cc8.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^視野ダウン", assetFile: "1f57baed0416050259df4a012d5f7bd8.svg", rotationCenterX: 11.374904999999984, rotationCenterY: 11.375 },
      { name: "^熱中症", assetFile: "ef8632d0dd9140ca24dcc32f5d23c002.svg", rotationCenterX: 11.37489500000001, rotationCenterY: 11.375 },
      { name: "^粉雪", assetFile: "cc31c9a47bd1f2055f6f391bf5cf358e.svg", rotationCenterX: 11.37489499999998, rotationCenterY: 11.375 },
      { name: "^スノードーム", assetFile: "d7f8f6a28e9561e069776124eebcec4a.svg", rotationCenterX: 11.37489499999998, rotationCenterY: 11.375 },
      { name: "^JJ-100", assetFile: "df6388e5d0c05ce81ab03ca809762ca9.svg", rotationCenterX: 11.37489500000001, rotationCenterY: 11.375 },
      { name: "^防御力減少", assetFile: "8b578fe32feeed356091e10bdcfd6b55.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^耐爆減少", assetFile: "ee23effeced2917cb29bda210497387e.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^力の塗り薬1", assetFile: "6725e5583f25c72a560216551d343988.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "Chat menu1", assetFile: "1210adc4aba449999be7fe49467331a1.svg", rotationCenterX: 0.428001472234115, rotationCenterY: -13.37156108108519 },
      { name: "Chat menu2", assetFile: "68441477639aabec4d396e41748b27fc.svg", rotationCenterX: 0.5452844167023443, rotationCenterY: -13.37156108108519 },
      { name: "Chat 呼びかけ1", assetFile: "4f905054987a1d4633dacb5f1dd9e2ef.svg", rotationCenterX: 0.42800999999985834, rotationCenterY: -13.371557162170404 },
      { name: "Chat 呼びかけ2", assetFile: "2848a2055f2db06a90b9ceead960b133.svg", rotationCenterX: 0.44713487852743583, rotationCenterY: -13.371556182441708 },
      { name: "Chat 返事1", assetFile: "261c6e41fe31b7e7e4ef55237cb01e50.svg", rotationCenterX: 0.42800499999987096, rotationCenterY: -13.3715581418991 },
      { name: "Chat 返事2", assetFile: "ec420f0714503c977f47084a5cd15bd8.svg", rotationCenterX: 0.7100908889363495, rotationCenterY: -13.3715581418991 },
      { name: "Chat チーム1", assetFile: "6fc43061d6febfa6a3b43f96350f7426.svg", rotationCenterX: 0.37443857142855563, rotationCenterY: -16.81389112739015 },
      { name: "Chat チーム2", assetFile: "746aa2616f2b7cc3cb33b4e15cc8b05d.svg", rotationCenterX: 0.42800147223394447, rotationCenterY: -13.371563243255594 },
      { name: "Chat エモート1", assetFile: "1c512cc5fde1c15bbd6c432ff141972c.svg", rotationCenterX: 0.3977866666666898, rotationCenterY: -15.722587625516269 },
      { name: "Chat エモート2", assetFile: "8da8ab3ca198d7cd1bb4e67d98c8d3d5.svg", rotationCenterX: 0.4280014722339729, rotationCenterY: -13.371555202713012 },
      { name: "Chat こんにちは", assetFile: "4a7728db63171067e625cb558c0d7d1c.svg", rotationCenterX: 38.27140499999999, rotationCenterY: 11.981410979728679 },
      { name: "Chat 装備いいね", assetFile: "160b3b9ac982b7e7dda8c29b009aa96e.svg", rotationCenterX: 38.27140499999999, rotationCenterY: 11.981410979728679 },
      { name: "Chat こっちにきて", assetFile: "3eb5d76eac25077fd3d732130b6d7b2f.svg", rotationCenterX: 37.85387, rotationCenterY: 9.883770459136997 },
      { name: "Chat ちょっと待って", assetFile: "a35c5fbd8add29ca293f09e9354a177a.svg", rotationCenterX: 37.446060000000045, rotationCenterY: 8.38550677963255 },
      { name: "Chat 抜けます", assetFile: "a679ed916e28c6a6951cb3be3ddac956.svg", rotationCenterX: 30.655204999999995, rotationCenterY: 11.981410979728707 },
      { name: "Chat 一旦戻ります", assetFile: "2f376681d5e9bdfee97f5ae234516f5a.svg", rotationCenterX: 37.85387, rotationCenterY: 9.88377522956847 },
      { name: "Chat はい", assetFile: "555144be2e05fa5d000ecebc0375c10a.svg", rotationCenterX: 15.422800000000024, rotationCenterY: 11.981411959457404 },
      { name: "Chat いいえ", assetFile: "5e7c54df90ec0d746bd3723860b39954.svg", rotationCenterX: 23.039005000000003, rotationCenterY: 11.981410979728707 },
      { name: "Chat ありがとう！", assetFile: "7fdda6e7223940afe3d3b728629be982.svg", rotationCenterX: 38.105715000000004, rotationCenterY: 9.949532822456376 },
      { name: "Chat ごめんなさい", assetFile: "4866bbd9307b69d0450a89068f1931a0.svg", rotationCenterX: 37.603229999999996, rotationCenterY: 9.818332266311643 },
      { name: "Chat 間違えました", assetFile: "c119773123566f46d1d66e6b6b97e7fb.svg", rotationCenterX: 37.85387, rotationCenterY: 9.8837752295685 },
      { name: "Chat チームを組もう", assetFile: "3c29343668e97eaa7444449346693471.svg", rotationCenterX: 38.450639999999964, rotationCenterY: 8.610468225479138 },
      { name: "Chat チームに入れて", assetFile: "ad5c2fce8a35f8074e3a4db702a8da4d.svg", rotationCenterX: 37.94905, rotationCenterY: 8.498142668914795 },
      { name: "Chat パーティーしよう", assetFile: "17a2c3926c9de07dd480886be029f7b4.svg", rotationCenterX: 37.97219443872572, rotationCenterY: 7.4095278110503955 },
      { name: "Chat チーム抜けます", assetFile: "d3b04af3c7d66b760409cf937174d44c.svg", rotationCenterX: 37.697554999999994, rotationCenterY: 8.441827630500796 },
      { name: "Chat ここを守ろう", assetFile: "31107ab19f243e1fc4cfcb256191c8ce.svg", rotationCenterX: 38.356359999999995, rotationCenterY: 10.014970785713189 },
      { name: "Chat 編成真似して", assetFile: "6e0fa2bdab20b163d83e880d1783806c.svg", rotationCenterX: 38.35635500000001, rotationCenterY: 10.014966571426385 },
      { name: "Chat ガントリック", assetFile: "9a621d251dc5967401348b905c94bada.svg", rotationCenterX: 42.83614, rotationCenterY: 10.080418748970033 },
      { name: "Chat エンジョイ！", assetFile: "2cb7f54a35ace9d2a31a800e3dfea38b.svg", rotationCenterX: 42.00051704132082, rotationCenterY: 9.88377522956847 },
      { name: "Chat ワイパー", assetFile: "2ae34fc7acdaaa8f52041d5fd23f2873.svg", rotationCenterX: 35.68189583786008, rotationCenterY: 11.981410979728707 },
      { name: "Chat プロペラ", assetFile: "53a14e6904165b5c98ed40f8c0b83750.svg", rotationCenterX: 35.68189583786008, rotationCenterY: 11.981410979728707 },
      { name: "Chat 拍手！", assetFile: "265c46f90b34aff0364333f20efeb4c3.svg", rotationCenterX: 28.06569583786012, rotationCenterY: 11.981410979728679 },
      { name: "TACT-AIM record", assetFile: "77ee833bad5c4fb16d42e73b238b32af.svg", rotationCenterX: 46.758890703032506, rotationCenterY: 46.739790703032554 },
      { name: "Calamity record", assetFile: "4fc6f6e2bd33ddf287482be62c0d1034.svg", rotationCenterX: 46.62514915714661, rotationCenterY: 46.62515035151628 },
      { name: "Nightmare record", assetFile: "cef06167429eb3108bbf23762d6f283c.svg", rotationCenterX: 46.758888165371104, rotationCenterY: 46.73979123489792 },
      { name: "TACT-AIM banner", assetFile: "49d1461975ee3cf7e2331480d949d04b.svg", rotationCenterX: 264.308485, rotationCenterY: 327.92708 },
      { name: "Calamity banner", assetFile: "d5e4ed17889715d505942721faea1261.svg", rotationCenterX: 264.308475, rotationCenterY: 327.92708 },
      { name: "Nightmare banner", assetFile: "647159cbbdc5b6711dd6578b66c5c9da.svg", rotationCenterX: 235, rotationCenterY: 75.25 },
      { name: "Status frame", assetFile: "67c11d97ffb36baca1c35090cec1d5be.svg", rotationCenterX: 64.84999999999997, rotationCenterY: 85.50713999999995 },
      { name: "Status background", assetFile: "6a3335af81ef0cec1196ad7a7f23d07a.svg", rotationCenterX: 61.94247999999999, rotationCenterY: 85.17077499999999 },
      { name: "Character info1", assetFile: "549e0f01441594f2ca92d7108db612e2.svg", rotationCenterX: 242.0167916806891, rotationCenterY: 180.85415 },
      { name: "Character info2", assetFile: "312ac93c1d71f79aa756509b04b743cb.svg", rotationCenterX: 252.70599365234375, rotationCenterY: 180.85415 },
      { name: "Character info3", assetFile: "27dee1260ae8cf3f5b7a96f2e0e37e8b.svg", rotationCenterX: 242.01679356834373, rotationCenterY: 180.85415 },
      { name: "Character info4", assetFile: "6fdb2dd3b1471e29c08cb45236417749.svg", rotationCenterX: 242.01679852634376, rotationCenterY: 180.85415 },
      { name: "Character info5", assetFile: "8892d15cef94223ca588ef3ddd97de09.svg", rotationCenterX: 241.0041841004184, rotationCenterY: 180.85415 },
      { name: "Character info6", assetFile: "7b2ab45db961f4b265c6fdb08418b8fa.svg", rotationCenterX: 241.0041891213184, rotationCenterY: 180.85415 },
      { name: "Character info7", assetFile: "3bb911fa6000ada27825d19ccf6a252d.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "Character info8", assetFile: "678991edce873538539497759ac8d0b3.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "Character info9", assetFile: "4c5e6da0f85aff105df87500f183bfd5.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "Character info10", assetFile: "8fa39ed5f277d1727ad59c320432beb2.svg", rotationCenterX: 241.0041891631184, rotationCenterY: 180.85415 },
      { name: "Character info11", assetFile: "95a101fe851a2b5d599fceee14564d96.svg", rotationCenterX: 241.00418920491842, rotationCenterY: 180.85415 },
      { name: "Character info12", assetFile: "90d22f33fe59e75a9db2765e77f80eb2.svg", rotationCenterX: 241.00418933031844, rotationCenterY: 180.85415 },
      { name: "キャラUI説明1", assetFile: "fd08eff337d02477ad3c4060c60fe9af.svg", rotationCenterX: 242.0167915966891, rotationCenterY: 180.85415 },
      { name: "キャラUI説明2", assetFile: "c7f86a6d54e0f5e8df59136cb782d48f.svg", rotationCenterX: 252.70599365234375, rotationCenterY: 180.85415 },
      { name: "キャラUI説明3", assetFile: "0e2a9820c95a478b10bbd070ec5f8e9e.svg", rotationCenterX: 242.01679852634376, rotationCenterY: 180.85415 },
      { name: "キャラUI説明4", assetFile: "451f42137e43fc163f8cbd1315cdbb08.svg", rotationCenterX: 242.01679852634376, rotationCenterY: 180.85415 },
      { name: "キャラUI説明5", assetFile: "0d11e55acb449d621cf4f6508f71534e.svg", rotationCenterX: 241.0041891213184, rotationCenterY: 180.85415 },
      { name: "キャラUI説明6", assetFile: "0c2840f06ca778b6dc0e87309c48b74b.svg", rotationCenterX: 241.0041891631184, rotationCenterY: 180.85415 },
      { name: "キャラUI説明7", assetFile: "b49316d997f8b2c9993cbf8f68774ffd.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "キャラUI説明8", assetFile: "873a796b602689a3db1e4643a6147434.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "キャラUI説明9", assetFile: "103390421ec42b0d517756550cba500a.svg", rotationCenterX: 240, rotationCenterY: 180.85415 },
      { name: "キャラUI説明10", assetFile: "711fae0a1c60c36e168f8445f3547770.svg", rotationCenterX: 241.00418920491842, rotationCenterY: 180.85415 },
      { name: "キャラUI説明11", assetFile: "140d32688db02df354625c55c7a76654.svg", rotationCenterX: 241.00418924671843, rotationCenterY: 180.85415 },
      { name: "キャラUI説明12", assetFile: "1b61f88b916485c47d0927415415a2e8.svg", rotationCenterX: 241.00418937211845, rotationCenterY: 180.85415 },
      { name: "Weapon shop background", assetFile: "9025d7319873099ab949712d9dc4966c.svg", rotationCenterX: 235.26990641001484, rotationCenterY: 115.043945 },
      { name: "Sub weapon shop background", assetFile: "cd797925ed266b3fa9ea42ae944b9d0c.svg", rotationCenterX: 235.26990641001484, rotationCenterY: 115.043945 },
      { name: "Cursed shop background", assetFile: "35d719e1d8f8d128422543c45f2be3a4.svg", rotationCenterX: 235.26990782002966, rotationCenterY: 115.043945 },
      { name: "Tektite icon", assetFile: "8ee2dbb740d662c33d7b784f5f8acc1c.svg", rotationCenterX: 18.967230000000086, rotationCenterY: 22.050705153126756 },
      { name: "*怒り", assetFile: "73f48f99cc2f5f2b4e75fa87216a5661.svg", rotationCenterX: 56.25, rotationCenterY: -4.559853152313224 },
      { name: "*オーバークロック", assetFile: "86cf6a17f2cc1941d2bbc866ef1a11a3.svg", rotationCenterX: 54.68642, rotationCenterY: -4.55987271743777 },
      { name: "*狙撃ワープ", assetFile: "d0b5988fb5fa05ba5098cc001d4c9e36.svg", rotationCenterX: 56.25, rotationCenterY: -4.55986278320313 },
      { name: "*落石注意", assetFile: "60dec12ab7c482659a119136ba34c6ef.svg", rotationCenterX: 56.25, rotationCenterY: -4.559853152313224 },
      { name: "*トゲトゲブースト", assetFile: "9e2fffdb5d2690035d361194be05da2d.svg", rotationCenterX: 56.25, rotationCenterY: -4.559880869750998 },
      { name: "*スーパーバリア", assetFile: "b7d1f402849294ea6772a7d1c504f921.svg", rotationCenterX: 56.25, rotationCenterY: -4.559867717437726 },
      { name: "*煙玉", assetFile: "b383a6d5e78d563e6543c45e55cc7159.svg", rotationCenterX: 56.25, rotationCenterY: -4.559868152313243 },
      { name: "*マキビシショット", assetFile: "88d154ffa495b575d2c5fa9fba435ef9.svg", rotationCenterX: 56.25, rotationCenterY: -4.559875434875494 },
      { name: "*ライトニングダッシュ", assetFile: "8ff62a213a4ea38a22fb2a852fab72fe.svg", rotationCenterX: 56.25, rotationCenterY: -4.559875434875494 },
      { name: "*アサシン", assetFile: "22b0e549385a872bc58d6e7363589961.svg", rotationCenterX: 56.25, rotationCenterY: -4.559862717437738 },
      { name: "*魔改造", assetFile: "a16086df286919d9e6f2cca5eabc3775.svg", rotationCenterX: 56.25, rotationCenterY: -4.5598727832031045 },
      { name: "*近接カウンター", assetFile: "7478456997113c2a4ad2b1ad996e417f.svg", rotationCenterX: 56.25, rotationCenterY: -4.559875935516345 },
      { name: "*デストロイヤー", assetFile: "e6b42e233a13074cc54d0330490aa24d.svg", rotationCenterX: 56.25, rotationCenterY: -4.559879087829586 },
      { name: "*ヒーリングゾーン", assetFile: "b92cdf2ee43ddb08fc01c2b1fca23db4.svg", rotationCenterX: 56.25, rotationCenterY: -4.5598640220641755 },
      { name: "*神秘のトーテム", assetFile: "5352f3a0c18c3cdc5ba3a4b7fbec02be.svg", rotationCenterX: 56.25, rotationCenterY: -4.559867717437726 },
      { name: "*羽衣の加護", assetFile: "db03a1e01b8d34910f6b67347d3e4054.svg", rotationCenterX: 56.25, rotationCenterY: -4.559868587188703 },
      { name: "*破壊レーザー", assetFile: "dc131ae7f6d16fc20274cc5d574e8843.svg", rotationCenterX: 54.39168000000001, rotationCenterY: -4.559880434875538 },
      { name: "*死神の鎌", assetFile: "e989788b0b7f623ba922b50ca8bebcbb.svg", rotationCenterX: 56.25, rotationCenterY: -4.559877717437757 },
      { name: "*弾薬箱", assetFile: "b6b317636f286fa1b6cf5a2c7bbd39ff.svg", rotationCenterX: 56.25, rotationCenterY: -4.559880869750998 },
      { name: "*ハロウィンの魂", assetFile: "5bdb7465d35bb115d34ada6dad587f04.svg", rotationCenterX: 56.25, rotationCenterY: -4.559874022064207 },
      { name: "*スノードーム", assetFile: "ce0662741bc561888c57d80c9ba1a213.svg", rotationCenterX: 56.25, rotationCenterY: -4.559877609252965 },
      { name: "*ゴ棒", assetFile: "27d54f94207c229ff9d8a315d79297de.svg", rotationCenterX: 54.391650000000055, rotationCenterY: -4.559880761566205 },
      { name: "*KIPI", assetFile: "ddaaeb798a1810795f14a37328e1b85c.svg", rotationCenterX: 46.2528650000001, rotationCenterY: -4.559876196441678 },
      { name: "*Gun", assetFile: "c22646c328f13c6994e21e4484856c3b.svg", rotationCenterX: 224.969905, rotationCenterY: 106.5186030280639 },
      { name: "*ピストル", assetFile: "42cb4f460a70435acfec1c931cd6aca5.svg", rotationCenterX: 224.96991500000001, rotationCenterY: 106.51859988636016 },
      { name: "*サイレンサ付ピストル", assetFile: "c371cace8028a91546fba53f74b8660d.svg", rotationCenterX: 224.969905, rotationCenterY: 106.51859977272032 },
      { name: "*レーザーサイト付ピストル", assetFile: "551dd364acffc125e1fcac81b1f9c64f.svg", rotationCenterX: 224.96991, rotationCenterY: 106.23352177268981 },
      { name: "*ハンドガン", assetFile: "d6b52b262dae8adaa0ff7f720f1cc8a4.svg", rotationCenterX: 224.96991, rotationCenterY: 106.51859977272032 },
      { name: "*テラァシューター", assetFile: "49201e221a45c1a195c7d68bea8cdfc8.svg", rotationCenterX: 224.96991, rotationCenterY: 106.51859977272032 },
      { name: "*マシンガン", assetFile: "12b9944df7113877d4a01adc7217b5c2.svg", rotationCenterX: 224.969905, rotationCenterY: 106.51859988636016 },
      { name: "*リボルバー", assetFile: "0d0cbd4d8f4b87e36688cd08dc856cc2.svg", rotationCenterX: 224.96991, rotationCenterY: 106.51859988636016 },
      { name: "*早打ち銃", assetFile: "f1fb4648a78c39a30b0e477b1dc218f3.svg", rotationCenterX: 224.969905, rotationCenterY: 106.51859818176253 },
      { name: "*コンパクトサブマシンガン", assetFile: "6600151fa7e30c4ea5f6c923c1247044.svg", rotationCenterX: 224.96991, rotationCenterY: 106.51859977272032 },
      { name: "*ウージー", assetFile: "bc931aa5681f1d2364e18ca46ddf2e65.svg", rotationCenterX: 224.96991, rotationCenterY: 106.51859988636016 },
      { name: "*スイカSMG", assetFile: "da7875fb9c939626c25d9c306539300a.svg", rotationCenterX: 224.969905, rotationCenterY: 106.51859931816095 },
      { name: "*Rifle", assetFile: "4eb61976fa764842613a2b66f6b71a6f.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860454544064 },
      { name: "*アサルトライフル", assetFile: "95153de378865a2b84f65ee3e3cf8556.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860488636017 },
      { name: "*ヘビーアサルトライフル", assetFile: "cf40bd5b8795ffdb2a1265565fb13c79.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*CS-M", assetFile: "75bae1fcc2dcc55fdb42792fddb9c297.svg", rotationCenterX: 224.969885, rotationCenterY: 106.3685628408432 },
      { name: "*AK-47", assetFile: "6a599e74ab9974e5dd8fcf6f1e627a52.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859954544064 },
      { name: "*FA-MAS", assetFile: "4a0279227bfb83ba3c0f50d80ab17b56.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*ゼンマイ式ライフル", assetFile: "28ea4fef7fc2204c0aeb876816560636.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860165904998 },
      { name: "*コインガン", assetFile: "e7ec475dfee752197e82a9b58e978925.svg", rotationCenterX: 224.96989, rotationCenterY: 106.23352177268981 },
      { name: "*火縄銃", assetFile: "0774e0191621bcd534d865ca45dd3d66.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860165904998 },
      { name: "*セミオートライフル", assetFile: "56ee0ae9668c96399a938662e91f64fe.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*コンバットライフル", assetFile: "78f8f710a8c243bd08901fc81c129765.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860488636017 },
      { name: "*ヘキサスコープカスタム", assetFile: "5a891692d347fddbf7ef7fd75483ffda.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*エンジンライフル", assetFile: "434789e456cc9293a1448e91b0d3629a.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*ショットガン", assetFile: "0f98851d69559524acb739328f71bb7a.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*タクティカルショットガン", assetFile: "ac8d57e14adfcc96002a4fc25ccdedb2.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*ダブルバレルショットガン", assetFile: "52fde2c6a907c9b10433ff86ce334545.svg", rotationCenterX: 224.96989, rotationCenterY: 106.36855897724152 },
      { name: "*Sniper", assetFile: "f964127fd29708e46cec62bb53564ea4.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860477272032 },
      { name: "*スナイパーライフル", assetFile: "89a1d605d5829f7d2439bc64b1c8efd3.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*サイレンサ付スナイパーライフル", assetFile: "337c3eb4451711a50bb4ae7e79dcad35.svg", rotationCenterX: 224.96989, rotationCenterY: 106.23352177268981 },
      { name: "*レーザーサイト付スナイパーライフル", assetFile: "3cdde3a5982d94ea9bc7eebd295d1918.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*シャドウスナイパー", assetFile: "9d9062fdb18d104484dc7b1a62cd6e27.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*レーザーキャノン", assetFile: "ef3ef5bce0825a979aff8849ecfc916f.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*ショットスナイパー", assetFile: "ad3289e92d0fb4759e2ecd718ed9603f.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859965908048 },
      { name: "*銛スナイパー", assetFile: "ad2a8a170f1ddbf0f2a364d89753a574.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*Magic", assetFile: "a48eb8a2cfaaad9aa015a16da052622b.svg", rotationCenterX: 224.969895, rotationCenterY: 106.5186044318008 },
      { name: "*空の魔導書", assetFile: "a0d54afd88b2a856544803076f3a668a.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860409088127 },
      { name: "*炎の魔導書", assetFile: "4b684b6bcd80d5cc73087a03a6b7acf9.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860386360158 },
      { name: "*幻夢のハープ", assetFile: "a483b4a895fb98886257bed6018e07ff.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*マジックスティック", assetFile: "0ff56909ab24ee15b325d6f369c420a3.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860386360158 },
      { name: "*自然の奇跡", assetFile: "6c7f5f9aa698183cbbc5952f2a6baff9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*ラピッドレーザー", assetFile: "00f93bdcaa71ccfd4ef77479da1ba90c.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859477272032 },
      { name: "*水晶玉", assetFile: "0256cac14ca9a0b7e464993303069d9e.svg", rotationCenterX: 224.96989, rotationCenterY: 106.23352177268981 },
      { name: "*大地の杖", assetFile: "66dee7f240290bc795adc7082998c91b.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*魔法の水", assetFile: "860dc7d245f7677dae9efb54aaa8d5e9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*Launcher", assetFile: "22be75fa429551cef67ea937be8c6d34.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860306812269 },
      { name: "*ロケットランチャー", assetFile: "77fb9bb5f0c57b68a8f2d7216177df1a.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860488636017 },
      { name: "*四連ロケットランチャー", assetFile: "056ae2f45676e205e0cbfd1c12d796a2.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860165904998 },
      { name: "*擲弾発射機", assetFile: "c3c28ea8283289db5ea20be2a1c61bc7.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*ネットランチャー", assetFile: "8e62d42dd92b3d2f34bf3f1138bc5624.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*バレットミニガン", assetFile: "016e7ce21449f79a8480800d1bb2a7f7.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*ボールバズーカ", assetFile: "a2a01935ad65e2af12d05916375d5660.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*イオンバズーカ", assetFile: "07c1fae9032deb35b029e1516319f63c.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859965908048 },
      { name: "*スノーボールキャノン", assetFile: "09f2528f6c80a98d1add3213db666137.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859965908048 },
      { name: "*Strike", assetFile: "0640d71f9c63f454c26282ac49ab6256.svg", rotationCenterX: 224.969895, rotationCenterY: 106.518602840843 },
      { name: "*大剣", assetFile: "dceb6506d2e1bc0f8bf4b24f99b6b3dd.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860272720316 },
      { name: "*騎士の剣", assetFile: "055adc3054a58f01e2cdc5e369d5c677.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*Dual", assetFile: "96b1e4141b6a3162b5274159d2251010.svg", rotationCenterX: 224.9699, rotationCenterY: 106.51859988636016 },
      { name: "*デュアルピストル", assetFile: "ab005b4676e22560b976214607a55ff1.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*デュアルショットガン", assetFile: "5e0a2b50f5e9b0799ad0ffaf27692131.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859954544064 },
      { name: "*Bomb", assetFile: "b4026efa6197dd2340e14b3bde57d6e2.svg", rotationCenterX: 224.969895, rotationCenterY: 106.51860488636017 },
      { name: "*手榴弾", assetFile: "93d06f591cd73277bdabbc66490421f4.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*ポテトマッシャー", assetFile: "db4f0b3a77cb674ab9cf0ad58daed384.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860409088127 },
      { name: "*強化型ポテトマッシャー", assetFile: "23e5c0c4f560e84e3b5a6c0e7e2ca9bd.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*ミニ手榴弾", assetFile: "48d10fae02f6efa857719b289102f9a3.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*フラッシュボム", assetFile: "f3ea272d067c57c0c89be04f68859663.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*モロトフカクテル", assetFile: "358bdd69fa822fa8097655cb47649bc3.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860420452111 },
      { name: "*パワーボム", assetFile: "e25def14a4b08e65ad1b5efb55cb2ae8.svg", rotationCenterX: 224.96989, rotationCenterY: 106.23352177268981 },
      { name: "*サンライトボム", assetFile: "ff064004a18d71c63b7fe0979029a296.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*トリック", assetFile: "37e10d26d4c8a0ad8c735b4716bf3f36.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860154541014 },
      { name: "*Throw", assetFile: "0ec24698df900b19e72efa433c325387.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*投擲用ナイフ", assetFile: "ae01ce0e46af48f8d4be26cee150608c.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*ポイズンチャクラム", assetFile: "831e5c16b364e0cb6a37782b97b33e5f.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860454544064 },
      { name: "*追尾ミサイル", assetFile: "33ae4ede0dc194b6a31a85f659c90391.svg", rotationCenterX: 224.969885, rotationCenterY: 106.36856181808471 },
      { name: "*つらら", assetFile: "5d391c1232b43359788e95758e763174.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*Trap", assetFile: "9c904e11736fc056791215fe0bf41967.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860465908048 },
      { name: "*地雷", assetFile: "7545824402a1822d47bf44dd5148a41c.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*Sマイン", assetFile: "00019361be24eea76941666e5de08287.svg", rotationCenterX: 224.96989, rotationCenterY: 106.23352177268981 },
      { name: "*ファイヤーマイン", assetFile: "097cc66aafd17a6e64e5635897423224.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860165904998 },
      { name: "*パワーマイン", assetFile: "6155109db15ac554439cfa4668b248ea.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*スモークマイン", assetFile: "764dfbdafd072936c16edc33fd85a450.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860154541014 },
      { name: "*クレイモア", assetFile: "c03389fff6227bd2e3212c9897fc8347.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*レーザートラップ", assetFile: "9e0a163edf1298b5479df32df2d52f4a.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860165904998 },
      { name: "*かまくら", assetFile: "beb88029347379079a518224dbe94038.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51860154541014 },
      { name: "*Heal", assetFile: "96737fb97347e172514faf24f34f9f06.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860477272032 },
      { name: "*包帯", assetFile: "a899b8488edf5b3c3098e1710540ea41.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*救急箱", assetFile: "2c4b87245bde2a4a2522917b25b0073c.svg", rotationCenterX: 224.96989, rotationCenterY: 106.36855693172456 },
      { name: "*リジェネタブレット", assetFile: "77e7bc3fb4b489dcd08d63d7e3112b17.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860454544064 },
      { name: "*絆創膏", assetFile: "15662a596629ec785d87637a6bcc9c26.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*Buff", assetFile: "7365865fd054558e1dc6172da267a714.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860454544064 },
      { name: "*力の塗り薬", assetFile: "34f641b66eae6b1cfa8edf1c4ab6ef80.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860420452111 },
      { name: "*スパークリングドリンク", assetFile: "960647268a43985546759aced046905e.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860420452111 },
      { name: "*ソードポーション", assetFile: "e8e324fee966cd89b236616ae1170266.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860409088127 },
      { name: "*護身のポーション", assetFile: "66fa521328e79ec04a9991444155c17c.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860465908048 },
      { name: "*アーマーポーション", assetFile: "5e20192ae96fda6433cf8c074b494e8b.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636016 },
      { name: "*視界ポーション", assetFile: "98ee4971bc0370353b43ce410730b683.svg", rotationCenterX: 224.96989, rotationCenterY: 106.5185994318008 },
      { name: "*バッテリー", assetFile: "7aae18e90f690e6d1b1b54e14de65d6a.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859931816095 },
      { name: "*トリート", assetFile: "b8fda0c516ac7f0e11915357b6cecd77.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859965908048 },
      { name: "*幸福のポーチ", assetFile: "682c2bef2143341a1f97ab65dc4f220c.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859954544064 },
      { name: "*アイスブーツ", assetFile: "20dddd025c7bc30f56fe480c3db4b0b1.svg", rotationCenterX: 224.96989, rotationCenterY: 106.5185994318008 },
      { name: "*Spell", assetFile: "c28c0859d0ac18d8582c09cc7edf3bea.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859704521172 },
      { name: "*賢者の石", assetFile: "0ddb5a37dd3b6e65a0da96a1b1c25f89.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859477272032 },
      { name: "*マジックインゴット", assetFile: "d8621715a059a26b768733142259d10e.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*メイジジェム", assetFile: "32e8563ff4d5d0d4ebf0444bb3e66158.svg", rotationCenterX: 224.96988500000003, rotationCenterY: 106.51858977272029 },
      { name: "*ダークオーブ", assetFile: "35670257a4f49ba1140d47784dc2a855.svg", rotationCenterX: 224.96989365234373, rotationCenterY: 106.51858735572813 },
      { name: "*Guard", assetFile: "aece98436970aafbc47ebafd23cc4074.svg", rotationCenterX: 224.969885, rotationCenterY: 106.36855738613124 },
      { name: "*クイックガード", assetFile: "0e64b9e3d82f8269a4b4046d88b437ab.svg", rotationCenterX: 224.969885, rotationCenterY: 106.36855534061428 },
      { name: "*ラージガード", assetFile: "174d3312dd986215971e16f4fa83dc3a.svg", rotationCenterX: 224.969885, rotationCenterY: 106.36855738613124 },
      { name: "*サークルガード", assetFile: "a01d4606bc067e3a4e2e5f3a8fae431d.svg", rotationCenterX: 224.969885, rotationCenterY: 106.36856329509732 },
      { name: "*ウォールガード", assetFile: "2033fd02d9cf03f16c7ff31da4b917fd.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*レーザーガード", assetFile: "43f8a81c6261549d621ee7dcef32626c.svg", rotationCenterX: 224.969885, rotationCenterY: 106.5186029541778 },
      { name: "*ポイズンガード", assetFile: "1a0c1c9ba93c73f95f3a3ca152929935.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*ステルスガード", assetFile: "02d981f181e43c83d979371798093a13.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*Team", assetFile: "2bea5510ff62f7ab2d293892973e5b07.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859704521172 },
      { name: "*シェアパック", assetFile: "58be4d868e1bed8a57cc92a700e4b199.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*回復スプレー", assetFile: "d82ef53d644671558f1d56ed5e1b35b0.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*力の祭壇", assetFile: "1c65fd9e7415d344920992332ce66ce5.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*シェアバリア", assetFile: "46380aca6d7d79ed46f9a624cfd9189d.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*灯台", assetFile: "add1b74c112b67492e17affa0cad4c33.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*雷の塔", assetFile: "72fa87d1c91388bd41b94ca2ccd95796.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*爆破の塔", assetFile: "149a0d70d8b770393310e65361a456c7.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859465908048 },
      { name: "*ライフクリスタル", assetFile: "84a6b1d88045f8fd2948e1104ddbc827.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*お祓い棒", assetFile: "57fc9cb875b0841127359ffc180fc187.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859488636016 },
      { name: "*Curse", assetFile: "d401b755dc123eafaa8f2aa50cd90684.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*US-144", assetFile: "e892e1fa29772d97cc0fa198f44ab48a.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860465908048 },
      { name: "*TM-016", assetFile: "85ffda1b660170951511920147f484c7.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860454544064 },
      { name: "*JJ-100", assetFile: "bf8308a5fe0e1121c6a022bc9b912525.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860409088127 },
      { name: "*BS-000", assetFile: "583fea7c72a59f32a77fe05e2b682c7a.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "*BP-080", assetFile: "f3697141c53030cff4a89b9fae5765fe.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51860488636017 },
      { name: "Cat banner", assetFile: "f6df9377309799135b667bbbdee5022b.svg", rotationCenterX: 235.5, rotationCenterY: 57.49999 },
      { name: "*ショルダーファン", assetFile: "c4c6e127a212a87b86ed816a2bf704a5.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859977272032 },
      { name: "*ワープボム", assetFile: "efb75f0e4d9cc37df947e17a3f043d3f.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859977272032 },
      { name: "*ラバーチャーム", assetFile: "e749250d4048cd19a6cf632328e2f1f0.svg", rotationCenterX: 224.96989, rotationCenterY: 106.51859988636015 },
      { name: "*マジックワープ", assetFile: "b913a25038e2cc7bd11bfe2d6fdf748a.svg", rotationCenterX: 224.969885, rotationCenterY: 106.51859454544064 },
      { name: "Cat Bot banner", assetFile: "6cd6be8b90b62abf41142bf8d01bb44b.svg", rotationCenterX: 240.5, rotationCenterY: 180.5 },
      { name: "Golden Bot banner", assetFile: "0b3fa188efc7e197971d386c2da7190b.svg", rotationCenterX: 235.5, rotationCenterY: 57.61583999999996 },
      { name: "Gobo banner", assetFile: "cdb8dfe88d1f385722919928fef3b7f4.svg", rotationCenterX: 235.50000000000006, rotationCenterY: 57.49999 },
      { name: "Spiky Gobo banner", assetFile: "d39887e42e32a187fe26696dadd5eca9.svg", rotationCenterX: 235.5, rotationCenterY: 57.9606 },
      { name: "Lava Gobo banner", assetFile: "ff2515a82c2327fbf54ccf66d46ac9ef.svg", rotationCenterX: 235.83333, rotationCenterY: 58.24401 },
      { name: "Giga banner", assetFile: "f66f2910887c799b0e432435bfac70e6.svg", rotationCenterX: 235.5, rotationCenterY: 57.85740500000004 },
      { name: "Ninja Giga banner", assetFile: "45795a3c1659416b8bac68cb7ade9f9e.svg", rotationCenterX: 235.5, rotationCenterY: 58.26623107347697 },
      { name: "Lightning Giga banner", assetFile: "709aa41a8541e1f3596a678c9dfd402f.svg", rotationCenterX: 235.2945, rotationCenterY: 57.96556182799226 },
      { name: "Nano banner", assetFile: "9a1b5d0b5a90d9afe0d63f1cbe1b5fb4.svg", rotationCenterX: 235.5, rotationCenterY: 58.23949497205773 },
      { name: "Dark Nano banner", assetFile: "3f0427c2aa69108c23e23ad37606cca9.svg", rotationCenterX: 235.5, rotationCenterY: 58.759739999999994 },
      { name: "Combat Nano banner", assetFile: "ffeda05760e160915f2100fafefdf1c4.svg", rotationCenterX: 235.5, rotationCenterY: 57.870090000000005 },
      { name: "Pico banner", assetFile: "862c59d9c104a7ffb48abaa1a74364d0.svg", rotationCenterX: 235.5, rotationCenterY: 57.75425378011268 },
      { name: "Cyborg Pico banner", assetFile: "55e707fca9d7f89857b2c927899773a7.svg", rotationCenterX: 235.5, rotationCenterY: 57.54497342057314 },
      { name: "Shield Pico banner", assetFile: "e8541839ca54543833f167dca4ad2811.svg", rotationCenterX: 235.5, rotationCenterY: 57.883335 },
      { name: "Military Pico banner", assetFile: "2b3becf6af7d4d19906baf011d0b799a.svg", rotationCenterX: 236.05189611111112, rotationCenterY: 57.750020000000006 },
      { name: "Tera banner", assetFile: "f8fc2f29855f6f41311ec669dbf4168c.svg", rotationCenterX: 235.5, rotationCenterY: 58.26622994164593 },
      { name: "Bio Tera banner", assetFile: "5790c7beff4af1b28a3b40645d6722e4.svg", rotationCenterX: 235.5, rotationCenterY: 57.65490759487719 },
      { name: "Sacred Tera banner", assetFile: "889df4114deee887087a01924b400505.svg", rotationCenterX: 235.89563000000007, rotationCenterY: 61.63696500000002 },
      { name: "Pumpkin banner", assetFile: "18167c868edd483b35bb318418949c7c.svg", rotationCenterX: 235.5, rotationCenterY: 58.663465 },
      { name: "Snowman banner", assetFile: "31fc6d4b14fceaa8e61e91253d2d3cdd.svg", rotationCenterX: 235.5, rotationCenterY: 57.70354499999999 },
      { name: "April Cat banner", assetFile: "69e8325fee5f9aab0ad44294a5d4da59.svg", rotationCenterX: 235.5, rotationCenterY: 66.33659013385774 },
      { name: "The Player banner", assetFile: "6faa4b2059df2caeb1f65d64b2c0b60b.svg", rotationCenterX: 238.91753166666666, rotationCenterY: 63.96954833333329 },
      { name: "Cheat stopper info", assetFile: "1c365f4dcedbc27a7890c6673abe56ca.svg", rotationCenterX: 89.92847999999998, rotationCenterY: 103.3038400473633 },
      { name: "What's new", assetFile: "823b9109b2737997eaf6a1aca574b728.svg", rotationCenterX: 226.37830439673712, rotationCenterY: 107.97670605111534 },
      { name: "What's festival", assetFile: "5cf63fa9345805f11c73d326629876e7.svg", rotationCenterX: 225.18536646060943, rotationCenterY: 102.33122209472657 },
      { name: "What's maintenancing", assetFile: "a34d4c8e371b1c05e74c4063563a2a7a.svg", rotationCenterX: 4.645370000000014, rotationCenterY: 114.83644500000008 },
      { name: "Rank bar", assetFile: "c1a355176f23c507e44585a72ff02c88.svg", rotationCenterX: 187.53839000000002, rotationCenterY: 190.127305 },
      { name: "Rank background", assetFile: "f8fa16ea74d41d4b403bcac4eac075d2.svg", rotationCenterX: 279.6706180646517, rotationCenterY: 198.627295 },
      { name: "Rank frame", assetFile: "2499b166a50cd229a7a86663be8b5c18.svg", rotationCenterX: 266.4699080646517, rotationCenterY: 183.127305 },
      { name: "Rank plate1", assetFile: "ff12991d214d7b866955c816d7f466b5.svg", rotationCenterX: 66.66310532774347, rotationCenterY: 17.53222500000001 },
      { name: "Rank plate2", assetFile: "d0c70213aaf4ec80533196356dcc561a.svg", rotationCenterX: 66.66309565548707, rotationCenterY: 17.53222500000001 },
      { name: "Rank plate3", assetFile: "9be1f9d35d18d520b16b1bfb55a7b80b.svg", rotationCenterX: 66.66309565548707, rotationCenterY: 17.53222500000001 },
      { name: "Rank plate4", assetFile: "98a3eedf3bcb38350afb0646d76c03a8.svg", rotationCenterX: 66.29807, rotationCenterY: 17.594414999999998 },
      { name: "Rank plate5", assetFile: "8015d2c0079945b97ccd6d25c1cc3e48.svg", rotationCenterX: 66.29807500000001, rotationCenterY: 17.558670000000006 },
      { name: "Rank plate6", assetFile: "ccd0985cc41a6210cc7d9e02274c7d35.svg", rotationCenterX: 66.29807500000001, rotationCenterY: 17.594414999999998 },
      { name: "Rank plate7", assetFile: "895a1b3a3a003f21ff9fc5d9933b5041.svg", rotationCenterX: 66.66362999999998, rotationCenterY: 17.5 },
      { name: "Rank plate8", assetFile: "2c0650881b7f5301225a0ac7cba3c82c.svg", rotationCenterX: 66.66363000000001, rotationCenterY: 17.5 },
      { name: "Rank plate9", assetFile: "686e549fb187a9c0acfeb41d2148ff72.svg", rotationCenterX: 66.66363000000001, rotationCenterY: 17.5 },
      { name: "Rank plate10", assetFile: "12f0a577a08afe663f7f28f05646f6ea.svg", rotationCenterX: 66.53827500000003, rotationCenterY: 17.50000000000003 },
      { name: "Rank plate11", assetFile: "0258ec47e5356793c1155dbe27f68bab.svg", rotationCenterX: 66.538285, rotationCenterY: 17.50000000000003 },
      { name: "Rank plate12", assetFile: "51214497133efbf15a96b79f7d28d257.svg", rotationCenterX: 66.538275, rotationCenterY: 17.5 },
      { name: "Rank plate13", assetFile: "27dc6a26bf5ad32bc196359631ece5fa.svg", rotationCenterX: 66.64371499999999, rotationCenterY: 17.60766000000001 },
      { name: "Rank plate14", assetFile: "c384e9924eb9c06c51c217fecd515e62.svg", rotationCenterX: 66.64370500000001, rotationCenterY: 17.60766000000001 },
      { name: "Rank plate15", assetFile: "f6e9cce8e3a49cd75ea97ea1d2400c6c.svg", rotationCenterX: 66.64369500000001, rotationCenterY: 17.60766000000001 },
      { name: "Tutorial frame", assetFile: "a1218ae0f2c948337b114a1ffa8b509a.svg", rotationCenterX: -8.79400499999997, rotationCenterY: -122.14585499999998 },
      { name: "Tutorial bar", assetFile: "cb945b03da14f395b167f3a6a33d6e58.svg", rotationCenterX: -8.794004999999999, rotationCenterY: -122.14585499999998 },
      { name: "Tutorial1", assetFile: "972afc2d45b67adb197fff156d7797eb.svg", rotationCenterX: -15.663669999999968, rotationCenterY: -124.59129679542536 },
      { name: "Tutorial2", assetFile: "672cab9691c9ab1ef02ff0451b4cfce1.svg", rotationCenterX: -15.47055760525339, rotationCenterY: -124.59128859085075 },
      { name: "Tutorial3", assetFile: "27b1087a4a174266c421c5be35ed392b.svg", rotationCenterX: -15.663664999999895, rotationCenterY: -124.59129218170148 },
      { name: "Tutorial4", assetFile: "8929f8b86e7b1865bd32436af0d5b5fc.svg", rotationCenterX: -15.663664999999924, rotationCenterY: -124.59128859085075 },
      { name: "Tutorial5", assetFile: "2403b6a4b65b01d70df4bbd8bf54d07d.svg", rotationCenterX: -15.66366999999994, rotationCenterY: -124.81612717178348 },
      { name: "Tutorial6", assetFile: "2ad5d9036dfa3dd99c0d6ff8b165ad90.svg", rotationCenterX: -15.663669999999911, rotationCenterY: -124.59129038627611 },
      { name: "Tutorial7", assetFile: "62e2628a72858be567c3c93f1dd653f6.svg", rotationCenterX: -15.663669999999911, rotationCenterY: -124.59129038627611 },
      { name: "Tutorial8", assetFile: "32d3ab76fa555e5644478a3a064e52ab.svg", rotationCenterX: -15.663669999999968, rotationCenterY: -124.59129679542536 },
      { name: "Tutorial9", assetFile: "b2a6c1a25b814eef51e5fc2122f50a32.svg", rotationCenterX: -15.663664999999924, rotationCenterY: -124.59128859085075 },
      { name: "チュートリアル1", assetFile: "9e12287fa44f540911466a9cf0378a48.svg", rotationCenterX: -15.47055760525339, rotationCenterY: -124.59128859085075 },
      { name: "チュートリアル2", assetFile: "ca88447ec60f58abeb6cd34df54217ba.svg", rotationCenterX: -15.663664999999924, rotationCenterY: -124.59128859085075 },
      { name: "チュートリアル3", assetFile: "6a5fe1ebb488eef1e29977f251b1a4d7.svg", rotationCenterX: -15.663664999999895, rotationCenterY: -124.59129218170148 },
      { name: "チュートリアル4", assetFile: "5946068f77de9b6be1806d96835c2984.svg", rotationCenterX: -15.663664999999924, rotationCenterY: -124.59128859085075 },
      { name: "チュートリアル5", assetFile: "10a88f644451e382d78e019613ecea5a.svg", rotationCenterX: -15.663664999999867, rotationCenterY: -124.8161281532287 },
      { name: "チュートリアル6", assetFile: "3f58655e91e2804672bff1da105ef0f9.svg", rotationCenterX: -15.663664999999952, rotationCenterY: -124.59128859085075 },
      { name: "チュートリアル7", assetFile: "d4787950adc32b8a8aa3021bce885ce7.svg", rotationCenterX: -15.663664999999924, rotationCenterY: -124.59129218170148 },
      { name: "チュートリアル8", assetFile: "b25a0e57c1319d5baa66b1041349656e.svg", rotationCenterX: -15.663664999999895, rotationCenterY: -124.5912957725522 },
      { name: "チュートリアル9", assetFile: "57d48c9937d81b27dda3a368ccc6f26f.svg", rotationCenterX: -15.663664999999952, rotationCenterY: -124.59128859085075 },
      { name: "Mobile control", assetFile: "f07f8eea3e3bf19e1ab3810f544d0d74.svg", rotationCenterX: 91.75001, rotationCenterY: 56.19686500000002 },
      { name: "Mobile cursor", assetFile: "50417bfc5396b26921417a84c8ca5bfd.svg", rotationCenterX: 15.5, rotationCenterY: 15.499995000000013 },
      { name: "Mobile command", assetFile: "913abe1833e2e2540b586d6ffefba03e.svg", rotationCenterX: 62.000005000000016, rotationCenterY: 42.19687000000002 },
      { name: "Mobile", assetFile: "3a27eeb3d4ea118101c7e590c9e00bd2.svg", rotationCenterX: 28.58731508791712, rotationCenterY: 38.04754717334657 },
      { name: "~ウッドポット", assetFile: "bf46d1b8bab5eaa5084c94ed041b4541.svg", rotationCenterX: 12.571394999999967, rotationCenterY: 16.56487333879008 },
      { name: "~ストーンゴーレム", assetFile: "9c42c3b7ab78fe14f656bbe62e1767bc.svg", rotationCenterX: 17.598913559031615, rotationCenterY: 18.156220570509646 },
      { name: "~アイアンロケット", assetFile: "0edc668594269ceaabee77418350ff3f.svg", rotationCenterX: 19.01432428571428, rotationCenterY: 13.170492527199286 },
      { name: "~urukazu", assetFile: "fae487faf93bcc2008ab233be89d9c50.svg", rotationCenterX: 20.2858709016958, rotationCenterY: 22.34914999999998 },
      { name: "~Takomaru-s", assetFile: "db36cdb4f23cb8f28654efae9e29d861.svg", rotationCenterX: 15.60987705400845, rotationCenterY: 17.876774164222297 },
      { name: "~011208tree", assetFile: "ea90006bb6ed718a81b84f3e8c3d197c.svg", rotationCenterX: 23.510354999999976, rotationCenterY: 24.008137462490538 },
      { name: "~uk-400*", assetFile: "f967359dad9f7dcd701900269013b79d.svg", rotationCenterX: 19.72404590873981, rotationCenterY: 19.724045908739782 },
      { name: "~uk-4001", assetFile: "b9be82f428916aa6250fdeaeb51377bb.svg", rotationCenterX: 19.72404304155478, rotationCenterY: 19.724042822438577 },
      { name: "~uk-4002", assetFile: "3344f48d11cd1a95adc15a84cb31a3f1.svg", rotationCenterX: 19.72404304155478, rotationCenterY: 19.724042822438577 },
      { name: "*ウッドポット", assetFile: "354efe0f8ab150d4aef8c789bbdd9fa9.svg", rotationCenterX: 116.11850661566972, rotationCenterY: 101.99795322658534 },
      { name: "*ストーンゴーレム", assetFile: "aabfd27746aa8f26a7b59443abea7d6f.svg", rotationCenterX: 116.11850161566971, rotationCenterY: 101.99794496768948 },
      { name: "*アイアンロケット", assetFile: "7c9c7041d3d15f345ea4c7864afa69ba.svg", rotationCenterX: 116.11850661566972, rotationCenterY: 101.99794670879362 },
      { name: "*ゴールドエレメント", assetFile: "5a3dc29d8a4b8d939b6a97ff4fb217a0.svg", rotationCenterX: 116.11850661566972, rotationCenterY: 102.46240689979552 },
      { name: "*ジェットユニコーン", assetFile: "5f6e59d987fe3f491d53a080bef2f20f.svg", rotationCenterX: 119.17417161566972, rotationCenterY: 102.46240844989777 },
      { name: "ピストル", assetFile: "7e9d458e9572913d9292de3d5eb377a1.svg", rotationCenterX: 6.4642749999999864, rotationCenterY: 5.25 },
      { name: "サイレンサ付ピストル", assetFile: "ae983778f1d389ccee5cf8e055ac34fe.svg", rotationCenterX: 6.595237499999911, rotationCenterY: 5.666666666666657 },
      { name: "レーザーサイト付ピストル", assetFile: "103a1bcb827eefb9155153da2f100f00.svg", rotationCenterX: 6.464229999999986, rotationCenterY: 5.25 },
      { name: "ハンドガン", assetFile: "14b3e3cc231b4b4c2b4b4c37319060d9.svg", rotationCenterX: 7.034909999999996, rotationCenterY: 6.467630000000014 },
      { name: "テラァシューター", assetFile: "720ecc3dbebe5b4fb8d9062311479c9a.svg", rotationCenterX: 8.888959999999997, rotationCenterY: 10.32038 },
      { name: "リボルバー", assetFile: "854cb4180ab7789bdab3ee2dcf3dd897.svg", rotationCenterX: 12.949669999999998, rotationCenterY: 7.748639999999995 },
      { name: "早打ち銃", assetFile: "0a243c88dd5c8b108619f14601a262b1.svg", rotationCenterX: 9.529082932352082, rotationCenterY: 6.698629363147461 },
      { name: "コンパクトサブマシンガン", assetFile: "0bf1c2c9beecf3bd71e6c4814d15f847.svg", rotationCenterX: 15.03313, rotationCenterY: 5.813050000000004 },
      { name: "×コンパクトサブマシンガン", assetFile: "3a97542eadb1a9b5a65525d0c13160ed.svg", rotationCenterX: 14.417929898560146, rotationCenterY: 5.813050000000004 },
      { name: "ウージー", assetFile: "a7fd31b71b7cb628195d21dbe189fb9a.svg", rotationCenterX: 14.678570000000008, rotationCenterY: 5.813050000000004 },
      { name: "デュアルピストル", assetFile: "7e9d458e9572913d9292de3d5eb377a1.svg", rotationCenterX: 6.464259999999996, rotationCenterY: 5.25 },
      { name: "<デュアルピストル", assetFile: "7e9d458e9572913d9292de3d5eb377a1.svg", rotationCenterX: 6.464259999999996, rotationCenterY: 5.25 },
      { name: "デュアルショットガン", assetFile: "ed947d2d97f4fbe3c4e42aaf42386ea6.svg", rotationCenterX: 9.726184999999987, rotationCenterY: 6.357142857142918 },
      { name: "<デュアルショットガン", assetFile: "ed947d2d97f4fbe3c4e42aaf42386ea6.svg", rotationCenterX: 9.726186428571395, rotationCenterY: 6.357142857142918 },
      { name: "BS-000", assetFile: "e5a0cf3e5c184df0d5d9a2f87db54897.svg", rotationCenterX: 11.851400000000012, rotationCenterY: 8.628387010344767 },
      { name: "<BS-000", assetFile: "e5a0cf3e5c184df0d5d9a2f87db54897.svg", rotationCenterX: 11.851400000000012, rotationCenterY: 8.628387010344767 },
      { name: "マシンガン", assetFile: "e54ed82f2ad6135eebe139d2334468ee.svg", rotationCenterX: 6.345234999999917, rotationCenterY: 6.250000833333274 },
      { name: "スイカSMG", assetFile: "2906f145840cc4250b9dd881e07d66ec.svg", rotationCenterX: 6.464259999999996, rotationCenterY: 10.807841428580332 },
      { name: "アサルトライフル", assetFile: "fdc01b478e9a941d364ae49012fbf212.svg", rotationCenterX: 16.107139999999987, rotationCenterY: 5.666664999999995 },
      { name: "ヘビーアサルトライフル", assetFile: "1c2069f5996673bee00f298df1b3c3df.svg", rotationCenterX: 23.892860000000013, rotationCenterY: 5.666629999999998 },
      { name: "CS-M", assetFile: "23769f687d0ca787dbd1094b90e8e47d.svg", rotationCenterX: 18.345235000000002, rotationCenterY: 5.666654999999963 },
      { name: "×CS-M", assetFile: "23769f687d0ca787dbd1094b90e8e47d.svg", rotationCenterX: 18.345235000000002, rotationCenterY: 5.666654999999992 },
      { name: "AK-47", assetFile: "97ef2baf730bb98d999bce91d9ebc08f.svg", rotationCenterX: 18.75, rotationCenterY: 5.666654999999963 },
      { name: "FA-MAS", assetFile: "095ac176cd0dfb75fd7aa3174fdc357e.svg", rotationCenterX: 16.728669999999994, rotationCenterY: 5.605169999999987 },
      { name: "ゼンマイ式ライフル", assetFile: "d1fb6adcdbd4b1414e1b6fc09f7e81c3.svg", rotationCenterX: 16.107139999999987, rotationCenterY: 6.257107502469296 },
      { name: "コインガン", assetFile: "fea23fe4fc61859b9e6e56efa2054ddc.svg", rotationCenterX: 16.02221, rotationCenterY: 8.32958758636002 },
      { name: "火縄銃", assetFile: "c03e811587e7b361a099337b8ef43d3f.svg", rotationCenterX: 16.107139999999987, rotationCenterY: 5.683269154783176 },
      { name: "セミオートライフル", assetFile: "9aab3e87da489f676e690a05b6ce4967.svg", rotationCenterX: 18.24484000000001, rotationCenterY: 7.696319999999986 },
      { name: "コンバットライフル", assetFile: "cd83ca5ca653cbf638cfe5115012b228.svg", rotationCenterX: 16.25, rotationCenterY: 7.625 },
      { name: "ヘキサスコープカスタム", assetFile: "6d56ff6eb13424958f59b7ce085315c2.svg", rotationCenterX: 16.32670999999999, rotationCenterY: 8.743433816113424 },
      { name: "エンジンライフル", assetFile: "e90e572ae8f958489267dfafe175b846.svg", rotationCenterX: 16.337015000000008, rotationCenterY: 10.278013636363625 },
      { name: "×エンジンライフル", assetFile: "c8c40a2c4a2dbff1e8bbba589b8f4f18.svg", rotationCenterX: 16.337005000000005, rotationCenterY: 10.278023636363628 },
      { name: "スナイパーライフル", assetFile: "6779e8cd5bedc6188914b63b889720bd.svg", rotationCenterX: 16.148765000000026, rotationCenterY: 5.291654999999878 },
      { name: "レーザーサイト付スナイパーライフル", assetFile: "f4a05af100efbf2a6561f3b0f36ac67a.svg", rotationCenterX: 16.14874499999999, rotationCenterY: 5.29164499999996 },
      { name: "サイレンサ付スナイパーライフル", assetFile: "09ce837807bcbec2c40a82d374004e20.svg", rotationCenterX: 16.134890000000013, rotationCenterY: 5.624959999999987 },
      { name: "銛スナイパー", assetFile: "c9a2815a9f0f299151fd4ac6bcb0bfc3.svg", rotationCenterX: 22.45805999999999, rotationCenterY: 6.395679999999999 },
      { name: "シャドウスナイパー", assetFile: "26ea005a8bc4ddacedcabbbadc5f9a35.svg", rotationCenterX: 17.434480000000008, rotationCenterY: 8.455250000000007 },
      { name: "ショットスナイパー", assetFile: "c9901d3594781ba7d19873ac00a800e8.svg", rotationCenterX: 20.920605000000023, rotationCenterY: 5.769402708276374 },
      { name: "レーザーキャノン", assetFile: "f550a3c9d57651c1dff72ecbb6480ea8.svg", rotationCenterX: 22.713985953233504, rotationCenterY: 10.626103333333333 },
      { name: "US-144", assetFile: "3c4516ccd95dc46854d9f50069bf9f4e.svg", rotationCenterX: 26.749365178037976, rotationCenterY: 6.142029788830968 },
      { name: "ショットガン", assetFile: "351d471f00920db4d2f3fadddb7aa9aa.svg", rotationCenterX: 19.440470000000005, rotationCenterY: 6.666659999999979 },
      { name: "タクティカルショットガン", assetFile: "ad1a9abe9afba60437cbc49e19e62aa0.svg", rotationCenterX: 19.440470000000005, rotationCenterY: 6.8333299999999895 },
      { name: "ダブルバレルショットガン", assetFile: "ae292d8d9cad47cf3ef5e716adc6ad96.svg", rotationCenterX: 19.440470000000005, rotationCenterY: 7.180710000000005 },
      { name: "ロケットランチャー", assetFile: "ad1588ddf4196d563f7aac550205affa.svg", rotationCenterX: 22.161193755356862, rotationCenterY: 10.295907203446632 },
      { name: "四連ロケットランチャー", assetFile: "4f386c23799af69779cf12286c54bca8.svg", rotationCenterX: 18.12428, rotationCenterY: 15.006490000000014 },
      { name: "擲弾発射機", assetFile: "1382d78ce19bc54857e8bf1ca43e1d70.svg", rotationCenterX: 21.994529999999997, rotationCenterY: 7.201989999999995 },
      { name: "ネットランチャー", assetFile: "ebd0ea577d24bb060337bcc14a02324e.svg", rotationCenterX: 16.84075999999999, rotationCenterY: 14.187531629438325 },
      { name: "バレットミニガン", assetFile: "725b80b9a8bec3e194a04a00b91d2fec.svg", rotationCenterX: 17.885088722167126, rotationCenterY: 13.346499999999992 },
      { name: "×バレットミニガン", assetFile: "f0b098ed4a6d4c7c21db945c3085b059.svg", rotationCenterX: 17.88508605131767, rotationCenterY: 13.346499999999992 },
      { name: "ボールバズーカ", assetFile: "4d47038d6e8fee3617f63e3ceb6c4431.svg", rotationCenterX: 22.84361000000004, rotationCenterY: 14.177674999999994 },
      { name: "イオンバズーカ", assetFile: "f051bc9fd5aee2def93ff8abbc4bd759.svg", rotationCenterX: 15.021590254636635, rotationCenterY: 13.831192142857134 },
      { name: "スノーボールキャノン", assetFile: "9ca1378323adc28e989bd06d18ca5cc3.svg", rotationCenterX: 14.985175000000083, rotationCenterY: 10.205017809151855 },
      { name: "×スノーボールキャノン", assetFile: "f0cfc061ca3d208af3303e0ca4cf21f7.svg", rotationCenterX: 14.985175000000083, rotationCenterY: 10.20501999999999 },
      { name: "ロケットフィスト", assetFile: "afc1c1f784c2b39cae3e32b2c3cc94df.svg", rotationCenterX: 18.124281732537014, rotationCenterY: 20.67140051958529 },
      { name: "大剣", assetFile: "eafe4b51cce251c35bcd4540cb67687e.svg", rotationCenterX: 15.088636726506536, rotationCenterY: 14.663149468821132 },
      { name: "騎士の剣", assetFile: "7d73f786f287873eeeb3aac6c14525b0.svg", rotationCenterX: 8.297036077553003, rotationCenterY: 10.640444778494043 },
      { name: "<騎士の剣", assetFile: "f4b30d271952e78da48ea40664e4b689.svg", rotationCenterX: 3.8000399999999956, rotationCenterY: 24.029608901082753 },
      { name: "手榴弾", assetFile: "ec5aa9112e0f33af20decce3798a927a.svg", rotationCenterX: 4.499932716828198, rotationCenterY: 9.454308333333387 },
      { name: "包帯", assetFile: "ca6a955d792604a094db5628ec41f88f.svg", rotationCenterX: 7.6799237131104405, rotationCenterY: 12.300805714285701 },
      { name: "救急箱", assetFile: "23f3bf984a61498f133f3fca59c698dc.svg", rotationCenterX: 5.067129999999992, rotationCenterY: 12.868509999999986 },
      { name: "回復スプレー", assetFile: "9cca909e208c2ea90304cc6e0b2b7c26.svg", rotationCenterX: 8.80628999999999, rotationCenterY: 8.020559999999989 },
      { name: "賢者の石", assetFile: "44781b1b6659585dd9da86cd03399557.svg", rotationCenterX: 4.541850000000011, rotationCenterY: 10.129809999999992 },
      { name: "絆創膏", assetFile: "f70c67c88e686a2a411fd0f98b0f8b82.svg", rotationCenterX: 12.420310216782923, rotationCenterY: 20.04531021678298 },
      { name: "マジックインゴット", assetFile: "7eeff99617b1582d84a3d2b2bc686072.svg", rotationCenterX: 10.945419042712075, rotationCenterY: 9.426080488264574 },
      { name: "メイジジェム", assetFile: "3c5c83b8495a3bfd22e2279e16a71bdc.svg", rotationCenterX: 10.748318363343571, rotationCenterY: 16.61202465516712 },
      { name: "ダークオーブ", assetFile: "d686e5ab41e69a21ee76be3149f5ecb0.svg", rotationCenterX: 14.731740000000059, rotationCenterY: 14.731742500000024 },
      { name: "フラッシュボム", assetFile: "9178e065f9d9f00d35dbc387f6265870.svg", rotationCenterX: 35.22460000000001, rotationCenterY: 35.22460000000001 },
      { name: "パワーボム", assetFile: "59ecb30f38d2d7bfa8918b3c868af08d.svg", rotationCenterX: 16.891250000000014, rotationCenterY: 26.22460000000001 },
      { name: "ミニ手榴弾", assetFile: "ada8988a17ec2c7d0b3e02bf48e9c768.svg", rotationCenterX: 4.133864545134799, rotationCenterY: 8.430421829910642 },
      { name: "投擲用ナイフ", assetFile: "12b9c5890f0f044a2878403bad8a4e6b.svg", rotationCenterX: 6.546670000000006, rotationCenterY: 4.568189999999987 },
      { name: "ポイズンチャクラム", assetFile: "2aee6accbaf81954179a0f9f489a79d9.svg", rotationCenterX: 7.4231462526118435, rotationCenterY: 14.982098384984539 },
      { name: "追尾ミサイル", assetFile: "da6e3facf3569354a044b48891c4e36b.svg", rotationCenterX: 8.271428571428629, rotationCenterY: 10.560408571428553 },
      { name: "つらら", assetFile: "6eabff17112f901ea09318a8d86b296c.svg", rotationCenterX: 12.604240353993475, rotationCenterY: 5.693325045617939 },
      { name: "空の魔導書", assetFile: "53b8636ba66a5867c560aa7309277b47.svg", rotationCenterX: 6.993225000000024, rotationCenterY: 21.02270500000003 },
      { name: "炎の魔導書", assetFile: "662784bf6b1ce3912e216babd25d2a4c.svg", rotationCenterX: 33.375, rotationCenterY: 33.375 },
      { name: "×炎の魔導書", assetFile: "c69077cee6140307501693e506d001d2.svg", rotationCenterX: 33.375, rotationCenterY: 33.375 },
      { name: "水晶玉", assetFile: "7e810617d861b64daacde9b7a1571807.svg", rotationCenterX: 4.03225744280482, rotationCenterY: 17.06522000000001 },
      { name: "マジックスティック", assetFile: "bb23487d548c4b76551b616f672dad2e.svg", rotationCenterX: 10.597264999999993, rotationCenterY: 6.209775000000008 },
      { name: "大地の杖", assetFile: "13551a4e0fec01fbe8136310e0d3ba25.svg", rotationCenterX: 14.501010000000008, rotationCenterY: 11.047650000000004 },
      { name: "幻夢のハープ", assetFile: "285d0026300467744822a0a5554a1929.svg", rotationCenterX: 7.663399999999996, rotationCenterY: 16.970349999999996 },
      { name: "魔法の水", assetFile: "b71c3a36dd310104e8146ce3f466e2c3.svg", rotationCenterX: -5.0851399999999956, rotationCenterY: 16.032610000000005 },
      { name: "自然の奇跡", assetFile: "e79783bb81c88fa46c5d1e0711342adf.svg", rotationCenterX: 8.35087999999999, rotationCenterY: 9.497960000000006 },
      { name: "ラピッドレーザー", assetFile: "7e8b8a4c2ba62a77d57483ddd2f4ca68.svg", rotationCenterX: 25.17790041494584, rotationCenterY: 12.559452573275792 },
      { name: "TM-016", assetFile: "78eb15953c2c3940ed0a0dd1d411e193.svg", rotationCenterX: 13.625325000000004, rotationCenterY: 19.60143299455845 },
      { name: "JJ-100", assetFile: "9636547f0c648c37bf860375efc4a6d3.svg", rotationCenterX: 28.02682999999996, rotationCenterY: 12.53703999999999 },
      { name: "BP-080", assetFile: "2901896b010b5a00abbe726962aecb44.svg", rotationCenterX: 8.808485979190607, rotationCenterY: 18.846132599987186 },
      { name: "モロトフカクテル", assetFile: "d44159765180286bd1ec8917b92b9054.svg", rotationCenterX: 3.744005900687455, rotationCenterY: 5.689578162147569 },
      { name: "サンライトボム", assetFile: "42c0ecdb707a0ba7c0dbadf60f494702.svg", rotationCenterX: 3.870980000000003, rotationCenterY: 14.412399999999991 },
      { name: "トリック", assetFile: "503d75b07116b8ff96219635504944da.svg", rotationCenterX: 8.717929999999996, rotationCenterY: 18.52839 },
      { name: "トリート", assetFile: "35cf49dfd0fddce3f24742f44e23cf0c.svg", rotationCenterX: 8.717929447448569, rotationCenterY: 18.528388616873826 },
      { name: "幸福のポーチ", assetFile: "6d0e7f2f6d5b3acf1dbc5831d3d26cda.svg", rotationCenterX: 6.993363005614441, rotationCenterY: 10.02517231608931 },
      { name: "アイスブーツ", assetFile: "8a0a90de9479c1ce9a87b9a90b8ff1a6.svg", rotationCenterX: 5.516737611681975, rotationCenterY: 18.2957846286063 },
      { name: "ポテトマッシャー", assetFile: "bf70b6ba8ad78e36e0dc072628e60323.svg", rotationCenterX: 11.709724999999992, rotationCenterY: 7.445715000000007 },
      { name: "強化型ポテトマッシャー", assetFile: "877f0027f7bb9b855e04ef4cfe8e62f0.svg", rotationCenterX: 10.092970000000008, rotationCenterY: 14.936388767016524 },
      { name: "地雷", assetFile: "06480d66fb8f09494ef93224fea0e3ba.svg", rotationCenterX: 9.822149972946391, rotationCenterY: 17.20040870388584 },
      { name: "Sマイン", assetFile: "31a2979c7dd5be8a141c9e003637c9c3.svg", rotationCenterX: 8.355193880475781, rotationCenterY: 8.428689999999989 },
      { name: "ファイヤーマイン", assetFile: "8cef3956ba1ef1ff33a050de022b4c52.svg", rotationCenterX: 10.111023633981006, rotationCenterY: 15.843326869453364 },
      { name: "パワーマイン", assetFile: "ab259804f60146287e9298207bf1a43c.svg", rotationCenterX: 7.213410000000039, rotationCenterY: 15.284838571428594 },
      { name: "スモークマイン", assetFile: "4d00d63c84f65f717ae149a4d5307106.svg", rotationCenterX: 3.277788034145857, rotationCenterY: 13.285119474206908 },
      { name: "レーザートラップ", assetFile: "0aaac1d1eae5370be9aab7d947a67188.svg", rotationCenterX: 9.856349999999992, rotationCenterY: 10.403249467520482 },
      { name: "かまくら", assetFile: "ee3780e2bbb2d3792095926c3809d6b3.svg", rotationCenterX: 9.069907847409894, rotationCenterY: 17.858621226452385 },
      { name: "クレイモア", assetFile: "acf5a16a4522f9f3ffeb8b31170ef362.svg", rotationCenterX: 13.734340000000003, rotationCenterY: 14.558819208040575 },
      { name: "スイッチボム", assetFile: "11fd544542d5b3e42e7475f54d77fa7a.svg", rotationCenterX: 9.519278303961045, rotationCenterY: 15.832731552811765 },
      { name: "護身のポーション", assetFile: "0cf9870f480065f8d6378c1a5e3a0326.svg", rotationCenterX: 8.495290000000011, rotationCenterY: 15.154403734152936 },
      { name: "アーマーポーション", assetFile: "7fda7ee26c7809627f258a4434fd33d7.svg", rotationCenterX: 7.256409999999988, rotationCenterY: 13.129953670388232 },
      { name: "視界ポーション", assetFile: "aa13df242d6d1aab04eb47a5cbb0f059.svg", rotationCenterX: 7.775491666666596, rotationCenterY: 12.144815986629226 },
      { name: "灯台", assetFile: "a342013f5b2a49d299466e24fd4699d1.svg", rotationCenterX: 11.366039999999998, rotationCenterY: 10.946850000000012 },
      { name: "バッテリー", assetFile: "3fa7d212b34cc2e83414a4bdfabbe615.svg", rotationCenterX: 11.343128571428565, rotationCenterY: 9.768760000000015 },
      { name: "雷の塔", assetFile: "e1189db5fefb962b47adc87416dc0e7a.svg", rotationCenterX: 9.471205000000026, rotationCenterY: 14.170210959322162 },
      { name: "爆破の塔", assetFile: "4c3ca058aa894630032b3a4c0c9c38e2.svg", rotationCenterX: 4.909879264859313, rotationCenterY: 12.560434999999984 },
      { name: "ライフクリスタル", assetFile: "8631bda0009f6e6ea85843fc346ab500.svg", rotationCenterX: 18.02513122558591, rotationCenterY: 23.428571428571445 },
      { name: "お祓い棒", assetFile: "9fd5a3d870afeafb9bd563b165c8401c.svg", rotationCenterX: 5.737359999999995, rotationCenterY: 35.17221000000001 },
      { name: "力のポーション", assetFile: "20c97a50fcf1d9c08553d1dbcf620396.svg", rotationCenterX: 13.974116136991512, rotationCenterY: 13.225110080653764 },
      { name: "力の塗り薬", assetFile: "6253bb6b666bbd2469e918226774a2f1.svg", rotationCenterX: 6.435154534389994, rotationCenterY: 10.222530000000006 },
      { name: "スパークリングドリンク", assetFile: "e382821313a3e7e95b5a4226514e02e0.svg", rotationCenterX: 6.141115102209767, rotationCenterY: 15.23433347011354 },
      { name: "ソードポーション", assetFile: "c444840e2891448cd6ea4d0a925c2740.svg", rotationCenterX: 7.64800377850537, rotationCenterY: 13.257555111634332 },
      { name: "力の祭壇", assetFile: "16dd3351f8b51fc912004746b0cdc8a1.svg", rotationCenterX: 9.971790705411678, rotationCenterY: 20.90360361963306 },
      { name: "リジェネタブレット", assetFile: "65743516079d898738f8c99dc43a7624.svg", rotationCenterX: 6.555232095199159, rotationCenterY: 10.408156711010491 },
      { name: "シェアパック", assetFile: "413a1e85dcd4d93966ece2a8ac84f3fe.svg", rotationCenterX: 8.47684000000001, rotationCenterY: 13.324295000000006 },
      { name: "シェアバリア", assetFile: "9438747aa1a0980c128ff7911f131a6c.svg", rotationCenterX: 10.753620000000012, rotationCenterY: 10.75363999999999 },
      { name: "クイックガード", assetFile: "e9001ac5fb767908a09139691cabd85d.svg", rotationCenterX: 16.96873429845752, rotationCenterY: 8.143442831364808 },
      { name: "ラージガード", assetFile: "5e3bc5660694aeef19870c42ef3a3383.svg", rotationCenterX: 11.438107041902327, rotationCenterY: 11.008187769112766 },
      { name: "サークルガード", assetFile: "8832a40d0ce4da9c6f0124dd0b1bcbf2.svg", rotationCenterX: 9.619063344888474, rotationCenterY: 20.208395000000024 },
      { name: "ウォールガード", assetFile: "b95937064db9a16119172ab6c316418e.svg", rotationCenterX: 10.074885525430517, rotationCenterY: 15.457917476554456 },
      { name: "レーザーガード", assetFile: "974a6fa46aabf21f62090f12449dbd4a.svg", rotationCenterX: 10.19364185031796, rotationCenterY: 16.350819617439583 },
      { name: "ポイズンガード", assetFile: "9550c44bab88d78b8000abac828ed911.svg", rotationCenterX: 8.294842826087006, rotationCenterY: 12.41774745341607 },
      { name: "ステルスガード", assetFile: "f1c705c028b2943065bbf482fda4a20a.svg", rotationCenterX: 7.956889999999987, rotationCenterY: 11.916994999999986 },
      { name: "アキュレートスナイパー", assetFile: "79ab9ccc5f27602bb53104f1c366aa98.svg", rotationCenterX: 21.886259097135934, rotationCenterY: 5.416664999999995 },
      { name: "@ピストル", assetFile: "23e3ab5fe192790dfa1c375122b70e48.svg", rotationCenterX: 14.498945236206055, rotationCenterY: 16.50766944885254 },
      { name: "@サイレンサ付ピストル", assetFile: "b3b9676153e95430e9de191f270c2399.svg", rotationCenterX: 16.309166578947355, rotationCenterY: 16.73078289473682 },
      { name: "@レーザーサイト付ピストル", assetFile: "557a5abf99e5dd1cf9a75096c420a0a6.svg", rotationCenterX: 15.071879999999993, rotationCenterY: 16.739810000000006 },
      { name: "@ハンドガン", assetFile: "0ee1f946a2fb2659c940c6d2f6c45d44.svg", rotationCenterX: 18.36819, rotationCenterY: 19.880770000000012 },
      { name: "@テラァシューター", assetFile: "3e19800658fe2db041ee81a6e3ea90f4.svg", rotationCenterX: 17.205209999999994, rotationCenterY: 14.532549999999986 },
      { name: "@リボルバー", assetFile: "631435417552925ace9728cb7aec9344.svg", rotationCenterX: 15.259453647239809, rotationCenterY: 16.8861 },
      { name: "@早打ち銃", assetFile: "1ddce6b22a93322969d2f2955ce2786c.svg", rotationCenterX: 17.12066078186035, rotationCenterY: 16.91637420654297 },
      { name: "@コンパクトサブマシンガン", assetFile: "6903e8205533b5e27f1abc5d9143dedd.svg", rotationCenterX: 17.291251986597842, rotationCenterY: 18.482830000000007 },
      { name: "@ウージー", assetFile: "89b618c496d19eb87e2c043fc596a71d.svg", rotationCenterX: 16.07480000000001, rotationCenterY: 17.57722000000001 },
      { name: "@デュアルピストル", assetFile: "ad4e022ee0618eedeb70746d95b3d5a8.svg", rotationCenterX: 19.600580000000008, rotationCenterY: 16.389909999999986 },
      { name: "@デュアルショットガン", assetFile: "bb4271121031839ec88555c35c5456f9.svg", rotationCenterX: 19.373127164132, rotationCenterY: 17.39593919015371 },
      { name: "@マシンガン", assetFile: "1a300da569cd607c669d0887fc953f18.svg", rotationCenterX: 13.118849754333496, rotationCenterY: 15.318229675292969 },
      { name: "@スイカSMG", assetFile: "1d5497c8d5684c9d59b06cd6f7996fd4.svg", rotationCenterX: 19.160415, rotationCenterY: 18.788105 },
      { name: "@バーストサブマシンガン", assetFile: "e522ddf540a988a8481c70c5e5da4834.svg", rotationCenterX: 12.579370000000011, rotationCenterY: 13.924433241966597 },
      { name: "@アサルトライフル", assetFile: "050504d3cb384c7a281b7086205145d3.svg", rotationCenterX: 16.248205184936523, rotationCenterY: 16.665279388427734 },
      { name: "@ヘビーアサルトライフル", assetFile: "eed771ee91273819815e95416de08d7e.svg", rotationCenterX: 17.34141645210636, rotationCenterY: 16.933723636363624 },
      { name: "@CS-M", assetFile: "1e906b3a56d01938e35d30f0f4d4bce6.svg", rotationCenterX: 18.188116082892293, rotationCenterY: 18.233589999999992 },
      { name: "@AK-47", assetFile: "b10e4cd98b37b346527bd0a96e07d630.svg", rotationCenterX: 20.3125, rotationCenterY: 20.3125 },
      { name: "@FA-MAS", assetFile: "6032d1b05d0e25917da753376374ff1a.svg", rotationCenterX: 17.79974999999999, rotationCenterY: 16.537080000000003 },
      { name: "@ゼンマイ式ライフル", assetFile: "f5aa737d8cbbee7f47a3388b5e1a3c06.svg", rotationCenterX: 19.75872000000001, rotationCenterY: 20.229379999999992 },
      { name: "@コインガン", assetFile: "9db672cb3ea1161de3e4482f07a80a68.svg", rotationCenterX: 15.429651543409676, rotationCenterY: 17.868539999999996 },
      { name: "@火縄銃", assetFile: "e775ed1787450614210178e25511d902.svg", rotationCenterX: 17.19193999999999, rotationCenterY: 15.974670000000003 },
      { name: "@セミオートライフル", assetFile: "4bc1da4a24d7fbc70fc05ac0505eafeb.svg", rotationCenterX: 18.41772922666874, rotationCenterY: 13.745560000000012 },
      { name: "@コンバットライフル", assetFile: "8a037fc769d4b5b89c6865e2e50f4584.svg", rotationCenterX: 17.341304779052734, rotationCenterY: 16.126070022583008 },
      { name: "@ヘキサスコープカスタム", assetFile: "c86be828ae7e10396b092c9f88bcc546.svg", rotationCenterX: 18.034539999999993, rotationCenterY: 16.725420000000014 },
      { name: "@エンジンライフル", assetFile: "5f837f640720d71f7356bc8000286bb3.svg", rotationCenterX: 18.952490658522663, rotationCenterY: 16.770285 },
      { name: "@スナイパーライフル", assetFile: "1f72d3a58ff104732502fb52abc2f210.svg", rotationCenterX: 17.53012000000001, rotationCenterY: 15.450377774487293 },
      { name: "@レーザーサイト付スナイパーライフル", assetFile: "3eba6c673879c302902979fa1c143faf.svg", rotationCenterX: 17.530120849609375, rotationCenterY: 15.568499565124512 },
      { name: "@サイレンサ付スナイパーライフル", assetFile: "d2baea35944fd0c19787b5a5fea56315.svg", rotationCenterX: 18.46762000000001, rotationCenterY: 15.488409999999988 },
      { name: "@銛スナイパー", assetFile: "878cf697f5f8b3ecf99ed4fe36089021.svg", rotationCenterX: 18.881741034000413, rotationCenterY: 17.239672822918465 },
      { name: "@シャドウスナイパー", assetFile: "83ab835bd6af4d3f25f317b2bc03eb9a.svg", rotationCenterX: 17.51069000000001, rotationCenterY: 16.112349999999992 },
      { name: "@ショットスナイパー", assetFile: "a2ec490716a400c476763db769a5779d.svg", rotationCenterX: 18.859918291941085, rotationCenterY: 18.72002356685806 },
      { name: "@レーザーキャノン", assetFile: "43e9371a1d7ac0a56d3eeac80a7d369f.svg", rotationCenterX: 19.225638333333336, rotationCenterY: 17.463233333333363 },
      { name: "@US-144", assetFile: "aa4daf538079a87585daecad330c5fb6.svg", rotationCenterX: 31.87098499999999, rotationCenterY: 25.308234999999996 },
      { name: "@ショットガン", assetFile: "ddca709bbabba3d9481681326741df6c.svg", rotationCenterX: 17.391040802001953, rotationCenterY: 15.481624603271484 },
      { name: "@タクティカルショットガン", assetFile: "737f87da8fb65e016f701b84020ab02a.svg", rotationCenterX: 15.676240457763669, rotationCenterY: 15.683135032653809 },
      { name: "@ダブルバレルショットガン", assetFile: "498313b2e71dd1a5a29301584925a2c2.svg", rotationCenterX: 17.5103, rotationCenterY: 16.81989999999999 },
      { name: "@ロケットランチャー", assetFile: "39b819fba001a2c7077105cb732e30e9.svg", rotationCenterX: 17.494965000000008, rotationCenterY: 19.096298759927635 },
      { name: "@四連ロケットランチャー", assetFile: "2d2ea97c777140f9df85f31453c4e155.svg", rotationCenterX: 18.101010000000002, rotationCenterY: 16.95582999999999 },
      { name: "@擲弾発射機", assetFile: "5a77834689e324a4882d285b1ffb8a91.svg", rotationCenterX: 17.15934114910641, rotationCenterY: 16.55967000000001 },
      { name: "@ネットランチャー", assetFile: "3b17ded87e167eb12fea43726561bf26.svg", rotationCenterX: 16.799620000000004, rotationCenterY: 17.751239999999996 },
      { name: "@バレットミニガン", assetFile: "d0faf2552ef3cb929f6f45030b4db1ea.svg", rotationCenterX: 18.346179693409027, rotationCenterY: 16.341977823591407 },
      { name: "@ボールバズーカ", assetFile: "31abcc8ccad7e5c0b0e3352d49b4a9c3.svg", rotationCenterX: 19.021244999999993, rotationCenterY: 19.983899999999835 },
      { name: "@イオンバズーカ", assetFile: "7758490603acdbe16c380cc72885a3fb.svg", rotationCenterX: 21.50063499999999, rotationCenterY: 18.800625000000025 },
      { name: "@スノーボールキャノン", assetFile: "d5b58cbdb9c23492e73c01f3b0590541.svg", rotationCenterX: 18.704830000000015, rotationCenterY: 17.5796 },
      { name: "@大剣", assetFile: "475fb323d1cb63f68514f458a5004298.svg", rotationCenterX: 18.2272747315985, rotationCenterY: 16.969741862020214 },
      { name: "@騎士の剣", assetFile: "bc4383e75a294eb32beec5f4a7bfdc83.svg", rotationCenterX: 16.3647, rotationCenterY: 16.27546000000001 },
      { name: "@空の魔導書", assetFile: "14a76de6692f4923ba8c28aa02c3bba2.svg", rotationCenterX: 14.791665077209473, rotationCenterY: 17.503378123750934 },
      { name: "@炎の魔導書", assetFile: "5d0197e4047693347ca2686e57585d1f.svg", rotationCenterX: 20.921054999999996, rotationCenterY: 20.921054999999996 },
      { name: "@水晶玉", assetFile: "7731d633c629ce54321c798ef09620e5.svg", rotationCenterX: 17.06519, rotationCenterY: 14.264199999999988 },
      { name: "@マジックスティック", assetFile: "191c44f1fae8150c1966dc094b7d8c5d.svg", rotationCenterX: 19.558044999999993, rotationCenterY: 18.268040000000013 },
      { name: "@幻夢のハープ", assetFile: "c981095481c5f09b7f0c046770ec6406.svg", rotationCenterX: 18.15351000000001, rotationCenterY: 19.155130000000014 },
      { name: "@大地の杖", assetFile: "95a35dd8b8ac2d8ceff2729146a3e3f9.svg", rotationCenterX: 13.428259999999995, rotationCenterY: 14.513530000000003 },
      { name: "@魔法の水", assetFile: "4c5d13716977191f221e7028bb80ef61.svg", rotationCenterX: 16.032610000000005, rotationCenterY: 16.609289999999987 },
      { name: "@自然の奇跡", assetFile: "fd8ca5c08bc82f258d29acb9e054a37a.svg", rotationCenterX: 16.79307, rotationCenterY: 16.77668 },
      { name: "@ラピッドレーザー", assetFile: "345016dad50f59f4bd8d2239b860f6d8.svg", rotationCenterX: 15.07189351136509, rotationCenterY: 17.932680766693863 },
      { name: "@TM-016", assetFile: "44c07a0ed30bfff52e8461f1e005d173.svg", rotationCenterX: 21.056975021379714, rotationCenterY: 27.125335000000007 },
      { name: "@JJ-100", assetFile: "f675dc63d72657dcc845c59bb5c69bd5.svg", rotationCenterX: 24.989292165836417, rotationCenterY: 25.017536349130694 },
      { name: "@BS-000", assetFile: "b6d7008be6adfbf19456eec57e90a6c0.svg", rotationCenterX: 28.37912942535482, rotationCenterY: 22.038464425354846 },
      { name: "@BP-080", assetFile: "abae8500b7bfbe7d9b9c7158cd32f2e1.svg", rotationCenterX: 17.278384197427727, rotationCenterY: 22.880740000000003 },
      { name: "@手榴弾", assetFile: "b2ad9235ecdd807d491fca9bec801f43.svg", rotationCenterX: 20.080644607543945, rotationCenterY: 20.080644607543945 },
      { name: "@ミニ手榴弾", assetFile: "a88d7c0829e0a7e62f3d521d25253a03.svg", rotationCenterX: 15.976244926452637, rotationCenterY: 14.855215072631836 },
      { name: "@フラッシュボム", assetFile: "7a79dab2298ad5b74279e9641deb963d.svg", rotationCenterX: 35.22460000000001, rotationCenterY: 35.22460000000001 },
      { name: "@パワーボム", assetFile: "9b6bdec32a75273012e3c7ff3dd5cef9.svg", rotationCenterX: 17.63687999999999, rotationCenterY: 16.654740000000004 },
      { name: "@ポテトマッシャー", assetFile: "70cc1669f3fcc908bc431129e22d63c7.svg", rotationCenterX: 17.079315185546875, rotationCenterY: 17.072465896606445 },
      { name: "@強化型ポテトマッシャー", assetFile: "0c1aa3c29691aa022b74c7c9caf29ee0.svg", rotationCenterX: 17.688919999999996, rotationCenterY: 18.22236000000001 },
      { name: "@モロトフカクテル", assetFile: "cdfc0c4514518683c15f7bfe734f014a.svg", rotationCenterX: 17.41131591796875, rotationCenterY: 14.1233549118042 },
      { name: "@サンライトボム", assetFile: "523e6377374b0fa1f1c47e5f003b0c34.svg", rotationCenterX: 14.605065000000025, rotationCenterY: 17.16540205395674 },
      { name: "@トリック", assetFile: "d506fb3cf93cce82956ae5dda309fb43.svg", rotationCenterX: 19.77662000000001, rotationCenterY: 20.310587777777755 },
      { name: "@投擲用ナイフ", assetFile: "adf46aacfc50d32d8a0c629077c9bf0d.svg", rotationCenterX: 16.979070000000007, rotationCenterY: 14.48911000000001 },
      { name: "@ポイズンチャクラム", assetFile: "903bd035e2de1ae56b9a92e9f5966708.svg", rotationCenterX: 15.01494836861039, rotationCenterY: 14.831122701107688 },
      { name: "@追尾ミサイル", assetFile: "4ef78de352e0252091104faeedacdb23.svg", rotationCenterX: 20.493470000000002, rotationCenterY: 20.101074002754643 },
      { name: "@つらら", assetFile: "2837bb748861cd90b3846e9ad795875a.svg", rotationCenterX: 17.648817658723686, rotationCenterY: 18.311382588048787 },
      { name: "@ミニタンク", assetFile: "6493fac2d0095e5b0674b0b53b48589f.svg", rotationCenterX: 17.806510000000003, rotationCenterY: 15.180470000000014 },
      { name: "@地雷", assetFile: "87b7cfa25ebece11f7354e033a53beb7.svg", rotationCenterX: 15.478815078735352, rotationCenterY: 15.478815078735352 },
      { name: "@Sマイン", assetFile: "c9249165eada81a272cd2e024b478f6d.svg", rotationCenterX: 15.396852771939848, rotationCenterY: 15.49063000000001 },
      { name: "@ファイヤーマイン", assetFile: "d336021326b961f8a758a4472875993d.svg", rotationCenterX: 17.345646815236705, rotationCenterY: 18.42463336276427 },
      { name: "@パワーマイン", assetFile: "e08c2ddeae5f616b66402a75d08ee0ff.svg", rotationCenterX: 14.21341000000001, rotationCenterY: 14.21341000000001 },
      { name: "@スモークマイン", assetFile: "ee53aaed31bff0b74f74635ec1673bd3.svg", rotationCenterX: 13.804699750363511, rotationCenterY: 14.008933031381133 },
      { name: "@レーザートラップ", assetFile: "434c06af9bc5fd926d27960fad6a59b0.svg", rotationCenterX: 15.652810117666974, rotationCenterY: 15.524804999999986 },
      { name: "@かまくら", assetFile: "030f46e315244b376417a920e7683383.svg", rotationCenterX: 17.858621226452442, rotationCenterY: 16.440344338094746 },
      { name: "@クレイモア", assetFile: "87fc49777930c41f3be7beb98d55f15e.svg", rotationCenterX: 15.037980000000005, rotationCenterY: 17.314790573585356 },
      { name: "@包帯", assetFile: "b885543aa0b8217a0770b3ea2e45c7fb.svg", rotationCenterX: 24.586559295654297, rotationCenterY: 24.586559295654297 },
      { name: "@救急箱", assetFile: "79e5fea3f5572cbd9dd94fbe21e90d2f.svg", rotationCenterX: 16.904169999999993, rotationCenterY: 16.44618 },
      { name: "@シェアパック", assetFile: "59da8eb7863b4715b1aa46a93afc8a80.svg", rotationCenterX: 15.129449844360352, rotationCenterY: 16.641185760498047 },
      { name: "@賢者の石", assetFile: "3f1eea22206b83c23592ce86e1b9e20d.svg", rotationCenterX: 16.012110000000007, rotationCenterY: 17.0539 },
      { name: "@絆創膏", assetFile: "7652da3e2a5c97257020f429a7971b21.svg", rotationCenterX: 15.75, rotationCenterY: 15.75 },
      { name: "@マジックインゴット", assetFile: "391d2d529895cdf48ec31555d037ffcd.svg", rotationCenterX: 19.04302999999993, rotationCenterY: 12.522763670552365 },
      { name: "@メイジジェム", assetFile: "2bf1d5bf362ce19172fc043cb1c96216.svg", rotationCenterX: 20.95804082969363, rotationCenterY: 20.95804082969363 },
      { name: "@ダークオーブ", assetFile: "3341a0ad6c6d71665ce2167f741a32df.svg", rotationCenterX: 20.95804000000001, rotationCenterY: 20.95804000000001 },
      { name: "@マジックワープ", assetFile: "31426be46979074940098fe65d54ae41.svg", rotationCenterX: 15.577149999999989, rotationCenterY: 16.64381499999999 },
      { name: "@シェアバリア", assetFile: "8cd9b16462150767373748ccbdba3b47.svg", rotationCenterX: 19.72095999999999, rotationCenterY: 18.999809999999997 },
      { name: "@回復スプレー", assetFile: "85df5c81b5277ad8fbbf262fc888f84d.svg", rotationCenterX: 17.956099999999992, rotationCenterY: 18.001193562373118 },
      { name: "@リジェネタブレット", assetFile: "f4e068b0b997360e5943befdac1f211f.svg", rotationCenterX: 11.836729999999989, rotationCenterY: 15.702529999999996 },
      { name: "@護身のポーション", assetFile: "9c3b228524bf4ef3fc42d029e2ae7ca4.svg", rotationCenterX: 15.867169999999987, rotationCenterY: 15.841285 },
      { name: "@アーマーポーション", assetFile: "bbae33d21b0524f76e566772e4b43853.svg", rotationCenterX: 14.51163304161156, rotationCenterY: 14.69095999999999 },
      { name: "@視界ポーション", assetFile: "3d83f10c8271277fd517ab2b279b3eb5.svg", rotationCenterX: 13.424245000000013, rotationCenterY: 17.108835 },
      { name: "@灯台", assetFile: "ebc0e56fde61dcf1d76d15f4312941d5.svg", rotationCenterX: 9.236790000000013, rotationCenterY: 19.82289499999999 },
      { name: "@バッテリー", assetFile: "a3f0fcc62c4dc13671f124dae30f9064.svg", rotationCenterX: 16.76805999999999, rotationCenterY: 16.76805999999999 },
      { name: "@雷の塔", assetFile: "744c4f6245300726b30d7fb18b748e2d.svg", rotationCenterX: 11.454549999999955, rotationCenterY: 19.72118499999999 },
      { name: "@爆破の塔", assetFile: "31e57077c7a2ef1a5c61ba7848075959.svg", rotationCenterX: 19.62841457897602, rotationCenterY: 23.084194578975968 },
      { name: "@ライフクリスタル", assetFile: "9793c8e3a5ff28165ecd3afae1485ffa.svg", rotationCenterX: 21.166660000000007, rotationCenterY: 16.656065000000012 },
      { name: "@お祓い棒", assetFile: "f129ed2cbaa3059dfd771b18802dcbc7.svg", rotationCenterX: 16.776990000000012, rotationCenterY: 16.28979000000001 },
      { name: "@力の塗り薬", assetFile: "d0a6e5446b850e44aec392bd76ff5641.svg", rotationCenterX: 10.923388115092678, rotationCenterY: 16.517390514764628 },
      { name: "@スパークリングドリンク", assetFile: "a6e3fc686a4de6c75c14624a294a6f7a.svg", rotationCenterX: 14.368638855383097, rotationCenterY: 15.953460384310745 },
      { name: "@ソードポーション", assetFile: "60106f125ca4ee1ec6bbb3721c4573b1.svg", rotationCenterX: 14.511634124834671, rotationCenterY: 14.690960000000047 },
      { name: "@トリート", assetFile: "092fab71b4efae87ce5e53afda754ac1.svg", rotationCenterX: 20.159445000000034, rotationCenterY: 18.905932777777707 },
      { name: "@幸福のポーチ", assetFile: "8a2014b41e5ee32b5e3c46c9563a5715.svg", rotationCenterX: 13.388172935318067, rotationCenterY: 15.43189517833838 },
      { name: "@アイスブーツ", assetFile: "9c83c2d4a0657593ac15def996ed50e4.svg", rotationCenterX: 19.32357863818197, rotationCenterY: 15.849447535315534 },
      { name: "@力の祭壇", assetFile: "0479ca4aba0bb6fb93715c7db634cbb1.svg", rotationCenterX: 13.727744288173625, rotationCenterY: 16.196633046992105 },
      { name: "@クイックガード", assetFile: "6016cf620bcc9ce286dbefbb22c57188.svg", rotationCenterX: 17.007454999999993, rotationCenterY: 17.007454999999993 },
      { name: "@ラージガード", assetFile: "c211410c2520c134a239357fa63714ff.svg", rotationCenterX: 17.856195000000014, rotationCenterY: 17.858859999999993 },
      { name: "@サークルガード", assetFile: "9413a071bc14ebad1c39dcf4402f98ef.svg", rotationCenterX: 19.85062460669917, rotationCenterY: 19.97718688410913 },
      { name: "@ウォールガード", assetFile: "002775fad8d69e833c2c01f13fc75fea.svg", rotationCenterX: 18.022019999999998, rotationCenterY: 19.643341030678982 },
      { name: "@レーザーガード", assetFile: "0820dd702faef1b5199bae500bc555c6.svg", rotationCenterX: 18.545905000000005, rotationCenterY: 18.545895 },
      { name: "@ポイズンガード", assetFile: "b13a63fa5cb9a3d87af0d0aa63cd814d.svg", rotationCenterX: 18.413690000000003, rotationCenterY: 18.913689999999974 },
      { name: "@ステルスガード", assetFile: "11677f60d17cbfdd3f0e6dbf85f6d4d3.svg", rotationCenterX: 17.91659323529413, rotationCenterY: 19.916587828698226 },
      { name: "@アキュレートスナイパー", assetFile: "fb69f3a1da244a3edc5f58454ecbf945.svg", rotationCenterX: 16.902179999999987, rotationCenterY: 19.171359999999993 },
      { name: "@シールドキャノン", assetFile: "71d9f6ccd0d599c8d671b2c151b26871.svg", rotationCenterX: 20.36434602409068, rotationCenterY: 20.911505508770148 },
      { name: "@シールドバッシュ", assetFile: "14c3698270862fa2b6b89525fc0b8aae.svg", rotationCenterX: 19.777620000000013, rotationCenterY: 21.259269999999987 },
      { name: "@シールドファンネル", assetFile: "9d9f06ffc3fa99d2a7c65506c96040c2.svg", rotationCenterX: 15.403989999999993, rotationCenterY: 15.020100000000014 },
      { name: "@戦車主砲", assetFile: "87c0c7e94f6342fdc7fe47535f56a735.svg", rotationCenterX: 55.17441371468763, rotationCenterY: 20.310024999999996 },
      { name: "@戦車重機関銃", assetFile: "8ff7f2e8a58348fa8239f2af15784d91.svg", rotationCenterX: 19.720679999999987, rotationCenterY: 16.201359999999994 },
      { name: "@戦車発火弾", assetFile: "9abf475d0fd5d9f0f4501b7136c46ab4.svg", rotationCenterX: 20.46658172152209, rotationCenterY: 20.874071651571484 },
      { name: "@怒り", assetFile: "7b2ad0cbaa84c82f6ac33859ba6f2fde.svg", rotationCenterX: 18.168415069580078, rotationCenterY: 18.147354125976562 },
      { name: "@オーバークロック", assetFile: "ff46aa93f2b3d257e8dbad089769b4b8.svg", rotationCenterX: 20.349199999999996, rotationCenterY: 20.851519999999994 },
      { name: "@狙撃ワープ", assetFile: "e94406da285a0ea73ea7b251feed41bf.svg", rotationCenterX: 21.19999999999999, rotationCenterY: 21.19999999999999 },
      { name: "@落石注意", assetFile: "8a55c7f890fa0cf47953a6f6d9497448.svg", rotationCenterX: 18.550064086914062, rotationCenterY: 20.57201639811194 },
      { name: "@トゲトゲブースト", assetFile: "71cc976718f234f6136cf53a5dd336e1.svg", rotationCenterX: 18.503537120764207, rotationCenterY: 20.34145847380225 },
      { name: "@スーパーバリア", assetFile: "ecb351e8efac8b36e18d1cd336f83d82.svg", rotationCenterX: 18.865022816349068, rotationCenterY: 18.84718972233526 },
      { name: "@煙玉", assetFile: "d93ffb3d5eadf6f3f5bed7b50c2449cf.svg", rotationCenterX: 18.117666666666764, rotationCenterY: 16.202041782136234 },
      { name: "@マキビシショット", assetFile: "155e565b4677e8b8aba5fcbb0c9e46fa.svg", rotationCenterX: 19.285773463792083, rotationCenterY: 20.41156028200365 },
      { name: "@ライトニングダッシュ", assetFile: "fbc7ea0d1bb36979b0acec7a8420a14e.svg", rotationCenterX: 20.158972194276686, rotationCenterY: 20.25218000000001 },
      { name: "@アサシン", assetFile: "e77aa5405df43ea3451ea6b7f6124127.svg", rotationCenterX: 20.84550999999999, rotationCenterY: 20.84550999999999 },
      { name: "@魔改造", assetFile: "43a787398a2137a1848965cd9f5b4e5a.svg", rotationCenterX: 20.349189999999993, rotationCenterY: 20.851519999999994 },
      { name: "@近接カウンター", assetFile: "210acea5e4a937edd4cf092231d73359.svg", rotationCenterX: 21.22057000000001, rotationCenterY: 21.22057000000001 },
      { name: "@デストロイヤー", assetFile: "4906584645aabd614308ad9532391420.svg", rotationCenterX: 21.957314999999994, rotationCenterY: 20.474491666666637 },
      { name: "@ヒーリングゾーン", assetFile: "1f2f133edac4dc126f247995412e81c2.svg", rotationCenterX: 13.615960000000001, rotationCenterY: 18.56674000000001 },
      { name: "@神秘のトーテム", assetFile: "0c184b0087b5487df19b3b73eb72eb8d.svg", rotationCenterX: 10.057639999999992, rotationCenterY: 19.039449999999988 },
      { name: "@羽衣の加護", assetFile: "e75aa41d623b74f4839a57ec5f508baa.svg", rotationCenterX: 21.458145000000002, rotationCenterY: 19.924679999999995 },
      { name: "@破壊レーザー", assetFile: "615b6a22e528d772b1459cba39b67681.svg", rotationCenterX: 17.19825553894043, rotationCenterY: 14.289227749375925 },
      { name: "@死神の鎌", assetFile: "6c0b0b4d7162c6d4d2e95414e2d5a179.svg", rotationCenterX: 18.484049999999996, rotationCenterY: 18.091430000000003 },
      { name: "@弾薬箱", assetFile: "a4d2ea646192c407ce3683fc5dc738dc.svg", rotationCenterX: 17.655020000000007, rotationCenterY: 17.314965 },
      { name: "@ハロウィンの魂", assetFile: "f107a5453e3d66b83d9f965e5326177c.svg", rotationCenterX: 14.46085857142856, rotationCenterY: 19.823676843006496 },
      { name: "@スノードーム", assetFile: "f5c0098283f0f00f90981c894a5c2c26.svg", rotationCenterX: 20.424810000000008, rotationCenterY: 20.42480999999998 },
      { name: "@ゴ棒", assetFile: "67be4a44e3d2d910c7f5557dd2fa489c.svg", rotationCenterX: 16.1745088667478, rotationCenterY: 19.08930077967767 },
      { name: "@KIPI", assetFile: "4f2adeb2354a307dd25b362669f7be86.svg", rotationCenterX: 15.531695815578047, rotationCenterY: 17.895393533286978 },
      { name: "+シールドキャノン", assetFile: "71d9f6ccd0d599c8d671b2c151b26871.svg", rotationCenterX: 20.36434602409068, rotationCenterY: 20.911505508770148 },
      { name: "+戦車", assetFile: "21aa07e54bd890f4a2e88d3d82a7ba4a.svg", rotationCenterX: 47.13226710174075, rotationCenterY: 21.660204459408817 },
      { name: "テラァシューター見た目", assetFile: "60a8da88280a99ace5f37ebbf0447dec.svg", rotationCenterX: 20.37227999999999, rotationCenterY: 5.27485999999999 },
      { name: ":スイカSMG", assetFile: "ccf7c1af87a788ec075397aa61374934.svg", rotationCenterX: 19.243294482758586, rotationCenterY: 4.20447999999999 },
      { name: ":AK-47", assetFile: "a82ddb276472ff3f627413b3c7c1e643.svg", rotationCenterX: 55.334489822387724, rotationCenterY: 5.054181388032845 },
      { name: ":FA-MAS", assetFile: "a85457071e33a9c5daf6fa55c3a2d269.svg", rotationCenterX: 25.111088059962952, rotationCenterY: 9.9375 },
      { name: ":コインガン", assetFile: "4c89ad7080b2e3725cd0885320f727a1.svg", rotationCenterX: 10.950423333333305, rotationCenterY: 4.55953161843442 },
      { name: ":銛スナイパー", assetFile: "d1b1c83ea4c1b67e3a4f8bfb9dd41c9a.svg", rotationCenterX: 56.19542000000001, rotationCenterY: 7.591810924590305 },
      { name: ":US-144", assetFile: "1756460a5217a08650d1e9f2dacc4875.svg", rotationCenterX: 3.091199999999958, rotationCenterY: 9.835942499999959 },
      { name: ":BS-0001", assetFile: "71fc5ba92df022ee5dc97ebe8c97ad9f.svg", rotationCenterX: 29.87227999999999, rotationCenterY: 6.785717142857152 },
      { name: "BS-0001エフェクト", assetFile: "ba9411b227e702b240887a6f3efc4b58.svg", rotationCenterX: 8.071428571428555, rotationCenterY: 7.285714285714306 },
      { name: ":BS-0002", assetFile: "e7a8c60b829aff480cd51e33570dda3f.svg", rotationCenterX: 9.21428571428575, rotationCenterY: 9.214285714285722 },
      { name: "BSガード", assetFile: "35c60d12868eb44a3b6e5d74e7daf4dd.svg", rotationCenterX: 24.928570000000036, rotationCenterY: 24.928570000000008 },
      { name: ":ロケット", assetFile: "faa1751f4988ed7fdbcd89a302f3393f.svg", rotationCenterX: 50.26259726798054, rotationCenterY: 5.199003472891178 },
      { name: ":四連ロケットランチャー", assetFile: "b5231b2cb7049234f571ecfde8ad9731.svg", rotationCenterX: 43.50466, rotationCenterY: 5.631930000000011 },
      { name: ":擲弾発射機", assetFile: "5967084e59f92a34118916a368475c9e.svg", rotationCenterX: 13.479150000000004, rotationCenterY: 12.5 },
      { name: ":ネットランチャー", assetFile: "d475979563ba5ce924443449c75bdfbf.svg", rotationCenterX: 10.979150000000004, rotationCenterY: 10 },
      { name: ":バレットミニガン", assetFile: "2b7f2330a3389a07b45f9bb88da0ab1f.svg", rotationCenterX: 41.77198999999996, rotationCenterY: 4.750004999999987 },
      { name: "ボールバズーカ見た目", assetFile: "bc7fcf869298b2866cf045ae71a8dde2.svg", rotationCenterX: 105.74999999999994, rotationCenterY: 105.75 },
      { name: "イオンバズーカ見た目", assetFile: "88054872d634720c127e86e8851295a2.svg", rotationCenterX: 105.74999999999994, rotationCenterY: 105.75 },
      { name: ":スノーボールキャノン", assetFile: "686163e285622656595c5458beb628cc.svg", rotationCenterX: 9, rotationCenterY: 9 },
      { name: ":コンバットライフル", assetFile: "5c7a3bd9225db442635f8bc5a7aa4ad3.svg", rotationCenterX: 21.681483562474142, rotationCenterY: 9.9375 },
      { name: ":ヘキサスコープカスタム", assetFile: "1f8c106ff0d0dbce44d4c5bc52333d98.svg", rotationCenterX: 15.969234973316304, rotationCenterY: 5.954780242580057 },
      { name: ":エンジンライフル", assetFile: "67b077d91e804fbe2c6e4eafef8d2022.svg", rotationCenterX: 57.39536777777778, rotationCenterY: 5.350004999999953 },
      { name: ":ダブルバレルショットガン", assetFile: "71f2d986f0a95197a4c95cdcc7b5d6c1.svg", rotationCenterX: 17.30279999999999, rotationCenterY: 3.7748599999999897 },
      { name: ":手榴弾", assetFile: "31b3d39fc573a38ccc914afd1f11ed69.svg", rotationCenterX: 28.1666666666666, rotationCenterY: 16.989197530864203 },
      { name: ":フラッシュボム", assetFile: "9fbff4d7f9ec3bc602fc3496ffbde74b.svg", rotationCenterX: 26.22460000000001, rotationCenterY: 26.22459999999998 },
      { name: ":パワーボム", assetFile: "38e2cf4c1929506079c3a2aeca801980.svg", rotationCenterX: 26.22460000000001, rotationCenterY: 26.22460000000001 },
      { name: ":ミニ手榴弾", assetFile: "53a5b4b2072630998c2a285ce31a1a26.svg", rotationCenterX: 12.094969163001196, rotationCenterY: 7.808188906456081 },
      { name: ":モロトフカクテル", assetFile: "7494c8f60432c279597d06b0743d94ae.svg", rotationCenterX: 16.022831717342456, rotationCenterY: 6.2178506614481535 },
      { name: ":ポテトマッシャー", assetFile: "474b61c71182699ea2f6286fd8e07fbe.svg", rotationCenterX: 28.70973657925714, rotationCenterY: 7.445703712612811 },
      { name: ":強化型ポテトマッシャー", assetFile: "9037e467ace6d122e5dab98eefd769f7.svg", rotationCenterX: 28.84298000000001, rotationCenterY: 14.936398767016527 },
      { name: ":サンライトボム", assetFile: "a867ccf180293734e599296bd09bb07d.svg", rotationCenterX: 14.470672860275897, rotationCenterY: 14.41240120552834 },
      { name: ":トリック", assetFile: "594dc1b6401bc31082dc2537e323ea23.svg", rotationCenterX: 20.778389999999973, rotationCenterY: 20.808983836873693 },
      { name: ":投擲用ナイフ", assetFile: "a141fdbc7b872e7826ed03fee6dba70f.svg", rotationCenterX: 21.643357608217713, rotationCenterY: 5.297949869741217 },
      { name: "ポイズンチャクラム見た目", assetFile: "dd35eaeabf78850c2a7bb83d11270bd0.svg", rotationCenterX: 17.81694999999999, rotationCenterY: 17.81694999999999 },
      { name: ":追尾ミサイル", assetFile: "d53e70f03ced724a2c53ee0513d4c589.svg", rotationCenterX: 44.398463685395114, rotationCenterY: 10.033849511889429 },
      { name: ":つらら", assetFile: "1789447f07f376ac2858a2bdf05d0349.svg", rotationCenterX: 31.729240353993504, rotationCenterY: 5.693325045617939 },
      { name: ":回復スプレー", assetFile: "3a59fbc9171bec6cbcd02813ef98d8e4.svg", rotationCenterX: 11.606290000000001, rotationCenterY: 8.020559999999989 },
      { name: "地雷 inv", assetFile: "87b7cfa25ebece11f7354e033a53beb7.svg", rotationCenterX: 15.478815078735352, rotationCenterY: 15.478815078735352 },
      { name: "Sマイン inv", assetFile: "ee2ec4fc6e235c91b4dc5e8df26a9ec7.svg", rotationCenterX: 11.328272951078247, rotationCenterY: 11.328272951078276 },
      { name: "ファイヤーマイン見た目", assetFile: "a68738ddd71b8acd826cad58aef2c033.svg", rotationCenterX: 14.927969999999988, rotationCenterY: 14.927970000000045 },
      { name: "パワーマイン見た目", assetFile: "e08c2ddeae5f616b66402a75d08ee0ff.svg", rotationCenterX: 14.21341000000001, rotationCenterY: 14.21341000000001 },
      { name: "スモークマイン見た目", assetFile: "3702a014ec3922ac5ca8fe81efa97e59.svg", rotationCenterX: 11.91515950172419, rotationCenterY: 11.584459057595353 },
      { name: "レーザートラップ見た目", assetFile: "5fd7eda5926ba99b2ba70db5bc59a318.svg", rotationCenterX: 12.87059936523437, rotationCenterY: 13.099999999999994 },
      { name: ":かまくら", assetFile: "94580b0eebfdaff293e86a47b65b47e8.svg", rotationCenterX: 23.623740000000083, rotationCenterY: 23.62373999999997 },
      { name: ":雪玉", assetFile: "4c1b7f6a4e107911baa2ea5373f3e527.svg", rotationCenterX: 10.122396562478457, rotationCenterY: 10 },
      { name: "クレイモア inv", assetFile: "9e06021bcb2966a164dd9280f88966af.svg", rotationCenterX: 11.904560000000004, rotationCenterY: 13.17007000000001 },
      { name: "スイッチボム inv", assetFile: "a29135ad0a17bfe425d943af4f899c55.svg", rotationCenterX: 12.550600000000003, rotationCenterY: 12.55060499999999 },
      { name: ":力の祭壇", assetFile: "642c15541fca3527640ba16781c66d99.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: ":灯台", assetFile: "0b15b672b1bca6b14cd0ce6ed4a0341e.svg", rotationCenterX: 198.5, rotationCenterY: 198.5 },
      { name: ":雷の塔", assetFile: "bd7c1b974a6d83ec956c2c7aff2da0d1.svg", rotationCenterX: 158.56635, rotationCenterY: 158.56635 },
      { name: ":爆破の塔", assetFile: "190b46caa8055c45a126947caa2285bf.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: "Gライフクリスタル", assetFile: "eb1175668c9ec3726b539446a0f88e0e.svg", rotationCenterX: 35.71427499999999, rotationCenterY: 35.71428499999999 },
      { name: "不活性クリスタル", assetFile: "75109e9c2a7ad353fdf52c5df7a33432.svg", rotationCenterX: 14.775962987678952, rotationCenterY: 14.775962987679009 },
      { name: ":ロケットフィスト", assetFile: "fe03f4b11c2dca5ab7330b041eba6be3.svg", rotationCenterX: 25.56396000000001, rotationCenterY: 14.802000555651063 },
      { name: ":マジックスティック", assetFile: "ebca8b4d964d6c68500f7bed55b2a4da.svg", rotationCenterX: 20.156499360259403, rotationCenterY: 4.994117647170441 },
      { name: ":魔法の水", assetFile: "c948234db666686a30c6660e87c1216c.svg", rotationCenterX: 17.588208553908856, rotationCenterY: 4.570549999999997 },
      { name: ":空の魔導書", assetFile: "f1fa5671736c3cd78518365fbb9afb97.svg", rotationCenterX: 21.85119499999999, rotationCenterY: 6.327045785568885 },
      { name: "大地の杖 inv", assetFile: "56faed0f297cf3b4f5b4952d34e31eef.svg", rotationCenterX: 19.519270000000006, rotationCenterY: 19.519270000000006 },
      { name: ":水晶玉", assetFile: "ce0ef4cf683462e5669cc92a76efc1ec.svg", rotationCenterX: 10.707609999999988, rotationCenterY: 10.707609999999988 },
      { name: ":幻夢のハープ", assetFile: "c5cdc393e4bf711ee0025787b80da726.svg", rotationCenterX: 13.02964, rotationCenterY: 16.336839999999995 },
      { name: ":自然の奇跡", assetFile: "ff3b147b38a9279fad651f8258b78f60.svg", rotationCenterX: 23.664330000000007, rotationCenterY: 4.554931205326909 },
      { name: "ラピッドレーザーの光", assetFile: "74ebee1126dbc4c212ef9688fe531c67.svg", rotationCenterX: 9.589523720178533, rotationCenterY: 9.589523720178562 },
      { name: ":ダークオーブ", assetFile: "92803764f7a79d10b1122e01d6adbd98.svg", rotationCenterX: 14.731740000000002, rotationCenterY: 14.731747499999983 },
      { name: "TM-016 B", assetFile: "38043383f54b99e22fb66bc516524040.svg", rotationCenterX: 15.396420000000006, rotationCenterY: 14.89430333333334 },
      { name: "TM-016 S", assetFile: "d8a211e7866b304bab9506193c9c42d3.svg", rotationCenterX: 52.21551500000001, rotationCenterY: 59.884885 },
      { name: ":JJ-100", assetFile: "718100da5997697eb44719b21ab911ba.svg", rotationCenterX: 159.0000000000001, rotationCenterY: 159 },
      { name: ":GBP-080", assetFile: "e9758ee08a71d7f04099fffb9730fe77.svg", rotationCenterX: 55.74999999999997, rotationCenterY: 55.74999999999997 },
      { name: ":Sシェアパック", assetFile: "4b52a05aa5720b57d194fbfdcfaebd39.svg", rotationCenterX: 10.834275952380949, rotationCenterY: 6.8820547619047545 },
      { name: ":シェアバリア", assetFile: "9438747aa1a0980c128ff7911f131a6c.svg", rotationCenterX: 10.753600000000006, rotationCenterY: 10.753629999999987 },
      { name: ":Sシェアバリア", assetFile: "9438747aa1a0980c128ff7911f131a6c.svg", rotationCenterX: 10.753600000000006, rotationCenterY: 10.753629999999987 },
      { name: "Cクイックガード", assetFile: "b17d1c1a0d5698348a905bab6dd1c6ae.svg", rotationCenterX: -11.562547526343792, rotationCenterY: 26.96453651543706 },
      { name: "Cラージガード", assetFile: "6616033a5b22c26d706ace66b9afdc90.svg", rotationCenterX: -8.46110999999999, rotationCenterY: 28.311300865983384 },
      { name: "Sラージガード", assetFile: "122a196920cee0da18dda74735be6d29.svg", rotationCenterX: -8.46111000000002, rotationCenterY: 28.311300865983384 },
      { name: "Cサークルガード", assetFile: "05080f423a48c1fb207fba12df866a10.svg", rotationCenterX: -15.300940000000196, rotationCenterY: 28.601479985574827 },
      { name: "1Sサークルガード", assetFile: "16db07c2238ed2b9567d7fb916ab407d.svg", rotationCenterX: 4.357805000000013, rotationCenterY: 29.456274098990974 },
      { name: "2Sサークルガード", assetFile: "6de228063431910a329d37340173fb6a.svg", rotationCenterX: 4.358482371328478, rotationCenterY: 37.07173520528329 },
      { name: "Gウォールガード", assetFile: "51e97119a706f5cfe2290bbafe1a362a.svg", rotationCenterX: 24.972219999999993, rotationCenterY: 24.972219999999993 },
      { name: "Cレーザーガード", assetFile: "4d101944217ad58c40e8eec7096dec65.svg", rotationCenterX: -6.568186687917205, rotationCenterY: 31.48028653789754 },
      { name: "Cポイズンガード", assetFile: "8119573e979d07cc2269104f4483f2d1.svg", rotationCenterX: -6.4067346031746695, rotationCenterY: 26.25 },
      { name: "Cステルスガード", assetFile: "a7ee3e6f7077d06164f909216a060091.svg", rotationCenterX: -10.202675, rotationCenterY: 25.027780000000007 },
      { name: "ガード欠片見た目", assetFile: "c3097544a8e501c64e3af3599a4bbfaa.svg", rotationCenterX: 7.458691524907863, rotationCenterY: 8.345340749161352 },
      { name: ":アキュレートスナイパー", assetFile: "7592118771b4e5bf2e95219d1cd2cfae.svg", rotationCenterX: 52.19071175374091, rotationCenterY: 7.132787276186633 },
      { name: "シールドキャノン見た目", assetFile: "f2c602dab2266b654d38aea869e2d8ff.svg", rotationCenterX: 62.61110499999998, rotationCenterY: 10.483150000000023 },
      { name: "シールドバッシュ見た目", assetFile: "6658d16e07d37c203be267883b4db11b.svg", rotationCenterX: 129.97550962035515, rotationCenterY: 42.148900000000026 },
      { name: "シールドバッシュエフェクト見た目", assetFile: "e92b0b88a077c389aa07212a5722271c.svg", rotationCenterX: 17.60811000000001, rotationCenterY: 40.900000000000006 },
      { name: "ファンネルポッド", assetFile: "678a8dc4ddf7c801b87cebed4a63c735.svg", rotationCenterX: 26.28268, rotationCenterY: 9.630009999999999 },
      { name: "ファンネルポッドガード", assetFile: "fd0e5258f5a68f30f24f387969c0ea45.svg", rotationCenterX: 27.30000000000001, rotationCenterY: 27.30000000000001 },
      { name: ":シールドファンネル", assetFile: "ac4e52941691be4ed2a864e06402a168.svg", rotationCenterX: 26.191331680203717, rotationCenterY: 8.721249999999998 },
      { name: ":戦車主砲", assetFile: "669ec0066e57ba871cae7bb63baac794.svg", rotationCenterX: 3.750000000000057, rotationCenterY: 3.749994999999984 },
      { name: "戦車重機関銃見た目", assetFile: "15cce9999c500c2419b7936ee3a4e735.svg", rotationCenterX: 2.4999999999999716, rotationCenterY: 2.499965000000003 },
      { name: "戦車発煙弾見た目", assetFile: "4d19f9015a8de8e32f76d995d44fb11e.svg", rotationCenterX: 18.582759857177734, rotationCenterY: 4.850379943847656 },
      { name: "戦車火炎弾見た目", assetFile: "2750338d905a5565ef03f9a8529b8146.svg", rotationCenterX: 18.582759857177734, rotationCenterY: 4.850379943847656 },
      { name: ":Gobo spike", assetFile: "55f46bc8fb07f2d0d7b86842fcce5a83.svg", rotationCenterX: 20.25, rotationCenterY: 9.9375 },
      { name: ":飛び散りボム", assetFile: "b7b9f2b6010708f1dce4124b6728eee4.svg", rotationCenterX: 11.541719999999998, rotationCenterY: 7.445709999999991 },
      { name: ":スパイクボール", assetFile: "ff96c05038962514fbb90a58c6b270a2.svg", rotationCenterX: 18.469233941930412, rotationCenterY: 17.537019392278978 },
      { name: ":デストロイヤー", assetFile: "8d4fc849b5a2b1ccfd403926738e20ac.svg", rotationCenterX: 21.5641149999999, rotationCenterY: 19.357634999999988 },
      { name: "デストロイヤー光", assetFile: "85a1ec45aabd4bbdc02654381ed187d2.svg", rotationCenterX: -32.82257500000003, rotationCenterY: 6.194784999999939 },
      { name: ":デストロイヤーレーザー", assetFile: "a17b682b614a2f77774abac3f2962391.svg", rotationCenterX: 34.12499166666669, rotationCenterY: 4.666666666666686 },
      { name: "バリア見た目", assetFile: "22dd22c0056e0a1c6977c67b1c2f2c4d.svg", rotationCenterX: 105.9433747310805, rotationCenterY: 105.95964531342422 },
      { name: "ヒーリングゾーン本体見た目", assetFile: "e12dd00d41ba41430c8c3d5d954d8b04.svg", rotationCenterX: 132.5000000000001, rotationCenterY: 132.49999999999983 },
      { name: "ヒーリングゾーン見た目", assetFile: "6622e527820f1f71b135cdc4a1585ca8.svg", rotationCenterX: 105.74999999999994, rotationCenterY: 105.74999999999994 },
      { name: "神秘のトーテム本体見た目", assetFile: "a0b2eb8240e86d66d172e6d36f38ffdc.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: "神秘のトーテム見た目", assetFile: "4d7f21481eb19f85f310ac9ccbb2a4ed.svg", rotationCenterX: 105.75, rotationCenterY: 105.75 },
      { name: "死神の鎌見た目", assetFile: "0b58b7fc1d338e8dbde514fad1e35b06.svg", rotationCenterX: 34.90599, rotationCenterY: 8.922200000000004 },
      { name: "マキビシ見た目", assetFile: "aad8e971064b08fe56528ca43c38bc29.svg", rotationCenterX: 11.31586776369764, rotationCenterY: 13.055581188040577 },
      { name: "羽衣の加護見た目", assetFile: "fdc478e94e519d3046dd5b4510be40d2.svg", rotationCenterX: 104.79197613336842, rotationCenterY: 105.55799785792433 },
      { name: ":近接カウンター", assetFile: "19870c18f406a4a4d5961c1d2518a829.svg", rotationCenterX: 54.94394782579772, rotationCenterY: 14.31740429326996 },
      { name: ":Pumpkin soul", assetFile: "51da3cc17889378555e5a7847cf558ae.svg", rotationCenterX: 32.979497612174754, rotationCenterY: 9.063864694041087 },
      { name: ":スノードーム", assetFile: "c7450856514df7aa0c5d809cebeac4b3.svg", rotationCenterX: 133.5, rotationCenterY: 133.5 },
      { name: ":ゴ棒", assetFile: "712fedf05fd3f9d87f7246bcfd7c9fc0.svg", rotationCenterX: 31.119414213135855, rotationCenterY: 4.48965814591574 },
      { name: ":KIPI missile", assetFile: "b34965f425d1cd5ab0d1130a0639c9ee.svg", rotationCenterX: 48.98633878515966, rotationCenterY: 6.728812846487102 },
      { name: "迫撃砲弾見た目", assetFile: "1ee978c9718d3bbf0ba0d82ae3785893.svg", rotationCenterX: 14.41666333333339, rotationCenterY: 14.41666333333336 },
      { name: "ミサイル見た目", assetFile: "ab5b4dd98fc8114ed872b398157ce9e1.svg", rotationCenterX: 30.23966980769228, rotationCenterY: 7.334559999999982 },
      { name: "ジェム波動", assetFile: "c7830be0d13d194ac93e6a8c4a019b8f.svg", rotationCenterX: 100.814055, rotationCenterY: 100.814055 },
      { name: "ジェム波動2", assetFile: "7f80aef36ff65cc67a00fc87c592405e.svg", rotationCenterX: 122.13666499999998, rotationCenterY: 122.13666646071323 },
      { name: ":Money", assetFile: "b9a0a40c8e4c7abcad72acd0304356db.svg", rotationCenterX: 15.277780000000007, rotationCenterY: 15.277777777777771 },
      { name: ":Money star", assetFile: "28ab1684d4d7f679efe9db10bd2cdbae.svg", rotationCenterX: 15.277780000000007, rotationCenterY: 15.277777777777771 },
      { name: ":Tektite", assetFile: "07aef82d92db4238f57cbc9ba34e6fba.svg", rotationCenterX: 20.25, rotationCenterY: 16.333333333333343 },
      { name: ":Present", assetFile: "e275bd6a4af4db1a708bea27896db375.svg", rotationCenterX: 15.277780000000007, rotationCenterY: 15.277780000000007 },
      { name: "サンタ見た目", assetFile: "de4c2240840af9c3c392cdd643e6d6b9.svg", rotationCenterX: 5.488024999999993, rotationCenterY: 11.630518022471279 },
      { name: "爆発見た目", assetFile: "8e510b405a8b4ccd50b804322724233d.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "煙見た目", assetFile: "f8da9bf3fe15e9a0f4b7e4b536ca5c5b.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "スモーク見た目", assetFile: "27ad19a0778342df7112a848471010c6.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "フラッシュ爆発見た目", assetFile: "0076bd2ec873d2572440756e20c11fc6.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "粉雪爆発見た目", assetFile: "84e54a4d1a0b96c8963e8312fe012fa8.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "火炎爆発見た目", assetFile: "82799aab3d96dc0587fa2eed60ea3465.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "ダーク爆発見た目", assetFile: "8621928bf00de552af6321a6d94a854e.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "護身見た目", assetFile: "e08ef381bd87964be6e9550f3932b9b5.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "攻撃見た目", assetFile: "e16d279c38a5071a2ce8ccdd84ae1309.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "速度見た目", assetFile: "e35a1e995d8808686bda07646d4590af.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "シールドエフェクト見た目", assetFile: "571a767cf5eec2c510eeb516d9224bc2.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "視野エフェクト見た目", assetFile: "cd3dfb969b409b2e0eeb0bf08ab71142.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "回復エフェクト見た目", assetFile: "2a95715ca72fcb4d65759b7f8d301fa5.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "自然回復短縮エフェクト見た目", assetFile: "26c5733e818a80caaa1020d0035cded8.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "スパークリングドリンクエフェクト見た目", assetFile: "26794ed47a2563cddd1925a3774b73c4.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "エネルギーエフェクト見た目", assetFile: "68167f2450dd7efbe86951b67eaa32c2.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "毒ガス見た目", assetFile: "f0d3617e737f41b4bcb655679bcc641d.svg", rotationCenterX: 106, rotationCenterY: 106 },
      { name: "弱バリア見た目", assetFile: "6cdc82599c22da1ba4b524c588bcc425.svg", rotationCenterX: 101, rotationCenterY: 101 },
      { name: "鉄球見た目", assetFile: "af3fe7123dd253533bb9059c73ed3c95.svg", rotationCenterX: 106.00000000000003, rotationCenterY: 106.00000000000003 },
      { name: "ネット見た目", assetFile: "d235759e3a8ccec1a4e5f7362979970b.svg", rotationCenterX: 105.7868, rotationCenterY: 105.7868 },
      { name: ":エネルギーボール", assetFile: "814920b76404129040eff3b79d1c715e.svg", rotationCenterX: 14.115345183616398, rotationCenterY: 14.115340000000003 },
      { name: "自キル", assetFile: "ad9573857bdcdc75758fd45056d85da6.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "チームキル", assetFile: "7592c484d829180fabd2b25d52cfb96a.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "他キル", assetFile: "f02ab126e4b56c2339b55909dbb9677e.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "スキル発動", assetFile: "1ba5594e180fbd1ccbe123fbfbfdd667.svg", rotationCenterX: 36.30348587036133, rotationCenterY: 36.30348587036133 },
      { name: "重心付正三角形", assetFile: "d138488941b22c95f03f7a742f1fe91f.svg", rotationCenterX: 17.80769076923073, rotationCenterY: 20.401708076923114 },
      { name: "帰還用ヘリコプター胴体", assetFile: "2496aa6c3fe430e34715c7c91506e181.svg", rotationCenterX: 95.05491794554283, rotationCenterY: 25.526355000000024 },
      { name: "帰還用ヘリコプター羽", assetFile: "6e3ed74d7a825a6e09380b9d4a5092f2.svg", rotationCenterX: 62.01799228333155, rotationCenterY: 60.46927499999998 },
      { name: "Report bell", assetFile: "0b701058dd3e23dfcccf604021e96e7e.svg", rotationCenterX: 14.5, rotationCenterY: 17.16666666666663 },
      { name: "Kill effect", assetFile: "a124d6dbb74fb37dfde34fa9d9397eac.svg", rotationCenterX: 70.92554191489364, rotationCenterY: 15.844017094017119 },
      { name: "狙撃センサー", assetFile: "1adaeef0dbad4e4ec0ce81e665aff3a6.svg", rotationCenterX: 55.75, rotationCenterY: 168.25 },
      { name: "スキルゲージアイコン", assetFile: "e22da51578570615377d8b1bbb8ce5b2.svg", rotationCenterX: 5.604173425748996, rotationCenterY: 8.908004637087515 },
      { name: ":魔剣", assetFile: "19d3250ac7fe5984a69b8bac9de92094.svg", rotationCenterX: 11.585203953414151, rotationCenterY: 4.025565700697086 },
    ];
    this.loadCostumeImages();
    this.sounds = [
      { name: "コイン", assetFile: "65f288cceaea2acbefc24b6fcf26328c.wav" },
      { name: "テクタイト", assetFile: "dbd2ab018683b851fca684d1b1300b08.wav" },
      { name: "やられる", assetFile: "27a4ce867c2ed8d17aa61411838bd238.wav" },
      { name: "復活", assetFile: "3d385bd20b113e45bb61ebd2f0265353.wav" },
      { name: "爆発", assetFile: "b85d7878afadd41fde480f403df2118c.wav" },
      { name: "食らう", assetFile: "f9d7c0281414d973eb610d451b5f0057.wav" },
      { name: "シールド", assetFile: "635ae409e71a531266fe63acc4b4629f.wav" },
      { name: "投げる", assetFile: "0a6413759b7af80b13e07460e252f117.wav" },
      { name: "ワープ", assetFile: "7edfcb8723fa4a5c7fa75b34b019756c.wav" },
      { name: "サブ回復", assetFile: "0f52dd6c15b191df05e0a7fadc536ffa.wav" },
      { name: "倒す", assetFile: "0b8ed98175d929eae66ddd33fc818870.wav" },
      { name: "ピストル", assetFile: "47e26cd0260d4e76cadadcd7b70dc532.wav" },
      { name: "アサルトライフル", assetFile: "1b2135909c92401b97c5060be6509c9c.wav" },
      { name: "マシンガン", assetFile: "b9a2e66191518d9cb48f3b3a019af998.wav" },
      { name: "スナイパーライフル", assetFile: "b3037c156c2f4491e7dae1a4c6857b93.wav" },
      { name: "デストロイヤー", assetFile: "892a5aac2fb072b3c6f87e52510a13e8.wav" },
      { name: "ロケットランチャー", assetFile: "69dbc0c1f34cf667431807ff75f19ef7.wav" },
      { name: "シールドキャノン", assetFile: "7a30e4a0b31216979855b8d0f6d09f88.wav" },
      { name: "シールドバッシュ", assetFile: "571a3064e2f3e437683ed7385f6a33de.wav" },
      { name: "シールドファンネル", assetFile: "9718910517afc41bcdea97ccf13043e1.wav" },
      { name: "ショットガン", assetFile: "7b00f81c9bae12073bb4404e1a42cab7.wav" },
      { name: "ロックオン", assetFile: "ea4adca7250b36fa19439e4626d0ebb9.wav" },
      { name: "火炎放射器", assetFile: "b37ef9fd04d2c53c4fbb9103ee5e4f32.wav" },
      { name: "バフ", assetFile: "bd0b008d0333fa780e214df904586806.wav" },
      { name: "投てき", assetFile: "c759249042b0bf999134f70169995c81.wav" },
      { name: "銛スナイパー", assetFile: "db9684e82b0ae960eba101cb0961f742.wav" },
      { name: "早打ち銃", assetFile: "5f5e8c82bd83a8b9fd9edc32030cbd81.wav" },
      { name: "迫撃砲", assetFile: "1a0664981cae1abcf8aa27d85bd7c19e.wav" },
      { name: "購入", assetFile: "b05e2939fcd2f2fb2a5eee8402013191.wav" },
      { name: "回復", assetFile: "ded43f9689c20dc131459c3d712b8b32.wav" },
      { name: "レーザー", assetFile: "070bfe69d5c432239f5e2e1d5f805819.wav" },
      { name: "ミサイル", assetFile: "bf6911c79a4d6788bdde9cceee2c821b.wav" },
      { name: "ショットスナイパー", assetFile: "86e0f72b04028ed0c046420a84625b87.wav" },
      { name: "ページ移動", assetFile: "6308239aaeffd4d5fc9f4ab3e142cead.wav" },
      { name: "コンバットライフル", assetFile: "7783f507c49e24a211160df64b06f98f.wav" },
      { name: "セレクト", assetFile: "5ae48addb1e7c317b2561171d52991aa.wav" },
      { name: "CS-M", assetFile: "19e47401480dbd3b8448c086266422da.wav" },
      { name: "狙撃センサー", assetFile: "10eed3b68e75c3b8655bbd3968e4a14f.wav" },
      { name: "重ヒット音", assetFile: "20a40630e19e70105292e1e6dc699898.wav" },
      { name: "軽ヒット音", assetFile: "d4f6cc1fdcbb15f1fd1c16c0499ffbeb.wav" },
      { name: "コンパクトサブマシンガン", assetFile: "eb3e140654f0f7b49c44d4104c646887.wav" },
      { name: "ヘキサスコープカスタム", assetFile: "86d3e5cd160a00dd51bc004c7cad7ab2.wav" },
      { name: "FA-MAS", assetFile: "957b5a95c0be38df03f5cfa4d6aadef6.wav" },
      { name: "ヘビーアサルトライフル", assetFile: "d8b67c8f4ed0d00b2fc45657a2b5bd4c.wav" },
      { name: "セミオートライフル", assetFile: "58432fee3a5264dea1afbbfb87302205.wav" },
      { name: "ハンドガン", assetFile: "20d04937eb66721702a0ae953626805e.wav" },
      { name: "バレットミニガン", assetFile: "78565c1d8da80d94096909f61b7ea32a.wav" },
      { name: "ヘリコプター", assetFile: "19389bc0a610c3bca91a7128d96c4c63.wav" },
      { name: "エンジンライフル", assetFile: "3794ae6a1e1d262dcddd253b7b68461e.wav" },
      { name: "ウージー", assetFile: "0f8b0a127b394293d4fbb5c16b9e26ac.wav" },
      { name: "ゼンマイ式ライフル", assetFile: "30176f9fa0b6901814d390ccca0ac438.wav" },
      { name: "タクティカルショットガン", assetFile: "5683133b5883eb14cf768d0825efc21c.wav" },
      { name: "幻夢のハープ", assetFile: "13783ed69c5f2dfb13081e48edc3800c.wav" },
      { name: "空の魔導書", assetFile: "2a6e25a998dae4630cd606ed233b2a8c.wav" },
      { name: "マジックスティック", assetFile: "048920a5f1e35f158c988e31d49c2fd7.wav" },
      { name: "火縄銃", assetFile: "02c6f12d025c8d8bbee094884e1bf185.wav" },
      { name: "スキル満タン", assetFile: "e3f0b80290225024e439f82d7fe85d8d.wav" },
      { name: "スキル使用", assetFile: "0466ff8af5dd1776f1476dda8225dfb9.wav" },
      { name: "ヒールウェーブ", assetFile: "917790c687cf4d9c580bf87d95cb7c24.wav" },
      { name: "回復ヒット音", assetFile: "568fa8eb57430cb7dc92bc739232cc6a.wav" },
      { name: "破壊レーザー", assetFile: "0879bfff8b3506895e7f2b04c5118947.wav" },
      { name: "液晶パネル", assetFile: "85820458c1b5f3faf025920dea3b594d.wav" },
      { name: "大地の杖", assetFile: "24e321f33b545fd96893ea815b00d422.wav" },
      { name: "魔法の水", assetFile: "018161ccf558ec81ae91ba0f4951a08b.wav" },
      { name: "自然の奇跡", assetFile: "9d8f2b61ef8fd19e542a4e96f25fea2a.wav" },
      { name: "水晶玉", assetFile: "0fcbe184b587bc7d79d16338e50fc42e.wav" },
      { name: "バリア", assetFile: "1683f7cbb51c2c88634be9a2894c77a1.wav" },
      { name: "戦車主砲", assetFile: "3673c3ade21222a7c21200520b749723.wav" },
      { name: "戦車重機関銃", assetFile: "d96cd6f6017aaae3b24f002cc5423959.wav" },
      { name: "戦車発火弾", assetFile: "48d5ef98bef922019c2b1eed70d960a9.wav" },
      { name: "走行", assetFile: "206dc0e2c022d31ba8a1e01f26de32cf.wav" },
      { name: "テラァシューター", assetFile: "878ea7b04f1184c99745cf532cc003b2.wav" },
      { name: "擲弾発射機", assetFile: "98c10c75d5bd89c0c4a290a74ff7c725.wav" },
      { name: "斬撃", assetFile: "94f459ac8ffe8df18d98e654607f29d9.wav" },
      { name: "設置", assetFile: "afd0bd7e93aada351617f7a72ec93de2.wav" },
      { name: "シャドウスナイパー", assetFile: "dec4b1fe551de631326ea7262c54dfc8.wav" },
      { name: "Pop", assetFile: "78a4ee4e8b06f7125c97db72e82f5e42.wav" },
      { name: "迫撃砲ロックオン", assetFile: "d4d1282f008d30e72e5c441b5b6861d1.wav" },
      { name: "インベントリ切り替え", assetFile: "77317fc38b8f78f1799eca90ab2177ec.wav" },
      { name: "US-144", assetFile: "a287e1b3df6554cb6d023922122ec9b3.wav" },
      { name: "TM-016", assetFile: "19ba8e097698626d80927345497c1c39.wav" },
      { name: "JJ-100", assetFile: "136232df8f387ae13c834ba7a90d557d.wav" },
      { name: "BS-000", assetFile: "aad82248c2d04bf908238122380e3bf1.wav" },
      { name: "BSガード", assetFile: "9fbc0a7d838bac7111907dcef2dca43e.wav" },
      { name: "スイカSMG", assetFile: "40289e4beb2ff8a3085d8c3f3ccbe44c.wav" },
      { name: "炎の魔導書", assetFile: "83c76d69829bf500ab1ab3f3eb7df740.wav" },
      { name: "ラピッドレーザー", assetFile: "abaa23adb653f72c577ef31aebbaf7c1.wav" },
      { name: "ラピッドレーザー発射", assetFile: "17e27156be44cf6693d5d4dc416dfc5f.wav" },
      { name: "エネルギー", assetFile: "27159330580522b1c00afec254c0aa05.wav" },
      { name: "スノーボールキャノン", assetFile: "265b125d0ac7625a96e8180f3931fc94.wav" },
      { name: "イオンバズーカ", assetFile: "f4f05f10e42ef24c5a6114c86be004a6.wav" },
      { name: "インゴット", assetFile: "a0e90b6d04862136acdb307967819711.wav" },
      { name: "ダークオーブ", assetFile: "e5e69e7711369d553017b261d10e8a21.wav" },
      { name: "ブースト", assetFile: "1f677c90defb2dac32537b31704c9f29.wav" },
      { name: "ガード（小）", assetFile: "bd991e670d9314521cd068806aacef9b.wav" },
      { name: "ガード（大）", assetFile: "f1c45bdf72daec311d469d3dbe75f5a1.wav" },
      { name: "ガード破壊", assetFile: "ff23decf7b0de671001454ed5c4c27e0.wav" },
      { name: "反撃レーザー", assetFile: "a88413f5ae969b0a85fc11bbb50db6a7.wav" },
      { name: "クイックガード", assetFile: "41d34f6d307def7f6a10efa21e9829ef.wav" },
      { name: "ラージガード", assetFile: "ad03b7f74eb3453a3f1189ee236b5433.wav" },
      { name: "サークルガード", assetFile: "3d40e040d360c1f187d33ef85d6efad7.wav" },
      { name: "レーザーガード", assetFile: "67a71970e9532b776dae48c5d2f694cf.wav" },
      { name: "ポイズンガード", assetFile: "f843ebd243221f86b4a6468fd5b03375.wav" },
      { name: "ウォールガード", assetFile: "0cbe28306dedf3b3e024a4ff3ede8e17.wav" },
      { name: "噴霧", assetFile: "3275f2dca423a8911b96f8b9bf94eb26.wav" },
      { name: "ボールバズーカ", assetFile: "86f425213c91421633c1830621429de1.wav" },
      { name: "レーザーキャノン", assetFile: "700e7cb01ca819fab5baf6a3ad50d867.wav" },
      { name: "AK-47", assetFile: "6e054c64e6d9123c10e90e800d4e6d9b.wav" },
      { name: "BP-080", assetFile: "620c397a21370bf1ffc65721a29f84ad.wav" },
      { name: "BPレーザー", assetFile: "80efc54a3083ad318f870e1b4e7c007a.wav" },
      { name: "アキュレートスナイパー", assetFile: "018d5abde9a09653b2f25667588d0c0c.wav" },
      { name: "チャージ完了", assetFile: "ca5eef450749e5d17ca44e9bbf99d660.wav" },
      { name: "チャージ中", assetFile: "86a19231efe401389c95e96209a27017.wav" },
      { name: "起動", assetFile: "0c5509fe65e236eece3c4866b70f9dcc.wav" },
      { name: "招待", assetFile: "edf0e0878677104c978aac619e9589e9.wav" },
      { name: "クイックチャット", assetFile: "f3ea94f779760e8ae3413d42751bd52b.wav" },
      { name: "ジェム破壊", assetFile: "9029c7a2f795011172e3af421b4e4aa9.wav" },
    ];
    this.x = 0;
    this.y = 25;
    this.direction = 90;
    this.size = 0;
    this.visible = false;
  }

  varByName(name: string): any {
    switch (name) {
      case "a": return this.a;
      case "c": return this.c;
      case "b": return this.b;
      case "Temp1": return this.Temp1;
      case "Mouse touch": return this.Mouse_touch;
      case "Clicking": return this.Clicking;
      case "IDX": return this.IDX;
      case "IDY": return this.IDY;
      case "Mouse wheel": return this.Mouse_wheel;
      case "FPS counter": return this.FPS_counter;
      case "Hold click": return this.Hold_click;
      case "d": return this.d;
      case "First number": return this.First_number;
      case "First distance": return this.First_distance;
      case "First type": return this.First_type;
      case "Bomb damage": return this.Bomb_damage;
      case "Bullet damage": return this.Bullet_damage;
      case "e": return this.e;
      case "f": return this.f;
      case "DPS counter": return this.DPS_counter;
      case "Hit ID": return this.Hit_ID;
      case "IF()": return this.IF;
      case "IF T/F": return this.IF_T_F;
      case "IF ACT": return this.IF_ACT;
      case "Attack power": return this.Attack_power;
      case "g": return this.g;
      case "Kill point": return this.Kill_point;
      case "#Touch": return this.Touch;
      case "Hit?": return this.Hit;
      case "a": return this.a_2;
      case "c": return this.c_2;
      case "d": return this.d_2;
      case "b": return this.b_2;
      case "e": return this.e_2;
      case "Temp2": return this.Temp2;
      case "F key": return this.F_key;
      case "Temp3": return this.Temp3;
      case "h": return this.h;
      case "@Bullet team ID": return this.Bullet_team_ID;
      case "i": return this.i;
      case "j": return this.j;
      case "k": return this.k;
      case "Drag x": return this.Drag_x;
      case "Drag y": return this.Drag_y;
      case "Drag touch": return this.Drag_touch;
      case "Match damage": return this.Match_damage;
      case "Dummy X": return this.Dummy_X;
      case "Dummy Y": return this.Dummy_Y;
      case "Chat": return this.Chat;
      case "Frame cutter": return this.Frame_cutter;
      case "Turreting?": return this.Turreting;
      case "Temp4": return this.Temp4;
      case "Bullet wall?": return this.Bullet_wall;
      case "Temp5": return this.Temp5;
      case "OtherCP": return this.OtherCP;
      case "Mud?": return this.Mud;
      case "timer temp": return this.timer_temp;
      default: return 0;
    }
  }

  registerHats(): void {
    this.rt.registerHat(this, "flag", () => this.script1());
    this.rt.registerHat(this, "flag", () => this.script2());
    this.rt.registerHat(this, "key:up arrow", () => this.script3());
    this.rt.registerHat(this, "key:down arrow", () => this.script4());
    this.rt.registerHat(this, "flag", () => this.script5());
    this.rt.registerHat(this, "flag", () => this.script6());
    this.rt.registerHat(this, "flag", () => this.script7());
    this.rt.registerHat(this, "flag", () => this.script8());
    this.rt.registerHat(this, "flag", () => this.script9());
    this.rt.registerHat(this, "flag", () => this.script10());
    this.rt.registerHat(this, "flag", () => this.script11());
    this.rt.registerHat(this, "flag", () => this.script12());
    this.rt.registerHat(this, "flag", () => this.script13());
    this.rt.registerHat(this, "flag", () => this.script14());
    this.rt.registerHat(this, "flag", () => this.script15());
  }

  // hat: event_whenflagclicked (flag)
  *script1(): ScriptGen {
      this.Clicking = "0";
      while (true) {
        if (B(this.rt.mouse.down)) {
          this.Clicking = "1";
          yield { waitUntil: () => B((!B(this.rt.mouse.down))) };
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script2(): ScriptGen {
      this.rt.penLayer.clear();
      yield* this.Set_val();
      if (B(equals(this.Temp2, "0"))) {
        G.ID = "0";
        this.Temp1 = "0";
        while (!B((compare("30", G.ID) < 0))) {
          yield* this.Cloud("0");
          if (B(equals(G.Active_players, this.Temp1))) {
            G.ID = N(G.ID) + N(G.FPS_temp);
          } else {
            this.Temp1 = G.Active_players;
          }
          if (!this.rt.warpActive) yield;
        }
        yield* this.ID_check("1");
        G.Team_ID = G.ID;
        this.Temp2 = "1";
      }
      G.CLOUD.deleteAll();
      if (B((B((B(equals(this.rt.username, "uk-400")) || B(equals(this.rt.username, "kz-104")))) && B(this.rt.keyIsPressed(S("u")))))) {
        yield* this.rt.askGen(S("テストプレイモードにしました。"));
        this.a = "6";
        const _cnt1 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
        for (let _rep1 = 0; _rep1 < _cnt1; _rep1++) {
          G.Character_tree.replace(this.a, G.Character_tree.item((N(this.a) - N(1))));
          this.a = N(this.a) + N(10);
          if (!this.rt.warpActive) yield;
        }
        G.Money = "500";
        G.Tektite = "50";
      }
      this.switchCostume("Font b");
      while (!B(equals(this.costumeNumberName("name"), "Font a"))) {
        this.nextCostume();
        if (!this.rt.warpActive) yield;
      }
      this.a = "0";
      const _cnt2 = Math.max(0, Math.floor(N(G.Bullet_list.length)));
      for (let _rep2 = 0; _rep2 < _cnt2; _rep2++) {
        this.a = N(this.a) + N(1);
        this.b = G.Bullet_list.item(this.a);
        if (!this.rt.warpActive) yield;
      }
      this.a = "0";
      const _cnt3 = Math.max(0, Math.floor(N(G.Item_list.length)));
      for (let _rep3 = 0; _rep3 < _cnt3; _rep3++) {
        this.a = N(this.a) + N(1);
        this.b = G.Item_list.item(this.a);
        if (!this.rt.warpActive) yield;
      }
      this.rt.broadcast(S("Hide title"));
      while (true) {
        yield* this.All((B((compare("400", G.X) < 0)) || B((B((compare(G.X, "400") < 0)) && B((!B((B((B((B(equals(Math.round(N(G.Menu.item(2))), "160")) || B(equals(Math.round(N(G.Menu.item(86))), "160")))) && B(equals(G.Lag_cutter, "1")))) || B(equals(Math.round(N(G.Menu.item(20))), "160"))))))))));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenkeypressed (key:up arrow)
  *script3(): ScriptGen {
      if (B((!B(this.rt.keyIsPressed(S("up arrow")))))) {
        this.Mouse_wheel = "1";
      }
      yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("up arrow"))))) };
  }

  // hat: event_whenkeypressed (key:down arrow)
  *script4(): ScriptGen {
      if (B((!B(this.rt.keyIsPressed(S("down arrow")))))) {
        this.Mouse_wheel = "-1";
      }
      yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("down arrow"))))) };
  }

  // hat: event_whenflagclicked (flag)
  *script5(): ScriptGen {
      G.FPS = "30";
      const _cnt4 = Math.max(0, Math.floor(N(3)));
      for (let _rep4 = 0; _rep4 < _cnt4; _rep4++) {
        yield { waitUntil: () => B((compare("1", this.rt.timer()) < 0)) };
        this.rt.resetTimer();
        if (B((compare(this.FPS_counter, "15") < 0))) {
          G.FPS = "15";
        } else {
          if (B((compare("60", this.FPS_counter) < 0))) {
            G.FPS = "60";
          } else {
            G.FPS = this.FPS_counter;
          }
        }
        this.FPS_counter = "0";
        if (!this.rt.warpActive) yield;
      }
      if (B((compare(G.FPS, "28") < 0))) {
        G.Lag_cutter = "1";
      } else {
        G.Lag_cutter = "0";
      }
      this.timer_temp = "0";
      this.rt.resetTimer();
      while (true) {
        yield { waitUntil: () => B((compare((N(this.timer_temp) + N(1)), this.rt.timer()) < 0)) };
        this.timer_temp = this.rt.timer();
        G.FPS = this.FPS_counter;
        if (B((compare(this.FPS_counter, "15") < 0))) {
          G.FPS = "15";
        } else {
          G.FPS = this.FPS_counter;
        }
        this.FPS_counter = "0";
        this.rt.broadcast(S("1 second"));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script6(): ScriptGen {
      this.FPS_counter = "0";
      while (true) {
        this.FPS_counter = N(this.FPS_counter) + N(1);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script7(): ScriptGen {
      while (true) {
        G.DPS = Math.round(N((N(this.DPS_counter) / N(3))));
        this.DPS_counter = "0";
        yield { waitSeconds: N(3) };
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script8(): ScriptGen {
      G.Scoping = "0";
      while (true) {
        if (B((B(this.rt.keyIsPressed(S("space"))) || B(equals(G.Mobile_2.item(10), "1"))))) {
          G.Menu.replace(21, "100");
          yield* this.Sound("30");
          if (B(equals(G.Scoping, "0"))) {
            G.Scoping = "1";
          } else {
            G.Scoping = "0";
          }
          G.Mobile_2.replace(10, "0");
          yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("space"))))) };
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script9(): ScriptGen {
      G.Lag_cutter = "0";
      while (true) {
        if (B((B(this.rt.keyIsPressed(S("p"))) || B(equals(G.Mobile_2.item(16), "1"))))) {
          if (B(equals(G.Lag_cutter, "0"))) {
            G.Lag_cutter = "1";
          } else {
            G.Lag_cutter = "0";
          }
          G.Mobile_2.replace(16, "0");
          yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("p"))))) };
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script10(): ScriptGen {
      this.F_key = "0";
      while (true) {
        if (B((B((B(this.rt.keyIsPressed(S("f"))) || B(this.rt.keyIsPressed(S("0"))))) || B(equals(G.Mobile_2.item(11), "1"))))) {
          this.F_key = "1";
          G.Mobile_2.replace(11, "0");
          yield { waitUntil: () => B((!B((B(this.rt.keyIsPressed(S("f"))) || B(this.rt.keyIsPressed(S("0"))))))) };
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script11(): ScriptGen {
      G.Object_trigger = "0000000";
      while (true) {
        if (B((!B(equals(G.Object_trigger, "0000000"))))) {
          yield { waitSeconds: N(3) };
          G.Object_trigger = "0000000";
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script12(): ScriptGen {
      G.Dummy_damage = "0";
      while (true) {
        yield* this.Reset_dummy_damage(G.Dummy_damage);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script13(): ScriptGen {
      this.Quick_chat.deleteAll();
      this.Quick_chat.add("13");
      this.Quick_chat.add("14");
      this.Quick_chat.add("04");
      this.Quick_chat.add("15");
      while (true) {
        if (B((B(this.rt.keyIsPressed(S("t"))) || B(equals(G.Mobile_2.item(14), "1"))))) {
          if (B(equals(G.Menu.item(61), "0"))) {
            G.Menu.replace(61, "1");
            G.Menu.replace(63, "-");
          } else {
            G.Menu.replace(61, "0");
          }
          G.Mobile_2.replace(14, "0");
          yield { waitUntil: () => B((B((!B(this.rt.keyIsPressed(S("t"))))) || B((!B(equals(this.Chat, "00")))))) };
        }
        if (B((compare("0", G.Menu.item(72)) < 0))) {
          G.Menu.replace(61, "0");
          while (!B((compare(G.Menu.item(72), "0") < 0))) {
            yield* this.CSM_menu("72", "-1", "C", "0");
            if (!this.rt.warpActive) yield;
          }
        }
        if (B((!B(equals(this.Chat, "00"))))) {
          const _cnt5 = Math.max(0, Math.floor(N((N(45) / N(G.FPS_temp)))));
          for (let _rep5 = 0; _rep5 < _cnt5; _rep5++) {
            if (B((!B(this.Quick_chat.contains(this.Chat))))) {
              if (B((B(this.rt.keyIsPressed(S("z"))) || B(equals(G.Mobile_2.item(17), "1"))))) {
                this.rt.soundPlay("f3ea94f779760e8ae3413d42751bd52b.wav");
                this.Quick_chat.replace(1, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("x"))) || B(equals(G.Mobile_2.item(18), "1"))))) {
                this.rt.soundPlay("f3ea94f779760e8ae3413d42751bd52b.wav");
                this.Quick_chat.replace(2, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("c"))) || B(equals(G.Mobile_2.item(19), "1"))))) {
                this.rt.soundPlay("f3ea94f779760e8ae3413d42751bd52b.wav");
                this.Quick_chat.replace(3, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("v"))) || B(equals(G.Mobile_2.item(20), "1"))))) {
                this.rt.soundPlay("f3ea94f779760e8ae3413d42751bd52b.wav");
                this.Quick_chat.replace(4, this.Chat);
              }
            }
            if (!this.rt.warpActive) yield;
          }
          yield { waitSeconds: N(1.5) };
          this.Chat = "00";
        }
        if (B((B(this.rt.keyIsPressed(S("z"))) || B(equals(G.Mobile_2.item(17), "1"))))) {
          this.Chat = this.Quick_chat.item(1);
        }
        if (B((B(this.rt.keyIsPressed(S("x"))) || B(equals(G.Mobile_2.item(18), "1"))))) {
          this.Chat = this.Quick_chat.item(2);
        }
        if (B((B(this.rt.keyIsPressed(S("c"))) || B(equals(G.Mobile_2.item(19), "1"))))) {
          this.Chat = this.Quick_chat.item(3);
        }
        if (B((B(this.rt.keyIsPressed(S("v"))) || B(equals(G.Mobile_2.item(20), "1"))))) {
          this.Chat = this.Quick_chat.item(4);
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script14(): ScriptGen {
      while (true) {
        yield* this.Reset_val("Sniping player", "1", G.Menu.item(90));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script15(): ScriptGen {
      while (true) {
        yield* this.Reset_val("Team", "2", (N(G.Team.contains((S("1") + S(G.Team_ID)))) - N(0)));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: control_if
  *script16(): ScriptGen {
  }

  // procedure: "Draw text %s %s %s %s"
  *Draw_text(text: any, size: any, position: any, X: any): ScriptGen {
      this.rotationStyle = "don't rotate";
      if (B((B(equals(position, "R")) || B(equals(position, "C"))))) {
        this.setX(-220);
        this.Font_size___Draw.replace(88, "0");
        const _cnt6 = Math.max(0, Math.floor(N(S(text).length)));
        for (let _rep6 = 0; _rep6 < _cnt6; _rep6++) {
          this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
          if (B(equals(letterOf(text, this.Font_size___Draw.item(88)), "`"))) {
            yield* this.Pen_mode();
            this.setX(X);
            this.changeYBy((N(size) * N(-0.28)));
          } else {
            if (B(equals(letterOf(text, this.Font_size___Draw.item(88)), " "))) {
              yield* this.Pen_mode();
              this.changeXBy((N(size) * N(0.08)));
            } else {
              this.switchCostume((S("Font ") + S(letterOf(text, this.Font_size___Draw.item(88)))));
              this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
              yield* this.Pen_mode();
              this.changeXBy((N((N(size) / N(100))) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89)))));
              yield* this.Pen_mode();
              this.changeXBy((N((N((N(size) / N(100))) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))))) + N((N(size) * N(0.02)))));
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
      const _cnt7 = Math.max(0, Math.floor(N(S(text).length)));
      for (let _rep7 = 0; _rep7 < _cnt7; _rep7++) {
        this.Font_size___Draw.replace(88, (N(this.Font_size___Draw.item(88)) + N(1)));
        if (B(equals(letterOf(text, this.Font_size___Draw.item(88)), "`"))) {
          yield* this.Pen_mode();
          this.setX(X);
          this.changeYBy((N(size) * N(-0.28)));
        } else {
          if (B(equals(letterOf(text, this.Font_size___Draw.item(88)), " "))) {
            yield* this.Pen_mode();
            this.changeXBy((N(size) * N(0.08)));
          } else {
            this.switchCostume((S("Font ") + S(letterOf(text, this.Font_size___Draw.item(88)))));
            this.Font_size___Draw.replace(89, this.costumeNumberName("number"));
            yield* this.Pen_mode();
            this.changeXBy((N((N(size) / N(100))) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89)))));
            this.switchCostume(this.Font_size___Draw.item(89));
            this.size = N(size);
            this.stamp();
            yield* this.Pen_mode();
            this.changeXBy((N((N((N(size) / N(100))) * N(this.Font_size___Draw.item(this.Font_size___Draw.item(89))))) + N((N(size) * N(0.02)))));
          }
        }
        if (!this.rt.warpActive) yield;
      }
      this.rotationStyle = "all around";
      this.setX(X);
      yield* this.Pen_mode();
  }

  // procedure: "All %b" (warp)
  *All(UI_closed: any): ScriptGen {
    this.rt.pushWarp();
    try {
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
        if (B(equals(G.Menu.item(115), "1"))) {
          G.Menu.replace(115, "0");
          G.Bullet_wall.deleteAll();
          this.Player_wall.deleteAll();
          this.Gimmick_wall.deleteAll();
          this.a = "0";
          const _cnt8 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep8 = 0; _rep8 < _cnt8; _rep8++) {
            this.b = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.b).length, "1"))) {
              this.b = (S("0") + S(this.b));
            }
            if (B(S("01 02 06 20 21 22 24 25 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              G.Bullet_wall.add(G.Wall___object.item((N(this.a) + N(1))));
            }
            if (B(S("01 04 05 06 08 09 10 11 12 13 16 17 18 20 21 22 24 26 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.Player_wall.add(G.Wall___object.item((N(this.a) + N(1))));
            }
            if (B(S("20 21 22 24 28").toLowerCase().includes(S(this.b).toLowerCase()))) {
              this.Gimmick_wall.add(G.Wall___object.item((N(this.a) + N(1))));
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
        }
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
        if (B((compare("0", G.Menu.item(15)) < 0))) {
          yield* this.CSM_menu("15", "-1", "C", "0");
          if (B((compare(G.Menu.item(15), "0.1") < 0))) {
            this.rt.soundPlay("ded43f9689c20dc131459c3d712b8b32.wav");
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
            if (B((B((B((compare("0", G.Menu.item(56)) < 0)) && B((compare(G.Menu.item(56), "90") < 0)))) || B(equals(G.Menu.item(56), "OK"))))) {
              G.Camera_x = N(G.Camera_x) + N((N((N((N(G.Menu.item(57)) - N(G.X))) - N(G.Camera_x))) / N((N(2) * N((N(G.FPS) / N(34)))))));
              G.Camera_y = N(G.Camera_y) + N((N((N((N(G.Menu.item(58)) - N(G.Y))) - N(G.Camera_y))) / N((N(2) * N((N(G.FPS) / N(34)))))));
              G.Target_zoom = "135";
            } else {
              if (B(equals(G.Mouse_camera_lock, "0"))) {
                this.a = G.Inventory_2.item((N(G.Inventory) + N(1)));
                if (B((B(equals(this.a, "")) || B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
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
                    G.Camera_x = N(G.Camera_x) + N((N((N((N(this.rt.mouse.x) * N(4))) - N(G.Camera_x))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                    G.Camera_y = N(G.Camera_y) + N((N((N((N(this.rt.mouse.y) * N(4))) - N(G.Camera_y))) / N((N(5) * N((N(G.FPS) / N(34)))))));
                    G.Target_zoom = (N(100) + N((N(mathop("sqrt", (N((N(this.rt.mouse.x) * N(this.rt.mouse.x))) + N((N(this.rt.mouse.y) * N(this.rt.mouse.y)))))) / N(12))));
                  } else {
                    if (B(equals(G.Item_list.item(G.Use_Item_ID), G.Inventory_2.item((N(G.Inventory) + N(1)))))) {
                      if (B((B(equals(G.Scoping, "1")) && B(equals(G.Item_list.item((N(G.Use_Item_ID) + N(6))), "1"))))) {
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
          if (B((B(equals(G.gamePad, "0")) || B((B(equals(G.gamePad, "1")) && B((compare("4", mathop("sqrt", (N((N((N(this.rt.mouse.x) - N(G.Menu.item(54)))) * N((N(this.rt.mouse.x) - N(G.Menu.item(54)))))) + N((N((N(this.rt.mouse.y) - N(G.Menu.item(55)))) * N((N(this.rt.mouse.y) - N(G.Menu.item(55))))))))) < 0))))))) {
            if (B(equals(G.Character_2.item((N(G.Character) + N(1))), "The player"))) {
              G.Motion.replace(3, (N(Math.round(N((N(this.direction) / N(45))))) * N(45)));
            } else {
              G.Motion.replace(3, this.direction);
            }
          }
          yield* this.Set_motion();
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
          this.a = mathop("sqrt", (N((N((N(G.X) - N(G.Menu.item(10)))) * N((N(G.X) - N(G.Menu.item(10)))))) + N((N((N(G.Y) - N(G.Menu.item(11)))) * N((N(G.Y) - N(G.Menu.item(11))))))));
          if (B((compare("0.5", this.a) < 0))) {
            yield* this.Sound("10");
            if (B(equals(G.Inventory_2.item(2), "戦車"))) {
              this.rt.soundPlay("206dc0e2c022d31ba8a1e01f26de32cf.wav");
            }
          }
          if (B((B((compare("0.5", this.a) < 0)) || B((compare("0.5", (N(mathop("abs", (N(this.rt.mouse.x) - N(G.Menu.item(54))))) + N(mathop("abs", (N(this.rt.mouse.y) - N(G.Menu.item(55))))))) < 0))))) {
            G.Menu.replace(13, "0");
            G.Menu.replace(54, this.rt.mouse.x);
            G.Menu.replace(55, this.rt.mouse.y);
          } else {
            yield* this.CSM_menu("13", "1", "C", "0");
            if (B((B((B((compare(G.Tutorial.item(2), "2") < 0)) && B((compare("450", G.Menu.item(13)) < 0)))) || B((B((compare("1", G.Tutorial.item(2)) < 0)) && B((compare("10000", G.Menu.item(13)) < 0))))))) {
              this.rt.stopAll();
              return;
            }
          }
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
          if (B(equals(G.Character_name, "Combat Nano"))) {
            if (B((B(equals(G.Scoping, "1")) && B((compare("1", G.Skill_point) < 0))))) {
              this.a = G.Inventory_2.item((N(G.Inventory) + N(3)));
              if (B((compare("6", (N(G.Inventory_2.item((N(G.Inventory) + N(4)))) - N(mathop("abs", this.a)))) < 0))) {
                G.Skill_point = N(G.Skill_point) + N((N(-0.2) * N(G.FPS_temp)));
                if (B((compare("0", this.a) < 0))) {
                  G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(this.a) + N((N(0.6) * N(G.FPS_temp)))));
                } else {
                  G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(this.a) - N((N(0.6) * N(G.FPS_temp)))));
                }
              }
            }
          }
        }
        G.Character_name = G.Character_2.item((N(G.Character) + N(1)));
        G.Mission = G.Character_tree.item((N(G.Tree) + N(4)));
        G.Mouse_camera_lock = "0";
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
        this.a = this.Players_hit.length;
        const _cnt9 = Math.max(0, Math.floor(N((N(this.Players_hit.length) / N(2)))));
        for (let _rep9 = 0; _rep9 < _cnt9; _rep9++) {
          this.a = N(this.a) + N(-2);
          this.Players_hit.replace((N(this.a) + N(2)), (N(this.Players_hit.item((N(this.a) + N(2)))) + N(1)));
          if (B((compare("60", this.Players_hit.item((N(this.a) + N(2)))) < 0))) {
            const _cnt10 = Math.max(0, Math.floor(N(2)));
            for (let _rep10 = 0; _rep10 < _cnt10; _rep10++) {
              this.Players_hit.delete((N(this.a) + N(1)));
              if (!this.rt.warpActive) yield;
            }
          }
          if (!this.rt.warpActive) yield;
        }
        this.Mud = "0";
        yield* this.Hit_wall();
        if (B(UI_closed)) {
          yield* this.CSM_menu("38", "-1", "C", "0");
          G.Buff_effect.deleteAll();
          G.Buff_effect.add("0");
          G.Buff_effect.add((N(1) - N((N(this.Mud) * N(0.2)))));
          const _cnt11 = Math.max(0, Math.floor(N(3)));
          for (let _rep11 = 0; _rep11 < _cnt11; _rep11++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          G.Buff_effect.add("0");
          G.Buff_effect.add("0");
          const _cnt12 = Math.max(0, Math.floor(N(3)));
          for (let _rep12 = 0; _rep12 < _cnt12; _rep12++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("戦車").toLowerCase()))) {
            G.Buff_effect.add("0.1");
          } else {
            G.Buff_effect.add("0.15");
          }
          const _cnt13 = Math.max(0, Math.floor(N(2)));
          for (let _rep13 = 0; _rep13 < _cnt13; _rep13++) {
            G.Buff_effect.add("0");
            if (!this.rt.warpActive) yield;
          }
          G.Buff_effect.add("1");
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
            if (B((B((B(this.rt.keyIsPressed(S("h"))) || B(equals(G.Mobile_2.item(15), "1")))) && B(equals(G.Menu.item(56), "0"))))) {
              G.Menu.replace(56, "300");
              G.Menu.replace(57, (N(G.X) - N(3000)));
              G.Menu.replace(58, G.Y);
              G.Menu.replace(60, G.X);
            }
            if (B(equals(mod(this.Frame_cutter, 300), "0"))) {
              this.a = mathop("floor", (N(this.rt.daysSince2000()) + N(0.2666)));
              this.b = (N((S(letterOf(this.a, (N(S(this.a).length) - N(1)))) + S(letterOf(this.a, S(this.a).length)))) + N((N(letterOf(this.a, S(this.a).length)) - N(letterOf(this.a, (N(S(this.a).length) - N(1)))))));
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
            this.a = G.Buff_Debuff.length;
            const _cnt14 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let _rep14 = 0; _rep14 < _cnt14; _rep14++) {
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
                    const _cnt15 = Math.max(0, Math.floor(N(G.Buff_effect.length)));
                    for (let _rep15 = 0; _rep15 < _cnt15; _rep15++) {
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
                  G.Menu.replace(7, (N(10) * N(mathop("abs", this.d_2))));
                  if (B((compare("100", G.Menu.item(7)) < 0))) {
                    G.Menu.replace(7, "100");
                  }
                  G.Menu.replace(8, "5");
                }
              }
              if (B((compare(G.Buff_Debuff.item(this.a), "1") < 0))) {
                if (B((!B(equals(G.Buff.item((N(this.c) + N(3))), "0"))))) {
                  this.d = "0";
                  this.e = "";
                  const _cnt16 = Math.max(0, Math.floor(N((N(S(G.Buff.item((N(this.c) + N(1)))).length) - N(1)))));
                  for (let _rep16 = 0; _rep16 < _cnt16; _rep16++) {
                    this.d = N(this.d) + N(1);
                    this.e = (S(this.e) + S(letterOf(G.Buff.item((N(this.c) + N(1))), this.d)));
                    if (!this.rt.warpActive) yield;
                  }
                  yield* this.Put_buff((S(this.e) + S((N(letterOf(G.Buff.item((N(this.c) + N(1))), S(G.Buff.item((N(this.c) + N(1)))).length)) - N(1)))), G.Buff.item((N(this.c) + N(3))));
                }
                const _cnt17 = Math.max(0, Math.floor(N(2)));
                for (let _rep17 = 0; _rep17 < _cnt17; _rep17++) {
                  G.Buff_Debuff.delete((N(this.a) - N(1)));
                  if (!this.rt.warpActive) yield;
                }
              }
              this.a = N(this.a) + N(-2);
              if (!this.rt.warpActive) yield;
            }
          } else {
            this.a = G.Buff_Debuff.length;
            const _cnt18 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let _rep18 = 0; _rep18 < _cnt18; _rep18++) {
              this.b = G.Buff_Debuff.item(this.a);
              G.Buff_Debuff.replace(this.a, (N(G.Buff_Debuff.item(this.a)) - N(G.FPS_temp)));
              this.c = G.Buff_Debuff.item((N(this.a) - N(1)));
              if (B((compare(G.Buff_Debuff.item(this.a), "1") < 0))) {
                const _cnt19 = Math.max(0, Math.floor(N(2)));
                for (let _rep19 = 0; _rep19 < _cnt19; _rep19++) {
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
        const _cnt20 = Math.max(0, Math.floor(N(7)));
        for (let _rep20 = 0; _rep20 < _cnt20; _rep20++) {
          this.a = N(this.a) + N(1);
          this.b = (S(this.b) + S((N(Math.round(N(G.Motion.item(this.a)))) + N(500))));
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        this.a = "0";
        this.b = "";
        const _cnt21 = Math.max(0, Math.floor(N(9)));
        for (let _rep21 = 0; _rep21 < _cnt21; _rep21++) {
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
        const _cnt22 = Math.max(0, Math.floor(N(6)));
        for (let _rep22 = 0; _rep22 < _cnt22; _rep22++) {
          this.a = N(this.a) + N(1);
          this.b = (S(this.b) + S(G.My_hit.item(this.a)));
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        yield* this.Data_cut_3_to_2(G.Hide_ghost);
        yield* this.Data_cut_3_to_2(G.Sound);
        if (B((compare("16", S(this.rt.username).length) < 0))) {
          this.a = random(0, 9);
        } else {
          this.a = random(0, mathop("ceiling", (N(S(this.rt.username).length) / N(2))));
        }
        this.Temp1_2.add((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(1)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(2)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(3)))) + S((S(letterOf(G.User_ID, (N((N(this.a) * N(4))) + N(4)))) + S(this.a)))))))));
        this.Temp1_2.add((N(equals(G.Inventory_2.item((N(G.Inventory) + N(3))), G.Inventory_2.item((N(G.Inventory) + N(4))))) - N(0)));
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
          const _cnt23 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
          for (let _rep23 = 0; _rep23 < _cnt23; _rep23++) {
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
        G.World_timer = (N(mod(mathop("floor", (N(this.rt.daysSince2000()) * N(8640000))), 90000)) + N(10000));
        this.a = (N(mod((N((N(G.World_timer) - N(G.Menu.item(108)))) + N(45000)), 89999)) - N(45000));
        G.Menu.replace(107, (N(mathop("floor", (N((N(G.X) - N(G.Menu.item(107)))) / N(this.a)))) + N(50)));
        G.Menu.replace(108, (N(mathop("floor", (N((N(G.Y) - N(G.Menu.item(108)))) / N(this.a)))) + N(50)));
        if (B((!B((B(equals(S(G.Menu.item(107)).length, "2")) && B(equals(S(G.Menu.item(108)).length, "2"))))))) {
          G.Menu.replace(107, "50");
          G.Menu.replace(108, "50");
        }
        G.Cloud_data = (S(G.ID) + S((S(G.World_timer) + S((S(G.Version) + S((S((N(Math.round(N(G.X))) + N(5000))) + S((S((N(Math.round(N(G.Y))) + N(5000))) + S((S(this.Temp1_2.item(1)) + S((S(G.Team_ID) + S((S((N(G.Laser_sight_length) + N(1000))) + S((S(this.Temp1_2.item(2)) + S((S((N((N(G.Character) / N(15))) + N(10))) + S((S((N((B(equals(G.Not_hit, "1")) || B(equals(G.Buff_effect.item(12), "1")))) - N(0))) + S((S(G.Use_item) + S((S(G.Hiding) + S((S(this.Temp1_2.item(4)) + S((S(this.Temp1_2.item(3)) + S((S((N(Math.round(N(G.Health))) + N(2000))) + S((S((N(Math.round(N(G.Max_health))) + N(2000))) + S((S(this.Temp1_2.item(5)) + S((S(Math.round(N((N((N(this.Attack_power) * N(100))) + N(100))))) + S((S(G.Special_skin) + S((S(G.Scoping) + S((S(this.Temp1_2.item(7)) + S((S(G.Team_color) + S((S(G.Team_menu) + S((S((N(Math.round(N(G.Skill_point))) + N(100))) + S((S(G.Lock_on_player) + S((S(G.Object_trigger) + S((S(G.Menu.item(65)) + S((S(this.Chat) + S((S(this.Temp1_2.item(8)) + S((S(this.Turreting) + S((S(G.Special_weapon) + S((S((N(Math.round(N(G.Pet_x))) + N(500))) + S((S((N(Math.round(N(G.Pet_y))) + N(500))) + S((S((N(mod(Math.round(N(G.Pet_direction)), 360)) + N(500))) + S((S((N(Math.round(N(G.Pet_animation))) + N(100))) + S((S(G.Menu.item(105)) + S((S(G.Menu.item(106)) + S((S(G.Menu.item(107)) + S((S(G.Menu.item(108)) + S((S(G.Menu.item(111)) + S((S(this.Temp1_2.item(9)) + S(this.Temp1_2.item(6)))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))));
        G.Menu.replace(107, G.X);
        G.Menu.replace(108, G.Y);
        G.Menu.replace(109, G.World_timer);
        G.Lock_on_player = "0000";
        this.Turreting = "0";
        G.Menu.replace(52, "0");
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
        if (B(equals(G.Buff_effect.item(13), "0"))) {
          yield* this.Draw_square();
        }
        yield* this.Draw_wall___object((N(103) * N(G.Zoom_temp)), (N(6) * N((N(G.Zoom) / N(100)))), (N(5) * N((N(G.Zoom) / N(100)))), (N(G.All_camera_x) / N(50)), (N(G.All_camera_y) / N(50)), (N(50) * N(G.Zoom_temp)));
        if (B(equals(G.TEAMMODE, "0"))) {
          if (B(equals(G.SURVIVAL, "0"))) {
            yield* this.Draw_map_object((N((N(3200) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(0) - N(G.All_camera_y))) * N(G.Zoom_temp)), "0");
          }
        } else {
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
        yield* this.Laser_sight_2();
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
          if (B((B(equals(G.Character_name, "Golden Bot")) && B((B((!B(equals(G.Sniping_player, "0000")))) && B((compare("400", G.X) < 0))))))) {
            this.a = mod(Math.round(N((N(this.rt.timer()) * N(10)))), 8);
            if (B((compare(this.a, "4") < 0))) {
              this.gotoXY(0, 0);
              this.pointInDirection(90);
              this.switchCostume("狙撃センサー");
              this.size = N(100);
              this.stamp();
              if (B(equals(G.Menu.item(47), "0"))) {
                this.rt.soundPlay("10eed3b68e75c3b8655bbd3968e4a14f.wav");
              }
              G.Menu.replace(47, "1");
            } else {
              G.Menu.replace(47, "0");
            }
            yield* this.Pen_mode();
          }
          this.gotoXY(-232, -133);
          if (B(equals(G.Special_weapon, "1"))) {
            this.Temp1 = G.Special_weapon_2.item((N(G.Special_weapon_2.itemNum(G.Inventory_2.item(2))) + N(2)));
            this.Temp2 = "0";
            const _cnt24 = Math.max(0, Math.floor(N(5)));
            for (let _rep24 = 0; _rep24 < _cnt24; _rep24++) {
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
        this.a = (N((N(this.rt.daysSince2000()) * N(86400))) - N(G.Menu.item(49)));
        if (B((B((B((!B((compare("400", G.X) < 0)))) && B((compare("7200", this.a) < 0)))) || B((B((compare("400", G.X) < 0)) && B((compare("1", this.a) < 0))))))) {
          if (B(equals(G.Creator, "0"))) {
            this.rt.stopAll();
            return;
          }
        }
        G.Menu.replace(49, (N(this.rt.daysSince2000()) * N(86400)));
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

  // procedure: "Cloud %s" (warp)
  *Cloud(Save: any): ScriptGen {
    this.rt.pushWarp();
    try {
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
        this.a = "0";
        this.c = "0";
        const _cnt25 = Math.max(0, Math.floor(N(this.Cloud_check.length)));
        for (let _rep25 = 0; _rep25 < _cnt25; _rep25++) {
          this.a = N(this.a) + N(1);
          if (B(equals(this.Cloud_check.item(this.a), ""))) {
            if (B((!B(equals(G.CLOUD.item((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(1))), ""))))) {
              G.CLOUD.replace((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(1)), "");
            }
          } else {
            this.Cloud_check.replace(this.a, (N(this.Cloud_check.item(this.a)) + N(G.FPS_temp)));
            if (B((compare("90", this.Cloud_check.item(this.a)) < 0))) {
              this.b = "0";
              const _cnt26 = Math.max(0, Math.floor(N(G.Number_of_data)));
              for (let _rep26 = 0; _rep26 < _cnt26; _rep26++) {
                this.b = N(this.b) + N(1);
                G.CLOUD.replace((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(this.b)), "");
                if (!this.rt.warpActive) yield;
              }
              this.Cloud_check.replace(this.a, "");
            }
          }
          if (!this.rt.warpActive) yield;
        }
        this.a = "1";
        G.IDs.deleteAll();
        G.ID_num.deleteAll();
        const _cnt27 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
        for (let _rep27 = 0; _rep27 < _cnt27; _rep27++) {
          if (B((!B(equals(G.CLOUD.item(this.a), ""))))) {
            G.IDs.add(G.CLOUD.item(this.a));
            G.ID_num.add(this.a);
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        G.Active_players = G.IDs.length;
        this.a = "0";
        const _cnt28 = Math.max(0, Math.floor(N((N(this.Players_shot.length) / N(2)))));
        for (let _rep28 = 0; _rep28 < _cnt28; _rep28++) {
          this.a = N(this.a) + N(2);
          this.Players_shot.replace(this.a, (N(this.Players_shot.item(this.a)) + N(G.FPS_temp)));
          if (B((compare("150", this.Players_shot.item(this.a)) < 0))) {
            const _cnt29 = Math.max(0, Math.floor(N(2)));
            for (let _rep29 = 0; _rep29 < _cnt29; _rep29++) {
              this.Players_shot.delete((N(this.a) - N(1)));
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) + N(-2);
          }
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(mod(G.Frame, 3), "0"))) {
          this.a = "0";
          const _cnt30 = Math.max(0, Math.floor(N((N(this.Team_chat.length) / N(4)))));
          for (let _rep30 = 0; _rep30 < _cnt30; _rep30++) {
            this.a = N(this.a) + N(4);
            this.Team_chat.replace(this.a, (N(this.Team_chat.item(this.a)) - N((N(3) * N(G.FPS_temp)))));
            if (B((compare(this.Team_chat.item(this.a), "0") < 0))) {
              const _cnt31 = Math.max(0, Math.floor(N(4)));
              for (let _rep31 = 0; _rep31 < _cnt31; _rep31++) {
                this.Team_chat.delete((N(this.a) - N(3)));
                if (!this.rt.warpActive) yield;
              }
              this.a = N(this.a) + N(-4);
            }
            if (!this.rt.warpActive) yield;
          }
          this.a = "0";
          const _cnt32 = Math.max(0, Math.floor(N((N(this.Skill_counter.length) / N(3)))));
          for (let _rep32 = 0; _rep32 < _cnt32; _rep32++) {
            this.Skill_counter.replace((N(this.a) + N(3)), (N(this.Skill_counter.item((N(this.a) + N(3)))) - N((N(3) * N(G.FPS_temp)))));
            if (B((compare(this.Skill_counter.item((N(this.a) + N(3))), "0") < 0))) {
              const _cnt33 = Math.max(0, Math.floor(N(3)));
              for (let _rep33 = 0; _rep33 < _cnt33; _rep33++) {
                this.Skill_counter.delete((N(this.a) + N(1)));
                if (!this.rt.warpActive) yield;
              }
              this.a = N(this.a) + N(-3);
            }
            this.a = N(this.a) + N(3);
            if (!this.rt.warpActive) yield;
          }
        }
        this.a = "0";
        G.Menu.replace(87, "0");
        const _cnt34 = Math.max(0, Math.floor(N((N(G.Blocked_player.length) / N(3)))));
        for (let _rep34 = 0; _rep34 < _cnt34; _rep34++) {
          G.Blocked_player.replace((N(this.a) + N(3)), (N(G.Blocked_player.item((N(this.a) + N(3)))) + N(G.FPS_temp)));
          if (B((B((compare("5", G.Active_players) < 0)) && B((compare((N((N(mathop("ceiling", (N((N(G.Active_players) / N(3))) * N(2)))) - N(1))) * N(2)), S(G.Blocked_player.item((N(this.a) + N(2)))).length) < 0))))) {
            if (B(equals((S("#") + S(G.Menu.item(85))), G.Blocked_player.item((N(this.a) + N(1)))))) {
              G.Menu.replace(87, "1");
            }
            this.b = (S(letterOf(G.Blocked_player.item((N(this.a) + N(1))), 2)) + S((S(letterOf(G.Blocked_player.item((N(this.a) + N(1))), 3)) + S((S(letterOf(G.Blocked_player.item((N(this.a) + N(1))), 4)) + S(letterOf(G.Blocked_player.item((N(this.a) + N(1))), 5)))))));
            if (B((!B(G.CSPID.contains(this.b))))) {
              G.CSPID.add(this.b);
            }
          }
          if (B((compare("9000", G.Blocked_player.item((N(this.a) + N(3)))) < 0))) {
            const _cnt35 = Math.max(0, Math.floor(N(3)));
            for (let _rep35 = 0; _rep35 < _cnt35; _rep35++) {
              G.Blocked_player.delete((N(this.a) + N(1)));
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) + N(-3);
          }
          this.a = N(this.a) + N(3);
          if (!this.rt.warpActive) yield;
        }
        this.a = "2";
        this.b = G.ID_num.item(G.IDs.itemNum(G.ID));
        const _cnt36 = Math.max(0, Math.floor(N((N(this.Player_movement.length) / N(4)))));
        for (let _rep36 = 0; _rep36 < _cnt36; _rep36++) {
          this.c = this.Player_movement.item((N(this.a) + N(1)));
          this.f = (N(this.Player_movement.item(this.a)) + N(this.c));
          this.e = G.CLOUD.item(this.f);
          this.d = (N(this.Player_movement.item((N(this.a) + N(2)))) - N(this.e));
          if (B((B((compare(mathop("abs", this.d), "2") < 0)) || B(equals((N(this.b) - N(1)), this.Player_movement.item(this.a)))))) {
            G.CLOUD.replace(this.f, (N(this.d) + N(this.e)));
            const _cnt37 = Math.max(0, Math.floor(N(4)));
            for (let _rep37 = 0; _rep37 < _cnt37; _rep37++) {
              this.Player_movement.delete((N(this.a) - N(1)));
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) + N(-4);
          } else {
            if (B((B(equals(this.c, "5")) || B((B(equals(this.c, "8")) || B(equals(this.c, "11"))))))) {
              this.g = (N((N(mod((N(this.d) + N(180)), 360)) - N(180))) / N(2.6));
            } else {
              this.g = (N(this.d) / N(2));
            }
            this.g = (N(this.g) * N(G.FPS_temp));
            if (B((compare(mathop("abs", this.d), mathop("abs", this.g)) < 0))) {
              this.g = this.d;
            }
            G.CLOUD.replace(this.f, (N(this.e) + N(this.g)));
          }
          this.a = N(this.a) + N(4);
          if (!this.rt.warpActive) yield;
        }
        G.CLOUD.replace((N(this.b) + N(2)), G.X);
        G.CLOUD.replace((N(this.b) + N(3)), G.Y);
        this.a = "3";
        const _cnt38 = Math.max(0, Math.floor(N(7)));
        for (let _rep38 = 0; _rep38 < _cnt38; _rep38++) {
          this.a = N(this.a) + N(1);
          this.c = (N(this.b) + N(this.a));
          this.d = (N(G.Motion.item((N(this.a) - N(1)))) - N(G.CLOUD.item(this.c)));
          if (B((B(equals(this.a, "4")) || B((B(equals(this.a, "7")) || B(equals(this.a, "10"))))))) {
            this.d = (N(mod((N(this.d) + N(180)), 360)) - N(180));
          }
          G.CLOUD.replace(this.c, (N(G.CLOUD.item(this.c)) + N((N((N(this.d) / N(2.6))) * N(G.FPS_temp)))));
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(Save, "1"))) {
          if (B(equals(S(G.ID).length, "4"))) {
            this.Temp1 = random(1, 10);
            if (B(equals(this.Temp1, "1"))) {
              G.cloudSet("☁ CLOUD1", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "2"))) {
              G.cloudSet("☁ CLOUD2", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "3"))) {
              G.cloudSet("☁ CLOUD3", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "4"))) {
              G.cloudSet("☁ CLOUD4", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "5"))) {
              G.cloudSet("☁ CLOUD5", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "6"))) {
              G.cloudSet("☁ CLOUD6", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "7"))) {
              G.cloudSet("☁ CLOUD7", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "8"))) {
              G.cloudSet("☁ CLOUD8", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "9"))) {
              G.cloudSet("☁ CLOUD9", G.Cloud_data);
            }
            if (B(equals(this.Temp1, "10"))) {
              G.cloudSet("☁ CLOUD10", G.Cloud_data);
            }
          }
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Pick up user name [b,c] %s %s"
  *Pick_up_user_name__b_c(number: any, data: any): ScriptGen {
      this.b = N(this.b) + N(-1);
      if (B((!B(equals(number, "b"))))) {
        this.b = number;
      }
      this.c = "";
      const _cnt39 = Math.max(0, Math.floor(N(2)));
      for (let _rep39 = 0; _rep39 < _cnt39; _rep39++) {
        if (B(equals((S(letterOf(data, (N(this.b) + N(1)))) + S(letterOf(data, (N(this.b) + N(2))))), "00"))) {
          this.c = (S(this.c) + S("="));
        } else {
          this.switchCostume((N((S(letterOf(data, (N(this.b) + N(1)))) + S(letterOf(data, (N(this.b) + N(2)))))) - N(10)));
          this.c = (S(this.c) + S(letterOf(this.costumeNumberName("name"), 6)));
        }
        this.b = N(this.b) + N(2);
        if (!this.rt.warpActive) yield;
      }
      this.c = (S(this.c) + S(letterOf(data, (N(this.b) + N(1)))));
  }

  // procedure: "Button"
  *Button(): ScriptGen {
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
              this.rt.soundPlay("77317fc38b8f78f1799eca90ab2177ec.wav");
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
          this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            const _cnt40 = Math.max(0, Math.floor(N(7)));
            for (let _rep40 = 0; _rep40 < _cnt40; _rep40++) {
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
          if (B(equals(this.Mouse_touch, "Spawn area"))) {
            if (B((compare(G.Menu.item(92), "0") < 0))) {
              this.rt.soundPlay("7edfcb8723fa4a5c7fa75b34b019756c.wav");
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
              this.rt.soundPlay("d4d1282f008d30e72e5c441b5b6861d1.wav");
              G.Object_trigger = this.Touch;
            }
          }
          if (B(S(this.Mouse_touch).toLowerCase().includes(S("Inventory mode").toLowerCase()))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Shield = "0";
            G.Health_timer = "0";
            this.a = letterOf(this.Mouse_touch, S(this.Mouse_touch).length);
            this.Inventory_mode.replace(1, this.a);
            if (B((!B(equals(this.Inventory_mode.item((N(this.a) + N(1))), ""))))) {
              G.Character = (N(this.Inventory_mode.item((N(this.a) + N(1)))) * N(15));
              G.Special_skin = this.Inventory_mode.item((N(this.a) + N(4)));
              G.Inventory_2.deleteAll();
              this.b = (N(7) + N((N((N(this.a) - N(1))) * N(30))));
              const _cnt41 = Math.max(0, Math.floor(N(30)));
              for (let _rep41 = 0; _rep41 < _cnt41; _rep41++) {
                this.b = N(this.b) + N(1);
                G.Inventory_2.add(this.Inventory_mode.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              G.Inventory_2.add("1");
            }
          }
          if (B(equals(this.Mouse_touch, "Player profile"))) {
            if (B(equals(G.Menu.item(19), "0"))) {
              this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
              G.Menu.replace(19, this.Touch);
            }
          }
          if (B(equals(this.Mouse_touch, "Close profile"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            if (B(equals(G.Mobile, "0"))) {
              G.Mobile = "1";
            } else {
              G.Mobile = "0";
            }
          }
          if (B(equals(this.Mouse_touch, "Chat menu"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Menu.replace(63, (N(this.Touch) - N(1)));
            G.Menu.replace(91, "0");
          }
          if (B(equals(this.Mouse_touch, "Chat button"))) {
            G.Menu.replace(61, "0");
            this.Chat = (S(G.Menu.item(63)) + S(this.Touch));
          }
          if (B(equals(this.Mouse_touch, "Chat page"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Menu.replace(25, this.Touch);
          }
          if (B(equals(this.Mouse_touch, "Pet buy"))) {
            this.rt.soundPlay("b05e2939fcd2f2fb2a5eee8402013191.wav");
            G.Money = N(G.Money) + N((N(0) - N(G.Pet_data.item((N((N(G.Menu.item(25)) * N(10))) + N(2))))));
            G.Pet_data.replace((N((N(G.Menu.item(25)) * N(10))) + N(3)), "1");
          }
          if (B(equals(this.Mouse_touch, "Pet remove"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Select_pet = "-1";
          }
          if (B(equals(this.Mouse_touch, "Pet set"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Select_pet = G.Menu.item(25);
          }
          if (B(equals(this.Mouse_touch, "Computer right"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Menu.replace(96, (N(G.Menu.item(96)) + N(1)));
            if (B((compare("4", G.Menu.item(96)) < 0))) {
              G.Menu.replace(96, "0");
            }
          }
          if (B(equals(this.Mouse_touch, "Computer left"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Menu.replace(96, (N(G.Menu.item(96)) - N(1)));
            if (B((compare(G.Menu.item(96), "0") < 0))) {
              G.Menu.replace(96, "4");
            }
          }
          if (B(equals(this.Mouse_touch, "First UI weapon"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            if (B((compare(this.Touch, this.Starter.itemNum("")) < 0))) {
              this.Starter.replace((N(this.Starter.length) - N(1)), this.Touch);
            } else {
              this.Starter.replace("last", this.Touch);
            }
          }
          if (B(equals(this.Mouse_touch, "Character info start"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Menu.replace(76, "1");
          }
          if (B(equals(this.Mouse_touch, "Character info"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            if (B(equals(G.Menu.item(25), "1"))) {
              G.Menu.replace(25, "2");
            } else {
              G.Menu.replace(25, "1");
            }
          }
          if (B(equals(this.Mouse_touch, "Character special skin"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            if (B(equals(G.Special_skin, "0"))) {
              G.Special_skin = "1";
            } else {
              G.Special_skin = "0";
            }
          }
          if (B(equals(this.Mouse_touch, "Character set"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Character = (N((N(this.Touch) / N(10))) * N(15));
            G.Special_skin = "0";
            G.Shield = "0";
            G.Health_timer = "0";
          }
          if (B(equals(this.Mouse_touch, "Shop buy"))) {
            if (B(equals(Math.round(N(G.Menu.item(20))), "160"))) {
              if (B(equals(G.Menu.item(19), "6"))) {
                this.Temp1 = (N(G.Tektite) + N(1));
              } else {
                this.Temp1 = (N(G.Money) + N(1));
              }
              if (B((compare(this.Touch, this.Temp1) < 0))) {
                this.rt.soundPlay("b05e2939fcd2f2fb2a5eee8402013191.wav");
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
          if (B(equals(this.Mouse_touch, "Shop set"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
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
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Menu.replace(26, this.Touch);
          }
          if (B(equals(this.Mouse_touch, "Shop page button"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
              const _cnt42 = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let _rep42 = 0; _rep42 < _cnt42; _rep42++) {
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
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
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
              const _cnt43 = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let _rep43 = 0; _rep43 < _cnt43; _rep43++) {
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
          if (B(equals(this.Mouse_touch, "Turn on team skill"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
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
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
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
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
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
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.Menu.replace(40, this.Touch);
          }
          if (B(equals(this.Mouse_touch, "Back team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.Menu.replace(40, "0");
          }
          if (B(equals(this.Mouse_touch, "Make team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.Team_color = G.Menu.item(40);
            G.Team_menu = G.Menu.item(42);
            G.Menu.replace(40, "0");
            G.Menu.replace(43, "3600");
          }
          if (B((B(equals(this.Mouse_touch, "Join team")) || B(equals(this.Mouse_touch, "Confirm invitation"))))) {
            if (B(equals(this.Mouse_touch, "Join team"))) {
              this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            } else {
              this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            }
            G.Team_ID = G.CLOUD.item((N(this.Touch) + N(11)));
            G.Team_color = G.CLOUD.item((N(this.Touch) + N(27)));
            G.Menu.replace(40, "0");
            G.Menu.replace(112, "0");
          }
          if (B(equals(this.Mouse_touch, "Send invitation"))) {
            this.rt.soundPlay("edf0e0878677104c978aac619e9589e9.wav");
            G.Menu.replace(111, G.Menu.item(19));
          }
          if (B(equals(this.Mouse_touch, "Ignore invitation"))) {
            this.rt.soundPlay("6308239aaeffd4d5fc9f4ab3e142cead.wav");
            G.Ignored_invitation.add(G.Menu.item(112));
            G.Menu.replace(112, "0");
          }
          if (B(equals(this.Mouse_touch, "Leave team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.Team_ID = G.ID;
            G.Team_color = "0";
            G.Menu.replace(40, "0");
          }
          if (B(equals(this.Mouse_touch, "New team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            this.Temp1_2.deleteAll();
            const _cnt44 = Math.max(0, Math.floor(N(8)));
            for (let _rep44 = 0; _rep44 < _cnt44; _rep44++) {
              this.Temp1_2.add("0");
              if (!this.rt.warpActive) yield;
            }
            this.a = "1";
            const _cnt45 = Math.max(0, Math.floor(N(5)));
            for (let _rep45 = 0; _rep45 < _cnt45; _rep45++) {
              if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                this.Temp1_2.replace(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum((N(G.Team.item(this.a)) - N(20000))))) + N(27))), "1");
              }
              this.a = N(this.a) + N(5);
              if (!this.rt.warpActive) yield;
            }
            G.Menu.replace(40, this.Temp1_2.itemNum("0"));
          }
          if (B(equals(this.Mouse_touch, "Red team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.TEAMMODE_2.replace(6, "1");
          }
          if (B(equals(this.Mouse_touch, "Blue team"))) {
            this.rt.soundPlay("85820458c1b5f3faf025920dea3b594d.wav");
            G.TEAMMODE_2.replace(6, "2");
          }
          if (B(equals(this.Mouse_touch, "Report player"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
            G.Menu.replace(85, G.Menu.item(16));
          }
          if (B(equals(this.Mouse_touch, "Player block"))) {
            this.rt.soundPlay("5ae48addb1e7c317b2561171d52991aa.wav");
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

  // procedure: "Pen mode"
  *Pen_mode(): ScriptGen {
      this.switchCostume("Pen");
      this.size = N((N(1) / N(0)));
  }

  // procedure: "Load cloud data %s %s"
  *Load_cloud_data(number: any, v_var: any): ScriptGen {
      if (B(equals(v_var, G.DATA.item(number)))) {
        return;
      }
      G.DATA.replace(number, v_var);
      this.Pickupped.deleteAll();
      this.b = "2";
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Pickupped.add(this.c);
      this.IDX = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.c))) + N((N(G.Number_of_data) - N(1)))));
      yield* this.Pick_up_data__b_c("5", v_var);
      this.Pickupped.add(this.c);
      if (B(G.IDs.contains(this.Pickupped.item(1)))) {
        this.IDY = (N(mod((N((N(this.Pickupped.item(2)) - N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(1)))))) + N(45000)), 89999)) - N(45000));
        if (B((compare(this.IDY, "1") < 0))) {
          return;
        }
      }
      yield* this.Pick_up_data__b_c("1", v_var);
      if (B((!B(equals(this.c, G.Version))))) {
        return;
      }
      const _cnt46 = Math.max(0, Math.floor(N(2)));
      for (let _rep46 = 0; _rep46 < _cnt46; _rep46++) {
        yield* this.Pick_up_data__b_c("4", v_var);
        this.Pickupped.add((N(this.c) - N(5000)));
        if (!this.rt.warpActive) yield;
      }
      const _cnt47 = Math.max(0, Math.floor(N(7)));
      for (let _rep47 = 0; _rep47 < _cnt47; _rep47++) {
        yield* this.Pick_up_data__b_c("3", v_var);
        this.Pickupped.add((N(this.c) - N(500)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Pickupped.add(this.c);
      this.d = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(57)));
      if (B((B(G.CSPID.contains(this.Pickupped.item(1))) || B((B((B(equals(this.c, G.Menu.item(85))) && B(equals(G.Menu.item(87), "1")))) || B((B(equals(S(this.d).length, "2")) && B((!B(equals(this.d, G.Date))))))))))) {
        return;
      }
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Pickupped.add((N(this.c) - N(1000)));
      this.d = "";
      this.i = (N((B(S(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N((N(G.Number_of_data) - N(1)))))).toLowerCase().includes(S("!").toLowerCase())) || B((B(equals(this.Pickupped.item(1), G.Menu.item(85))) && B(equals(G.Menu.item(87), "1")))))) + N(0));
      const _cnt48 = Math.max(0, Math.floor(N(9)));
      for (let _rep48 = 0; _rep48 < _cnt48; _rep48++) {
        yield* this.Pick_up_data__b_c("7", v_var);
        if (B(equals(this.i, "0"))) {
          if (B((!B(equals(this.c, "0000000"))))) {
            this.d = (S(this.Pickupped.item(1)) + S(this.c));
            if (B((!B(this.Players_shot.contains(this.d))))) {
              this.Players_shot.add(this.d);
              this.Players_shot.add("0");
              if (B((!B((B(G.CSPID.contains(this.Pickupped.item(1))) || B(G.CSPID.contains(this.IDX))))))) {
                if (B(equals(letterOf(this.c, 1), "7"))) {
                  this.f = "2";
                  G.Charge = (S(letterOf(this.c, 2)) + S((S(letterOf(this.c, 3)) + S(letterOf(this.c, 4)))));
                  this.c = (N((S(letterOf(this.c, 5)) + S((S(letterOf(this.c, 6)) + S(letterOf(this.c, 7)))))) - N(100));
                  G.BU.add(this.Pickupped.item(1));
                  G.BU.add(this.IDX);
                  G.BU.add("weapon");
                } else {
                  this.f = "0";
                  G.Charge = (S(letterOf(this.c, 6)) + S(letterOf(this.c, 7)));
                  this.c = (S(letterOf(this.c, 1)) + S((S(letterOf(this.c, 2)) + S(letterOf(this.c, 3)))));
                  if (B((compare(this.c, "700") < 0))) {
                    this.c = G.Weapon.item((N(this.c) - N(100)));
                    this.f = "1";
                    G.BU.add(this.Pickupped.item(1));
                    G.BU.add(this.IDX);
                    G.BU.add(this.c);
                  }
                  this.e = G.Item_list.item((N(this.c) + N(7)));
                  if (B((B(equals(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(25))), "0")) && B((B(equals(G.Item_list.item((N(this.c) + N(6))), "1")) && B((compare(this.e, "2") < 0))))))) {
                    this.e = N(this.e) + N(25);
                  }
                }
                yield* this.Player_shot(G.Item_list.item((N(this.c) + N(10))), G.Item_list.item((N(this.c) + N(11))), G.Item_list.item((N(this.c) + N(12))), (N(this.Pickupped.item(5)) + N(random((N(0) - N(this.e)), this.e))));
              }
            }
          }
        }
        if (!this.rt.warpActive) yield;
      }
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("2", v_var);
      this.Pickupped.add((N((N(this.c) - N(10))) * N(15)));
      yield* this.Pick_up_data__b_c("1", v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("3", v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      yield* this.Pick_up_data__b_c("1", v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("2", v_var);
      this.Pickupped.add((N(this.c) + N(1)));
      this.d = "";
      this.g = "-";
      const _cnt49 = Math.max(0, Math.floor(N(6)));
      for (let _rep49 = 0; _rep49 < _cnt49; _rep49++) {
        yield* this.Pick_up_data__b_c("9", v_var);
        if (B((!B(equals(this.c, "000000000"))))) {
          if (B((!B(this.Players_hit.contains(this.c))))) {
            this.Players_hit.add(this.c);
            this.Players_hit.add("0");
            this.e = (N((S(letterOf(this.c, 5)) + S((S(letterOf(this.c, 6)) + S(letterOf(this.c, 7)))))) - N(300));
            if (B(equals(G.Character_2.item((N(this.Pickupped.item(15)) + N(1))), "Spiky Gobo"))) {
              if (B((compare("9", this.e) < 0))) {
                this.f = mod((S(letterOf(this.c, 8)) + S(letterOf(this.c, 9))), 3);
                if (B(equals(this.f, "0"))) {
                  this.f = "0";
                } else {
                  if (B(equals(this.f, "1"))) {
                    this.f = "120";
                  } else {
                    this.f = "240";
                  }
                }
                const _cnt50 = Math.max(0, Math.floor(N(5)));
                for (let _rep50 = 0; _rep50 < _cnt50; _rep50++) {
                  yield* this.Fire(this.Pickupped.item(1), "Gobo spike", this.Pickupped.item(3), this.Pickupped.item(4), this.f, "0", "0", "0", "0", "0");
                  this.f = N(this.f) + N(72);
                  if (!this.rt.warpActive) yield;
                }
              }
            }
            if (B(equals((S(letterOf(this.c, 1)) + S((S(letterOf(this.c, 2)) + S((S(letterOf(this.c, 3)) + S(letterOf(this.c, 4))))))), G.ID))) {
              if (B(equals(this.g, "-"))) {
                this.g = mathop("sqrt", (N((N((N(this.Pickupped.item(3)) - N(G.X))) * N((N(this.Pickupped.item(3)) - N(G.X))))) + N((N((N(this.Pickupped.item(4)) - N(G.Y))) * N((N(this.Pickupped.item(4)) - N(G.Y)))))));
              }
              if (B(equals((S(letterOf(this.c, 8)) + S(letterOf(this.c, 9))), "00"))) {
                if (B((!B(equals(this.rt.username, this.IDX))))) {
                  this.rt.soundPlay("0b8ed98175d929eae66ddd33fc818870.wav");
                  if (B(equals(G.TEAMMODE_2.item(5), "1"))) {
                    G.MVPpoint.add(G.ID);
                    G.MVPpoint.add(G.TEAMMODE_2.item(21));
                    if (B(equals(letterOf(G.Team_ID, 1), "1"))) {
                      G.TEAMMODE_2.replace(3, (N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(15))));
                      if (B((compare(this.Pickupped.item(3), "2400") < 0))) {
                        G.MVPpoint.add(G.ID);
                        G.MVPpoint.add(G.TEAMMODE_2.item(20));
                      }
                    } else {
                      G.TEAMMODE_2.replace(4, (N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(15))));
                      if (B((compare("4000", this.Pickupped.item(3)) < 0))) {
                        G.MVPpoint.add(G.ID);
                        G.MVPpoint.add(G.TEAMMODE_2.item(20));
                      }
                    }
                  }
                  yield* this.Get_mission_point("Kill", "1");
                  this.Match_damage = N(this.Match_damage) + N(this.e);
                  yield* this.Get_mission_point("Damage", this.e);
                  if (B((compare("1", this.Pickupped.item(19)) < 0))) {
                    yield* this.Get_mission_point("Surprise attack", this.g);
                  }
                  if (B((compare("49", this.e) < 0))) {
                    yield* this.Get_mission_point("Big damage", "1");
                    if (B((compare("400", this.g) < 0))) {
                      yield* this.Get_mission_point("Snipe", "1");
                    }
                  }
                  if (B((compare("0", G.Hide_ghost) < 0))) {
                    yield* this.Get_mission_point("Assassin kill", "1");
                  }
                  yield* this.Get_skill_point("1", "0");
                  yield* this.Add_combat_data("Kill", this.e, this.Pickupped.item(1));
                  G.Kill_counter = N(G.Kill_counter) + N(1);
                  if (B((compare(G.Max_kill, G.Kill_counter) < 0))) {
                    G.Max_kill = G.Kill_counter;
                    if (B((compare("899", G.Max_kill) < 0))) {
                      G.Max_kill = "899";
                    }
                  }
                  if (B((compare(G.Health, G.Max_health) < 0))) {
                    G.Health = N(G.Health) + N(10);
                    if (B((compare(G.Max_health, G.Health) < 0))) {
                      G.Health = G.Max_health;
                    }
                  }
                  G.Menu.replace(72, "150");
                  yield* this.Fire("0000", "My kill", this.Pickupped.item(3), this.Pickupped.item(4), "120", "300", "100", "0", "0", "0");
                  if (B((B(equals(this.rt.current("MONTH"), "12")) && B((B((compare("3", G.Active_players) < 0)) && B(equals(random(1, 2), "1"))))))) {
                    yield* this.Fire("0000", "Present", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                  }
                  const _cnt51 = Math.max(0, Math.floor(N(mathop("ceiling", (N(random(6, 8)) / N(G.Menu.item(67)))))));
                  for (let _rep51 = 0; _rep51 < _cnt51; _rep51++) {
                    yield* this.Get_mission_point("Money", "1");
                    yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                    if (!this.rt.warpActive) yield;
                  }
                  this.f = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(44)));
                  if (B((B((B(equals(G.Special_weapon, "1")) && B(equals(random(1, 3), "1")))) || B(equals(this.f, "1"))))) {
                    if (B(equals(this.f, "1"))) {
                      const _cnt52 = Math.max(0, Math.floor(N(random(2, 3))));
                      for (let _rep52 = 0; _rep52 < _cnt52; _rep52++) {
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
                  this.Screen_effect.add(G.CLOUD.item((N((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(G.Number_of_data))) - N(1))));
                  this.Screen_effect.add("-315");
                  this.Screen_effect.add("-85");
                  this.Screen_effect.add("0");
                  this.Screen_effect.add("0");
                }
              } else {
                if (B((compare(this.e, "0") < 0))) {
                  if (B(false)) {
                    this.rt.soundPlay("568fa8eb57430cb7dc92bc739232cc6a.wav");
                  }
                } else {
                  G.Menu.replace(99, "1");
                  this.Match_damage = N(this.Match_damage) + N(this.e);
                  yield* this.Get_mission_point("Damage", this.e);
                  yield* this.Add_combat_data("Hit", this.e, this.Pickupped.item(1));
                  if (B((compare("1", this.Pickupped.item(19)) < 0))) {
                    yield* this.Get_mission_point("Surprise attack", this.g);
                  }
                  if (B((compare("49", this.e) < 0))) {
                    yield* this.Get_mission_point("Big damage", "1");
                    if (B((compare("400", this.g) < 0))) {
                      yield* this.Get_mission_point("Snipe", "1");
                    }
                    this.rt.soundPlay("20a40630e19e70105292e1e6dc699898.wav");
                  } else {
                    this.rt.soundPlay("d4f6cc1fdcbb15f1fd1c16c0499ffbeb.wav");
                  }
                  if (B(equals(G.Lag_cutter, "0"))) {
                    yield* this.Fire("0", "Damage val", this.Pickupped.item(3), this.Pickupped.item(4), "90", this.e, (N(70) + N((N(this.e) / N(10)))), (N(random(80, 100)) / N(10)), (N(random(-20, 20)) / N(10)), "0");
                  }
                }
                if (B((compare("1", G.Menu.item(67)) < 0))) {
                  yield* this.Get_skill_point("0", (N((N(this.e) / N(G.Menu.item(67)))) * N(3)));
                } else {
                  yield* this.Get_skill_point("0", this.e);
                }
              }
            } else {
              this.g = (S(letterOf(this.c, 1)) + S((S(letterOf(this.c, 2)) + S((S(letterOf(this.c, 3)) + S(letterOf(this.c, 4)))))));
              this.f = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.g))) + N(11)));
              if (B((compare("1", G.Menu.item(67)) < 0))) {
                if (B(equals(this.f, G.Team_ID))) {
                  if (B(equals((S(letterOf(this.c, 8)) + S(letterOf(this.c, 9))), "00"))) {
                    const _cnt53 = Math.max(0, Math.floor(N(mathop("ceiling", (N(random(4, 6)) / N(G.Menu.item(67)))))));
                    for (let _rep53 = 0; _rep53 < _cnt53; _rep53++) {
                      yield* this.Get_mission_point("Money", "1");
                      yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                      if (!this.rt.warpActive) yield;
                    }
                  } else {
                    yield* this.Get_skill_point("0", (N((N(this.e) / N(G.Menu.item(67)))) * N(3)));
                  }
                }
              }
              if (B(equals((S(letterOf(this.c, 8)) + S(letterOf(this.c, 9))), "00"))) {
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
                    G.TEAMMODE_2.replace(3, (N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(15))));
                    if (B((compare(this.Pickupped.item(3), "2400") < 0))) {
                      G.MVPpoint.add(this.g);
                      G.MVPpoint.add(G.TEAMMODE_2.item(20));
                    }
                  } else {
                    G.TEAMMODE_2.replace(4, (N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(15))));
                    if (B((compare("4000", this.Pickupped.item(3)) < 0))) {
                      G.MVPpoint.add(this.g);
                      G.MVPpoint.add(G.TEAMMODE_2.item(20));
                    }
                  }
                }
              }
            }
          }
          this.d = (S(this.Pickupped.item(1)) + S(this.c));
        }
        if (!this.rt.warpActive) yield;
      }
      this.Pickupped.add(this.c);
      const _cnt54 = Math.max(0, Math.floor(N(2)));
      for (let _rep54 = 0; _rep54 < _cnt54; _rep54++) {
        yield* this.Pick_up_data__b_c("4", v_var);
        this.Pickupped.add((N(this.c) - N(2000)));
        if (!this.rt.warpActive) yield;
      }
      if (B((B((compare("3000", this.Pickupped.item(21)) < 0)) || B((compare(this.Pickupped.item(22), this.Pickupped.item(21)) < 0))))) {
        return;
      }
      yield* this.Pick_up_data__b_c("2", v_var);
      this.Pickupped.add((N(this.c) * N(G.Buff_effect.item(10))));
      yield* this.Pick_up_data__b_c("3", v_var);
      this.Pickupped.add((N((N(this.c) - N(100))) / N(100)));
      const _cnt55 = Math.max(0, Math.floor(N(5)));
      for (let _rep55 = 0; _rep55 < _cnt55; _rep55++) {
        yield* this.Pick_up_data__b_c("1", v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_data__b_c("3", v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("7", v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("1", v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_data__b_c("2", v_var);
      this.Pickupped.add(this.c);
      if (B((B((!B(equals(this.c, "00")))) && B((!B(this.Chat_user.contains(this.Pickupped.item(1)))))))) {
        this.f = "1";
        yield* this.Player_shot("Chat", "Chat", "Chat", "90");
        this.Chat_user.add(this.Pickupped.item(1));
        this.Chat_user.add("15");
        if (B(equals(G.Team_ID, this.Pickupped.item(12)))) {
          this.Team_chat.add(this.Pickupped.item(1));
          this.Team_chat.add(this.c);
          if (B(equals(G.Language, "1"))) {
            this.Team_chat.add("0");
          } else {
            this.Temp1 = this.Chat_2.item((N(this.c) + N(100)));
            this.Temp2 = "0";
            this.Temp3 = "-2";
            const _cnt56 = Math.max(0, Math.floor(N(S(this.Temp1).length)));
            for (let _rep56 = 0; _rep56 < _cnt56; _rep56++) {
              this.Temp2 = N(this.Temp2) + N(1);
              this.switchCostume((S("Font ") + S(letterOf(this.Temp1, this.Temp2))));
              this.Temp3 = N(this.Temp3) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
              if (!this.rt.warpActive) yield;
            }
            this.Temp1 = (N(100) * N((N(72) / N(this.Temp3))));
            if (B((compare("75", this.Temp1) < 0))) {
              this.Temp1 = "75";
            }
            this.Team_chat.add(this.Temp1);
          }
          this.Team_chat.add("120");
        }
      }
      yield* this.Pick_up_data__b_c("2", v_var);
      this.e = (N(this.c) - N(10));
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Temp1_2.deleteAll();
      if (B((compare(this.e, "10") < 0))) {
        this.c = (N(this.c) - N(1000));
        if (B(equals(this.e, "9"))) {
          if (B((!B(equals(this.Pickupped.item(17), "0"))))) {
            this.d = G.Item_list.item((N(G.Weapon.item(this.Pickupped.item(17))) + N(2)));
            if (B((compare(this.d, "900") < 0))) {
              if (B((!B(equals(this.c, this.d))))) {
                G.CSPID.add(this.Pickupped.item(12));
                G.CSPID.add(this.IDX);
              }
            } else {
              if (B((!B(equals((N(this.c) * N(30)), this.d))))) {
                if (B((!B(equals(this.d, ""))))) {
                  if (B(false)) {
                    G.Menu.replace(85, this.Pickupped.item(12));
                  }
                }
              }
            }
          }
          const _cnt57 = Math.max(0, Math.floor(N(9)));
          for (let _rep57 = 0; _rep57 < _cnt57; _rep57++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        } else {
          const _cnt58 = Math.max(0, Math.floor(N(this.e)));
          for (let _rep58 = 0; _rep58 < _cnt58; _rep58++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
          this.Pickupped.add(this.c);
          if (B(false)) {
            if (B((B((compare("1", this.e) < 0)) && B((compare(this.e, "7") < 0))))) {
              if (B(equals(letterOf(v_var, (N(this.b) + N(1))), "0"))) {
                if (B((!B(equals(this.Pickupped.item("last"), "0"))))) {
                  if (B(G.Special_weapon_2.contains(G.Weapon_name.item(this.Pickupped.item("last"))))) {
                    G.Menu.replace(85, this.Pickupped.item(1));
                  }
                }
              }
            }
          }
          const _cnt59 = Math.max(0, Math.floor(N((N(8) - N(this.e)))));
          for (let _rep59 = 0; _rep59 < _cnt59; _rep59++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        }
        const _cnt60 = Math.max(0, Math.floor(N(6)));
        for (let _rep60 = 0; _rep60 < _cnt60; _rep60++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      } else {
        const _cnt61 = Math.max(0, Math.floor(N(9)));
        for (let _rep61 = 0; _rep61 < _cnt61; _rep61++) {
          this.Pickupped.add("-");
          if (!this.rt.warpActive) yield;
        }
        if (B((!B((B(equals(this.e, "11")) || B(equals(this.e, "15"))))))) {
          this.c = (N(this.c) - N(1000));
        }
        const _cnt62 = Math.max(0, Math.floor(N((N(this.e) - N(10)))));
        for (let _rep62 = 0; _rep62 < _cnt62; _rep62++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.c);
        const _cnt63 = Math.max(0, Math.floor(N((N(15) - N(this.e)))));
        for (let _rep63 = 0; _rep63 < _cnt63; _rep63++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      }
      const _cnt64 = Math.max(0, Math.floor(N(2)));
      for (let _rep64 = 0; _rep64 < _cnt64; _rep64++) {
        yield* this.Pick_up_data__b_c("1", v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("-1");
      const _cnt65 = Math.max(0, Math.floor(N(3)));
      for (let _rep65 = 0; _rep65 < _cnt65; _rep65++) {
        yield* this.Pick_up_data__b_c("3", v_var);
        this.Pickupped.add((N(this.c) - N(500)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_data__b_c("3", v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      if (B((!B(equals(this.Temp1_2.item(1), "0000"))))) {
        if (B((!B(S(this.IDX).toLowerCase().includes(S("!").toLowerCase()))))) {
          if (B(G.Blocked_player.contains((S("#") + S(this.Temp1_2.item(1)))))) {
            this.d = "0";
            this.e = "0";
            this.f = G.Blocked_player.itemNum((S("#") + S(this.Temp1_2.item(1))));
            const _cnt66 = Math.max(0, Math.floor(N((N(S(G.Blocked_player.item((N(this.f) + N(1)))).length) / N(4)))));
            for (let _rep66 = 0; _rep66 < _cnt66; _rep66++) {
              if (B(equals((S(letterOf(G.Blocked_player.item((N(this.f) + N(1))), (N(this.d) + N(1)))) + S((S(letterOf(G.Blocked_player.item((N(this.f) + N(1))), (N(this.d) + N(2)))) + S((S(letterOf(G.Blocked_player.item((N(this.f) + N(1))), (N(this.d) + N(3)))) + S(letterOf(G.Blocked_player.item((N(this.f) + N(1))), (N(this.d) + N(4))))))))), this.Pickupped.item(1)))) {
                this.e = "1";
              }
              this.d = N(this.d) + N(4);
              if (!this.rt.warpActive) yield;
            }
            if (B(equals(this.e, "0"))) {
              G.Blocked_player.replace((N(this.f) + N(1)), (S(G.Blocked_player.item((N(this.f) + N(1)))) + S(this.Pickupped.item(1))));
            }
            G.Blocked_player.replace((N(this.f) + N(2)), "0");
          } else {
            G.Blocked_player.add((S("#") + S(this.Temp1_2.item(1))));
            G.Blocked_player.add(this.Pickupped.item(1));
            G.Blocked_player.add("0");
            if (B(false)) {
            }
          }
        }
      }
      yield* this.Static_data("");
      const _cnt67 = Math.max(0, Math.floor(N(2)));
      for (let _rep67 = 0; _rep67 < _cnt67; _rep67++) {
        yield* this.Pick_up_data__b_c("1", v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      const _cnt68 = Math.max(0, Math.floor(N(2)));
      for (let _rep68 = 0; _rep68 < _cnt68; _rep68++) {
        yield* this.Pick_up_data__b_c("2", v_var);
        this.Pickupped.add((N(this.c) - N(50)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_data__b_c("4", v_var);
      this.Pickupped.add(this.c);
      if (B(equals(this.c, G.ID))) {
        if (B((compare("0", G.ID) < 0))) {
          if (B((!B(G.Team.contains((S("2") + S(G.Team_ID))))))) {
            if (B((!B(G.Ignored_invitation.contains(this.Pickupped.item(1)))))) {
              if (B((!B(equals(G.Menu.item(112), this.Pickupped.item(1)))))) {
                this.rt.soundPlay("edf0e0878677104c978aac619e9589e9.wav");
                G.Menu.replace(112, this.Pickupped.item(1));
              }
            }
          }
        }
      }
      const _cnt69 = Math.max(0, Math.floor(N(3)));
      for (let _rep69 = 0; _rep69 < _cnt69; _rep69++) {
        yield* this.Static_data("0");
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("");
      yield* this.Pick_up_data__b_c("3", v_var);
      this.Pickupped.add((N(this.c) - N(550)));
      yield* this.Pick_up_user_name__b_c("b", v_var);
      this.Pickupped.add(this.c);
      yield* this.Find_player__a();
      if (B(equals(this.a, "-1"))) {
        this.a = "1";
        this.b = "0";
        const _cnt70 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
        for (let _rep70 = 0; _rep70 < _cnt70; _rep70++) {
          if (B(equals(G.CLOUD.item(this.a), ""))) {
            this.b = this.a;
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(this.b, "0"))) {
          this.a = "0";
          const _cnt71 = Math.max(0, Math.floor(N((N(G.Number_of_data) - N(1)))));
          for (let _rep71 = 0; _rep71 < _cnt71; _rep71++) {
            this.a = N(this.a) + N(1);
            G.CLOUD.add(this.Pickupped.item(this.a));
            if (!this.rt.warpActive) yield;
          }
          this.a = N(this.a) + N(1);
          this.b = letterOf(this.Pickupped.item(this.a), 3);
          this.c = (S(letterOf(this.Pickupped.item(this.a), 1)) + S(letterOf(this.Pickupped.item(this.a), 2)));
          const _cnt72 = Math.max(0, Math.floor(N(this.b)));
          for (let _rep72 = 0; _rep72 < _cnt72; _rep72++) {
            this.c = (S("!!") + S(this.c));
            if (!this.rt.warpActive) yield;
          }
          const _cnt73 = Math.max(0, Math.floor(N((N(9) - N(this.b)))));
          for (let _rep73 = 0; _rep73 < _cnt73; _rep73++) {
            this.c = (S(this.c) + S("!!"));
            if (!this.rt.warpActive) yield;
          }
          G.CLOUD.add(this.c);
          this.Cloud_check.add("0");
          return;
        } else {
          this.a = (N(this.b) - N(1));
          this.Cloud_check.replace((N((N(this.a) / N(G.Number_of_data))) + N(1)), "0");
          G.CLOUD.replace((N(this.a) + N(G.Number_of_data)), "!!!!!!!!!!!!!!!!!!!!");
          if (B((compare("400", this.Pickupped.item(3)) < 0))) {
            G.Respawned_player.add(this.Pickupped.item(1));
          }
        }
      } else {
        this.Cloud_check.replace((N((N(this.a) / N(G.Number_of_data))) + N(1)), "0");
      }
      this.b = "0";
      const _cnt74 = Math.max(0, Math.floor(N(this.Pickupped.length)));
      for (let _rep74 = 0; _rep74 < _cnt74; _rep74++) {
        this.b = N(this.b) + N(1);
        this.f = G.CLOUD.item((N(this.a) + N(this.b)));
        if (B((B((compare("2", this.b) < 0)) && B((compare(this.b, "12") < 0))))) {
          if (B((!B((B(equals(this.Pickupped.item(1), G.ID)) && B((compare("4", this.b) < 0))))))) {
            if (B((compare("500", mathop("abs", (N(this.f) - N(this.Pickupped.item(this.b))))) < 0))) {
              G.CLOUD.replace((N(this.a) + N(this.b)), this.Pickupped.item(this.b));
            } else {
              this.c = this.Pickupped.item(this.b);
              if (B((B(equals(this.b, "3")) || B(equals(this.b, "4"))))) {
                this.c = N(this.c) + N((N((N(this.Pickupped.item((N(this.b) + N(51)))) * N((N(mod((N((N(G.World_timer) - N(this.Pickupped.item(2)))) + N(45000)), 89999)) - N(45000))))) * N((N(G.プレイヤー位置予測機能) / N(100)))));
              }
              yield* this.Add_player_movement((S("@") + S((N(this.a) + N(this.b)))));
            }
          }
        } else {
          if (B(equals(this.b, G.Number_of_data))) {
            if (B(S(this.f).toLowerCase().includes(S("!").toLowerCase()))) {
              this.c = "0";
              this.d = "";
              const _cnt75 = Math.max(0, Math.floor(N(10)));
              for (let _rep75 = 0; _rep75 < _cnt75; _rep75++) {
                if (B(equals(this.c, letterOf(this.Pickupped.item(this.b), 3)))) {
                  this.d = (S(this.d) + S((S(letterOf(this.Pickupped.item(this.b), 1)) + S(letterOf(this.Pickupped.item(this.b), 2)))));
                } else {
                  if (B(equals(letterOf(this.f, (N(this.c) * N(2))), "="))) {
                    this.d = (S(this.d) + S("=="));
                  } else {
                    this.d = (S(this.d) + S((S(letterOf(this.f, (N((N(this.c) * N(2))) + N(1)))) + S(letterOf(this.f, (N((N(this.c) * N(2))) + N(2)))))));
                  }
                }
                this.c = N(this.c) + N(1);
                if (!this.rt.warpActive) yield;
              }
              if (B(S(this.d).toLowerCase().includes(S("!").toLowerCase()))) {
                G.CLOUD.replace((N(this.a) + N(this.b)), this.d);
              } else {
                this.c = "0";
                this.e = "";
                const _cnt76 = Math.max(0, Math.floor(N(20)));
                for (let _rep76 = 0; _rep76 < _cnt76; _rep76++) {
                  this.c = N(this.c) + N(1);
                  if (B((!B(equals(letterOf(this.d, this.c), "="))))) {
                    this.e = (S(this.e) + S(letterOf(this.d, this.c)));
                  }
                  if (!this.rt.warpActive) yield;
                }
                G.CLOUD.replace((N(this.a) + N(this.b)), this.e);
              }
            }
          } else {
            if (B((!B(equals(this.Pickupped.item(this.b), "-"))))) {
              G.CLOUD.replace((N(this.a) + N(this.b)), this.Pickupped.item(this.b));
            }
          }
        }
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Pick up data [b,c] %s %s"
  *Pick_up_data__b_c(lange: any, data: any): ScriptGen {
      this.c = "";
      const _cnt77 = Math.max(0, Math.floor(N(lange)));
      for (let _rep77 = 0; _rep77 < _cnt77; _rep77++) {
        this.c = (S(this.c) + S(letterOf(data, this.b)));
        this.b = N(this.b) + N(1);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Find player [a]"
  *Find_player__a(): ScriptGen {
      this.a = "0";
      const _cnt78 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
      for (let _rep78 = 0; _rep78 < _cnt78; _rep78++) {
        if (B(equals(this.Pickupped.item(1), G.CLOUD.item((N(this.a) + N(1)))))) {
          return;
        }
        this.a = N(this.a) + N(G.Number_of_data);
        if (!this.rt.warpActive) yield;
      }
      this.a = "-1";
  }

  // procedure: "Draw players %b"
  *Draw_players(UI_closed: any): ScriptGen {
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
      const _cnt79 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
      for (let _rep79 = 0; _rep79 < _cnt79; _rep79++) {
        if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), ""))))) {
          yield* this.Set_player_data_temp__b();
          if (B((compare((N((N((N(this.Temp1_2.item(3)) - N(G.X))) * N((N(this.Temp1_2.item(3)) - N(G.X))))) + N((N((N(this.Temp1_2.item(4)) - N(G.Y))) * N((N(this.Temp1_2.item(4)) - N(G.Y)))))), "90000") < 0))) {
            if (B((!B(equals(G.Team_ID, this.Temp1_2.item(12)))))) {
              if (B(equals(this.Temp1_2.item(59), "0"))) {
                this.OtherCP = N(this.OtherCP) + N(10000);
              } else {
                this.OtherCP = N(this.OtherCP) + N(this.Temp1_2.item(59));
              }
            }
          }
          if (B((compare("400", this.Temp1_2.item(3)) < 0))) {
            if (B(equals(this.Temp1_2.item(45), "1"))) {
              G.Menu.replace(73, this.Temp1_2.item(3));
              G.Menu.replace(74, this.Temp1_2.item(4));
            }
            if (B((!B(equals(this.Temp1_2.item(32), "0000000"))))) {
              this.b = letterOf(this.Temp1_2.item(32), 1);
              this.c = (N(this.b) * N(15));
              G.Turrets.replace((N(this.c) + N(7)), "0");
              if (B(equals(this.b, "0"))) {
                G.Turrets.replace((N(this.c) + N(5)), "0");
              } else {
                G.Turrets.replace((N(this.c) + N(4)), this.Temp1_2.item(1));
                this.d = (N((N((S(letterOf(this.Temp1_2.item(32), 2)) + S((S(letterOf(this.Temp1_2.item(32), 3)) + S(letterOf(this.Temp1_2.item(32), 4)))))) - N(500))) * N(50));
                this.e = (N((N((S(letterOf(this.Temp1_2.item(32), 5)) + S((S(letterOf(this.Temp1_2.item(32), 6)) + S(letterOf(this.Temp1_2.item(32), 7)))))) - N(500))) * N(50));
                G.Turrets.replace((N(this.c) + N(12)), this.d);
                G.Turrets.replace((N(this.c) + N(13)), this.e);
                this.d = (N(this.d) - N(G.Turrets.item((N(this.c) + N(1)))));
                this.e = (N(this.e) - N(G.Turrets.item((N(this.c) + N(2)))));
                G.Turrets.replace((N(this.c) + N(8)), (N(mathop("atan", (N(this.d) / N(this.e)))) + N((N((compare(this.e, "0") < 0)) * N(180)))));
                G.Turrets.replace((N(this.c) + N(10)), "0");
                this.d = mathop("sqrt", (N((N(this.d) * N(this.d))) + N((N(this.e) * N(this.e)))));
                if (B(equals(Math.round(N(this.d)), "0"))) {
                  G.Turrets.replace((N(this.c) + N(8)), G.Turrets.item((N(this.c) + N(3))));
                }
                if (B(equals(G.Turrets.item((N(this.c) + N(11))), "Cannon"))) {
                  this.e = "0";
                  this.f = (N(30) + N((N(mathop("floor", (N(this.d) / N(500)))) * N(30))));
                  G.Turrets.replace((N(this.c) + N(9)), this.f);
                  if (B(equals(Math.round(N(this.d)), "0"))) {
                    G.Turrets.replace((N(this.c) + N(10)), "0");
                  } else {
                    this.f = (N((N(-1) * N((N(this.d) * N(this.d))))) / N((N(2) * N((N(this.f) * N(this.f))))));
                    G.Turrets.replace((N(this.c) + N(10)), (N(90) - N(mathop("atan", (N(mathop("sqrt", (N((N((N(this.d) * N(this.d))) / N((N(4) * N((N(this.f) * N(this.f))))))) + N((N((N(this.e) / N(this.f))) - N(1)))))) - N((N(this.d) / N((N(2) * N(this.f))))))))));
                  }
                }
              }
            }
          }
          if (B(equals(this.Temp1_2.item(51), G.ID))) {
            G.Menu.replace(93, (N(G.Menu.item(93)) + N(1)));
            if (B((compare("4", G.Menu.item(93)) < 0))) {
              G.Block_num = "1";
            }
          }
          if (B((!B(equals(this.Temp1_2.item(28), "0"))))) {
            if (B(G.Team.contains((S("1") + S(this.Temp1_2.item(12)))))) {
              this.c = G.Team.itemNum((S("1") + S(this.Temp1_2.item(12))));
              if (B(equals(this.Temp1_2.item(1), this.Temp1_2.item(12)))) {
                G.Team.replace(this.c, (S("2") + S(this.Temp1_2.item(1))));
              } else {
                this.b = "0";
                const _cnt80 = Math.max(0, Math.floor(N(4)));
                for (let _rep80 = 0; _rep80 < _cnt80; _rep80++) {
                  this.c = N(this.c) + N(1);
                  if (B(equals(this.b, "0"))) {
                    if (B(equals(G.Team.item(this.c), ""))) {
                      this.b = "1";
                      G.Team.replace(this.c, this.Temp1_2.item(1));
                    }
                  }
                  if (!this.rt.warpActive) yield;
                }
              }
            } else {
              if (B(G.Team.contains((S("2") + S(this.Temp1_2.item(12)))))) {
                this.c = G.Team.itemNum((S("2") + S(this.Temp1_2.item(12))));
                this.b = "0";
                const _cnt81 = Math.max(0, Math.floor(N(4)));
                for (let _rep81 = 0; _rep81 < _cnt81; _rep81++) {
                  this.c = N(this.c) + N(1);
                  if (B(equals(this.b, "0"))) {
                    if (B(equals(G.Team.item(this.c), ""))) {
                      this.b = "1";
                      G.Team.replace(this.c, this.Temp1_2.item(1));
                    }
                  }
                  if (!this.rt.warpActive) yield;
                }
              } else {
                if (B(equals(this.Temp1_2.item(1), this.Temp1_2.item(12)))) {
                  G.Team.add((S("2") + S(this.Temp1_2.item(1))));
                  G.Team.add("");
                } else {
                  G.Team.add((S("1") + S(this.Temp1_2.item(12))));
                  G.Team.add(this.Temp1_2.item(1));
                }
                const _cnt82 = Math.max(0, Math.floor(N(3)));
                for (let _rep82 = 0; _rep82 < _cnt82; _rep82++) {
                  G.Team.add("");
                  if (!this.rt.warpActive) yield;
                }
              }
            }
          }
          if (B(UI_closed)) {
            if (B(equals(this.Temp1_2.item(1), G.ID))) {
              this.Temp1_2.replace(3, G.X);
              this.Temp1_2.replace(4, G.Y);
            }
            if (B((compare("0", this.Temp1_2.item(21)) < 0))) {
              if (B((B((compare("400", G.X) < 0)) && B((!B(equals(this.Temp1_2.item(12), G.Team_ID))))))) {
                this.b = mathop("sqrt", (N((N((N(this.Temp1_2.item(3)) - N(G.X))) * N((N(this.Temp1_2.item(3)) - N(G.X))))) + N((N((N(this.Temp1_2.item(4)) - N(G.Y))) * N((N(this.Temp1_2.item(4)) - N(G.Y)))))));
                if (B(equals(this.Temp1_2.item(31), G.ID))) {
                  if (B((B(equals(this.Temp1_2.item(44), "1")) || B((B((B(equals(this.Temp1_2.item(18), "1")) || B(equals(this.Temp1_2.item(26), "1")))) && B((compare(this.b, this.IDY) < 0))))))) {
                    if (B(equals(this.Temp1_2.item(44), "1"))) {
                      this.IDY = "0";
                    } else {
                      this.IDY = this.b;
                    }
                    G.Menu.replace(90, "1");
                    G.Sniping_player = this.Temp1_2.item(1);
                  }
                }
                if (B((compare(this.b, this.First_distance) < 0))) {
                  this.First_distance = this.b;
                  this.First_number = this.Temp1_2.item(1);
                }
              }
              this.b = (N(100) * N(G.Zoom_temp));
              yield* this.Pen_mode();
              if (B((compare("0", this.Temp1_2.item(13)) < 0))) {
                this.setPenSize(4);
                if (B(equals(G.Weapon_name.item(this.Temp1_2.item(17)), "US-144"))) {
                  this.setPenColor("#00ff6a");
                  this.setPenParam(S("transparency"), 100);
                  this.gotoXY((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                } else {
                  this.setPenColor("#ff0000");
                  this.setPenParam(S("transparency"), 100);
                  if (B(S(G.Item_list.item((N(G.Weapon.item(this.Temp1_2.item(17))) + N(1)))).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
                    this.c = "9";
                  } else {
                    this.c = "7";
                  }
                  this.gotoXY((N((N((N(this.Temp1_2.item(3)) + N((N(mathop("sin", (N(this.Temp1_2.item(5)) + N(90)))) * N(this.c))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N((N(mathop("cos", (N(this.Temp1_2.item(5)) + N(90)))) * N(this.c))))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                }
                this.pointInDirection(this.Temp1_2.item(5));
                this.moveSteps(35);
                this.penDown();
                this.setPenParam(S("transparency"), 40);
                this.moveSteps((N(this.Temp1_2.item(13)) * N(G.Zoom_temp)));
                this.penUp();
              }
              this.gotoXY((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
              if (B((B((compare(mathop("abs", this.x), "280") < 0)) && B((compare(mathop("abs", this.y), "200") < 0))))) {
                this.c = mathop("sqrt", (N((N((N(this.Temp1_2.item(3)) - N(G.X))) * N((N(this.Temp1_2.item(3)) - N(G.X))))) + N((N((N(this.Temp1_2.item(4)) - N(G.Y))) * N((N(this.Temp1_2.item(4)) - N(G.Y)))))));
                if (B((B((compare("400", this.Temp1_2.item(3)) < 0)) && B(equals(this.Temp1_2.item(16), "1"))))) {
                  this.setPenColor("#00f2ff");
                  this.setPenSize((N(75) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 50);
                  this.penDown();
                  this.penUp();
                } else {
                  if (B(equals(this.Temp1_2.item(1), G.ID))) {
                    this.setPenColor("#0f4d00");
                    this.setPenSize((N(90) * N(G.Zoom_temp)));
                    this.setPenParam(S("transparency"), (N(100) / N((N(180) / N((N(180) - N(G.Bush_buff)))))));
                    this.penDown();
                    this.penUp();
                  }
                  if (B(equals(this.Temp1_2.item(18), "1"))) {
                    this.setPenColor("#ff00dc");
                    this.setPenSize((N(75) * N(G.Zoom_temp)));
                    this.setPenParam(S("transparency"), (N((N(100) - N(this.Temp1_2.item(23)))) + N((N(100) / N((N((N(G.Character_2.item((N(G.Character) + N(7)))) * N(G.Buff_effect.item(9)))) / N(this.c)))))));
                    this.penDown();
                    this.penUp();
                  }
                }
                if (B((B(equals(this.Temp1_2.item(12), G.Team_ID)) || B((compare(G.X, "400") < 0))))) {
                  this.e = (N(this.Temp1_2.item(19)) * N(0.7));
                } else {
                  if (B((compare("75", this.c) < 0))) {
                    this.c = "75";
                  }
                  this.e = (N((N(this.Temp1_2.item(19)) + N(1))) - N((N(G.Hide_ghost) * N((N(0.3) / N((N(75) / N((N(75) - N(this.c))))))))));
                }
                this.setEffect("GHOST", this.e);
                this.d = G.Character_2.item((N(this.Temp1_2.item(15)) + N(1)));
                if (B((!B(equals(this.Temp1_2.item(46), "-1"))))) {
                  this.c = "-";
                  this.gotoXY((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.setPenColor("#000000");
                  this.setPenSize(5);
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.setPenParam(S("transparency"), (N(70) + N((N(30) / N((N(100) / N(this.e)))))));
                  if (B(equals(this.Temp1_2.item(1), G.ID))) {
                    this.gotoXY((N((N(G.Pet_x) - N(G.Camera_x))) * N(G.Zoom_temp)), (N((N(G.Pet_y) - N(G.Camera_y))) * N(G.Zoom_temp)));
                  } else {
                    this.gotoXY((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(47)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(48)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  }
                  this.penUp();
                  this.pointInDirection(this.Temp1_2.item(49));
                  while (!B(equals(this.c, "0"))) {
                    this.f = G.Pet_data.item((N((N(this.Temp1_2.item(46)) * N(10))) + N(1)));
                    if (B(equals(this.c, "1"))) {
                      this.g = N(this.g) + N(1);
                      this.switchCostume("Pen");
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
                      this.switchCostume("Pen");
                      this.switchCostume((S("~") + S(this.f)));
                      if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                        this.c = "1";
                        this.g = "1";
                        this.switchCostume("Pen");
                        this.switchCostume((S("~") + S((S(this.f) + S("1")))));
                      } else {
                        this.c = "0";
                      }
                    }
                    if (B((!B(equals(this.costumeNumberName("name"), "Pen"))))) {
                      yield* this.Stamp(this.x, this.y, this.b, this.costumeNumberName("name"));
                    }
                    if (!this.rt.warpActive) yield;
                  }
                }
                this.gotoXY((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                if (B((!B(equals(this.Temp1_2.item(1), G.ID))))) {
                  if (B((compare("400", this.Temp1_2.item(3)) < 0))) {
                    this.pointInDirection((N(this.rt.timer()) * N(80)));
                    if (B((compare("0", this.Temp1_2.item(52)) < 0))) {
                      const _cnt83 = Math.max(0, Math.floor(N(this.Temp1_2.item(52))));
                      for (let _rep83 = 0; _rep83 < _cnt83; _rep83++) {
                        yield* this.Stamp(this.x, this.y, this.b, "Buff");
                        this.turnRight(90);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                    this.pointInDirection((N((N(this.rt.timer()) * N(80))) + N(45)));
                    if (B((compare("0", this.Temp1_2.item(53)) < 0))) {
                      const _cnt84 = Math.max(0, Math.floor(N(this.Temp1_2.item(53))));
                      for (let _rep84 = 0; _rep84 < _cnt84; _rep84++) {
                        yield* this.Stamp(this.x, this.y, this.b, "Debuff");
                        this.turnRight(90);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                  }
                }
                this.c = G.Weapon_name.item(this.Temp1_2.item(17));
                this.pointInDirection(this.Temp1_2.item(11));
                if (B(equals(this.Temp1_2.item(45), "1"))) {
                  if (B((B(equals(this.c, "戦車主砲")) || B((B(equals(this.c, "戦車重機関銃")) || B(equals(this.c, "戦車発火弾"))))))) {
                    yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(9)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(10)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank hand2");
                    this.pointInDirection(this.Temp1_2.item(8));
                    yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank hand1");
                    this.pointInDirection(this.Temp1_2.item(5));
                    yield* this.Stamp((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Tank body");
                  } else {
                    if (B((B(equals(this.c, "ガーディアンスラッシュ")) || B((B(equals(this.c, "ガーディアンクイック")) || B(equals(this.c, "ガーディアンバースト"))))))) {
                      yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N((N(this.Temp1_2.item(9)) * N(2))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N((N(this.Temp1_2.item(10)) * N(2))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian hand2");
                      this.pointInDirection(this.Temp1_2.item(8));
                      yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N((N(this.Temp1_2.item(6)) * N(2))))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N((N(this.Temp1_2.item(7)) * N(2))))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian hand1");
                      this.pointInDirection(this.Temp1_2.item(5));
                      yield* this.Stamp((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Guardian body");
                    } else {
                      if (B((B(equals(this.c, "シールドキャノン")) || B((B(equals(this.c, "シールドバッシュ")) || B(equals(this.c, "シールドファンネル"))))))) {
                        this.pointInDirection(this.Temp1_2.item(8));
                        yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Shield Cannon");
                        this.pointInDirection(this.Temp1_2.item(5));
                        yield* this.Stamp((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, "Shield Cannon body");
                      } else {
                      }
                    }
                  }
                } else {
                  this.switchCostume("Pen");
                  if (B(equals(this.Temp1_2.item(25), "1"))) {
                    this.switchCostume((S(this.d) + S(" hand+")));
                  }
                  if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                    this.f = "";
                  } else {
                    this.f = "+";
                  }
                  yield* this.Stamp((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(9)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(10)))) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S((S(" hand") + S(this.f)))));
                  if (B((!B(equals(this.d, "The Player"))))) {
                    yield* this.Stamp(this.x, this.y, this.b, (S("<") + S(this.c)));
                  }
                  this.gotoXY((N((N((N(this.Temp1_2.item(3)) + N(this.Temp1_2.item(6)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Temp1_2.item(4)) + N(this.Temp1_2.item(7)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.pointInDirection(this.Temp1_2.item(8));
                  yield* this.Stamp(this.x, this.y, this.b, (S(this.d) + S((S(" hand") + S(this.f)))));
                  if (B((!B(equals(this.d, "The Player"))))) {
                    this.h = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + N(1)));
                    if (B(S(this.h).toLowerCase().includes(S("物理").toLowerCase()))) {
                      if (B(equals(this.Temp1_2.item(27), "1"))) {
                        this.moveSteps((N(35) * N(G.Zoom_temp)));
                        this.switchCostume((S(":") + S(this.c)));
                        this.size = N(this.b);
                        this.stamp();
                        yield* this.Pen_mode();
                        this.moveSteps((N(-35) * N(G.Zoom_temp)));
                      }
                    }
                    if (B(S(this.h).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
                      if (B(equals(this.Temp1_2.item(27), "0"))) {
                        this.switchCostume((S("×") + S(this.c)));
                      } else {
                        this.switchCostume(this.c);
                      }
                    } else {
                      this.switchCostume(this.c);
                    }
                    this.size = N(this.b);
                    this.stamp();
                    yield* this.Pen_mode();
                  }
                  this.pointInDirection(this.Temp1_2.item(5));
                  if (B(equals(this.Temp1_2.item(25), "1"))) {
                    yield* this.Stamp((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S(" body+")));
                  } else {
                    yield* this.Stamp((N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp)), this.b, (S(this.d) + S(" body")));
                  }
                }
                if (B(equals(Math.round(N(G.Menu.item(69))), "520"))) {
                  this.h = this.distanceToMouse();
                  if (B((!B(equals(this.Temp1_2.item(12), G.Team_ID))))) {
                    if (B((compare(this.h, (N(130) * N(G.Zoom_temp))) < 0))) {
                      if (B((compare("0", G.Health) < 0))) {
                        if (B((compare(this.h, this.IDX) < 0))) {
                          this.IDX = this.h;
                          G.Lock_on_player = this.Temp1_2.item(1);
                        }
                      }
                    }
                  }
                }
                this.changeYBy((N(35) * N(G.Zoom_temp)));
                this.setEffect("BRIGHTNESS", -100);
                this.c = "0";
                this.d = "0";
                const _cnt85 = Math.max(0, Math.floor(N(S(this.Temp1_2.item(G.Number_of_data)).length)));
                for (let _rep85 = 0; _rep85 < _cnt85; _rep85++) {
                  this.c = N(this.c) + N(1);
                  this.switchCostume((S("Font ") + S(letterOf(this.Temp1_2.item(G.Number_of_data), this.c))));
                  this.d = N(this.d) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
                  if (!this.rt.warpActive) yield;
                }
                if (B((compare(this.d, "94") < 0))) {
                  this.d = "94";
                }
                this.e = N(this.e) + N(2);
                if (B((B((compare("400", this.Temp1_2.item(3)) < 0)) && B((B((!B(equals(this.Temp1_2.item(1), G.ID)))) && B((B(equals(this.Temp1_2.item(12), G.Team_ID)) || B((B(equals(G.Character_name, "Cat Bot")) && B(equals(G.Scoping, "1"))))))))))) {
                  if (B(equals(this.Temp1_2.item(12), G.Team_ID))) {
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
                  this.changeXBy((N((N(52) / N((N(this.Temp1_2.item(22)) / N(this.Temp1_2.item(21)))))) * N(G.Zoom_temp)));
                  this.penUp();
                  this.changeXBy((N((N(26) + N((N(-52) / N((N(this.Temp1_2.item(22)) / N(this.Temp1_2.item(21)))))))) * N(G.Zoom_temp)));
                  this.changeXBy(this.f);
                  this.changeYBy(this.g);
                  this.changeYBy((N(13) * N(G.Zoom_temp)));
                }
                if (B(equals(this.Temp1_2.item(34), "00"))) {
                  if (B(this.Chat_user.contains(this.Temp1_2.item(1)))) {
                    this.f = this.Chat_user.itemNum(this.Temp1_2.item(1));
                    this.Chat_user.replace((N(this.f) + N(1)), (N(this.Chat_user.item((N(this.f) + N(1)))) - N(G.FPS_temp)));
                    if (B((compare(this.Chat_user.item((N(this.f) + N(1))), "1") < 0))) {
                      const _cnt86 = Math.max(0, Math.floor(N(2)));
                      for (let _rep86 = 0; _rep86 < _cnt86; _rep86++) {
                        this.Chat_user.delete(this.f);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                  }
                }
                if (B(equals(this.Temp1_2.item(33), "1"))) {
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
                if (B((!B(S(this.Temp1_2.item(G.Number_of_data)).toLowerCase().includes(S("!").toLowerCase()))))) {
                  if (B((B((compare(this.h, "15") < 0)) && B(equals(G.Not_hit, "1"))))) {
                    this.setEffect("BRIGHTNESS", 0);
                    this.pointInDirection(90);
                    yield* this.Stamp(this.x, this.y, (N(55) * N(G.Zoom_temp)), (S("Rank plate") + S(this.Temp1_2.item(35))));
                    if (B((compare(this.Temp1_2.item(3), "400") < 0))) {
                      if (B(equals(this.Clicking, "1"))) {
                        this.Touch = this.Temp1_2.item(1);
                        this.Mouse_touch = "Player profile";
                      }
                    }
                  } else {
                    if (B((!B(equals(this.Temp1_2.item(28), "0"))))) {
                      this.setEffect("BRIGHTNESS", 0);
                      this.setEffect("COLOR", (N(G.Team_color_2.item(this.Temp1_2.item(28))) * N(2)));
                    }
                    if (B((B(equals(G.Lag_cutter, "0")) || B((B(equals(G.Lag_cutter, "1")) && B(equals(this.Temp1_2.item(12), G.Team_ID))))))) {
                      yield* this.Draw_text(this.Temp1_2.item(G.Number_of_data), (N((N((N(65.8) / N(this.d))) * N(100))) * N(G.Zoom_temp)), "C", this.x);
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
      if (B((B((!B(equals(G.Team_color, "0")))) && B(equals(G.ID, G.Team_ID))))) {
        if (B(equals(G.Team.item((N(G.Team.itemNum((S("2") + S(G.ID)))) + N(1))), ""))) {
          if (B(equals(G.TEAMMODE, "0"))) {
            yield* this.CSM_menu("43", "-1", "C", "0");
            if (B((compare(G.Menu.item(43), "1") < 0))) {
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
      this.Temp1_2.deleteAll();
      this.b = "0";
      const _cnt87 = Math.max(0, Math.floor(N(G.Number_of_data)));
      for (let _rep87 = 0; _rep87 < _cnt87; _rep87++) {
        this.b = N(this.b) + N(1);
        this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(this.b))));
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw square" (warp)
  *Draw_square(): ScriptGen {
    this.rt.pushWarp();
    try {
        this.a = mathop("floor", (N((N((N(-240) / N(G.Zoom_temp))) + N(25))) / N(50)));
        this.setPenColor("#b5b5b5");
        this.setPenSize((N(2) * N(G.Zoom_temp)));
        const _cnt88 = Math.max(0, Math.floor(N((N((N(mathop("abs", this.a)) * N(2))) + N(1)))));
        for (let _rep88 = 0; _rep88 < _cnt88; _rep88++) {
          this.gotoXY((N((N((N((N(this.a) * N(50))) - N(25))) + N(mod((N(0) - N(G.All_camera_x)), 50)))) * N(G.Zoom_temp)), 180);
          this.penDown();
          this.gotoXY((N((N((N((N(this.a) * N(50))) - N(25))) + N(mod((N(0) - N(G.All_camera_x)), 50)))) * N(G.Zoom_temp)), -180);
          this.penUp();
          this.a = N(this.a) + N(1);
          if (!this.rt.warpActive) yield;
        }
        this.a = mathop("floor", (N((N((N(180) / N(G.Zoom_temp))) + N(25))) / N(50)));
        const _cnt89 = Math.max(0, Math.floor(N((N((N(this.a) * N(2))) + N(1)))));
        for (let _rep89 = 0; _rep89 < _cnt89; _rep89++) {
          this.gotoXY(-240, (N((N((N((N(this.a) * N(50))) - N(25))) + N(mod((N(0) - N(G.All_camera_y)), 50)))) * N(G.Zoom_temp)));
          this.penDown();
          this.gotoXY(240, (N((N((N((N(this.a) * N(50))) - N(25))) + N(mod((N(0) - N(G.All_camera_y)), 50)))) * N(G.Zoom_temp)));
          this.penUp();
          this.a = N(this.a) + N(-1);
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Draw wall & object %s %s %s %s %s %s"
  *Draw_wall___object(size: any, Max_X: any, Max_Y: any, X: any, Y: any, Zoom_temp: any): ScriptGen {
      this.a = "0";
      yield* this.Pen_mode();
      const _cnt90 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
      for (let _rep90 = 0; _rep90 < _cnt90; _rep90++) {
        this.IDX = (N(G.Wall___object.item((N(this.a) + N(3)))) - N(X));
        this.IDY = (N(G.Wall___object.item((N(this.a) + N(4)))) - N(Y));
        if (B((B((compare(mathop("abs", this.IDX), Max_X) < 0)) && B((compare(mathop("abs", this.IDY), Max_Y) < 0))))) {
          this.gotoXY((N(this.IDX) * N(Zoom_temp)), (N(this.IDY) * N(Zoom_temp)));
          this.pointInDirection(90);
          this.b = G.Wall___object.item((N(this.a) + N(2)));
          if (B(equals(S(this.b).length, "1"))) {
            this.b = (S("0") + S(this.b));
          }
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
                const _cnt91 = Math.max(0, Math.floor(N(7)));
                for (let _rep91 = 0; _rep91 < _cnt91; _rep91++) {
                  this.b = N(this.b) + N(1);
                  this.Temp1_2.add(G.Wall___object.item((N(this.a) + N(this.b))));
                  if (!this.rt.warpActive) yield;
                }
                this.IDX = (N((N(this.Temp1_2.item(3)) * N(50))) - N(G.X));
                this.IDY = (N((N(this.Temp1_2.item(4)) * N(50))) - N(G.Y));
                this.b = "0";
                this.First_distance = "99999";
                const _cnt92 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
                for (let _rep92 = 0; _rep92 < _cnt92; _rep92++) {
                  if (B(equals(G.CLOUD.item((N(this.b) + N(16))), "1"))) {
                    this.c = mathop("sqrt", (N((N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(3)))) - N((N(this.Temp1_2.item(3)) * N(50))))))) + N((N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50))))) * N((N(G.CLOUD.item((N(this.b) + N(4)))) - N((N(this.Temp1_2.item(4)) * N(50)))))))));
                    if (B((compare(this.c, this.First_distance) < 0))) {
                      this.First_distance = this.c;
                    }
                  }
                  this.b = N(this.b) + N(G.Number_of_data);
                  if (!this.rt.warpActive) yield;
                }
                if (B((compare(this.First_distance, "130") < 0))) {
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
                this.switchCostume("Door");
                yield* this.Set_size((N((N(this.Temp1_2.item(7)) + N(3))) * N(G.Zoom_temp)), this.costumeNumberName("name"));
                this.stamp();
                this.setEffect("GHOST", 0);
                this.b = "0";
                const _cnt93 = Math.max(0, Math.floor(N(7)));
                for (let _rep93 = 0; _rep93 < _cnt93; _rep93++) {
                  this.b = N(this.b) + N(1);
                  G.Wall___object.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
                  if (!this.rt.warpActive) yield;
                }
              }
            } else {
              if (B(equals(this.b, "01"))) {
                this.switchCostume("Wall");
              }
              if (B(equals(this.b, "03"))) {
                this.switchCostume("Bush");
              }
              if (B(equals(this.b, "04"))) {
                this.switchCostume("Map pointer");
              }
              if (B(equals(this.b, "05"))) {
                this.switchCostume("PVP manager");
              }
              if (B(equals(this.b, "06"))) {
                this.switchCostume("Spike wall");
              }
              if (B(equals(this.b, "08"))) {
                this.switchCostume("Auto buffer");
              }
              if (B(equals(this.b, "09"))) {
                this.switchCostume("Teaming machine");
              }
              if (B(equals(this.b, "10"))) {
                this.switchCostume("Information base");
              }
              if (B(equals(this.b, "11"))) {
                this.switchCostume("Locker");
              }
              if (B(equals(this.b, "12"))) {
                this.switchCostume("Minigame hub1");
              }
              if (B(equals(this.b, "13"))) {
                this.switchCostume("Minigame hub2");
              }
              if (B(equals(this.b, "14"))) {
                this.switchCostume("Telescope");
              }
              if (B(equals(this.b, "15"))) {
                if (B((compare("0", G.Wall___object.item((N(this.a) + N(5)))) < 0))) {
                  this.switchCostume("Skill spot0");
                  G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) - N(G.FPS_temp)));
                } else {
                  this.switchCostume("Skill spot1");
                  if (B((B((compare(mathop("abs", (N((N(G.Wall___object.item((N(this.a) + N(3)))) * N(50))) - N(G.X))), "25") < 0)) && B((compare(mathop("abs", (N((N(G.Wall___object.item((N(this.a) + N(4)))) * N(50))) - N(G.Y))), "25") < 0))))) {
                    G.Skill_point = G.Max_skill_point;
                    G.Wall___object.replace((N(this.a) + N(5)), "300");
                  }
                }
              }
              if (B(equals(this.b, "16"))) {
                this.switchCostume("Reporter");
              }
              if (B(equals(this.b, "17"))) {
                this.switchCostume("Computer");
              }
              if (B(equals(this.b, "18"))) {
                this.switchCostume("Grid wall");
              }
              if (B(equals(this.b, "19"))) {
                this.pointInDirection(G.Wall___object.item((N(this.a) + N(5))));
                this.switchCostume("Booster");
              }
              if (B(equals(this.b, "25"))) {
                this.switchCostume("Shield");
              }
              if (B(equals(this.b, "26"))) {
                this.switchCostume("Record player");
              }
              if (B(equals(this.b, "27"))) {
                this.switchCostume("Mud");
              }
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
                  this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item((N(8) + N((compare("64", G.Wall___object.item((N(this.a) + N(3)))) < 0)))))) * N(2)));
                }
              }
              yield* this.Set_size(size, this.costumeNumberName("name"));
              this.stamp();
              this.setEffect("COLOR", 0);
              this.setEffect("GHOST", 0);
            }
          }
          yield* this.Pen_mode();
        }
        this.a = N(this.a) + N(7);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Hit wall"
  *Hit_wall(): ScriptGen {
      this.Wall_position.deleteAll();
      this.a = "0";
      const _cnt94 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
      for (let _rep94 = 0; _rep94 < _cnt94; _rep94++) {
        this.b = G.Wall___object.item((N(this.a) + N(3)));
        this.c = G.Wall___object.item((N(this.a) + N(2)));
        if (B(equals(S(this.c).length, "1"))) {
          this.c = (S("0") + S(this.c));
        }
        if (B((B((B((compare(G.X, "450") < 0)) && B((compare(this.b, "9") < 0)))) || B((B((compare("400", G.X) < 0)) && B((compare("8", this.b) < 0))))))) {
          this.IDX = (N((N(this.b) * N(50))) - N(G.X));
          this.IDY = (N((N(G.Wall___object.item((N(this.a) + N(4)))) * N(50))) - N(G.Y));
          if (B(S("01 04 05 06 08 09 10 11 12 13 16 17 18 20 21 22 24 26 28").toLowerCase().includes(S(this.c).toLowerCase()))) {
            this.d = G.Wall___object.item((N(this.a) + N(1)));
            if (B(S("01 06 20 21 22 24 28").toLowerCase().includes(S(this.c).toLowerCase()))) {
              if (B(this.Laser_sight.contains(this.d))) {
                this.b = this.Laser_sight.itemNum(this.d);
                const _cnt95 = Math.max(0, Math.floor(N((N((N(this.Laser_sight.length) - N(this.b))) + N(1)))));
                for (let _rep95 = 0; _rep95 < _cnt95; _rep95++) {
                  this.Laser_sight.delete(this.b);
                  if (!this.rt.warpActive) yield;
                }
              }
            }
            if (B((B((compare(mathop("abs", this.IDX), "100") < 0)) && B((compare(mathop("abs", this.IDY), "100") < 0))))) {
              this.Wall_position.add(this.d);
            }
          }
          if (B(equals(this.c, "28"))) {
            if (B((B((compare(mathop("abs", this.IDX), "500") < 0)) && B((compare(mathop("abs", this.IDY), "500") < 0))))) {
              if (B((B((B(equals(letterOf(G.Team_ID, 1), "1")) && B((compare("3200", G.X) < 0)))) || B((B(equals(letterOf(G.Team_ID, 1), "2")) && B((compare(G.X, "3200") < 0))))))) {
                yield* this.Put_buff("負のジェムエネルギー", "5");
              }
            }
          }
          if (B((B((compare(mathop("abs", this.IDX), "150") < 0)) && B((compare(mathop("abs", this.IDY), "150") < 0))))) {
            if (B(equals(this.c, "03"))) {
              this.d = (N(26) + N((N(equals(G.Character_name, "Military Pico")) * N(75))));
              if (B((B((compare(mathop("abs", this.IDX), this.d) < 0)) && B((compare(mathop("abs", this.IDY), this.d) < 0))))) {
                G.Bush = "1";
                G.Hiding = "1";
              }
            }
            if (B(equals(this.c, "06"))) {
              if (B((B((B((compare(mathop("abs", this.IDX), "60") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0)))) || B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "60") < 0))))))) {
                if (B((compare(G.Health, "1") < 0))) {
                  this.b = "1";
                } else {
                  this.b = "0";
                }
                G.Health = N(G.Health) + N((N(-1) * N(G.FPS_temp)));
                if (B((compare(G.Health, "1") < 0))) {
                  if (B(equals(this.b, "1"))) {
                    G.Health = "0";
                  } else {
                    G.Health = "1";
                  }
                }
                this.rt.soundPlay("f9d7c0281414d973eb610d451b5f0057.wav");
                G.Menu.replace(6, "1");
                G.Menu.replace(7, "100");
                G.Menu.replace(8, "1");
              }
            }
            if (B(equals(this.c, "19"))) {
              if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
                this.rt.soundPlay("1f677c90defb2dac32537b31704c9f29.wav");
                G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", G.Wall___object.item((N(this.a) + N(5))))) * N((N(10) * N(G.FPS_temp)))));
                G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", G.Wall___object.item((N(this.a) + N(5))))) * N((N(10) * N(G.FPS_temp)))));
              }
            }
            if (B(equals(this.c, "27"))) {
              if (B((B((compare(mathop("abs", this.IDX), "26") < 0)) && B((compare(mathop("abs", this.IDY), "26") < 0))))) {
                this.Mud = "1";
              }
            }
          }
          if (B(equals(this.c, "23"))) {
            if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
              if (B((compare(G.Wall___object.item((N(this.a) + N(6))), "0") < 0))) {
                if (B(equals(G.Special_weapon, "0"))) {
                  G.Wall___object.replace((N(this.a) + N(5)), (N(G.Wall___object.item((N(this.a) + N(5)))) + N((N(15) * N(G.FPS_temp)))));
                  if (B((compare("2250", G.Wall___object.item((N(this.a) + N(5)))) < 0))) {
                    this.rt.soundPlay("7edfcb8723fa4a5c7fa75b34b019756c.wav");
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
          if (B(equals(this.c, "04"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("2", "160", "M", "5");
            } else {
              yield* this.CSM_menu("2", "520", "M", "5");
            }
          }
          if (B(equals(this.c, "05"))) {
            if (B((B((compare(mathop("abs", this.IDX), "25") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("95", "160", "M", "4");
            } else {
              yield* this.CSM_menu("95", "520", "M", "4");
            }
          }
          if (B(equals(this.c, "11"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              if (B(equals(G.Menu.item(19), "0"))) {
                this.d = G.Got_weapon.length;
                this.f = "0";
                const _cnt96 = Math.max(0, Math.floor(N(G.Got_weapon.length)));
                for (let _rep96 = 0; _rep96 < _cnt96; _rep96++) {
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
          if (B(equals(this.c, "16"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "75") < 0))))) {
              yield* this.CSM_menu("86", "160", "M", "4");
            } else {
              yield* this.CSM_menu("86", "520", "M", "4");
            }
          }
          if (B(equals(this.c, "17"))) {
            if (B((B((compare(mathop("abs", this.IDX), "75") < 0)) && B((compare(mathop("abs", this.IDY), "25") < 0))))) {
              yield* this.CSM_menu("94", "160", "M", "4");
            } else {
              yield* this.CSM_menu("94", "520", "M", "4");
            }
          }
        }
        if (B(S("20 21 22 23 24 28").toLowerCase().includes(S(this.c).toLowerCase()))) {
          G.Wall___object.replace((N(this.a) + N(6)), (N(G.Wall___object.item((N(this.a) + N(6)))) - N(G.FPS_temp)));
        }
        this.a = N(this.a) + N(7);
        if (!this.rt.warpActive) yield;
      }
      this.c = (N(G.X) - N(G.Menu.item(10)));
      this.d = (N(G.Y) - N(G.Menu.item(11)));
      this.b = (N(mathop("abs", this.c)) + N(mathop("abs", this.d)));
      if (B((B((B((compare(G.FPS, "15") < 0)) || B((compare("1.5", (N(mathop("abs", G.Speed_x)) + N(mathop("abs", G.Speed_y)))) < 0)))) || B((compare(this.b, "100") < 0))))) {
        if (B((B((compare("10", (N(mathop("abs", G.Speed_x)) + N(mathop("abs", G.Speed_y)))) < 0)) && B((compare("100", this.b) < 0))))) {
          G.X = G.Menu.item(10);
          G.Y = G.Menu.item(11);
        } else {
          if (B((B((compare("7", (N(mathop("abs", this.c)) / N(G.FPS_temp))) < 0)) || B((compare("7", (N(mathop("abs", this.d)) / N(G.FPS_temp))) < 0))))) {
            if (B((compare("15", this.b) < 0))) {
              yield* this.Get_mission_point("Dash", "15");
            } else {
              yield* this.Get_mission_point("Dash", this.b);
            }
          }
          this.b = mathop("ceiling", (N(this.b) / N(1)));
          this.f = (N(this.c) / N(this.b));
          this.g = (N(this.d) / N(this.b));
          if (B(equals(this.c, "0"))) {
            this.c = (N((N((compare(mod(G.X, 50), "25") < 0)) * N(2))) - N(1));
          } else {
            this.c = (N(this.c) / N(mathop("abs", this.c)));
          }
          if (B(equals(this.d, "0"))) {
            this.d = (N((N((compare(mod(G.Y, 50), "25") < 0)) * N(2))) - N(1));
          } else {
            this.d = (N(this.d) / N(mathop("abs", this.d)));
          }
          G.X = G.Menu.item(10);
          G.Y = G.Menu.item(11);
          yield* this.Fix_position(this.b, (N(this.Temp1_2.item(3)) * N(50)), (N(this.Temp1_2.item(4)) * N(50)), (N((N((compare("0", this.c) < 0)) * N(30))) - N(15)), (N((N((compare("0", this.d) < 0)) * N(30))) - N(15)));
        }
      }
      if (B((compare("0", G.Menu.item(14)) < 0))) {
        G.All_camera_x = (N(G.X) + N((N(G.Camera_x) + N(random(-3, 3)))));
        G.All_camera_y = (N(G.Y) + N((N(G.Camera_y) + N(random(-3, 3)))));
        yield* this.CSM_menu("14", "-1", "C", "0");
      } else {
        G.All_camera_x = (N(G.X) + N(G.Camera_x));
        G.All_camera_y = (N(G.Y) + N(G.Camera_y));
      }
      if (B((compare("0", this.Laser_sight.length) < 0))) {
        G.Laser_sight_length = (N((N(this.Laser_sight.length) * N(50))) - N(5));
      } else {
        G.Laser_sight_length = "0";
      }
  }

  // procedure: "Draw inventory [a,b,c] %s %s"
  *Draw_inventory__a_b_c(number: any, v_length: any): ScriptGen {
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
      const _cnt97 = Math.max(0, Math.floor(N(this.a)));
      for (let _rep97 = 0; _rep97 < _cnt97; _rep97++) {
        this.penDown();
        this.changeXBy((N(v_length) - N(9)));
        this.penUp();
        this.changeXBy((N(0) - N((N(v_length) - N(9)))));
        this.changeYBy(1.84);
        if (!this.rt.warpActive) yield;
      }
      if (B((compare("0", G.Inventory_2.item((N(number) + N(5)))) < 0))) {
        this.setPenColor("#23da00");
      } else {
        this.setPenColor("#9a9a9a");
      }
      const _cnt98 = Math.max(0, Math.floor(N((N(18) - N(this.a)))));
      for (let _rep98 = 0; _rep98 < _cnt98; _rep98++) {
        this.penDown();
        this.changeXBy((N(v_length) - N(9)));
        this.penUp();
        this.changeXBy((N(0) - N((N(v_length) - N(9)))));
        this.changeYBy(1.84);
        if (!this.rt.warpActive) yield;
      }
      this.changeXBy((N(16) + N((N((N(v_length) - N(40))) / N(2)))));
      this.changeYBy(-17.6);
      this.pointInDirection(90);
      this.switchCostume((S("@") + S(G.Inventory_2.item((N(number) + N(1))))));
      this.size = N(85);
      this.stamp();
      yield* this.Pen_mode();
      this.changeYBy(-20);
      if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))) {
        this.a = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Inventory_2.item((N(number) + N(1)))))) + N(4)));
        if (B((compare("1", this.a) < 0))) {
          this.changeXBy((N((N(this.a) - N(1))) * N(-6)));
          this.b = "0";
          const _cnt99 = Math.max(0, Math.floor(N(this.a)));
          for (let _rep99 = 0; _rep99 < _cnt99; _rep99++) {
            this.b = N(this.b) + N(1);
            if (B((compare(this.b, (N(mathop("floor", (N(G.Inventory_2.item((N(number) + N(3)))) / N(G.Inventory_2.item((N(number) + N(4))))))) + N(1))) < 0))) {
              this.setPenColor("#ffb700");
            } else {
              this.setPenColor("#4e3800");
            }
            this.setPenSize(10);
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

  // procedure: "Shot [c] %s %b"
  *Shot__c(number: any, Full: any): ScriptGen {
      if (B(equals(G.Block_num, "0"))) {
        G.Shooting = "1";
        this.c = "0";
        if (B((B(Full) || B((B((compare("0", G.Menu.item(35)) < 0)) && B((compare(G.Menu.item(36), "1") < 0))))))) {
          G.Menu.replace(56, "0");
          if (B((compare(number, "800") < 0))) {
            yield* this.Sound(G.Item_list.item((N(G.Item_list.itemNum(G.Inventory_2.item((N(number) + N(1))))) + N(9))));
            this.c = "1";
          }
          G.Shot = N(G.Shot) + N(1);
          if (B((compare("99", G.Shot) < 0))) {
            G.Shot = "0";
          }
          if (B(equals(S(G.Shot).length, "1"))) {
            G.Shot = (S("0") + S(G.Shot));
          }
          if (B((compare(number, "800") < 0))) {
            if (B(equals(G.Charge, "00"))) {
              if (B((compare(G.Inventory_2.item((N(number) + N(5))), "2") < 0))) {
                G.Charge = "00";
              } else {
                G.Charge = (N(mathop("floor", G.Inventory_2.item((N(number) + N(5))))) - N(1));
                if (B((compare(S(G.Charge).length, "2") < 0))) {
                  G.Charge = (S("0") + S(G.Charge));
                }
              }
            }
            if (B((!B(equals(G.Inventory_2.item((N(number) + N(1))), ""))))) {
              G.My_shot.add((S((N(G.Weapon_name.itemNum(G.Inventory_2.item((N(number) + N(1))))) + N(100))) + S((S(G.Shot) + S(G.Charge)))));
            }
            if (B(S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
              G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) - N((N((S(letterOf(this.a, (N(S(this.a).length) - N(1)))) + S(letterOf(this.a, S(this.a).length)))) - N(10)))));
              if (B((compare(G.Inventory_2.item((N(number) + N(3))), "1") < 0))) {
                G.Inventory_2.replace((N(number) + N(3)), "-1");
              }
            } else {
              G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) - N(G.Inventory_2.item((N(number) + N(4))))));
              if (B((compare(G.Inventory_2.item((N(number) + N(3))), "1") < 0))) {
                G.Inventory_2.replace((N(number) + N(3)), "0");
              }
            }
            G.Inventory_2.replace((N(number) + N(5)), "0");
          } else {
            G.My_shot.add((S(number) + S((S(G.Shot) + S("00")))));
          }
        }
      }
  }

  // procedure: "Reload inventory %s"
  *Reload_inventory(number: any): ScriptGen {
      if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
        if (B((compare(G.Inventory_2.item((N(number) + N(3))), "0") < 0))) {
          G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) - N(G.FPS_temp)));
          if (B((compare(G.Inventory_2.item((N(number) + N(4))), mathop("abs", G.Inventory_2.item((N(number) + N(3))))) < 0))) {
            G.Inventory_2.replace((N(number) + N(3)), G.Inventory_2.item((N(number) + N(4))));
          }
        } else {
          if (B((B((!B(equals(number, G.Inventory)))) && B((!B(equals(G.Inventory_2.item((N(number) + N(3))), G.Inventory_2.item((N(number) + N(4)))))))))) {
            G.Inventory_2.replace((N(number) + N(3)), (N(0) - N(G.Inventory_2.item((N(number) + N(3))))));
          }
        }
      } else {
        if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))) {
          this.b = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Inventory_2.item((N(number) + N(1)))))) + N(4)));
          if (B((compare("1", this.b) < 0))) {
            this.b = (N(G.Inventory_2.item((N(number) + N(4)))) * N(this.b));
          } else {
            this.b = G.Inventory_2.item((N(number) + N(4)));
          }
        } else {
          this.b = G.Inventory_2.item((N(number) + N(4)));
        }
        if (B((compare(G.Inventory_2.item((N(number) + N(3))), G.Inventory_2.item((N(number) + N(4)))) < 0))) {
          this.a = "0";
        } else {
          this.a = "1";
          if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("チャージ").toLowerCase()))) {
            this.d = G.Inventory_2.item((N(number) + N(2)));
            this.c = S(this.d).length;
            this.e = "0";
            if (B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))) {
              this.e = "1";
            } else {
              if (B(equals(G.Scoping, "0"))) {
                G.Inventory_2.replace((N(number) + N(5)), "0");
              } else {
                this.e = "1";
              }
            }
            if (B(equals(this.e, "1"))) {
              this.f = G.Inventory_2.item((N(number) + N(5)));
              this.g = this.f;
              this.f = N(this.f) + N((N((N(100) / N((N((S(letterOf(this.d, (N(this.c) - N(3)))) + S((S(letterOf(this.d, (N(this.c) - N(2)))) + S((S(letterOf(this.d, (N(this.c) - N(1)))) + S(letterOf(this.d, this.c)))))))) - N(1000))))) * N(G.FPS_temp)));
              if (B((compare("100", this.f) < 0))) {
                this.f = "100";
              }
              G.Inventory_2.replace((N(number) + N(5)), this.f);
              if (B((!B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
                if (B((compare(mod(this.f, 33), mod(this.g, 33)) < 0))) {
                  if (B((compare("99", this.f) < 0))) {
                    this.rt.soundPlay("ca5eef450749e5d17ca44e9bbf99d660.wav");
                  } else {
                    this.rt.soundPlay("86a19231efe401389c95e96209a27017.wav");
                  }
                }
              }
            }
          } else {
            G.Inventory_2.replace((N(number) + N(5)), "0");
          }
        }
        if (B((B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) || B((B((!B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())))) && B(equals(number, G.Inventory))))))) {
          if (B((B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("二丁拳銃").toLowerCase())) && B(equals(G.Scoping, "1"))))) {
            G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) + N((N(1.5) * N(G.FPS_temp)))));
          } else {
            G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) + N(G.FPS_temp)));
          }
        } else {
          if (B((!B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("呪い").toLowerCase()))))) {
            G.Inventory_2.replace((N(number) + N(3)), (N(G.Inventory_2.item((N(number) + N(3)))) + N((N(7) / N(G.FPS)))));
            if (B((!B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
              G.Inventory_2.replace((N(number) + N(5)), "0");
            }
          }
        }
        if (B((compare(this.b, G.Inventory_2.item((N(number) + N(3)))) < 0))) {
          G.Inventory_2.replace((N(number) + N(3)), this.b);
          if (B((B(equals(this.a, "0")) && B(S(G.Inventory_2.item((N(number) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
            this.rt.soundPlay("0f52dd6c15b191df05e0a7fadc536ffa.wav");
          }
        }
      }
  }

  // procedure: "Set val" (warp)
  *Set_val(): ScriptGen {
    this.rt.pushWarp();
    try {
        this.visible = false;
        G.Number_of_data = G.Cloud_memo.length;
        yield* this.Create_user_ID();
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
        G.Menu.deleteAll();
        const _cnt100 = Math.max(0, Math.floor(N(116)));
        for (let _rep100 = 0; _rep100 < _cnt100; _rep100++) {
          G.Menu.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Menu.replace(2, "520");
        G.Menu.replace(20, "520");
        G.Menu.replace(23, "40");
        G.Menu.replace(24, "-250");
        G.Menu.replace(41, "520");
        G.Menu.replace(49, (N(this.rt.daysSince2000()) * N(86400)));
        G.Menu.replace(51, "160");
        G.Menu.replace(62, "270");
        G.Menu.replace(63, "-");
        G.Menu.replace(69, "520");
        G.Menu.replace(70, "520");
        G.Menu.replace(76, "-1");
        G.Menu.replace(85, "0000");
        G.Menu.replace(86, "520");
        G.Menu.replace(94, "520");
        G.Menu.replace(95, "520");
        G.Menu.replace(98, "100");
        G.Menu.replace(100, "-352");
        G.Menu.replace(101, "-352");
        G.Menu.replace(102, "-352");
        G.Menu.replace(103, "-352");
        G.Menu.replace(111, "0000");
        G.Menu.replace(113, "233");
        G.Menu.replace(116, "-");
        this.Inventory_mode.deleteAll();
        this.Inventory_mode.add("1");
        const _cnt101 = Math.max(0, Math.floor(N(6)));
        for (let _rep101 = 0; _rep101 < _cnt101; _rep101++) {
          this.Inventory_mode.add("");
          if (!this.rt.warpActive) yield;
        }
        const _cnt102 = Math.max(0, Math.floor(N(15)));
        for (let _rep102 = 0; _rep102 < _cnt102; _rep102++) {
          this.Inventory_mode.add("");
          this.Inventory_mode.add("");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          this.Inventory_mode.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Turrets.deleteAll();
        G.Turrets.add("3200");
        G.Turrets.add("0");
        G.Turrets.add("90");
        G.Turrets.add("83");
        G.Turrets.add("0");
        G.Turrets.add("戦車");
        G.Turrets.add("0");
        const _cnt103 = Math.max(0, Math.floor(N(8)));
        for (let _rep103 = 0; _rep103 < _cnt103; _rep103++) {
          G.Turrets.add("");
          if (!this.rt.warpActive) yield;
        }
        G.Turrets.add("4300");
        G.Turrets.add("-750");
        G.Turrets.add("90");
        G.Turrets.add("83");
        G.Turrets.add("0");
        G.Turrets.add("0");
        G.Turrets.add("0");
        G.Turrets.add("-");
        const _cnt104 = Math.max(0, Math.floor(N(7)));
        for (let _rep104 = 0; _rep104 < _cnt104; _rep104++) {
          G.Turrets.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.Team_chat.deleteAll();
        G.My_shot.deleteAll();
        const _cnt105 = Math.max(0, Math.floor(N(9)));
        for (let _rep105 = 0; _rep105 < _cnt105; _rep105++) {
          G.My_shot.add("0000000");
          if (!this.rt.warpActive) yield;
        }
        this.Players_hit.deleteAll();
        G.My_hit.deleteAll();
        const _cnt106 = Math.max(0, Math.floor(N(6)));
        for (let _rep106 = 0; _rep106 < _cnt106; _rep106++) {
          G.My_hit.add("000000000");
          if (!this.rt.warpActive) yield;
        }
        G.DATA.deleteAll();
        const _cnt107 = Math.max(0, Math.floor(N(10)));
        for (let _rep107 = 0; _rep107 < _cnt107; _rep107++) {
          G.DATA.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Motion.deleteAll();
        const _cnt108 = Math.max(0, Math.floor(N(10)));
        for (let _rep108 = 0; _rep108 < _cnt108; _rep108++) {
          G.Motion.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.Buff_name.deleteAll();
        G.Mobile_2.deleteAll();
        G.Mobile_2.add("-100");
        G.Mobile_2.add("0");
        G.Mobile_2.add("100");
        G.Mobile_2.add("0");
        G.Mobile_2.add("-");
        const _cnt109 = Math.max(0, Math.floor(N(19)));
        for (let _rep109 = 0; _rep109 < _cnt109; _rep109++) {
          G.Mobile_2.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.a = "1";
        const _cnt110 = Math.max(0, Math.floor(N((N(G.Buff.length) / N(20)))));
        for (let _rep110 = 0; _rep110 < _cnt110; _rep110++) {
          this.Buff_name.add(G.Buff.item(this.a));
          this.a = N(this.a) + N(20);
          if (!this.rt.warpActive) yield;
        }
        this.Bullet_name.deleteAll();
        this.a = "0";
        const _cnt111 = Math.max(0, Math.floor(N(G.Bullet_list.length)));
        for (let _rep111 = 0; _rep111 < _cnt111; _rep111++) {
          this.a = N(this.a) + N(1);
          if (B(equals(G.Bullet_list.item((N(this.a) - N(1))), ""))) {
            this.Bullet_name.add(G.Bullet_list.item(this.a));
          }
          if (!this.rt.warpActive) yield;
        }
        this.Bullet.deleteAll();
        this.a = "0";
        const _cnt112 = Math.max(0, Math.floor(N(this.Bullet_name.length)));
        for (let _rep112 = 0; _rep112 < _cnt112; _rep112++) {
          this.a = N(this.a) + N(1);
          this.Bullet.add(G.Bullet_list.itemNum(this.Bullet_name.item(this.a)));
          if (!this.rt.warpActive) yield;
        }
        this.a = "6";
        const _cnt113 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
        for (let _rep113 = 0; _rep113 < _cnt113; _rep113++) {
          G.Character_tree.replace(this.a, "0");
          this.a = N(this.a) + N(10);
          if (!this.rt.warpActive) yield;
        }
        G.Weapon_name.deleteAll();
        G.Weapon.deleteAll();
        this.a = "1";
        const _cnt114 = Math.max(0, Math.floor(N((N(G.Item_list.length) / N(14)))));
        for (let _rep114 = 0; _rep114 < _cnt114; _rep114++) {
          this.b = G.Item_list.item(this.a);
          G.Weapon_name.add(this.b);
          this.b = G.Item_list.item((N(this.a) + N(3)));
          if (B(S(this.b).toLowerCase().includes(S("m").toLowerCase()))) {
            if (B(equals(this.rt.current("MONTH"), (S(letterOf(this.b, 2)) + S(letterOf(this.b, 3)))))) {
              G.Item_list.replace((N(this.a) + N(3)), "10");
            } else {
              G.Item_list.replace((N(this.a) + N(3)), "60");
            }
          }
          G.Weapon.add(this.a);
          this.a = N(this.a) + N(14);
          if (!this.rt.warpActive) yield;
        }
        G.Shop_menu.deleteAll();
        G.Team_sub.deleteAll();
        this.c = "1";
        this.d = "0";
        this.e = "0";
        this.f = "0";
        this.switchCostume("*Gun");
        while (!B((!B(S(this.costumeNumberName("name")).toLowerCase().includes(S("*").toLowerCase()))))) {
          this.a = "1";
          this.b = "";
          const _cnt115 = Math.max(0, Math.floor(N((N(S(this.costumeNumberName("name")).length) - N(1)))));
          for (let _rep115 = 0; _rep115 < _cnt115; _rep115++) {
            this.a = N(this.a) + N(1);
            this.b = (S(this.b) + S(letterOf(this.costumeNumberName("name"), this.a)));
            if (!this.rt.warpActive) yield;
          }
          if (B((B((!B(equals(this.b, "Gun")))) && B((!B(G.Weapon_name.contains(this.b))))))) {
            G.Shop_menu.add("");
            this.f = this.b;
            if (B(equals(this.b, "Bomb"))) {
              this.e = "1";
            }
            if (B(equals(this.b, "Curse"))) {
              this.e = "2";
            }
            if (B(equals(this.e, "0"))) {
              this.c = N(this.c) + N(1);
            } else {
              if (B(equals(this.e, "1"))) {
                this.d = N(this.d) + N(1);
              }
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
        if (B((!B(equals(this.rt.username, "uk-400"))))) {
          G.Shop_menu.delete(G.Shop_menu.itemNum("コインガン"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("ワープボム"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("サンライトボム"));
          G.Shop_menu.delete(G.Shop_menu.itemNum("ショルダーファン"));
        }
        this.Starter.deleteAll();
        this.Starter.add("ピストル");
        if (B((B(equals(this.rt.current("MONTH"), "8")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))))) {
          this.Starter.add("スイカSMG");
        } else {
          this.Starter.add("マシンガン");
        }
        if (B((B(equals(this.rt.current("MONTH"), "12")) && B(equals(mod(this.rt.current("DATE"), 2), "0"))))) {
          this.Starter.add("スノーボールキャノン");
        } else {
          this.Starter.add("アサルトライフル");
        }
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt116 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let _rep116 = 0; _rep116 < _cnt116; _rep116++) {
          this.b = N(this.b) + N(1);
          this.c = G.Weapon_name.item(this.b);
          if (B((!B(equals(this.c, ""))))) {
            this.d = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + N(1)));
            if (B((B((!B((B(S(this.d).toLowerCase().includes(S("サブ").toLowerCase())) || B(S(this.d).toLowerCase().includes(S("呪い").toLowerCase())))))) && B((B(G.Shop_menu.contains(this.c)) && B((!B(this.Starter.contains(this.c))))))))) {
              this.Temp1_2.add(this.c);
            }
          }
          if (!this.rt.warpActive) yield;
        }
        if (B((!B(0)))) {
          this.Temp1_2.delete(this.Temp1_2.itemNum("コインガン"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("ショルダーファン"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("アキュレートスナイパー"));
        }
        this.b = mathop("floor", (N(this.rt.daysSince2000()) + N(0.2666)));
        this.d = (N((S(letterOf(this.b, (N(S(this.b).length) - N(1)))) + S(letterOf(this.b, S(this.b).length)))) + N((N(letterOf(this.b, S(this.b).length)) - N(letterOf(this.b, (N(S(this.b).length) - N(1)))))));
        this.Starter.add(this.Temp1_2.item((N(mod(this.d, this.Temp1_2.length)) + N(1))));
        this.Starter.add(this.Temp1_2.item((N(mod((N(this.d) + N((N(letterOf(this.b, S(this.b).length)) + N(1)))), this.Temp1_2.length)) + N(1))));
        this.Starter.add("");
        this.a = (N(this.Starter.length) + N(1));
        if (B((B(equals(this.rt.current("MONTH"), "12")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))))) {
          this.Starter.add("幸福のポーチ");
          this.Starter.add("アイスブーツ");
          this.Starter.add("かまくら");
        } else {
          this.Starter.add("手榴弾");
          if (B((B(equals(this.rt.current("MONTH"), "10")) && B(equals(mod(this.rt.current("DATE"), 2), "1"))))) {
            this.Starter.add("トリック");
            this.Starter.add("トリート");
          } else {
            this.Starter.add("ミニ手榴弾");
            this.Starter.add("フラッシュボム");
          }
        }
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt117 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let _rep117 = 0; _rep117 < _cnt117; _rep117++) {
          this.b = N(this.b) + N(1);
          this.c = G.Weapon_name.item(this.b);
          if (B((!B(equals(this.c, ""))))) {
            if (B((B(S(G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(this.c))) + N(1)))).toLowerCase().includes(S("サブ").toLowerCase())) && B((B(G.Shop_menu.contains(this.c)) && B((!B(this.Starter.contains(this.c))))))))) {
              this.Temp1_2.add(this.c);
            }
          }
          if (!this.rt.warpActive) yield;
        }
        if (B((!B(0)))) {
          this.Temp1_2.delete(this.Temp1_2.itemNum("ラバーチャーム"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("ワープボム"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("マジックワープ"));
          this.Temp1_2.delete(this.Temp1_2.itemNum("サンライトボム"));
        }
        this.b = mathop("floor", (N(this.rt.daysSince2000()) + N(0.2666)));
        this.Starter.add(this.Temp1_2.item((N(mod((N(this.d) - N((N(letterOf(this.b, S(this.b).length)) + N(1)))), this.Temp1_2.length)) + N(1))));
        this.Starter.add("1");
        this.Starter.add(this.a);
        G.Guard.deleteAll();
        this.a = "0";
        const _cnt118 = Math.max(0, Math.floor(N((N(G.Pet_data.length) / N(10)))));
        for (let _rep118 = 0; _rep118 < _cnt118; _rep118++) {
          G.Pet_data.replace((N(this.a) + N(3)), "0");
          G.Pet_data.replace((N(this.a) + N(6)), "0");
          if (B((compare((N(this.a) + N(1)), G.Pet_data.itemNum("uk-400")) < 0))) {
            G.Menu.replace(88, (N(G.Menu.item(88)) + N(1)));
            if (B((!B(equals(this.rt.username, "uk-400"))))) {
              G.Menu.replace(88, "3");
            }
          } else {
            if (B(equals(G.Pet_data.item((N(this.a) + N(1))), this.rt.username))) {
              G.Menu.replace(88, (N(G.Menu.item(88)) + N(1)));
              G.Menu.replace(89, (N(this.a) / N(10)));
            }
          }
          this.a = N(this.a) + N(10);
          if (!this.rt.warpActive) yield;
        }
        this.Character_status.deleteAll();
        this.a = "2";
        const _cnt119 = Math.max(0, Math.floor(N(6)));
        for (let _rep119 = 0; _rep119 < _cnt119; _rep119++) {
          this.a = N(this.a) + N(1);
          this.b = "0";
          this.c = "99999";
          this.d = "-99999";
          const _cnt120 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
          for (let _rep120 = 0; _rep120 < _cnt120; _rep120++) {
            if (B((!B(equals(G.Character_2.item((N((N(mathop("floor", (N((N(this.b) + N(this.a))) / N(15)))) * N(15))) + N(1))), "-"))))) {
              this.e = G.Character_2.item((N(this.b) + N(this.a)));
              if (B((compare(this.e, this.c) < 0))) {
                this.c = this.e;
              }
              if (B((compare(this.d, this.e) < 0))) {
                this.d = this.e;
              }
            }
            this.b = N(this.b) + N(15);
            if (!this.rt.warpActive) yield;
          }
          this.Character_status.add(this.c);
          this.Character_status.add(this.d);
          if (!this.rt.warpActive) yield;
        }
        G.Inventory_2.deleteAll();
        const _cnt121 = Math.max(0, Math.floor(N(5)));
        for (let _rep121 = 0; _rep121 < _cnt121; _rep121++) {
          const _cnt122 = Math.max(0, Math.floor(N(2)));
          for (let _rep122 = 0; _rep122 < _cnt122; _rep122++) {
            G.Inventory_2.add("");
            if (!this.rt.warpActive) yield;
          }
          const _cnt123 = Math.max(0, Math.floor(N(4)));
          for (let _rep123 = 0; _rep123 < _cnt123; _rep123++) {
            G.Inventory_2.add("0");
            if (!this.rt.warpActive) yield;
          }
          if (!this.rt.warpActive) yield;
        }
        G.Inventory_2.add("1");
        G.Temp_inventory.deleteAll();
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
        G.Creator = (N(S(this.rt.username).toLowerCase().includes(S("k-400").toLowerCase())) + N(this.Creator.contains(this.rt.username)));
        if (B(equals(this.rt.language, "日本語"))) {
          G.Language = "1";
        } else {
          G.Language = "2";
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Set size %s %s"
  *Set_size(size: any, costume: any): ScriptGen {
      if (B((compare(size, "100") < 0))) {
        this.switchCostume("Small");
      } else {
        this.switchCostume("Pen");
      }
      this.size = N(size);
      this.switchCostume(costume);
  }

  // procedure: "Draw bullet %s %b"
  *Draw_bullet(size: any, Golden_Bot: any): ScriptGen {
      this.rotationStyle = "all around";
      this.a = "0";
      const _cnt124 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
      for (let _rep124 = 0; _rep124 < _cnt124; _rep124++) {
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt125 = Math.max(0, Math.floor(N(10)));
        for (let _rep125 = 0; _rep125 < _cnt125; _rep125++) {
          this.b = N(this.b) + N(1);
          this.Temp1_2.add(G.Bullet_and_effect.item((N(this.a) + N(this.b))));
          if (!this.rt.warpActive) yield;
        }
        if (B((B(equals(this.Temp1_2.item(1), "0000")) || B(G.IDs.contains(this.Temp1_2.item(1)))))) {
          yield* this.Pen_mode();
          this.IDX = (N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp));
          this.IDY = (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp));
          this.pointInDirection(this.Temp1_2.item(5));
          if (B((B(equals(this.Temp1_2.item(2), "Money")) && B(equals(this.rt.current("MONTH"), "12"))))) {
            this.switchCostume(":Money star");
          } else {
            this.switchCostume((S(":") + S(this.Temp1_2.item(2))));
          }
          if (B((!B(equals(this.costumeNumberName("name"), "Pen"))))) {
            yield* this.Stamp(this.IDX, this.IDY, size, this.costumeNumberName("name"));
          }
          this.First_number = "-";
          this.First_type = "0";
          this.b = this.Bullet.item(this.Bullet_name.itemNum(this.Temp1_2.item(2)));
          this.c = "0";
          this.IF = "0";
          this.IF_ACT = "1";
          this.Bullet_team_ID = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(11)));
          this.Hit = "0";
          if (B((B((B((!B(equals(this.Temp1_2.item(1), "0000")))) && B((!B(G.IDs.contains(this.Temp1_2.item(1))))))) || B((B((compare("5000", mathop("abs", this.Temp1_2.item(3))) < 0)) || B((compare("5000", mathop("abs", this.Temp1_2.item(4))) < 0))))))) {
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
          this.b = "0";
          const _cnt126 = Math.max(0, Math.floor(N(10)));
          for (let _rep126 = 0; _rep126 < _cnt126; _rep126++) {
            this.b = N(this.b) + N(1);
            G.Bullet_and_effect.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
            if (!this.rt.warpActive) yield;
          }
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      this.a = this.Delete_bullet.length;
      const _cnt127 = Math.max(0, Math.floor(N(this.Delete_bullet.length)));
      for (let _rep127 = 0; _rep127 < _cnt127; _rep127++) {
        const _cnt128 = Math.max(0, Math.floor(N(10)));
        for (let _rep128 = 0; _rep128 < _cnt128; _rep128++) {
          G.Bullet_and_effect.delete((N(this.Delete_bullet.item(this.a)) + N(1)));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(-1);
        if (!this.rt.warpActive) yield;
      }
      this.Delete_bullet.deleteAll();
      G.Menu.replace(44, "0");
      if (B((compare((N(G.Max_health) / N(4)), G.Shield) < 0))) {
        G.Shield = (N(G.Max_health) / N(4));
      }
      if (B((compare(G.Health_timer, (N(G.Character_2.item((N(G.Character) + N(8)))) * N(40))) < 0))) {
        G.Health_timer = (N(G.Character_2.item((N(G.Character) + N(8)))) * N(40));
      }
      this.b = (N(this.Bullet_damage) + N(this.Bomb_damage));
      if (B((compare("0", this.Bullet_damage) < 0))) {
        this.Bullet_damage = (N(this.Bullet_damage) * N(G.Buff_effect.item(3)));
        if (B((compare(this.Bullet_damage, "1") < 0))) {
          this.Bullet_damage = "1";
        }
      }
      if (B((compare("0", this.Bomb_damage) < 0))) {
        this.Bomb_damage = (N(this.Bomb_damage) * N(G.Buff_effect.item(4)));
        if (B((compare(this.Bomb_damage, "0") < 0))) {
          this.Bomb_damage = "0";
        }
      }
      this.a = (N(this.Bullet_damage) + N(this.Bomb_damage));
      yield* this.Get_mission_point("Block damage", Math.round(N((N(this.b) - N(this.a)))));
      if (B((B(equals(G.Special_weapon, "1")) && B((compare(this.a, "0") < 0))))) {
        this.a = "0";
      }
      if (B((!B(equals(this.a, "0"))))) {
        if (B((B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))))) {
          if (B((compare("0", G.Health) < 0))) {
            this.b = G.Health;
            if (B((compare("0", this.Bullet_damage) < 0))) {
              G.Menu.replace(44, "1");
              if (B(Golden_Bot)) {
                yield* this.Put_buff("ブースト", "30");
              }
            }
            if (B((B((compare("0", G.Shield) < 0)) && B((compare("0", this.a) < 0))))) {
              this.rt.soundPlay("635ae409e71a531266fe63acc4b4629f.wav");
              G.Menu.replace(98, "0");
              G.Shield = N(G.Shield) + N((N(0) - N(this.a)));
              if (B((compare(G.Shield, "0") < 0))) {
                G.Shield = "0";
              }
            } else {
              G.Health = N(G.Health) + N((N(0) - N(this.Bullet_damage)));
              G.Health = N(G.Health) + N((N(0) - N(this.Bomb_damage)));
              if (B((compare("0", this.a) < 0))) {
                this.rt.soundPlay("f9d7c0281414d973eb610d451b5f0057.wav");
                G.Bush_buff = N(G.Bush_buff) + N((N(this.a) * N(-5)));
                if (B((compare(G.Health, "0") < 0))) {
                  G.Health = "0";
                } else {
                  yield* this.Add_combat_data("Damage", Math.round(N(this.a)), this.Hit_ID);
                }
                G.Health_timer = N(G.Health_timer) + N(this.a);
                if (B((compare("0", G.Health_timer) < 0))) {
                  G.Health_timer = "450";
                }
              } else {
                this.rt.soundPlay("ded43f9689c20dc131459c3d712b8b32.wav");
                if (B((compare(G.Max_health, G.Health) < 0))) {
                  G.Health = G.Max_health;
                }
              }
            }
            if (B((compare("0", this.a) < 0))) {
              G.Health_timer = N(G.Health_timer) + N(this.a);
              if (B((compare("0", G.Health_timer) < 0))) {
                G.Health_timer = "450";
              }
            }
            if (B((compare("699", this.a) < 0))) {
              this.a = "699";
            }
            if (B((compare(this.a, "-200") < 0))) {
              this.a = "-200";
            }
            if (B((compare(G.Health, "1") < 0))) {
              if (B((compare(G.Menu.item(15), "100") < 0))) {
                this.rt.soundPlay("27a4ce867c2ed8d17aa61411838bd238.wav");
                G.My_hit.add((S(this.Hit_ID) + S((S((N(Math.round(N(this.a))) + N(300))) + S("00")))));
                G.Menu.replace(15, "150");
                G.Menu.replace(16, this.Hit_ID);
                yield* this.Get_mission_point("Death", "1");
                yield* this.Add_combat_data("Death", this.a, this.Hit_ID);
                if (B(equals(G.SURVIVAL, "1"))) {
                  this.b = "1";
                  this.Temp1_2.deleteAll();
                  const _cnt129 = Math.max(0, Math.floor(N(5)));
                  for (let _rep129 = 0; _rep129 < _cnt129; _rep129++) {
                    if (B((!B(equals(G.Inventory_2.item(this.b), ""))))) {
                      this.Temp1_2.add(G.Inventory_2.item(this.b));
                    }
                    this.b = N(this.b) + N(6);
                    if (!this.rt.warpActive) yield;
                  }
                  this.c = random(0, this.Temp1_2.length);
                  if (B((compare("3", this.c) < 0))) {
                    this.c = "3";
                  }
                  const _cnt130 = Math.max(0, Math.floor(N(this.c)));
                  for (let _rep130 = 0; _rep130 < _cnt130; _rep130++) {
                    this.b = random(1, this.Temp1_2.length);
                    G.My_shot.insert((S("7") + S((S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S((N(G.Weapon_name.itemNum(this.Temp1_2.item(this.b))) + N(100)))))))))), (N(10) - N(this.c)));
                    this.Temp1_2.delete(this.b);
                    if (!this.rt.warpActive) yield;
                  }
                }
              }
            } else {
              if (B((compare("5", this.a) < 0))) {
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
            if (B((!B(equals(this.b, "0"))))) {
              if (B((compare("0", this.a) < 0))) {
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
          if (B((compare("0", this.a) < 0))) {
            if (B((compare("49", this.a) < 0))) {
              yield* this.Make_sound(this.Dummy_X, this.Dummy_Y, "重ヒット音");
            } else {
              yield* this.Make_sound(this.Dummy_X, this.Dummy_Y, "軽ヒット音");
            }
          }
          this.a = Math.round(N(this.a));
          this.DPS_counter = N(this.DPS_counter) + N(this.a);
          G.Dummy_damage = N(G.Dummy_damage) + N(this.a);
          if (B((compare("99999", G.Dummy_damage) < 0))) {
            G.Dummy_damage = "99999";
          }
          if (B((compare(G.Dummy_damage, "-99999") < 0))) {
            G.Dummy_damage = "-99999";
          }
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("Damage val");
          G.Bullet_and_effect.add(this.Dummy_X);
          G.Bullet_and_effect.add(this.Dummy_Y);
          G.Bullet_and_effect.add("90");
          if (B((compare(this.a, "0") < 0))) {
            G.Bullet_and_effect.add((S("+") + S(mathop("abs", this.a))));
          } else {
            G.Bullet_and_effect.add(mathop("abs", this.a));
          }
          G.Bullet_and_effect.add((N(70) + N((N(mathop("abs", this.a)) / N(10)))));
          G.Bullet_and_effect.add((N(random(80, 100)) / N(10)));
          G.Bullet_and_effect.add((N(random(-20, 20)) / N(10)));
          if (B((compare(this.a, "0") < 0))) {
            G.Bullet_and_effect.add("60");
          } else {
            G.Bullet_and_effect.add("0");
          }
        }
      }
      this.Bullet_damage = "0";
      this.Bomb_damage = "0";
      yield* this.Pen_mode();
      if (B((compare(G.X, "400") < 0))) {
        this.a = (N(mod(mathop("floor", (N(G.Menu.item(49)) / N(120))), 3)) + N(1));
        if (B((compare("0", G.Menu.item(1)) < 0))) {
          this.gotoXY((N((N((N(this.Dummy_X) + N(random(-2, 2)))) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N((N(this.Dummy_Y) + N(random(-2, 2)))) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        } else {
          this.gotoXY((N((N(this.Dummy_X) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Dummy_Y) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        }
        G.Menu.replace(1, (N(G.Menu.item(1)) - N(G.FPS_temp)));
        this.switchCostume("Guy");
        this.size = N(size);
        this.pointInDirection(90);
        this.stamp();
        yield* this.Stamp((N((N(-650) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(400) - N(G.All_camera_y))) * N(G.Zoom_temp)), size, (S("Schedule") + S(this.a)));
        yield* this.Stamp((N((N(-755) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(480) - N(G.All_camera_y))) * N(G.Zoom_temp)), size, "Display buff");
        this.Temp1_2.deleteAll();
        this.Temp2_2.deleteAll();
        this.Temp1_2.add("1");
        this.Temp2_2.add("1");
        this.Temp1_2.add("2");
        this.Temp2_2.add("2");
        this.Temp1_2.add("3");
        this.Temp2_2.add("4");
        this.Temp1_2.add("4");
        this.Temp2_2.add("4");
        this.Temp1_2.add("5");
        this.Temp2_2.add("2");
        this.Temp1_2.add("6");
        this.Temp2_2.add("3");
        this.Temp1_2.add("8");
        this.Temp2_2.add("4");
        this.Temp1_2.add("14");
        this.Temp2_2.add("2");
        this.gotoXY((N((N(-740) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(480) - N(G.All_camera_y))) * N(G.Zoom_temp)));
        this.b = "0";
        const _cnt131 = Math.max(0, Math.floor(N(8)));
        for (let _rep131 = 0; _rep131 < _cnt131; _rep131++) {
          this.b = N(this.b) + N(1);
          this.c = G.Buff_effect.item(this.Temp1_2.item(this.b));
          if (B((B(equals(this.Temp2_2.item(this.b), "2")) || B(equals(this.Temp2_2.item(this.b), "4"))))) {
            this.c = (N(this.c) - N(1));
          }
          if (B((B(equals(this.Temp2_2.item(this.b), "3")) || B(equals(this.Temp2_2.item(this.b), "4"))))) {
            this.c = (N(0) - N(this.c));
          }
          this.c = Math.round(N((N(this.c) * N(100))));
          if (B((!B((compare(this.c, "0") < 0))))) {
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
        if (B((compare(G.Dummy_damage, "0") < 0))) {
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
        if (B(equals(this.a, "1"))) {
          this.Dummy_X = N(this.Dummy_X) + N((N((N(-550) - N(this.Dummy_X))) / N(2)));
          this.Dummy_Y = N(this.Dummy_Y) + N((N((N(400) - N(this.Dummy_Y))) / N(2)));
        }
        if (B(equals(this.a, "2"))) {
          this.b = mod((N(G.Menu.item(49)) * N(90)), 800);
          if (B((compare("400", this.b) < 0))) {
            this.b = (N((N(0) - N(this.b))) + N(800));
          }
          if (B((compare("200", this.b) < 0))) {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N((N(0) - N(this.b))) - N(150))) - N(this.Dummy_X))) / N(2)));
          } else {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N(this.b) - N(550))) - N(this.Dummy_X))) / N(2)));
          }
          if (B((compare(this.b, "100") < 0))) {
            this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(400) - N(this.b))) - N(this.Dummy_Y))) / N(2)));
          } else {
            if (B((compare(this.b, "300") < 0))) {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(300) + N((N(this.b) - N(100))))) - N(this.Dummy_Y))) / N(2)));
            } else {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(500) - N((N(this.b) - N(300))))) - N(this.Dummy_Y))) / N(2)));
            }
          }
        }
        if (B(equals(this.a, "3"))) {
          this.b = mod((N(G.Menu.item(49)) * N(90)), 1600);
          if (B((compare("800", this.b) < 0))) {
            this.b = (N((N(0) - N(this.b))) + N(1600));
          }
          if (B((compare(this.b, "200") < 0))) {
            this.Dummy_X = N(this.Dummy_X) + N((N((N((N(this.b) - N(550))) - N(this.Dummy_X))) / N(2)));
          } else {
            if (B((compare("300", this.b) < 0))) {
              if (B((compare(this.b, "400") < 0))) {
                this.Dummy_X = N(this.Dummy_X) + N((N((N((N(-50) - N(this.b))) - N(this.Dummy_X))) / N(2)));
              } else {
                if (B((B((compare("600", this.b) < 0)) && B((compare(this.b, "700") < 0))))) {
                  this.Dummy_X = N(this.Dummy_X) + N((N((N((N(150) - N(this.b))) - N(this.Dummy_X))) / N(2)));
                }
              }
            }
          }
          if (B((compare("200", this.b) < 0))) {
            if (B((compare(this.b, "300") < 0))) {
              this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(this.b) + N(200))) - N(this.Dummy_Y))) / N(2)));
            } else {
              if (B((compare("400", this.b) < 0))) {
                if (B((compare(this.b, "600") < 0))) {
                  this.Dummy_Y = N(this.Dummy_Y) + N((N((N((N(900) - N(this.b))) - N(this.Dummy_Y))) / N(2)));
                } else {
                  if (B((compare("700", this.b) < 0))) {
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
      if (B(equals(this.IF_ACT, "1"))) {
        yield* this.CS_val("3", (N(mathop("sin", this.Temp1_2.item(num))) * N(speed)), "C");
        yield* this.CS_val("4", (N(mathop("cos", this.Temp1_2.item(num))) * N(speed)), "C");
      }
  }

  // procedure: "Search first [b] %s %s"
  *Search_first__b(type: any, sound: any): ScriptGen {
      if (B((B((compare("0", sound) < 0)) || B((B(equals(this.First_number, "-")) || B((!B(equals(this.First_type, type))))))))) {
        this.First_number = "0";
        this.First_distance = "99999999";
        if (B(equals(type, "M"))) {
          this.First_number = G.ID;
          this.First_distance = (N((N((N(G.X) - N(this.Temp1_2.item(3)))) * N((N(G.X) - N(this.Temp1_2.item(3)))))) + N((N((N(G.Y) - N(this.Temp1_2.item(4)))) * N((N(G.Y) - N(this.Temp1_2.item(4)))))));
          this.First_type = type;
          if (B(equals(type, "M"))) {
            return;
          }
        }
        if (B((B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))))) {
          this.e = "0";
          this.First_type = type;
          const _cnt132 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep132 = 0; _rep132 < _cnt132; _rep132++) {
            if (B(equals(G.CLOUD.item((N(this.e) + N(16))), "0"))) {
              this.f = (N((N((N(G.CLOUD.item((N(this.e) + N(3)))) - N(this.Temp1_2.item(3)))) * N((N(G.CLOUD.item((N(this.e) + N(3)))) - N(this.Temp1_2.item(3)))))) + N((N((N(G.CLOUD.item((N(this.e) + N(4)))) - N(this.Temp1_2.item(4)))) * N((N(G.CLOUD.item((N(this.e) + N(4)))) - N(this.Temp1_2.item(4)))))));
              if (B((B((compare(this.f, this.First_distance) < 0)) && B((B((B(equals(type, "E")) && B((!B(equals(this.Bullet_team_ID, G.CLOUD.item((N(this.e) + N(12))))))))) || B((B((B(equals(type, "T")) && B((B((!B(equals(this.Temp1_2.item(1), G.CLOUD.item((N(this.e) + N(1))))))) && B(equals(this.Bullet_team_ID, G.CLOUD.item((N(this.e) + N(12))))))))) || B((B(equals(type, "U")) && B(equals(this.Bullet_team_ID, G.CLOUD.item((N(this.e) + N(12)))))))))))))) {
                if (B((compare(sound, G.CLOUD.item((N(this.e) + N(23)))) < 0))) {
                  this.First_number = G.CLOUD.item((N(this.e) + N(1)));
                  this.First_distance = this.f;
                }
              }
            }
            this.e = N(this.e) + N(G.Number_of_data);
            if (!this.rt.warpActive) yield;
          }
        } else {
          this.First_number = G.ID;
          this.First_distance = (N((N((N(this.Dummy_X) - N(this.Temp1_2.item(3)))) * N((N(this.Dummy_X) - N(this.Temp1_2.item(3)))))) + N((N((N(this.Dummy_Y) - N(this.Temp1_2.item(4)))) * N((N(this.Dummy_Y) - N(this.Temp1_2.item(4)))))));
        }
        this.First_distance = mathop("sqrt", this.First_distance);
      }
  }

  // procedure: "Damage %s %s %s %s %s %s %s %s %s"
  *Damage(damage: any, distance: any, all_attack: any, create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
      if (B(equals(this.IF_ACT, "1"))) {
        if (B((compare(damage, "0") < 0))) {
          yield* this.Search_first__b("T", "-1");
        } else {
          yield* this.Search_first__b("E", "-1");
        }
        if (B(equals(distance, "0"))) {
          if (B(equals(this.Temp1_2.item(1), G.ID))) {
            if (B((B(equals(G.Not_hit, "0")) || B((B(equals(G.Not_hit, "1")) && B(equals(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(15))), "1"))))))) {
              if (B(equals(create_type, "ND"))) {
                this.Bullet_damage = N(this.Bullet_damage) + N((N(damage) * N(G.FPS_temp)));
              } else {
                this.Bullet_damage = N(this.Bullet_damage) + N(damage);
              }
              this.Hit = "1";
            }
          }
        } else {
          if (B(equals(all_attack, "1"))) {
            yield* this.Distance_to_bullet__e();
            if (B((compare(this.e, distance) < 0))) {
              if (B((B((B(equals(this.First_number, G.ID)) && B(equals(G.Not_hit, "1")))) || B((B((B((compare("0", damage) < 0)) && B((!B(equals(G.Team_ID, this.Bullet_team_ID)))))) || B((B((compare(damage, "0") < 0)) && B(equals(G.Team_ID, this.Bullet_team_ID))))))))) {
                if (B(equals(create_type, "ND"))) {
                  this.Bomb_damage = N(this.Bomb_damage) + N((N(damage) * N(G.FPS_temp)));
                } else {
                  this.Bomb_damage = N(this.Bomb_damage) + N(damage);
                }
                this.Hit = "1";
                this.Hit_ID = this.Temp1_2.item(1);
              }
            }
          } else {
            if (B((compare(this.First_distance, distance) < 0))) {
              if (B((B(equals(this.First_number, G.ID)) && B((B(equals(G.Not_hit, "1")) || B((B((B((compare("0", damage) < 0)) && B((!B(equals(G.Team_ID, this.Bullet_team_ID)))))) || B((B((compare(damage, "0") < 0)) && B(equals(G.Team_ID, this.Bullet_team_ID))))))))))) {
                if (B(equals(create_type, "ND"))) {
                  this.Bullet_damage = N(this.Bullet_damage) + N((N(damage) * N(G.FPS_temp)));
                } else {
                  this.Bullet_damage = N(this.Bullet_damage) + N(damage);
                }
                this.Hit = "1";
                this.Hit_ID = this.Temp1_2.item(1);
              }
            }
          }
        }
        if (B((compare(this.First_distance, distance) < 0))) {
          if (B(equals(G.Not_hit, "1"))) {
            G.Menu.replace(1, "5");
          }
          if (B((!B((B(equals(create_type, "ND")) || B(equals(create_type, "ON"))))))) {
            yield* this.Delete(create_type, val1, val2, val3, val4, val5);
          }
        }
      }
  }

  // procedure: "Delete %s %s %s %s %s %s"
  *Delete(create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
      if (B(equals(this.IF_ACT, "1"))) {
        if (B((!B(this.Delete_bullet.contains(this.a))))) {
          this.Delete_bullet.add(this.a);
        }
        yield* this.Create(create_type, val1, val2, val3, val4, val5);
      }
  }

  // procedure: "Create %s %s %s %s %s %s"
  *Create(create_type: any, temp1: any, temp2: any, temp3: any, temp4: any, temp5: any): ScriptGen {
      if (B(equals(this.IF_ACT, "1"))) {
        if (B((!B((B(equals(create_type, "")) || B(equals(create_type, "-"))))))) {
          if (B(S(create_type).toLowerCase().includes(S("爆発").toLowerCase()))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "爆発");
          }
          if (B(S(create_type).toLowerCase().includes(S("ガス").toLowerCase()))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "噴霧");
          }
          if (B(equals(create_type, "BSガード"))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "BSガード");
            this.Temp1 = "A";
            this.Temp2 = Math.round(N((N((N(this.Temp1_2.item(3)) - N((N(mathop("sin", this.Temp1_2.item(5))) * N(20))))) / N(50))));
            this.Temp3 = Math.round(N((N((N(this.Temp1_2.item(4)) - N((N(mathop("cos", this.Temp1_2.item(5))) * N(20))))) / N(50))));
            G.Bullet_and_effect.add(this.Temp1_2.item(1));
            G.Bullet_and_effect.add("BSガード");
            G.Bullet_and_effect.add((N(this.Temp2) * N(50)));
            G.Bullet_and_effect.add((N(this.Temp3) * N(50)));
            G.Bullet_and_effect.add("90");
            const _cnt133 = Math.max(0, Math.floor(N(4)));
            for (let _rep133 = 0; _rep133 < _cnt133; _rep133++) {
              G.Bullet_and_effect.add("0");
              if (!this.rt.warpActive) yield;
            }
            yield* this.Create_guard((S(this.Temp2) + S((S("/") + S(this.Temp3)))));
            return;
          }
          if (B(equals(create_type, "シールドファンネル"))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "シールドファンネル");
            this.Temp1 = (N(Math.round(N((N(this.Temp1_2.item(5)) / N(45))))) * N(45));
            const _cnt134 = Math.max(0, Math.floor(N(2)));
            for (let _rep134 = 0; _rep134 < _cnt134; _rep134++) {
              yield* this.Fire(this.Temp1_2.item(1), "シールドファンネル", (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1)) * N(36)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1)) * N(36)))), this.Temp1, this.Temp1, "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N(180);
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "ガード破壊"))) {
            if (B(equals(G.Lag_cutter, "0"))) {
              const _cnt135 = Math.max(0, Math.floor(N(5)));
              for (let _rep135 = 0; _rep135 < _cnt135; _rep135++) {
                yield* this.Fire(this.Temp1_2.item(1), "ガード欠片", (N(this.Temp1_2.item(3)) + N((N((N(mathop("sin", this.Temp1_2.item(5))) * N(15))) + N(random(-8, 8))))), (N(this.Temp1_2.item(4)) + N((N((N(mathop("cos", this.Temp1_2.item(5))) * N(15))) + N(random(-8, 8))))), random(0, 360), random(0, 360), random(8, 12), "0", random(90, 110), this.Temp2_2.item(8));
                if (!this.rt.warpActive) yield;
              }
            }
            return;
          }
          if (B(equals(create_type, "ガードレーザー"))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "反撃レーザー");
            yield* this.Fire(this.Temp1_2.item(1), "ガードレーザー", (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(36)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(36)))), (N(this.Temp1_2.item(5)) + N(random(-15, 15))), "15", "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "BPレーザー"))) {
            yield* this.Fire(this.Temp1_2.item(1), "BPレーザー", (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(36)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(36)))), this.Temp1_2.item(5), temp1, "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "トリック"))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "爆発");
            yield* this.Fire(this.Temp1_2.item(1), "フラッシュ爆発", (N(this.Temp1_2.item(3)) + N(random(-100, 100))), (N(this.Temp1_2.item(4)) + N(random(-100, 100))), "0", temp1, temp2, "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "Money"))) {
            yield* this.Fire("0000", "Money", this.Temp1_2.item(3), this.Temp1_2.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
            return;
          }
          if (B(equals(create_type, "拡散爆発"))) {
            this.Temp1 = this.Temp1_2.item(5);
            const _cnt136 = Math.max(0, Math.floor(N(temp2)));
            for (let _rep136 = 0; _rep136 < _cnt136; _rep136++) {
              yield* this.Fire(this.Temp1_2.item(1), temp1, (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1)) * N(20)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1)) * N(20)))), this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N((N(360) / N(temp2)));
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "スパイク爆発"))) {
            this.Temp1 = this.Temp1_2.item(5);
            const _cnt137 = Math.max(0, Math.floor(N(5)));
            for (let _rep137 = 0; _rep137 < _cnt137; _rep137++) {
              yield* this.Fire(this.Temp1_2.item(1), "Gobo spike", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N(72);
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "クレイモア爆発"))) {
            const _cnt138 = Math.max(0, Math.floor(N(10)));
            for (let _rep138 = 0; _rep138 < _cnt138; _rep138++) {
              this.Temp1 = (N(this.Temp1_2.item(5)) + N(random(-30, 30)));
              yield* this.Fire(this.Temp1_2.item(1), "鉄球", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, temp1, temp2, (N(temp3) + N((N(random(-20, 20)) / N(10)))), temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "鉄球爆発"))) {
            const _cnt139 = Math.max(0, Math.floor(N(temp5)));
            for (let _rep139 = 0; _rep139 < _cnt139; _rep139++) {
              this.Temp1 = random(1, 360);
              yield* this.Fire(this.Temp1_2.item(1), "鉄球", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, temp1, temp2, (N(temp3) + N((N(random(-20, 20)) / N(10)))), temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "飛び散り爆発"))) {
            yield* this.Fire(this.Temp1_2.item(1), "爆発", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1_2.item(5), temp1, temp2, temp3, temp4, temp5);
            const _cnt140 = Math.max(0, Math.floor(N(6)));
            for (let _rep140 = 0; _rep140 < _cnt140; _rep140++) {
              this.Temp1 = random(1, 360);
              yield* this.Fire(this.Temp1_2.item(1), "飛び散りボム", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, this.Temp1, "2", "8", "10", "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "ラピッドレーザーの光"))) {
            yield* this.Fire(this.Temp1_2.item(1), "ラピッドレーザーの光", (N(this.Temp1_2.item(3)) + N((N(mathop("sin", (N(this.Temp1_2.item(5)) + N(random(-120, 120))))) * N(random(-75, -10))))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", (N(this.Temp1_2.item(5)) + N(random(-120, 120))))) * N(random(-75, -10))))), this.Temp1_2.item(5), temp1, temp2, temp3, temp4, temp5);
            return;
          }
          yield* this.Fire(this.Temp1_2.item(1), create_type, this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1_2.item(5), temp1, temp2, temp3, temp4, temp5);
        }
      }
  }

  // procedure: "CS val %s %s %s"
  *CS_val(number: any, degree: any, type: any): ScriptGen {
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
      if (B((B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))))) {
        this.e = mathop("sqrt", (N((N((N(G.X) - N(this.Temp1_2.item(3)))) * N((N(G.X) - N(this.Temp1_2.item(3)))))) + N((N((N(G.Y) - N(this.Temp1_2.item(4)))) * N((N(G.Y) - N(this.Temp1_2.item(4))))))));
      } else {
        this.e = mathop("sqrt", (N((N((N(this.Dummy_X) - N(this.Temp1_2.item(3)))) * N((N(this.Dummy_X) - N(this.Temp1_2.item(3)))))) + N((N((N(this.Dummy_Y) - N(this.Temp1_2.item(4)))) * N((N(this.Dummy_Y) - N(this.Temp1_2.item(4))))))));
      }
  }

  // procedure: "Player shot %s %s %s %s"
  *Player_shot(weapon: any, create_type: any, sound: any, direction: any): ScriptGen {
      if (B(equals(this.f, "0"))) {
        if (B((compare("899", this.c) < 0))) {
          if (B(this.Skill_counter.contains(this.Pickupped.item(1)))) {
            this.Temp1 = this.Skill_counter.itemNum(this.Pickupped.item(1));
            this.Skill_counter.replace((N(this.Temp1) + N(1)), (N(this.Skill_counter.item((N(this.Temp1) + N(1)))) + N(1)));
            this.Temp2 = this.Skill_counter.item((N(this.Temp1) + N(1)));
            if (B((compare(this.Temp2, "10") < 0))) {
              this.Skill_counter.replace((N(this.Temp1) + N(2)), "90");
            } else {
              this.Skill_counter.replace((N(this.Temp1) + N(2)), "9000");
            }
          } else {
            this.Skill_counter.add(this.Pickupped.item(1));
            this.Skill_counter.add("1");
            this.Skill_counter.add("300");
            this.Temp2 = "1";
          }
          if (B((compare(this.Temp2, "10") < 0))) {
            yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), "スキル使用");
            yield* this.Fire(this.Pickupped.item(1), "スキル発動", (N(this.Pickupped.item(3)) + N(random(-20, 20))), (N(this.Pickupped.item(4)) + N(random(-20, 20))), random(1, 360), "100", "0", "0", "0", "0");
            this.c = (N((N(this.c) - N(900))) * N(15));
            this.Temp2 = "2";
            const _cnt141 = Math.max(0, Math.floor(N(3)));
            for (let _rep141 = 0; _rep141 < _cnt141; _rep141++) {
              this.Temp2 = N(this.Temp2) + N(2);
              this.Temp1 = G.Skill_2.item((N(this.c) + N(this.Temp2)));
              if (B((!B(equals(this.Temp1, ""))))) {
                if (B(equals(this.Temp1, "狙撃ワープ"))) {
                  yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), "ワープ");
                  if (B(equals(this.Pickupped.item(1), G.ID))) {
                    if (B((!B(equals(G.Sniping_player, "0000"))))) {
                      this.Temp3 = G.ID_num.item(G.IDs.itemNum(G.Sniping_player));
                      if (B((compare("400", G.CLOUD.item((N(this.Temp3) + N(2)))) < 0))) {
                        G.X = G.CLOUD.item((N(this.Temp3) + N(2)));
                        G.Y = G.CLOUD.item((N(this.Temp3) + N(3)));
                      }
                    }
                  }
                } else {
                  if (B(this.Bullet_name.contains(this.Temp1))) {
                    this.Temp3 = "";
                    if (B(equals(this.Temp1, "スモーク"))) {
                      this.Temp3 = "爆発";
                    }
                    if (B(equals(this.Temp1, "スーパーバリア"))) {
                      this.Temp3 = "バリア";
                    }
                    if (B((B(equals(this.Temp1, "マキビシ")) || B((B(equals(this.Temp1, "スパイクボール")) || B(equals(this.Temp1, "ゴ棒"))))))) {
                      this.Temp3 = "投げる";
                    }
                    if (B((B(equals(this.Temp1, "ヒーリングゾーン")) || B((B(equals(this.Temp1, "神秘のトーテム")) || B(equals(this.Temp1, "デストロイヤー"))))))) {
                      this.Temp3 = "設置";
                    }
                    this.f = "1";
                    yield* this.Player_shot(this.Temp1, G.Skill_2.item((N(this.c) + N((N(this.Temp2) + N(1))))), this.Temp3, this.Pickupped.item(5));
                  } else {
                    if (B(equals(G.ID, this.Pickupped.item(1)))) {
                      yield* this.Put_buff(this.Temp1, G.Skill_2.item((N(this.c) + N((N(this.Temp2) + N(1))))));
                    }
                  }
                }
              }
              if (!this.rt.warpActive) yield;
            }
          }
        } else {
          this.c = G.Wall___object.itemNum(this.Gimmick_wall.item((N(this.c) - N(800))));
          if (B((compare(G.Wall___object.item((N(this.c) + N(5))), "0") < 0))) {
            this.Temp1 = G.Wall___object.item((N(this.c) + N(1)));
            this.g = (N(G.Wall___object.item((N(this.c) + N(2)))) * N(50));
            this.h = (N(G.Wall___object.item((N(this.c) + N(3)))) * N(50));
            if (B(equals(this.Temp1, "20"))) {
              this.Temp2 = "450";
              this.Temp3 = "爆発";
              this.Temp4 = "フラッシュ爆発";
            }
            if (B(equals(this.Temp1, "21"))) {
              this.Temp2 = "600";
              this.Temp3 = "爆発";
              this.Temp4 = "回復フラッシュ爆発";
            }
            if (B(equals(this.Temp1, "22"))) {
              this.Temp2 = "210";
              this.Temp3 = "レーザーキャノン";
              this.Temp4 = "レーザーギミック";
            }
            if (B(equals(this.Temp1, "24"))) {
              this.Temp2 = "600";
              this.Temp3 = "起動";
              this.Temp4 = "エネルギーボール";
            }
            if (B(equals(this.Temp1, "28"))) {
              this.Temp2 = "1200";
              this.Temp3 = "ジェム破壊";
              this.Temp4 = "ジェムエネルギー";
              if (B((B((B(equals(letterOf(this.Pickupped.item(12), 1), "1")) && B((compare(this.g, "3200") < 0)))) || B((B(equals(letterOf(this.Pickupped.item(12), 1), "2")) && B((compare("3200", this.g) < 0))))))) {
                return;
              }
              G.MVPpoint.add(this.Pickupped.item(1));
              G.MVPpoint.add(G.TEAMMODE_2.item(16));
              if (B(equals(letterOf(this.Pickupped.item(12), 1), "1"))) {
                G.TEAMMODE_2.replace(3, (N(G.TEAMMODE_2.item(3)) + N(G.TEAMMODE_2.item(16))));
              } else {
                G.TEAMMODE_2.replace(4, (N(G.TEAMMODE_2.item(4)) + N(G.TEAMMODE_2.item(16))));
              }
            }
            yield* this.Make_sound(this.g, this.h, this.Temp3);
            G.Wall___object.replace((N(this.c) + N(5)), this.Temp2);
            if (B((B((B(equals(this.Temp1, "24")) && B(equals(this.Pickupped.item(1), G.ID)))) || B((!B(equals(this.Temp1, "24"))))))) {
              if (B(equals(this.Pickupped.item(1), G.ID))) {
                yield* this.Get_mission_point("Gimmick", "1");
              }
              G.Bullet_and_effect.add(this.Pickupped.item(1));
              G.Bullet_and_effect.add(this.Temp4);
              if (B(equals(this.Temp1, "22"))) {
                G.Bullet_and_effect.add((N(this.g) + N((N(mathop("sin", G.Wall___object.item((N(this.c) + N(4))))) * N(36)))));
                G.Bullet_and_effect.add((N(this.h) + N((N(mathop("cos", G.Wall___object.item((N(this.c) + N(4))))) * N(36)))));
              } else {
                G.Bullet_and_effect.add(this.g);
                G.Bullet_and_effect.add(this.h);
              }
              G.Bullet_and_effect.add(G.Wall___object.item((N(this.c) + N(4))));
              if (B(equals(this.Temp1, "20"))) {
                G.Bullet_and_effect.add("25");
                G.Bullet_and_effect.add("170");
              } else {
                if (B(equals(this.Temp1, "21"))) {
                  G.Bullet_and_effect.add("-10");
                  G.Bullet_and_effect.add("140");
                } else {
                  if (B(equals(this.Temp1, "22"))) {
                    G.Bullet_and_effect.add("30");
                    G.Bullet_and_effect.add("0");
                  } else {
                    G.Bullet_and_effect.add("0");
                    G.Bullet_and_effect.add("0");
                  }
                }
              }
              const _cnt142 = Math.max(0, Math.floor(N(3)));
              for (let _rep142 = 0; _rep142 < _cnt142; _rep142++) {
                G.Bullet_and_effect.add("0");
                if (!this.rt.warpActive) yield;
              }
            }
          }
        }
      } else {
        if (B(equals(this.f, "2"))) {
          if (B(equals(this.c, "899"))) {
            this.f = "0";
            const _cnt143 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
            for (let _rep143 = 0; _rep143 < _cnt143; _rep143++) {
              if (B(equals(G.Bullet_and_effect.item((N(this.f) + N(6))), G.Charge))) {
                const _cnt144 = Math.max(0, Math.floor(N(10)));
                for (let _rep144 = 0; _rep144 < _cnt144; _rep144++) {
                  G.Bullet_and_effect.delete((N(this.f) + N(1)));
                  if (!this.rt.warpActive) yield;
                }
                return;
              }
              this.f = N(this.f) + N(10);
              if (!this.rt.warpActive) yield;
            }
          } else {
            yield* this.Fire(this.Pickupped.item(1), "Drop item", this.Pickupped.item(3), this.Pickupped.item(4), (N(360) / N((N(100) / N((S(letterOf(G.Charge, 2)) + S(letterOf(G.Charge, 3))))))), G.Charge, this.c, (N((N(7) / N((N(9) / N(letterOf(G.Charge, 1)))))) + N(3)), "0", "0");
          }
        } else {
          if (B(G.Remaining_bullet.contains(weapon))) {
            this.g = "1";
          } else {
            if (B(equals(weapon, "Chat"))) {
              if (B(equals((N((compare(G.X, "400") < 0)) - N(0)), (N((compare(this.Pickupped.item(3), "400") < 0)) - N(0))))) {
                this.g = "1";
              } else {
                this.g = "0";
              }
            } else {
              this.f = (N(G.X) - N(this.Pickupped.item(3)));
              this.h = (N(G.Y) - N(this.Pickupped.item(4)));
              if (B((compare(mathop("sqrt", (N((N(this.f) * N(this.f))) + N((N(this.h) * N(this.h))))), "500") < 0))) {
                this.g = "1";
              } else {
                if (B((compare(mathop("abs", (N(mod((N((N((N(mathop("atan", (N(this.f) / N(this.h)))) + N((N((compare(this.h, "0") < 0)) * N(180))))) - N(direction))) + N(180)), 360)) - N(180))), "60") < 0))) {
                  this.g = "1";
                } else {
                  this.g = "0";
                  if (B((compare(G.X, "400") < 0))) {
                    if (B(G.Bullet_damage.contains(weapon))) {
                      this.a = "0";
                      const _cnt145 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
                      for (let _rep145 = 0; _rep145 < _cnt145; _rep145++) {
                        if (B(equals(G.Bullet_and_effect.item((N(this.a) + N(2))), "Gライフクリスタル"))) {
                          if (B((B((compare(mathop("abs", (N(this.Pickupped.item(3)) - N(G.Bullet_and_effect.item((N(this.a) + N(3)))))), "350") < 0)) && B((compare(mathop("abs", (N(this.Pickupped.item(4)) - N(G.Bullet_and_effect.item((N(this.a) + N(4)))))), "350") < 0))))) {
                            this.g = "1";
                          }
                        }
                        this.a = N(this.a) + N(10);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                  } else {
                    if (B(equals(G.Lag_cutter, "0"))) {
                      if (B((compare("800", (N(mathop("abs", G.Camera_x)) + N(mathop("abs", G.Camera_y)))) < 0))) {
                        this.f = (N(G.Camera_x) - N(this.Pickupped.item(3)));
                        this.h = (N(G.Camera_y) - N(this.Pickupped.item(4)));
                        if (B((compare(mathop("sqrt", (N((N(this.f) * N(this.f))) + N((N(this.h) * N(this.h))))), "500") < 0))) {
                          this.g = "1";
                        }
                      }
                    }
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
            if (B(S(create_type).toLowerCase().includes(S("チャージ").toLowerCase()))) {
              this.Temp1 = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(weapon))) + N(1)));
              this.Temp2 = S(this.Temp1).length;
              G.Bullet_and_effect.replace((N(this.f) + N(letterOf(create_type, 5))), (N((N((S(letterOf(create_type, 6)) + S((S(letterOf(create_type, 7)) + S(letterOf(create_type, 8)))))) - N(100))) + N((N((N(G.Charge) * N((N((S(letterOf(this.Temp1, (N(this.Temp2) - N(6)))) + S((S(letterOf(this.Temp1, (N(this.Temp2) - N(5)))) + S(letterOf(this.Temp1, (N(this.Temp2) - N(4)))))))) - N(100))))) / N(100)))));
            }
          }
        }
      }
  }

  // procedure: "Break wall [b] %s %s %s %s %s %s"
  *Break_wall__b(create_type: any, val1: any, val2: any, val3: any, val4: any, val5: any): ScriptGen {
      if (B(equals(this.IF_ACT, "1"))) {
        yield* this.Bullet_wall_2((S(Math.round(N((N(this.Temp1_2.item(3)) / N(50))))) + S((S("/") + S(Math.round(N((N(this.Temp1_2.item(4)) / N(50)))))))), "1");
        if (B(equals(this.Bullet_wall, "1"))) {
          yield* this.Delete(create_type, val1, val2, val3, val4, val5);
        }
      }
  }

  // procedure: "Set motion"
  *Set_motion(): ScriptGen {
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

  // procedure: "CSM menu %s %s %s %s"
  *CSM_menu(num: any, val: any, C_S_M: any, speed: any): ScriptGen {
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
      if (B((!B(equals(Math.round(N(menu)), always_menu))))) {
        if (B(equals(UI_name, "Chat"))) {
          if (B((B((compare((N(menu) - N(12)), this.rt.mouse.x) < 0)) && B((B((compare("-4", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "172") < 0))))))) {
            this.Mouse_touch = "UI";
          }
        } else {
          this.Mouse_touch = "UI";
          G.Mouse_camera_lock = "1";
          G.Menu.replace(61, "0");
        }
        this.pointInDirection(90);
        if (B(equals(UI_name, "Chat"))) {
          this.gotoXY(menu, 160);
          this.setPenColor("#272727");
          this.setPenSize(25);
          this.penDown();
          this.changeXBy(140);
          this.changeYBy(-150);
          this.changeXBy(-140);
          this.changeYBy(150);
          const _cnt146 = Math.max(0, Math.floor(N(7)));
          for (let _rep146 = 0; _rep146 < _cnt146; _rep146++) {
            this.changeYBy(-20);
            this.changeXBy(140);
            this.changeXBy(-140);
            if (!this.rt.warpActive) yield;
          }
          this.penUp();
          this.setPenSize(20);
          this.gotoXY((N(menu) + N(5)), 136);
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
          const _cnt147 = Math.max(0, Math.floor(N(this.c)));
          for (let _rep147 = 0; _rep147 < _cnt147; _rep147++) {
            this.a = N(this.a) + N(1);
            if (B((B((B((compare("-10", (N(this.rt.mouse.x) - N(this.x))) < 0)) && B((compare((N(this.rt.mouse.x) - N(this.x)), "90") < 0)))) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "10") < 0))))) {
              this.Touch = this.a;
              if (B(equals(G.Menu.item(63), "-"))) {
                this.Mouse_touch = "Chat menu";
              } else {
                this.Mouse_touch = "Chat button";
              }
            }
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
          this.gotoXY((N(menu) - N(6)), 158);
          this.setEffect("BRIGHTNESS", 100);
          yield* this.Draw_text("Chat", "80", "L", this.x);
          this.setEffect("BRIGHTNESS", 0);
        }
        if (B((B(equals(UI_name, "Shop")) || B(equals(UI_name, "What's new"))))) {
          this.gotoXY(-220, menu);
          this.setPenColor("#333333");
          this.setPenSize(31);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-23);
          this.changeXBy(-440);
          this.changeYBy(23);
          this.penUp();
          this.gotoXY(-220, (N(menu) - N(60)));
          this.setPenColor("#5a5a5a");
          this.setPenSize(31);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-260);
          this.changeXBy(-440);
          this.changeYBy(260);
          const _cnt148 = Math.max(0, Math.floor(N(8)));
          for (let _rep148 = 0; _rep148 < _cnt148; _rep148++) {
            this.changeYBy(-30);
            this.changeXBy(440);
            this.changeXBy(-440);
            if (!this.rt.warpActive) yield;
          }
          this.penUp();
          this.gotoXY(-225, (N(menu) - N(12)));
          this.setEffect("BRIGHTNESS", 100);
          if (B(equals(UI_name, "What's new"))) {
            if (B(equals(G.Menu.item(50), "0"))) {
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
              this.gotoXY(65, (N(menu) - N(24)));
              this.penDown();
              this.changeXBy(155);
              this.changeYBy(7);
              this.changeXBy(-155);
              this.changeYBy(-7);
              this.penUp();
              this.changeYBy(3);
              if (B(equals(G.Mobile, "0"))) {
                yield* this.Draw_text("Mobile: OFF", "80", "L", "65");
              } else {
                yield* this.Draw_text("Mobile: ON", "80", "L", "65");
              }
            }
            if (B(equals(G.Menu.item(50), "1"))) {
              yield* this.Draw_text("Choose starter", "120", "L", "-225");
            }
            if (B(equals(G.Festival, "0"))) {
              if (B((B((B((compare("150", this.rt.mouse.x) < 0)) && B((compare(this.rt.mouse.x, "227") < 0)))) && B((B((compare("-167", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-130") < 0))))))) {
                this.setPenColor("#9a9a9a");
                this.Mouse_touch = "First UI next";
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(23);
              this.gotoXY(163, (N(menu) - N(301)));
              this.penDown();
              this.changeXBy(53);
              this.changeYBy(-15);
              this.changeXBy(-53);
              this.changeYBy(15);
              this.penUp();
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(-7, (N(menu) - N(60)));
              this.penDown();
              this.changeYBy(-260);
              this.penUp();
              this.gotoXY(189, (N(menu) - N(309)));
              yield* this.Draw_text("Next", "88", "C", "189");
            }
            if (B(equals(G.Menu.item(50), "0"))) {
              this.setEffect("BRIGHTNESS", 0);
              if (B(equals(G.Festival, "0"))) {
                yield* this.Stamp("0", (N(menu) - N(160)), "100", "What's new");
              } else {
                yield* this.Stamp("0", (N(menu) - N(160)), "100", "What's festival");
              }
            }
            if (B(equals(G.Menu.item(50), "1"))) {
              this.gotoXY(-225, (N(menu) - N(66)));
              yield* this.Draw_text("Main", "120", "L", "-225");
              this.changeXBy(229);
              yield* this.Draw_text("Sub", "120", "L", "4");
              this.a = "0";
              this.b = "0";
              this.c = "60";
              const _cnt149 = Math.max(0, Math.floor(N((N(this.Starter.length) - N(3)))));
              for (let _rep149 = 0; _rep149 < _cnt149; _rep149++) {
                this.a = N(this.a) + N(1);
                this.gotoXY((N(this.b) - N(222)), this.c);
                if (B((B(equals(this.Starter.item((N(this.Starter.length) - N(1))), this.a)) || B(equals(this.Starter.item("last"), this.a))))) {
                  this.setPenColor("#ff0000");
                } else {
                  this.setPenColor("#000000");
                }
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
                const _cnt150 = Math.max(0, Math.floor(N(5)));
                for (let _rep150 = 0; _rep150 < _cnt150; _rep150++) {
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
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Stamp(this.x, this.y, "77", (S("@") + S(this.Starter.item(this.a))));
                this.setEffect("BRIGHTNESS", 100);
                this.changeXBy(40);
                this.changeYBy(1);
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
                yield* this.Draw_text(G.English_weapon_name.item(G.Weapon_name.itemNum(this.Starter.item(this.a))), "60", "L", this.x);
                this.c = N(this.c) + N(-48);
                if (B(equals(this.Starter.item((N(this.a) + N(1))), ""))) {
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
            if (B(equals(G.Menu.item(19), "1"))) {
              yield* this.Draw_text("Weapon shop", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "2"))) {
              yield* this.Draw_text("Sub weapon shop", "120", "L", "-225");
            }
            if (B(equals(G.Menu.item(19), "3"))) {
              yield* this.Draw_text("Character select", "120", "L", "-225");
              this.gotoXY(215, (N(menu) - N(20)));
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
              this.Temp1_2.deleteAll();
              this.c = "0";
              const _cnt151 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
              for (let _rep151 = 0; _rep151 < _cnt151; _rep151++) {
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
              if (B((compare(this.Temp1_2.length, "4") < 0))) {
                if (B(false)) {
                  this.c = "";
                }
              }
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
              this.Mouse_touch = "Close profile";
              if (B(equals(G.CLOUD.item((N(this.a) + N(56))), "1"))) {
                if (B(equals(G.ID, G.Menu.item(19)))) {
                  yield* this.Stamp("215", (N(menu) - N(2)), "33", "Mobile");
                } else {
                  yield* this.Stamp("205", (N(menu) - N(12)), "45", "Mobile");
                }
              }
              yield* this.Stamp("-110", (N(menu) - N(86)), "170", (S("Rank plate") + S(G.CLOUD.item((N(this.a) + N(34))))));
              this.b = G.Character_2.item((N(G.CLOUD.item((N(this.a) + N(14)))) + N(1)));
              if (B(equals(G.CLOUD.item((N(this.a) + N(24))), "1"))) {
                yield* this.Stamp("-206", (N(menu) - N(176)), "65", (S(this.b) + S(" body+")));
              } else {
                yield* this.Stamp("-206", (N(menu) - N(176)), "65", (S(this.b) + S(" body")));
              }
              this.switchCostume("Pen");
              this.switchCostume((S(this.b) + S(" hand+")));
              if (B((B(equals(this.costumeNumberName("name"), "Pen")) || B(equals(G.CLOUD.item((N(this.a) + N(24))), "0"))))) {
                yield* this.Stamp("-195", (N(menu) - N(160)), "65", (S(this.b) + S(" hand")));
                yield* this.Stamp("-195", (N(menu) - N(192)), "65", (S(this.b) + S(" hand")));
              } else {
                yield* this.Stamp("-195", (N(menu) - N(160)), "65", (S(this.b) + S(" hand+")));
                yield* this.Stamp("-195", (N(menu) - N(192)), "65", (S(this.b) + S(" hand+")));
              }
              this.b = "-180";
              this.c = "0";
              this.d = (N(menu) - N(170));
              const _cnt152 = Math.max(0, Math.floor(N(5)));
              for (let _rep152 = 0; _rep152 < _cnt152; _rep152++) {
                this.gotoXY(this.b, this.d);
                this.setPenColor("#000000");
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
                const _cnt153 = Math.max(0, Math.floor(N(5)));
                for (let _rep153 = 0; _rep153 < _cnt153; _rep153++) {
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
                yield* this.Stamp(this.x, this.y, "77", (S("@") + S(G.Weapon_name.item(G.CLOUD.item((N(this.a) + N((N(36) + N(this.c)))))))));
                this.b = N(this.b) + N(45);
                this.c = N(this.c) + N(1);
                if (!this.rt.warpActive) yield;
              }
              this.setEffect("BRIGHTNESS", 100);
              this.gotoXY(23, (N(menu) - N(73)));
              yield* this.Draw_text((S("Max kill:`") + S(G.CLOUD.item((N(this.a) + N(35))))), "100", "L", "23");
              this.gotoXY(-220, (N(menu) - N(140)));
              yield* this.Draw_text("Loadout", "105", "L", "-220");
              this.b = "0";
              this.c = "0";
              const _cnt154 = Math.max(0, Math.floor(N(G.Shop_menu.length)));
              for (let _rep154 = 0; _rep154 < _cnt154; _rep154++) {
                this.b = N(this.b) + N(1);
                if (B((B((!B(equals(G.Shop_menu.item(this.b), "")))) && B(G.Weapon_name.contains(G.Shop_menu.item(this.b)))))) {
                  this.c = N(this.c) + N(1);
                }
                if (!this.rt.warpActive) yield;
              }
              this.gotoXY(-220, (N(menu) - N(220)));
              yield* this.Draw_text((S("Weapons (") + S((S(G.CLOUD.item((N(this.a) + N(41)))) + S((S("/") + S((S(this.c) + S(")")))))))), "105", "L", "-220");
              this.gotoXY(-207, (N(menu) - N(247)));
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
              this.gotoXY(-220, (N(menu) - N(286)));
              yield* this.Draw_text((S("Characters (") + S((S((N(G.CLOUD.item((N(this.a) + N(42)))) / N(2))) + S((S("/") + S((S((N(G.Character_tree.length) / N(10))) + S(")")))))))), "105", "L", "-220");
              this.gotoXY(-207, (N(menu) - N(313)));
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
              if (B((!B(G.Team.contains((S("2") + S(G.CLOUD.item((N(this.a) + N(11)))))))))) {
                if (B(G.Team.contains((S("2") + S(G.ID))))) {
                  this.b = G.Team.itemNum((S("2") + S(G.ID)));
                  this.c = "0";
                  const _cnt155 = Math.max(0, Math.floor(N(5)));
                  for (let _rep155 = 0; _rep155 < _cnt155; _rep155++) {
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
                  this.gotoXY(45, (N(menu) - N(215)));
                  this.penDown();
                  this.changeXBy(155);
                  this.penUp();
                  this.changeXBy(-155);
                  if (B((compare("4", this.c) < 0))) {
                    yield* this.Draw_text("Team is full", "85", "L", "45");
                  } else {
                    if (B(equals(G.Menu.item(111), "0000"))) {
                      yield* this.Draw_text("Team request", "85", "L", "45");
                    } else {
                      yield* this.Draw_text("Sending...", "85", "L", "45");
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
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(-220, (N(menu) - N(160)));
              this.penDown();
              this.changeXBy(440);
              this.penUp();
              this.Temp1 = (N(G.Menu.item(25)) * N(10));
              this.switchCostume("Pen");
              this.switchCostume((S("~") + S(G.Pet_data.item((N(this.Temp1) + N(1))))));
              if (B(equals(this.costumeNumberName("name"), "Pen"))) {
                yield* this.Stamp("-175", (N(menu) - N(100)), "200", (S(this.costumeNumberName("name")) + S("*")));
              } else {
                yield* this.Stamp("-175", (N(menu) - N(100)), "200", this.costumeNumberName("name"));
              }
              yield* this.Stamp("0", (N(menu) - N(160)), "100", (S("*") + S(G.Pet_data.item((N(this.Temp1) + N(1))))));
              this.setPenColor("#333333");
              this.setPenSize(25);
              this.gotoXY(-210, (N(menu) - N(207)));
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
              this.gotoXY(-209, (N(menu) - N(240)));
              this.penDown();
              this.changeXBy(65);
              this.changeYBy(-15);
              this.changeXBy(-65);
              this.changeYBy(15);
              this.penUp();
              this.gotoXY(196, (N(menu) - N(317)));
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
              this.gotoXY(-216, (N(menu) - N(317)));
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
              this.setPenSize(10);
              this.a = "0";
              this.b = "-99999";
              this.gotoXY((N((N(G.Menu.item(88)) - N(1))) * N(-7)), (N(menu) - N(317)));
              const _cnt156 = Math.max(0, Math.floor(N(G.Menu.item(88))));
              for (let _rep156 = 0; _rep156 < _cnt156; _rep156++) {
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
                const _cnt157 = Math.max(0, Math.floor(N(3)));
                for (let _rep157 = 0; _rep157 < _cnt157; _rep157++) {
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
              this.gotoXY(-220, (N(menu) - N(180)));
              yield* this.Draw_text(G.Pet_data.item((N(this.Temp1) + N(4))), "110", "L", "-220");
              this.gotoXY(-210, (N(menu) - N(207)));
              yield* this.Draw_text((S(G.Pet_data.item((N(this.Temp1) + N(6)))) + S((S("/") + S(G.Pet_data.item((N(this.Temp1) + N(5))))))), "85", "L", "-220");
              this.gotoXY(230, (N(menu) - N(260)));
              yield* this.Draw_text((S("Money: ") + S(G.Money)), "70", "R", "230");
              if (B((B((compare(G.Money, G.Pet_data.item((N(this.Temp1) + N(2)))) < 0)) && B(equals(G.Pet_data.item((N(this.Temp1) + N(3))), "0"))))) {
                this.setEffect("BRIGHTNESS", 0);
              }
              this.gotoXY(-177, (N(menu) - N(248)));
              if (B(equals(G.Pet_data.item((N(this.Temp1) + N(3))), "0"))) {
                yield* this.Draw_text("Buy", "115", "C", "-177");
              } else {
                if (B(equals(G.Menu.item(25), G.Select_pet))) {
                  yield* this.Draw_text("Remove", "75", "C", "-177");
                } else {
                  yield* this.Draw_text("Set", "115", "C", "-177");
                }
              }
              this.gotoXY(-123, (N(menu) - N(248)));
              yield* this.Draw_text((S("Cost: ") + S(G.Pet_data.item((N(this.Temp1) + N(2))))), "100", "L", "-123");
              this.setEffect("BRIGHTNESS", 0);
            }
            if (B(equals(G.Menu.item(19), "5"))) {
              this.setPenColor("#9a9a9a");
              this.setPenSize(35);
              this.gotoXY(-216, (N(menu) - N(215)));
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
              this.c = (N(menu) - N(115));
              this.Temp1_2.deleteAll();
              const _cnt158 = Math.max(0, Math.floor(N(5)));
              for (let _rep158 = 0; _rep158 < _cnt158; _rep158++) {
                this.gotoXY(this.b, this.c);
                this.setPenColor("#000000");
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
                const _cnt159 = Math.max(0, Math.floor(N(5)));
                for (let _rep159 = 0; _rep159 < _cnt159; _rep159++) {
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
                this.d = G.Inventory_2.item(this.a);
                this.Temp1_2.add(this.d);
                yield* this.Stamp(this.x, this.y, "77", (S("@") + S(this.d)));
                if (B((compare(this.distanceToMouse(), "17") < 0))) {
                  this.Mouse_touch = "Inventory weapon";
                  this.Touch = this.a;
                }
                this.b = N(this.b) + N(45);
                this.a = N(this.a) + N(6);
                if (!this.rt.warpActive) yield;
              }
              this.a = "0";
              this.b = "-180";
              this.c = (N(menu) - N(215));
              const _cnt160 = Math.max(0, Math.floor(N(G.Menu.item(25))));
              for (let _rep160 = 0; _rep160 < _cnt160; _rep160++) {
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
              this.c = N(this.c) + N(-80);
              this.b = "-180";
              const _cnt161 = Math.max(0, Math.floor(N((N(G.Got_weapon.length) - N(this.a)))));
              for (let _rep161 = 0; _rep161 < _cnt161; _rep161++) {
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
              this.setPenColor("#5a5a5a");
              this.setPenSize(35);
              this.gotoXY(-218, (N(menu) - N(195)));
              this.penDown();
              this.changeYBy(-120);
              this.penUp();
              this.changeXBy(436);
              this.changeYBy(120);
              this.penDown();
              this.changeYBy(-120);
              this.penUp();
              this.gotoXY(-215, (N(menu) - N(221)));
              if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) + N(215))), "9") < 0)) && B((B((compare("-70", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-40") < 0))))))) {
                this.Mouse_touch = "Locker camera1 left";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(18);
              this.penDown();
              this.changeYBy(12);
              this.penUp();
              this.changeXBy(3);
              this.changeYBy(-6);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(4);
              this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
              this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
              this.changeYBy(4);
              this.changeXBy(-3.5);
              this.penUp();
              this.gotoXY(215, (N(menu) - N(221)));
              if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(215))), "9") < 0)) && B((B((compare("-70", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-40") < 0))))))) {
                this.Mouse_touch = "Locker camera1 right";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(18);
              this.penDown();
              this.changeYBy(12);
              this.penUp();
              this.changeXBy(-3);
              this.changeYBy(-6);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(4);
              this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
              this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
              this.changeYBy(4);
              this.changeXBy(3.5);
              this.penUp();
              this.gotoXY(-215, (N(menu) - N(301)));
              if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) + N(215))), "9") < 0)) && B((B((compare("-150", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-120") < 0))))))) {
                this.Mouse_touch = "Locker camera2 left";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(18);
              this.penDown();
              this.changeYBy(12);
              this.penUp();
              this.changeXBy(3);
              this.changeYBy(-6);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(4);
              this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
              this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
              this.changeYBy(4);
              this.changeXBy(-3.5);
              this.penUp();
              this.gotoXY(215, (N(menu) - N(301)));
              if (B((B((compare(mathop("abs", (N(this.rt.mouse.x) - N(215))), "9") < 0)) && B((B((compare("-150", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "-120") < 0))))))) {
                this.Mouse_touch = "Locker camera2 right";
                this.setPenColor("#9a9a9a");
              } else {
                this.setPenColor("#333333");
              }
              this.setPenSize(18);
              this.penDown();
              this.changeYBy(12);
              this.penUp();
              this.changeXBy(-3);
              this.changeYBy(-6);
              this.setPenColor("#ffffff");
              this.setPenSize(4);
              this.penDown();
              this.changeYBy(4);
              this.gotoXY((N(this.x) + N(7)), (N(this.y) - N(4)));
              this.gotoXY((N(this.x) - N(7)), (N(this.y) - N(4)));
              this.changeYBy(4);
              this.changeXBy(3.5);
              this.penUp();
              this.Inventory_mode.replace((N(this.Inventory_mode.item(1)) + N(1)), (N(G.Character) / N(15)));
              this.Inventory_mode.replace((N(this.Inventory_mode.item(1)) + N(4)), G.Special_skin);
              this.a = (N(7) + N((N((N(this.Inventory_mode.item(1)) - N(1))) * N(30))));
              this.b = "0";
              const _cnt162 = Math.max(0, Math.floor(N(30)));
              for (let _rep162 = 0; _rep162 < _cnt162; _rep162++) {
                this.a = N(this.a) + N(1);
                this.b = N(this.b) + N(1);
                this.Inventory_mode.replace(this.a, G.Inventory_2.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              this.gotoXY(35, (N(menu) - N(70)));
              this.a = "0";
              const _cnt163 = Math.max(0, Math.floor(N(3)));
              for (let _rep163 = 0; _rep163 < _cnt163; _rep163++) {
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
              this.gotoXY(-216, (N(menu) - N(85)));
              this.pointInDirection(90);
              yield* this.Draw_text("Inventory", "115", "L", "-226");
              this.gotoXY(-226, (N(menu) - N(185)));
              yield* this.Draw_text("Main (Drag to set)", "90", "L", "-226");
              this.gotoXY(-226, (N(menu) - N(265)));
              yield* this.Draw_text("Sub", "90", "L", "-226");
              this.setEffect("BRIGHTNESS", 0);
              yield* this.Stamp(this.rt.mouse.x, this.rt.mouse.y, "77", (S("@") + S(this.Drag_x)));
            }
            if (B((B(equals(G.Menu.item(19), "1")) || B((B(equals(G.Menu.item(19), "2")) || B(equals(G.Menu.item(19), "6"))))))) {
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
              const _cnt164 = Math.max(0, Math.floor(N(this.c)));
              for (let _rep164 = 0; _rep164 < _cnt164; _rep164++) {
                this.a = N(this.a) + N(-48);
                this.b = N(this.b) + N(1);
                this.c = (N(this.a) - N(G.Menu.item(28)));
                if (B((B((compare("-148", this.c) < 0)) && B((compare(this.c, "95") < 0))))) {
                  this.gotoXY(-224, (N(this.c) + N((N(menu) - N(160)))));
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
                  const _cnt165 = Math.max(0, Math.floor(N(5)));
                  for (let _rep165 = 0; _rep165 < _cnt165; _rep165++) {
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
                  yield* this.Stamp(this.x, this.y, "77", (S("@") + S(G.Shop_menu.item(this.b))));
                  this.changeXBy(45);
                  this.changeYBy(1);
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
                yield* this.Stamp("0", (N(menu) - N(160)), "100", "Weapon shop background");
              } else {
                if (B(equals(G.Menu.item(19), "2"))) {
                  yield* this.Stamp("0", (N(menu) - N(160)), "100", "Sub weapon shop background");
                } else {
                  yield* this.Stamp("0", (N(menu) - N(160)), "100", "Cursed shop background");
                }
              }
              yield* this.Stamp("0", (N(menu) - N(160)), "100", (S("*") + S(G.Shop_menu.item(G.Menu.item(26)))));
              this.gotoXY(220, (N(menu) - N(318)));
              this.setEffect("BRIGHTNESS", 100);
              if (B(equals(G.Menu.item(19), "6"))) {
                yield* this.Draw_text(G.Tektite, "82", "R", "220");
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Stamp("165", (N(menu) - N(318)), "70", "Tektite icon");
              } else {
                yield* this.Draw_text((S("Money: ") + S(G.Money)), "82", "R", "220");
              }
              this.setEffect("BRIGHTNESS", 0);
              if (B((!B(equals(G.Menu.item(19), "6"))))) {
                this.gotoXY(8, (N(menu) - N(314)));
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
                this.gotoXY(-210, (N(menu) - N(314)));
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
                this.gotoXY((N(-91) - N((N((N(this.a) - N(1))) * N(7.5)))), (N(menu) - N(314)));
                this.setPenColor("#5a5a5a");
                this.setPenSize(10);
                this.b = "0";
                const _cnt166 = Math.max(0, Math.floor(N(this.a)));
                for (let _rep166 = 0; _rep166 < _cnt166; _rep166++) {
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
                this.setPenColor("#9a9a9a");
                this.setX((N((N(-91) - N((N((N(this.a) - N(1))) * N(7.5))))) + N((N((N(G.Menu.item(25)) - N(1))) * N(15)))));
                this.penDown();
                yield* this.CSM_menu("31", this.x, "M", "4");
                this.setX(G.Menu.item(31));
                this.penUp();
              }
              this.setPenColor("#9a9a9a");
              this.setPenSize(8);
              this.gotoXY(63, (N(menu) - N(62)));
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
              this.gotoXY(95, (N(menu) - N(267)));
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
                this.gotoXY(126.5, (N(menu) - N(274.5)));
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
              this.gotoXY(110, (N(menu) - N(317)));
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
                this.gotoXY(-205, (N(menu) - N(313)));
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
                this.gotoXY(-220, (N(menu) - N(60)));
                this.setPenColor("#0a4000");
                this.setPenSize(31);
                this.penDown();
                const _cnt167 = Math.max(0, Math.floor(N(7)));
                for (let _rep167 = 0; _rep167 < _cnt167; _rep167++) {
                  this.changeYBy(-30);
                  this.changeXBy(440);
                  this.changeXBy(-440);
                  if (!this.rt.warpActive) yield;
                }
                this.penUp();
                if (B((B((compare(mathop("abs", this.rt.mouse.x), "204") < 0)) && B((B((compare("-108", this.rt.mouse.y) < 0)) && B((compare(this.rt.mouse.y, "85") < 0))))))) {
                  this.Mouse_touch = "Character display";
                }
                this.setPenSize(12);
                this.a = "0";
                const _cnt168 = Math.max(0, Math.floor(N((N((N(G.Character_tree.length) / N(10))) - N(1)))));
                for (let _rep168 = 0; _rep168 < _cnt168; _rep168++) {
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
                    this.d = (N(menu) - N(173));
                    this.e = "0";
                    const _cnt169 = Math.max(0, Math.floor(N(11)));
                    for (let _rep169 = 0; _rep169 < _cnt169; _rep169++) {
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
                this.a = "0";
                const _cnt170 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
                for (let _rep170 = 0; _rep170 < _cnt170; _rep170++) {
                  if (B((!B(equals(G.Character_tree.item((N(this.a) + N(1))), "-"))))) {
                    this.IDX = (N(G.Character_tree.item((N(this.a) + N(2)))) - N(G.Menu.item(27)));
                    this.IDY = (N(G.Character_tree.item((N(this.a) + N(3)))) - N(G.Menu.item(31)));
                    if (B((B((compare(mathop("abs", this.IDX), "220") < 0)) && B((compare(mathop("abs", this.IDY), "112") < 0))))) {
                      this.gotoXY(this.IDX, (N(this.IDY) + N((N(menu) - N(173)))));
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
                            if (B((compare("1", G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.ID))) + N(42)))) < 0))) {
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
                this.gotoXY(-220, (N(menu) - N(60)));
                this.setPenColor("#5a5a5a");
                this.setPenSize(31);
                this.penDown();
                this.changeXBy(440);
                this.changeYBy(-225);
                this.changeXBy(-440);
                this.changeYBy(225);
                this.penUp();
                this.setEffect("BRIGHTNESS", 100);
                this.gotoXY(162, (N(menu) - N(317)));
                yield* this.Draw_text("Status", "85", "C", "162");
                this.gotoXY(-227, (N(menu) - N(60)));
                yield* this.Draw_text("Drag to scroll", "95", "L", "-227");
                this.gotoXY(-215, (N(menu) - N(285)));
                yield* this.Draw_text((S("Mission [") + S((S(G.Character_tree.item((N((N((N(G.Character) / N(15))) * N(10))) + N(4)))) + S("]")))), "95", "L", "-215");
                this.setEffect("BRIGHTNESS", 0);
              }
              if (B(equals(G.Menu.item(25), "2"))) {
                this.gotoXY(-220, (N(menu) - N(317)));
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
                this.changeXBy((N(this.a) / N((N(280) / N(168)))));
                this.penUp();
                this.changeXBy((N((N(0) - N(this.a))) / N((N(280) / N(168)))));
                this.setEffect("BRIGHTNESS", 100);
                yield* this.Draw_text(this.c, "100", "L", "-205");
                this.setEffect("BRIGHTNESS", 0);
                this.gotoXY(-21, (N(menu) - N(317)));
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
                this.gotoXY(-65, (N(menu) - N(296)));
                this.setPenColor("#333333");
                this.setPenSize(5);
                this.penDown();
                this.changeYBy(125);
                this.penUp();
                this.gotoXY(-54, (N(menu) - N(168)));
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
                const _cnt171 = Math.max(0, Math.floor(N(18)));
                for (let _rep171 = 0; _rep171 < _cnt171; _rep171++) {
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
                this.stamp();
                yield* this.Pen_mode();
                this.changeYBy(-20);
                this.b = G.Skill_2.item((N(G.Skill) + N(3)));
                if (B((compare("1", this.b) < 0))) {
                  this.changeXBy((N((N(this.b) - N(1))) * N(-6)));
                  const _cnt172 = Math.max(0, Math.floor(N(this.b)));
                  for (let _rep172 = 0; _rep172 < _cnt172; _rep172++) {
                    this.setPenColor("#00ffff");
                    this.setPenSize(10);
                    this.penDown();
                    this.penUp();
                    this.changeXBy(12);
                    if (!this.rt.warpActive) yield;
                  }
                  this.changeXBy((N((N((N(this.b) - N(1))) * N(-6))) - N(12)));
                }
                yield* this.Stamp("0", (N(menu) - N(160)), "100", (S("*") + S(this.a)));
                yield* this.Stamp("0", (N(menu) - N(102)), "100.2", (S(G.Character_name) + S(" banner")));
                yield* this.Stamp("-180", (N(menu) - N(233)), "85", "Status background");
                this.gotoXY(-232, (N(menu) - N(164)));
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
                this.gotoXY(162, (N(menu) - N(317)));
                yield* this.Draw_text("Tree", "85", "C", "162");
                this.gotoXY(31, (N(menu) - N(317)));
                if (B(equals(G.Special_skin, "1"))) {
                  yield* this.Draw_text("Skin: ON", "75", "C", "31");
                } else {
                  yield* this.Draw_text("Skin: OFF", "75", "C", "31");
                }
                this.setEffect("BRIGHTNESS", 0);
                yield* this.Stamp("-180", (N(menu) - N(233)), "85", "Status frame");
              }
              if (B((compare("0", G.Menu.item(76)) < 0))) {
                this.setEffect("GHOST", (N(100) - N((N(100) / N((N(360) / N((N(520) - N(menu)))))))));
                this.pointInDirection(90);
                if (B(equals(G.Language, "1"))) {
                  yield* this.Stamp("0", (N(menu) - N(160)), "100", (S("キャラUI説明") + S(G.Menu.item(76))));
                } else {
                  yield* this.Stamp("0", (N(menu) - N(160)), "100", (S("Character info") + S(G.Menu.item(76))));
                }
                this.setEffect("GHOST", 0);
                this.Mouse_touch = "Character info";
              }
            }
          }
        }
        if (B(equals(UI_name, "Team"))) {
          if (B(equals(G.TEAMMODE, "0"))) {
            this.gotoXY(-215, (N(menu) - N(30)));
            this.setPenColor("#00064d");
            this.setPenSize(31);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 5);
            const _cnt173 = Math.max(0, Math.floor(N(4)));
            for (let _rep173 = 0; _rep173 < _cnt173; _rep173++) {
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
            this.gotoXY(-220, menu);
            this.setPenColor("#676767");
            this.setPenSize(30);
            this.penDown();
            this.changeXBy(440);
            this.changeYBy(-320);
            this.changeXBy(-440);
            this.changeYBy(320);
            this.penUp();
            if (B(equals(G.Menu.item(40), "0"))) {
              this.gotoXY(-173, (N(menu) - N(45)));
              this.setPenColor("#333333");
              this.setPenSize(46);
              this.penDown();
              this.changeXBy(173);
              this.penUp();
              this.gotoXY(-177, (N(menu) - N(50)));
              this.setPenSize(36);
              this.a = "1";
              const _cnt174 = Math.max(0, Math.floor(N(5)));
              for (let _rep174 = 0; _rep174 < _cnt174; _rep174++) {
                this.changeYBy(-45);
                this.setX(-177);
                if (B((B((compare(mathop("abs", this.rt.mouse.x), "195") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "18") < 0))))) {
                  this.setPenColor("#b3b3b3");
                  if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                    this.Mouse_touch = "About team";
                    this.Touch = (N(G.Team.item(this.a)) - N(20000));
                    const _cnt175 = Math.max(0, Math.floor(N((N(4) - N(S(this.Touch).length)))));
                    for (let _rep175 = 0; _rep175 < _cnt175; _rep175++) {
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
              this.gotoXY(-180, (N(menu) - N(45)));
              yield* this.Draw_text("Team", "150", "L", "-180");
              this.setEffect("BRIGHTNESS", 0);
              this.a = "1";
              this.b = (N(menu) - N(95));
              const _cnt176 = Math.max(0, Math.floor(N(5)));
              for (let _rep176 = 0; _rep176 < _cnt176; _rep176++) {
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
                    yield* this.Draw_text("Privete", "66", "R", "185");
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
              this.Temp1 = G.ID_num.item(G.IDs.itemNum(G.Menu.item(40)));
              this.setPenColor("#676767");
              this.setPenSize(45);
              this.gotoXY(-173, (N(menu) - N(45)));
              this.penDown();
              this.setX(100);
              this.penUp();
              this.gotoXY(-185, (N(menu) - N(45)));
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
                yield* this.Draw_text("New team", "140", "L", "-185");
              }
              this.setPenColor("#4d4d4d");
              this.setPenSize(20);
              this.gotoXY(-188, (N(menu) - N(88)));
              this.penDown();
              this.setX(188);
              this.setY((N(menu) - N(286)));
              this.setX(-188);
              this.setY((N(menu) - N(88)));
              this.penUp();
              this.gotoXY(-178, (N(menu) - N(117)));
              this.setPenSize(40);
              this.penDown();
              const _cnt177 = Math.max(0, Math.floor(N(2)));
              for (let _rep177 = 0; _rep177 < _cnt177; _rep177++) {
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
              this.gotoXY(60, (N(menu) - N(89)));
              this.penDown();
              this.setY((N(menu) - N(230)));
              this.penUp();
              this.gotoXY(70, (N(menu) - N(96)));
              yield* this.Draw_text("Team skill", "80", "L", "70");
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
              this.gotoXY(125, (N(menu) - N(122)));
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
                yield* this.Draw_text("OFF", "80", "C", "103");
              } else {
                yield* this.Draw_text("ON", "80", "C", "103");
              }
              this.gotoXY(160, (N(menu) - N(188)));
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
                yield* this.Draw_text("Free", "80", "C", "120");
              } else {
                yield* this.Draw_text("Private", "80", "C", "120");
              }
              this.setPenSize(46);
              this.gotoXY(-165, (N(menu) - N(265)));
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
                this.a = G.Team.itemNum((S("2") + S(G.Menu.item(40))));
                this.b = "1";
                this.d = G.CLOUD.item((N(this.Temp1) + N((N(G.Number_of_data) - N(1)))));
                if (B((compare("13", S(this.d).length) < 0))) {
                  this.e = "0";
                  this.f = "";
                  const _cnt178 = Math.max(0, Math.floor(N(12)));
                  for (let _rep178 = 0; _rep178 < _cnt178; _rep178++) {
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
                const _cnt179 = Math.max(0, Math.floor(N(4)));
                for (let _rep179 = 0; _rep179 < _cnt179; _rep179++) {
                  this.a = N(this.a) + N(1);
                  if (B((!B(equals(G.Team.item(this.a), ""))))) {
                    this.b = N(this.b) + N(1);
                    this.d = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Team.item(this.a)))) + N((N(G.Number_of_data) - N(1)))));
                    if (B((compare("13", S(this.d).length) < 0))) {
                      this.e = "0";
                      this.f = "";
                      const _cnt180 = Math.max(0, Math.floor(N(12)));
                      for (let _rep180 = 0; _rep180 < _cnt180; _rep180++) {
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
              this.gotoXY(-130, (N(menu) - N(265)));
              yield* this.Draw_text("Back", "110", "C", "-130");
              if (B(equals(S(G.Menu.item(40)).length, "4"))) {
                this.gotoXY(62, (N(menu) - N(265)));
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
                this.gotoXY(-185, (N(menu) - N(100)));
                yield* this.Draw_text("Member", "130", "L", "-185");
                this.gotoXY(-185, (N(menu) - N(132)));
                yield* this.Draw_text(this.c, "75", "L", "-185");
              } else {
                this.gotoXY(62, (N(menu) - N(265)));
                yield* this.Draw_text("Make", "130", "C", "62");
                this.gotoXY(-185, (N(menu) - N(100)));
                yield* this.Draw_text("Team color", "130", "L", "-185");
                this.Temp1_2.deleteAll();
                const _cnt181 = Math.max(0, Math.floor(N(8)));
                for (let _rep181 = 0; _rep181 < _cnt181; _rep181++) {
                  this.Temp1_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                this.a = "1";
                const _cnt182 = Math.max(0, Math.floor(N(5)));
                for (let _rep182 = 0; _rep182 < _cnt182; _rep182++) {
                  if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                    this.Temp1_2.replace(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum((N(G.Team.item(this.a)) - N(20000))))) + N(27))), "1");
                  }
                  this.a = N(this.a) + N(5);
                  if (!this.rt.warpActive) yield;
                }
                this.a = "0";
                this.setPenColor("#ff0000");
                this.setPenSize(20);
                this.gotoXY(-171, (N(menu) - N(136)));
                const _cnt183 = Math.max(0, Math.floor(N(3)));
                for (let _rep183 = 0; _rep183 < _cnt183; _rep183++) {
                  const _cnt184 = Math.max(0, Math.floor(N(3)));
                  for (let _rep184 = 0; _rep184 < _cnt184; _rep184++) {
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
          this.gotoXY(-215, (N(menu) - N(30)));
          this.setPenColor("#004d4d");
          this.setPenSize(31);
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 5);
          const _cnt185 = Math.max(0, Math.floor(N(4)));
          for (let _rep185 = 0; _rep185 < _cnt185; _rep185++) {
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
          this.gotoXY(-220, menu);
          this.setPenColor("#676767");
          this.setPenSize(30);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-320);
          this.changeXBy(-440);
          this.changeYBy(320);
          this.penUp();
          this.setEffect("BRIGHTNESS", 100);
          if (B((compare(G.Menu.item(96), "4") < 0))) {
            this.Temp1_2.deleteAll();
            this.a = "0";
            const _cnt186 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let _rep186 = 0; _rep186 < _cnt186; _rep186++) {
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
                    this.b = "36";
                    const _cnt187 = Math.max(0, Math.floor(N(5)));
                    for (let _rep187 = 0; _rep187 < _cnt187; _rep187++) {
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
            this.Temp2_2.deleteAll();
            this.a = "0";
            const _cnt188 = Math.max(0, Math.floor(N((N(this.Temp1_2.length) / N(2)))));
            for (let _rep188 = 0; _rep188 < _cnt188; _rep188++) {
              this.a = N(this.a) + N(2);
              this.b = "0";
              this.c = "0";
              const _cnt189 = Math.max(0, Math.floor(N((N(this.Temp2_2.length) / N(2)))));
              for (let _rep189 = 0; _rep189 < _cnt189; _rep189++) {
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
              this.gotoXY(-185, (N(menu) - N(275)));
              this.a = "0";
              this.setPenColor("#00b7b7");
              this.setPenSize(20);
              const _cnt190 = Math.max(0, Math.floor(N(8)));
              for (let _rep190 = 0; _rep190 < _cnt190; _rep190++) {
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
                  this.setY((N(menu) - N(275)));
                  this.changeXBy(40.5);
                  this.a = N(this.a) + N(2);
                }
                if (!this.rt.warpActive) yield;
              }
            } else {
              this.gotoXY(-195, (N(menu) - N(35)));
              this.a = "0";
              const _cnt191 = Math.max(0, Math.floor(N(5)));
              for (let _rep191 = 0; _rep191 < _cnt191; _rep191++) {
                if (B((compare("0", this.Temp2_2.item((N(this.a) + N(2)))) < 0))) {
                  if (B((compare("10", S(this.Temp2_2.item((N(this.a) + N(1)))).length) < 0))) {
                    this.b = "";
                    this.c = "0";
                    const _cnt192 = Math.max(0, Math.floor(N(10)));
                    for (let _rep192 = 0; _rep192 < _cnt192; _rep192++) {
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
            this.a = "0";
            this.Temp1_2.deleteAll();
            const _cnt193 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let _rep193 = 0; _rep193 < _cnt193; _rep193++) {
              if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), ""))))) {
                this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(36))));
              }
              this.a = N(this.a) + N(G.Number_of_data);
              if (!this.rt.warpActive) yield;
            }
            this.a = "0";
            this.b = "0";
            const _cnt194 = Math.max(0, Math.floor(N(this.Temp1_2.length)));
            for (let _rep194 = 0; _rep194 < _cnt194; _rep194++) {
              this.a = N(this.a) + N(1);
              this.b = N(this.b) + N(this.Temp1_2.item(this.a));
              if (!this.rt.warpActive) yield;
            }
            this.b = (N(this.b) / N(this.Temp1_2.length));
            this.a = "0";
            this.c = "0";
            const _cnt195 = Math.max(0, Math.floor(N(this.Temp1_2.length)));
            for (let _rep195 = 0; _rep195 < _cnt195; _rep195++) {
              this.a = N(this.a) + N(1);
              this.c = N(this.c) + N((N((N(this.Temp1_2.item(this.a)) - N(this.b))) * N((N(this.Temp1_2.item(this.a)) - N(this.b)))));
              if (!this.rt.warpActive) yield;
            }
            this.c = mathop("sqrt", (N(this.c) / N(this.Temp1_2.length)));
            this.c = (N((N((N(10) * N((N(G.Max_kill) - N(this.b))))) / N(this.c))) + N(50));
            this.gotoXY(-190, (N(menu) - N(100)));
            this.setPenColor("#00b7b7");
            this.setPenSize(10);
            this.penDown();
            this.changeXBy(380);
            this.penUp();
            this.gotoXY(-195, (N(menu) - N(75)));
            yield* this.Draw_text((S("Average kill: ") + S((N(Math.round(N((N(this.b) * N(10))))) / N(10)))), "120", "L", "-195");
            this.gotoXY(-185, (N(menu) - N(125)));
            yield* this.Draw_text((S("Your kill: ") + S((S(G.Max_kill) + S((S("`Your deviation: ") + S((N(Math.round(N((N(this.c) * N(10))))) / N(10)))))))), "100", "L", "-185");
          }
          this.gotoXY(-220, (N(menu) - N(280)));
          this.setPenColor("#676767");
          this.setPenSize(30);
          this.penDown();
          this.changeXBy(440);
          this.changeXBy(-440);
          this.changeYBy(-20);
          this.changeXBy(440);
          this.changeXBy(-440);
          this.penUp();
          this.gotoXY(-225, (N(menu) - N(280)));
          yield* this.Draw_text((S("Players: ") + S(G.Active_players)), "85", "L", "-225");
          this.gotoXY(0, (N(menu) - N(310)));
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
          this.gotoXY(215, (N(menu) - N(305)));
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
          this.gotoXY(-215, (N(menu) - N(305)));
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
          this.gotoXY(-215, (N(menu) - N(30)));
          this.setPenColor("#0f4d00");
          this.setPenSize(31);
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), 5);
          const _cnt196 = Math.max(0, Math.floor(N(4)));
          for (let _rep196 = 0; _rep196 < _cnt196; _rep196++) {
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
          this.setEffect("BRIGHTNESS", 100);
          this.a = "0";
          this.c = "0";
          const _cnt197 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep197 = 0; _rep197 < _cnt197; _rep197++) {
            this.d = G.Wall___object.item((N(this.a) + N(2)));
            if (B(equals(S(this.d).length, "1"))) {
              this.d = (S("0") + S(this.d));
            }
            if (B(S("01 06 07 18 20 21 22 24").toLowerCase().includes(S(this.d).toLowerCase()))) {
              if (B((compare("8", G.Wall___object.item((N(this.a) + N(3)))) < 0))) {
                yield* this.Pen_mode();
                this.gotoXY((N((N(G.Wall___object.item((N(this.a) + N(3)))) - N(64))) * N(6.9)), (N((N(G.Wall___object.item((N(this.a) + N(4)))) * N(6.9))) + N((N(menu) - N(160)))));
                this.b = G.Wall___object.item((N(this.a) + N(2)));
                if (B((B(equals(this.b, "1")) || B((B(equals(this.b, "20")) || B((B(equals(this.b, "21")) || B((B(equals(this.b, "22")) || B(equals(this.b, "24"))))))))))) {
                  this.switchCostume("Wall");
                }
                if (B(equals(this.b, "6"))) {
                  this.switchCostume("Spike wall");
                }
                if (B(equals(this.b, "18"))) {
                  this.switchCostume("Grid wall");
                }
                if (B((B(equals(this.b, "7")) && B(equals(UI_name, "Map pointer"))))) {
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
                  this.stamp();
                }
              }
            }
            this.a = N(this.a) + N(7);
            if (!this.rt.warpActive) yield;
          }
          this.setEffect("BRIGHTNESS", 0);
          yield* this.Pen_mode();
          if (B(equals(UI_name, "Map pointer"))) {
            this.a = "0";
            const _cnt198 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
            for (let _rep198 = 0; _rep198 < _cnt198; _rep198++) {
              if (B(equals(G.Bullet_and_effect.item((N(this.a) + N(2))), "Gライフクリスタル"))) {
                if (B((compare("150", G.Bullet_and_effect.item((N(this.a) + N(8)))) < 0))) {
                  if (B(equals(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Bullet_and_effect.item((N(this.a) + N(1)))))) + N(11))), G.Team_ID))) {
                    this.gotoXY((N((N(G.Bullet_and_effect.item((N(this.a) + N(3)))) - N(3200))) / N(7.25)), (N((N(G.Bullet_and_effect.item((N(this.a) + N(4)))) / N(7.25))) + N((N(menu) - N(160)))));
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
          this.a = "0";
          this.b = "99999";
          const _cnt199 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep199 = 0; _rep199 < _cnt199; _rep199++) {
            if (B((compare("400", G.CLOUD.item((N(this.a) + N(3)))) < 0))) {
              this.gotoXY((N((N(G.CLOUD.item((N(this.a) + N(3)))) - N(3200))) / N(7.25)), (N((N(G.CLOUD.item((N(this.a) + N(4)))) / N(7.25))) + N((N(menu) - N(160)))));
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
            yield* this.CSM_menu("4", (N((N(this.b) - N((N(menu) - N(160))))) * N(7.25)), "S", "0");
            if (B(this.Player_wall.contains((S(Math.round(N((N(G.Menu.item(3)) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Menu.item(4)) / N(50))))))))))) {
              this.c = "0";
            }
            this.gotoXY(-220, (N(this.b) + N((N(menu) - N(160)))));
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
            this.gotoXY(this.a, (N(menu) - N(320)));
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 50);
            this.changeYBy(320);
          } else {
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
            this.Touch = (S("1") + S((S((N(Math.round(N((N(this.a) * N(0.145))))) + N(564))) + S((N(Math.round(N((N((N(this.b) - N((N(menu) - N(160))))) * N(0.145))))) + N(500))))));
            this.a = Math.round(N((N(this.a) / N(6.89))));
            this.b = Math.round(N((N(this.b) / N(6.89))));
            this.d = (N(G.Turrets.item(16)) - N(3200));
            this.c = (N(Math.round(N((N(mathop("sqrt", (N((N((N(this.a) - N((N(this.d) / N(50))))) * N((N(this.a) - N((N(this.d) / N(50))))))) + N((N((N(this.b) - N((N(G.Turrets.item(17)) / N(50))))) * N((N(this.b) - N((N(G.Turrets.item(17)) / N(50)))))))))) * N(10))))) / N(10));
            this.a = (N(this.a) * N(6.89));
            this.b = (N(this.b) * N(6.89));
            this.gotoXY((N(this.d) / N(7.25)), (N((N(G.Turrets.item(17)) / N(7.25))) + N((N(menu) - N(160)))));
            this.setPenColor("#ff0000");
            this.setPenSize(5);
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 70);
            this.gotoXY(this.a, (N(this.b) + N((N(menu) - N(160)))));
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
            this.setPenSize((N(800) / N(7.25)));
            this.setPenParam(S("transparency"), 70);
            this.penDown();
            this.penUp();
            this.changeYBy(20);
            this.setEffect("BRIGHTNESS", mod((N(this.rt.timer()) * N(150)), 101));
            yield* this.Draw_text((S(this.c) + S("m")), "70", "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
          }
          this.penUp();
          this.gotoXY(-220, menu);
          this.setPenColor("#676767");
          this.setPenSize(30);
          this.penDown();
          this.changeXBy(440);
          this.changeYBy(-320);
          this.changeXBy(-440);
          this.changeYBy(320);
          this.penUp();
          if (B(equals(UI_name, "Map pointer"))) {
            this.setEffect("BRIGHTNESS", 100);
            this.gotoXY(-225, menu);
            yield* this.Draw_text((S("Players: ") + S(G.Active_players)), "95", "L", "-225");
          }
        }
        if (B(equals(UI_name, "Cheat stopper"))) {
          this.setPenColor("#333333");
          this.setPenSize(40);
          this.gotoXY(-300, menu);
          this.penDown();
          this.changeXBy(600);
          this.penUp();
          this.gotoXY(-300, (N(menu) - N(320)));
          this.penDown();
          this.changeXBy(600);
          this.penUp();
          this.setPenColor("#000a4e");
          this.setPenSize(281);
          this.setPenParam(S("transparency"), 10);
          this.gotoXY(-500, (N(menu) - N(160)));
          this.penDown();
          this.changeXBy(1000);
          this.penUp();
          yield* this.Stamp("-143", (N(menu) - N(123)), "100", "Cheat stopper info");
          this.gotoXY(0, (N(menu) - N(160)));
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

  // procedure: "Draw lock on"
  *Draw_lock_on(): ScriptGen {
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
              this.switchCostume("Center lock on");
              this.size = N(100);
              this.stamp();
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
          this.switchCostume("Center lock on");
        } else {
          if (B((compare(this.a, "33") < 0))) {
            this.switchCostume("Center lock on0");
          } else {
            if (B((compare(this.a, "66") < 0))) {
              this.switchCostume("Center lock on1");
            } else {
              if (B((compare(this.a, "100") < 0))) {
                this.switchCostume("Center lock on2");
              } else {
                this.switchCostume("Center lock on3");
              }
            }
          }
        }
        this.size = N(100);
        this.stamp();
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
            this.switchCostume("Side lock on");
            this.size = N(100);
            this.stamp();
            yield* this.Pen_mode();
            this.turnRight(180);
            this.moveSteps((N((N(this.a) * N(2))) * N(G.Zoom_temp)));
            this.switchCostume("Side lock on");
            this.size = N(100);
            this.stamp();
          }
        }
      }
  }

  // procedure: "Draw my combat status"
  *Draw_my_combat_status(): ScriptGen {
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
        const _cnt200 = Math.max(0, Math.floor(N((N(this.Rank.length) / N(2)))));
        for (let _rep200 = 0; _rep200 < _cnt200; _rep200++) {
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
      const _cnt201 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
      for (let _rep201 = 0; _rep201 < _cnt201; _rep201++) {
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
      if (B((compare("0", G.Menu.item(7)) < 0))) {
        yield* this.Pen_mode();
        if (B(equals(G.Menu.item(6), "1"))) {
          this.setPenColor("#ff0000");
        }
        if (B(equals(G.Menu.item(6), "2"))) {
          this.setPenColor("#2aff00");
        }
        if (B(equals(G.Menu.item(6), "3"))) {
          this.setPenColor("#00f2ff");
        }
        if (B((compare("49", G.Menu.item(8)) < 0))) {
          this.gotoXY(0, 0);
          this.setPenSize(800);
          this.setPenParam(S("transparency"), (N(100) - N(G.Menu.item(7))));
          this.penDown();
          this.penUp();
        } else {
          this.gotoXY(-240, 180);
          this.setPenSize(100);
          this.setPenParam(S("transparency"), 100);
          this.penDown();
          this.setPenParam(S("transparency"), (N(100) - N(G.Menu.item(7))));
          this.changeXBy(480);
          this.changeYBy(-360);
          this.changeXBy(-480);
          this.changeYBy(360);
          this.penUp();
        }
      }
  }

  // procedure: "Sound %s"
  *Sound(volume: any): ScriptGen {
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

  // procedure: "Set bullet val %s"
  *Set_bullet_val(v_length: any): ScriptGen {
      this.Temp2_2.deleteAll();
      this.e = "0";
      const _cnt202 = Math.max(0, Math.floor(N(v_length)));
      for (let _rep202 = 0; _rep202 < _cnt202; _rep202++) {
        this.e = N(this.e) + N(1);
        this.f = G.Bullet_list.item((N(this.d) + N(this.e)));
        if (B(equals(letterOf(this.f, 1), "["))) {
          this.Temp2_2.add(this.Temp1_2.item((S(letterOf(this.f, 2)) + S(letterOf(this.f, 3)))));
        } else {
          this.Temp2_2.add(this.f);
        }
        if (!this.rt.warpActive) yield;
      }
      this.c = N(this.c) + N(v_length);
  }

  // procedure: "Data cut 3 to 2 %s"
  *Data_cut_3_to_2(data: any): ScriptGen {
      this.a = Math.round(N((N(data) - N(1))));
      if (B((compare(this.a, "0") < 0))) {
        this.a = "0";
      }
      if (B((compare("99", this.a) < 0))) {
        this.a = "99";
      }
      if (B(equals(S(this.a).length, "1"))) {
        this.a = (S("0") + S(this.a));
      }
      this.Temp1_2.add(this.a);
  }

  // procedure: "Weapon motion %b %b %b %b"
  *Weapon_motion(Attack_ok: any, Full: any, Scoping: any, Click: any): ScriptGen {
      this.c = "0";
      if (B(equals(G.Menu.item(17), "1"))) {
        if (B(equals(this.a, "サブ"))) {
          G.Motion.replace(2, "5");
        } else {
          if (B(equals(this.a, "戦車サブ"))) {
            G.Motion.replace(1, "-62");
            G.Motion.replace(2, "8");
          } else {
            if (B(equals(this.a, "シールドキャノンサブ"))) {
              G.Motion.replace(1, "-62");
              G.Motion.replace(2, "7");
            } else {
            }
          }
        }
        if (B((compare("-62", G.Motion.item(1)) < 0))) {
          G.Motion.replace(1, (N(G.Motion.item(1)) - N((N(510) / N(G.FPS)))));
        } else {
          G.Motion.replace(1, "-62");
          yield* this.Shot__c(G.Inventory, Full);
          G.Menu.replace(17, "0");
          G.Inventory_2.replace(31, G.Menu.item(18));
          G.Inventory = (N((N(G.Inventory_2.item(31)) - N(1))) * N(6));
        }
      } else {
        if (B((B(S(this.a).toLowerCase().includes(S("サブ").toLowerCase())) && B((B(Attack_ok) && B((B(Full) && B(Click)))))))) {
          if (B(equals(this.a, "戦車サブ"))) {
            G.Motion.replace(1, "-62");
            G.Motion.replace(2, "8");
          } else {
            if (B(equals(this.a, "シールドキャノンサブ"))) {
              G.Motion.replace(1, "0");
              G.Motion.replace(2, "7");
            } else {
              if (B((!B(equals(G.Motion.item(2), "5"))))) {
                G.Motion.replace(1, "0");
              }
              G.Motion.replace(2, "5");
            }
          }
          G.Menu.replace(75, (N(G.Menu.item(75)) - N(G.FPS_temp)));
          if (B((compare(G.Menu.item(75), "0") < 0))) {
            if (B((compare("-62", G.Motion.item(1)) < 0))) {
              G.Motion.replace(1, (N(G.Motion.item(1)) - N((N(510) / N(G.FPS)))));
            } else {
              G.Menu.replace(75, "3");
              G.Motion.replace(1, "0");
              yield* this.Shot__c(G.Inventory, Full);
            }
          }
        } else {
          if (B((B((!B(S(this.a).toLowerCase().includes(S("サブ").toLowerCase())))) && B((B((compare("0", this.Hold_click) < 0)) || B((B(equals(this.Hold_click, "0")) && B((B(Scoping) || B((B(equals(G.Menu.item(66), "1")) || B(Click)))))))))))) {
            if (B((B((compare("0", G.Menu.item(53)) < 0)) || B((B((B((B((B(Attack_ok) || B((B((!B(Attack_ok))) && B(equals(this.a, "パーティー")))))) && B(Click))) || B(Scoping))) || B((compare("0", G.Menu.item(35)) < 0))))))) {
              this.Hold_click = N(this.Hold_click) + N(1);
              if (B((compare((N(0.118) * N(G.FPS)), this.Hold_click) < 0))) {
                this.b = G.Motion.item(2);
                if (B(equals(S(this.b).length, "1"))) {
                  this.b = (S("0") + S(this.b));
                }
                if (B((!B(S("01 02 05 06 13 14 15").toLowerCase().includes(S(this.b).toLowerCase()))))) {
                  G.Motion.replace(1, "0");
                }
                if (B((B(S(this.a).toLowerCase().includes(S("剣").toLowerCase())) || B(S(this.a).toLowerCase().includes(S("近接").toLowerCase()))))) {
                  if (B((compare("0", G.Menu.item(53)) < 0))) {
                    yield* this.CSM_menu("53", "-1", "C", "0");
                    G.Motion.replace(1, (N(G.Motion.item(1)) - N((N(1500) / N(G.FPS)))));
                    G.Motion.replace(2, "5");
                    if (B((compare(G.Motion.item(1), "-124") < 0))) {
                      G.Motion.replace(1, "-124");
                    }
                  } else {
                    if (B(Scoping)) {
                      yield* this.Put_buff("耐弾", "5");
                      G.Motion.replace(2, "12");
                    } else {
                      G.Motion.replace(2, "5");
                    }
                    G.Motion.replace(1, "0");
                  }
                  if (B((B(Click) && B(Attack_ok)))) {
                    yield* this.Shot__c(G.Inventory, Full);
                  }
                  if (B(equals(this.c, "1"))) {
                    G.Menu.replace(53, "8");
                    yield* this.Put_buff("疲労", G.Inventory_2.item((N(G.Inventory) + N(4))));
                  }
                } else {
                  if (B(S(this.a).toLowerCase().includes(S("片手銃").toLowerCase()))) {
                    G.Motion.replace(2, "1");
                  }
                  if (B(S(this.a).toLowerCase().includes(S("ライフル").toLowerCase()))) {
                    G.Motion.replace(2, "2");
                  }
                  if (B(S(this.a).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
                    G.Motion.replace(2, "6");
                  }
                  if (B(S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase()))) {
                    G.Charge = "01";
                    if (B(equals(G.Motion.item(10), "0"))) {
                      G.Motion.replace(2, "15");
                    } else {
                      if (B(equals(G.Menu.item(35), "1"))) {
                        G.Charge = "02";
                        G.Motion.replace(2, "13");
                      } else {
                        G.Motion.replace(2, "14");
                      }
                    }
                  }
                  if (B(S(this.a).toLowerCase().includes(S("シールドキャノン").toLowerCase()))) {
                    G.Motion.replace(1, "-62");
                    G.Motion.replace(2, "7");
                  }
                  if (B(S(this.a).toLowerCase().includes(S("戦車").toLowerCase()))) {
                    G.Motion.replace(1, "-62");
                    G.Motion.replace(2, "8");
                  }
                  if (B((compare("-62", G.Motion.item(1)) < 0))) {
                    G.Motion.replace(1, (N(G.Motion.item(1)) - N((N(782) / N(G.FPS)))));
                  } else {
                    G.Motion.replace(1, "-62");
                    if (B((B((B(Click) && B((B(Attack_ok) && B((B(equals(G.Mobile_2.item(23), "0")) || B((B(equals(G.Mobile_2.item(23), "1")) && B((compare("100", G.Mobile_2.item(24)) < 0)))))))))) || B((B((compare("0", G.Menu.item(35)) < 0)) && B((compare(G.Menu.item(36), "1") < 0))))))) {
                      if (B(S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
                        if (B((compare(G.Menu.item(36), "1") < 0))) {
                          G.Menu.replace(36, (N((S(letterOf(this.a, (N(S(this.a).length) - N(3)))) + S(letterOf(this.a, (N(S(this.a).length) - N(2)))))) - N(10)));
                          yield* this.Shot__c(G.Inventory, (compare("0", G.Inventory_2.item((N(G.Inventory) + N(3)))) < 0));
                        }
                      } else {
                        yield* this.Shot__c(G.Inventory, Full);
                        if (B((B(S(this.a).toLowerCase().includes(S("バースト").toLowerCase())) || B(S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase()))))) {
                          if (B(Full)) {
                            if (B(S(this.a).toLowerCase().includes(S("二丁拳銃").toLowerCase()))) {
                              G.Menu.replace(35, "2");
                            } else {
                              G.Menu.replace(35, letterOf(this.a, (N(S(this.a).length) - N(1))));
                            }
                          }
                          if (B((B((compare("0", G.Menu.item(35)) < 0)) && B((compare(G.Menu.item(36), "1") < 0))))) {
                            G.Menu.replace(35, (N(G.Menu.item(35)) - N(1)));
                            G.Menu.replace(36, letterOf(this.a, S(this.a).length));
                          }
                        }
                      }
                      if (B(equals(this.c, "1"))) {
                        if (B((!B(equals(G.Inventory_2.item((N(G.Inventory) + N(1))), "戦車重機関銃"))))) {
                          G.Motion.replace(10, "-10");
                        }
                      }
                    } else {
                      if (B(S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
                        if (B((B((!B(Full))) && B((compare("0", G.Inventory_2.item((N(G.Inventory) + N(3)))) < 0))))) {
                          G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(0) - N(G.Inventory_2.item((N(G.Inventory) + N(3))))));
                        }
                      }
                    }
                  }
                }
              }
            } else {
              if (B((B((!B((B(equals(G.Menu.item(6), "3")) && B((compare("0", G.Menu.item(7)) < 0)))))) && B((B((compare("0", this.Hold_click) < 0)) && B((compare(this.Hold_click, (N(0.176) * N(G.FPS))) < 0))))))) {
                if (B(equals(this.Mouse_touch, "Shot"))) {
                  if (B((!B(this.rt.keyIsPressed(S("space")))))) {
                    if (B((B(equals(G.Mobile_2.item(23), "0")) || B((B(equals(G.Mobile_2.item(23), "1")) && B((compare(G.Mobile_2.item(24), "100") < 0))))))) {
                      this.c = "5";
                      this.d = "-1";
                      const _cnt203 = Math.max(0, Math.floor(N(5)));
                      for (let _rep203 = 0; _rep203 < _cnt203; _rep203++) {
                        this.c = N(this.c) + N(-1);
                        if (B((B(S(G.Inventory_2.item((N((N(this.c) * N(6))) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) && B((!B((compare(G.Inventory_2.item((N((N(this.c) * N(6))) + N(3))), G.Inventory_2.item((N((N(this.c) * N(6))) + N(4)))) < 0))))))) {
                          this.d = this.c;
                        }
                        if (!this.rt.warpActive) yield;
                      }
                      this.d = N(this.d) + N(1);
                      if (B((!B(equals(this.d, "0"))))) {
                        this.b = (N((N(this.d) - N(1))) * N(6));
                        this.a = G.Inventory_2.item((N(this.b) + N(2)));
                        if (B((!B(equals(G.Motion.item(2), "5"))))) {
                          G.Motion.replace(1, "0");
                        }
                        G.Menu.replace(17, "1");
                        G.Menu.replace(18, G.Inventory_2.item(31));
                        G.Inventory_2.replace(31, this.d);
                      }
                    }
                  }
                }
              }
              this.Hold_click = "0";
            }
          }
          if (B((B(equals(this.a, "")) || B((B((!B(Scoping))) && B((B((B((B((!B(Click))) || B((B(Click) && B((B(equals(G.Special_weapon, "0")) && B((compare("0", G.Menu.item(64)) < 0)))))))) || B((!B(Attack_ok))))) && B((compare(G.Menu.item(36), "1") < 0))))))))) {
            if (B((B(equals(G.Special_weapon, "0")) && B((compare("0", G.Menu.item(64)) < 0))))) {
              if (B(equals(G.Menu.item(64), "1"))) {
                G.Motion.replace(1, "62");
                G.Motion.replace(2, "9");
              }
              if (B(equals(G.Menu.item(64), "2"))) {
                G.Motion.replace(1, "0");
                G.Motion.replace(2, "10");
              }
              if (B(equals(G.Menu.item(64), "3"))) {
                G.Motion.replace(1, "90");
                G.Motion.replace(2, "11");
              }
              if (B(equals(G.Menu.item(64), "4"))) {
                G.Motion.replace(1, "0");
                G.Motion.replace(2, "16");
              }
              if (B(equals(G.Menu.item(64), "5"))) {
                G.Motion.replace(1, "0");
                G.Motion.replace(2, "17");
              }
              G.Menu.replace(46, "1");
              G.Menu.replace(64, "0");
            } else {
              if (B(S(this.a).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
                if (B((B((!B(Full))) && B((compare("0", G.Inventory_2.item((N(G.Inventory) + N(3)))) < 0))))) {
                  G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(0) - N(G.Inventory_2.item((N(G.Inventory) + N(3))))));
                }
              }
              if (B((B((B(S(this.a).toLowerCase().includes(S("ライフル").toLowerCase())) || B(S(this.a).toLowerCase().includes(S("ランチャー").toLowerCase())))) && B((B((compare("0.5", mathop("abs", (N(G.X) - N(G.Menu.item(10))))) < 0)) || B((compare("0.5", mathop("abs", (N(G.Y) - N(G.Menu.item(11))))) < 0))))))) {
                G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(442) / N(G.FPS)))));
                G.Motion.replace(2, "3");
              } else {
                if (B((!B((B(equals(G.Motion.item(2), "0")) || B(equals(G.Motion.item(2), "4"))))))) {
                  G.Motion.replace(1, "0");
                }
                if (B((B(S(this.a).toLowerCase().includes(S("ライフル").toLowerCase())) || B(S(this.a).toLowerCase().includes(S("ランチャー").toLowerCase()))))) {
                  G.Motion.replace(1, (N(G.Motion.item(1)) + N(G.FPS_temp)));
                  G.Motion.replace(2, "4");
                } else {
                  if (B(S(this.a).toLowerCase().includes(S("シールドキャノン").toLowerCase()))) {
                    G.Motion.replace(2, "7");
                  } else {
                    if (B(S(this.a).toLowerCase().includes(S("戦車").toLowerCase()))) {
                      if (B(equals(this.a, "戦車サブ"))) {
                        G.Motion.replace(1, "-62");
                        G.Motion.replace(2, "8");
                      } else {
                        G.Motion.replace(2, "8");
                      }
                    } else {
                      G.Motion.replace(1, (N(G.Motion.item(1)) + N((N(136) / N(G.FPS)))));
                      G.Motion.replace(2, "0");
                    }
                  }
                }
              }
            }
          }
        }
      }
      yield* this.CSM_menu("36", "-1", "C", "0");
  }

  // procedure: "Draw screen effect"
  *Draw_screen_effect(): ScriptGen {
      if (B((B((compare("225", this.rt.mouse.x) < 0)) && B((compare("165", this.rt.mouse.y) < 0))))) {
        G.Menu.replace(22, "1");
      } else {
        G.Menu.replace(22, "0");
      }
      this.rotationStyle = "all around";
      this.a = "0";
      const _cnt204 = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
      for (let _rep204 = 0; _rep204 < _cnt204; _rep204++) {
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt205 = Math.max(0, Math.floor(N(10)));
        for (let _rep205 = 0; _rep205 < _cnt205; _rep205++) {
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
          this.stamp();
          if (B(equals(this.Temp1_2.item(2), "Kill message"))) {
            this.b = "0";
            this.c = "0";
            const _cnt206 = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
            for (let _rep206 = 0; _rep206 < _cnt206; _rep206++) {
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
        const _cnt207 = Math.max(0, Math.floor(N(10)));
        for (let _rep207 = 0; _rep207 < _cnt207; _rep207++) {
          this.b = N(this.b) + N(1);
          this.Screen_effect.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      this.a = this.Delete_screen_effect.length;
      const _cnt208 = Math.max(0, Math.floor(N(this.Delete_screen_effect.length)));
      for (let _rep208 = 0; _rep208 < _cnt208; _rep208++) {
        const _cnt209 = Math.max(0, Math.floor(N(10)));
        for (let _rep209 = 0; _rep209 < _cnt209; _rep209++) {
          this.Screen_effect.delete((N(this.Delete_screen_effect.item(this.a)) + N(1)));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(-1);
        if (!this.rt.warpActive) yield;
      }
      this.Delete_screen_effect.deleteAll();
  }

  // procedure: "Draw NPC %s %s %s %s %s"
  *Draw_NPC(X: any, Y: any, direction: any, costume: any, num: any): ScriptGen {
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

  // procedure: "Direction to bullet [e, f]"
  *Direction_to_bullet__e__f(): ScriptGen {
      if (B((B(equals(G.Not_hit, "0")) && B(equals(G.Buff_effect.item(12), "0"))))) {
        this.e = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.First_number))) + N(2)));
        this.f = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.First_number))) + N(3)));
        this.e = (N(mathop("atan", (N((N(this.e) - N(this.Temp1_2.item(3)))) / N((N(this.f) - N(this.Temp1_2.item(4))))))) + N((N((compare(this.f, this.Temp1_2.item(4)) < 0)) * N(180))));
      } else {
        this.e = (N(mathop("atan", (N((N(this.Dummy_X) - N(this.Temp1_2.item(3)))) / N((N(this.Dummy_Y) - N(this.Temp1_2.item(4))))))) + N((N((compare(this.Dummy_Y, this.Temp1_2.item(4)) < 0)) * N(180))));
      }
  }

  // procedure: "Laser sight"
  *Laser_sight_2(): ScriptGen {
      this.Laser_sight.deleteAll();
      if (B((B(equals(G.Not_attack, "0")) && B(equals(G.Scoping, "1"))))) {
        if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("レーザーサイト").toLowerCase()))) {
          if (B(equals(G.Motion.item(1), "-62"))) {
            if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
              this.c = (N(mathop("sin", (N(G.Motion.item(3)) + N(90)))) * N(15));
              this.d = (N(mathop("cos", (N(G.Motion.item(3)) + N(90)))) * N(15));
            } else {
              this.c = "0";
              this.d = "0";
            }
            this.a = Math.round(N((N((N(G.X) + N(this.c))) / N(50))));
            this.b = Math.round(N((N((N(G.Y) + N(this.d))) / N(50))));
            const _cnt210 = Math.max(0, Math.floor(N(40)));
            for (let _rep210 = 0; _rep210 < _cnt210; _rep210++) {
              this.a = N(this.a) + N((N(mathop("sin", G.Motion.item(3))) * N(1)));
              this.b = N(this.b) + N((N(mathop("cos", G.Motion.item(3))) * N(1)));
              this.Laser_sight.add((S(Math.round(N(this.a))) + S((S("/") + S(Math.round(N(this.b)))))));
              if (!this.rt.warpActive) yield;
            }
          }
        }
      }
  }

  // procedure: "Stamp %s %s %s %s"
  *Stamp(X: any, Y: any, size: any, costume: any): ScriptGen {
      yield* this.Pen_mode();
      this.gotoXY(X, Y);
      yield* this.Set_size(size, costume);
      this.stamp();
      yield* this.Pen_mode();
  }

  // procedure: "Draw character status bar %s %s %s %s"
  *Draw_character_status_bar(val: any, min: any, max: any, center: any): ScriptGen {
      if (B((compare(val, center) < 0))) {
        this.a = (N(13) - N(Math.round(N((N(13) / N((N((N(min) - N(center))) / N((N(val) - N(center))))))))));
      } else {
        this.a = (N(13) + N(Math.round(N((N(14) / N((N((N(max) - N(center))) / N((N(val) - N(center))))))))));
      }
      const _cnt211 = Math.max(0, Math.floor(N(this.a)));
      for (let _rep211 = 0; _rep211 < _cnt211; _rep211++) {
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

  // procedure: "Fix position %s %s %s %s %s"
  *Fix_position(speed: any, X: any, Y: any, sen_x: any, sen_y: any): ScriptGen {
      const _cnt212 = Math.max(0, Math.floor(N(speed)));
      for (let _rep212 = 0; _rep212 < _cnt212; _rep212++) {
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
      this.a = "0";
      this.b = "";
      const _cnt213 = Math.max(0, Math.floor(N(5)));
      for (let _rep213 = 0; _rep213 < _cnt213; _rep213++) {
        if (B((B(equals(this.b, "")) && B(equals(G.Inventory_2.item((N(this.a) + N(1))), ""))))) {
          this.b = this.a;
        }
        this.a = N(this.a) + N(6);
        if (!this.rt.warpActive) yield;
      }
      if (B((!B(equals(this.b, ""))))) {
        this.a = G.Weapon.item(G.Weapon_name.itemNum(this.c));
        G.Inventory_2.replace((N(this.b) + N(1)), this.c);
        this.c = G.Item_list.item((N(this.a) + N(1)));
        G.Inventory_2.replace((N(this.b) + N(2)), this.c);
        if (B(S(this.c).toLowerCase().includes(S("サブ").toLowerCase()))) {
          G.Inventory_2.replace((N(this.b) + N(3)), (N(G.Item_list.item((N(this.a) + N(2)))) * N(G.Item_list.item((N(this.a) + N(4))))));
          G.Inventory_2.replace((N(this.b) + N(4)), G.Item_list.item((N(this.a) + N(2))));
        } else {
          G.Inventory_2.replace((N(this.b) + N(3)), G.Item_list.item((N(this.a) + N(2))));
          G.Inventory_2.replace((N(this.b) + N(4)), G.Item_list.item((N(this.a) + N(2))));
        }
        G.Inventory_2.replace((N(this.b) + N(5)), "0");
        G.Inventory_2.replace((N(this.b) + N(6)), "0");
      }
  }

  // procedure: "Put buff %s %s"
  *Put_buff(buff_name: any, frame: any): ScriptGen {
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

  // procedure: "Draw skill gage"
  *Draw_skill_gage(): ScriptGen {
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
      const _cnt214 = Math.max(0, Math.floor(N(18)));
      for (let _rep214 = 0; _rep214 < _cnt214; _rep214++) {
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
      this.stamp();
      yield* this.Pen_mode();
      this.changeYBy(-20);
      this.a = G.Skill_2.item((N(G.Skill) + N(3)));
      if (B((compare("1", this.a) < 0))) {
        this.changeXBy((N((N(this.a) - N(1))) * N(-6)));
        this.b = "0";
        const _cnt215 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep215 = 0; _rep215 < _cnt215; _rep215++) {
          this.b = N(this.b) + N(1);
          if (B((compare(this.b, (N(mathop("floor", (N(G.Skill_point) / N(G.Max_skill_point)))) + N(1))) < 0))) {
            this.setPenColor("#00ffff");
          } else {
            this.setPenColor("#004e4e");
          }
          this.setPenSize(10);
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
      const _cnt216 = Math.max(0, Math.floor(N(8)));
      for (let _rep216 = 0; _rep216 < _cnt216; _rep216++) {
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
        this.rt.soundPlay("e3f0b80290225024e439f82d7fe85d8d.wav");
      }
      G.Menu.replace(39, this.a);
      this.setPenColor("#7664ff");
      const _cnt217 = Math.max(0, Math.floor(N(8)));
      for (let _rep217 = 0; _rep217 < _cnt217; _rep217++) {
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
      if (B(equals(this.F_key, "1"))) {
        this.F_key = "0";
        if (B((B(equals(this.d, "1")) && B((compare("0", G.Health) < 0))))) {
          G.Skill_point = N(G.Skill_point) + N((N(0) - N(G.Max_skill_point)));
          yield* this.Get_mission_point("Skill", "1");
          yield* this.Shot__c((N(Math.round(N((N(G.Skill) / N(15))))) + N(900)), equals("", ""));
          this.a = "3";
          this.b = "0";
          const _cnt218 = Math.max(0, Math.floor(N(3)));
          for (let _rep218 = 0; _rep218 < _cnt218; _rep218++) {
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

  // procedure: "Get skill point %s %s"
  *Get_skill_point(kill: any, damage: any): ScriptGen {
      if (B(equals(kill, "1"))) {
        G.Skill_point = N(G.Skill_point) + N((N(10) * N(G.Buff_effect.item(5))));
      } else {
        G.Skill_point = N(G.Skill_point) + N((N((N(damage) / N(10))) * N(G.Buff_effect.item(5))));
      }
  }

  // procedure: "Draw teammate"
  *Draw_teammate(): ScriptGen {
      this.d = (N(163) + N((N(G.Menu.item(23)) - N(40))));
      this.h = (N((compare("1", G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Team_ID))) + N(28)))) < 0)) + N(0));
      this.i = "0";
      const _cnt219 = Math.max(0, Math.floor(N(5)));
      for (let _rep219 = 0; _rep219 < _cnt219; _rep219++) {
        this.e = G.Team.item(this.c);
        if (B(equals(this.e, ""))) {
          this.i = N(this.i) + N(1);
          G.Menu.replace((N(99) + N(this.i)), "-352");
        } else {
          if (B(equals(S(this.e).length, "5"))) {
            this.e = N(this.e) + N(-20000);
            const _cnt220 = Math.max(0, Math.floor(N((N(4) - N(S(this.e).length)))));
            for (let _rep220 = 0; _rep220 < _cnt220; _rep220++) {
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
              const _cnt221 = Math.max(0, Math.floor(N(S(this.f).length)));
              for (let _rep221 = 0; _rep221 < _cnt221; _rep221++) {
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
                const _cnt222 = Math.max(0, Math.floor(N(G.Skill_2.item((N(this.g) + N(2))))));
                for (let _rep222 = 0; _rep222 < _cnt222; _rep222++) {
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
      this.a = "1";
      const _cnt223 = Math.max(0, Math.floor(N((N(this.Screen_stamp.length) / N(6)))));
      for (let _rep223 = 0; _rep223 < _cnt223; _rep223++) {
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
      this.Temp1_2.deleteAll();
      this.a = "0";
      const _cnt224 = Math.max(0, Math.floor(N(15)));
      for (let _rep224 = 0; _rep224 < _cnt224; _rep224++) {
        this.a = N(this.a) + N(1);
        this.Temp1_2.add(G.Turrets.item((N(num) + N(this.a))));
        if (!this.rt.warpActive) yield;
      }
      if (B(equals(this.rt.username, "uk-400"))) {
        if (B(this.rt.keyIsPressed(S("m")))) {
          this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(5) * N(G.FPS_temp)))));
        }
      }
      if (B(equals(num, "0"))) {
        if (B((B(equals(G.Menu.item(73), "-")) && B((B(equals(this.rt.username, "uk-400")) || B((compare("3", G.Active_players) < 0))))))) {
          this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(0.133) * N(G.FPS_temp)))));
        } else {
          this.Temp1_2.replace(3, "90");
          this.Temp1_2.replace(4, "83");
          this.Temp1_2.replace(7, "0");
        }
        if (B((compare("360", this.Temp1_2.item(7)) < 0))) {
          if (B((B(equals(Math.round(N((N(this.Temp1_2.item(1)) / N(50)))), Math.round(N((N(G.X) / N(50)))))) && B(equals(Math.round(N((N(this.Temp1_2.item(2)) / N(50)))), Math.round(N((N(G.Y) / N(50))))))))) {
            if (B((compare("0", G.Health) < 0))) {
              G.Object_trigger = (S((N(num) / N(10))) + S("100000"));
              this.a = G.Special_weapon_2.itemNum(this.Temp1_2.item(6));
              G.Max_health = Math.round(N((N(G.Character_2.item((N(G.Character) + N(4)))) * N(G.Special_weapon_2.item((N(this.a) + N(1)))))));
              G.Health = G.Max_health;
              G.Temp_inventory.deleteAll();
              this.b = "0";
              const _cnt225 = Math.max(0, Math.floor(N(31)));
              for (let _rep225 = 0; _rep225 < _cnt225; _rep225++) {
                this.b = N(this.b) + N(1);
                G.Temp_inventory.add(G.Inventory_2.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              G.Special_weapon = "1";
              G.Inventory_2.deleteAll();
              const _cnt226 = Math.max(0, Math.floor(N(5)));
              for (let _rep226 = 0; _rep226 < _cnt226; _rep226++) {
                G.Inventory_2.add("");
                G.Inventory_2.add("");
                const _cnt227 = Math.max(0, Math.floor(N(4)));
                for (let _rep227 = 0; _rep227 < _cnt227; _rep227++) {
                  G.Inventory_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                if (!this.rt.warpActive) yield;
              }
              G.Inventory_2.add("1");
              this.a = N(this.a) + N(2);
              this.b = "0";
              const _cnt228 = Math.max(0, Math.floor(N(G.Special_weapon_2.item(this.a))));
              for (let _rep228 = 0; _rep228 < _cnt228; _rep228++) {
                this.a = N(this.a) + N(1);
                G.Inventory_2.replace((N(this.b) + N(1)), G.Special_weapon_2.item(this.a));
                this.c = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Special_weapon_2.item(this.a)))) + N(1)));
                G.Inventory_2.replace((N(this.b) + N(2)), this.c);
                this.d = G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Special_weapon_2.item(this.a)))) + N(2)));
                if (B(S(this.c).toLowerCase().includes(S("サブ").toLowerCase()))) {
                  G.Inventory_2.replace((N(this.b) + N(3)), (N(this.d) * N(G.Item_list.item((N(G.Weapon.item(G.Weapon_name.itemNum(G.Special_weapon_2.item(this.a)))) + N(4))))));
                } else {
                  G.Inventory_2.replace((N(this.b) + N(3)), this.d);
                }
                G.Inventory_2.replace((N(this.b) + N(4)), this.d);
                this.b = N(this.b) + N(6);
                if (!this.rt.warpActive) yield;
              }
              this.Temp1_2.replace(5, "0");
              this.Temp1_2.replace(7, "0");
              G.Menu.replace(35, "0");
              G.Menu.replace(36, "0");
              yield* this.Put_buff("平和", "90");
            }
          }
          if (B((compare(this.Temp1_2.item(4), "82") < 0))) {
            this.Temp1_2.replace(4, (N(this.Temp1_2.item(4)) + N((N(2) * N(G.FPS_temp)))));
          } else {
            this.Temp1_2.replace(4, "82");
          }
        } else {
          if (B((compare("348.933", this.Temp1_2.item(7)) < 0))) {
            if (B((compare("17", this.Temp1_2.item(4)) < 0))) {
              this.Temp1_2.replace(4, (N(this.Temp1_2.item(4)) + N((N(-2) * N(G.FPS_temp)))));
            } else {
              this.Temp1_2.replace(4, "17");
              if (B((compare(this.Temp1_2.item(5), "100") < 0))) {
                this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                this.Temp1_2.replace(5, "100");
              }
            }
          } else {
            if (B((compare(this.Temp1_2.item(7), "90") < 0))) {
              if (B((compare(this.Temp1_2.item(4), "82") < 0))) {
                this.Temp1_2.replace(4, (N(this.Temp1_2.item(4)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                this.Temp1_2.replace(4, "82");
              }
            }
          }
        }
      } else {
        this.Temp1_2.replace(7, (N(this.Temp1_2.item(7)) + N((N(0.25) * N(G.FPS_temp)))));
        this.c = "0";
        if (B(equals(this.Temp1_2.item(8), "-"))) {
          if (B((compare("360", this.Temp1_2.item(7)) < 0))) {
            if (B((B(equals(Math.round(N((N(this.Temp1_2.item(1)) / N(50)))), Math.round(N((N(G.X) / N(50)))))) && B(equals(Math.round(N((N(this.Temp1_2.item(2)) / N(50)))), Math.round(N((N(G.Y) / N(50))))))))) {
              this.c = "1";
            }
          } else {
            if (B((compare("328", this.Temp1_2.item(7)) < 0))) {
              if (B((compare("17", this.Temp1_2.item(4)) < 0))) {
                this.Temp1_2.replace(4, (N(this.Temp1_2.item(4)) + N((N(-2) * N(G.FPS_temp)))));
              } else {
                this.Temp1_2.replace(4, "17");
                if (B((compare(this.Temp1_2.item(5), "100") < 0))) {
                  this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(2) * N(G.FPS_temp)))));
                } else {
                  this.Temp1_2.replace(5, "100");
                  if (B((compare(this.Temp1_2.item(6), "90") < 0))) {
                    this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(2) * N(G.FPS_temp)))));
                  } else {
                    this.Temp1_2.replace(6, "90");
                  }
                }
              }
            } else {
              if (B((compare(this.Temp1_2.item(7), "120") < 0))) {
                if (B((compare("0", this.Temp1_2.item(14)) < 0))) {
                  this.Temp1_2.replace(14, (N(this.Temp1_2.item(14)) + N((N(-0.8) * N(G.FPS_temp)))));
                } else {
                  this.Temp1_2.replace(14, "0");
                  if (B((compare("0", this.Temp1_2.item(6)) < 0))) {
                    this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(-2) * N(G.FPS_temp)))));
                  } else {
                    this.Temp1_2.replace(6, "0");
                    if (B((compare("0", this.Temp1_2.item(5)) < 0))) {
                      this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N((N(-2) * N(G.FPS_temp)))));
                    } else {
                      this.Temp1_2.replace(5, "0");
                      if (B((compare(this.Temp1_2.item(4), "82") < 0))) {
                        this.Temp1_2.replace(4, (N(this.Temp1_2.item(4)) + N((N(2) * N(G.FPS_temp)))));
                      } else {
                        this.Temp1_2.replace(4, "82");
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          if (B((compare("-1", this.Temp1_2.item(10)) < 0))) {
            this.b = "0";
            this.a = mod((N((N(this.Temp1_2.item(8)) - N(this.Temp1_2.item(3)))) + N(180)), 360);
            if (B((compare(mathop("abs", (N(this.a) - N(180))), mathop("ceiling", (N(2) * N(G.FPS_temp)))) < 0))) {
              this.Temp1_2.replace(3, this.Temp1_2.item(8));
              this.b = N(this.b) + N(1);
              if (B(equals(this.Temp1_2.item(11), "Missile"))) {
                this.Temp1_2.replace(14, (N(this.Temp1_2.item(14)) + N((N(0.8) * N(G.FPS_temp)))));
                if (B((compare("60", this.Temp1_2.item(14)) < 0))) {
                  this.Temp1_2.replace(14, "60");
                  this.Temp1_2.replace(10, "-1");
                }
              }
            } else {
              if (B((compare("180", this.a) < 0))) {
                this.Temp1_2.replace(3, (N(this.Temp1_2.item(3)) + N((N(2) * N(G.FPS_temp)))));
              } else {
                this.Temp1_2.replace(3, (N(this.Temp1_2.item(3)) - N((N(2) * N(G.FPS_temp)))));
              }
            }
            if (B(equals(this.Temp1_2.item(11), "Cannon"))) {
              this.a = mod((N((N(this.Temp1_2.item(10)) - N(this.Temp1_2.item(6)))) + N(180)), 360);
              if (B((compare(mathop("abs", (N(this.a) - N(180))), mathop("ceiling", (N(2) * N(G.FPS_temp)))) < 0))) {
                this.Temp1_2.replace(6, this.Temp1_2.item(10));
                this.b = N(this.b) + N(1);
              } else {
                if (B((compare("180", this.a) < 0))) {
                  this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) + N((N(2) * N(G.FPS_temp)))));
                } else {
                  this.Temp1_2.replace(6, (N(this.Temp1_2.item(6)) - N((N(2) * N(G.FPS_temp)))));
                }
              }
              if (B(equals(this.b, "2"))) {
                this.Temp1_2.replace(10, "-1");
              }
            }
          } else {
            this.a = this.Temp1_2.item(10);
            this.Temp1_2.replace(10, (N(this.Temp1_2.item(10)) - N(G.FPS_temp)));
            if (B(equals(this.Temp1_2.item(11), "Cannon"))) {
              if (B((compare(this.Temp1_2.item(10), "-60") < 0))) {
                this.rt.soundPlay("1a0664981cae1abcf8aa27d85bd7c19e.wav");
                G.Bullet_and_effect.add(this.Temp1_2.item(4));
                G.Bullet_and_effect.add("迫撃砲弾");
                G.Bullet_and_effect.add(this.Temp1_2.item(1));
                G.Bullet_and_effect.add(this.Temp1_2.item(2));
                G.Bullet_and_effect.add(this.Temp1_2.item(3));
                G.Bullet_and_effect.add((N(mathop("sin", this.Temp1_2.item(6))) * N(this.Temp1_2.item(9))));
                G.Bullet_and_effect.add((N((N(mathop("cos", this.Temp1_2.item(6))) * N(this.Temp1_2.item(9)))) / N(2)));
                G.Bullet_and_effect.add("100");
                G.Bullet_and_effect.add("0");
                G.Bullet_and_effect.add("0");
                this.Temp1_2.replace(4, "17");
                this.Temp1_2.replace(8, "-");
              }
            } else {
              if (B((compare(this.Temp1_2.item(10), "-15") < 0))) {
                this.Temp1_2.replace(10, (N(this.Temp1_2.item(10)) - N(G.FPS_temp)));
                this.b = (N((compare(mod((N(this.Temp1_2.item(10)) + N(5)), 10), mod((N(this.a) + N(5)), 10)) > 0)) + N(0));
                this.a = (N((compare(mod(this.Temp1_2.item(10), 10), mod(this.a, 10)) > 0)) + N(0));
                this.d = random(1, 360);
                this.e = random(0, 400);
                this.f = (N((N(this.Temp1_2.item(12)) + N((N(mathop("sin", this.d)) * N(this.e))))) - N(this.Temp1_2.item(1)));
                this.g = (N((N(this.Temp1_2.item(13)) + N((N(mathop("cos", this.d)) * N(this.e))))) - N(this.Temp1_2.item(2)));
                this.d = (N(mathop("sqrt", (N((N(this.f) * N(this.f))) + N((N(this.g) * N(this.g)))))) / N(20));
                if (B((compare("0", (N(this.a) + N(this.b))) < 0))) {
                  this.rt.soundPlay("bf6911c79a4d6788bdde9cceee2c821b.wav");
                  G.Bullet_and_effect.add(this.Temp1_2.item(4));
                  G.Bullet_and_effect.add("ミサイル");
                  G.Bullet_and_effect.add((N((N(this.Temp1_2.item(1)) + N((N(mathop("sin", this.Temp1_2.item(3))) * N(15))))) + N((N(mathop("sin", (N(this.Temp1_2.item(3)) + N(90)))) * N((N(23) - N((N(this.b) * N(46)))))))));
                  G.Bullet_and_effect.add((N((N(this.Temp1_2.item(2)) + N((N(mathop("cos", this.Temp1_2.item(3))) * N(15))))) + N((N(mathop("cos", (N(this.Temp1_2.item(3)) + N(90)))) * N((N(23) - N((N(this.b) * N(46)))))))));
                  G.Bullet_and_effect.add(this.Temp1_2.item(3));
                  G.Bullet_and_effect.add(this.d);
                  G.Bullet_and_effect.add((N(this.d) / N(2)));
                  G.Bullet_and_effect.add((N(mathop("atan", (N(this.f) / N(this.g)))) + N((N((compare(this.g, "0") < 0)) * N(180)))));
                  G.Bullet_and_effect.add("0");
                  G.Bullet_and_effect.add("100");
                }
                if (B((compare(this.Temp1_2.item(10), "-165") < 0))) {
                  this.Temp1_2.replace(4, "17");
                  this.Temp1_2.replace(8, "-");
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
      if (B((compare("360", this.Temp1_2.item(7)) < 0))) {
        this.Temp1_2.replace(7, "360");
      }
      this.gotoXY(X, Y);
      this.pointInDirection(90);
      this.setPenColor("#000000");
      this.setPenSize((N(80) * N(G.Zoom_temp)));
      this.penDown();
      this.penUp();
      this.setPenColor("#737373");
      this.setPenSize((N(12.3) * N(G.Zoom_temp)));
      if (B(equals(S(this.Temp1_2.item(4)).length, "4"))) {
        this.b = "17";
      } else {
        this.b = this.Temp1_2.item(4);
      }
      this.a = this.b;
      this.c = mathop("floor", (N(this.a) / N(18)));
      const _cnt229 = Math.max(0, Math.floor(N(2)));
      for (let _rep229 = 0; _rep229 < _cnt229; _rep229++) {
        const _cnt230 = Math.max(0, Math.floor(N(this.c)));
        for (let _rep230 = 0; _rep230 < _cnt230; _rep230++) {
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
      this.a = this.Temp1_2.item(7);
      if (B((compare("180", this.a) < 0))) {
        this.pointInDirection((N(this.a) - N(180)));
        yield* this.Stamp(X, Y, (N(100) * N(G.Zoom_temp)), "Turret gage1");
      } else {
        this.pointInDirection(this.a);
        yield* this.Stamp(X, Y, (N(100) * N(G.Zoom_temp)), "Turret gage2");
      }
      this.a = (N((N(50) + N((N(this.Temp1_2.item(5)) / N(2))))) * N(G.Zoom_temp));
      if (B(equals(num, "0"))) {
        if (B((compare("353.35", this.Temp1_2.item(7)) < 0))) {
          this.rotationStyle = "don't rotate";
          this.setEffect("GHOST", (N(100) - N(this.Temp1_2.item(5))));
          if (B(equals(this.Temp1_2.item(6), "戦車"))) {
            yield* this.Stamp(X, Y, this.a, (S("+") + S(this.Temp1_2.item(6))));
          } else {
            yield* this.Stamp(X, Y, (N(this.a) * N((N(1.3) + N((N(mathop("sin", (N(this.rt.timer()) * N(150)))) * N(0.05)))))), (S("+") + S(this.Temp1_2.item(6))));
          }
          this.setEffect("GHOST", 0);
          this.rotationStyle = "all around";
        }
      } else {
        if (B(equals(Math.round(N(this.b)), "17"))) {
          this.c = (N(this.a) / N(100));
          this.pointInDirection(this.Temp1_2.item(3));
          if (B(equals(this.Temp1_2.item(11), "Missile"))) {
            this.moveSteps((N(-17) * N(this.c)));
            this.turnLeft(90);
            this.moveSteps((N((N(20) - N((N(14) / N((N(60) / N(this.Temp1_2.item(14)))))))) * N(this.c)));
            this.turnRight(90);
            this.setPenColor("#5a5a5a");
            this.setPenSize((N(18) * N(this.c)));
            const _cnt231 = Math.max(0, Math.floor(N(2)));
            for (let _rep231 = 0; _rep231 < _cnt231; _rep231++) {
              this.penDown();
              this.moveSteps((N(34) * N(this.c)));
              this.moveSteps((N(-34) * N(this.c)));
              this.penUp();
              this.turnRight(90);
              this.moveSteps((N((N(2) * N((N(20) - N((N(14) / N((N(60) / N(this.Temp1_2.item(14)))))))))) * N(this.c)));
              this.turnLeft(90);
              if (!this.rt.warpActive) yield;
            }
            yield* this.Stamp(X, Y, this.a, "Turret2");
            this.moveSteps((N(17) * N(this.c)));
            if (B((compare("0", this.Temp1_2.item(14)) < 0))) {
              this.d = (N(0) - N(this.Temp1_2.item(14)));
              this.moveSteps((N(this.Temp1_2.item(14)) * N(this.c)));
              if (B((compare("30", this.Temp1_2.item(14)) < 0))) {
                if (B(equals(this.Temp1_2.item(14), "60"))) {
                  this.setPenColor("#ff0000");
                  this.setPenSize((N(15) * N(this.c)));
                  this.setPenParam(S("transparency"), 100);
                  this.penDown();
                  this.d = this.x;
                  this.e = this.y;
                  this.gotoXY((N((N(this.Temp1_2.item(12)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(this.Temp1_2.item(13)) - N(G.All_camera_y))) * N(G.Zoom_temp)));
                  this.setPenParam(S("transparency"), 50);
                  this.gotoXY(this.d, this.e);
                  this.penUp();
                }
                this.setPenColor("#404040");
                this.setPenSize((N(10) * N(this.c)));
                this.penDown();
                this.moveSteps((N((N((N(0) - N(this.Temp1_2.item(14)))) + N(30))) * N(this.c)));
                this.penUp();
                this.d = "-30";
              }
              this.setPenColor("#5a5a5a");
              this.setPenSize((N(15) * N(this.c)));
              this.penDown();
              this.moveSteps((N(this.d) * N(this.c)));
              this.penUp();
            }
            this.moveSteps((N(-24) * N(this.c)));
            this.setPenColor("#737373");
            this.setPenSize((N(20) * N(this.c)));
            this.penDown();
            const _cnt232 = Math.max(0, Math.floor(N(20)));
            for (let _rep232 = 0; _rep232 < _cnt232; _rep232++) {
              this.moveSteps((N(mathop("sin", this.Temp1_2.item(6))) * N((N(1.2) * N(this.c)))));
              this.changePenParam(S("brightness"), (N(mathop("cos", this.Temp1_2.item(6))) * N(1.25)));
              if (!this.rt.warpActive) yield;
            }
          } else {
            yield* this.Stamp(X, Y, this.a, "Turret1");
            this.setPenColor("#737373");
            this.setPenSize((N(16) * N(this.c)));
            this.penDown();
            const _cnt233 = Math.max(0, Math.floor(N(20)));
            for (let _rep233 = 0; _rep233 < _cnt233; _rep233++) {
              this.moveSteps((N(mathop("sin", this.Temp1_2.item(6))) * N((N(2) * N(this.c)))));
              this.changePenParam(S("brightness"), (N(mathop("cos", this.Temp1_2.item(6))) * N(1.25)));
              if (!this.rt.warpActive) yield;
            }
          }
          this.penUp();
          this.gotoXY(X, Y);
          this.setPenColor("#000000");
          this.setPenSize((N(70.5) * N(G.Zoom_temp)));
          this.setPenParam(S("transparency"), this.Temp1_2.item(5));
          this.penDown();
          this.penUp();
        }
      }
      this.a = "0";
      const _cnt234 = Math.max(0, Math.floor(N(15)));
      for (let _rep234 = 0; _rep234 < _cnt234; _rep234++) {
        this.a = N(this.a) + N(1);
        G.Turrets.replace((N(num) + N(this.a)), this.Temp1_2.item(this.a));
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Draw arrow"
  *Draw_arrow(): ScriptGen {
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

  // procedure: "Reset dummy damage %s"
  *Reset_dummy_damage(damage: any): ScriptGen {
      yield { waitSeconds: N(2) };
      if (B(equals(damage, G.Dummy_damage))) {
        G.Dummy_damage = "0";
      }
  }

  // procedure: "Hand position %s %s %s %s %s %s"
  *Hand_position(X: any, Y: any, direction: any, distance: any, hand_direction: any, num: any): ScriptGen {
      G.Motion.replace(num, (N(X) + N((N(mathop("sin", (N(G.Motion.item(3)) + N(direction)))) * N(distance)))));
      G.Motion.replace((N(num) + N(1)), (N(Y) + N((N(mathop("cos", (N(G.Motion.item(3)) + N(direction)))) * N(distance)))));
      G.Motion.replace((N(num) + N(2)), mod((N(G.Motion.item(3)) + N(hand_direction)), 360));
  }

  // procedure: "Bullet action %s %s %b"
  *Bullet_action(v_name: any, size: any, Golden_Bot: any): ScriptGen {
      if (B(equals(v_name, "IF END"))) {
        this.IF = "0";
        return;
      }
      if (B(equals(v_name, "IF"))) {
        yield* this.Set_bullet_val("3");
        if (B((B((B(equals(this.Temp2_2.item(3), "<")) && B((compare(this.Temp2_2.item(1), this.Temp2_2.item(2)) < 0)))) || B((B((B(equals(this.Temp2_2.item(3), "=")) && B(equals(this.Temp2_2.item(1), this.Temp2_2.item(2))))) || B((B(equals(this.Temp2_2.item(3), "%")) && B((B(equals(mod(Math.round(N(this.Temp2_2.item(1))), this.Temp2_2.item(2)), "0")) && B(equals(mod(Math.round(N((N(this.Temp2_2.item(1)) + N(G.FPS_temp)))), this.Temp2_2.item(2)), "1"))))))))))) {
          if (B(equals(this.IF, "0"))) {
            this.IF_T_F = "T";
          }
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "ELSE"))) {
        if (B(equals(this.IF_T_F, "T"))) {
          this.IF_T_F = "F";
        } else {
          this.IF_T_F = "T";
        }
        return;
      }
      if (B(equals(v_name, "Draw bullet"))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          this.gotoXY(this.IDX, this.IDY);
          if (B(equals(this.Temp2_2.item(1), "-"))) {
            this.setPenColor("#ff6b00");
          } else {
            this.setPenColor(this.Temp2_2.item(1));
          }
          this.setPenSize((N(this.Temp2_2.item(3)) * N(G.Zoom_temp)));
          this.penDown();
          this.moveSteps((N(this.Temp2_2.item(2)) * N((N(G.Zoom_temp) * N(-1)))));
          this.penUp();
        }
        return;
      }
      if (B(equals(v_name, "Distance IF"))) {
        yield* this.Set_bullet_val("2");
        yield* this.Search_first__b(this.Temp2_2.item(2), "-1");
        if (B((compare(this.First_distance, this.Temp2_2.item(1)) < 0))) {
          if (B(equals(this.IF, "0"))) {
            this.IF_T_F = "T";
          }
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "CS val"))) {
        yield* this.Set_bullet_val("3");
        yield* this.CS_val(this.Temp2_2.item(1), this.Temp2_2.item(2), this.Temp2_2.item(3));
        return;
      }
      if (B(equals(v_name, "Sound"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp2_2.item(1));
        }
        return;
      }
      if (B(equals(v_name, "Step"))) {
        yield* this.Set_bullet_val("1");
        yield* this.Step(this.Temp2_2.item(1), "5");
        return;
      }
      if (B(equals(v_name, "Roll step"))) {
        yield* this.Set_bullet_val("1");
        yield* this.Step(this.Temp2_2.item(1), "6");
        return;
      }
      if (B(equals(v_name, "Length"))) {
        yield* this.Set_bullet_val("8");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.CS_val(this.Temp2_2.item(1), "1", "C");
          if (B((compare(this.Temp2_2.item(2), this.Temp1_2.item(this.Temp2_2.item(1))) < 0))) {
            yield* this.Delete(this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6), this.Temp2_2.item(7), this.Temp2_2.item(8));
          }
        }
        return;
      }
      if (B(equals(v_name, "Damage"))) {
        yield* this.Set_bullet_val("9");
        this.Hit = "0";
        if (B((compare(this.Temp2_2.item(1), "1") < 0))) {
          yield* this.Damage(this.Temp2_2.item(1), this.Temp2_2.item(2), this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6), this.Temp2_2.item(7), this.Temp2_2.item(8), this.Temp2_2.item(9));
        } else {
          yield* this.Damage((N(this.Temp2_2.item(1)) * N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(23))))), this.Temp2_2.item(2), this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6), this.Temp2_2.item(7), this.Temp2_2.item(8), this.Temp2_2.item(9));
        }
        return;
      }
      if (B(equals(v_name, "Sword damage"))) {
        yield* this.Set_bullet_val("4");
        yield* this.Break_wall__b("", "", "", "", "", "");
        if (B(equals(this.Bullet_wall, "1"))) {
          G.Speed_x = (N(0) - N(G.Speed_x));
          G.Speed_y = (N(0) - N(G.Speed_y));
        }
        this.Hit = "0";
        this.e = G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)));
        yield* this.CS_val("3", G.CLOUD.item((N(this.e) + N(2))), "S");
        yield* this.CS_val("4", G.CLOUD.item((N(this.e) + N(3))), "S");
        yield* this.CS_val("5", G.CLOUD.item((N(this.e) + N(4))), "S");
        if (B((B(equals(G.Not_hit, "1")) || B((B(equals(G.Not_hit, "0")) && B((!B(equals(G.Team_ID, this.Bullet_team_ID))))))))) {
          if (B(equals(G.Not_hit, "1"))) {
            this.e = (N(this.Dummy_X) - N(this.Temp1_2.item(3)));
            this.f = (N(this.Dummy_Y) - N(this.Temp1_2.item(4)));
          } else {
            this.e = (N(G.X) - N(this.Temp1_2.item(3)));
            this.f = (N(G.Y) - N(this.Temp1_2.item(4)));
          }
          this.g = mathop("sqrt", (N((N(this.e) * N(this.e))) + N((N(this.f) * N(this.f)))));
          if (B((compare(this.g, this.Temp2_2.item(2)) < 0))) {
            if (B((compare(this.g, "30") < 0))) {
              this.Hit = "1";
            }
            this.g = (N(mathop("atan", (N(this.e) / N(this.f)))) + N((N((compare(this.f, "0") < 0)) * N(180))));
            if (B(equals(this.Hit, "0"))) {
              if (B((compare(mathop("abs", (N(mod((N((N(this.g) - N(this.Temp1_2.item(5)))) + N(180)), 360)) - N(180))), this.Temp2_2.item(3)) < 0))) {
                this.Hit = "1";
              }
            }
            if (B(equals(this.Hit, "1"))) {
              if (B((compare(this.Temp2_2.item(1), "1") < 0))) {
                this.Bullet_damage = N(this.Bullet_damage) + N(this.Temp2_2.item(1));
              } else {
                this.Bullet_damage = N(this.Bullet_damage) + N((N(this.Temp2_2.item(1)) * N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(23))))));
              }
              if (B(equals(G.Not_hit, "1"))) {
                G.Menu.replace(1, "5");
              } else {
                if (B(equals(G.Buff_effect.item(12), "0"))) {
                  this.Hit_ID = this.Temp1_2.item(1);
                  G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", this.g)) * N(this.Temp2_2.item(4))));
                  G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", this.g)) * N(this.Temp2_2.item(4))));
                }
              }
              yield* this.Delete("-", "-", "-", "-", "-", "-");
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Break wall"))) {
        yield* this.Set_bullet_val("6");
        yield* this.Break_wall__b(this.Temp2_2.item(1), this.Temp2_2.item(2), this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6));
        return;
      }
      if (B(equals(v_name, "Delete"))) {
        yield* this.Set_bullet_val("6");
        yield* this.Delete(this.Temp2_2.item(1), this.Temp2_2.item(2), this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6));
        return;
      }
      if (B((B(equals(v_name, "Stamp")) || B(equals(v_name, "Team stamp"))))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(v_name, "Team stamp"))) {
            if (B((compare(this.Temp1_2.item(3), "3200") < 0))) {
              this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item(8))) * N(2)));
            } else {
              this.setEffect("COLOR", (N(G.Team_color_2.item(G.TEAMMODE_2.item(9))) * N(2)));
            }
          }
          this.setEffect("GHOST", this.Temp2_2.item(3));
          yield* this.Stamp(this.IDX, this.IDY, (N(this.Temp2_2.item(2)) * N(G.Zoom_temp)), this.Temp2_2.item(1));
          this.setEffect("GHOST", 0);
        }
        this.setEffect("COLOR", 0);
        return;
      }
      if (B(equals(v_name, "Create"))) {
        yield* this.Set_bullet_val("7");
        if (B(equals(this.IF_ACT, "1"))) {
          this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) + N(this.Temp2_2.item(2))));
          yield* this.Create(this.Temp2_2.item(1), this.Temp2_2.item(3), this.Temp2_2.item(4), this.Temp2_2.item(5), this.Temp2_2.item(6), this.Temp2_2.item(7));
          this.Temp1_2.replace(5, (N(this.Temp1_2.item(5)) - N(this.Temp2_2.item(2))));
        }
        return;
      }
      if (B(equals(v_name, "Set length"))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          this.e = this.Temp1_2.item(3);
          this.f = this.Temp1_2.item(4);
          this.g = "-50";
          this.Bullet_wall = "0";
          while (!B((B((compare(this.Temp2_2.item(2), this.g) < 0)) || B(equals(this.Bullet_wall, "1"))))) {
            this.g = N(this.g) + N(50);
            yield* this.Bullet_wall_2((S(Math.round(N((N(this.e) / N(50))))) + S((S("/") + S(Math.round(N((N(this.f) / N(50)))))))), "1");
            if (B(equals(this.Bullet_wall, "0"))) {
              this.e = N(this.e) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(50)));
              this.f = N(this.f) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(50)));
            }
            if (!this.rt.warpActive) yield;
          }
          while (!B((B((compare(this.g, "1") < 0)) || B(equals(this.Bullet_wall, "0"))))) {
            this.e = N(this.e) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(-5)));
            this.f = N(this.f) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(-5)));
            this.g = N(this.g) + N(-5);
            yield* this.Bullet_wall_2((S(Math.round(N((N(this.e) / N(50))))) + S((S("/") + S(Math.round(N((N(this.f) / N(50)))))))), "0");
            if (!this.rt.warpActive) yield;
          }
          this.Temp1_2.replace(this.Temp2_2.item(1), this.g);
        }
        return;
      }
      if (B(equals(v_name, "Bush"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B((compare(mathop("sqrt", (N((N((N(this.Temp1_2.item(3)) - N(G.X))) * N((N(this.Temp1_2.item(3)) - N(G.X))))) + N((N((N(this.Temp1_2.item(4)) - N(G.Y))) * N((N(this.Temp1_2.item(4)) - N(G.Y))))))), this.Temp2_2.item(1)) < 0))) {
            G.Bush = "1";
            G.Hiding = "1";
          }
        }
        return;
      }
      if (B(equals(v_name, "Set position"))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.CS_val("3", (N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(2)))) + N((N(mathop("sin", this.Temp2_2.item(1))) * N(this.Temp2_2.item(2))))), "S");
          yield* this.CS_val("4", (N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(3)))) + N((N(mathop("cos", this.Temp2_2.item(1))) * N(this.Temp2_2.item(2))))), "S");
        }
        return;
      }
      if (B(equals(v_name, "Round slide"))) {
        yield* this.Set_bullet_val("3");
        if (B((compare(this.Temp1_2.item(this.Temp2_2.item(2)), "0") < 0))) {
          if (B(equals(this.IF, "0"))) {
            this.IF_T_F = "T";
          }
        } else {
          this.IF_T_F = "F";
          if (B(equals(this.IF_ACT, "1"))) {
            yield* this.Step(this.Temp1_2.item(this.Temp2_2.item(2)), this.Temp2_2.item(1));
            yield* this.CS_val(this.Temp2_2.item(2), (N(0) - N(this.Temp2_2.item(3))), "C");
          }
        }
        this.IF = "1";
        return;
      }
      if (B((B(equals(v_name, "Draw laser")) || B(equals(v_name, "Laser"))))) {
        if (B(equals(v_name, "Draw laser"))) {
          yield* this.Set_bullet_val("4");
        } else {
          yield* this.Set_bullet_val("6");
        }
        if (B(equals(this.IF_ACT, "1"))) {
          if (B((!B(equals(this.Temp2_2.item(1), "-"))))) {
            if (B(equals(this.Temp2_2.item(1), "Fire"))) {
              this.setPenColor("#ff0000");
              this.f = "1";
              const _cnt235 = Math.max(0, Math.floor(N(10)));
              for (let _rep235 = 0; _rep235 < _cnt235; _rep235++) {
                this.gotoXY(this.IDX, this.IDY);
                this.setPenSize((N((N(this.Temp2_2.item(3)) * N(this.f))) * N(G.Zoom_temp)));
                this.setPenParam(S("transparency"), 100);
                this.penDown();
                this.setPenParam(S("transparency"), this.Temp2_2.item(4));
                this.moveSteps((N(this.Temp2_2.item(2)) * N(G.Zoom_temp)));
                this.penUp();
                this.f = N(this.f) + N(-0.08);
                this.changePenParam(S("color"), 1.5);
                this.changePenParam(S("brightness"), 10);
                if (!this.rt.warpActive) yield;
              }
            } else {
              this.gotoXY(this.IDX, this.IDY);
              this.setPenColor(this.Temp2_2.item(1));
              this.setPenSize((N(this.Temp2_2.item(3)) * N(G.Zoom_temp)));
              this.setPenParam(S("transparency"), 100);
              this.penDown();
              if (B(equals(this.Temp2_2.item(4), "T"))) {
                if (B(equals(this.Bullet_team_ID, G.Team_ID))) {
                  this.setPenParam(S("transparency"), 50);
                } else {
                  if (B(Golden_Bot)) {
                    this.setPenParam(S("transparency"), 70);
                  }
                }
              } else {
                this.setPenParam(S("transparency"), this.Temp2_2.item(4));
              }
              this.moveSteps((N(this.Temp2_2.item(2)) * N(G.Zoom_temp)));
              this.penUp();
            }
          }
          if (B(equals(v_name, "Laser"))) {
            if (B((B(equals(this.Temp2_2.item(4), "0")) || B(equals(this.Temp2_2.item(5), "0"))))) {
              this.Hit = "0";
              if (B(equals(this.Temp2_2.item(5), "0"))) {
                this.f = (N((N(G.CLOUD.length) / N(G.Number_of_data))) + N(1));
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
                if (B((B(equals(G.Not_hit, "1")) || B((!B(equals(this.Bullet_team_ID, G.Team_ID))))))) {
                  yield* this.Laser_detect();
                }
              }
              if (B(equals(this.e, "-"))) {
                this.Hit = "1";
                if (B((!B(equals(this.Temp2_2.item(5), "0"))))) {
                  this.Hit_ID = this.Temp1_2.item(1);
                  if (B(equals(this.Temp2_2.item(6), "1"))) {
                    this.e = (N(this.Temp2_2.item(5)) * N(G.FPS_temp));
                  } else {
                    this.e = this.Temp2_2.item(5);
                  }
                  if (B((compare("1", this.Temp2_2.item(5)) < 0))) {
                    this.e = (N(this.e) * N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(23)))));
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
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(this.Hit, "1"))) {
            if (B((B((B((compare(G.X, "400") < 0)) || B(equals(G.Not_hit, "0")))) && B(equals(G.Buff_effect.item(12), "0"))))) {
              if (B((compare((N(random(1, 1000)) / N(10)), (N(this.Temp2_2.item(3)) + N(0.01))) < 0))) {
                yield* this.Put_buff(this.Temp2_2.item(1), this.Temp2_2.item(2));
              }
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Put buff+"))) {
        yield* this.Set_bullet_val("5");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B((B((B((compare(G.X, "400") < 0)) || B(equals(G.Not_hit, "0")))) && B(equals(G.Buff_effect.item(12), "0"))))) {
            if (B(equals(this.Temp2_2.item(4), "0"))) {
              if (B(equals(G.ID, this.Temp1_2.item(1)))) {
                if (B((compare((N(random(1, 1000)) / N(10)), (N(this.Temp2_2.item(3)) + N(0.01))) < 0))) {
                  yield* this.Put_buff(this.Temp2_2.item(1), this.Temp2_2.item(2));
                }
              }
            } else {
              if (B((B((compare(G.X, "400") < 0)) || B((B((B(equals(this.Temp2_2.item(5), "T")) && B(equals(G.Team_ID, this.Bullet_team_ID)))) || B((B(equals(this.Temp2_2.item(5), "E")) && B((!B(equals(G.Team_ID, this.Bullet_team_ID))))))))))) {
                yield* this.Distance_to_bullet__e();
                if (B((compare(this.e, this.Temp2_2.item(4)) < 0))) {
                  if (B((compare((N(random(1, 1000)) / N(10)), (N(this.Temp2_2.item(3)) + N(0.01))) < 0))) {
                    yield* this.Put_buff(this.Temp2_2.item(1), this.Temp2_2.item(2));
                  }
                }
              }
            }
          }
        }
        return;
      }
      if (B(equals(v_name, "Guard"))) {
        yield* this.Set_bullet_val("8");
        this.Hit = "0";
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(this.Temp2_2.item(4), "1"))) {
            G.Guard.replace((N(this.Temp1_2.item(10)) + N(2)), "A");
          }
          yield* this.CS_val(this.Temp2_2.item(5), "-10", "C");
          if (B((compare(this.Temp1_2.item(this.Temp2_2.item(5)), "0") < 0))) {
            yield* this.CS_val(this.Temp2_2.item(5), "0", "S");
          }
          if (B(equals(random(1, 60), "1"))) {
            if (B(G.Bullet_wall.contains((S((N(this.Temp1_2.item(3)) / N(50))) + S((S("/") + S((N(this.Temp1_2.item(4)) / N(50))))))))) {
              G.Guard.replace((N(this.Temp1_2.item(10)) + N(1)), "");
              if (B((B(equals(this.Temp2_2.item(4), "0")) || B(equals(this.Temp2_2.item(4), "1"))))) {
                yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "ガード破壊");
                yield* this.Delete("ガード破壊", "-", "-", "-", "-", "-");
              } else {
                yield* this.Delete(this.Temp2_2.item(4), "-", "-", "-", "-", "-");
              }
            }
          }
          this.e = (N(this.Temp1_2.item(10)) + N(3));
          if (B((compare("0", G.Guard.item(this.e)) < 0))) {
            this.Hit = "1";
            if (B((compare(G.Guard.item(this.e), "50") < 0))) {
              yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "ガード（小）");
            } else {
              yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "ガード（大）");
            }
            yield* this.CS_val(this.Temp2_2.item(5), "50", "S");
            yield* this.CS_val(this.Temp2_2.item(2), G.Guard.item(this.e), "M");
            G.Guard.replace(this.e, "0");
          }
          yield* this.CS_val(this.Temp2_2.item(2), this.Temp2_2.item(3), "C");
          if (B((compare(this.Temp2_2.item(1), this.Temp1_2.item(this.Temp2_2.item(2))) < 0))) {
            G.Guard.replace((N(this.Temp1_2.item(10)) + N(1)), "");
            if (B((B(equals(this.Temp2_2.item(4), "0")) || B(equals(this.Temp2_2.item(4), "1"))))) {
              yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "ガード破壊");
              yield* this.Delete("ガード破壊", "-", "-", "-", "-", "-");
            } else {
              yield* this.Delete(this.Temp2_2.item(4), "-", "-", "-", "-", "-");
            }
          }
          if (B(equals(G.X_Y, G.Guard.item((N(this.Temp1_2.item(10)) + N(1)))))) {
            if (B((!B(equals(G.Team_ID, this.Bullet_team_ID))))) {
              if (B((compare("400", G.X) < 0))) {
                G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", this.Temp1_2.item(5))) * N((N(this.Temp2_2.item(7)) * N(G.FPS_temp)))));
                G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", this.Temp1_2.item(5))) * N((N(this.Temp2_2.item(7)) * N(G.FPS_temp)))));
              }
            }
          }
          if (B(equals(this.Temp2_2.item(6), "-"))) {
            this.e = "";
          } else {
            this.e = this.Temp2_2.item(6);
          }
          if (B((B(equals(this.Temp2_2.item(8), "S")) && B((!B(equals(G.Team_ID, this.Bullet_team_ID))))))) {
            this.setEffect("GHOST", 100);
          } else {
            this.setEffect("COLOR", this.Temp2_2.item(8));
            this.setEffect("BRIGHTNESS", this.Temp1_2.item(this.Temp2_2.item(5)));
            this.setEffect("GHOST", (N(70) / N((N(this.Temp2_2.item(1)) / N(this.Temp1_2.item(this.Temp2_2.item(2)))))));
          }
          yield* this.Stamp(this.IDX, this.IDY, (N(100) * N(G.Zoom_temp)), (S(this.e) + S(this.Temp1_2.item(2))));
          this.setEffect("COLOR", 0);
          this.setEffect("BRIGHTNESS", 0);
          this.setEffect("GHOST", 0);
        }
        return;
      }
      if (B(equals(v_name, "Screen stamp"))) {
        yield* this.Set_bullet_val("3");
        if (B(equals(this.IF_ACT, "1"))) {
          this.Screen_stamp.add(this.Temp2_2.item(1));
          this.Screen_stamp.add(this.Temp1_2.item(3));
          this.Screen_stamp.add(this.Temp1_2.item(4));
          this.Screen_stamp.add(this.Temp1_2.item(5));
          this.Screen_stamp.add(this.Temp2_2.item(2));
          this.Screen_stamp.add(this.Temp2_2.item(3));
        }
        return;
      }
      if (B(equals(v_name, "Mine stamp"))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B((B(equals(this.Bullet_team_ID, G.Team_ID)) || B(Golden_Bot)))) {
            if (B(Golden_Bot)) {
              this.setEffect("GHOST", 70);
            } else {
              this.setEffect("GHOST", 50);
            }
            yield* this.Stamp(this.IDX, this.IDY, (N(this.Temp2_2.item(2)) * N(G.Zoom_temp)), this.Temp2_2.item(1));
            this.setEffect("GHOST", 0);
          }
        }
        return;
      }
      if (B(equals(v_name, "Color"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          this.setEffect("COLOR", this.Temp2_2.item(1));
        }
        return;
      }
      if (B((B(equals(v_name, "Homing")) || B((B(equals(v_name, "Team homing")) || B(equals(v_name, "Roll homing"))))))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B((B(equals(this.Temp1_2.item(2), "Money")) || B((B(equals(this.Temp1_2.item(2), "Tektite")) || B((B(equals(this.Temp1_2.item(2), "Present")) || B(equals(this.Temp1_2.item(2), "エネルギーボール"))))))))) {
            this.e = (N(mathop("atan", (N((N(G.X) - N(this.Temp1_2.item(3)))) / N((N(G.Y) - N(this.Temp1_2.item(4))))))) + N((N((compare(G.Y, this.Temp1_2.item(4)) < 0)) * N(180))));
          } else {
            if (B(equals(this.Temp1_2.item(2), "シェアバリア"))) {
              this.First_number = this.Temp1_2.item(1);
            } else {
              if (B(equals(v_name, "Team homing"))) {
                yield* this.Search_first__b("T", "-1");
              } else {
                yield* this.Search_first__b("E", "-1");
              }
            }
            yield* this.Direction_to_bullet__e__f();
          }
          if (B(equals(v_name, "Roll homing"))) {
            this.g = "6";
          } else {
            this.g = "5";
          }
          this.f = (N(mod((N((N(this.e) - N(this.Temp1_2.item(this.g)))) + N(180)), 360)) - N(180));
          if (B((compare(mathop("abs", this.f), (N(this.Temp2_2.item(2)) * N(G.FPS_temp))) < 0))) {
            yield* this.CS_val(this.g, this.e, "S");
          } else {
            if (B((compare("0", this.f) < 0))) {
              yield* this.CS_val(this.g, this.Temp2_2.item(2), "C");
            } else {
              yield* this.CS_val(this.g, (N(0) - N(this.Temp2_2.item(2))), "C");
            }
          }
          yield* this.Step(this.Temp2_2.item(1), this.g);
        }
        return;
      }
      if (B(equals(v_name, "Hit IF"))) {
        if (B(equals(this.Hit, "1"))) {
          if (B(equals(this.IF, "0"))) {
            this.IF_T_F = "T";
          }
        } else {
          this.IF_T_F = "F";
        }
        this.IF = "1";
        return;
      }
      if (B(equals(v_name, "Search first"))) {
        yield* this.Set_bullet_val("2");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b(this.Temp2_2.item(1), this.Temp2_2.item(2));
        }
        return;
      }
      if (B(equals(v_name, "Skill point"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          if (B(equals(this.Temp1_2.item(1), G.ID))) {
            G.Skill_point = N(G.Skill_point) + N(this.Temp2_2.item(1));
          }
        }
        return;
      }
      if (B(equals(v_name, "Shield"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b("T", "-1");
          if (B(equals(this.Temp1_2.item(1), G.ID))) {
            G.Shield = N(G.Shield) + N(this.Temp2_2.item(1));
          }
        }
        return;
      }
      if (B(equals(v_name, "Auto heal"))) {
        yield* this.Set_bullet_val("1");
        if (B(equals(this.IF_ACT, "1"))) {
          yield* this.Search_first__b("T", "-1");
          if (B(equals(this.Temp1_2.item(1), G.ID))) {
            this.e = this.Temp2_2.item(1);
            if (B((compare("0", G.Health_timer) < 0))) {
              G.Health_timer = N(G.Health_timer) + N(this.e);
              this.e = N(this.e) + N(G.Health_timer);
              if (B((compare(G.Health_timer, "0") < 0))) {
                G.Health_timer = "0";
              }
            }
            if (B((compare(this.e, "0") < 0))) {
              G.Health_timer = N(G.Health_timer) + N((N(this.e) * N(0.15)));
            }
          }
        }
        return;
      }
      if (B(S(v_name).toLowerCase().includes(S("About").toLowerCase()))) {
        if (B(equals(v_name, "About damage val"))) {
          this.setEffect("COLOR", this.Temp1_2.item(10));
          this.gotoXY(this.IDX, this.IDY);
          yield* this.Draw_text(this.Temp1_2.item(6), (N(this.Temp1_2.item(7)) * N(G.Zoom_temp)), "C", this.x);
          this.rotationStyle = "all around";
          this.setEffect("COLOR", 0);
          return;
        }
        if (B(equals(v_name, "About drop item"))) {
          this.pointInDirection(90);
          yield* this.Stamp(this.IDX, this.IDY, (N((N(90) + N((N(mathop("sin", (N(this.Temp1_2.item(9)) * N(5)))) * N(7))))) * N(G.Zoom_temp)), (S("@") + S(G.Weapon_name.item(this.Temp1_2.item(7)))));
          this.e = mathop("sqrt", (N((N((N(G.X) - N(this.Temp1_2.item(3)))) * N((N(G.X) - N(this.Temp1_2.item(3)))))) + N((N((N(G.Y) - N(this.Temp1_2.item(4)))) * N((N(G.Y) - N(this.Temp1_2.item(4))))))));
          if (B((compare(this.e, "35") < 0))) {
            if (B(equals(G.Menu.item(116), "-"))) {
              G.Menu.replace(116, this.a);
              this.changeYBy((N(25) * N(G.Zoom_temp)));
              this.setEffect("BRIGHTNESS", 100);
              yield* this.Draw_text("R key", (N(65) * N(G.Zoom_temp)), "C", this.x);
              this.setEffect("BRIGHTNESS", 0);
              this.rotationStyle = "all around";
            }
          }
          return;
        }
        if (B((B(equals(v_name, "About money")) || B((B(equals(v_name, "About tektite")) || B(equals(v_name, "About present"))))))) {
          if (B(equals(this.IF_ACT, "1"))) {
            this.e = mathop("sqrt", (N((N((N(G.X) - N(this.Temp1_2.item(3)))) * N((N(G.X) - N(this.Temp1_2.item(3)))))) + N((N((N(G.Y) - N(this.Temp1_2.item(4)))) * N((N(G.Y) - N(this.Temp1_2.item(4))))))));
            if (B((compare(this.e, "25") < 0))) {
              if (B(equals(v_name, "About money"))) {
                this.rt.soundPlay("65f288cceaea2acbefc24b6fcf26328c.wav");
                G.Money = N(G.Money) + N(1);
              } else {
                if (B(equals(v_name, "About tektite"))) {
                  this.rt.soundPlay("dbd2ab018683b851fca684d1b1300b08.wav");
                  G.Tektite = N(G.Tektite) + N(1);
                } else {
                  this.rt.soundPlay("bd0b008d0333fa780e214df904586806.wav");
                  if (B(equals(this.Temp1_2.item(1), "0000"))) {
                    this.f = random(1, 10);
                  } else {
                    this.f = random(1, 9);
                  }
                  if (B(equals(this.f, "10"))) {
                    yield* this.Create("サンタ", "0", "0", "0", "0", "0");
                  } else {
                    yield* this.Put_buff((S("クリスマス") + S(this.f)), "450");
                  }
                }
              }
              yield* this.Delete("-", "-", "-", "-", "-", "-");
            }
            return;
          }
        }
        if (B(equals(v_name, "About shield cannon"))) {
          yield* this.Step("8", "5");
          yield* this.Damage("50", "35", "0", "爆発", "10", "8", "5", "0", "0");
          yield* this.CS_val("6", "10", "C");
          if (B((compare("120", this.Temp1_2.item(6)) < 0))) {
            yield* this.CS_val("6", "0", "S");
          }
          this.e = this.IDX;
          this.f = this.IDY;
          this.g = (N(this.Temp1_2.item(6)) + N(180));
          this.k = "0";
          const _cnt236 = Math.max(0, Math.floor(N(3)));
          for (let _rep236 = 0; _rep236 < _cnt236; _rep236++) {
            this.k = N(this.k) + N(1);
            this.h = this.e;
            this.i = this.f;
            this.setPenColor("#ff0000");
            this.setPenSize((N(9) * N(G.Zoom_temp)));
            const _cnt237 = Math.max(0, Math.floor(N(10)));
            for (let _rep237 = 0; _rep237 < _cnt237; _rep237++) {
              this.j = (N((N(mathop("sin", this.g)) * N(18))) * N(G.Zoom_temp));
              this.gotoXY((N(this.h) + N((N(mathop("sin", (N(this.Temp1_2.item(5)) + N(90)))) * N(this.j)))), (N(this.i) + N((N(mathop("cos", (N(this.Temp1_2.item(5)) + N(90)))) * N(this.j)))));
              this.penDown();
              this.changePenParam(S("color"), 1);
              this.changePenParam(S("transparency"), 10);
              this.setPenParam(S("brightness"), (N(70) + N((N(mathop("cos", this.g)) * N(30)))));
              this.changePenSize((N(-0.8) * N(G.Zoom_temp)));
              this.g = N(this.g) + N(-12);
              this.h = N(this.h) + N((N(mathop("sin", this.Temp1_2.item(5))) * N(-6)));
              this.i = N(this.i) + N((N(mathop("cos", this.Temp1_2.item(5))) * N(-6)));
              if (!this.rt.warpActive) yield;
            }
            this.penUp();
            if (B((B((B(equals(this.k, "1")) && B((compare("-0.3", mathop("cos", (N(this.Temp1_2.item(6)) + N(60)))) < 0)))) || B((B(equals(this.k, "2")) && B((compare(mathop("cos", (N(this.Temp1_2.item(6)) + N(60))), "-0.3") < 0))))))) {
              yield* this.Stamp(this.e, this.f, size, "シールドキャノン見た目");
            }
            if (!this.rt.warpActive) yield;
          }
        }
        if (B(equals(v_name, "About JJ-100"))) {
          this.setPenColor("#00ffb6");
          const _cnt238 = Math.max(0, Math.floor(N(random(5, 10))));
          for (let _rep238 = 0; _rep238 < _cnt238; _rep238++) {
            this.gotoXY(this.IDX, this.IDY);
            this.setPenSize((N(random(5, 10)) * N(G.Zoom_temp)));
            this.setPenParam(S("transparency"), 100);
            this.penDown();
            this.setPenParam(S("transparency"), 70);
            this.g = random(0, 360);
            while (!B((compare((N(125) * N(G.Zoom_temp)), mathop("sqrt", (N((N((N(this.x) - N(this.IDX))) * N((N(this.x) - N(this.IDX))))) + N((N((N(this.y) - N(this.IDY))) * N((N(this.y) - N(this.IDY)))))))) < 0))) {
              this.f = random(-60, 60);
              this.pointInDirection((N(this.g) + N(this.f)));
              this.moveSteps((N(random(5, 20)) * N(G.Zoom_temp)));
              if (!this.rt.warpActive) yield;
            }
            this.penUp();
            if (!this.rt.warpActive) yield;
          }
          return;
        }
        if (B(equals(v_name, "About Chat"))) {
          this.gotoXY(this.IDX, this.IDY);
          this.setPenColor("#ffffff");
          this.setPenSize((N(18) * N(G.Zoom_temp)));
          this.setPenParam(S("transparency"), 100);
          this.changeXBy((N(-36) * N(G.Zoom_temp)));
          this.penDown();
          this.e = (N(mathop("abs", mathop("cos", this.Temp1_2.item(7)))) * N(100));
          this.setPenParam(S("transparency"), this.e);
          this.changeXBy((N(72) * N(G.Zoom_temp)));
          this.penUp();
          this.changeXBy((N(-36) * N(G.Zoom_temp)));
          this.setEffect("GHOST", this.e);
          if (B(equals(G.Language, "1"))) {
            yield* this.Stamp(this.x, this.y, (N(90) * N(G.Zoom_temp)), (S("Chat ") + S(this.Chat_2.item(this.Temp1_2.item(6)))));
          } else {
            this.setEffect("BRIGHTNESS", -100);
            yield* this.Draw_text(this.Chat_2.item((N(this.Temp1_2.item(6)) + N(100))), (N(this.Temp1_2.item(10)) * N(G.Zoom_temp)), "C", this.x);
            this.setEffect("BRIGHTNESS", 0);
          }
          this.setEffect("GHOST", 0);
          if (B((B((compare(this.Temp1_2.item(7), "89") < 0)) || B((B((!B((compare(this.Temp1_2.item(7), "89") < 0)))) && B((compare("89", this.Temp1_2.item(8)) < 0))))))) {
            yield* this.CS_val("7", "6", "C");
            yield* this.CS_val("9", (N(mathop("abs", mathop("cos", this.Temp1_2.item(7)))) * N(2)), "C");
          } else {
            yield* this.CS_val("8", "1", "C");
          }
          if (B(equals(G.ID, this.Temp1_2.item(1)))) {
            this.IDX = G.X;
            this.IDY = G.Y;
          } else {
            this.IDX = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(2)));
            this.IDY = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Temp1_2.item(1)))) + N(3)));
          }
          yield* this.CS_val("3", this.IDX, "S");
          yield* this.CS_val("4", (N(this.IDY) + N(this.Temp1_2.item(9))), "S");
          if (B((compare("180", this.Temp1_2.item(7)) < 0))) {
            yield* this.Delete("-", "-", "-", "-", "-", "-");
          }
        }
        return;
      }
  }

  // procedure: "Get mission point %s %s"
  *Get_mission_point(mission_name: any, point: any): ScriptGen {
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

  // procedure: "Shot create %s %s %s"
  *Shot_create(weapon: any, create_type: any, direction: any): ScriptGen {
      if (B(S(create_type).toLowerCase().includes(S("魔法").toLowerCase()))) {
        this.Temp1 = (N((S(letterOf(create_type, (N(S(create_type).length) - N(2)))) + S((S(letterOf(create_type, (N(S(create_type).length) - N(1)))) + S(letterOf(create_type, S(create_type).length)))))) - N(100));
        if (B(equals(G.ID, this.Pickupped.item(1)))) {
          this.Temp2 = G.Health;
        } else {
          this.Temp2 = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(20)));
        }
        if (B((compare(this.Temp1, this.Temp2) < 0))) {
          if (B(equals(G.ID, this.Pickupped.item(1)))) {
            G.Health = N(G.Health) + N((N(0) - N(this.Temp1)));
            if (B((compare(G.Health, "1") < 0))) {
              G.Health = "1";
            }
            if (B(S(create_type).toLowerCase().includes(S("呪い").toLowerCase()))) {
              if (B(equals(weapon, "JJ-100"))) {
                yield* this.Put_buff("リジェネカース", "150");
              }
            }
          }
          if (B(S(create_type).toLowerCase().includes(S("中央").toLowerCase()))) {
            yield* this.Fire(this.Pickupped.item(1), weapon, this.Pickupped.item(3), this.Pickupped.item(4), direction, "0", "0", "0", "0", "0");
          }
          if (B((B(S(create_type).toLowerCase().includes(S("普通").toLowerCase())) || B(S(create_type).toLowerCase().includes(S("回転").toLowerCase()))))) {
            yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), direction, (N(direction) * N(S(create_type).toLowerCase().includes(S("回転").toLowerCase()))), "0", "0", "0", "0");
          }
          if (B(S(create_type).toLowerCase().includes(S("背面").toLowerCase()))) {
            const _cnt239 = Math.max(0, Math.floor(N(2)));
            for (let _rep239 = 0; _rep239 < _cnt239; _rep239++) {
              yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(-50))) + N(random((N(mathop("abs", mathop("cos", this.Pickupped.item(5)))) * N(20)), (N(mathop("abs", mathop("cos", this.Pickupped.item(5)))) * N(-20))))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(-50))) + N(random((N(mathop("abs", mathop("sin", this.Pickupped.item(5)))) * N(20)), (N(mathop("abs", mathop("sin", this.Pickupped.item(5)))) * N(-20))))))), direction, "0", "0", "0", "0", "0");
              if (!this.rt.warpActive) yield;
            }
          }
        }
        return;
      }
      if (B((B(S(create_type).toLowerCase().includes(S("中央").toLowerCase())) || B(S(create_type).toLowerCase().includes(S("設置").toLowerCase()))))) {
        G.Bullet_and_effect.add(this.Pickupped.item(1));
        G.Bullet_and_effect.add(weapon);
        if (B(S(create_type).toLowerCase().includes(S("方眼").toLowerCase()))) {
          this.Temp2 = Math.round(N((N(this.Pickupped.item(3)) / N(50))));
          this.Temp3 = Math.round(N((N(this.Pickupped.item(4)) / N(50))));
          G.Bullet_and_effect.add((N(this.Temp2) * N(50)));
          G.Bullet_and_effect.add((N(this.Temp3) * N(50)));
        } else {
          G.Bullet_and_effect.add(this.Pickupped.item(3));
          G.Bullet_and_effect.add(this.Pickupped.item(4));
        }
        if (B(S(create_type).toLowerCase().includes(S("設置").toLowerCase()))) {
          G.Bullet_and_effect.add("90");
        } else {
          G.Bullet_and_effect.add(direction);
        }
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        if (B(S(create_type).toLowerCase().includes(S("ガード").toLowerCase()))) {
          this.Temp1 = "A";
          yield* this.Create_guard((S(this.Temp2) + S((S("/") + S(this.Temp3)))));
        } else {
          G.Bullet_and_effect.add("0");
        }
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("呪い").toLowerCase()))) {
        if (B(equals(G.ID, this.Pickupped.item(1)))) {
          if (B(equals(weapon, "US-144"))) {
            yield* this.Put_buff("疲労", "90");
          }
          if (B(equals(weapon, "TM-016"))) {
            yield* this.Put_buff("呪詛", "150");
          }
        }
      }
      if (B((B(S(create_type).toLowerCase().includes(S("普通").toLowerCase())) || B((B(S(create_type).toLowerCase().includes(S("反動").toLowerCase())) || B((B(S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase())) || B(equals(create_type, "シールドキャノン"))))))))) {
        if (B(equals(this.Pickupped.item(1), G.ID))) {
          if (B(S(create_type).toLowerCase().includes(S("反動").toLowerCase()))) {
            if (B(S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
              this.Temp1 = (N((N((S(letterOf(create_type, 8)) + S(letterOf(create_type, 9)))) - N(50))) * N(-1));
            } else {
              this.Temp1 = (N((N((S(letterOf(create_type, 5)) + S(letterOf(create_type, 6)))) - N(50))) * N(-1));
            }
            if (B(S(create_type).toLowerCase().includes(S("戦車").toLowerCase()))) {
              this.Temp1 = (N(mathop("cos", (N(direction) - N(G.Motion.item(9))))) * N(this.Temp1));
              G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", G.Motion.item(9))) * N(this.Temp1)));
              G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", G.Motion.item(9))) * N(this.Temp1)));
            } else {
              G.Speed_x = N(G.Speed_x) + N((N(mathop("sin", direction)) * N(this.Temp1)));
              G.Speed_y = N(G.Speed_y) + N((N(mathop("cos", direction)) * N(this.Temp1)));
            }
          }
        }
        G.Bullet_and_effect.add(this.Pickupped.item(1));
        G.Bullet_and_effect.add(weapon);
        if (B(S(create_type).toLowerCase().includes(S("ランチャー").toLowerCase()))) {
          G.Bullet_and_effect.add((N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(50))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(15)))))));
          G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(50))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(15)))))));
        } else {
          if (B(equals(create_type, "シールドキャノン"))) {
            G.Bullet_and_effect.add((N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(60))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))));
            G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(60))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))));
          } else {
            if (B(S(create_type).toLowerCase().includes(S("近接").toLowerCase()))) {
              G.Bullet_and_effect.add(this.Pickupped.item(3));
              G.Bullet_and_effect.add(this.Pickupped.item(4));
            } else {
              G.Bullet_and_effect.add((N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))));
              G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))));
            }
          }
        }
        G.Bullet_and_effect.add(direction);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        if (B(equals(create_type, "シールドキャノン"))) {
          if (B(equals(G.Lag_cutter, "0"))) {
            const _cnt240 = Math.max(0, Math.floor(N(8)));
            for (let _rep240 = 0; _rep240 < _cnt240; _rep240++) {
              yield* this.Fire(this.Pickupped.item(1), "煙", (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(30))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(30))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))), (N(direction) + N(random(160, 200))), (N(random(120, 150)) / N(10)), "0", "0", "0", "0");
              if (!this.rt.warpActive) yield;
            }
          }
        }
        if (B(equals(create_type, "煙ランチャー"))) {
          if (B(equals(G.Lag_cutter, "0"))) {
            const _cnt241 = Math.max(0, Math.floor(N(5)));
            for (let _rep241 = 0; _rep241 < _cnt241; _rep241++) {
              yield* this.Fire(this.Pickupped.item(1), "煙", (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(30))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(15)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(30))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(15)))))), (N(direction) + N(random(160, 200))), (N(random(110, 140)) / N(10)), "0", "0", "0", "0");
              if (!this.rt.warpActive) yield;
            }
          }
        }
        return;
      }
      if (B((B(S(create_type).toLowerCase().includes(S("二丁拳銃").toLowerCase())) || B(S(create_type).toLowerCase().includes(S("二種拳銃").toLowerCase()))))) {
        if (B(equals(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(25))), "1"))) {
          this.Temp1 = "3";
        } else {
          this.Temp1 = "10";
        }
        if (B(S(create_type).toLowerCase().includes(S("拡散").toLowerCase()))) {
          this.Temp2 = (N((S(letterOf(create_type, 7)) + S(letterOf(create_type, 8)))) - N(10));
        } else {
          this.Temp2 = "1";
        }
        const _cnt242 = Math.max(0, Math.floor(N(this.Temp2)));
        for (let _rep242 = 0; _rep242 < _cnt242; _rep242++) {
          G.Bullet_and_effect.add(this.Pickupped.item(1));
          if (B(S(create_type).toLowerCase().includes(S("二種拳銃").toLowerCase()))) {
            if (B(equals(G.Charge, "01"))) {
              G.Bullet_and_effect.add((S(weapon) + S("1")));
            } else {
              G.Bullet_and_effect.add((S(weapon) + S("2")));
            }
          } else {
            G.Bullet_and_effect.add(weapon);
          }
          if (B(equals(G.Charge, "01"))) {
            G.Bullet_and_effect.add((N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(50))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(this.Temp1)))))));
            G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(50))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(this.Temp1)))))));
          } else {
            G.Bullet_and_effect.add((N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(50))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) - N(90)))) * N(this.Temp1)))))));
            G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(50))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) - N(90)))) * N(this.Temp1)))))));
          }
          if (B(equals(this.Temp2, "1"))) {
            G.Bullet_and_effect.add(direction);
          } else {
            G.Bullet_and_effect.add((N(this.Pickupped.item(5)) + N(random((N(0) - N(this.e)), this.e))));
          }
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(equals(create_type, "Chat"))) {
        yield* this.Make_sound(this.Pickupped.item(3), this.Pickupped.item(4), "Pop");
        if (B(equals(G.ID, this.Pickupped.item(1)))) {
          if (B(equals(letterOf(this.c, 1), "3"))) {
            G.Menu.replace(64, letterOf(this.c, 2));
          }
        }
        G.Bullet_and_effect.add(this.Pickupped.item(1));
        G.Bullet_and_effect.add(weapon);
        G.Bullet_and_effect.add(this.Pickupped.item(3));
        G.Bullet_and_effect.add((N(this.Pickupped.item(4)) + N(35)));
        G.Bullet_and_effect.add("90");
        G.Bullet_and_effect.add(this.c);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        if (B((B(equals(G.Character_name, "Cat Bot")) && B(equals(G.Scoping, "1"))))) {
          G.Bullet_and_effect.add("45");
        } else {
          G.Bullet_and_effect.add("35");
        }
        if (B(equals(G.Language, "1"))) {
          G.Bullet_and_effect.add("0");
        } else {
          this.Temp1 = this.Chat_2.item((N(this.c) + N(100)));
          this.Temp2 = "0";
          this.Temp3 = "-2";
          const _cnt243 = Math.max(0, Math.floor(N(S(this.Temp1).length)));
          for (let _rep243 = 0; _rep243 < _cnt243; _rep243++) {
            this.Temp2 = N(this.Temp2) + N(1);
            this.switchCostume((S("Font ") + S(letterOf(this.Temp1, this.Temp2))));
            this.Temp3 = N(this.Temp3) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
            if (!this.rt.warpActive) yield;
          }
          this.Temp1 = (N(100) * N((N(72) / N(this.Temp3))));
          if (B((compare("75", this.Temp1) < 0))) {
            this.Temp1 = "75";
          }
          G.Bullet_and_effect.add(this.Temp1);
        }
      }
      if (B(equals(create_type, "戦車重機関銃"))) {
        yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(10))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(-2)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(10))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(-2)))))), direction, "0", "0", "0", "0", "0");
        return;
      }
      if (B(equals(create_type, "戦車発火弾"))) {
        this.Temp1 = "15";
        this.Temp2 = "戦車発煙弾";
        const _cnt244 = Math.max(0, Math.floor(N(2)));
        for (let _rep244 = 0; _rep244 < _cnt244; _rep244++) {
          yield* this.Fire(this.Pickupped.item(1), this.Temp2, (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(15))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(12)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(15))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(12)))))), (N(direction) + N(this.Temp1)), "0", "0", "0", "0", "0");
          yield* this.Fire(this.Pickupped.item(1), this.Temp2, (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(15))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(-12)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(15))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(-12)))))), (N(direction) - N(this.Temp1)), "0", "0", "0", "0", "0");
          this.Temp1 = "20";
          this.Temp2 = "戦車火炎弾";
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("番設定").toLowerCase()))) {
        G.Bullet_and_effect.add(this.Pickupped.item(1));
        G.Bullet_and_effect.add(weapon);
        G.Bullet_and_effect.add(this.Pickupped.item(3));
        G.Bullet_and_effect.add(this.Pickupped.item(4));
        G.Bullet_and_effect.add(direction);
        const _cnt245 = Math.max(0, Math.floor(N((N(letterOf(create_type, 1)) - N(6)))));
        for (let _rep245 = 0; _rep245 < _cnt245; _rep245++) {
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Bullet_and_effect.add((N((S(letterOf(create_type, 5)) + S((S(letterOf(create_type, 6)) + S(letterOf(create_type, 7)))))) - N(500)));
        const _cnt246 = Math.max(0, Math.floor(N((N(10) - N(letterOf(create_type, 1))))));
        for (let _rep246 = 0; _rep246 < _cnt246; _rep246++) {
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("左右").toLowerCase()))) {
        yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(40)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(40)))), direction, "0", "0", "0", "0", "0");
        yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", (N(this.Pickupped.item(5)) - N(90)))) * N(40)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", (N(this.Pickupped.item(5)) - N(90)))) * N(40)))), direction, "0", "0", "0", "0", "0");
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("ショット").toLowerCase()))) {
        const _cnt247 = Math.max(0, Math.floor(N((N((S(letterOf(create_type, 5)) + S(letterOf(create_type, 6)))) - N(10)))));
        for (let _rep247 = 0; _rep247 < _cnt247; _rep247++) {
          yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(5)) + N(random((N(0) - N(this.e)), this.e))), "0", "0", "0", "0", "0");
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(equals(create_type, "1マスガード"))) {
        this.Temp1 = (N(Math.round(N((N(this.Pickupped.item(5)) / N(45))))) * N(45));
        G.Bullet_and_effect.add(this.Pickupped.item(1));
        G.Bullet_and_effect.add((S("C") + S(weapon)));
        G.Bullet_and_effect.add((N(Math.round(N((N((N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Temp1)) * N(50))))) / N(50))))) * N(50)));
        G.Bullet_and_effect.add((N(Math.round(N((N((N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Temp1)) * N(50))))) / N(50))))) * N(50)));
        G.Bullet_and_effect.add(this.Temp1);
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        G.Bullet_and_effect.add("0");
        yield* this.Create_guard((S(Math.round(N((N(G.Bullet_and_effect.item((N(G.Bullet_and_effect.length) - N(6)))) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Bullet_and_effect.item((N(G.Bullet_and_effect.length) - N(5)))) / N(50)))))))));
        return;
      }
      if (B((B(equals(create_type, "3マスガード")) || B(equals(create_type, "半円ガード"))))) {
        this.Temp1 = (N(Math.round(N((N(this.Pickupped.item(5)) / N(90))))) * N(90));
        this.Temp2 = (N(Math.round(N((N((N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Temp1)) * N(50))))) / N(50))))) * N(50));
        this.Temp3 = (N(Math.round(N((N((N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Temp1)) * N(50))))) / N(50))))) * N(50));
        this.Temp4 = "-50";
        this.Temp5 = this.Temp1;
        if (B(equals(create_type, "半円ガード"))) {
          this.Temp1 = N(this.Temp1) + N(-90);
        }
        const _cnt248 = Math.max(0, Math.floor(N(3)));
        for (let _rep248 = 0; _rep248 < _cnt248; _rep248++) {
          if (B(equals(create_type, "半円ガード"))) {
            this.Temp1 = N(this.Temp1) + N(45);
          }
          G.Bullet_and_effect.add(this.Pickupped.item(1));
          if (B(equals(this.Temp4, "0"))) {
            G.Bullet_and_effect.add((S("C") + S(weapon)));
          } else {
            G.Bullet_and_effect.add((S("S") + S(weapon)));
          }
          G.Bullet_and_effect.add((N(this.Temp2) + N((N(mathop("sin", (N(this.Temp5) + N(90)))) * N(this.Temp4)))));
          G.Bullet_and_effect.add((N(this.Temp3) + N((N(mathop("cos", (N(this.Temp5) + N(90)))) * N(this.Temp4)))));
          G.Bullet_and_effect.add(this.Temp1);
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          G.Bullet_and_effect.add("0");
          if (B(equals(create_type, "半円ガード"))) {
            if (B(equals(this.Temp4, "0"))) {
              G.Bullet_and_effect.add("0");
            } else {
              G.Bullet_and_effect.add((N(1) + N((compare("0", this.Temp4) < 0))));
            }
          } else {
            G.Bullet_and_effect.add("0");
          }
          yield* this.Create_guard((S(Math.round(N((N(G.Bullet_and_effect.item((N(G.Bullet_and_effect.length) - N(6)))) / N(50))))) + S((S("/") + S(Math.round(N((N(G.Bullet_and_effect.item((N(G.Bullet_and_effect.length) - N(5)))) / N(50)))))))));
          this.Temp4 = N(this.Temp4) + N(50);
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(equals(create_type, "ばらまき"))) {
        this.Temp1 = direction;
        const _cnt249 = Math.max(0, Math.floor(N(5)));
        for (let _rep249 = 0; _rep249 < _cnt249; _rep249++) {
          yield* this.Fire(this.Pickupped.item(1), weapon, this.Pickupped.item(3), this.Pickupped.item(4), this.Temp1, this.Temp1, "10", "0", "0", "0");
          this.Temp1 = N(this.Temp1) + N(72);
          if (!this.rt.warpActive) yield;
        }
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("回転投げ").toLowerCase()))) {
        yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), direction, direction, "0", "0", "0", "0");
        return;
      }
      if (B(S(create_type).toLowerCase().includes(S("特殊投げ").toLowerCase()))) {
        yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), direction, direction, "20", "-20", "0", "0");
        return;
      }
      if (B(equals(create_type, "シェア投げ"))) {
        yield* this.Fire(this.Pickupped.item(1), weapon, this.Pickupped.item(3), this.Pickupped.item(4), direction, "0", "0", "0", "0", "0");
        yield* this.Fire(this.Pickupped.item(1), (S("S") + S(weapon)), (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), direction, (N(equals(weapon, "シェアバリア")) * N(15)), "0", "0", "0", "0");
        return;
      }
      if (B(equals(create_type, "自分"))) {
        if (B(equals(this.Pickupped.item(1), G.ID))) {
          yield* this.Fire(this.Pickupped.item(1), weapon, (N(this.Pickupped.item(3)) + N((N(mathop("sin", this.Pickupped.item(5))) * N(50)))), (N(this.Pickupped.item(4)) + N((N(mathop("cos", this.Pickupped.item(5))) * N(50)))), direction, "0", "0", "0", "0", "0");
        }
        return;
      }
  }

  // procedure: "Draw dummy rail"
  *Draw_dummy_rail(): ScriptGen {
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

  // procedure: "Make sound %s %s %s"
  *Make_sound(X: any, Y: any, sound: any): ScriptGen {
      if (B((compare(mathop("sqrt", (N((N((N(X) - N(G.X))) * N((N(X) - N(G.X))))) + N((N((N(Y) - N(G.Y))) * N((N(Y) - N(G.Y))))))), G.Character_2.item((N(G.Character) + N(7)))) < 0))) {
        this.playSoundByName(S(sound));
      }
  }

  // procedure: "Draw ship"
  *Draw_ship(): ScriptGen {
      if (B((compare("0", G.Menu.item(56)) < 0))) {
        this.pointInDirection(90);
        yield* this.Stamp((N((N(G.Menu.item(57)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Menu.item(58)) - N(G.All_camera_y))) * N(G.Zoom_temp)), "120", "帰還用ヘリコプター胴体");
        this.pointInDirection(G.Menu.item(59));
        yield* this.Stamp((N((N(G.Menu.item(57)) - N(G.All_camera_x))) * N(G.Zoom_temp)), (N((N(G.Menu.item(58)) - N(G.All_camera_y))) * N(G.Zoom_temp)), "120", "帰還用ヘリコプター羽");
        this.pointInDirection(90);
        G.Menu.replace(57, (N(G.Menu.item(57)) + N((N(10) * N(G.FPS_temp)))));
        G.Menu.replace(59, (N(G.Menu.item(59)) + N((N(30) * N(G.FPS_temp)))));
        if (B((B((compare(mod(G.Menu.item(59), 180), "90") < 0)) && B((compare("90", mod((N(G.Menu.item(59)) - N((N(30) * N(G.FPS_temp)))), 180)) < 0))))) {
          this.rt.soundPlay("19389bc0a610c3bca91a7128d96c4c63.wav");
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
        if (B((compare("900", (N(G.Menu.item(57)) - N(G.Menu.item(60)))) < 0))) {
          this.rt.soundPlay("7edfcb8723fa4a5c7fa75b34b019756c.wav");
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

  // procedure: "Respawn"
  *Respawn(): ScriptGen {
      if (B((B((compare(G.Kill_counter, "1") < 0)) && B((compare("29", this.Match_damage) < 0))))) {
        const _cnt250 = Math.max(0, Math.floor(N(mathop("floor", (N(this.Match_damage) / N(35))))));
        for (let _rep250 = 0; _rep250 < _cnt250; _rep250++) {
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
        const _cnt251 = Math.max(0, Math.floor(N(31)));
        for (let _rep251 = 0; _rep251 < _cnt251; _rep251++) {
          this.a = N(this.a) + N(1);
          G.Inventory_2.replace(this.a, G.Temp_inventory.item(this.a));
          if (!this.rt.warpActive) yield;
        }
        G.Special_weapon = "0";
      }
  }

  // procedure: "Set inventory [T1, T2, T3] %s %s"
  *Set_inventory__T1__T2__T3(num: any, weapon_name: any): ScriptGen {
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

  // procedure: "ID check %s" (warp)
  *ID_check(level: any): ScriptGen {
    this.rt.pushWarp();
    try {
        this.b = "1";
        while (!B(equals(this.b, "0"))) {
          if (B(equals(level, "1"))) {
            G.ID = "0000";
            while (!B((!B((B(equals(G.ID, "0000")) || B((B(equals(G.ID, "1000")) || B(equals(G.ID, "2000"))))))))) {
              G.ID = (S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S(random(0, 9)))))));
              if (!this.rt.warpActive) yield;
            }
          }
          this.a = "0";
          this.b = "0";
          const _cnt252 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep252 = 0; _rep252 < _cnt252; _rep252++) {
            if (B(equals(G.CLOUD.item((N(this.a) + N(1))), G.ID))) {
              this.b = N(this.b) + N(1);
            }
            this.a = N(this.a) + N(G.Number_of_data);
            if (!this.rt.warpActive) yield;
          }
          if (B(equals(level, "2"))) {
            if (B((!B(equals(this.b, "1"))))) {
              G.ID = "0000";
              while (!B((!B((B(equals(G.ID, "0000")) || B((B(equals(G.ID, "1000")) || B(equals(G.ID, "2000"))))))))) {
                G.ID = (S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S(random(0, 9)))))));
                if (!this.rt.warpActive) yield;
              }
            }
            this.b = "0";
          }
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Set pet position"
  *Set_pet_position(): ScriptGen {
      if (B((!B(equals(G.Select_pet, "-1"))))) {
        this.a = G.Pet_data.item((N((N(G.Select_pet) * N(10))) + N(7)));
        if (B(equals(this.a, "2"))) {
          G.Menu.replace(80, (N(G.X) + N((N(mathop("sin", G.Menu.item(84))) * N(50)))));
          G.Menu.replace(81, (N(G.Y) + N((N(mathop("cos", G.Menu.item(84))) * N(50)))));
          this.b = "8";
        } else {
          if (B(equals(mod(this.Frame_cutter, (N(0.75) * N(G.FPS))), "0"))) {
            G.Menu.replace(80, (N(G.X) + N(random(-75, 75))));
            G.Menu.replace(81, (N(G.Y) + N(random(-75, 75))));
          }
          this.b = "6";
        }
        yield* this.CSM_menu("82", G.Menu.item(80), "M", this.b);
        yield* this.CSM_menu("83", G.Menu.item(81), "M", this.b);
        G.Pet_x = (N(G.Menu.item(82)) - N(G.X));
        G.Pet_y = (N(G.Menu.item(83)) - N(G.Y));
        if (B((compare(G.Pet_x, "-400") < 0))) {
          G.Pet_x = "-400";
        }
        if (B((compare("400", G.Pet_x) < 0))) {
          G.Pet_x = "400";
        }
        if (B((compare(G.Pet_y, "-400") < 0))) {
          G.Pet_y = "-400";
        }
        if (B((compare("400", G.Pet_y) < 0))) {
          G.Pet_y = "400";
        }
        if (B(equals(this.a, "0"))) {
          this.b = (N(G.Menu.item(80)) - N(G.Menu.item(82)));
          this.c = (N(G.Menu.item(81)) - N(G.Menu.item(83)));
          this.b = (N(mathop("atan", (N(this.b) / N(this.c)))) + N((N((compare(this.c, "0") < 0)) * N(180))));
          G.Pet_direction = N(G.Pet_direction) + N((N((N(mod((N((N(this.b) - N(G.Pet_direction))) + N(180)), 360)) - N(180))) / N(4)));
        }
        if (B((B(equals(this.a, "1")) || B(equals(this.a, "2"))))) {
          yield* this.CSM_menu("84", "2", "C", "");
          G.Pet_direction = G.Menu.item(84);
        }
      }
  }

  // procedure: "Laser detect"
  *Laser_detect(): ScriptGen {
      this.e = "0";
      this.k = (N(0) - N(G.Number_of_data));
      const _cnt253 = Math.max(0, Math.floor(N(this.f)));
      for (let _rep253 = 0; _rep253 < _cnt253; _rep253++) {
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

  // procedure: "Reset val %s %s %s"
  *Reset_val(v_name: any, sec: any, before: any): ScriptGen {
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
          if (B(equals((N(G.Team.contains((S("1") + S(G.Team_ID)))) - N(0)), "1"))) {
            if (B(equals(G.TEAMMODE, "0"))) {
              G.Team_color = "0";
              G.Team_ID = G.ID;
            }
          }
        }
      }
  }

  // procedure: "Draw character mission"
  *Draw_character_mission(): ScriptGen {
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

  // procedure: "Create user ID"
  *Create_user_ID(): ScriptGen {
      this.a = "0";
      G.User_ID = "";
      const _cnt254 = Math.max(0, Math.floor(N(S(this.rt.username).length)));
      for (let _rep254 = 0; _rep254 < _cnt254; _rep254++) {
        this.a = N(this.a) + N(1);
        this.switchCostume((S("Font ") + S(letterOf(this.rt.username, this.a))));
        G.User_ID = (S(G.User_ID) + S((N(this.costumeNumberName("number")) + N(10))));
        if (!this.rt.warpActive) yield;
      }
      const _cnt255 = Math.max(0, Math.floor(N((N(20) - N(S(this.rt.username).length)))));
      for (let _rep255 = 0; _rep255 < _cnt255; _rep255++) {
        G.User_ID = (S(G.User_ID) + S("00"));
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Create guard %s"
  *Create_guard(position: any): ScriptGen {
      if (B(G.Guard.contains(""))) {
        G.Bullet_and_effect.add((N(G.Guard.itemNum("")) - N(1)));
        if (B(equals(this.Temp1, "A"))) {
          G.Guard.replace((N(G.Guard.itemNum("")) + N(1)), "A");
        } else {
          G.Guard.replace((N(G.Guard.itemNum("")) + N(1)), (N(this.Temp1) + N(180)));
        }
        G.Guard.replace((N(G.Guard.itemNum("")) + N(2)), "0");
        G.Guard.replace(G.Guard.itemNum(""), position);
      } else {
        G.Bullet_and_effect.add(G.Guard.length);
        G.Guard.add(position);
        if (B(equals(this.Temp1, "A"))) {
          G.Guard.add("A");
        } else {
          G.Guard.add((N(this.Temp1) + N(180)));
        }
        G.Guard.add("0");
      }
  }

  // procedure: "Bullet wall %s %s"
  *Bullet_wall_2(position: any, damage: any): ScriptGen {
      if (B(G.Bullet_wall.contains(position))) {
        this.Bullet_wall = "1";
        if (B(equals(G.ID, this.Temp1_2.item(1)))) {
          if (B(equals(damage, "1"))) {
            if (B(this.Gimmick_wall.contains(position))) {
              G.Shot = N(G.Shot) + N(1);
              if (B((compare("99", G.Shot) < 0))) {
                G.Shot = "0";
              }
              if (B(equals(S(G.Shot).length, "1"))) {
                G.Shot = (S("0") + S(G.Shot));
              }
              G.My_shot.add((S((N(this.Gimmick_wall.itemNum(position)) + N(800))) + S((S(G.Shot) + S("00")))));
            }
          }
        }
      } else {
        this.Bullet_wall = "0";
        G.Menu.replace(104, "0");
        const _cnt256 = Math.max(0, Math.floor(N((N(G.Guard.length) / N(3)))));
        for (let _rep256 = 0; _rep256 < _cnt256; _rep256++) {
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

  // procedure: "Add player movement %s"
  *Add_player_movement(ID: any): ScriptGen {
      if (B(this.Player_movement.contains(ID))) {
        this.Player_movement.replace((N(this.Player_movement.itemNum(ID)) + N(3)), this.c);
      } else {
        this.Player_movement.add(ID);
        this.Player_movement.add(this.a);
        this.Player_movement.add(this.b);
        this.Player_movement.add(this.c);
      }
  }

  // procedure: "Team invitation"
  *Team_invitation(): ScriptGen {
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
        const _cnt257 = Math.max(0, Math.floor(N(5)));
        for (let _rep257 = 0; _rep257 < _cnt257; _rep257++) {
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
        const _cnt258 = Math.max(0, Math.floor(N(4)));
        for (let _rep258 = 0; _rep258 < _cnt258; _rep258++) {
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

  // procedure: "Mobile"
  *Mobile(): ScriptGen {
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
      const _cnt259 = Math.max(0, Math.floor(N(3)));
      for (let _rep259 = 0; _rep259 < _cnt259; _rep259++) {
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
      const _cnt260 = Math.max(0, Math.floor(N(4)));
      for (let _rep260 = 0; _rep260 < _cnt260; _rep260++) {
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
      const _cnt261 = Math.max(0, Math.floor(N(3)));
      for (let _rep261 = 0; _rep261 < _cnt261; _rep261++) {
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
      const _cnt262 = Math.max(0, Math.floor(N(2)));
      for (let _rep262 = 0; _rep262 < _cnt262; _rep262++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const _cnt263 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep263 = 0; _rep263 < _cnt263; _rep263++) {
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
      const _cnt264 = Math.max(0, Math.floor(N(2)));
      for (let _rep264 = 0; _rep264 < _cnt264; _rep264++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const _cnt265 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep265 = 0; _rep265 < _cnt265; _rep265++) {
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

  // procedure: "Add combat data %s %s %s"
  *Add_combat_data(type: any, val1: any, val2: any): ScriptGen {
      G.Combat_data.add(type);
      G.Combat_data.add(this.OtherCP);
      G.Combat_data.add(G.CP_freq);
      G.Combat_data.add(val1);
      G.Combat_data.add(val2);
      G.Combat_data.add(G.Special_weapon);
      G.Combat_data.add(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(val2))) + N(44))));
      G.CP_freq = "0";
  }

  // procedure: "Draw team point"
  *Draw_team_point(): ScriptGen {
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
        const _cnt266 = Math.max(0, Math.floor(N(2)));
        for (let _rep266 = 0; _rep266 < _cnt266; _rep266++) {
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
          this.setPenSize(20);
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

  // procedure: "Static data %s"
  *Static_data(modificate: any): ScriptGen {
      if (B((B(equals(modificate, "")) || B(equals(this.Temp1_2.item(1), "-"))))) {
        this.Pickupped.add(this.Temp1_2.item(1));
      } else {
        this.Pickupped.add((N(this.Temp1_2.item(1)) + N(modificate)));
      }
      this.Temp1_2.delete(1);
  }

  // procedure: "Fire %s %s %s %s %s %s %s %s %s %s"
  *Fire(ID: any, Name: any, X: any, Y: any, D: any, temp1: any, temp2: any, temp3: any, temp4: any, temp5: any): ScriptGen {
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
