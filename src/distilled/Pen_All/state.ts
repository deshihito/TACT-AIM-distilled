// Pen/All（全体の約 90% が集まるモノリス。手順 93 件 + スクリプト 15 本）— 蒸留完了。
// 生成版 src/generated/Pen_All.ts の置換。チャンク単位で手順を置き換えていく。
// 完了条件は各チャンク共通: 対応する単体テスト（手計算の期待値）+ 起動ダイジェスト不変。
//
// 蒸留済みチャンク:
//   チャンク1（クラウド・同期）: Cloud / Load cloud data / Pick up data /
//     Pick up user name / Find player / Add player movement / Static data / Create user ID
//   チャンク2（初期化・共通）: Set val / Set size / Search first / Data cut 3 to 2 /
//     ID check / Set pet position / Reset val / Add combat data
//   チャンク3a（戦闘・弾の前半）: Shot / Reload inventory / Damage / Delete / Create /
//     Distance to bullet / Player shot / Damage effect / Set bullet val / Weapon motion /
//     Direction to bullet / Laser sight / Set weapon / Reset dummy damage / Create guard
//   チャンク3b（戦闘・弾の後半）: Bullet action（Bullet_list の命令解釈系）/ Shot create
//   チャンク4（描画コア）: Draw players / Draw wall & object / Hit wall /
//     Draw bullet / Draw map object
//   チャンク5（UI）: Draw UI
//   チャンク6（メイン）: All / Button / Bullet wall
//   チャンク7（描画・テキスト残り）: Draw text / Pen mode / Set player data temp /
//     Draw square / Draw inventory / Draw lock on / Draw my combat status /
//     Draw screen effect / Draw NPC / Stamp / Draw character status bar /
//     Draw player search / Fix position / Draw skill gage / Draw teammate /
//     Draw screen stamp / Draw arrow / Arrow bar / Draw tutorial / Hand position /
//     Draw dummy rail / Draw ship / Laser detect / Draw character mission / Draw team point
//   チャンク8（メニュー・移動・その他）: Step / CS val / Break wall / Set motion /
//     CSM menu / Sound / Put buff / Get skill point / Get mission point / Make sound /
//     Respawn / Set inventory / Team invitation / Mobile + スクリプト 17 本
//   → Pen/All の全 82 手順 + 16 スクリプトの蒸留が完了した（16.9 時点）。
//
// 16.9 更新（2026-11-24）: 手順 Fire（Bullet_and_effect への10フィールド追加）を新設。
//   空スクリプトが1本消え、script3 以降の番号が繰り上がった（旧 script4 が新 script3）。
//
// 17.1 更新（2026-12-29）: 手順が 82 → 93 件（Pick up data が Pick up fixed 1..9
//   へ分割、Draw item box / Build costume cache / Draw text image /
//   mod wall effect / Shot roll を新設）。空の script16 が消えて 15 本になった。
//   Costume/Text/Render cache・UF 系・mod wall 系の変数/リストが追加され、
//   位置予測の初期値が 100 になった（ULTRAFAST 系の最適化の本家取り込み）。
//
// 共有フィールドの方針（このスプライト特有）:
//   a〜i 等の 1 文字フィールドは手順間の受け渡しインターフェースそのもの
//   （例: デコーダのカーソル b と結果 c、[b,c] と手順名に明記される）であり、
//   他スプライトから varByName でも読まれるため改名しない。役割は各手順の冒頭で注記する。
//   a_2〜e_2 は原作 sb3 に同名変数（"a"〜"e"）が 2 組あることによる重複で、
//   手順本体が使うのは初期値のある 1 組目（a=2000, b=31, c=1, d=94, e=2.7）の方。
//   2 組目（a_2〜e_2、初期値 0）はどのブロックからも参照されない死んだ複製
//   （2026-11-21 に sb3 の変数 ID を実測して確定）。
import { Sprite, Runtime, ScriptGen } from "../../runtime/runtime.js";
import { SList } from "../../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals } from "../../runtime/cast.js";
import { G } from "../../generated/globals.js";
import { PEN_ALL_COSTUMES, PEN_ALL_SOUNDS } from "./assets.js";
import type { PenAllMethods } from "./types.js";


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
// list: "Creator" -> this.Creator

// var: "mod wall r1 hi" -> this.mod_wall_r1_hi
// var: "UF base lead" -> this.UF_base_lead
// var: "mod wall r2 lo" -> this.mod_wall_r2_lo
// var: "Render cache / grid offset" -> this.Render_cache___grid_offset
// var: "Text cache / character" -> this.Text_cache___character
// var: "Text cache / scale" -> this.Text_cache___scale
// var: "Text cache / glyph width" -> this.Text_cache___glyph_width
// var: "Render cache / inventory width" -> this.Render_cache___inventory_width
// var: "Render cache / inventory reverse" -> this.Render_cache___inventory_reverse
// var: "Render cache / grid coordinate" -> this.Render_cache___grid_coordinate
// var: "Costume cache / :Money star" -> this.Costume_cache____Money_star
// var: "Costume cache / Bush" -> this.Costume_cache___Bush
// var: "Costume cache / Center lock on" -> this.Costume_cache___Center_lock_on
// var: "Costume cache / Center lock on0" -> this.Costume_cache___Center_lock_on0
// var: "Costume cache / Center lock on1" -> this.Costume_cache___Center_lock_on1
// var: "Costume cache / Center lock on2" -> this.Costume_cache___Center_lock_on2
// var: "Costume cache / Center lock on3" -> this.Costume_cache___Center_lock_on3
// var: "Costume cache / Door" -> this.Costume_cache___Door
// var: "Costume cache / Grid wall" -> this.Costume_cache___Grid_wall
// var: "Costume cache / Guy" -> this.Costume_cache___Guy
// var: "Costume cache / Mud" -> this.Costume_cache___Mud
// var: "Costume cache / Pen" -> this.Costume_cache___Pen
// var: "Costume cache / Side lock on" -> this.Costume_cache___Side_lock_on
// var: "Costume cache / Small" -> this.Costume_cache___Small
// var: "Costume cache / Spike wall" -> this.Costume_cache___Spike_wall
// var: "Costume cache / Wall" -> this.Costume_cache___Wall
// var: "Costume cache / previous costume" -> this.Costume_cache___previous_costume
// var: "UF skew idx" -> this.UF_skew_idx
// var: "UF prev seq" -> this.UF_prev_seq
// var: "UF raw delta" -> this.UF_raw_delta
// var: "UF min off" -> this.UF_min_off
// var: "UF jitter" -> this.UF_jitter
// var: "UF d seq" -> this.UF_d_seq
// var: "UF vel" -> this.UF_vel
// var: "UF lead" -> this.UF_lead
// var: "UF proj" -> this.UF_proj
// var: "UF old vel" -> this.UF_old_vel
// var: "UF obs vel" -> this.UF_obs_vel
// var: "UF best slot" -> this.UF_best_slot
// var: "UF slot count" -> this.UF_slot_count
// var: "UF best count" -> this.UF_best_count
// var: "UF start slot" -> this.UF_start_slot
// var: "UF list idx" -> this.UF_list_idx
// var: "UF expired id" -> this.UF_expired_id
// var: "UF cand slot" -> this.UF_cand_slot
// var: "UF scan off" -> this.UF_scan_off
// var: "UF total recs" -> this.UF_total_recs
// var: "UF slot s" -> this.UF_slot_s
// var: "UF vx" -> this.UF_vx
// var: "UF vy" -> this.UF_vy
// var: "UF old min" -> this.UF_old_min
// var: "mod wall c min" -> this.mod_wall_c_min
// var: "mod wall c max" -> this.mod_wall_c_max
// var: "mod wall gate types" -> this.mod_wall_gate_types
// var: "mod wall mode" -> this.mod_wall_mode
// var: "mod wall new mode" -> this.mod_wall_new_mode
// var: "mod wall cached len" -> this.mod_wall_cached_len
// var: "mod wall battle start" -> this.mod_wall_battle_start
// var: "mod wall battle end" -> this.mod_wall_battle_end
// var: "mod wall lobby end" -> this.mod_wall_lobby_end
// var: "mod wall timer battle" -> this.mod_wall_timer_battle
// var: "mod wall timer lobby" -> this.mod_wall_timer_lobby
// var: "mod wall col min" -> this.mod_wall_col_min
// var: "mod wall col max" -> this.mod_wall_col_max
// var: "mod wall col cached len" -> this.mod_wall_col_cached_len
// var: "mod wall col" -> this.mod_wall_col
// var: "mod wall col end" -> this.mod_wall_col_end
// var: "mod wall idx" -> this.mod_wall_idx
// var: "mod wall idx end" -> this.mod_wall_idx_end
// var: "mod wall r1 lo" -> this.mod_wall_r1_lo
// var: "mod wall r2 hi" -> this.mod_wall_r2_hi
// var: "mod wall pass" -> this.mod_wall_pass
// var: "mod wall r y lo" -> this.mod_wall_r_y_lo
// var: "mod wall r y hi" -> this.mod_wall_r_y_hi
// var: "mod wall r y tmp" -> this.mod_wall_r_y_tmp
// list: "Clock skew" -> this.Clock_skew
// list: "mod wall col offsets" -> this.mod_wall_col_offsets
// list: "mod wall col starts" -> this.mod_wall_col_starts
// list: "mod wall col cursor" -> this.mod_wall_col_cursor
// list: "mod wall timer offsets" -> this.mod_wall_timer_offsets
// list: "mod wall gate offsets" -> this.mod_wall_gate_offsets
// list: "Gem wall" -> this.Gem_wall

export interface Pen_All_State extends PenAllMethods {}
export class Pen_All_State extends Sprite {
  a: any = 6203;
  c: any = 211;
  b: any = "-";
  Temp1: any = 3;
  Mouse_touch: any = "Shot";
  Clicking: any = 0;
  IDX: any = 18;
  IDY: any = 99999;
  Mouse_wheel: any = "-1";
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
  d_2: any = 5;
  b_2: any = 0;
  e_2: any = 0;
  Temp2: any = 0;
  F_key: any = 0;
  Temp3: any = 300;
  h: any = 264.915;
  Bullet_team_ID: any = 6802;
  i: any = 0;
  j: any = -759.9137;
  k: any = 0;
  Drag_x: any = "";
  Drag_y: any = "";
  Drag_touch: any = "";
  Match_damage: any = 0;
  Dummy_X: any = -437.5065;
  Dummy_Y: any = 487.5065;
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
  Bullet = new SList([]);
  Bullet_name = new SList([]);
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

  // 以下 17.1 で追加された変数・リスト群（Costume/Text/Render cache、UF 系の
  // 位置予測・スロット割当、mod wall 系の壁キャッシュ、Clock skew、Gem wall）。
  mod_wall_r1_hi: any = -1;
  UF_base_lead: any = 0;
  mod_wall_r2_lo: any = 0;
  Render_cache___grid_offset: any = 0;
  Text_cache___character: any = 0;
  Text_cache___scale: any = 0;
  Text_cache___glyph_width: any = 0;
  Render_cache___inventory_width: any = 0;
  Render_cache___inventory_reverse: any = 0;
  Render_cache___grid_coordinate: any = 0;
  Costume_cache____Money_star: any = ":Money star";
  Costume_cache___Bush: any = "Bush";
  Costume_cache___Center_lock_on: any = "Center lock on";
  Costume_cache___Center_lock_on0: any = "Center lock on0";
  Costume_cache___Center_lock_on1: any = "Center lock on1";
  Costume_cache___Center_lock_on2: any = "Center lock on2";
  Costume_cache___Center_lock_on3: any = "Center lock on3";
  Costume_cache___Door: any = "Door";
  Costume_cache___Grid_wall: any = "Grid wall";
  Costume_cache___Guy: any = "Guy";
  Costume_cache___Mud: any = "Mud";
  Costume_cache___Pen: any = "Pen";
  Costume_cache___Side_lock_on: any = "Side lock on";
  Costume_cache___Small: any = "Small";
  Costume_cache___Spike_wall: any = "Spike wall";
  Costume_cache___Wall: any = "Wall";
  Costume_cache___previous_costume: any = 1;
  UF_skew_idx: any = 0;
  UF_prev_seq: any = 0;
  UF_raw_delta: any = 0;
  UF_min_off: any = 0;
  UF_jitter: any = 0;
  UF_d_seq: any = 0;
  UF_vel: any = 0;
  UF_lead: any = 0;
  UF_proj: any = 0;
  UF_old_vel: any = 0;
  UF_obs_vel: any = 0;
  UF_best_slot: any = 0;
  UF_slot_count: any = 0;
  UF_best_count: any = 0;
  UF_start_slot: any = 0;
  UF_list_idx: any = 0;
  UF_expired_id: any = 0;
  UF_cand_slot: any = 0;
  UF_scan_off: any = 0;
  UF_total_recs: any = 0;
  UF_slot_s: any = 0;
  UF_vx: any = 0;
  UF_vy: any = 0;
  UF_old_min: any = 0;
  mod_wall_c_min: any = -999999;
  mod_wall_c_max: any = 999999;
  mod_wall_gate_types: any = "04 05 11 16 17 23 28";
  mod_wall_mode: any = -1;
  mod_wall_new_mode: any = 1;
  mod_wall_cached_len: any = -1;
  mod_wall_battle_start: any = 0;
  mod_wall_battle_end: any = 0;
  mod_wall_lobby_end: any = 0;
  mod_wall_timer_battle: any = 0;
  mod_wall_timer_lobby: any = 0;
  mod_wall_col_min: any = 0;
  mod_wall_col_max: any = 0;
  mod_wall_col_cached_len: any = -1;
  mod_wall_col: any = 0;
  mod_wall_col_end: any = 0;
  mod_wall_idx: any = 0;
  mod_wall_idx_end: any = 0;
  mod_wall_r1_lo: any = 0;
  mod_wall_r2_hi: any = -1;
  mod_wall_pass: any = 0;
  mod_wall_r_y_lo: any = 0;
  mod_wall_r_y_hi: any = -1;
  mod_wall_r_y_tmp: any = 0;
  Clock_skew = new SList([]);
  mod_wall_col_offsets = new SList([]);
  mod_wall_col_starts = new SList([]);
  mod_wall_col_cursor = new SList([]);
  mod_wall_timer_offsets = new SList([]);
  mod_wall_gate_offsets = new SList([]);
  Gem_wall = new SList([]);

  constructor(rt: Runtime) {
    super(rt, "Pen/All");
    this.costumes = PEN_ALL_COSTUMES.map((c) => ({ ...c }));
    this.loadCostumeImages();
    this.sounds = PEN_ALL_SOUNDS.map((s) => ({ ...s }));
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
      case "mod wall r1 hi": return this.mod_wall_r1_hi;
      case "UF base lead": return this.UF_base_lead;
      case "mod wall r2 lo": return this.mod_wall_r2_lo;
      case "Render cache / grid offset": return this.Render_cache___grid_offset;
      case "Text cache / character": return this.Text_cache___character;
      case "Text cache / scale": return this.Text_cache___scale;
      case "Text cache / glyph width": return this.Text_cache___glyph_width;
      case "Render cache / inventory width": return this.Render_cache___inventory_width;
      case "Render cache / inventory reverse": return this.Render_cache___inventory_reverse;
      case "Render cache / grid coordinate": return this.Render_cache___grid_coordinate;
      case "Costume cache / :Money star": return this.Costume_cache____Money_star;
      case "Costume cache / Bush": return this.Costume_cache___Bush;
      case "Costume cache / Center lock on": return this.Costume_cache___Center_lock_on;
      case "Costume cache / Center lock on0": return this.Costume_cache___Center_lock_on0;
      case "Costume cache / Center lock on1": return this.Costume_cache___Center_lock_on1;
      case "Costume cache / Center lock on2": return this.Costume_cache___Center_lock_on2;
      case "Costume cache / Center lock on3": return this.Costume_cache___Center_lock_on3;
      case "Costume cache / Door": return this.Costume_cache___Door;
      case "Costume cache / Grid wall": return this.Costume_cache___Grid_wall;
      case "Costume cache / Guy": return this.Costume_cache___Guy;
      case "Costume cache / Mud": return this.Costume_cache___Mud;
      case "Costume cache / Pen": return this.Costume_cache___Pen;
      case "Costume cache / Side lock on": return this.Costume_cache___Side_lock_on;
      case "Costume cache / Small": return this.Costume_cache___Small;
      case "Costume cache / Spike wall": return this.Costume_cache___Spike_wall;
      case "Costume cache / Wall": return this.Costume_cache___Wall;
      case "Costume cache / previous costume": return this.Costume_cache___previous_costume;
      case "UF skew idx": return this.UF_skew_idx;
      case "UF prev seq": return this.UF_prev_seq;
      case "UF raw delta": return this.UF_raw_delta;
      case "UF min off": return this.UF_min_off;
      case "UF jitter": return this.UF_jitter;
      case "UF d seq": return this.UF_d_seq;
      case "UF vel": return this.UF_vel;
      case "UF lead": return this.UF_lead;
      case "UF proj": return this.UF_proj;
      case "UF old vel": return this.UF_old_vel;
      case "UF obs vel": return this.UF_obs_vel;
      case "UF best slot": return this.UF_best_slot;
      case "UF slot count": return this.UF_slot_count;
      case "UF best count": return this.UF_best_count;
      case "UF start slot": return this.UF_start_slot;
      case "UF list idx": return this.UF_list_idx;
      case "UF expired id": return this.UF_expired_id;
      case "UF cand slot": return this.UF_cand_slot;
      case "UF scan off": return this.UF_scan_off;
      case "UF total recs": return this.UF_total_recs;
      case "UF slot s": return this.UF_slot_s;
      case "UF vx": return this.UF_vx;
      case "UF vy": return this.UF_vy;
      case "UF old min": return this.UF_old_min;
      case "mod wall c min": return this.mod_wall_c_min;
      case "mod wall c max": return this.mod_wall_c_max;
      case "mod wall gate types": return this.mod_wall_gate_types;
      case "mod wall mode": return this.mod_wall_mode;
      case "mod wall new mode": return this.mod_wall_new_mode;
      case "mod wall cached len": return this.mod_wall_cached_len;
      case "mod wall battle start": return this.mod_wall_battle_start;
      case "mod wall battle end": return this.mod_wall_battle_end;
      case "mod wall lobby end": return this.mod_wall_lobby_end;
      case "mod wall timer battle": return this.mod_wall_timer_battle;
      case "mod wall timer lobby": return this.mod_wall_timer_lobby;
      case "mod wall col min": return this.mod_wall_col_min;
      case "mod wall col max": return this.mod_wall_col_max;
      case "mod wall col cached len": return this.mod_wall_col_cached_len;
      case "mod wall col": return this.mod_wall_col;
      case "mod wall col end": return this.mod_wall_col_end;
      case "mod wall idx": return this.mod_wall_idx;
      case "mod wall idx end": return this.mod_wall_idx_end;
      case "mod wall r1 lo": return this.mod_wall_r1_lo;
      case "mod wall r2 hi": return this.mod_wall_r2_hi;
      case "mod wall pass": return this.mod_wall_pass;
      case "mod wall r y lo": return this.mod_wall_r_y_lo;
      case "mod wall r y hi": return this.mod_wall_r_y_hi;
      case "mod wall r y tmp": return this.mod_wall_r_y_tmp;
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
    // クリック検出: マウスを押した瞬間に Clicking = "1" にし、離すまで維持する。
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
      yield* this.Build_costume_cache();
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
        const treeRecs = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
        for (let r = 0; r < treeRecs; r++) {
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
      const bulletDefs = Math.max(0, Math.floor(N(G.Bullet_list.length)));
      for (let r = 0; r < bulletDefs; r++) {
        this.a = N(this.a) + N(1);
        this.b = G.Bullet_list.item(this.a);
        if (!this.rt.warpActive) yield;
      }
      this.a = "0";
      const itemDefs = Math.max(0, Math.floor(N(G.Item_list.length)));
      for (let r = 0; r < itemDefs; r++) {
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
    // ↑キーで Mouse_wheel = "1"（キーを離すまで再発しない）。
      if (B((!B(this.rt.keyIsPressed(S("up arrow")))))) {
        this.Mouse_wheel = "1";
      }
      yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("up arrow"))))) };
  }

  // hat: event_whenkeypressed (key:down arrow)
  *script4(): ScriptGen {
    // ↓キーで Mouse_wheel = "-1"（キーを離すまで再発しない）。
      if (B((!B(this.rt.keyIsPressed(S("down arrow")))))) {
        this.Mouse_wheel = "-1";
      }
      yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("down arrow"))))) };
  }

  // hat: event_whenflagclicked (flag)
  *script5(): ScriptGen {
    // FPS 計測。最初の 3 回（各 1 秒超）で FPS を決めて Lag_cutter を設定し、
    // その後は 1 秒ごとに FPS を更新して "1 second" を broadcast する。
      G.FPS = "30";
      for (let i = 0; i < 3; i++) {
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
        // FPS_counter を毎フレーム増やす（script6 が読む）。
      while (true) {
        this.FPS_counter = N(this.FPS_counter) + N(1);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script7(): ScriptGen {
      while (true) {
        // DPS_counter を 3 秒窓で DPS へ換算する。
        G.DPS = Math.round(N((N(this.DPS_counter) / N(3))));
        this.DPS_counter = "0";
        yield { waitSeconds: N(3) };
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script8(): ScriptGen {
      G.Scoping = "0";
        // スペース（またはモバイルボタン）でスコープ切替。切替時に Sound("30") と Menu[21] = "100"。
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
        // P キー（またはモバイルボタン）で Lag_cutter 切替。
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
        // F / 0 キー（またはモバイルボタン）で F_key を立てる（Draw skill gage が消費する）。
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
        // Object_trigger は 3 秒で自動的に "0000000" へ戻る。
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
        // Dummy_damage の変化に追随して Reset_dummy_damage を回し続ける。
      while (true) {
        yield* this.Reset_dummy_damage(G.Dummy_damage);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script13(): ScriptGen {
      this.Quick_chat.deleteAll();
        // クイックチャット。T（またはモバイルボタン）で Menu[61] を開閉し、送信したチャットは
        // 1.5 秒表示する。Z/X/C/V は 4 つの登録スロット（開いている間に押すと上書き登録、
        // 閉じているときに押すと呼び出し）。Menu[72] が立つ間はチャットを閉じてカウントダウン。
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
          const chatFrames = Math.max(0, Math.floor(N((N(45) / N(G.FPS_temp)))));
          for (let r = 0; r < chatFrames; r++) {
            if (B((!B(this.Quick_chat.contains(this.Chat))))) {
              if (B((B(this.rt.keyIsPressed(S("z"))) || B(equals(G.Mobile_2.item(17), "1"))))) {
                this.rt.soundPlay("77ef4f722b545284cce45758dfbde980.wav");
                this.Quick_chat.replace(1, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("x"))) || B(equals(G.Mobile_2.item(18), "1"))))) {
                this.rt.soundPlay("77ef4f722b545284cce45758dfbde980.wav");
                this.Quick_chat.replace(2, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("c"))) || B(equals(G.Mobile_2.item(19), "1"))))) {
                this.rt.soundPlay("77ef4f722b545284cce45758dfbde980.wav");
                this.Quick_chat.replace(3, this.Chat);
              }
              if (B((B(this.rt.keyIsPressed(S("v"))) || B(equals(G.Mobile_2.item(20), "1"))))) {
                this.rt.soundPlay("77ef4f722b545284cce45758dfbde980.wav");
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
        // Sniping player の自動リセット（Reset_val を回し続ける）。
        yield* this.Reset_val("Sniping player", "1", G.Menu.item(90));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script15(): ScriptGen {
      while (true) {
        // Team 所属の自動リセット（Reset_val を回し続ける）。
        yield* this.Reset_val("Team", "2", (N(G.Team.contains((S("1") + S(G.Team_ID)))) - N(0)));
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

}
