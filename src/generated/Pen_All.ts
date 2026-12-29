// このファイルは tools/transpile.py による自動生成。手で編集しないこと。
// 元ターゲット: Pen/All
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../runtime/cast.js";
import { G } from "./globals.js";

// var: "mod wall r1 hi" -> this.mod_wall_r1_hi
// var: "UF base lead" -> this.UF_base_lead
// var: "mod wall r2 lo" -> this.mod_wall_r2_lo
// var: "Render cache / grid offset" -> this.Render_cache___grid_offset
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
// var: "d" -> this.d_2
// var: "b" -> this.b_2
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
// list: "Clock skew" -> this.Clock_skew
// list: "mod wall col offsets" -> this.mod_wall_col_offsets
// list: "mod wall col starts" -> this.mod_wall_col_starts
// list: "mod wall col cursor" -> this.mod_wall_col_cursor
// list: "mod wall timer offsets" -> this.mod_wall_timer_offsets
// list: "mod wall gate offsets" -> this.mod_wall_gate_offsets
// list: "Gem wall" -> this.Gem_wall

export class Pen_All extends Sprite {
  mod_wall_r1_hi: any = -1;
  UF_base_lead: any = 0;
  mod_wall_r2_lo: any = 0;
  Render_cache___grid_offset: any = 0;
  a: any = 6203;
  c: any = 211;
  b: any = "-";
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
  d_2: any = 5;
  b_2: any = 0;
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
  Clock_skew = new SList([]);
  mod_wall_col_offsets = new SList([]);
  mod_wall_col_starts = new SList([]);
  mod_wall_col_cursor = new SList([]);
  mod_wall_timer_offsets = new SList([]);
  mod_wall_gate_offsets = new SList([]);
  Gem_wall = new SList([]);

  constructor(rt: Runtime) {
    super(rt, "Pen/All");
    this.costumes = [
      { name: "Font a", assetFile: "0aca18d8cefdeb1c3b5c2191a871142d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font b", assetFile: "5e25a9b675b41c279329887194aa1c3f.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font c", assetFile: "fe75e8686636d8d3e23d4cbd266c94bb.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font d", assetFile: "5f086061c9f0056bc315cdecd48144cd.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font e", assetFile: "65de918069d69223ff4d329a30293103.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font f", assetFile: "46b5533b56f1fed2552ff5f4f77b85d7.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font g", assetFile: "f935203f0d098a2b0966003eee884502.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font h", assetFile: "cd488eac911dea7a717fcfef78391db5.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font i", assetFile: "73ee8640ea6349beeb9d8ec90eef6dbe.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font j", assetFile: "f612e85761ab559c5ee25983c20c5fd6.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font k", assetFile: "123f1168cf3bf79df1f30cce71b03f6d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font l", assetFile: "ad6aedd95e2c3615ef4506f8d7a0b452.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font m", assetFile: "937c232e28b21dd9158ee8292305d3cb.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font n", assetFile: "7ed97929022d0c5ed427fa43cdca634f.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font o", assetFile: "019c090f405308f1671f6c1b312844ef.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font p", assetFile: "836082b8775f269b326d7fc7291c1e97.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font q", assetFile: "c0ffa348aef876b263168900daa34a0e.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font r", assetFile: "5f78f363ff6fb7de234bf9b357e1512a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font s", assetFile: "ff340c77abab154651571bc22bc50b25.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font t", assetFile: "8afd5d3eb52f6d1c3679835456ca8138.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font u", assetFile: "79cb636aee5c1fa566538083985fabd0.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font v", assetFile: "149db439905a902715ff7add1292f8c6.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font w", assetFile: "340a2d23f1dde62d11e1522c59405c4a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font x", assetFile: "5056c91c04108c54a6ddb25794fccd71.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font y", assetFile: "6c65644a3281acc59a08fb9b1d433d75.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font z", assetFile: "e59ad9191821206b1b821a9ef56504c0.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font A", assetFile: "5a06ed21a139f25bd0a23d20a5e5e052.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font B", assetFile: "aaaa86a9a45699ea9e1d5dc2e137df24.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font C", assetFile: "b524299eb3a81e96d9848fbcf32123f5.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font D", assetFile: "ca6b94f7a368535721599043611d8350.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font E", assetFile: "1437974e06459b84773a958caf1da493.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font F", assetFile: "5729d9d3fa926c70dd84e57f2aa5f763.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font G", assetFile: "d409ddacf54f13100d9ffb017bc59dcb.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font H", assetFile: "32b164414d0ecd31c60f0d95f1a94e2b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font I", assetFile: "aef1adfacefdc3a71b9946be25209037.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font J", assetFile: "1cd85f4d3a4cf0ed64723fbacfe491ee.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font K", assetFile: "538b3b2f709b132f297dbb8e15859868.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font L", assetFile: "280b2a32bbca7097fa57ce9d0a5d40b1.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font M", assetFile: "34536cc054b9584f21478908ebe19dd7.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font N", assetFile: "6c9f8828503a98812a7f52b4ea12308c.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font O", assetFile: "3f0f28b8c60e135ee35d7dcb6e108efa.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font P", assetFile: "4812829dc889c90f8cea0861064a0f41.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Q", assetFile: "99cef5da06e3277da046fa5400527782.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font R", assetFile: "9246f0b8565d0bf71528aa116fbeb703.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font S", assetFile: "09db360c0a2c2e92f64a3c00e8cc021b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font T", assetFile: "9493bb24f56db71882c381aa274eb5ea.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font U", assetFile: "99193f92e9f0a24e9127a00244dda9fd.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font V", assetFile: "61769c80f4339c2e1a97c334a5358154.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font W", assetFile: "f484da0b212b79560858324231be8b80.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font X", assetFile: "19289c0f2aedaeb6aebd3e06b26bba79.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Y", assetFile: "0dd3950d2cb20c891fb8ddaea7847141.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font Z", assetFile: "71142148611983920c55b484212e0797.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 0", assetFile: "fd8eba5dca83b23561b9517b763fcb82.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 1", assetFile: "5c70ffcf21a40ed06b295ca0dd05b8d7.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 2", assetFile: "1f112f0290971f7aae4dbaacfc2ffbb1.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 3", assetFile: "1c259630a00e7addc6066d362aa9ce3a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 4", assetFile: "1eb984c040f24d6d026061050ac5cc78.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 5", assetFile: "37d92673853807af0de4fa31a7cf00d8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 6", assetFile: "a7fb282a332bbf160abb08229d7ad723.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 7", assetFile: "eec04ad1c61e04ad46112a360e1ac1d3.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 8", assetFile: "3a58e92b4d5ce96c28667ae73d6da934.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font 9", assetFile: "509c265066daa1802455dea7caa8e3b8.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font -", assetFile: "a9c5777e568b09ffe847e6bc8bbb5605.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ?", assetFile: "d2f79817504154a13e0c27425da0f83b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font _", assetFile: "b93ffc4a6d2a706ebe89534f65c0e6a0.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font !", assetFile: "59a04b4e93dddf19e02c7680258f226b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font #", assetFile: "7fd3411fb288e37b58e36b0b50a37485.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font %", assetFile: "8c0b1e9db47879ec6e23522983064869.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font &", assetFile: "c59c0611eaa3814e9c59c255d3e2e003.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font '", assetFile: "4b3ed8d03bab3863f2108d865325f7e2.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font (", assetFile: "f87ff26fffbd83fb6773b94e66e93f2d.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font )", assetFile: "079395b5fddb8c66a2d8838669265d64.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font \"", assetFile: "6a1249ac21faf792c6d6d3e514e89497.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font @", assetFile: "ebab74c0dae45c3ef31a01bc1a11a59b.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font [", assetFile: "4b584054832d1a48f1aad377db3c9f41.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ]", assetFile: "7b0c0daef57c359d77aab003134bff0a.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font *", assetFile: "11f1ea383a60622c9b624e8170ac16ef.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font +", assetFile: "9bafe46bec99f3a2489e9186cc8ef957.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ;", assetFile: "67bd3ba5aa850400f06947129a6dd0e3.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font :", assetFile: "b2039c2494de2dd633cf42edcc679d39.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font ,", assetFile: "385e006d47c23f54133a9eb7149220f0.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font .", assetFile: "59474c20c89f4cdb8b1ea242aba8a923.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font /", assetFile: "a79bf830ba5ac1392a9e917fee737461.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font \\", assetFile: "fd35096ef5741ac3697b4cb22ce98e13.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font <", assetFile: "2ff4e15d42332824141d766c2dc0d1c4.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font >", assetFile: "9465f4ea319c65abfe07d0776e121064.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Font =", assetFile: "d87cb6dad438e39d0265285bb224f011.svg", rotationCenterX: 25, rotationCenterY: 25 },
      { name: "Pen", assetFile: "0b2526f8f7264a76277bde0ed0ca84d7.svg", rotationCenterX: 0, rotationCenterY: 0 },
      { name: "Small", assetFile: "77917214d79ef28f4fddac89fa069c61.svg", rotationCenterX: 265.5496, rotationCenterY: 197.982 },
      { name: "Wall", assetFile: "35ec7a0c34d8b3d10e6cb6f73c652d7d.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Grid wall", assetFile: "ae9d77ad53cb2666d4bb2aeaa5b709c5.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Shield", assetFile: "4dfff400af97e329c062b89d810f8d18.svg", rotationCenterX: 24.3036, rotationCenterY: 24.3036 },
      { name: "Door", assetFile: "506f42a46e06c944ceb1bae8bd66287a.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Bush", assetFile: "3384c10c0d03c976cdcceedca483fbcf.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Mud", assetFile: "9756d5a014a4b5cd07e8f3e7bb0a8791.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Booster", assetFile: "efc9ca8a0b324d7906f12c7471052413.svg", rotationCenterX: 19.8452, rotationCenterY: 14.8696 },
      { name: "Map pointer", assetFile: "b749e7cbd9f64521cc3cbd9a9c197985.svg", rotationCenterX: 25.0173, rotationCenterY: 25.0433 },
      { name: "PVP manager", assetFile: "80824eb3a60913a80a17190f7862805f.svg", rotationCenterX: 25.0639, rotationCenterY: 24.9968 },
      { name: "Spike wall", assetFile: "fae19324ad5ec3d443bdecdcde35fe3b.svg", rotationCenterX: 35.3571, rotationCenterY: 35.3571 },
      { name: "Warp1", assetFile: "b52a6920a0640e42a9f019b49c38f37f.svg", rotationCenterX: 49.8543, rotationCenterY: 49.8543 },
      { name: "Auto buffer", assetFile: "2c33fb84fad5e7a464729984744106d5.svg", rotationCenterX: 24.4285, rotationCenterY: 24.9286 },
      { name: "Teaming machine", assetFile: "ac1ba00586c7c2730d8073dd7c883241.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Information base", assetFile: "04418ab5e697e37bec2320539f9accbb.svg", rotationCenterX: 24.9968, rotationCenterY: 25.0433 },
      { name: "Locker", assetFile: "348be896ffa08288614a37c954dd85f6.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Minigame hub1", assetFile: "f889303affc3fe04bb1e2139087a2b3d.svg", rotationCenterX: 24.9968, rotationCenterY: 25.0433 },
      { name: "Minigame hub2", assetFile: "b9aa063831ded8c7ccbd9cf139345c7d.svg", rotationCenterX: 24.9968, rotationCenterY: 25.0433 },
      { name: "Record player", assetFile: "6979a9cfe968eaa3acb142b1922cc662.svg", rotationCenterX: 25.025, rotationCenterY: 25.025 },
      { name: "Flash wall0", assetFile: "2ae7dc6c23d9a31e4e3c0cc27d48d380.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Flash wall1", assetFile: "afea83fd59ec9b43a775533cf4ce7572.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Heal wall0", assetFile: "8d7528c45b004ef842086d24b5c6428e.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Heal wall1", assetFile: "a2b34ad9539e9f3888e7a77232b834f7.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Laser wall", assetFile: "344d385c6a83e696bd3128fd48afe3b1.svg", rotationCenterX: 35.2543, rotationCenterY: 35.2543 },
      { name: "Laser wall0", assetFile: "066c2013d5edbb78b28455713ef02c17.svg", rotationCenterX: 18.7457, rotationCenterY: 12.5509 },
      { name: "Laser wall1", assetFile: "114492dc022bba3652af7ae5d7595d78.svg", rotationCenterX: 18.7457, rotationCenterY: 12.5509 },
      { name: "Energy wall0", assetFile: "827646f624b38897a7972b82fb1ec275.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Energy wall1", assetFile: "8c0fa5cc97f058d76cfa98d6ed56bbcb.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Warp floor0", assetFile: "a4d8c9898a8f89da2fbdee50ec8a4675.svg", rotationCenterX: 24.9726, rotationCenterY: 24.9726 },
      { name: "Warp floor1", assetFile: "d4eb6cd202bc262a4172c6962e8b5d86.svg", rotationCenterX: 24.9726, rotationCenterY: 24.9726 },
      { name: "Warp light", assetFile: "9f0680adfcfa9daf522aa144fcb25623.svg", rotationCenterX: 46.6559, rotationCenterY: 46.6559 },
      { name: "Team gem0", assetFile: "3be27c9d72357148703299a1c3f9211c.svg", rotationCenterX: 20.1076, rotationCenterY: 20.1076 },
      { name: "Team gem1", assetFile: "b3ff1ec608387275b4e0a96d465162fa.svg", rotationCenterX: 24.5556, rotationCenterY: 24.5556 },
      { name: "Telescope", assetFile: "a1f63dd1e1ea05d090338832635bafcc.svg", rotationCenterX: 25.5235, rotationCenterY: 25.4681 },
      { name: "Skill spot0", assetFile: "1f0b1376e7307d6623742d99f51ea608.svg", rotationCenterX: 21.875, rotationCenterY: 21.875 },
      { name: "Skill spot1", assetFile: "063b86b732738db17849bab12f8692d4.svg", rotationCenterX: 21.875, rotationCenterY: 21.875 },
      { name: "Skill spot2", assetFile: "063b86b732738db17849bab12f8692d4.svg", rotationCenterX: 21.875, rotationCenterY: 21.875 },
      { name: "Reporter", assetFile: "54d7ac5a7d94b61d76d64995a7bfe9a3.svg", rotationCenterX: 25.2387, rotationCenterY: 25.2008 },
      { name: "Computer", assetFile: "f71be23d48e32ccdb07c541349f8b99b.svg", rotationCenterX: 25.0173, rotationCenterY: 25.0433 },
      { name: "Turret base", assetFile: "574368ad5d783080e6fbf73accca1fb9.svg", rotationCenterX: 50.1454, rotationCenterY: 50.1454 },
      { name: "Turret gage1", assetFile: "fadbcd62cc63f8dfb73fb6f705fb5f16.svg", rotationCenterX: 45.3954, rotationCenterY: 0 },
      { name: "Turret gage2", assetFile: "fb45ccb976f66561b2c2d9626340f19c.svg", rotationCenterX: 45.3954, rotationCenterY: 0 },
      { name: "Turret1", assetFile: "c3be5cc9967b7ebd916e5e34ba6bd155.svg", rotationCenterX: 35.4973, rotationCenterY: 35.4478 },
      { name: "Turret2", assetFile: "effee268633f4d11f6a5af52bfee8f7a.svg", rotationCenterX: 35.9084, rotationCenterY: 35.4478 },
      { name: "Dart", assetFile: "521200702c025c4dee23a0ef0b7ee7e7.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Ice", assetFile: "d5b32afa1d1205e7f4f45f30d54b1cd6.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Poison", assetFile: "1d21aa3ce86a3343aaff5e7100413d4c.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: "Warp2", assetFile: "55023678ff56412148fc3d381c9fedd2.svg", rotationCenterX: 39.8027, rotationCenterY: 39.8027 },
      { name: "Guy", assetFile: "3171737c21a6cc1b53772ded952b00a1.svg", rotationCenterX: 15.5, rotationCenterY: 32.5 },
      { name: "Schedule1", assetFile: "31339ce793b3dbfd19a741e0cedaf490.svg", rotationCenterX: 15.0564, rotationCenterY: 48.25 },
      { name: "Schedule2", assetFile: "37216baa708af552d77f6b83d6d0b0f3.svg", rotationCenterX: 15.0564, rotationCenterY: 48.25 },
      { name: "Schedule3", assetFile: "fc875d03693817d0221f11ff8dc8f9ff.svg", rotationCenterX: 15.0564, rotationCenterY: 48.25 },
      { name: "Display buff", assetFile: "c01b2a05852da9b4c031cfc0bd111e71.svg", rotationCenterX: 12.663, rotationCenterY: 10.7419 },
      { name: "Center lock on", assetFile: "28a70efa6a9554f5c514c0349eacd2b2.svg", rotationCenterX: 13.1429, rotationCenterY: 13.1428 },
      { name: "Center lock on0", assetFile: "6f78010acd551bb99bc35231753ced6d.svg", rotationCenterX: 13.1429, rotationCenterY: 13.1428 },
      { name: "Center lock on1", assetFile: "e10f6177bfd68808bb8432ba0f9e115b.svg", rotationCenterX: 13.1429, rotationCenterY: 13.1428 },
      { name: "Center lock on2", assetFile: "2c166c4578a9a7d68efb28ba612c3e0c.svg", rotationCenterX: 13.1429, rotationCenterY: 13.1428 },
      { name: "Center lock on3", assetFile: "fe336cd2f09d7e5c09be4e6017545d78.svg", rotationCenterX: 13.1429, rotationCenterY: 13.1428 },
      { name: "Side lock on", assetFile: "3ab851b45db9741f234c7dc819a3096d.svg", rotationCenterX: 13.1428, rotationCenterY: 13.1428 },
      { name: "Buff", assetFile: "bd94f3c10b8cae9d7c879178e2d36dfe.svg", rotationCenterX: -19.875, rotationCenterY: 7.375 },
      { name: "Debuff", assetFile: "b7d8fbd281c7e301c4ea55ac4caf2df9.svg", rotationCenterX: -19.875, rotationCenterY: 7.375 },
      { name: "Cat body", assetFile: "f7ef00a34e9212d91100757ed853bb68.svg", rotationCenterX: 15.5, rotationCenterY: 21.4167 },
      { name: "Cat body+", assetFile: "0ccab25c3eb5b86ff536073047ea8c30.svg", rotationCenterX: 23.7531, rotationCenterY: 26.1825 },
      { name: "Cat hand", assetFile: "a13ddcaa3b95bdf647f6adfb10c67699.svg", rotationCenterX: 14.0481, rotationCenterY: 14.048 },
      { name: "Cat Bot body", assetFile: "0312f4b16e4a338b4a71c6ce74f6da31.svg", rotationCenterX: 16.8476, rotationCenterY: 23.2787 },
      { name: "Cat Bot body+", assetFile: "b7c86128f693f48684d6238adbc73b2c.svg", rotationCenterX: 27.1964, rotationCenterY: 23.2787 },
      { name: "Cat Bot hand", assetFile: "b98add01c7459403167b896d4cec2835.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Golden Bot body", assetFile: "9f5ecb477188d02b8d0d809c90d5b8ae.svg", rotationCenterX: 16.8476, rotationCenterY: 23.2787 },
      { name: "Golden Bot body+", assetFile: "7888b976f0a58d9cee38cf46c845ed5f.svg", rotationCenterX: 19.5281, rotationCenterY: 23.2787 },
      { name: "Golden Bot hand", assetFile: "1c363c100626374feac20962c8f11722.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Gobo body", assetFile: "9babed03f4798f298c8fe37f71d28113.svg", rotationCenterX: 29.5, rotationCenterY: 21.4167 },
      { name: "Gobo body+", assetFile: "9359e485d73537fef319dd7566ccb650.svg", rotationCenterX: 29.5001, rotationCenterY: 21.4166 },
      { name: "Gobo hand", assetFile: "7c89306f5dbd432751e4aaf4b9381ff1.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Spiky Gobo body", assetFile: "fb11642a878fe70b27ba9a9126f7f587.svg", rotationCenterX: 31.1308, rotationCenterY: 22.2468 },
      { name: "Spiky Gobo body+", assetFile: "c57ca06595be5fdb4906da00340831b6.svg", rotationCenterX: 32.3675, rotationCenterY: 24.1218 },
      { name: "Spiky Gobo hand", assetFile: "c626ba0830af4207a681cf985add3cc2.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Spiky Gobo hand+", assetFile: "30814cb2bcb597b357520d720aea37f3.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Lava Gobo body", assetFile: "be433d3633bd54615f45b801c9a25b88.svg", rotationCenterX: 29.5, rotationCenterY: 21.514 },
      { name: "Lava Gobo body+", assetFile: "aba5d83fd8fde61ff6ad07dccdd34f5a.svg", rotationCenterX: 29.5, rotationCenterY: 21.5141 },
      { name: "Lava Gobo hand", assetFile: "c15675b1426589a026971ea15aa79569.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Lava Gobo hand+", assetFile: "bd3aac6de5cf1c9d4918392c53b3fa2f.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Giga body", assetFile: "0ad5dc6de1e0709eb5f1a6c955108054.svg", rotationCenterX: 25.4033, rotationCenterY: 21.4561 },
      { name: "Giga body+", assetFile: "8fde2c44aecad6f683aa6b0ed771451b.svg", rotationCenterX: 25.4033, rotationCenterY: 21.4561 },
      { name: "Giga hand", assetFile: "3da104ab072ea04a2f63704d24edd89e.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Ninja Giga body", assetFile: "162c87a0c8b5857997c5c071c0f4a476.svg", rotationCenterX: 29.5, rotationCenterY: 25.2163 },
      { name: "Ninja Giga body+", assetFile: "5a1c72da7851fb96c507d09e39592496.svg", rotationCenterX: 29.5, rotationCenterY: 25.2163 },
      { name: "Ninja Giga hand", assetFile: "cc31cfd7abf1a52cbcc4b77405e316a0.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Ninja Giga hand+", assetFile: "9bbf74b3e489028c6c01a5a2cb7c5711.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Lightning Giga body", assetFile: "d198db43bbe31225715b94e20989b97e.svg", rotationCenterX: 25.4032, rotationCenterY: 22.4829 },
      { name: "Lightning Giga body+", assetFile: "0c14dfb0ccdcaae509e04334f2306b0a.svg", rotationCenterX: 25.4032, rotationCenterY: 22.4829 },
      { name: "Lightning Giga hand", assetFile: "8169fc4e03f49e7f7116722bad5b2ea5.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Lightning Giga hand+", assetFile: "851a6c9cd2c953b68eddd0b129cc1e77.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Nano body", assetFile: "770d1c7bce1739523df17e9322f14bc7.svg", rotationCenterX: 17.8943, rotationCenterY: 21.4166 },
      { name: "Nano body+", assetFile: "7f32b2ddfdf2a70d474b5bce9af469f3.svg", rotationCenterX: 17.8943, rotationCenterY: 21.4166 },
      { name: "Nano hand", assetFile: "f69aa577eae4b17ee7251f77023f3ee2.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Dark Nano body", assetFile: "634add6480cb5f984ebad5fe0095391c.svg", rotationCenterX: 20.4336, rotationCenterY: 21.5904 },
      { name: "Dark Nano body+", assetFile: "cea09eb495cc05f66dcca7046f1f2842.svg", rotationCenterX: 20.4336, rotationCenterY: 21.5904 },
      { name: "Dark Nano hand", assetFile: "f69aa577eae4b17ee7251f77023f3ee2.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Combat Nano body", assetFile: "29e7e2421a01d0314f8079239f1374ea.svg", rotationCenterX: 20.1196, rotationCenterY: 21.6167 },
      { name: "Combat Nano body+", assetFile: "1391c97b590e1ab237576919321ac5fb.svg", rotationCenterX: 20.1195, rotationCenterY: 21.8659 },
      { name: "Combat Nano hand", assetFile: "ad0d44cc78f8976aa9ee6c09bd901c5c.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "Pico body", assetFile: "92c2cbf96284d5276827c3b62424947d.svg", rotationCenterX: 21.6164, rotationCenterY: 24.3333 },
      { name: "Pico body+", assetFile: "dc743a94aae8ee3806c5d517841d304d.svg", rotationCenterX: 21.6164, rotationCenterY: 24.3333 },
      { name: "Pico hand", assetFile: "a18ba36b729bb3089a047fedd1c8c51d.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Cyborg Pico body", assetFile: "f6788cf4addc16962cfea50c990f02c5.svg", rotationCenterX: 23.2, rotationCenterY: 24.3333 },
      { name: "Cyborg Pico body+", assetFile: "014e9d3f5a84f58fd54619aeef6a1e70.svg", rotationCenterX: 29.4, rotationCenterY: 24.3333 },
      { name: "Cyborg Pico hand", assetFile: "04158f44c8fec5a408a1d70fe482cf7f.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Shield Pico body", assetFile: "8e27ff66befbe610c89005335d1cd4bc.svg", rotationCenterX: 21.6718, rotationCenterY: 26.0616 },
      { name: "Shield Pico body+", assetFile: "52f62462d531bf0a12342e59f7aa68e3.svg", rotationCenterX: 21.6415, rotationCenterY: 26.0616 },
      { name: "Shield Pico hand", assetFile: "72a4eec9a4b70b95e22765ba4159308f.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Shield Pico hand+", assetFile: "2404acfad9c9f377bcc66f923c99a9a3.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "Military Pico body", assetFile: "67e193e4e4d416e6ddc36a44aff97dbe.svg", rotationCenterX: 21.5939, rotationCenterY: 24.3333 },
      { name: "Military Pico body+", assetFile: "f4b93de53d7f708020fa143d01cfb4aa.svg", rotationCenterX: 21.5939, rotationCenterY: 24.3333 },
      { name: "Military Pico hand", assetFile: "03bcf0f0cde86d0ced9aa67adf92edc9.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "Tera body", assetFile: "ab0b34525e61f5213633d5b90ece3f9b.svg", rotationCenterX: 25.6462, rotationCenterY: 21.8663 },
      { name: "Tera body+", assetFile: "ec357d9dca82072aac540cecc98911cd.svg", rotationCenterX: 25.1, rotationCenterY: 26.9167 },
      { name: "Tera hand", assetFile: "3bfce97176113b257954ec3af6ae1bde.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "Bio Tera body", assetFile: "92e93c545799cd55733b789ffe87646a.svg", rotationCenterX: 25.6462, rotationCenterY: 21.8663 },
      { name: "Bio Tera body+", assetFile: "93242134ddd2f19f6bcc03c7b37d0384.svg", rotationCenterX: 27.6065, rotationCenterY: 21.8663 },
      { name: "Bio Tera hand", assetFile: "29cdf9eb6121a854cf4fcbeec6e5ce26.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Sacred Tera body", assetFile: "2364f3b20efade204a250700921f63ed.svg", rotationCenterX: 28.1525, rotationCenterY: 25.3525 },
      { name: "Sacred Tera body+", assetFile: "acec21566b42624eb2fcb42f71361727.svg", rotationCenterX: 28.5829, rotationCenterY: 25.3525 },
      { name: "Sacred Tera hand", assetFile: "71d0ce59c2afda79fa5e060627803463.svg", rotationCenterX: 14.048, rotationCenterY: 14.048 },
      { name: "Pumpkin body", assetFile: "dd9b57df87c75fe1fec522d900f286e8.svg", rotationCenterX: 52.6218, rotationCenterY: 52.6218 },
      { name: "Pumpkin body+", assetFile: "e2b6d64f289d31ef8c0a90b47869ca77.svg", rotationCenterX: 52.6218, rotationCenterY: 52.6218 },
      { name: "Pumpkin hand", assetFile: "62b787b0345caa49c7b0179182ea54d5.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "Snowman body", assetFile: "874b44004be1c68194c83c05cae2775d.svg", rotationCenterX: 25.472, rotationCenterY: 21.4166 },
      { name: "Snowman body+", assetFile: "a05991fefcb4e3ddfa2d455b827417d4.svg", rotationCenterX: 25.4721, rotationCenterY: 21.4166 },
      { name: "Snowman hand", assetFile: "fd0e05a5af9de4b85442b5b91b5a9955.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "April Cat body", assetFile: "2802047f6f16c548290d1c83661d65c5.svg", rotationCenterX: 15.5, rotationCenterY: 21.4166 },
      { name: "April Cat body+", assetFile: "7b18d4284acdd71d604f12cdb24f21df.svg", rotationCenterX: 23.5478, rotationCenterY: 21.5595 },
      { name: "April Cat hand", assetFile: "dd12294bf6665a36aca6823d93540adf.svg", rotationCenterX: 14.0481, rotationCenterY: 14.048 },
      { name: "The Player body", assetFile: "d4b0ec9553f144844eaf184e4fa64049.svg", rotationCenterX: 17.075, rotationCenterY: 17.075 },
      { name: "The Player body+", assetFile: "3d4cc9b85297b00067ebf87167756a63.svg", rotationCenterX: 17.075, rotationCenterY: 17.075 },
      { name: "Shield Cannon body", assetFile: "971b27d6b5a59adb56e2c1dd867dd209.svg", rotationCenterX: 36, rotationCenterY: 33.1613 },
      { name: "Shield Cannon", assetFile: "b527673cd979d822e0f604e00142096e.svg", rotationCenterX: 25.0383, rotationCenterY: 30.448 },
      { name: "Tank body", assetFile: "43075ba4b83936f66055e90a383dbc21.svg", rotationCenterX: 48.8237, rotationCenterY: 18.8709 },
      { name: "Tank hand1", assetFile: "e50cbe0b2cdef619ba730b68977f9e3a.svg", rotationCenterX: -23.121, rotationCenterY: 4.7745 },
      { name: "Tank hand2", assetFile: "f43fe13b015f086916e49ff2b7c3f15d.svg", rotationCenterX: 49.1094, rotationCenterY: 21.8501 },
      { name: "Alien body", assetFile: "85eff24936a5478acb4071fd83666a71.svg", rotationCenterX: 16.8476, rotationCenterY: 23.2787 },
      { name: "Alien hand", assetFile: "04158f44c8fec5a408a1d70fe482cf7f.svg", rotationCenterX: 14.048, rotationCenterY: 14.0481 },
      { name: "^平和", assetFile: "9f735d0663676f3a5b0958f53b0cab8d.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^スタートダッシュ", assetFile: "8f6676c516691c5c102a832669fe3eed.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^モバイル", assetFile: "6073410191d3866d8aaf6ec946f7c19d.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ショップ", assetFile: "128f44ba010e91f52dfc60bfc388bd15.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ジェムエネルギー", assetFile: "c514780f8dd23caabb5385f181c17862.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^怒り", assetFile: "08bded8390b7dcace0095223a2b9a66a.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^落石注意", assetFile: "c4822977790333c4ad951d5c5c26e9fb.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ダッシュ", assetFile: "d6d91a340e095006d0c7d4d7e9b082c6.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^アサシン", assetFile: "66fe269d203c105f058baf141c6688b0.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^急速充電", assetFile: "7863cd8ade16298de3ce742edf4aba2f.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^雷の塔", assetFile: "8ad9d477ff7a27d296a6f9738a4f9973.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^弾薬箱", assetFile: "450da3f5e3dc57ca09b05ef22222e81f.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^オーバークロック", assetFile: "c3326a49b2bcd3be7a8047f6e80c3a38.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^メイジジェム", assetFile: "5591c82bdd29825863ff1f77499cc614.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^力の塗り薬2", assetFile: "2fcac49ef703de99d7baae65a1880c78.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^お守り", assetFile: "ddc84312e03a774d3a8f790070ac91ce.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ブースト", assetFile: "a124debbee9143fa8122b555055059dc.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ライトニングダッシュ", assetFile: "4e5c1da67fb4c01d1ee935c155e83f99.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^護身", assetFile: "e02ec6a4d5ae7b0d596ed69a2b52841a.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^護身+", assetFile: "6b76a790dd8839aedfbd948cff85d063.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^シェアバリア", assetFile: "26bd99e8b9024c42fa56cb1506648af3.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^スーパーバリア", assetFile: "b004e6662c1d1a426a19942ede8e01b5.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^耐爆", assetFile: "3b2b58f962c71f655e40d28c1c329610.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^耐弾", assetFile: "61be79a3649c02b8788645a5a978669b.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^シールド3", assetFile: "cdb461fe6d9713ff6519a5191f8a0942.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^シールド2", assetFile: "487f5a3d83ae75ea318666b833847bbb.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^シールド1", assetFile: "311005d1be6a4bec9eb05134e203ac05.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ソード3", assetFile: "079473be375777c2e42ac36a2703589f.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ソード2", assetFile: "49fc7eee9902a91380c689517cd362d0.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ソード1", assetFile: "94d3d062e6b209e98aac2c720af3395d.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^トーテムの加護", assetFile: "a7957f50c42f5548beef88e628dfaaf9.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^魔改造", assetFile: "2c65dd6aa86d9d326dbe0db6bd7d3c6f.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^リジェネ", assetFile: "bbba72697af1e7f9413b99db733f01a8.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^再生", assetFile: "ffd0b5b960d9969bd3a12c36c37c0df1.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^羽衣の加護", assetFile: "fc2892e367cd580801e2e37b4db54fd6.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ほろ酔い2", assetFile: "321fc6a468f43fe7671682ab77e789c0.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^ほろ酔い1", assetFile: "7faad5cfc9ee2db0a871dd2e3054206a.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^力の祭壇", assetFile: "dd12a7809c57c32d153f4cd2bd839e11.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^知覚上昇", assetFile: "8c2f6050aefe693606042e24198c6550.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^灯台", assetFile: "04c347cc907e6bb0634171abb7c422b0.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^爆破の塔", assetFile: "07cfff801504cc2ea89609a30412a83a.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^トリート", assetFile: "b4969de7f89c41f28be834356284c032.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^マップ開発", assetFile: "647f715be418255a01f9b78bc048137a.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス1", assetFile: "8e34180e71c245d150a2e5da988b936c.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス2", assetFile: "1748c8878060c8b3e01a15f5c92040cd.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス3", assetFile: "a98388847194730016297a51b5e4c2ea.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス4", assetFile: "911463c0f225f2c0a74fe4f47b708859.svg", rotationCenterX: 11.3748, rotationCenterY: 11.375 },
      { name: "^クリスマス5", assetFile: "7186b4130cbd8d58e06a9ff7df4dea8a.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス6", assetFile: "f171d4a6cb7fe529d488438a87ea3483.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス7", assetFile: "c446a23f5b3465ff267dd30324f619a3.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス8", assetFile: "4b66c9c84192fa272cf9374c6ce4033b.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^クリスマス9", assetFile: "c7a286f8b57b3607e8f6851f6607473d.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^アイスブーツ", assetFile: "c7e1a5fe609110ea6d79272b706974d3.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^オーバーヒート", assetFile: "285943c7fb1a575ad267a924c5992300.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^リジェネカース", assetFile: "5bf76a9dbf84a4025e50f665ab08ccba.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^毒", assetFile: "8b700cf3639dfdacb612632b8e2e2637.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^貫通", assetFile: "681ff41816d261544c12a8c4b014972e.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^テラ毒", assetFile: "b33c9758ed1feb8dfd9c181b52fb1f66.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ポイズンチャクラム", assetFile: "e28b267be405a6994c1a3b28b83debeb.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ダークデバフ", assetFile: "df31fb03b048c2589624052e2c70bf05.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^呪詛", assetFile: "f4f8a0b6ae1e5a63be0531b24097dc60.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^BP-080", assetFile: "c33ca79186cccd38cefbeed579967cd1.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^火傷", assetFile: "32fd93e66e18a6543dd90bac998eb3c6.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^負傷", assetFile: "0bb8e3f553e81619edfe1cc91f97998c.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^ネット", assetFile: "4c4a21925bea847fdfd43a90c60fe2d0.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^鈍化", assetFile: "0b802832801b4b9e1902c1ab19cc2aec.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^凍傷", assetFile: "a8e3175582f38db0dc91260dababdedf.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^疲労", assetFile: "0254cefe8ee936fca012aac08b317228.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^回復中", assetFile: "dbe68ea0831c72c4522754c9819f43ff.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^結束の代償", assetFile: "c4f2a5603b35295e260cce3594854d9b.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^結束の代償+", assetFile: "1eca91aca41e44d92b60f779bad42833.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^負のジェムエネルギー", assetFile: "ce15c328cb0838823840f0256b43147d.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^めまい", assetFile: "b6ddc6867b83e1ca578d00022c59ef82.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^視野ダウン", assetFile: "6881bcf473e87b5047cbef9fc6224596.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^熱中症", assetFile: "18363e9fe93f16709bdff3fb3bbc8934.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^粉雪", assetFile: "237b7228b876b3f1539af71340842736.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^スノードーム", assetFile: "b8e8d8a2be05b133d4302bb2fbcf52ca.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^JJ-100", assetFile: "c4fa33c42c2a129a0925e6701ff5dd77.svg", rotationCenterX: 11.3749, rotationCenterY: 11.375 },
      { name: "^防御力減少", assetFile: "410c8dc600b41f84b5104942ed5ee4cb.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^耐爆減少", assetFile: "7963a05cef73207b13d4c632841919fb.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "^力の塗り薬1", assetFile: "03f8384ab585887199daa4084a360207.svg", rotationCenterX: 11.375, rotationCenterY: 11.375 },
      { name: "Chat menu1", assetFile: "70a9df9ab33018554e7b40a38db00669.svg", rotationCenterX: 0.428, rotationCenterY: -13.3716 },
      { name: "Chat menu2", assetFile: "91ce0ef69a54654d3b1811325655c553.svg", rotationCenterX: 0.5453, rotationCenterY: -13.3716 },
      { name: "Chat 呼びかけ1", assetFile: "595a7450fe18398fcd16885c29d5fa25.svg", rotationCenterX: 0.428, rotationCenterY: -13.3716 },
      { name: "Chat 呼びかけ2", assetFile: "d47ddf3723a16e74a0060564c3817348.svg", rotationCenterX: 0.4471, rotationCenterY: -13.3716 },
      { name: "Chat 返事1", assetFile: "e975785e35db1e98d32fc6fcc7a58ad9.svg", rotationCenterX: 0.428, rotationCenterY: -13.3716 },
      { name: "Chat 返事2", assetFile: "9b8174927ca70e2d1d278e18621205b6.svg", rotationCenterX: 0.7101, rotationCenterY: -13.3716 },
      { name: "Chat チーム1", assetFile: "691a1056e0f18491a54d748de976572b.svg", rotationCenterX: 0.3744, rotationCenterY: -16.8139 },
      { name: "Chat チーム2", assetFile: "b89d6bd1196541469d6ee34b55bf0575.svg", rotationCenterX: 0.428, rotationCenterY: -13.3716 },
      { name: "Chat エモート1", assetFile: "cdb278d92c62c74ac31d5a02f87e7fec.svg", rotationCenterX: 0.3978, rotationCenterY: -15.7226 },
      { name: "Chat エモート2", assetFile: "d380ab83d4b4d73f443b3944f982ef16.svg", rotationCenterX: 0.428, rotationCenterY: -13.3716 },
      { name: "Chat こんにちは", assetFile: "a961a265f3f39e2be61a348909560924.svg", rotationCenterX: 38.2714, rotationCenterY: 11.9814 },
      { name: "Chat 装備いいね", assetFile: "298ced4691cff851454e64cf60c02e0f.svg", rotationCenterX: 38.2714, rotationCenterY: 11.9814 },
      { name: "Chat こっちにきて", assetFile: "057cfc86e00817cf08ef9a7eacc50bd9.svg", rotationCenterX: 37.8539, rotationCenterY: 9.8838 },
      { name: "Chat ちょっと待って", assetFile: "eb49f827843ee807e2d095b79758c080.svg", rotationCenterX: 37.4461, rotationCenterY: 8.3855 },
      { name: "Chat 抜けます", assetFile: "b0ce381cf1d6f8545158302e09f7a42f.svg", rotationCenterX: 30.6552, rotationCenterY: 11.9814 },
      { name: "Chat 一旦戻ります", assetFile: "59dc6b4ef46b9e90648f77e46771ca44.svg", rotationCenterX: 37.8539, rotationCenterY: 9.8838 },
      { name: "Chat はい", assetFile: "9cf4ac10c9f5d2da2a87e7bc8e1dde74.svg", rotationCenterX: 15.4228, rotationCenterY: 11.9814 },
      { name: "Chat いいえ", assetFile: "5ffd7f008080e1cac3544f82bc1fa5e5.svg", rotationCenterX: 23.039, rotationCenterY: 11.9814 },
      { name: "Chat ありがとう！", assetFile: "400bebbaf6a365e1beed6e3a7e1754dd.svg", rotationCenterX: 38.1057, rotationCenterY: 9.9495 },
      { name: "Chat ごめんなさい", assetFile: "8a6c196f3ae207b7eb2c6c953a3e220c.svg", rotationCenterX: 37.6032, rotationCenterY: 9.8183 },
      { name: "Chat 間違えました", assetFile: "0a2d697560bd92f64ba126d2bbc419fe.svg", rotationCenterX: 37.8539, rotationCenterY: 9.8838 },
      { name: "Chat チームを組もう", assetFile: "bc5559b12281d8e62aef5c7843f65192.svg", rotationCenterX: 38.4506, rotationCenterY: 8.6105 },
      { name: "Chat チームに入れて", assetFile: "a2e8065caa958a58752efca008e63796.svg", rotationCenterX: 37.949, rotationCenterY: 8.4981 },
      { name: "Chat パーティーしよう", assetFile: "a700151e2e778d49e56ef9be97dd26fe.svg", rotationCenterX: 37.9722, rotationCenterY: 7.4095 },
      { name: "Chat チーム抜けます", assetFile: "52e24cc1e0e88bcd6ec76b5cba6a694a.svg", rotationCenterX: 37.6976, rotationCenterY: 8.4418 },
      { name: "Chat ここを守ろう", assetFile: "4b8d62787fafccec3351493cb3119969.svg", rotationCenterX: 38.3564, rotationCenterY: 10.015 },
      { name: "Chat 編成真似して", assetFile: "d8193e2ec60e11583508cdf797ce1625.svg", rotationCenterX: 38.3564, rotationCenterY: 10.015 },
      { name: "Chat ガントリック", assetFile: "01aa91c3c253b5c296b8759df4a8fd53.svg", rotationCenterX: 42.8361, rotationCenterY: 10.0804 },
      { name: "Chat エンジョイ！", assetFile: "92221475062f4c873e3d6d9fdcf4e6b5.svg", rotationCenterX: 42.0005, rotationCenterY: 9.8838 },
      { name: "Chat ワイパー", assetFile: "b4a5f7384162a5ae61c4bc32fc416bbe.svg", rotationCenterX: 35.6819, rotationCenterY: 11.9814 },
      { name: "Chat プロペラ", assetFile: "6916020c6406d4fad97f470eaf44d3e3.svg", rotationCenterX: 35.6819, rotationCenterY: 11.9814 },
      { name: "Chat 拍手！", assetFile: "5d600efe33df91e60478d67742bbad62.svg", rotationCenterX: 28.0657, rotationCenterY: 11.9814 },
      { name: "TACT-AIM record", assetFile: "4a313a310084abcc1543999bcf452008.svg", rotationCenterX: 46.7589, rotationCenterY: 46.7398 },
      { name: "Calamity record", assetFile: "7f7813163b11a92f7bbf6bd1ba780b71.svg", rotationCenterX: 46.6251, rotationCenterY: 46.6252 },
      { name: "Nightmare record", assetFile: "de21b6846519a8c13b6b18dced2bece4.svg", rotationCenterX: 46.7589, rotationCenterY: 46.7398 },
      { name: "TACT-AIM banner", assetFile: "c43b53f344825927bd72c7871473d824.svg", rotationCenterX: 264.3085, rotationCenterY: 327.9271 },
      { name: "Calamity banner", assetFile: "cf4fcd0fe0c093a5677ddb2cc1abaf58.svg", rotationCenterX: 264.3085, rotationCenterY: 327.9271 },
      { name: "Nightmare banner", assetFile: "2e2a68036db37bc41fab48ac6f3f2b5b.svg", rotationCenterX: 235, rotationCenterY: 75.25 },
      { name: "Status frame", assetFile: "7f64851fcbdf7762a5f2d08d34ac6957.svg", rotationCenterX: 64.85, rotationCenterY: 85.5071 },
      { name: "Status background", assetFile: "94ce012fd52f3091564c9744e5c0b52e.svg", rotationCenterX: 61.9425, rotationCenterY: 85.1708 },
      { name: "Character info1", assetFile: "73d82be7cb3491097c46375a9e1fb9aa.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info2", assetFile: "52fec9349876c1f1b649fd0e9828ef07.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info3", assetFile: "9c4333d45a0cbe6bed22a01a9259ca24.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info4", assetFile: "bc5d86196dc9a19b87982894bcaa23dd.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info5", assetFile: "7af84b7a9f642e246c28fde491cb473a.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info6", assetFile: "2b0aeeaf1f1dbca8f802c669edd311d8.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info7", assetFile: "310d77d62781c2b61ce6c36b76221190.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info8", assetFile: "cd3595eb7a4bfe2f3af4312d868389af.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info9", assetFile: "bffdd48b72f28d58320e32c387612fef.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info10", assetFile: "c05eae5d4b2ef1aa1d416db32eece408.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info11", assetFile: "233a8cf4d8d64d600d341f135df01dd8.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Character info12", assetFile: "30dc574b9532a3de3e0c31370a48bfb3.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明1", assetFile: "58e1ec42e31f309bf8d174991894a12d.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明2", assetFile: "078c7d61618e3fa5ca98ae4a113d43ae.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明3", assetFile: "dc4886422636e5ab47f157bbda2ad8e3.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明4", assetFile: "74c60e1503fe1f4531178751d1ce76c3.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明5", assetFile: "6972bee56e0c2e9cc326898ae9473a44.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明6", assetFile: "bd653e7e5d6bc56a0142d8c969577f58.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明7", assetFile: "48bd35037e05f8f950633950a13f2b16.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明8", assetFile: "0b258fd80998df8dc426ecece66d0cf4.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明9", assetFile: "6fe32b283113550493d5633f91e6c3b7.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明10", assetFile: "095aaaae77c96384cddd06edead13095.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明11", assetFile: "d74ae1952263933dd8a53d5659256dc9.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "キャラUI説明12", assetFile: "475d37f6785d399fda64ff3313a68b56.png", rotationCenterX: 480, rotationCenterY: 360 },
      { name: "Weapon shop background", assetFile: "7f186137862224f7e36fcf8bf2f032b3.svg", rotationCenterX: 235.2699, rotationCenterY: 115.0439 },
      { name: "Sub weapon shop background", assetFile: "51b2ed55eabcc195626ddd71105511d4.svg", rotationCenterX: 235.2699, rotationCenterY: 115.0439 },
      { name: "Cursed shop background", assetFile: "24eab93f9f0ff9cacd588e8991af53c9.svg", rotationCenterX: 235.2699, rotationCenterY: 115.0439 },
      { name: "Tektite icon", assetFile: "219b7482f49c3ba36a8a3e29146fdae8.svg", rotationCenterX: 18.9672, rotationCenterY: 22.0507 },
      { name: "*怒り", assetFile: "dc607df3565ebfc19696348b9fbeb6da.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*オーバークロック", assetFile: "ec11ab4ecc1721534e42ca4f6ad3f143.svg", rotationCenterX: 54.6864, rotationCenterY: -4.5599 },
      { name: "*狙撃ワープ", assetFile: "8decb3430798973631615bc2671787e6.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*落石注意", assetFile: "0fdd1fe381ac8a3ea499e591be980720.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*トゲトゲブースト", assetFile: "9762f1d889c597e4fd035b09b608ce52.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*スーパーバリア", assetFile: "0a796ddb56f2cae63eba7c65d1e718b9.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*煙玉", assetFile: "0fc030b20bfd6581d31d9152de8f5ca4.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*マキビシショット", assetFile: "06e0d14878a5d164bbae4824db4493a0.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*ライトニングダッシュ", assetFile: "65b70741c9db726ae3c1568772a03076.svg", rotationCenterX: 56.25, rotationCenterY: -4.8754 },
      { name: "*アサシン", assetFile: "168ff86e2e68bce199196deb8dbef5f6.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*魔改造", assetFile: "39e77668339bde3ae43aec58a70c3f26.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*近接カウンター", assetFile: "2e86de7b360d9da76d8e465065308387.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*デストロイヤー", assetFile: "2cad4eb549aabce6f3576c5bbbcb4e0f.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*ヒーリングゾーン", assetFile: "1fc8ba657a77536e9a16befaf950bf2d.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*神秘のトーテム", assetFile: "89366ade7b910da0023f762b28e6ca6b.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*羽衣の加護", assetFile: "6d5038eaab03cbe1a3505f51d6db9279.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*破壊レーザー", assetFile: "6fa1a7014ddd9d01e160d6ad871e82ad.svg", rotationCenterX: 54.3917, rotationCenterY: -4.5599 },
      { name: "*死神の鎌", assetFile: "171e5185b2fe344353502e7dcdb710a2.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*弾薬箱", assetFile: "7a93e03e48dc5cfa1b27e804da04d5d2.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*ハロウィンの魂", assetFile: "9772dc0e31033eeb79fbafb8b41f99bc.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*スノードーム", assetFile: "184990cd359ac5386004557d90deb1c2.svg", rotationCenterX: 56.25, rotationCenterY: -4.5599 },
      { name: "*ゴ棒", assetFile: "a56baf8b0eb1bebdb75351ccc51905b7.svg", rotationCenterX: 54.3917, rotationCenterY: -4.5599 },
      { name: "*KIPI", assetFile: "58f9de15e580dcc6acb36e9699aff273.svg", rotationCenterX: 46.2529, rotationCenterY: -4.5599 },
      { name: "*Gun", assetFile: "ec9d5ff9b7c949de2315d87b24fa210e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ピストル", assetFile: "0663153a887236f32455d48e06d838ee.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*サイレンサ付ピストル", assetFile: "12b77ea661706a77b4b0bae435f8ae56.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*レーザーサイト付ピストル", assetFile: "dea63665eed113a63ff72f51798bb460.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*ハンドガン", assetFile: "1ddf0681ed2931c1eb013970a87c23da.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*テラァシューター", assetFile: "05277512032b3624c9c6d3519a333fe9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*マシンガン", assetFile: "dcad595f8c9ff0bca5605a5a5f22f12e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*リボルバー", assetFile: "11ab09c1b7c2185b5f5120d842d6f013.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*早打ち銃", assetFile: "b0071507c0e0845d6c8d7045de89e951.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*コンパクトサブマシンガン", assetFile: "09aec780b8d8af66deaf944187e9dc98.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ウージー", assetFile: "d935d757759508e7264f30dac4ea87d4.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*スイカSMG", assetFile: "f41326f78a50dfd41f6b2b7882180849.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Rifle", assetFile: "ef10a68d5e14282c60a271c37ba34133.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*アサルトライフル", assetFile: "f4c9fcdb40fb1c5d446ec27d7597dc73.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ヘビーアサルトライフル", assetFile: "9eea6128d82f871c8217d998d185fb2b.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*CS-M", assetFile: "37620f330c3d38c8307c0657db8ad3d2.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*AK-47", assetFile: "6bca749d6013fd0df8685d41226b5fbb.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*FA-MAS", assetFile: "c04bdbe9f66c75a2010517767e7eec6a.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ゼンマイ式ライフル", assetFile: "8529c3a8bccec9f309fe58cb661a10ce.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*コインガン", assetFile: "5e56882ef54a7e86930c35b961004147.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*火縄銃", assetFile: "9a7acccbc299f82110bc6efcd5cd6ba7.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*セミオートライフル", assetFile: "63c9c26dfed261471807234cc0985458.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*コンバットライフル", assetFile: "0f2a01b1532a5b4b3110a29d311aa77f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ヘキサスコープカスタム", assetFile: "731784f68f291ab7f3c4862be0eef8dc.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*エンジンライフル", assetFile: "1f29f2680dccaa83927846d2745995e9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ショットガン", assetFile: "624ff8e929b61ab3b860078c2a802ec5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*タクティカルショットガン", assetFile: "e5a44c572dc15cb206fa5954eb776bc6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ダブルバレルショットガン", assetFile: "2a8f64e33f6be05aacd935998d293252.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*Sniper", assetFile: "8ea679bdd4534800f574ba8bc4a67001.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*スナイパーライフル", assetFile: "ff7600e6d09ea714af9cf75ca897233c.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*サイレンサ付スナイパーライフル", assetFile: "edea9282b378bdd2448942a24967e373.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*レーザーサイト付スナイパーライフル", assetFile: "2e8d5bcf1f878f7054589fd49d83d1e9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*シャドウスナイパー", assetFile: "f85109c5df56ec0252b841c0a11e76ac.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*レーザーキャノン", assetFile: "f994c78c808356b52cf88f5ec33a7811.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ショットスナイパー", assetFile: "abd7895ef9526831c1a903acdc5173bf.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*銛スナイパー", assetFile: "21d950f756a9214fd5fac436904c8826.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Magic", assetFile: "f7f8d59c38141b8d2f175797defefefc.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*空の魔導書", assetFile: "339427efc23bbf486b5d0a9a2b169480.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*炎の魔導書", assetFile: "87289d05755f6986eb61db9ea2839997.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*幻夢のハープ", assetFile: "503d89feb42f337195556152ad497aa7.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*マジックスティック", assetFile: "5ec562235a1f0094aece9b8750cb858d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*自然の奇跡", assetFile: "9658c73415146f8df381dd651b71b2c4.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ラピッドレーザー", assetFile: "85982c403605d877489ad1fac81ad084.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*水晶玉", assetFile: "c07c7e3970722f316bde7189b2539679.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*大地の杖", assetFile: "ea921722104b1ffb91b00bc50a7b9426.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*魔法の水", assetFile: "5e86e6982135fc3a8798f16ac1d8dda4.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Launcher", assetFile: "27bc3ba93e2eba97594a740e72d64e57.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ロケットランチャー", assetFile: "74f01ebad302f08acebd5ad53dc28ef1.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*四連ロケットランチャー", assetFile: "ddda711ee51497fba3f5723b0555de0b.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*擲弾発射機", assetFile: "becc5afecac0f566d96e1b917f898c14.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ネットランチャー", assetFile: "e35c5d1eb44c4417f69b817e572652d9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*バレットミニガン", assetFile: "e7e93f5e323fc0e0a100f6e6d70ec1bf.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ボールバズーカ", assetFile: "a10aaa20889299b0d394854ad3d81284.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*イオンバズーカ", assetFile: "30c50f22ab132ac8957013263fb3e53d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*スノーボールキャノン", assetFile: "7db2864df86e43b6f1f6f5c9125d1ca9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Strike", assetFile: "4769b74a917ddf9ed2642b1e0f466c1d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*大剣", assetFile: "c9eefd227d2a039b8a055a7977001adb.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*騎士の剣", assetFile: "868bffc501d14f7e9630d67d38e1199e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Dual", assetFile: "44375f7a5366151490b171d804bcef8f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*デュアルピストル", assetFile: "9fb6bf835dec554d5fd759de34ba8a64.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*デュアルショットガン", assetFile: "9bad61c1a99025b028b82369bf518125.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Bomb", assetFile: "e1153e0a84d22058970cfcc9791caa8d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*手榴弾", assetFile: "24398199236001ec949390673273c1c0.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ポテトマッシャー", assetFile: "3b24681447c335e6e23fc7af187b9162.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*強化型ポテトマッシャー", assetFile: "68c4bc5482393b5e6199c1449e46caca.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ミニ手榴弾", assetFile: "bcd4c06ca1553126f382fd6773dee602.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*フラッシュボム", assetFile: "ec7be3d7ff1ad7366bea1f68fa04c684.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*モロトフカクテル", assetFile: "7df7924f2c8d8435f6b4d8f51821f8fa.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*パワーボム", assetFile: "d9c955cdb0a04a1b3aa1522951ee71e5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*サンライトボム", assetFile: "2a80dc97a01b411598a11c49c43a5b1c.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*トリック", assetFile: "a3035fd6cc4a01977fef4ed139ea3751.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Throw", assetFile: "1a79e6ce57176dda3c885367aae316d4.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*投擲用ナイフ", assetFile: "5913dce0473dabf98892f8c8cc467b5f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ポイズンチャクラム", assetFile: "2a782948f23aa5c838b85dfef9f19bdf.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*追尾ミサイル", assetFile: "23021be1658cb7f783f32ba3f03bdf9e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*つらら", assetFile: "3b910e35a01e76bb084deea29f91c52b.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Trap", assetFile: "de7847970eea56676273d47b4eba68a6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*地雷", assetFile: "0d760b35141e9ef8c5e6b62df337e51d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Sマイン", assetFile: "4e00c7abdac5f95b0014ba547935704f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.2335 },
      { name: "*ファイヤーマイン", assetFile: "967770cff43e820268708d4dfe57513c.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*パワーマイン", assetFile: "7aba79b3f2ca8b510274c934bcb25c2f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*スモークマイン", assetFile: "6e429525c93395dce9ca7565bb54e5fc.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*クレイモア", assetFile: "ccb7e70fbf0d071b8ca2fff2afe61f90.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*レーザートラップ", assetFile: "5d5a40d1ca2f55bec4cd7383fefac643.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*かまくら", assetFile: "46e0342b4d203adc2fdfc134eb7a8db6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Heal", assetFile: "a0ac4256c21b061401c8d0b4b1370982.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*包帯", assetFile: "d6fa37f01c2f5f5196dd9386101d3f84.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*救急箱", assetFile: "d02478bb225b18201c57803c5d84965f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*リジェネタブレット", assetFile: "cf2e2e9ccbad448081001110b82f5019.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*絆創膏", assetFile: "ad73e007a91ab38dbcc8017efd51ae73.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Buff", assetFile: "1f98214df19567c5955c127d54627ca5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*力の塗り薬", assetFile: "ef9485b15fa4f1a47844a7bc33f0e5a6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*スパークリングドリンク", assetFile: "6e2366308be52ece01832930095d41ec.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ソードポーション", assetFile: "bb4db9ae91ff5fb537f424c70c53ae3c.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*護身のポーション", assetFile: "6c4e0b8683c2e99dbe53ceac1293abcc.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*アーマーポーション", assetFile: "0bcbe3f5577e8e2f9d11d484dd3b32fa.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*視界ポーション", assetFile: "e57c45bf296e9bfb85fd1e9dd9c8044b.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*バッテリー", assetFile: "69abbd466e5db37ad2093956776e0fd2.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*トリート", assetFile: "e176ecec4afcad4fb0c5c854a47b9907.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*幸福のポーチ", assetFile: "9e0dc8d7b3335d68cb25d426400f6aab.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*アイスブーツ", assetFile: "cc3ebcaf7657cc38b0adad35010e33b7.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Spell", assetFile: "ed686a56cfaae139055dffd042df2fc5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*賢者の石", assetFile: "325466aaf518726ad47e1638e0aeb09e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*マジックインゴット", assetFile: "79cf4e97a0e7e4db972da9244aa14bab.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*メイジジェム", assetFile: "7c01aa955e9f63e1a4241591ab9fb6dd.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ダークオーブ", assetFile: "aedde31783fc841702e43f989e86aeed.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Guard", assetFile: "6cbd75d95f8d24c5475ba249e8828a7f.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*クイックガード", assetFile: "a3fcdd1ae7019fea44fb4109c5390cee.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*ラージガード", assetFile: "440560d8ac6b686ef178415c37b01e4e.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*サークルガード", assetFile: "4b84bf908d10e038ee8f0bc3373c842d.svg", rotationCenterX: 224.9699, rotationCenterY: 106.3686 },
      { name: "*ウォールガード", assetFile: "f3cdc727cb9594d00b18c7e9413b44d7.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*レーザーガード", assetFile: "49ab8b4fd9fd050953c8fd5c3459f7d2.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ポイズンガード", assetFile: "4cd6570fe8933acff3bd256335bb66a1.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ステルスガード", assetFile: "0e6a321432249bac291432541bb0e609.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Team", assetFile: "3ae60de3accb7f4343bbc56edbe52824.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*シェアパック", assetFile: "4f519f471b78e4fee30314d6b30ce076.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*回復スプレー", assetFile: "f52f9abd50aaae38b258939fa22e4dac.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*力の祭壇", assetFile: "952bb975bb529079eda444d6ec88b8df.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*シェアバリア", assetFile: "d64aaee78d73d0bf9fa86612097b8770.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*灯台", assetFile: "ad68a0cd795fc40750d70bf1b9745fe5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*雷の塔", assetFile: "36c118f3aa4e196f9b4a11ee405ecbf9.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*爆破の塔", assetFile: "dc99473d09824e48018fd5619f9eb4e6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ライフクリスタル", assetFile: "fb49be6b1b8f73f23a663c8a99675cb5.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*お祓い棒", assetFile: "82ba5afc2d4afea1221d5afd9cf379d8.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*Curse", assetFile: "a33ca4343941b1b0909cc4631b2e1263.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*US-144", assetFile: "f3bf652d9a8c6d6f353fc3ea100332d2.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*TM-016", assetFile: "1ee642fc5412adb68c02b22eafcd4fb6.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*JJ-100", assetFile: "b23c0312e183d625af6e1212f95cc7e1.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*BS-000", assetFile: "031ba3bf0de2daef533837badb0232da.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*BP-080", assetFile: "c8665cbbdda52cdb73eac70b5fcb57f4.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "Cat banner", assetFile: "523afe7ba524f0b46a21b5a214c6e79a.svg", rotationCenterX: 235.5, rotationCenterY: 57.5 },
      { name: "*ショルダーファン", assetFile: "f55a3414162e10d0c97885251557e9c2.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ワープボム", assetFile: "09e996bcc6ef449aa76c72cb423f8485.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*ラバーチャーム", assetFile: "c2e674f05fbd17f457e3f8e85f0e49dc.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "*マジックワープ", assetFile: "ce892ef069fcd8cdca8d8a9c9d99a72a.svg", rotationCenterX: 224.9699, rotationCenterY: 106.5186 },
      { name: "Cat Bot banner", assetFile: "edc5eb0b6466480f2b4687457222c1bc.svg", rotationCenterX: 240.5, rotationCenterY: 180.5 },
      { name: "Golden Bot banner", assetFile: "745a22a4000d4a34005314e56fa780dc.svg", rotationCenterX: 235.5, rotationCenterY: 57.6158 },
      { name: "Gobo banner", assetFile: "cb20589767fc058a5d0f9673422a9632.svg", rotationCenterX: 235.5, rotationCenterY: 57.5 },
      { name: "Spiky Gobo banner", assetFile: "d4f3d9bdd664198483b6464c8c8fc56e.svg", rotationCenterX: 235.5, rotationCenterY: 57.9606 },
      { name: "Lava Gobo banner", assetFile: "49e4305eb42cdf83292fe82031b3f52d.svg", rotationCenterX: 235.8333, rotationCenterY: 58.244 },
      { name: "Giga banner", assetFile: "e9c5f99e81667ce486e51566c5383e5e.svg", rotationCenterX: 235.5, rotationCenterY: 57.8574 },
      { name: "Ninja Giga banner", assetFile: "baeecc4ef9e2223209aa6cfa0d1d903d.svg", rotationCenterX: 235.5, rotationCenterY: 58.2662 },
      { name: "Lightning Giga banner", assetFile: "f9cc81fe369cbbe197c4b1c75237552c.svg", rotationCenterX: 235.2945, rotationCenterY: 57.9656 },
      { name: "Nano banner", assetFile: "978498746c3b9a5367d595db9afa5207.svg", rotationCenterX: 235.5, rotationCenterY: 58.2395 },
      { name: "Dark Nano banner", assetFile: "4e5ddb6f7647004c0559e2c50e3c7e64.svg", rotationCenterX: 235.5, rotationCenterY: 58.7597 },
      { name: "Combat Nano banner", assetFile: "5f89512f713091e6fdb3ce60f347f0e7.svg", rotationCenterX: 235.5, rotationCenterY: 57.8701 },
      { name: "Pico banner", assetFile: "230802f0c5db1cc52c35d3ee1784693b.svg", rotationCenterX: 235.5, rotationCenterY: 57.7543 },
      { name: "Cyborg Pico banner", assetFile: "13fbab396d60e8144c1df37f6dc2dd59.svg", rotationCenterX: 235.5, rotationCenterY: 57.545 },
      { name: "Shield Pico banner", assetFile: "b70381f957322dc7f50f3e004a580fea.svg", rotationCenterX: 235.5, rotationCenterY: 57.8833 },
      { name: "Military Pico banner", assetFile: "8d59d71980d57d7181a412446f12fab4.svg", rotationCenterX: 236.0519, rotationCenterY: 57.75 },
      { name: "Tera banner", assetFile: "f33408bd7a40e15a08fc2b46ee555b85.svg", rotationCenterX: 235.5, rotationCenterY: 58.2662 },
      { name: "Bio Tera banner", assetFile: "e8c825a12850338121617d3436089586.svg", rotationCenterX: 235.5, rotationCenterY: 57.6549 },
      { name: "Sacred Tera banner", assetFile: "534dad3a0d186321695f5f45f5c2685a.svg", rotationCenterX: 235.8956, rotationCenterY: 61.637 },
      { name: "Pumpkin banner", assetFile: "371247a41db60af8d6a95282c3c5aac3.svg", rotationCenterX: 235.5, rotationCenterY: 58.6635 },
      { name: "Snowman banner", assetFile: "ce46655c2899355f27ae0cfe5e403cce.svg", rotationCenterX: 235.5, rotationCenterY: 57.7035 },
      { name: "April Cat banner", assetFile: "9183486460ba4894b31b3d949e2f4a7e.svg", rotationCenterX: 235.5, rotationCenterY: 66.3366 },
      { name: "The Player banner", assetFile: "0664c2d4cff3a59272410e83e16c69d9.svg", rotationCenterX: 238.9175, rotationCenterY: 63.9695 },
      { name: "Cheat stopper info", assetFile: "49c2c0ad212c3cee859b85572c82841f.svg", rotationCenterX: 89.9285, rotationCenterY: 103.3038 },
      { name: "What's new", assetFile: "5c6b8e4c5a498bb5b248b95d64cb6236.svg", rotationCenterX: 226.38435777777775, rotationCenterY: 107.87656137724983 },
      { name: "What's festival", assetFile: "999b057e5d056beb6de9bf959e26aa03.svg", rotationCenterX: 225.1854, rotationCenterY: 102.33120302368164 },
      { name: "What's maintenancing", assetFile: "4d867b245766d1d63de14b4c68626303.svg", rotationCenterX: 4.6454, rotationCenterY: 114.8364 },
      { name: "Rank bar", assetFile: "76d8ad98f27a9a79c7954d27c059a110.svg", rotationCenterX: 187.5384, rotationCenterY: 190.1273 },
      { name: "Rank background", assetFile: "c663724c94839da58b7991d44fb2be7a.svg", rotationCenterX: 279.6706, rotationCenterY: 198.6273 },
      { name: "Rank frame", assetFile: "41b3fdf6a149fc96036a37018ae483f2.svg", rotationCenterX: 266.4699, rotationCenterY: 183.1273 },
      { name: "Rank plate1", assetFile: "773ac6cb6b8b8e897a4a16bc6c6990f2.svg", rotationCenterX: 66.6631, rotationCenterY: 17.5322 },
      { name: "Rank plate2", assetFile: "f4187fcc7f6526e83d15680cc79241b2.svg", rotationCenterX: 66.6631, rotationCenterY: 17.5322 },
      { name: "Rank plate3", assetFile: "45b5dda58be069b9e0cfccc700197ea3.svg", rotationCenterX: 66.6631, rotationCenterY: 17.5322 },
      { name: "Rank plate4", assetFile: "47500dc4fa560de377d286792fae41d8.svg", rotationCenterX: 66.2981, rotationCenterY: 17.5944 },
      { name: "Rank plate5", assetFile: "abc72574aac0332e2828205add76efb8.svg", rotationCenterX: 66.2981, rotationCenterY: 17.5587 },
      { name: "Rank plate6", assetFile: "db79497da8c57d323af8ca614d74c052.svg", rotationCenterX: 66.2981, rotationCenterY: 17.5944 },
      { name: "Rank plate7", assetFile: "120c16c51d73773f045589bfe7127ba0.svg", rotationCenterX: 66.6636, rotationCenterY: 17.5 },
      { name: "Rank plate8", assetFile: "4e9045939315df3c9ef023e84f652b78.svg", rotationCenterX: 66.6636, rotationCenterY: 17.5 },
      { name: "Rank plate9", assetFile: "b6dc0fe3322eabc4ac43a0c1cde47efb.svg", rotationCenterX: 66.6636, rotationCenterY: 17.5 },
      { name: "Rank plate10", assetFile: "d3234dbfb6dc01c7b37f1b455f843006.svg", rotationCenterX: 66.5383, rotationCenterY: 17.5 },
      { name: "Rank plate11", assetFile: "e5991583a7d0eb02f2f6577a88c357e6.svg", rotationCenterX: 66.5383, rotationCenterY: 17.5 },
      { name: "Rank plate12", assetFile: "f3445b0fdb5ae1741c9ec7bc2e5011ab.svg", rotationCenterX: 66.5383, rotationCenterY: 17.5 },
      { name: "Rank plate13", assetFile: "df1ff53ad8dd4f603c5cbc674aba60c5.svg", rotationCenterX: 66.6437, rotationCenterY: 17.6077 },
      { name: "Rank plate14", assetFile: "35e13428a084a41209a96315ddd67887.svg", rotationCenterX: 66.6437, rotationCenterY: 17.6077 },
      { name: "Rank plate15", assetFile: "ad7dcc0f3cd4027b28a0229f06e6e482.svg", rotationCenterX: 66.6437, rotationCenterY: 17.6077 },
      { name: "Tutorial frame", assetFile: "322333129f5bf0e988a7579fd4c6d4de.svg", rotationCenterX: -8.794, rotationCenterY: -122.1459 },
      { name: "Tutorial bar", assetFile: "04acb2298167f15f8d526144b507c0f6.svg", rotationCenterX: -8.794, rotationCenterY: -122.1459 },
      { name: "Tutorial1", assetFile: "c052f7956154391577cec4e95b8a60f0.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial2", assetFile: "6f30759e3c5b5d8a04781e1cb60dce1d.svg", rotationCenterX: -15.4706, rotationCenterY: -124.5913 },
      { name: "Tutorial3", assetFile: "faab80315547d1eb77f62d195ef73bd2.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial4", assetFile: "9acda9762ca529af362f18c71bda67ce.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial5", assetFile: "179f21e76f93588215cfe7a55fcc3ffa.svg", rotationCenterX: -15.6637, rotationCenterY: -124.8161 },
      { name: "Tutorial6", assetFile: "6f99a53cc06a6214845c9d43e6365f9b.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial7", assetFile: "41fc2688fc4b806b34a66f50a4e82574.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial8", assetFile: "2cd7d6651a0b849d1a35a240bfa6d3ab.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Tutorial9", assetFile: "85defba6c6fc319cd06c100ab04b1266.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル1", assetFile: "8e7f39374467ac942a334321552fa5ec.svg", rotationCenterX: -15.4706, rotationCenterY: -124.5913 },
      { name: "チュートリアル2", assetFile: "a79387446f641b837378f39e19af5b2f.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル3", assetFile: "ec48d3612557cdb9098221690ee5d661.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル4", assetFile: "9e2fbd0b3b59022180edb782ef9e8467.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル5", assetFile: "69e341c184b3ad2a88bc830f0b61f81c.svg", rotationCenterX: -15.6637, rotationCenterY: -124.8161 },
      { name: "チュートリアル6", assetFile: "985e15b22ecdea7d838e4c80b23b6f9d.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル7", assetFile: "d04ce9b0eeaf05f5b459c19412eb1a5b.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル8", assetFile: "c855b6f47c99b63dc09b5dcb1cd4b684.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "チュートリアル9", assetFile: "44ba064da515fd109f81723a3848ecfd.svg", rotationCenterX: -15.6637, rotationCenterY: -124.5913 },
      { name: "Mobile control", assetFile: "d45b041f11d011fce26145027e613ee5.svg", rotationCenterX: 91.75, rotationCenterY: 56.1969 },
      { name: "Mobile cursor", assetFile: "7a98389f82d55c8920be254fc800846e.svg", rotationCenterX: 15.5, rotationCenterY: 15.5 },
      { name: "Mobile command", assetFile: "f4abd284266dfc862f98f95fe40cc27c.svg", rotationCenterX: 62, rotationCenterY: 42.1969 },
      { name: "Mobile", assetFile: "c73a763825f46b975d949a1b201cbc88.svg", rotationCenterX: 28.5873, rotationCenterY: 38.0475 },
      { name: "~ウッドポット", assetFile: "c6734d74947b39f359515dd243220374.svg", rotationCenterX: 12.5714, rotationCenterY: 16.5649 },
      { name: "~ストーンゴーレム", assetFile: "66cd17f698bc84a5af44e58f36d50e82.svg", rotationCenterX: 17.5989, rotationCenterY: 18.1562 },
      { name: "~アイアンロケット", assetFile: "df639982cab5341b74fac6b8ce9ac6e0.svg", rotationCenterX: 19.0143, rotationCenterY: 13.1705 },
      { name: "~urukazu", assetFile: "970685c487edf3d61ced70ac498dacfb.svg", rotationCenterX: 20.2859, rotationCenterY: 22.3491 },
      { name: "~Takomaru-s", assetFile: "a0b03cfd39bd98211338d75a40d3d4bc.svg", rotationCenterX: 15.6099, rotationCenterY: 17.8768 },
      { name: "~011208tree", assetFile: "2b7e43dd88a1cad770d96b3ae6569e60.svg", rotationCenterX: 23.5104, rotationCenterY: 24.0081 },
      { name: "~uk-400*", assetFile: "a8f8e31cbf6b8597bfa4dd3850cebb02.svg", rotationCenterX: 19.724, rotationCenterY: 19.724 },
      { name: "~uk-4001", assetFile: "3b4175cc6f842beef7648ac9847a9b57.svg", rotationCenterX: 19.724, rotationCenterY: 19.724 },
      { name: "~uk-4002", assetFile: "e1f68b86fbca3c5b3293847b394a6e8d.svg", rotationCenterX: 19.724, rotationCenterY: 19.724 },
      { name: "*ウッドポット", assetFile: "0907cadc4d809a8f231d89d2fdacf515.svg", rotationCenterX: 116.1185, rotationCenterY: 101.998 },
      { name: "*ストーンゴーレム", assetFile: "86b1fbcefa6fbb740f26c10bc956f854.svg", rotationCenterX: 116.1185, rotationCenterY: 101.9979 },
      { name: "*アイアンロケット", assetFile: "e507b68f2a5e1859a18ffec74c0432ba.svg", rotationCenterX: 116.1185, rotationCenterY: 101.9979 },
      { name: "*ゴールドエレメント", assetFile: "181792f73450edb4ab35cb16787d1bf5.svg", rotationCenterX: 116.1185, rotationCenterY: 102.4624 },
      { name: "*ジェットユニコーン", assetFile: "f868f390202577bb4b1d4297794bf5ba.svg", rotationCenterX: 119.1742, rotationCenterY: 102.4624 },
      { name: "ピストル", assetFile: "60c75ed62073f53ab95b0d4fb0206534.svg", rotationCenterX: 6.4643, rotationCenterY: 5.25 },
      { name: "サイレンサ付ピストル", assetFile: "158ecb784fcd75eb3ecad89b5e8332a6.svg", rotationCenterX: 6.5952, rotationCenterY: 5.6667 },
      { name: "レーザーサイト付ピストル", assetFile: "27acbd6051face5d1cb1a014a732135a.svg", rotationCenterX: 6.4642, rotationCenterY: 5.25 },
      { name: "ハンドガン", assetFile: "3864bc6f43105878317d2b86302c3029.svg", rotationCenterX: 7.0349, rotationCenterY: 6.4676 },
      { name: "テラァシューター", assetFile: "f966e92c0d7a8cabb24d2eefb88fb33c.svg", rotationCenterX: 8.889, rotationCenterY: 10.3204 },
      { name: "リボルバー", assetFile: "90a4b33a7629fc5f927245cc4f52aa35.svg", rotationCenterX: 12.9497, rotationCenterY: 7.7486 },
      { name: "早打ち銃", assetFile: "adf035c3473156e80ae474d43a823b64.svg", rotationCenterX: 9.5291, rotationCenterY: 6.6986 },
      { name: "コンパクトサブマシンガン", assetFile: "edfd7948b0447af56473e190cbe125f9.svg", rotationCenterX: 15.0331, rotationCenterY: 5.8131 },
      { name: "×コンパクトサブマシンガン", assetFile: "d268e9a8166483aca4f8ce0efad60778.svg", rotationCenterX: 14.4179, rotationCenterY: 5.8131 },
      { name: "ウージー", assetFile: "8776cea265d6ec9062c43a8d7ea1e4bb.svg", rotationCenterX: 14.6786, rotationCenterY: 5.8131 },
      { name: "デュアルピストル", assetFile: "9864d12004ea2e3592eef272c9c680b3.svg", rotationCenterX: 6.4643, rotationCenterY: 5.25 },
      { name: "<デュアルピストル", assetFile: "9864d12004ea2e3592eef272c9c680b3.svg", rotationCenterX: 6.4643, rotationCenterY: 5.25 },
      { name: "デュアルショットガン", assetFile: "a3e4fdfb934a1a4b611ba5f75c57eeee.svg", rotationCenterX: 9.7262, rotationCenterY: 6.3571 },
      { name: "<デュアルショットガン", assetFile: "d4a5d6ea3276ee594506b4927eb7cc30.svg", rotationCenterX: 9.7262, rotationCenterY: 6.3571 },
      { name: "BS-000", assetFile: "58c26dbeacae58791e01be553676c3b9.svg", rotationCenterX: 11.8514, rotationCenterY: 8.6284 },
      { name: "<BS-000", assetFile: "58c26dbeacae58791e01be553676c3b9.svg", rotationCenterX: 11.8514, rotationCenterY: 8.6284 },
      { name: "マシンガン", assetFile: "ebe24d93e6b76c937350ff5aa525c332.svg", rotationCenterX: 6.3452, rotationCenterY: 6.25 },
      { name: "スイカSMG", assetFile: "9f150daea8ecbc0b4f34d4ca19d8e880.svg", rotationCenterX: 6.4643, rotationCenterY: 10.8078 },
      { name: "アサルトライフル", assetFile: "03c8be11ab7943b227bcabbdb398ef51.svg", rotationCenterX: 16.1071, rotationCenterY: 5.6667 },
      { name: "ヘビーアサルトライフル", assetFile: "40535bd2c30c0cd2248ab8941ed24c36.svg", rotationCenterX: 23.8929, rotationCenterY: 5.6666 },
      { name: "CS-M", assetFile: "611296c336d504d7eff4f7a1e3c801d1.svg", rotationCenterX: 18.3452, rotationCenterY: 5.6667 },
      { name: "×CS-M", assetFile: "6dcd5605adb736d127c07268df102a01.svg", rotationCenterX: 18.3452, rotationCenterY: 5.6667 },
      { name: "AK-47", assetFile: "8973e31e9cbfd9c3745ff9d986e43ee6.svg", rotationCenterX: 18.75, rotationCenterY: 5.6667 },
      { name: "FA-MAS", assetFile: "4117c0e97ec69cb2293eb0fcc7393f1b.svg", rotationCenterX: 16.7287, rotationCenterY: 5.6052 },
      { name: "ゼンマイ式ライフル", assetFile: "3eca42d3a88c3b460df7c84873880869.svg", rotationCenterX: 16.1071, rotationCenterY: 6.2571 },
      { name: "コインガン", assetFile: "49f7f0031e5d1c5b2e02b36fe5dd7e4a.svg", rotationCenterX: 16.0222, rotationCenterY: 8.3296 },
      { name: "火縄銃", assetFile: "a211f198cb55521b370376d7b7acdc6c.svg", rotationCenterX: 16.1071, rotationCenterY: 5.6833 },
      { name: "セミオートライフル", assetFile: "56a36332c1e860b91ee072ab8e959f66.svg", rotationCenterX: 18.2448, rotationCenterY: 7.6963 },
      { name: "コンバットライフル", assetFile: "b276298670dc4649153abf180cc07b30.svg", rotationCenterX: 16.25, rotationCenterY: 7.625 },
      { name: "ヘキサスコープカスタム", assetFile: "cd6222547a3cd0183596363b30a9f6e0.svg", rotationCenterX: 16.3267, rotationCenterY: 8.7434 },
      { name: "エンジンライフル", assetFile: "2c2cccfdf407098ff0239a03e6569231.svg", rotationCenterX: 16.337, rotationCenterY: 10.278 },
      { name: "×エンジンライフル", assetFile: "253f53b0bfa857a040865ab42620aad8.svg", rotationCenterX: 16.337, rotationCenterY: 10.278 },
      { name: "スナイパーライフル", assetFile: "27d6cda3af67132f076e7e6a45b4eb85.svg", rotationCenterX: 16.1488, rotationCenterY: 5.2917 },
      { name: "レーザーサイト付スナイパーライフル", assetFile: "4090bf2a2fbd2a066965c4b48fd4488c.svg", rotationCenterX: 16.1487, rotationCenterY: 5.2916 },
      { name: "サイレンサ付スナイパーライフル", assetFile: "bc522563274c387fca7e29183bfc7c58.svg", rotationCenterX: 16.1349, rotationCenterY: 5.625 },
      { name: "銛スナイパー", assetFile: "b16aca59683efffdc2ee7ef4f277fc8c.svg", rotationCenterX: 22.4581, rotationCenterY: 6.3957 },
      { name: "シャドウスナイパー", assetFile: "258bc1fd5208bf739ef0d5ba98dd9a15.svg", rotationCenterX: 17.4345, rotationCenterY: 8.4553 },
      { name: "ショットスナイパー", assetFile: "973cc19556402ac3297a20c13164e204.svg", rotationCenterX: 20.9206, rotationCenterY: 5.7694 },
      { name: "レーザーキャノン", assetFile: "8d1d7d66ae9b96b962bcf264f92fd40f.svg", rotationCenterX: 22.714, rotationCenterY: 10.6261 },
      { name: "US-144", assetFile: "29e961b314217abb3888ac83591dee9c.svg", rotationCenterX: 26.7494, rotationCenterY: 6.142 },
      { name: "ショットガン", assetFile: "7a0dd7cb0bb546ccabfc7313f0d5e962.svg", rotationCenterX: 19.4405, rotationCenterY: 6.6667 },
      { name: "タクティカルショットガン", assetFile: "d819442c374b7527212522f671c274d3.svg", rotationCenterX: 19.4405, rotationCenterY: 6.8333 },
      { name: "ダブルバレルショットガン", assetFile: "a10f9f8b0b25e6bf739f55953c732688.svg", rotationCenterX: 19.4405, rotationCenterY: 7.1807 },
      { name: "ロケットランチャー", assetFile: "a85f85ce921a3f7942c16afe585f91e2.svg", rotationCenterX: 22.1612, rotationCenterY: 10.2959 },
      { name: "四連ロケットランチャー", assetFile: "186713a6ed6de03433f001b35f221d55.svg", rotationCenterX: 18.1243, rotationCenterY: 15.0065 },
      { name: "擲弾発射機", assetFile: "a125b0ede57446e4d8d811b2bfa9006a.svg", rotationCenterX: 21.9945, rotationCenterY: 7.202 },
      { name: "ネットランチャー", assetFile: "e978c6abd14d202adc9cc58a89092335.svg", rotationCenterX: 16.8408, rotationCenterY: 14.1875 },
      { name: "バレットミニガン", assetFile: "0ecb4b2565a1a56f4a8a1f814aef8486.svg", rotationCenterX: 17.8851, rotationCenterY: 13.3465 },
      { name: "×バレットミニガン", assetFile: "747f7408503883b9e2a49595a03df211.svg", rotationCenterX: 17.8851, rotationCenterY: 13.3465 },
      { name: "ボールバズーカ", assetFile: "18bff9f19dea5f73dc8fba17145376f4.svg", rotationCenterX: 22.8436, rotationCenterY: 14.1777 },
      { name: "イオンバズーカ", assetFile: "b99f56da274fa9592a313dbadade9d91.svg", rotationCenterX: 15.0216, rotationCenterY: 13.8312 },
      { name: "スノーボールキャノン", assetFile: "82864f758e063d8bfec5bfc6780a4390.svg", rotationCenterX: 14.9852, rotationCenterY: 10.205 },
      { name: "×スノーボールキャノン", assetFile: "f7e397633a2f8f19d334edda794ce345.svg", rotationCenterX: 14.9852, rotationCenterY: 10.205 },
      { name: "ロケットフィスト", assetFile: "df643c422284d465b87d7b4c9abdb46a.svg", rotationCenterX: 18.1243, rotationCenterY: 20.6714 },
      { name: "大剣", assetFile: "f78ecb9218b71889bdccaddfa36e88b9.svg", rotationCenterX: 15.0886, rotationCenterY: 14.6631 },
      { name: "騎士の剣", assetFile: "04b8d71b3f8773feac6b926755a7fcaa.svg", rotationCenterX: 8.297, rotationCenterY: 10.6404 },
      { name: "<騎士の剣", assetFile: "acd5630e8cee2e78ceff15581ca46575.svg", rotationCenterX: 3.8, rotationCenterY: 24.0296 },
      { name: "手榴弾", assetFile: "23bc187824878d2b24edc4f95ae66f7e.svg", rotationCenterX: 4.4999, rotationCenterY: 9.4543 },
      { name: "包帯", assetFile: "9d9aca799c1cf414068709a422defb8e.svg", rotationCenterX: 7.6799, rotationCenterY: 12.3008 },
      { name: "救急箱", assetFile: "69fa2c22d05a4d1e7ecd88b2ee29f826.svg", rotationCenterX: 5.0671, rotationCenterY: 12.8685 },
      { name: "回復スプレー", assetFile: "ce6de225d7621519abeccce33bab431d.svg", rotationCenterX: 8.8063, rotationCenterY: 8.0206 },
      { name: "賢者の石", assetFile: "7bb72ed74454de02c25267833326a66c.svg", rotationCenterX: 4.5419, rotationCenterY: 10.1298 },
      { name: "絆創膏", assetFile: "168176bcad872d452216562b1fb8fdd5.svg", rotationCenterX: 12.4203, rotationCenterY: 20.0453 },
      { name: "マジックインゴット", assetFile: "13d3bd1a72f146c75bd9a0aca9f43728.svg", rotationCenterX: 10.9454, rotationCenterY: 9.4261 },
      { name: "メイジジェム", assetFile: "a43a5105fe53dab737e9d60244b29fb3.svg", rotationCenterX: 10.7483, rotationCenterY: 16.612 },
      { name: "ダークオーブ", assetFile: "c9d0fffdf9f4f75a831b717d15b77557.svg", rotationCenterX: 14.7317, rotationCenterY: 14.7317 },
      { name: "フラッシュボム", assetFile: "ac7d40223a725f8325e63ff0787f888a.svg", rotationCenterX: 35.2246, rotationCenterY: 35.2246 },
      { name: "パワーボム", assetFile: "df98b9c320252c6ea11a40a694b8a366.svg", rotationCenterX: 16.8913, rotationCenterY: 26.2246 },
      { name: "ミニ手榴弾", assetFile: "8c2f23023f203a803d5ffc8ab507cc2a.svg", rotationCenterX: 4.1339, rotationCenterY: 8.4304 },
      { name: "投擲用ナイフ", assetFile: "c08719a9545e455c770833c7da50750c.svg", rotationCenterX: 6.5467, rotationCenterY: 4.5682 },
      { name: "ポイズンチャクラム", assetFile: "1a7f215b870643171070c584a5a90376.svg", rotationCenterX: 7.4231, rotationCenterY: 14.9821 },
      { name: "追尾ミサイル", assetFile: "2fefe8ce7b57eecbad83f7b61bf6a272.svg", rotationCenterX: 8.2714, rotationCenterY: 10.5604 },
      { name: "つらら", assetFile: "7eb00c720a6a37387ccae67804f341f5.svg", rotationCenterX: 12.6042, rotationCenterY: 5.6933 },
      { name: "空の魔導書", assetFile: "dd898ef3128f38d2818733cf321b4029.svg", rotationCenterX: 6.9932, rotationCenterY: 21.0227 },
      { name: "炎の魔導書", assetFile: "c1ea4f57a8dba1f0be629f2c705157ce.svg", rotationCenterX: 33.375, rotationCenterY: 33.375 },
      { name: "×炎の魔導書", assetFile: "21b2fc5a0cde59450ecad3b954559b7c.svg", rotationCenterX: 33.375, rotationCenterY: 33.375 },
      { name: "水晶玉", assetFile: "6bed2f106af3ced07c55250ca402922e.svg", rotationCenterX: 4.0323, rotationCenterY: 17.0652 },
      { name: "マジックスティック", assetFile: "b9730b6983b85be0745da94128b1b20d.svg", rotationCenterX: 10.5973, rotationCenterY: 6.2098 },
      { name: "大地の杖", assetFile: "76b93de8394001ba9d71f22e3e44ada4.svg", rotationCenterX: 14.501, rotationCenterY: 11.0477 },
      { name: "幻夢のハープ", assetFile: "4a8c0a94202c73feeb279da5ffeba384.svg", rotationCenterX: 7.6634, rotationCenterY: 16.9703 },
      { name: "魔法の水", assetFile: "c067d0da8d8227244ba9ae5265932c3a.svg", rotationCenterX: -5.0851, rotationCenterY: 16.0326 },
      { name: "自然の奇跡", assetFile: "524feb3db87d76a1eb16b7ebe6f76910.svg", rotationCenterX: 8.3509, rotationCenterY: 9.498 },
      { name: "ラピッドレーザー", assetFile: "931160aed6c7a83c5db623d8d1373061.svg", rotationCenterX: 25.1779, rotationCenterY: 12.5595 },
      { name: "TM-016", assetFile: "10db467d6dc37964dfa0b777a4774d35.svg", rotationCenterX: 13.6253, rotationCenterY: 19.6014 },
      { name: "JJ-100", assetFile: "36ef8eae1e24e772ff552d037b464886.svg", rotationCenterX: 28.0268, rotationCenterY: 12.537 },
      { name: "BP-080", assetFile: "e69e07a4f1ecb3208531472ae9bfa04d.svg", rotationCenterX: 8.8085, rotationCenterY: 18.8461 },
      { name: "モロトフカクテル", assetFile: "91a2fd9e651e2432f97945456b1bb19d.svg", rotationCenterX: 3.744, rotationCenterY: 5.6896 },
      { name: "サンライトボム", assetFile: "23c57565624e8b1fa0d21ec2496b6fc3.svg", rotationCenterX: 3.871, rotationCenterY: 14.4124 },
      { name: "トリック", assetFile: "2c47382a46fba89222daec4f48abb09c.svg", rotationCenterX: 8.7179, rotationCenterY: 18.5284 },
      { name: "トリート", assetFile: "be1e267dcb57e5e7722681510482f3ce.svg", rotationCenterX: 8.7179, rotationCenterY: 18.5284 },
      { name: "幸福のポーチ", assetFile: "3a2cfe3f330d52c10d82c0c57119329d.svg", rotationCenterX: 6.9934, rotationCenterY: 10.0252 },
      { name: "アイスブーツ", assetFile: "0b08a87bf26691ab22142b2efb915ef3.svg", rotationCenterX: 5.5167, rotationCenterY: 18.2958 },
      { name: "ポテトマッシャー", assetFile: "3e16cec47a9c42afe99e86c3f700971d.svg", rotationCenterX: 11.7097, rotationCenterY: 7.4457 },
      { name: "強化型ポテトマッシャー", assetFile: "4b3c025e87635ddbb0df7d0c226a483f.svg", rotationCenterX: 10.093, rotationCenterY: 14.9364 },
      { name: "地雷", assetFile: "44a395671ac35f67d24dfa048df73e3f.svg", rotationCenterX: 9.8221, rotationCenterY: 17.2004 },
      { name: "Sマイン", assetFile: "44745698c52d3d4552cb55cd2c7a22d2.svg", rotationCenterX: 8.3552, rotationCenterY: 8.4287 },
      { name: "ファイヤーマイン", assetFile: "6336ab9c4826bbaac7c48511e7599068.svg", rotationCenterX: 10.111, rotationCenterY: 15.8433 },
      { name: "パワーマイン", assetFile: "92dc431ecae5a9efcfff9388eda0f202.svg", rotationCenterX: 7.2134, rotationCenterY: 15.2848 },
      { name: "スモークマイン", assetFile: "c432bd2449f42f34392e2d343ba79310.svg", rotationCenterX: 3.2778, rotationCenterY: 13.2851 },
      { name: "レーザートラップ", assetFile: "b474cc52b8a8caec7f0709f339da5bdf.svg", rotationCenterX: 9.8563, rotationCenterY: 10.4032 },
      { name: "かまくら", assetFile: "7a00454df7f93ff2d850aa79da5f5be1.svg", rotationCenterX: 9.0699, rotationCenterY: 17.8586 },
      { name: "クレイモア", assetFile: "ba5953021362b39f3400330224edb0a6.svg", rotationCenterX: 13.7343, rotationCenterY: 14.5588 },
      { name: "スイッチボム", assetFile: "9f034ed7be91fe146526fb257316c747.svg", rotationCenterX: 9.5193, rotationCenterY: 15.8327 },
      { name: "護身のポーション", assetFile: "58a18de4c961b2126b997a8df9530817.svg", rotationCenterX: 8.4953, rotationCenterY: 15.1544 },
      { name: "アーマーポーション", assetFile: "94ecdc63ac0188135ea8025ddb33e6c9.svg", rotationCenterX: 7.2564, rotationCenterY: 13.13 },
      { name: "視界ポーション", assetFile: "d96a5ae801d79a358cd474ca1e718978.svg", rotationCenterX: 7.7755, rotationCenterY: 12.1448 },
      { name: "灯台", assetFile: "2abeee26db4aef9413ead17d8b327713.svg", rotationCenterX: 11.366, rotationCenterY: 10.9469 },
      { name: "バッテリー", assetFile: "981ccddcd76bcca9793370ef174c6d2b.svg", rotationCenterX: 11.3431, rotationCenterY: 9.7688 },
      { name: "雷の塔", assetFile: "80f9223678c7428789fc349f0451496e.svg", rotationCenterX: 9.4712, rotationCenterY: 14.1702 },
      { name: "爆破の塔", assetFile: "f0710d1903435f5b002e85e560c13d5d.svg", rotationCenterX: 4.9099, rotationCenterY: 12.5604 },
      { name: "ライフクリスタル", assetFile: "7095be532306a03423e002ad60ac83d2.svg", rotationCenterX: 18.0251, rotationCenterY: 23.4286 },
      { name: "お祓い棒", assetFile: "a8bf61912c8b11c8d97bfec95df0884b.svg", rotationCenterX: 5.7374, rotationCenterY: 35.1722 },
      { name: "力のポーション", assetFile: "313dd7e66deca3b5c7c0be41df199ce6.svg", rotationCenterX: 13.9741, rotationCenterY: 13.2251 },
      { name: "力の塗り薬", assetFile: "f6b026163a0a3b91d22f6ddfa78963b2.svg", rotationCenterX: 6.4352, rotationCenterY: 10.2225 },
      { name: "スパークリングドリンク", assetFile: "3d42d5d43a0cb2e798bc2f3f4485025f.svg", rotationCenterX: 6.1411, rotationCenterY: 15.2343 },
      { name: "ソードポーション", assetFile: "d62888aaeaecf0abc47617c218baf989.svg", rotationCenterX: 7.648, rotationCenterY: 13.2576 },
      { name: "力の祭壇", assetFile: "c9a28501b54560d9ce1e7351feab02c1.svg", rotationCenterX: 9.9718, rotationCenterY: 20.9036 },
      { name: "リジェネタブレット", assetFile: "ec69a41aedcef8bbd0311bed1f973931.svg", rotationCenterX: 6.5552, rotationCenterY: 10.4082 },
      { name: "シェアパック", assetFile: "bf005b6632ae8c5177eb0c4d628d6aee.svg", rotationCenterX: 8.4768, rotationCenterY: 13.3243 },
      { name: "シェアバリア", assetFile: "ce9866072a61a1549573fab5da9a5436.svg", rotationCenterX: 10.7536, rotationCenterY: 10.7536 },
      { name: "クイックガード", assetFile: "b4233793fba1e381c96be98a1230bea0.svg", rotationCenterX: 16.9687, rotationCenterY: 8.1434 },
      { name: "ラージガード", assetFile: "4d49f8ad61ddb5994c63a927bcc25f76.svg", rotationCenterX: 11.4381, rotationCenterY: 11.0082 },
      { name: "サークルガード", assetFile: "7358ef677ed4e0f61684f792110e6506.svg", rotationCenterX: 9.6191, rotationCenterY: 20.2084 },
      { name: "ウォールガード", assetFile: "c5549f2db392d5d37aef4e4bca8e4eab.svg", rotationCenterX: 10.0749, rotationCenterY: 15.4579 },
      { name: "レーザーガード", assetFile: "dc6c5510b204e7938935649aea93ba73.svg", rotationCenterX: 10.1936, rotationCenterY: 16.3508 },
      { name: "ポイズンガード", assetFile: "3f4632681e5d790008bc0989d375bef1.svg", rotationCenterX: 8.2948, rotationCenterY: 12.4177 },
      { name: "ステルスガード", assetFile: "56bfe63171128b46ddcfb49dbc6766a2.svg", rotationCenterX: 7.9569, rotationCenterY: 11.917 },
      { name: "アキュレートスナイパー", assetFile: "bdd17a7fbaf1ef879605de5207e13d85.svg", rotationCenterX: 21.8863, rotationCenterY: 5.4167 },
      { name: "@ピストル", assetFile: "020d793c2a0c6c517dc22698b9a93441.svg", rotationCenterX: 14.4989, rotationCenterY: 16.5077 },
      { name: "@サイレンサ付ピストル", assetFile: "f68209a39a15297240844ff36ca77da4.svg", rotationCenterX: 16.3092, rotationCenterY: 16.7308 },
      { name: "@レーザーサイト付ピストル", assetFile: "d53eee4b3d19f557d979f736c3f38965.svg", rotationCenterX: 15.0719, rotationCenterY: 16.7398 },
      { name: "@ハンドガン", assetFile: "087f19bbe68a1f79e8dae68b765277d4.svg", rotationCenterX: 18.3682, rotationCenterY: 19.8808 },
      { name: "@テラァシューター", assetFile: "ea084c40d3f3f422f6fd3371c8006c41.svg", rotationCenterX: 17.2052, rotationCenterY: 14.5325 },
      { name: "@リボルバー", assetFile: "fa9394e78de16b198cb37e5565ac9760.svg", rotationCenterX: 15.2595, rotationCenterY: 16.8861 },
      { name: "@早打ち銃", assetFile: "605082efb36c6a312e3c431db9eccbb6.svg", rotationCenterX: 17.1207, rotationCenterY: 16.9164 },
      { name: "@コンパクトサブマシンガン", assetFile: "0a93cf6c68b4c88194266794b4a5d2bc.svg", rotationCenterX: 17.2913, rotationCenterY: 18.4828 },
      { name: "@ウージー", assetFile: "53081457927bd776d0235562ff6e1580.svg", rotationCenterX: 16.0748, rotationCenterY: 17.5772 },
      { name: "@デュアルピストル", assetFile: "d6b86720b9ce860f59a271f15796c750.svg", rotationCenterX: 19.6006, rotationCenterY: 16.3899 },
      { name: "@デュアルショットガン", assetFile: "b57edd0a42caf573ad3d3877070b1247.svg", rotationCenterX: 19.3731, rotationCenterY: 17.3959 },
      { name: "@マシンガン", assetFile: "dec7e02405558f04077f42680c953c5f.svg", rotationCenterX: 13.1188, rotationCenterY: 15.3182 },
      { name: "@スイカSMG", assetFile: "c630d48cb1387df49facc3054c06d26b.svg", rotationCenterX: 19.1604, rotationCenterY: 18.7881 },
      { name: "@バーストサブマシンガン", assetFile: "94a9b2a49ddb23c51f8482f062d87f70.svg", rotationCenterX: 12.5794, rotationCenterY: 13.9244 },
      { name: "@アサルトライフル", assetFile: "f73acf98e6879b7f2614bb2e17755aee.svg", rotationCenterX: 16.2482, rotationCenterY: 16.6653 },
      { name: "@ヘビーアサルトライフル", assetFile: "340c635c31b9d5569cb9dbd0a690fc44.svg", rotationCenterX: 17.3414, rotationCenterY: 16.9337 },
      { name: "@CS-M", assetFile: "d9e8eeb1ff653a3aa26793c9555f4a20.svg", rotationCenterX: 18.1881, rotationCenterY: 18.2336 },
      { name: "@AK-47", assetFile: "67f32db2ab15bcb88e7dba49b0d43572.svg", rotationCenterX: 20.3125, rotationCenterY: 20.3125 },
      { name: "@FA-MAS", assetFile: "70873f34baa6debe780a41c528a5a324.svg", rotationCenterX: 17.7997, rotationCenterY: 16.5371 },
      { name: "@ゼンマイ式ライフル", assetFile: "2733232bd6e8622851f4649b09b06092.svg", rotationCenterX: 19.7587, rotationCenterY: 20.2294 },
      { name: "@コインガン", assetFile: "eb2cc0e5d1302c92e0eabdf34cc3e4fc.svg", rotationCenterX: 15.4297, rotationCenterY: 17.8685 },
      { name: "@火縄銃", assetFile: "eea3854468a63af6ebee6a8aa4b30970.svg", rotationCenterX: 17.1919, rotationCenterY: 15.9747 },
      { name: "@セミオートライフル", assetFile: "be67c2d28842fa813c7068a972806b56.svg", rotationCenterX: 18.4177, rotationCenterY: 13.7456 },
      { name: "@コンバットライフル", assetFile: "1dac335094d5acca69b49ee5f419d8b3.svg", rotationCenterX: 17.3413, rotationCenterY: 16.1261 },
      { name: "@ヘキサスコープカスタム", assetFile: "f34e14af00ae4a499f9e67e430bc2df2.svg", rotationCenterX: 18.0345, rotationCenterY: 16.7254 },
      { name: "@エンジンライフル", assetFile: "858cd393e5dfaa47a2070fe07c4aede7.svg", rotationCenterX: 18.9525, rotationCenterY: 16.7703 },
      { name: "@スナイパーライフル", assetFile: "e424cf450b84f20538881d079d0265aa.svg", rotationCenterX: 17.5301, rotationCenterY: 15.4504 },
      { name: "@レーザーサイト付スナイパーライフル", assetFile: "789cf6b21d93d693b0ada2f8e10cea51.svg", rotationCenterX: 17.5301, rotationCenterY: 15.5685 },
      { name: "@サイレンサ付スナイパーライフル", assetFile: "e20d08302abeb72609f6d0e9f064d11b.svg", rotationCenterX: 18.4676, rotationCenterY: 15.4884 },
      { name: "@銛スナイパー", assetFile: "300c2bb9feff7b09e51b9f4ffc13bf0a.svg", rotationCenterX: 18.8817, rotationCenterY: 17.2397 },
      { name: "@シャドウスナイパー", assetFile: "2a3e71efdab2708aae384741e8087ac5.svg", rotationCenterX: 17.5107, rotationCenterY: 16.1123 },
      { name: "@ショットスナイパー", assetFile: "920bc1c0021fb30adae6698089250fc6.svg", rotationCenterX: 18.8599, rotationCenterY: 18.72 },
      { name: "@レーザーキャノン", assetFile: "e9fdef83a80fc486fa248214a6df09c6.svg", rotationCenterX: 19.2256, rotationCenterY: 17.4632 },
      { name: "@US-144", assetFile: "09a264be037872bea74ea05eb4975182.svg", rotationCenterX: 31.871, rotationCenterY: 25.3082 },
      { name: "@ショットガン", assetFile: "ad012f4efa45cea6ff421f4a1826e9d6.svg", rotationCenterX: 17.391, rotationCenterY: 15.4816 },
      { name: "@タクティカルショットガン", assetFile: "56e690cbc4b8773fac64e65d1342df3d.svg", rotationCenterX: 15.6762, rotationCenterY: 15.6831 },
      { name: "@ダブルバレルショットガン", assetFile: "b91c3545d1d39efbe424906012732cfa.svg", rotationCenterX: 17.5103, rotationCenterY: 16.8199 },
      { name: "@ロケットランチャー", assetFile: "19ed6120402cc2459782d43f7feb1bf6.svg", rotationCenterX: 17.495, rotationCenterY: 19.0963 },
      { name: "@四連ロケットランチャー", assetFile: "fc8b28ce4fd3311077ca405d911583f6.svg", rotationCenterX: 18.101, rotationCenterY: 16.9558 },
      { name: "@擲弾発射機", assetFile: "c891366f09390fb5c8a432e549638e97.svg", rotationCenterX: 17.1593, rotationCenterY: 16.5597 },
      { name: "@ネットランチャー", assetFile: "2f748798128dd77cc2808a7f8aea5f53.svg", rotationCenterX: 16.7996, rotationCenterY: 17.7512 },
      { name: "@バレットミニガン", assetFile: "dbab68e5b3aa8acf039b07d0b1f1b549.svg", rotationCenterX: 18.3462, rotationCenterY: 16.342 },
      { name: "@ボールバズーカ", assetFile: "db6b622c1f2817e8dac142b19f3854e3.svg", rotationCenterX: 19.0212, rotationCenterY: 19.9839 },
      { name: "@イオンバズーカ", assetFile: "78a904c546ef2abc1d133d92bfd45c8f.svg", rotationCenterX: 21.5006, rotationCenterY: 18.8006 },
      { name: "@スノーボールキャノン", assetFile: "2598a91455adf4796fc92ec0d7b52be3.svg", rotationCenterX: 18.7048, rotationCenterY: 17.5796 },
      { name: "@大剣", assetFile: "ab204157d68bf341758eee0a5910b394.svg", rotationCenterX: 18.2273, rotationCenterY: 16.9697 },
      { name: "@騎士の剣", assetFile: "8af2f947eeb860f9a62baeb6cccfc778.svg", rotationCenterX: 16.3647, rotationCenterY: 16.2755 },
      { name: "@空の魔導書", assetFile: "1ee1664cb00117fa407a492f5d3f62b8.svg", rotationCenterX: 14.7917, rotationCenterY: 17.5034 },
      { name: "@炎の魔導書", assetFile: "e651bb486a6696803e0652be01fa4c25.svg", rotationCenterX: 20.9211, rotationCenterY: 20.9211 },
      { name: "@水晶玉", assetFile: "88dc15f5e8095a8f3d6e4889d01749af.svg", rotationCenterX: 17.0652, rotationCenterY: 14.2642 },
      { name: "@マジックスティック", assetFile: "80d7dcff87ae412cdac33f6d993aef0b.svg", rotationCenterX: 19.558, rotationCenterY: 18.268 },
      { name: "@幻夢のハープ", assetFile: "befa5b05cf888bf10862cd3e157b9d6f.svg", rotationCenterX: 18.1535, rotationCenterY: 19.1551 },
      { name: "@大地の杖", assetFile: "7d8597ae03ecf1c763320c0d88ef1510.svg", rotationCenterX: 13.4283, rotationCenterY: 14.5135 },
      { name: "@魔法の水", assetFile: "ea4d9d1772612031240800dda1ab8cc9.svg", rotationCenterX: 16.0326, rotationCenterY: 16.6093 },
      { name: "@自然の奇跡", assetFile: "802b7db10750c3c060752f19053a244b.svg", rotationCenterX: 16.7931, rotationCenterY: 16.7767 },
      { name: "@ラピッドレーザー", assetFile: "512185f92a9c01e1f0fc3ecaca57fe97.svg", rotationCenterX: 15.0719, rotationCenterY: 17.9327 },
      { name: "@TM-016", assetFile: "72926e78360915445faab76dad93ed22.svg", rotationCenterX: 21.057, rotationCenterY: 27.1253 },
      { name: "@JJ-100", assetFile: "c688ebd73e9b558b15bfd830adb9febf.svg", rotationCenterX: 24.9893, rotationCenterY: 25.0175 },
      { name: "@BS-000", assetFile: "d3698a8e5fe7bb353379c9b1671926ec.svg", rotationCenterX: 28.3791, rotationCenterY: 22.0385 },
      { name: "@BP-080", assetFile: "88b215ad6eccaae66c5bc5847bf3dcdd.svg", rotationCenterX: 17.2784, rotationCenterY: 22.8807 },
      { name: "@手榴弾", assetFile: "9a7c4f682ac8a1c1a02b31102f7bbdb0.svg", rotationCenterX: 20.0806, rotationCenterY: 20.0806 },
      { name: "@ミニ手榴弾", assetFile: "d4577642e9813a1d88a1ba67f0f0e812.svg", rotationCenterX: 15.9762, rotationCenterY: 14.8552 },
      { name: "@フラッシュボム", assetFile: "a4565558021d839cfb1d95002d7540a9.svg", rotationCenterX: 35.2246, rotationCenterY: 35.2246 },
      { name: "@パワーボム", assetFile: "d83d5ede1a7fe5b311fdd5937e3a03b6.svg", rotationCenterX: 17.6369, rotationCenterY: 16.6547 },
      { name: "@ポテトマッシャー", assetFile: "7de9395f72f732fa4a1835fe3b542fec.svg", rotationCenterX: 17.0793, rotationCenterY: 17.0725 },
      { name: "@強化型ポテトマッシャー", assetFile: "2fdf000e7f29d9441ce73be3647ad98e.svg", rotationCenterX: 17.6889, rotationCenterY: 18.2224 },
      { name: "@モロトフカクテル", assetFile: "041552b9e66d4ed8003e0d176d9039f4.svg", rotationCenterX: 17.4113, rotationCenterY: 14.1234 },
      { name: "@サンライトボム", assetFile: "4d253b80eafc4d6dc426345b82f5d261.svg", rotationCenterX: 14.6051, rotationCenterY: 17.1654 },
      { name: "@トリック", assetFile: "3c31a3ad5edbd520d51f331ade62ac8a.svg", rotationCenterX: 19.7766, rotationCenterY: 20.3106 },
      { name: "@投擲用ナイフ", assetFile: "bd1804fc5574d0a7dbb596ecec4aa822.svg", rotationCenterX: 16.9791, rotationCenterY: 14.4891 },
      { name: "@ポイズンチャクラム", assetFile: "21c740de2f5e30bc3e3fbe5144f89f6b.svg", rotationCenterX: 15.0149, rotationCenterY: 14.8311 },
      { name: "@追尾ミサイル", assetFile: "6c10ec4d019bb9f9d4e389d564f051b4.svg", rotationCenterX: 20.4935, rotationCenterY: 20.1011 },
      { name: "@つらら", assetFile: "329009adc5ab1a8e53f6f5d31495373c.svg", rotationCenterX: 17.6488, rotationCenterY: 18.3114 },
      { name: "@ミニタンク", assetFile: "75d0a3ec87b4812040ec65b9eee3a1b3.svg", rotationCenterX: 17.8065, rotationCenterY: 15.1805 },
      { name: "@地雷", assetFile: "6ba54e7275a05d421a12683388108ced.svg", rotationCenterX: 15.4788, rotationCenterY: 15.4788 },
      { name: "@Sマイン", assetFile: "7d20da483b0bc60b90a87d775dc49285.svg", rotationCenterX: 15.3969, rotationCenterY: 15.4906 },
      { name: "@ファイヤーマイン", assetFile: "712a622d0c69241142e155187a4788fb.svg", rotationCenterX: 17.3456, rotationCenterY: 18.4246 },
      { name: "@パワーマイン", assetFile: "e31c038c3ffb91e401e64be5d6140345.svg", rotationCenterX: 14.2134, rotationCenterY: 14.2134 },
      { name: "@スモークマイン", assetFile: "ab0ae08a3f74e370ce99cbcfabaa351d.svg", rotationCenterX: 13.8047, rotationCenterY: 14.0089 },
      { name: "@レーザートラップ", assetFile: "aef129c9aec8f93e9cc54ad511689de7.svg", rotationCenterX: 15.6528, rotationCenterY: 15.5248 },
      { name: "@かまくら", assetFile: "68267c30323022007e4763258f6547b0.svg", rotationCenterX: 17.8586, rotationCenterY: 16.4403 },
      { name: "@クレイモア", assetFile: "b6ea5bfa7d2b6edfc4ca765de893948b.svg", rotationCenterX: 15.038, rotationCenterY: 17.3148 },
      { name: "@包帯", assetFile: "a4d5a8a51b031eed70a8d4dab882c028.svg", rotationCenterX: 24.5866, rotationCenterY: 24.5866 },
      { name: "@救急箱", assetFile: "695bcc6e700b257ddd36003a5bf68553.svg", rotationCenterX: 16.9042, rotationCenterY: 16.4462 },
      { name: "@シェアパック", assetFile: "6eafc8a234e5707a1f359cfe5c04a7ef.svg", rotationCenterX: 15.1294, rotationCenterY: 16.6412 },
      { name: "@賢者の石", assetFile: "1197f01f923f8f7e4534741bcbde85d9.svg", rotationCenterX: 16.0121, rotationCenterY: 17.0539 },
      { name: "@絆創膏", assetFile: "5e04139370a9902ecc283a5902efc042.svg", rotationCenterX: 15.75, rotationCenterY: 15.75 },
      { name: "@マジックインゴット", assetFile: "b6132faa8cc308ea4a4f8fe1a47c8ce6.svg", rotationCenterX: 19.043, rotationCenterY: 12.5228 },
      { name: "@メイジジェム", assetFile: "64a7adccc9f85209074a106a4e2dbe89.svg", rotationCenterX: 20.958, rotationCenterY: 20.958 },
      { name: "@ダークオーブ", assetFile: "eddf658a2ccd556134c8552d2b9e6373.svg", rotationCenterX: 20.958, rotationCenterY: 20.958 },
      { name: "@マジックワープ", assetFile: "9ce6c65c4444f2b9ead7e54c23d5a614.svg", rotationCenterX: 15.5771, rotationCenterY: 16.6438 },
      { name: "@シェアバリア", assetFile: "fa721771421f196b2fe9175a1726743f.svg", rotationCenterX: 19.721, rotationCenterY: 18.9998 },
      { name: "@回復スプレー", assetFile: "51b370e649aa9bbe541fca87f183cbb6.svg", rotationCenterX: 17.9561, rotationCenterY: 18.0012 },
      { name: "@リジェネタブレット", assetFile: "f1936c83dd8fee2a478f4b9c5891f10c.svg", rotationCenterX: 11.8367, rotationCenterY: 15.7025 },
      { name: "@護身のポーション", assetFile: "09356376347733e1f8e3f0ce7939cea9.svg", rotationCenterX: 15.8672, rotationCenterY: 15.8413 },
      { name: "@アーマーポーション", assetFile: "e2cd7a33f4565f150538430053a147bc.svg", rotationCenterX: 14.5116, rotationCenterY: 14.691 },
      { name: "@視界ポーション", assetFile: "bfee3c4cc9ae75c47390ae16c02c832a.svg", rotationCenterX: 13.4242, rotationCenterY: 17.1088 },
      { name: "@灯台", assetFile: "6e263d372d1707c751f77dbc2d94b73d.svg", rotationCenterX: 9.2368, rotationCenterY: 19.8229 },
      { name: "@バッテリー", assetFile: "afcac76eb6136136e13f6b88052cde90.svg", rotationCenterX: 16.7681, rotationCenterY: 16.7681 },
      { name: "@雷の塔", assetFile: "62e420e0cb14ab9c526a6a336de65dd8.svg", rotationCenterX: 11.4545, rotationCenterY: 19.7212 },
      { name: "@爆破の塔", assetFile: "6883ba8c41509b6d30018da33242e917.svg", rotationCenterX: 19.6284, rotationCenterY: 23.0842 },
      { name: "@ライフクリスタル", assetFile: "cf2980df2ccdd6cc507b17f675f1ac0d.svg", rotationCenterX: 21.1667, rotationCenterY: 16.6561 },
      { name: "@お祓い棒", assetFile: "c746e23a6327d13996bdb589813fbf94.svg", rotationCenterX: 16.777, rotationCenterY: 16.2898 },
      { name: "@力の塗り薬", assetFile: "bd3d4ee00fcc96f4d1e1c5573f19ca7b.svg", rotationCenterX: 10.9234, rotationCenterY: 16.5174 },
      { name: "@スパークリングドリンク", assetFile: "70a4f3a1684baa5cb494e14225e17ea2.svg", rotationCenterX: 14.3686, rotationCenterY: 15.9535 },
      { name: "@ソードポーション", assetFile: "16d14ef83c494c0619e74533e2702191.svg", rotationCenterX: 14.5116, rotationCenterY: 14.691 },
      { name: "@トリート", assetFile: "fe2a12ca40532ac7154d9518ace8410d.svg", rotationCenterX: 20.1594, rotationCenterY: 18.9059 },
      { name: "@幸福のポーチ", assetFile: "76f16dff111357184fed2760a1d18d32.svg", rotationCenterX: 13.3882, rotationCenterY: 15.4319 },
      { name: "@アイスブーツ", assetFile: "8ca3796ea9f6059f197f5c61a0876a48.svg", rotationCenterX: 19.3236, rotationCenterY: 15.8494 },
      { name: "@力の祭壇", assetFile: "326a9f543fb0b1b3087ab888093f9b8d.svg", rotationCenterX: 13.7277, rotationCenterY: 16.1966 },
      { name: "@クイックガード", assetFile: "6c4161dbebf5103682b17aa9a8a15e2b.svg", rotationCenterX: 17.0075, rotationCenterY: 17.0075 },
      { name: "@ラージガード", assetFile: "2e119a7c47c3044042cb5ed805fd741a.svg", rotationCenterX: 17.8562, rotationCenterY: 17.8589 },
      { name: "@サークルガード", assetFile: "ed6e96152157260c82adc9e5c048f6cc.svg", rotationCenterX: 19.8506, rotationCenterY: 19.9772 },
      { name: "@ウォールガード", assetFile: "de92364c1229ad827edec91168109228.svg", rotationCenterX: 18.022, rotationCenterY: 19.6433 },
      { name: "@レーザーガード", assetFile: "4066affc0c6d98bf07055f79d2215865.svg", rotationCenterX: 18.5459, rotationCenterY: 18.5459 },
      { name: "@ポイズンガード", assetFile: "4467c20c687846e3be486624e07ee057.svg", rotationCenterX: 18.4137, rotationCenterY: 18.9137 },
      { name: "@ステルスガード", assetFile: "3185d3e6c4a74d21b871c4b60f7dd505.svg", rotationCenterX: 17.9166, rotationCenterY: 19.9166 },
      { name: "@アキュレートスナイパー", assetFile: "04b7f6853538b37a2975c01b39abf834.svg", rotationCenterX: 16.9022, rotationCenterY: 19.1714 },
      { name: "@シールドキャノン", assetFile: "6a7665b28bff49bc070df93403c197a3.svg", rotationCenterX: 20.3643, rotationCenterY: 20.9115 },
      { name: "@シールドバッシュ", assetFile: "fa4ed05b41ddbf107a6169fae549a203.svg", rotationCenterX: 19.7776, rotationCenterY: 21.2593 },
      { name: "@シールドファンネル", assetFile: "bca028dd1c0c402bee24919750e5ba11.svg", rotationCenterX: 15.404, rotationCenterY: 15.0201 },
      { name: "@戦車主砲", assetFile: "879d3608a90bbab62333db7c15a5b9a2.svg", rotationCenterX: 55.1744, rotationCenterY: 20.31 },
      { name: "@戦車重機関銃", assetFile: "975761c1d41c954f8278ff3ecc075591.svg", rotationCenterX: 19.7207, rotationCenterY: 16.2014 },
      { name: "@戦車発火弾", assetFile: "de12763e8b22136e4dae33a134b78ef4.svg", rotationCenterX: 20.4666, rotationCenterY: 20.8741 },
      { name: "@怒り", assetFile: "b269f10ebac8111375fffa99ac15c7ad.svg", rotationCenterX: 18.1684, rotationCenterY: 18.1474 },
      { name: "@オーバークロック", assetFile: "3b0fee720cc86449c3931f188d249b0c.svg", rotationCenterX: 20.3492, rotationCenterY: 20.8515 },
      { name: "@狙撃ワープ", assetFile: "e9c49b3158419dbfdf9fbf2fce2961ae.svg", rotationCenterX: 21.2, rotationCenterY: 21.2 },
      { name: "@落石注意", assetFile: "ceff2ccb8a6e2624632be33f9e34e9a1.svg", rotationCenterX: 18.5501, rotationCenterY: 20.572 },
      { name: "@トゲトゲブースト", assetFile: "e45fbff4abff94f91817072cf0ce2762.svg", rotationCenterX: 18.5035, rotationCenterY: 20.3415 },
      { name: "@スーパーバリア", assetFile: "8ec3c3e65e8f32de175423f7f117c214.svg", rotationCenterX: 18.865, rotationCenterY: 18.8472 },
      { name: "@煙玉", assetFile: "a34f7c58fabfa3c967c16e118a7de60a.svg", rotationCenterX: 18.1177, rotationCenterY: 16.202 },
      { name: "@マキビシショット", assetFile: "ddad9e252987e840bc7134102b21b0cb.svg", rotationCenterX: 19.2858, rotationCenterY: 20.4116 },
      { name: "@ライトニングダッシュ", assetFile: "30dc3bdfdd0f020d10b7e2d5bbbd3740.svg", rotationCenterX: 20.159, rotationCenterY: 20.2522 },
      { name: "@アサシン", assetFile: "06f10ab8ce13183c9cf4b7592d266af1.svg", rotationCenterX: 20.8455, rotationCenterY: 20.8455 },
      { name: "@魔改造", assetFile: "5fe43aafb06fa92fa53d837a36150c32.svg", rotationCenterX: 20.3492, rotationCenterY: 20.8515 },
      { name: "@近接カウンター", assetFile: "dc39b83ccb2601a87a629cc8a6772feb.svg", rotationCenterX: 21.2206, rotationCenterY: 21.2206 },
      { name: "@デストロイヤー", assetFile: "f9f2066664e6695c0e614f7ac9a3d61a.svg", rotationCenterX: 21.9573, rotationCenterY: 20.4745 },
      { name: "@ヒーリングゾーン", assetFile: "71b1b128af74b227cb96771c8899c5bc.svg", rotationCenterX: 13.616, rotationCenterY: 18.5667 },
      { name: "@神秘のトーテム", assetFile: "42788eb69ee0cba735f2ac0dc28e34fb.svg", rotationCenterX: 10.0576, rotationCenterY: 19.0394 },
      { name: "@羽衣の加護", assetFile: "fa342b6bc7dd7e5f36519840230a8f55.svg", rotationCenterX: 21.4581, rotationCenterY: 19.9247 },
      { name: "@破壊レーザー", assetFile: "532aeb7822ad515f41b08e3d83b647b8.svg", rotationCenterX: 17.1983, rotationCenterY: 14.2892 },
      { name: "@死神の鎌", assetFile: "3322d7b16ad47a8fca06acb02f564f1c.svg", rotationCenterX: 18.484, rotationCenterY: 18.0914 },
      { name: "@弾薬箱", assetFile: "3bd851159b75401cb8cf2221d8105678.svg", rotationCenterX: 17.655, rotationCenterY: 17.315 },
      { name: "@ハロウィンの魂", assetFile: "f246552c27b6a67f54393d62e0a5987c.svg", rotationCenterX: 14.4609, rotationCenterY: 19.8237 },
      { name: "@スノードーム", assetFile: "98177f253a3f383e594d89fbd115a0e3.svg", rotationCenterX: 20.4248, rotationCenterY: 20.4248 },
      { name: "@ゴ棒", assetFile: "3e1154f4d9e1e33ddd58c3bead702edb.svg", rotationCenterX: 16.1745, rotationCenterY: 19.0893 },
      { name: "@KIPI", assetFile: "1869d7052fc516e8c7b025bdf0503710.svg", rotationCenterX: 15.5317, rotationCenterY: 17.8954 },
      { name: "+シールドキャノン", assetFile: "6a7665b28bff49bc070df93403c197a3.svg", rotationCenterX: 20.3643, rotationCenterY: 20.9115 },
      { name: "+戦車", assetFile: "8b13a26df63fd5880f291b095e64b08f.svg", rotationCenterX: 47.1323, rotationCenterY: 21.6602 },
      { name: "テラァシューター見た目", assetFile: "1a7ced583fcceb6abb496bf1213783a5.svg", rotationCenterX: 20.3723, rotationCenterY: 5.2749 },
      { name: ":スイカSMG", assetFile: "6e36c074bbf9b6bce805da58946bdc7c.svg", rotationCenterX: 19.2433, rotationCenterY: 4.2045 },
      { name: ":AK-47", assetFile: "af72a2f70234fe13569d34fddc1f7633.svg", rotationCenterX: 55.3345, rotationCenterY: 5.0542 },
      { name: ":FA-MAS", assetFile: "c8ce59471a44bca3a79b90e717c64b4c.svg", rotationCenterX: 25.0911, rotationCenterY: 9.9375 },
      { name: ":コインガン", assetFile: "6280f6ef05c5926f3808cacba2312b3b.svg", rotationCenterX: 10.9504, rotationCenterY: 4.5595 },
      { name: ":銛スナイパー", assetFile: "99ddf6bbaa20c4ca7212752dfd56e508.svg", rotationCenterX: 56.1954, rotationCenterY: 7.5918 },
      { name: ":US-144", assetFile: "ac8c0c26a8708d21ace5b04d7e1d80bb.svg", rotationCenterX: 3.0912, rotationCenterY: 9.8359 },
      { name: ":BS-0001", assetFile: "447da970c56c7f9572b4efae6de10a91.svg", rotationCenterX: 29.8723, rotationCenterY: 6.7857 },
      { name: "BS-0001エフェクト", assetFile: "99f3765f288fc527704e4c59e73d013b.svg", rotationCenterX: 8.0714, rotationCenterY: 7.2857 },
      { name: ":BS-0002", assetFile: "0cbbcc679c42e2f5a682bdbe4ceca31c.svg", rotationCenterX: 9.2143, rotationCenterY: 9.2143 },
      { name: "BSガード", assetFile: "093cf579bf5c3aec9bd8e517bdf68399.svg", rotationCenterX: 24.9286, rotationCenterY: 24.9286 },
      { name: ":ロケット", assetFile: "3aeba601e3c216449b4a566f890f8c4c.svg", rotationCenterX: 50.2626, rotationCenterY: 5.199 },
      { name: ":四連ロケットランチャー", assetFile: "82b490680b3a4c00602853c77de9abc8.svg", rotationCenterX: 43.5047, rotationCenterY: 5.6319 },
      { name: ":擲弾発射機", assetFile: "4056a1eb82257a106fa15bbf08fb2719.svg", rotationCenterX: 13.4792, rotationCenterY: 12.5 },
      { name: ":ネットランチャー", assetFile: "b7275a0b7af84b8b991b84c1aec624ba.svg", rotationCenterX: 10.9792, rotationCenterY: 10 },
      { name: ":バレットミニガン", assetFile: "df31a4feb2f1375a6f003b826f96e18b.svg", rotationCenterX: 41.772, rotationCenterY: 4.75 },
      { name: "イオンバズーカ見た目", assetFile: "1eeac1b3df61c4d9d374816c164aa3ef.svg", rotationCenterX: 105.75, rotationCenterY: 105.75 },
      { name: ":スノーボールキャノン", assetFile: "8383a485a47d2b3c5b985c105505e052.svg", rotationCenterX: 9, rotationCenterY: 9 },
      { name: ":コンバットライフル", assetFile: "517c783c779715289120728e1e716fc0.svg", rotationCenterX: 21.6815, rotationCenterY: 9.9375 },
      { name: ":ヘキサスコープカスタム", assetFile: "b8af79b8cb513bc59cec009cc257700c.svg", rotationCenterX: 15.9692, rotationCenterY: 5.9548 },
      { name: ":エンジンライフル", assetFile: "e448183d4ed5aeb8d263e5d4bafaad9e.svg", rotationCenterX: 57.3954, rotationCenterY: 5.35 },
      { name: ":手榴弾", assetFile: "789626c82962172676fa772643c8e27f.svg", rotationCenterX: 28.1667, rotationCenterY: 16.9892 },
      { name: ":フラッシュボム", assetFile: "28ce9326e9cf243ebf5a7be8ecba4c7a.svg", rotationCenterX: 26.2246, rotationCenterY: 26.2246 },
      { name: ":パワーボム", assetFile: "7ef3a27826d05f7c8a0cb1a4787c6f64.svg", rotationCenterX: 26.2246, rotationCenterY: 26.2246 },
      { name: ":ミニ手榴弾", assetFile: "f503fe12ee33b4c4ef8288a731f8b414.svg", rotationCenterX: 12.095, rotationCenterY: 7.8082 },
      { name: ":モロトフカクテル", assetFile: "e902b55770102b17000c8fd30b0e9720.svg", rotationCenterX: 16.0228, rotationCenterY: 6.2179 },
      { name: ":ポテトマッシャー", assetFile: "aee815a9a50da8e7e84362579baefe17.svg", rotationCenterX: 28.7097, rotationCenterY: 7.4457 },
      { name: ":強化型ポテトマッシャー", assetFile: "4074947b719501856479bc9fff1b8df5.svg", rotationCenterX: 28.843, rotationCenterY: 14.9364 },
      { name: ":サンライトボム", assetFile: "10c4801b98f4ccfde2ec6158812f39a2.svg", rotationCenterX: 14.4707, rotationCenterY: 14.4124 },
      { name: ":トリック", assetFile: "e9b15e5fe42c3eef6c45ab5564db9224.svg", rotationCenterX: 20.7784, rotationCenterY: 20.809 },
      { name: ":投擲用ナイフ", assetFile: "60fb74204de41fdda78bc96b438f1cca.svg", rotationCenterX: 21.6434, rotationCenterY: 5.2979 },
      { name: "ポイズンチャクラム見た目", assetFile: "74d6174b4582aa8f428d666061b01734.svg", rotationCenterX: 17.8169, rotationCenterY: 17.8169 },
      { name: ":追尾ミサイル", assetFile: "92208a4c2f39b7c7494d9840cfab42b7.svg", rotationCenterX: 44.3985, rotationCenterY: 10.0338 },
      { name: ":つらら", assetFile: "4eb9f6dc7a5ae255c413ed5183a606b4.svg", rotationCenterX: 31.7292, rotationCenterY: 5.6933 },
      { name: ":回復スプレー", assetFile: "ff8c63046a3faeb9029fdb2b4d6f0c0a.svg", rotationCenterX: 11.6063, rotationCenterY: 8.0206 },
      { name: "地雷 inv", assetFile: "6ba54e7275a05d421a12683388108ced.svg", rotationCenterX: 15.4788, rotationCenterY: 15.4788 },
      { name: "Sマイン inv", assetFile: "730e1f80a77f3616e0fafc08877d7360.svg", rotationCenterX: 11.3283, rotationCenterY: 11.3283 },
      { name: "ファイヤーマイン見た目", assetFile: "23d72185708c9486828820310cd1af06.svg", rotationCenterX: 14.928, rotationCenterY: 14.928 },
      { name: "パワーマイン見た目", assetFile: "e31c038c3ffb91e401e64be5d6140345.svg", rotationCenterX: 14.2134, rotationCenterY: 14.2134 },
      { name: "スモークマイン見た目", assetFile: "6449887321761a2372360329ade547d4.svg", rotationCenterX: 11.9152, rotationCenterY: 11.5845 },
      { name: "レーザートラップ見た目", assetFile: "1aaea1805750348f51ea90f2e86705e8.svg", rotationCenterX: 12.8706, rotationCenterY: 13.1 },
      { name: ":かまくら", assetFile: "e3d158d3a0f0bafa21b61c843ce28510.svg", rotationCenterX: 23.6237, rotationCenterY: 23.6237 },
      { name: ":雪玉", assetFile: "a4721efda37ac4a63ca3ab9adc5a14b0.svg", rotationCenterX: 10.1224, rotationCenterY: 10 },
      { name: "クレイモア inv", assetFile: "6d89a6a4ce7c08efe499a8662622b611.svg", rotationCenterX: 11.9046, rotationCenterY: 13.1701 },
      { name: "スイッチボム inv", assetFile: "b6ffae3bef096942bed74aafc854cc88.svg", rotationCenterX: 12.5506, rotationCenterY: 12.5506 },
      { name: ":力の祭壇", assetFile: "81760b99987d81d57ef7109ba3bfba26.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: ":灯台", assetFile: "820ebd7de6aa7ea9fa8094da2600c104.svg", rotationCenterX: 198.5, rotationCenterY: 198.5 },
      { name: ":雷の塔", assetFile: "715c9bf52ac77f4dd9bab1c3e81514b1.svg", rotationCenterX: 158.5663, rotationCenterY: 158.5663 },
      { name: ":爆破の塔", assetFile: "9b39b5ca09469f0e680a9d84e60b9deb.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: "Gライフクリスタル", assetFile: "153a8180943a27ffafb6749b92404e12.svg", rotationCenterX: 35.7143, rotationCenterY: 35.7143 },
      { name: "不活性クリスタル", assetFile: "b27bf20dce1838da31e7c726c12b3e24.svg", rotationCenterX: 14.776, rotationCenterY: 14.776 },
      { name: ":マジックスティック", assetFile: "b8ddbe9fa45d3b07c01b99c208625ddc.svg", rotationCenterX: 20.1565, rotationCenterY: 4.9941 },
      { name: ":魔法の水", assetFile: "0344afd5731c64bf2a45633abfcbafa7.svg", rotationCenterX: 17.5882, rotationCenterY: 4.5705 },
      { name: ":空の魔導書", assetFile: "0d5f930deb7301d77b48a194d4ce214f.svg", rotationCenterX: 21.8512, rotationCenterY: 6.327 },
      { name: ":水晶玉", assetFile: "f9afbd21213c7345292675f8cb1aafe0.svg", rotationCenterX: 10.7076, rotationCenterY: 10.7076 },
      { name: ":幻夢のハープ", assetFile: "5d5a143b58b5452ed19cd1f6fa761e80.svg", rotationCenterX: 13.0296, rotationCenterY: 16.3368 },
      { name: ":自然の奇跡", assetFile: "40b297d543ae30ad6bf17a78f55d59a5.svg", rotationCenterX: 23.6643, rotationCenterY: 4.5549 },
      { name: "ラピッドレーザーの光", assetFile: "4ebe421939fa23109a7555e180f68d03.svg", rotationCenterX: 9.5895, rotationCenterY: 9.5895 },
      { name: ":ダークオーブ", assetFile: "bb5787399f61911b1000b5936d47b8df.svg", rotationCenterX: 14.7317, rotationCenterY: 14.7317 },
      { name: "TM-016 B", assetFile: "69742e24d585126c7d6cb6940a0b75f5.svg", rotationCenterX: 15.3964, rotationCenterY: 14.8943 },
      { name: "TM-016 S", assetFile: "f26bb42d48b22f1a573e92aaedc2bbb3.svg", rotationCenterX: 52.2155, rotationCenterY: 59.8849 },
      { name: ":JJ-100", assetFile: "05671f4f511511cc438c60f060945793.svg", rotationCenterX: 159, rotationCenterY: 159 },
      { name: ":GBP-080", assetFile: "9b28b5422de6429d8e12db4dec73ce05.svg", rotationCenterX: 55.75, rotationCenterY: 55.75 },
      { name: ":Sシェアパック", assetFile: "0a2fab95a89d0492bd995de55bc3a92a.svg", rotationCenterX: 10.8343, rotationCenterY: 6.8821 },
      { name: ":シェアバリア", assetFile: "947c4fd271635fed969c2bbfc09a3edc.svg", rotationCenterX: 10.7536, rotationCenterY: 10.7536 },
      { name: ":Sシェアバリア", assetFile: "947c4fd271635fed969c2bbfc09a3edc.svg", rotationCenterX: 10.7536, rotationCenterY: 10.7536 },
      { name: "Cクイックガード", assetFile: "025a59509eecf7d07b257a22699aab2c.svg", rotationCenterX: -11.5625, rotationCenterY: 26.9645 },
      { name: "Cラージガード", assetFile: "8e0afbcb3a25f2fcb5cabeb58ae909da.svg", rotationCenterX: -8.4611, rotationCenterY: 28.3113 },
      { name: "Sラージガード", assetFile: "046c837c922ad73b858efe336619e752.svg", rotationCenterX: -8.4611, rotationCenterY: 28.3113 },
      { name: "Cサークルガード", assetFile: "e64dace65b5cd13466120492c4a52f64.svg", rotationCenterX: -15.3009, rotationCenterY: 28.6015 },
      { name: "1Sサークルガード", assetFile: "02661e02b5d7a689ff400b0a16b4e0b2.svg", rotationCenterX: 4.3578, rotationCenterY: 29.4563 },
      { name: "2Sサークルガード", assetFile: "c7ee6c801fea54b4ca2a15d331545844.svg", rotationCenterX: 4.3585, rotationCenterY: 37.0717 },
      { name: "Gウォールガード", assetFile: "f5228ca053984805f2469e0d83e4e534.svg", rotationCenterX: 24.9722, rotationCenterY: 24.9722 },
      { name: "Cレーザーガード", assetFile: "7644eec358a45c38630498305c653653.svg", rotationCenterX: -6.5682, rotationCenterY: 31.4803 },
      { name: "Cポイズンガード", assetFile: "28b7409d7a5539bad3c750cad3ce8d1c.svg", rotationCenterX: -6.4067, rotationCenterY: 26.25 },
      { name: "Cステルスガード", assetFile: "0435bb2ce285e77862fbe08f769ec837.svg", rotationCenterX: -10.2027, rotationCenterY: 25.0278 },
      { name: "ガード欠片見た目", assetFile: "021e1960307aa2461fb36a23ddcb7c99.svg", rotationCenterX: 7.4587, rotationCenterY: 8.3453 },
      { name: ":アキュレートスナイパー", assetFile: "e0b16249c80120f91f9e22f390aa80f3.svg", rotationCenterX: 52.1907, rotationCenterY: 7.1328 },
      { name: "シールドキャノン見た目", assetFile: "36411fbe053666f732829ac19936f733.svg", rotationCenterX: 62.6111, rotationCenterY: 10.4832 },
      { name: "シールドバッシュ見た目", assetFile: "2cc65cad3e7b7241bf87406f70886bf9.svg", rotationCenterX: 129.9755, rotationCenterY: 42.1489 },
      { name: "シールドバッシュエフェクト見た目", assetFile: "97ad2210bcfb441d035f712e501fe99c.svg", rotationCenterX: 17.6081, rotationCenterY: 40.9 },
      { name: "ファンネルポッド", assetFile: "7aa27d2b55d2335f9d418bf9ec7d5db4.svg", rotationCenterX: 26.2827, rotationCenterY: 9.63 },
      { name: "ファンネルポッドガード", assetFile: "a71b4ff2ffd8cd1ae54a761aa6b2e1b3.svg", rotationCenterX: 27.3, rotationCenterY: 27.3 },
      { name: ":シールドファンネル", assetFile: "c05260b01bdc49b59f7aa823370c0aaa.svg", rotationCenterX: 26.1913, rotationCenterY: 8.7212 },
      { name: ":戦車主砲", assetFile: "c54c2446108c0bf0d4ce82c5d5704981.svg", rotationCenterX: 3.75, rotationCenterY: 3.75 },
      { name: "戦車重機関銃見た目", assetFile: "c8cfd4f102744954409ad57f49ed21fe.svg", rotationCenterX: 2.5, rotationCenterY: 2.5 },
      { name: "戦車発煙弾見た目", assetFile: "a3077fdffdc25a723e3dab2b65a3c294.svg", rotationCenterX: 18.5828, rotationCenterY: 4.8504 },
      { name: "戦車火炎弾見た目", assetFile: "600855df1bea63b63ff435ed3740bc45.svg", rotationCenterX: 18.5828, rotationCenterY: 4.8504 },
      { name: ":Gobo spike", assetFile: "246ab58b2471e3e2dc563f5001b87e91.svg", rotationCenterX: 20.25, rotationCenterY: 9.9375 },
      { name: ":飛び散りボム", assetFile: "07c4ff61b73365b10785ba3544afb1d5.svg", rotationCenterX: 11.5417, rotationCenterY: 7.4457 },
      { name: ":スパイクボール", assetFile: "031671e6a82fe9ea3369738520aa786e.svg", rotationCenterX: 18.4692, rotationCenterY: 17.537 },
      { name: ":デストロイヤー", assetFile: "9dea47161a15426d74d33b58f1860cdd.svg", rotationCenterX: 21.5641, rotationCenterY: 19.3576 },
      { name: "デストロイヤー光", assetFile: "2c3942c28a883eedd3cb90e0a19b976a.svg", rotationCenterX: -32.8226, rotationCenterY: 6.1948 },
      { name: ":デストロイヤーレーザー", assetFile: "8dbd420bce48f39993ad5d3e9b01c8b6.svg", rotationCenterX: 34.125, rotationCenterY: 4.6667 },
      { name: "バリア見た目", assetFile: "bdb7c914dec87631fd2f1b67fb9e9bb9.svg", rotationCenterX: 105.9434, rotationCenterY: 105.9596 },
      { name: "ヒーリングゾーン本体見た目", assetFile: "e3d05441abf8bedaa45d70cdea05c25e.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: "ヒーリングゾーン見た目", assetFile: "b8bfa26a34a919f9a8181ac5af466334.svg", rotationCenterX: 105.75, rotationCenterY: 105.75 },
      { name: "神秘のトーテム本体見た目", assetFile: "8edd508464b7db45137cfb8a8ed2d403.svg", rotationCenterX: 132.5, rotationCenterY: 132.5 },
      { name: "神秘のトーテム見た目", assetFile: "6e82923d6cc206d6610eb36b88402a63.svg", rotationCenterX: 105.75, rotationCenterY: 105.75 },
      { name: "死神の鎌見た目", assetFile: "8ddebd7610b8b9cf09ff2f0f7c518cb5.svg", rotationCenterX: 34.906, rotationCenterY: 8.9222 },
      { name: "マキビシ見た目", assetFile: "645193f1187cb29778ba9df631a5e580.svg", rotationCenterX: 11.3159, rotationCenterY: 13.0556 },
      { name: "羽衣の加護見た目", assetFile: "3e8e5987d976dc60e5f04972ff8a9936.svg", rotationCenterX: 104.792, rotationCenterY: 105.558 },
      { name: ":近接カウンター", assetFile: "7166897cc3ef0aa794d3cbe1ff4147c8.svg", rotationCenterX: 54.9439, rotationCenterY: 14.3174 },
      { name: ":Pumpkin soul", assetFile: "730ed6eb5aef7be8511b1ce5ecac5fdc.svg", rotationCenterX: 32.9795, rotationCenterY: 9.0639 },
      { name: ":スノードーム", assetFile: "d94d0f9d29b419bcd91181fa58f073e9.svg", rotationCenterX: 133.5, rotationCenterY: 133.5 },
      { name: ":ゴ棒", assetFile: "3dd21ac4005e2a69fede644ccff3e6b7.svg", rotationCenterX: 31.1194, rotationCenterY: 4.4897 },
      { name: ":KIPI missile", assetFile: "23dfb2a5cf03472fa8d6218d82798edc.svg", rotationCenterX: 48.9863, rotationCenterY: 6.7288 },
      { name: "迫撃砲弾見た目", assetFile: "9c1f185a6513060abb54e552a944611a.svg", rotationCenterX: 14.4167, rotationCenterY: 14.4167 },
      { name: "ミサイル見た目", assetFile: "6953c15d2945b424f7ed00bbd8064604.svg", rotationCenterX: 30.2397, rotationCenterY: 7.3346 },
      { name: "ジェム波動", assetFile: "f9b8e5e999d34b131ae52a58a9ebb78b.svg", rotationCenterX: 100.8141, rotationCenterY: 100.8141 },
      { name: "ジェム波動2", assetFile: "22e748cf528db7e8a6f6ef75e9f4aef9.svg", rotationCenterX: 122.1367, rotationCenterY: 122.1367 },
      { name: ":Money", assetFile: "62e03a470ca75641fbe49420de2150a7.svg", rotationCenterX: 15.2778, rotationCenterY: 15.2778 },
      { name: ":Money star", assetFile: "bd448ef94dde8df0b74ac45064ec2127.svg", rotationCenterX: 15.2778, rotationCenterY: 15.2778 },
      { name: ":Tektite", assetFile: "0cab263477867e880ba53f322cf15361.svg", rotationCenterX: 20.25, rotationCenterY: 16.3333 },
      { name: ":Present", assetFile: "e7a65b7598e35cbc68ec8cf6d944a7ef.svg", rotationCenterX: 15.2778, rotationCenterY: 15.2778 },
      { name: "サンタ見た目", assetFile: "c9403bff5646b76a9f0c6e01d89d4454.svg", rotationCenterX: 5.488, rotationCenterY: 11.6305 },
      { name: "爆発見た目", assetFile: "2299480b70fdf2c07d398241fdb8fb4b.svg", rotationCenterX: 106, rotationCenterY: 106 },
      { name: "粉雪爆発見た目", assetFile: "d25972835863a6e81474cf744e7d7530.svg", rotationCenterX: 106, rotationCenterY: 106 },
      { name: "ダーク爆発見た目", assetFile: "76a1c6c9a56ea85595a334934128c85e.svg", rotationCenterX: 106, rotationCenterY: 106 },
      { name: "弱バリア見た目", assetFile: "7ec9b7d3ae381a036e67c5628f2cff1e.svg", rotationCenterX: 101, rotationCenterY: 101 },
      { name: "ネット見た目", assetFile: "4282230d64ca30bd8094a94eb16b56d0.svg", rotationCenterX: 105.7868, rotationCenterY: 105.7868 },
      { name: ":エネルギーボール", assetFile: "b47aef01a89a955defff9a9146c9529c.svg", rotationCenterX: 14.1153, rotationCenterY: 14.1153 },
      { name: "自キル", assetFile: "b171d14f6fd960719b14d5de072066fe.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "チームキル", assetFile: "31a78f28bc0988d9edcd779e315f57a0.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "他キル", assetFile: "2746bd4a8adabf88bc699a0fb38c5462.svg", rotationCenterX: 23.25, rotationCenterY: 23.25 },
      { name: "スキル発動", assetFile: "737706571f6fce1883b30379a0b8bb43.svg", rotationCenterX: 36.3035, rotationCenterY: 36.3035 },
      { name: "重心付正三角形", assetFile: "81e41f28cf8ed18bdb6f4013b55b3dae.svg", rotationCenterX: 17.8077, rotationCenterY: 20.4017 },
      { name: "帰還用ヘリコプター胴体", assetFile: "7b79db107fb7df0ca66a752cd18d9e00.svg", rotationCenterX: 95.0549, rotationCenterY: 25.5264 },
      { name: "帰還用ヘリコプター羽", assetFile: "b1de28a5ab575ba6a4f369837ccca0eb.svg", rotationCenterX: 62.018, rotationCenterY: 60.4693 },
      { name: "Report bell", assetFile: "3d2467e5ed70eeea85f35ffdec3e064f.svg", rotationCenterX: 14.5, rotationCenterY: 17.1667 },
      { name: "Kill effect", assetFile: "b22326260c7c3a8c84ea6585999e67fe.svg", rotationCenterX: 70.9255, rotationCenterY: 15.844 },
      { name: "狙撃センサー", assetFile: "dedc6942dd3c5dcd4ccd005acc20bbec.svg", rotationCenterX: 55.75, rotationCenterY: 168.25 },
      { name: "スキルゲージアイコン", assetFile: "c22aea39472c9431577d654bd494abe1.svg", rotationCenterX: 5.6042, rotationCenterY: 8.908 },
      { name: "UI label / Mobile: OFF", assetFile: "e7116a5760ac430b2b160cef2fc8138e.svg", rotationCenterX: 93.5, rotationCenterY: 25 },
      { name: "UI label / Mobile: ON", assetFile: "cd8c52c902264aefa76f7ff86c0b9f23.svg", rotationCenterX: 86, rotationCenterY: 25 },
      { name: "UI label / Next", assetFile: "17daa620cdbda07cef7cbd4b1444f58c.svg", rotationCenterX: 49, rotationCenterY: 25 },
      { name: "UI label / Team is full", assetFile: "109ae44ff271c7c857c69bfe5c1369d6.svg", rotationCenterX: 97.5, rotationCenterY: 25 },
      { name: "UI label / Team request", assetFile: "d9fb44f0dc894c78e821bf06213f987f.svg", rotationCenterX: 108.5, rotationCenterY: 25 },
      { name: "UI label / Sending...", assetFile: "7ce3b61f1538c339c5334a4ad2d049e4.svg", rotationCenterX: 83.5, rotationCenterY: 25 },
      { name: "UI label / Status", assetFile: "563d27e1d91d81cb1334292ce52e4b27.svg", rotationCenterX: 62, rotationCenterY: 25 },
      { name: "UI label / New team", assetFile: "6fd06cc6aaa99cef54f724fb7884c74b.svg", rotationCenterX: 81, rotationCenterY: 25 },
      { name: "UI label / Team skill", assetFile: "1c670f27c4ba08c842339e54a3768f42.svg", rotationCenterX: 86.5, rotationCenterY: 25 },
      { name: "UI label / OFF", assetFile: "c97654e427169e51b20caa9bdda391ca.svg", rotationCenterX: 42, rotationCenterY: 25 },
      { name: "UI label / ON", assetFile: "b3f2d54919234ec8e8f8dc3764cf2118.svg", rotationCenterX: 34.5, rotationCenterY: 25 },
      { name: "UI label / Free", assetFile: "2728eaa875ce9d2699c5dab0be92cc6e.svg", rotationCenterX: 47, rotationCenterY: 25 },
      { name: "UI label / Private", assetFile: "5732b517937b53cd1c6213d9307eea39.svg", rotationCenterX: 65.5, rotationCenterY: 25 },
      { name: "UI label / Back", assetFile: "3dadda8ce7a0425caf2065d8b166f0c3.svg", rotationCenterX: 47.5, rotationCenterY: 25 },
    ];
    this.loadCostumeImages();
    this.sounds = [
      { name: "コイン", assetFile: "10cb089e1f363053b470eff97baf5769.wav" },
      { name: "テクタイト", assetFile: "e30469068edc6015a288d1af1e17de0c.wav" },
      { name: "やられる", assetFile: "e1c0b19f4acf9b5e8912d7c550325f4b.wav" },
      { name: "復活", assetFile: "792bb8cf2d395359f886315fdb3c56ac.wav" },
      { name: "爆発", assetFile: "3bde64e8764768dbcb6906d1eb7ecc2a.wav" },
      { name: "食らう", assetFile: "c88062c14a33b3862fd63e922f22f8ab.wav" },
      { name: "シールド", assetFile: "14bbad0f0930073ea4d56b7fc29314d9.wav" },
      { name: "投げる", assetFile: "ca84b4622e7de82a8703f8b7e2711cb4.wav" },
      { name: "ワープ", assetFile: "2d5191d05c09d1e96a43283d3c3b4915.wav" },
      { name: "サブ回復", assetFile: "f63c3a95639927b2e03040bf378334fb.wav" },
      { name: "倒す", assetFile: "d8f5787416a113b53319289f302ff456.wav" },
      { name: "ピストル", assetFile: "d20bfc90534d677d3a98f4c9f98b7387.wav" },
      { name: "アサルトライフル", assetFile: "b07475bc638ba289d2e15c700469a0be.wav" },
      { name: "マシンガン", assetFile: "96c50ac2c4e7d5a7b4f831f2bee879ed.wav" },
      { name: "スナイパーライフル", assetFile: "de1bb042d4e55ba4fdf6e77090a3bc96.wav" },
      { name: "デストロイヤー", assetFile: "ae25af34b384da9e821fc49b216d76eb.wav" },
      { name: "ロケットランチャー", assetFile: "a37b0f4e7a2ff258e1e1ebb7e41eee58.wav" },
      { name: "シールドキャノン", assetFile: "03fee3216897e66be95fbe64d3db4407.wav" },
      { name: "シールドバッシュ", assetFile: "f68217498247aea7c4ae34c25c1398df.wav" },
      { name: "シールドファンネル", assetFile: "c9b0b20451677fc081b99a74ecee353b.wav" },
      { name: "ショットガン", assetFile: "b1b55f81953dc57f0a2f3ee2f5c24611.wav" },
      { name: "ロックオン", assetFile: "1ab6c9f69ce3038d180fe751c83d972e.wav" },
      { name: "火炎放射器", assetFile: "8f931da5ecd1f7449949659b0b39c964.wav" },
      { name: "バフ", assetFile: "8e3b323f0713225b7c104b3d2daa952c.wav" },
      { name: "投てき", assetFile: "596f46b5c6ddfac51d636fcc5af71318.wav" },
      { name: "銛スナイパー", assetFile: "0a9c7dbcee97b15187df03e92e07029a.wav" },
      { name: "早打ち銃", assetFile: "07a8406a72d2f9b5a1708078da04f566.wav" },
      { name: "迫撃砲", assetFile: "cb2303c485b0e35bee97117839f54038.wav" },
      { name: "購入", assetFile: "b52f15ded3035b4b4d9b53618809ccc9.wav" },
      { name: "回復", assetFile: "6d4c56c575b5ea49a97b20ddde0bdc2e.wav" },
      { name: "レーザー", assetFile: "f4fa15c52db36e8e44d4794bcaf134e4.wav" },
      { name: "ミサイル", assetFile: "d781211549b5e4f1c52329f0137d5094.wav" },
      { name: "ショットスナイパー", assetFile: "96200140f33d0874e80ee5ddaf6f3926.wav" },
      { name: "ページ移動", assetFile: "40c2a4b5d07ecc629244b8afe87005ba.wav" },
      { name: "コンバットライフル", assetFile: "ca5739eacce71d7fc745457316e1646a.wav" },
      { name: "セレクト", assetFile: "6f86ee4eddbd170e23d3fe4280bd6cd8.wav" },
      { name: "CS-M", assetFile: "5e34b09a550eaaca31d65cf0758be29d.wav" },
      { name: "狙撃センサー", assetFile: "7a9c59e18b8f271586870d428c566e8a.wav" },
      { name: "重ヒット音", assetFile: "815820848bdc4d6f27538eddc7e967f0.wav" },
      { name: "軽ヒット音", assetFile: "1015724b2b32fd24c55455630777c95e.wav" },
      { name: "コンパクトサブマシンガン", assetFile: "2d3f5d78ab1d8f90813078beecdda62b.wav" },
      { name: "ヘキサスコープカスタム", assetFile: "b288e822f6984842f33f66db55a40cab.wav" },
      { name: "FA-MAS", assetFile: "59ba9f3f669e4e6b374d13df546df1e4.wav" },
      { name: "ヘビーアサルトライフル", assetFile: "b605abe0d2b5163bc82956b8c54a4f77.wav" },
      { name: "セミオートライフル", assetFile: "4a8cadc04b5932803307bd119d2f5711.wav" },
      { name: "ハンドガン", assetFile: "e702d6d4fdee19a369b559e80f1b0d5b.wav" },
      { name: "バレットミニガン", assetFile: "2ec8f1485b668fb48438addee0ea351f.wav" },
      { name: "ヘリコプター", assetFile: "7ab638fa69c195bb946651c3c005f6e9.wav" },
      { name: "エンジンライフル", assetFile: "afec3f71fe88e5925dc3d36c6683ea07.wav" },
      { name: "ウージー", assetFile: "199c0a34069a00fef036789b2f5973bf.wav" },
      { name: "ゼンマイ式ライフル", assetFile: "533a67d01b41403b190cb7f70373758f.wav" },
      { name: "タクティカルショットガン", assetFile: "fb3c89c1caba16be6b3d2972eaf8344a.wav" },
      { name: "幻夢のハープ", assetFile: "1dc46d8bd7da7ac5d440a542e1412ff2.wav" },
      { name: "空の魔導書", assetFile: "e5e5f027bacf1c04b01f33f5dc584d86.wav" },
      { name: "マジックスティック", assetFile: "ab2026a8b2de35b7ea2bdfe48da0cdb9.wav" },
      { name: "火縄銃", assetFile: "7aa88611b41561e550d660d3080dd934.wav" },
      { name: "スキル満タン", assetFile: "08f870c107b7d9e6d4d128760790c5cd.wav" },
      { name: "スキル使用", assetFile: "494943ec1176aad9443b1a3a79e27723.wav" },
      { name: "ヒールウェーブ", assetFile: "58b1ad0d42647eec5e08c3b647096e4c.wav" },
      { name: "回復ヒット音", assetFile: "de994ee677141f898077875c6c8ae30a.wav" },
      { name: "破壊レーザー", assetFile: "ed127d737261ef72ec6b25701bd5e19d.wav" },
      { name: "液晶パネル", assetFile: "a1f3db72556b49c38988e811cae4f5e9.wav" },
      { name: "大地の杖", assetFile: "70c73edc656de9115be71e9bb8510408.wav" },
      { name: "魔法の水", assetFile: "d8493e424c87b4d5dcf070b3c3c9c609.wav" },
      { name: "自然の奇跡", assetFile: "e349aa10e74b15d61fddf59804868243.wav" },
      { name: "水晶玉", assetFile: "aa524c0f65f1f757636481bb47e791c0.wav" },
      { name: "バリア", assetFile: "34d2dfe6618a8468eeef9c653ea60f34.wav" },
      { name: "戦車主砲", assetFile: "92506dc3d05dc6e9f9d0d06c2752e4b0.wav" },
      { name: "戦車重機関銃", assetFile: "c7c639c58d2d803fe69c2b30ec07e104.wav" },
      { name: "戦車発火弾", assetFile: "5ed68205d938c428c6db5190247ec917.wav" },
      { name: "走行", assetFile: "6642bb14c1f6bf8cd63e34ebb787f1b3.wav" },
      { name: "テラァシューター", assetFile: "ae4e683c898c5dd151b3b05e14053979.wav" },
      { name: "擲弾発射機", assetFile: "9ef318c2053caa7e0bf3dcf8d919e796.wav" },
      { name: "斬撃", assetFile: "e2b18c93070e2e5230eb36390849d007.wav" },
      { name: "設置", assetFile: "65a6bb6cce10c1790fa471326067d52b.wav" },
      { name: "シャドウスナイパー", assetFile: "0258dcf9f06d393ca2566ae761b3c8ac.wav" },
      { name: "Pop", assetFile: "9a9b49f5c671a401d7cb9fefbc0cd6a7.wav" },
      { name: "迫撃砲ロックオン", assetFile: "fd721661547da62efacb4d628fbf6df9.wav" },
      { name: "インベントリ切り替え", assetFile: "936e5d795126580e4539c4d40dabb4cc.wav" },
      { name: "US-144", assetFile: "598287a54f04c81d7da5807c76dc4855.wav" },
      { name: "TM-016", assetFile: "80f47e569beac3fa085bbbb922804435.wav" },
      { name: "JJ-100", assetFile: "fda817bbc5f9aab7a465e38832280021.wav" },
      { name: "BS-000", assetFile: "5f42ef1ecb810128e6fcadf472530293.wav" },
      { name: "BSガード", assetFile: "6a1b43d7664600675d541afca5b5203b.wav" },
      { name: "スイカSMG", assetFile: "4863da9c28817d0e4835528d1b9d89dc.wav" },
      { name: "炎の魔導書", assetFile: "69c9b492c3d9d19c4a4ef745714cf9e0.wav" },
      { name: "ラピッドレーザー", assetFile: "1e72f50cdca433857983234366ac0c71.wav" },
      { name: "ラピッドレーザー発射", assetFile: "2c8c19aefeff768783f171c0e32b3580.wav" },
      { name: "エネルギー", assetFile: "f631809756733c8fce36f1dabb9374b0.wav" },
      { name: "スノーボールキャノン", assetFile: "9c717e50cffe590a96de40baec025360.wav" },
      { name: "イオンバズーカ", assetFile: "96ccfd294cf81ed85dcf192132b768a1.wav" },
      { name: "インゴット", assetFile: "c0a7ee8e1f4ccab71438149b0ad251be.wav" },
      { name: "ダークオーブ", assetFile: "57c635ffdb8f85a5d94efedabcd6db67.wav" },
      { name: "ブースト", assetFile: "03fdd47e033ee79e7873032d7ed1442a.wav" },
      { name: "ガード（小）", assetFile: "10023ef72a9d881d90d13d6f7602dd4f.wav" },
      { name: "ガード（大）", assetFile: "780a0033f916297055a962c23513d88e.wav" },
      { name: "ガード破壊", assetFile: "39e1ddd66bfc3120f0382734bd92419a.wav" },
      { name: "反撃レーザー", assetFile: "b5093d67c6157a7e48e445f676dd1c47.wav" },
      { name: "クイックガード", assetFile: "fcf3e8cbbf139d22de10751fbdd4fb4a.wav" },
      { name: "ラージガード", assetFile: "59ab52abd0bf4a9711186819b5db9e46.wav" },
      { name: "サークルガード", assetFile: "814a76b048cfbb71d9c1f410bf85fadc.wav" },
      { name: "レーザーガード", assetFile: "48cc56f22ee455dc6306703fea7d43b9.wav" },
      { name: "ポイズンガード", assetFile: "682bd089071677283774f4f77fb23007.wav" },
      { name: "ウォールガード", assetFile: "b231b67af65b3cd626c650921b06e62b.wav" },
      { name: "噴霧", assetFile: "f3eb984e130262241c507bd984fbb657.wav" },
      { name: "ボールバズーカ", assetFile: "20b1eb6af7d2ca47077e6e363b5079a5.wav" },
      { name: "レーザーキャノン", assetFile: "dc350d7e3f7d374a2d5fb6fc2de19fcc.wav" },
      { name: "AK-47", assetFile: "ee34d332b04af0fc54b691f63b2c8b98.wav" },
      { name: "BP-080", assetFile: "ddb0492b6038b6acde9accdd77b27d66.wav" },
      { name: "BPレーザー", assetFile: "62bed2acf32f6e0baa8bedce467186d7.wav" },
      { name: "アキュレートスナイパー", assetFile: "03f92bb6bb630f5350d2522e9e8f0485.wav" },
      { name: "チャージ完了", assetFile: "dd62bda018f33c803acb3f0b7ed00968.wav" },
      { name: "チャージ中", assetFile: "1778f0e3d998b89e9975ab83e3615180.wav" },
      { name: "起動", assetFile: "0f3bbffca6fd6dc38f4f7c99431eb030.wav" },
      { name: "招待", assetFile: "f0a0b778ba0ef03014e0ce52261a07dc.wav" },
      { name: "クイックチャット", assetFile: "77ef4f722b545284cce45758dfbde980.wav" },
      { name: "ジェム破壊", assetFile: "24ff0986b29009bbafbd51188cde8f5a.wav" },
      { name: "ジェム攻撃", assetFile: "973391be977e36a49510ff084d6be8d4.wav" },
    ];
    this.x = 0;
    this.y = 25;
    this.direction = 90;
    this.size = 0;
    this.visible = false;
  }

  varByName(name: string): any {
    switch (name) {
      case "mod wall r1 hi": return this.mod_wall_r1_hi;
      case "UF base lead": return this.UF_base_lead;
      case "mod wall r2 lo": return this.mod_wall_r2_lo;
      case "Render cache / grid offset": return this.Render_cache___grid_offset;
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
      case "d": return this.d_2;
      case "b": return this.b_2;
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
          this.Gem_wall.deleteAll();
          this.a = "0";
          const _cnt6 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep6 = 0; _rep6 < _cnt6; _rep6++) {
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
        const _cnt7 = Math.max(0, Math.floor(N((N(this.Players_hit.length) / N(2)))));
        for (let _rep7 = 0; _rep7 < _cnt7; _rep7++) {
          this.a = N(this.a) + N(-2);
          this.Players_hit.replace((N(this.a) + N(2)), (N(this.Players_hit.item((N(this.a) + N(2)))) + N(1)));
          if (B((compare("60", this.Players_hit.item((N(this.a) + N(2)))) < 0))) {
            const _cnt8 = Math.max(0, Math.floor(N(2)));
            for (let _rep8 = 0; _rep8 < _cnt8; _rep8++) {
              this.Players_hit.delete((N(this.a) + N(1)));
              if (!this.rt.warpActive) yield;
            }
          }
          if (!this.rt.warpActive) yield;
        }
        yield* this.Hit_wall();
        if (B(UI_closed)) {
          yield* this.CSM_menu("38", "-1", "C", "0");
          G.Buff_effect.deleteAll();
          G.Buff_effect.add("0");
          G.Buff_effect.add((N(1) - N((N(this.Mud) * N(0.35)))));
          this.Mud = "0";
          const _cnt9 = Math.max(0, Math.floor(N(3)));
          for (let _rep9 = 0; _rep9 < _cnt9; _rep9++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          G.Buff_effect.add("0");
          G.Buff_effect.add("0");
          const _cnt10 = Math.max(0, Math.floor(N(3)));
          for (let _rep10 = 0; _rep10 < _cnt10; _rep10++) {
            G.Buff_effect.add("1");
            if (!this.rt.warpActive) yield;
          }
          if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("戦車").toLowerCase()))) {
            G.Buff_effect.add("0.1");
          } else {
            G.Buff_effect.add("0.15");
          }
          const _cnt11 = Math.max(0, Math.floor(N(2)));
          for (let _rep11 = 0; _rep11 < _cnt11; _rep11++) {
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
            const _cnt12 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let _rep12 = 0; _rep12 < _cnt12; _rep12++) {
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
                    const _cnt13 = Math.max(0, Math.floor(N(G.Buff_effect.length)));
                    for (let _rep13 = 0; _rep13 < _cnt13; _rep13++) {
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
                  G.Menu.replace(7, (N(40) * N(mathop("abs", this.d_2))));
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
                  const _cnt14 = Math.max(0, Math.floor(N((N(S(G.Buff.item((N(this.c) + N(1)))).length) - N(1)))));
                  for (let _rep14 = 0; _rep14 < _cnt14; _rep14++) {
                    this.d = N(this.d) + N(1);
                    this.e = (S(this.e) + S(letterOf(G.Buff.item((N(this.c) + N(1))), this.d)));
                    if (!this.rt.warpActive) yield;
                  }
                  yield* this.Put_buff((S(this.e) + S((N(letterOf(G.Buff.item((N(this.c) + N(1))), S(G.Buff.item((N(this.c) + N(1)))).length)) - N(1)))), G.Buff.item((N(this.c) + N(3))));
                }
                const _cnt15 = Math.max(0, Math.floor(N(2)));
                for (let _rep15 = 0; _rep15 < _cnt15; _rep15++) {
                  G.Buff_Debuff.delete((N(this.a) - N(1)));
                  if (!this.rt.warpActive) yield;
                }
              }
              this.a = N(this.a) + N(-2);
              if (!this.rt.warpActive) yield;
            }
          } else {
            this.a = G.Buff_Debuff.length;
            const _cnt16 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
            for (let _rep16 = 0; _rep16 < _cnt16; _rep16++) {
              this.b = G.Buff_Debuff.item(this.a);
              G.Buff_Debuff.replace(this.a, (N(G.Buff_Debuff.item(this.a)) - N(G.FPS_temp)));
              this.c = G.Buff_Debuff.item((N(this.a) - N(1)));
              if (B((compare(G.Buff_Debuff.item(this.a), "1") < 0))) {
                const _cnt17 = Math.max(0, Math.floor(N(2)));
                for (let _rep17 = 0; _rep17 < _cnt17; _rep17++) {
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
        const _cnt18 = Math.max(0, Math.floor(N(7)));
        for (let _rep18 = 0; _rep18 < _cnt18; _rep18++) {
          this.a = N(this.a) + N(1);
          this.b = (S(this.b) + S((N(Math.round(N(G.Motion.item(this.a)))) + N(500))));
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.b);
        this.a = "0";
        this.b = "";
        const _cnt19 = Math.max(0, Math.floor(N(9)));
        for (let _rep19 = 0; _rep19 < _cnt19; _rep19++) {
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
        const _cnt20 = Math.max(0, Math.floor(N(6)));
        for (let _rep20 = 0; _rep20 < _cnt20; _rep20++) {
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
          const _cnt21 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
          for (let _rep21 = 0; _rep21 < _cnt21; _rep21++) {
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
        yield* this.Laser_sight_2();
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
          this.gotoXY(-232, -133);
          if (B(equals(G.Special_weapon, "1"))) {
            this.Temp1 = G.Special_weapon_2.item((N(G.Special_weapon_2.itemNum(G.Inventory_2.item(2))) + N(2)));
            this.Temp2 = "0";
            const _cnt22 = Math.max(0, Math.floor(N(5)));
            for (let _rep22 = 0; _rep22 < _cnt22; _rep22++) {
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
        const _cnt23 = Math.max(0, Math.floor(N(this.Cloud_check.length)));
        for (let _rep23 = 0; _rep23 < _cnt23; _rep23++) {
          this.a = N(this.a) + N(1);
          if (B(equals(this.Cloud_check.item(this.a), ""))) {
            if (B((!B(equals(G.CLOUD.item((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(1))), ""))))) {
              G.CLOUD.replace((N((N((N(this.a) - N(1))) * N(G.Number_of_data))) + N(1)), "");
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
              const _cnt24 = Math.max(0, Math.floor(N(G.Number_of_data)));
              for (let _rep24 = 0; _rep24 < _cnt24; _rep24++) {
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
        const _cnt25 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
        for (let _rep25 = 0; _rep25 < _cnt25; _rep25++) {
          if (B((!B(equals(G.CLOUD.item(this.a), ""))))) {
            G.IDs.add(G.CLOUD.item(this.a));
            G.ID_num.add(this.a);
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        G.Active_players = G.IDs.length;
        this.a = "0";
        const _cnt26 = Math.max(0, Math.floor(N((N(this.Players_shot.length) / N(2)))));
        for (let _rep26 = 0; _rep26 < _cnt26; _rep26++) {
          this.a = N(this.a) + N(2);
          this.Players_shot.replace(this.a, (N(this.Players_shot.item(this.a)) + N(G.FPS_temp)));
          if (B((compare("150", this.Players_shot.item(this.a)) < 0))) {
            const _cnt27 = Math.max(0, Math.floor(N(2)));
            for (let _rep27 = 0; _rep27 < _cnt27; _rep27++) {
              this.Players_shot.delete((N(this.a) - N(1)));
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) + N(-2);
          }
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(mod(G.Frame, 3), "0"))) {
          this.a = "0";
          const _cnt28 = Math.max(0, Math.floor(N((N(this.Team_chat.length) / N(4)))));
          for (let _rep28 = 0; _rep28 < _cnt28; _rep28++) {
            this.a = N(this.a) + N(4);
            this.Team_chat.replace(this.a, (N(this.Team_chat.item(this.a)) - N((N(3) * N(G.FPS_temp)))));
            if (B((compare(this.Team_chat.item(this.a), "0") < 0))) {
              const _cnt29 = Math.max(0, Math.floor(N(4)));
              for (let _rep29 = 0; _rep29 < _cnt29; _rep29++) {
                this.Team_chat.delete((N(this.a) - N(3)));
                if (!this.rt.warpActive) yield;
              }
              this.a = N(this.a) + N(-4);
            }
            if (!this.rt.warpActive) yield;
          }
          this.a = "0";
          const _cnt30 = Math.max(0, Math.floor(N((N(this.Skill_counter.length) / N(3)))));
          for (let _rep30 = 0; _rep30 < _cnt30; _rep30++) {
            this.Skill_counter.replace((N(this.a) + N(3)), (N(this.Skill_counter.item((N(this.a) + N(3)))) - N((N(3) * N(G.FPS_temp)))));
            if (B((compare(this.Skill_counter.item((N(this.a) + N(3))), "0") < 0))) {
              const _cnt31 = Math.max(0, Math.floor(N(3)));
              for (let _rep31 = 0; _rep31 < _cnt31; _rep31++) {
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
        const _cnt32 = Math.max(0, Math.floor(N((N(G.Blocked_player.length) / N(3)))));
        for (let _rep32 = 0; _rep32 < _cnt32; _rep32++) {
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
            const _cnt33 = Math.max(0, Math.floor(N(3)));
            for (let _rep33 = 0; _rep33 < _cnt33; _rep33++) {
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
        const _cnt34 = Math.max(0, Math.floor(N((N(this.Player_movement.length) / N(4)))));
        for (let _rep34 = 0; _rep34 < _cnt34; _rep34++) {
          this.c = this.Player_movement.item((N(this.a) + N(1)));
          this.f = (N(this.Player_movement.item(this.a)) + N(this.c));
          this.e = G.CLOUD.item(this.f);
          this.d = (N(this.Player_movement.item((N(this.a) + N(2)))) - N(this.e));
          if (B((B((compare(mathop("abs", this.d), "2") < 0)) || B(equals((N(this.b) - N(1)), this.Player_movement.item(this.a)))))) {
            G.CLOUD.replace(this.f, (N(this.d) + N(this.e)));
            const _cnt35 = Math.max(0, Math.floor(N(4)));
            for (let _rep35 = 0; _rep35 < _cnt35; _rep35++) {
              this.Player_movement.delete((N(this.a) - N(1)));
              if (!this.rt.warpActive) yield;
            }
            this.a = N(this.a) + N(-4);
          } else {
            if (B((B(equals(this.c, "5")) || B((B(equals(this.c, "8")) || B(equals(this.c, "11"))))))) {
              this.g = (N((N(mod((N(this.d) + N(180)), 360)) - N(180))) / N(2.6));
            } else {
              if (B((B(equals(this.c, 3)) || B(equals(this.c, 4))))) {
                this.g = (N(this.d) / N(1.5));
              } else {
                this.g = (N(this.d) / N(2));
              }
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
        const _cnt36 = Math.max(0, Math.floor(N(7)));
        for (let _rep36 = 0; _rep36 < _cnt36; _rep36++) {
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
      this.b = N(this.b) + N(-1);
      if (B((!B(equals(number, "b"))))) {
        this.b = number;
      }
      this.c = "";
      const _cnt37 = Math.max(0, Math.floor(N(2)));
      for (let _rep37 = 0; _rep37 < _cnt37; _rep37++) {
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
            const _cnt38 = Math.max(0, Math.floor(N(7)));
            for (let _rep38 = 0; _rep38 < _cnt38; _rep38++) {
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
              const _cnt39 = Math.max(0, Math.floor(N(30)));
              for (let _rep39 = 0; _rep39 < _cnt39; _rep39++) {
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
              const _cnt40 = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let _rep40 = 0; _rep40 < _cnt40; _rep40++) {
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
              const _cnt41 = Math.max(0, Math.floor(N((N(G.Shop_menu.length) - N(this.a)))));
              for (let _rep41 = 0; _rep41 < _cnt41; _rep41++) {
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
          if (B(equals(this.Mouse_touch, "New team"))) {
            this.rt.soundPlay("a1f3db72556b49c38988e811cae4f5e9.wav");
            this.Temp1_2.deleteAll();
            const _cnt42 = Math.max(0, Math.floor(N(8)));
            for (let _rep42 = 0; _rep42 < _cnt42; _rep42++) {
              this.Temp1_2.add("0");
              if (!this.rt.warpActive) yield;
            }
            this.a = "1";
            const _cnt43 = Math.max(0, Math.floor(N(5)));
            for (let _rep43 = 0; _rep43 < _cnt43; _rep43++) {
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

  // procedure: "Pen mode"
  *Pen_mode(): ScriptGen {
      this.switchCostume(this.Costume_cache___Pen);
      this.size = N((N(1) / N(0)));
  }

  // procedure: "Load cloud data %s %s"
  *Load_cloud_data(number: any, v_var: any): ScriptGen {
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
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      this.IDX = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.c))) + N((N(G.Number_of_data) - N(1)))));
      yield* this.Pick_up_fixed_5__b_c(v_var);
      this.Pickupped.add(this.c);
      if (B(G.IDs.contains(this.Pickupped.item(1)))) {
        this.IDY = (N(mod((N((N(this.Pickupped.item(2)) - N(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(1)))))) + N(45000)), 89999)) - N(45000));
        if (B((compare(this.IDY, "1") < 0))) {
          return;
        }
      }
      yield* this.Pick_up_fixed_1__b_c(v_var);
      if (B((!B(equals(this.c, G.Version))))) {
        return;
      }
      const _cnt44 = Math.max(0, Math.floor(N(2)));
      for (let _rep44 = 0; _rep44 < _cnt44; _rep44++) {
        yield* this.Pick_up_fixed_4__b_c(v_var);
        this.Pickupped.add((N(this.c) - N(5000)));
        if (!this.rt.warpActive) yield;
      }
      const _cnt45 = Math.max(0, Math.floor(N(7)));
      for (let _rep45 = 0; _rep45 < _cnt45; _rep45++) {
        yield* this.Pick_up_fixed_3__b_c(v_var);
        this.Pickupped.add((N(this.c) - N(500)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      this.d = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(57)));
      if (B((B(G.CSPID.contains(this.Pickupped.item(1))) || B((B((B(equals(this.c, G.Menu.item(85))) && B(equals(G.Menu.item(87), "1")))) || B((B(equals(S(this.d).length, "2")) && B((!B(equals(this.d, G.Date))))))))))) {
        return;
      }
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add((N(this.c) - N(1000)));
      this.d = "";
      this.i = (N((B(S(G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N((N(G.Number_of_data) - N(1)))))).toLowerCase().includes(S("!").toLowerCase())) || B((B(equals(this.Pickupped.item(1), G.Menu.item(85))) && B(equals(G.Menu.item(87), "1")))))) + N(0));
      const _cnt46 = Math.max(0, Math.floor(N(9)));
      for (let _rep46 = 0; _rep46 < _cnt46; _rep46++) {
        yield* this.Pick_up_fixed_7__b_c(v_var);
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
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add((N((N(this.c) - N(10))) * N(15)));
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add((N(this.c) + N(1)));
      this.d = "";
      this.g = "-";
      const _cnt47 = Math.max(0, Math.floor(N(6)));
      for (let _rep47 = 0; _rep47 < _cnt47; _rep47++) {
        yield* this.Pick_up_fixed_9__b_c(v_var);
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
                const _cnt48 = Math.max(0, Math.floor(N(5)));
                for (let _rep48 = 0; _rep48 < _cnt48; _rep48++) {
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
                  this.rt.soundPlay("d8f5787416a113b53319289f302ff456.wav");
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
                  const _cnt49 = Math.max(0, Math.floor(N(mathop("ceiling", (N(random(6, 8)) / N(G.Menu.item(67)))))));
                  for (let _rep49 = 0; _rep49 < _cnt49; _rep49++) {
                    yield* this.Get_mission_point("Money", "1");
                    yield* this.Fire("0000", "Money", this.Pickupped.item(3), this.Pickupped.item(4), random(0, 360), random(5, 10), "0", "0", "0", "0");
                    if (!this.rt.warpActive) yield;
                  }
                  this.f = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(this.Pickupped.item(1)))) + N(44)));
                  if (B((B((B(equals(G.Special_weapon, "1")) && B(equals(random(1, 3), "1")))) || B(equals(this.f, "1"))))) {
                    if (B(equals(this.f, "1"))) {
                      const _cnt50 = Math.max(0, Math.floor(N(random(2, 3))));
                      for (let _rep50 = 0; _rep50 < _cnt50; _rep50++) {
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
                    this.rt.soundPlay("de994ee677141f898077875c6c8ae30a.wav");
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
                    this.rt.soundPlay("815820848bdc4d6f27538eddc7e967f0.wav");
                  } else {
                    this.rt.soundPlay("1015724b2b32fd24c55455630777c95e.wav");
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
                    const _cnt51 = Math.max(0, Math.floor(N(mathop("ceiling", (N(random(4, 6)) / N(G.Menu.item(67)))))));
                    for (let _rep51 = 0; _rep51 < _cnt51; _rep51++) {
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
      const _cnt52 = Math.max(0, Math.floor(N(2)));
      for (let _rep52 = 0; _rep52 < _cnt52; _rep52++) {
        yield* this.Pick_up_fixed_4__b_c(v_var);
        this.Pickupped.add((N(this.c) - N(2000)));
        if (!this.rt.warpActive) yield;
      }
      if (B((B((compare("3000", this.Pickupped.item(21)) < 0)) || B((compare(this.Pickupped.item(22), this.Pickupped.item(21)) < 0))))) {
        return;
      }
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.Pickupped.add((N(this.c) * N(G.Buff_effect.item(10))));
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N((N(this.c) - N(100))) / N(100)));
      const _cnt53 = Math.max(0, Math.floor(N(5)));
      for (let _rep53 = 0; _rep53 < _cnt53; _rep53++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_fixed_7__b_c(v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_fixed_1__b_c(v_var);
      this.Pickupped.add(this.c);
      yield* this.Pick_up_fixed_2__b_c(v_var);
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
            const _cnt54 = Math.max(0, Math.floor(N(S(this.Temp1).length)));
            for (let _rep54 = 0; _rep54 < _cnt54; _rep54++) {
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
      yield* this.Pick_up_fixed_2__b_c(v_var);
      this.e = (N(this.c) - N(10));
      yield* this.Pick_up_fixed_4__b_c(v_var);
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
          const _cnt55 = Math.max(0, Math.floor(N(9)));
          for (let _rep55 = 0; _rep55 < _cnt55; _rep55++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        } else {
          const _cnt56 = Math.max(0, Math.floor(N(this.e)));
          for (let _rep56 = 0; _rep56 < _cnt56; _rep56++) {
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
          const _cnt57 = Math.max(0, Math.floor(N((N(8) - N(this.e)))));
          for (let _rep57 = 0; _rep57 < _cnt57; _rep57++) {
            this.Pickupped.add("-");
            if (!this.rt.warpActive) yield;
          }
        }
        const _cnt58 = Math.max(0, Math.floor(N(6)));
        for (let _rep58 = 0; _rep58 < _cnt58; _rep58++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      } else {
        const _cnt59 = Math.max(0, Math.floor(N(9)));
        for (let _rep59 = 0; _rep59 < _cnt59; _rep59++) {
          this.Pickupped.add("-");
          if (!this.rt.warpActive) yield;
        }
        if (B((!B((B(equals(this.e, "11")) || B(equals(this.e, "15"))))))) {
          this.c = (N(this.c) - N(1000));
        }
        const _cnt60 = Math.max(0, Math.floor(N((N(this.e) - N(10)))));
        for (let _rep60 = 0; _rep60 < _cnt60; _rep60++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
        this.Temp1_2.add(this.c);
        const _cnt61 = Math.max(0, Math.floor(N((N(15) - N(this.e)))));
        for (let _rep61 = 0; _rep61 < _cnt61; _rep61++) {
          this.Temp1_2.add("-");
          if (!this.rt.warpActive) yield;
        }
      }
      const _cnt62 = Math.max(0, Math.floor(N(2)));
      for (let _rep62 = 0; _rep62 < _cnt62; _rep62++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("-1");
      const _cnt63 = Math.max(0, Math.floor(N(3)));
      for (let _rep63 = 0; _rep63 < _cnt63; _rep63++) {
        yield* this.Pick_up_fixed_3__b_c(v_var);
        this.Pickupped.add((N(this.c) - N(500)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N(this.c) - N(100)));
      if (B((!B(equals(this.Temp1_2.item(1), "0000"))))) {
        if (B((!B(S(this.IDX).toLowerCase().includes(S("!").toLowerCase()))))) {
          if (B(G.Blocked_player.contains((S("#") + S(this.Temp1_2.item(1)))))) {
            this.d = "0";
            this.e = "0";
            this.f = G.Blocked_player.itemNum((S("#") + S(this.Temp1_2.item(1))));
            const _cnt64 = Math.max(0, Math.floor(N((N(S(G.Blocked_player.item((N(this.f) + N(1)))).length) / N(4)))));
            for (let _rep64 = 0; _rep64 < _cnt64; _rep64++) {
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
          }
        }
      }
      yield* this.Static_data("");
      const _cnt65 = Math.max(0, Math.floor(N(2)));
      for (let _rep65 = 0; _rep65 < _cnt65; _rep65++) {
        yield* this.Pick_up_fixed_1__b_c(v_var);
        this.Pickupped.add(this.c);
        if (!this.rt.warpActive) yield;
      }
      const _cnt66 = Math.max(0, Math.floor(N(2)));
      for (let _rep66 = 0; _rep66 < _cnt66; _rep66++) {
        yield* this.Pick_up_fixed_2__b_c(v_var);
        this.Pickupped.add((N(this.c) - N(50)));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Pick_up_fixed_4__b_c(v_var);
      this.Pickupped.add(this.c);
      if (B(equals(this.c, G.ID))) {
        if (B((compare("0", G.ID) < 0))) {
          if (B((!B(G.Team.contains((S("2") + S(G.Team_ID))))))) {
            if (B((!B(G.Ignored_invitation.contains(this.Pickupped.item(1)))))) {
              if (B((!B(equals(G.Menu.item(112), this.Pickupped.item(1)))))) {
                this.rt.soundPlay("f0a0b778ba0ef03014e0ce52261a07dc.wav");
                G.Menu.replace(112, this.Pickupped.item(1));
              }
            }
          }
        }
      }
      const _cnt67 = Math.max(0, Math.floor(N(3)));
      for (let _rep67 = 0; _rep67 < _cnt67; _rep67++) {
        yield* this.Static_data("0");
        if (!this.rt.warpActive) yield;
      }
      yield* this.Static_data("");
      yield* this.Pick_up_fixed_3__b_c(v_var);
      this.Pickupped.add((N(this.c) - N(550)));
      yield* this.Pick_up_user_name__b_c("b", v_var);
      this.Pickupped.add(this.c);
      yield* this.Find_player__a();
      if (B(equals(this.a, "-1"))) {
        this.a = "1";
        this.b = "0";
        const _cnt68 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
        for (let _rep68 = 0; _rep68 < _cnt68; _rep68++) {
          if (B(equals(G.CLOUD.item(this.a), ""))) {
            this.b = this.a;
          }
          this.a = N(this.a) + N(G.Number_of_data);
          if (!this.rt.warpActive) yield;
        }
        if (B(equals(this.b, "0"))) {
          this.a = "0";
          const _cnt69 = Math.max(0, Math.floor(N((N(G.Number_of_data) - N(1)))));
          for (let _rep69 = 0; _rep69 < _cnt69; _rep69++) {
            this.a = N(this.a) + N(1);
            G.CLOUD.add(this.Pickupped.item(this.a));
            if (!this.rt.warpActive) yield;
          }
          this.a = N(this.a) + N(1);
          this.b = letterOf(this.Pickupped.item(this.a), 3);
          this.c = (S(letterOf(this.Pickupped.item(this.a), 1)) + S(letterOf(this.Pickupped.item(this.a), 2)));
          const _cnt70 = Math.max(0, Math.floor(N(this.b)));
          for (let _rep70 = 0; _rep70 < _cnt70; _rep70++) {
            this.c = (S("!!") + S(this.c));
            if (!this.rt.warpActive) yield;
          }
          const _cnt71 = Math.max(0, Math.floor(N((N(9) - N(this.b)))));
          for (let _rep71 = 0; _rep71 < _cnt71; _rep71++) {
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
      const _cnt72 = Math.max(0, Math.floor(N(this.Pickupped.length)));
      for (let _rep72 = 0; _rep72 < _cnt72; _rep72++) {
        this.b = N(this.b) + N(1);
        this.f = G.CLOUD.item((N(this.a) + N(this.b)));
        if (B((B((compare("2", this.b) < 0)) && B((compare(this.b, "12") < 0))))) {
          if (B((!B((B(equals(this.Pickupped.item(1), G.ID)) && B((compare("4", this.b) < 0))))))) {
            if (B((compare("500", mathop("abs", (N(this.f) - N(this.Pickupped.item(this.b))))) < 0))) {
              G.CLOUD.replace((N(this.a) + N(this.b)), this.Pickupped.item(this.b));
            } else {
              this.c = this.Pickupped.item(this.b);
              if (B((B(equals(this.b, "3")) || B(equals(this.b, "4"))))) {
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
              yield* this.Add_player_movement((S("@") + S((N(this.a) + N(this.b)))));
            }
          }
        } else {
          if (B(equals(this.b, G.Number_of_data))) {
            if (B(S(this.f).toLowerCase().includes(S("!").toLowerCase()))) {
              this.c = "0";
              this.d = "";
              const _cnt73 = Math.max(0, Math.floor(N(10)));
              for (let _rep73 = 0; _rep73 < _cnt73; _rep73++) {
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
                const _cnt74 = Math.max(0, Math.floor(N(20)));
                for (let _rep74 = 0; _rep74 < _cnt74; _rep74++) {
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

  // procedure: "Find player [a]"
  *Find_player__a(): ScriptGen {
      this.a = "0";
      const _cnt75 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
      for (let _rep75 = 0; _rep75 < _cnt75; _rep75++) {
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
      const _cnt76 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
      for (let _rep76 = 0; _rep76 < _cnt76; _rep76++) {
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
            this.UF_list_idx = G.Team.itemNum((S("1") + S(this.Temp1_2.item(12))));
            if (B((compare(this.UF_list_idx, 0) > 0))) {
              this.c = this.UF_list_idx;
              if (B(equals(this.Temp1_2.item(1), this.Temp1_2.item(12)))) {
                G.Team.replace(this.c, (S("2") + S(this.Temp1_2.item(1))));
              } else {
                this.b = "0";
                const _cnt77 = Math.max(0, Math.floor(N(4)));
                for (let _rep77 = 0; _rep77 < _cnt77; _rep77++) {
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
              this.UF_list_idx = G.Team.itemNum((S("2") + S(this.Temp1_2.item(12))));
              if (B((compare(this.UF_list_idx, 0) > 0))) {
                this.c = this.UF_list_idx;
                this.b = "0";
                const _cnt78 = Math.max(0, Math.floor(N(4)));
                for (let _rep78 = 0; _rep78 < _cnt78; _rep78++) {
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
                const _cnt79 = Math.max(0, Math.floor(N(3)));
                for (let _rep79 = 0; _rep79 < _cnt79; _rep79++) {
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
                      const _cnt80 = Math.max(0, Math.floor(N(this.Temp1_2.item(52))));
                      for (let _rep80 = 0; _rep80 < _cnt80; _rep80++) {
                        yield* this.Stamp(this.x, this.y, this.b, "Buff");
                        this.turnRight(90);
                        if (!this.rt.warpActive) yield;
                      }
                    }
                    this.pointInDirection((N((N(this.rt.timer()) * N(80))) + N(45)));
                    if (B((compare("0", this.Temp1_2.item(53)) < 0))) {
                      const _cnt81 = Math.max(0, Math.floor(N(this.Temp1_2.item(53))));
                      for (let _rep81 = 0; _rep81 < _cnt81; _rep81++) {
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
                      }
                    }
                  }
                } else {
                  this.switchCostume(this.Costume_cache___Pen);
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
                        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
                          this.stamp();
                        }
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
                    if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
                      this.stamp();
                    }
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
                  this.UF_list_idx = this.Chat_user.itemNum(this.Temp1_2.item(1));
                  if (B((compare(this.UF_list_idx, 0) > 0))) {
                    this.f = this.UF_list_idx;
                    this.Chat_user.replace((N(this.f) + N(1)), (N(this.Chat_user.item((N(this.f) + N(1)))) - N(G.FPS_temp)));
                    if (B((compare(this.Chat_user.item((N(this.f) + N(1))), "1") < 0))) {
                      const _cnt82 = Math.max(0, Math.floor(N(2)));
                      for (let _rep82 = 0; _rep82 < _cnt82; _rep82++) {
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
                      this.c = "0";
                      this.d = "0";
                      const _cnt83 = Math.max(0, Math.floor(N(S(this.Temp1_2.item(G.Number_of_data)).length)));
                      for (let _rep83 = 0; _rep83 < _cnt83; _rep83++) {
                        this.c = N(this.c) + N(1);
                        this.switchCostume((S("Font ") + S(letterOf(this.Temp1_2.item(G.Number_of_data), this.c))));
                        this.d = N(this.d) + N((N((N(this.Font_size___Draw.item(this.costumeNumberName("number"))) * N(2))) + N(2)));
                        if (!this.rt.warpActive) yield;
                      }
                      if (B((compare(this.d, "94") < 0))) {
                        this.d = "94";
                      }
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
      const _cnt84 = Math.max(0, Math.floor(N(G.Number_of_data)));
      for (let _rep84 = 0; _rep84 < _cnt84; _rep84++) {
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
        this.Render_cache___grid_offset = mod((N(0) - N(G.All_camera_x)), 50);
        const _cnt85 = Math.max(0, Math.floor(N((N((N(mathop("abs", this.a)) * N(2))) + N(1)))));
        for (let _rep85 = 0; _rep85 < _cnt85; _rep85++) {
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
        const _cnt86 = Math.max(0, Math.floor(N((N((N(this.a) * N(2))) + N(1)))));
        for (let _rep86 = 0; _rep86 < _cnt86; _rep86++) {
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

  // procedure: "Hit wall"
  *Hit_wall(): ScriptGen {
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
      this.Render_cache___inventory_width = (N(v_length) - N(9));
      this.Render_cache___inventory_reverse = (N(0) - N(this.Render_cache___inventory_width));
      const _cnt107 = Math.max(0, Math.floor(N(this.a)));
      for (let _rep107 = 0; _rep107 < _cnt107; _rep107++) {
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
      const _cnt108 = Math.max(0, Math.floor(N((N(18) - N(this.a)))));
      for (let _rep108 = 0; _rep108 < _cnt108; _rep108++) {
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
          const _cnt109 = Math.max(0, Math.floor(N(this.a)));
          for (let _rep109 = 0; _rep109 < _cnt109; _rep109++) {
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
          yield* this.Shot_roll();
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
                    this.rt.soundPlay("dd62bda018f33c803acb3f0b7ed00968.wav");
                  } else {
                    this.rt.soundPlay("1778f0e3d998b89e9975ab83e3615180.wav");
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
            this.rt.soundPlay("f63c3a95639927b2e03040bf378334fb.wav");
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
        const _cnt110 = Math.max(0, Math.floor(N(116)));
        for (let _rep110 = 0; _rep110 < _cnt110; _rep110++) {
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
        const _cnt111 = Math.max(0, Math.floor(N(6)));
        for (let _rep111 = 0; _rep111 < _cnt111; _rep111++) {
          this.Inventory_mode.add("");
          if (!this.rt.warpActive) yield;
        }
        const _cnt112 = Math.max(0, Math.floor(N(15)));
        for (let _rep112 = 0; _rep112 < _cnt112; _rep112++) {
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
        const _cnt113 = Math.max(0, Math.floor(N(8)));
        for (let _rep113 = 0; _rep113 < _cnt113; _rep113++) {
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
        const _cnt114 = Math.max(0, Math.floor(N(7)));
        for (let _rep114 = 0; _rep114 < _cnt114; _rep114++) {
          G.Turrets.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.Team_chat.deleteAll();
        G.My_shot.deleteAll();
        const _cnt115 = Math.max(0, Math.floor(N(9)));
        for (let _rep115 = 0; _rep115 < _cnt115; _rep115++) {
          G.My_shot.add("0000000");
          if (!this.rt.warpActive) yield;
        }
        this.Players_hit.deleteAll();
        G.My_hit.deleteAll();
        const _cnt116 = Math.max(0, Math.floor(N(6)));
        for (let _rep116 = 0; _rep116 < _cnt116; _rep116++) {
          G.My_hit.add("000000000");
          if (!this.rt.warpActive) yield;
        }
        G.DATA.deleteAll();
        const _cnt117 = Math.max(0, Math.floor(N(10)));
        for (let _rep117 = 0; _rep117 < _cnt117; _rep117++) {
          G.DATA.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Motion.deleteAll();
        const _cnt118 = Math.max(0, Math.floor(N(10)));
        for (let _rep118 = 0; _rep118 < _cnt118; _rep118++) {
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
        const _cnt119 = Math.max(0, Math.floor(N(19)));
        for (let _rep119 = 0; _rep119 < _cnt119; _rep119++) {
          G.Mobile_2.add("0");
          if (!this.rt.warpActive) yield;
        }
        this.a = "1";
        const _cnt120 = Math.max(0, Math.floor(N((N(G.Buff.length) / N(20)))));
        for (let _rep120 = 0; _rep120 < _cnt120; _rep120++) {
          this.Buff_name.add(G.Buff.item(this.a));
          this.a = N(this.a) + N(20);
          if (!this.rt.warpActive) yield;
        }
        G.Bullet_damage.deleteAll();
        this.Bullet_name.deleteAll();
        this.Bullet.deleteAll();
        this.a = "0";
        while (B((compare(this.a, G.Bullet_list.length) < 0))) {
          this.a = N(this.a) + N(1);
          this.c = this.a;
          this.b = "0";
          this.d_2 = "5";
          this.Bullet_name.add(G.Bullet_list.item(this.a));
          this.Bullet.add(this.a);
          while (!B(equals(G.Bullet_list.item(this.a), ""))) {
            if (B((B(equals(G.Bullet_list.item(this.a), "Roll step")) || B(equals(G.Bullet_list.item(this.a), "Roll homing"))))) {
              this.d_2 = "6";
            }
            if (B((B(equals(G.Bullet_list.item(this.a), "Break wall")) || B((B(equals(G.Bullet_list.item(this.a), "Set length")) || B(equals(G.Bullet_list.item(this.a), "Sword damage"))))))) {
              this.b = "1";
            }
            this.a = N(this.a) + N(1);
            if (!this.rt.warpActive) yield;
          }
          if (B((B((compare("1", this.c) < 0)) && B(equals(G.Bullet_list.item((N(this.c) - N(2))), ""))))) {
            this.b = "0";
          }
          if (B(G.Remaining_bullet.contains(G.Bullet_list.item(this.c)))) {
            this.b = "0";
          }
          if (B(equals(this.b, "1"))) {
            this.a = this.c;
            while (!B(equals(G.Bullet_list.item(this.a), ""))) {
              this.b = "-";
              if (B((B(equals(G.Bullet_list.item(this.a), "Damage")) || B(equals(G.Bullet_list.item(this.a), "Sword damage"))))) {
                this.b = G.Bullet_list.item((N(this.a) + N(1)));
              }
              if (B(equals(G.Bullet_list.item(this.a), "Laser"))) {
                this.b = G.Bullet_list.item((N(this.a) + N(5)));
              }
              if (B((!B(equals(this.b, "-"))))) {
                if (B(G.Bullet_damage.contains(G.Bullet_list.item(this.c)))) {
                  this.c = (N(G.Bullet_damage.itemNum(G.Bullet_list.item(this.c))) + N(1));
                  G.Bullet_damage.replace(this.c, (N((N(this.b) + N(G.Bullet_damage.item(this.c)))) / N(2)));
                } else {
                  G.Bullet_damage.add(G.Bullet_list.item(this.c));
                  G.Bullet_damage.add(this.b);
                }
                G.Bullet_damage.add(this.d_2);
              }
              this.a = N(this.a) + N(1);
              if (!this.rt.warpActive) yield;
            }
          }
          while (!B(equals(G.Bullet_list.item(this.a), ""))) {
            this.a = N(this.a) + N(1);
            if (!this.rt.warpActive) yield;
          }
          if (!this.rt.warpActive) yield;
        }
        this.a = "6";
        const _cnt121 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
        for (let _rep121 = 0; _rep121 < _cnt121; _rep121++) {
          G.Character_tree.replace(this.a, "0");
          this.a = N(this.a) + N(10);
          if (!this.rt.warpActive) yield;
        }
        G.Weapon_name.deleteAll();
        G.Weapon.deleteAll();
        this.a = "1";
        const _cnt122 = Math.max(0, Math.floor(N((N(G.Item_list.length) / N(14)))));
        for (let _rep122 = 0; _rep122 < _cnt122; _rep122++) {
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
          const _cnt123 = Math.max(0, Math.floor(N((N(S(this.costumeNumberName("name")).length) - N(1)))));
          for (let _rep123 = 0; _rep123 < _cnt123; _rep123++) {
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
        const _cnt124 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let _rep124 = 0; _rep124 < _cnt124; _rep124++) {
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
        const _cnt125 = Math.max(0, Math.floor(N(G.Weapon_name.length)));
        for (let _rep125 = 0; _rep125 < _cnt125; _rep125++) {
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
        const _cnt126 = Math.max(0, Math.floor(N((N(G.Pet_data.length) / N(10)))));
        for (let _rep126 = 0; _rep126 < _cnt126; _rep126++) {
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
        const _cnt127 = Math.max(0, Math.floor(N(6)));
        for (let _rep127 = 0; _rep127 < _cnt127; _rep127++) {
          this.a = N(this.a) + N(1);
          this.b = "0";
          this.c = "99999";
          this.d = "-99999";
          const _cnt128 = Math.max(0, Math.floor(N((N(G.Character_2.length) / N(15)))));
          for (let _rep128 = 0; _rep128 < _cnt128; _rep128++) {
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
        const _cnt129 = Math.max(0, Math.floor(N(5)));
        for (let _rep129 = 0; _rep129 < _cnt129; _rep129++) {
          const _cnt130 = Math.max(0, Math.floor(N(2)));
          for (let _rep130 = 0; _rep130 < _cnt130; _rep130++) {
            G.Inventory_2.add("");
            if (!this.rt.warpActive) yield;
          }
          const _cnt131 = Math.max(0, Math.floor(N(4)));
          for (let _rep131 = 0; _rep131 < _cnt131; _rep131++) {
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
        this.switchCostume(this.Costume_cache___Small);
      } else {
        this.switchCostume(this.Costume_cache___Pen);
      }
      this.size = N(size);
      this.switchCostume(costume);
  }

  // procedure: "Draw bullet %s %b"
  *Draw_bullet(size: any, Golden_Bot: any): ScriptGen {
      this.rotationStyle = "all around";
      this.a = "0";
      const _cnt132 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
      for (let _rep132 = 0; _rep132 < _cnt132; _rep132++) {
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt133 = Math.max(0, Math.floor(N(10)));
        for (let _rep133 = 0; _rep133 < _cnt133; _rep133++) {
          this.b = N(this.b) + N(1);
          this.Temp1_2.add(G.Bullet_and_effect.item((N(this.a) + N(this.b))));
          if (!this.rt.warpActive) yield;
        }
        if (B((B(equals(this.Temp1_2.item(1), "0000")) || B(G.IDs.contains(this.Temp1_2.item(1)))))) {
          yield* this.Pen_mode();
          this.IDX = (N((N(this.Temp1_2.item(3)) - N(G.All_camera_x))) * N(G.Zoom_temp));
          this.IDY = (N((N(this.Temp1_2.item(4)) - N(G.All_camera_y))) * N(G.Zoom_temp));
          this.pointInDirection(this.Temp1_2.item(5));
          if (B((B((compare(mathop("abs", this.IDX), 2800) < 0)) && B((compare(mathop("abs", this.IDY), 2000) < 0))))) {
            if (B((B(equals(this.Temp1_2.item(2), "Money")) && B(equals(this.rt.current("MONTH"), "12"))))) {
              this.switchCostume(this.Costume_cache____Money_star);
            } else {
              this.switchCostume((S(":") + S(this.Temp1_2.item(2))));
            }
            if (B((!B(equals(this.costumeNumberName("name"), "Pen"))))) {
              yield* this.Stamp(this.IDX, this.IDY, size, this.costumeNumberName("name"));
            }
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
          const _cnt134 = Math.max(0, Math.floor(N(10)));
          for (let _rep134 = 0; _rep134 < _cnt134; _rep134++) {
            this.b = N(this.b) + N(1);
            G.Bullet_and_effect.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
            if (!this.rt.warpActive) yield;
          }
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      this.a = this.Delete_bullet.length;
      const _cnt135 = Math.max(0, Math.floor(N(this.Delete_bullet.length)));
      for (let _rep135 = 0; _rep135 < _cnt135; _rep135++) {
        const _cnt136 = Math.max(0, Math.floor(N(10)));
        for (let _rep136 = 0; _rep136 < _cnt136; _rep136++) {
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
              this.rt.soundPlay("14bbad0f0930073ea4d56b7fc29314d9.wav");
              G.Menu.replace(98, "0");
              G.Shield = N(G.Shield) + N((N(0) - N(this.a)));
              if (B((compare(G.Shield, "0") < 0))) {
                G.Shield = "0";
              }
            } else {
              G.Health = N(G.Health) + N((N(0) - N(this.Bullet_damage)));
              G.Health = N(G.Health) + N((N(0) - N(this.Bomb_damage)));
              if (B((compare("0", this.a) < 0))) {
                this.rt.soundPlay("c88062c14a33b3862fd63e922f22f8ab.wav");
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
                this.rt.soundPlay("6d4c56c575b5ea49a97b20ddde0bdc2e.wav");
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
                this.rt.soundPlay("e1c0b19f4acf9b5e8912d7c550325f4b.wav");
                G.My_hit.add((S(this.Hit_ID) + S((S((N(Math.round(N(this.a))) + N(300))) + S("00")))));
                G.Menu.replace(15, "150");
                G.Menu.replace(16, this.Hit_ID);
                yield* this.Get_mission_point("Death", "1");
                yield* this.Add_combat_data("Death", this.a, this.Hit_ID);
                if (B(equals(G.SURVIVAL, "1"))) {
                  this.b = "1";
                  this.Temp1_2.deleteAll();
                  const _cnt137 = Math.max(0, Math.floor(N(5)));
                  for (let _rep137 = 0; _rep137 < _cnt137; _rep137++) {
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
                  const _cnt138 = Math.max(0, Math.floor(N(this.c)));
                  for (let _rep138 = 0; _rep138 < _cnt138; _rep138++) {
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
        this.switchCostume(this.Costume_cache___Guy);
        this.size = N(size);
        this.pointInDirection(90);
        if (B((B((!B(equals(this.costumeNumberName("name"), "Pen")))) && B((B((compare(mathop("abs", this.x), 400) < 0)) && B((compare(mathop("abs", this.y), 320) < 0))))))) {
          this.stamp();
        }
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
        const _cnt139 = Math.max(0, Math.floor(N(8)));
        for (let _rep139 = 0; _rep139 < _cnt139; _rep139++) {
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
          const _cnt140 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep140 = 0; _rep140 < _cnt140; _rep140++) {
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
            const _cnt141 = Math.max(0, Math.floor(N(4)));
            for (let _rep141 = 0; _rep141 < _cnt141; _rep141++) {
              G.Bullet_and_effect.add("0");
              if (!this.rt.warpActive) yield;
            }
            yield* this.Create_guard((S(this.Temp2) + S((S("/") + S(this.Temp3)))));
            return;
          }
          if (B(equals(create_type, "シールドファンネル"))) {
            yield* this.Make_sound(this.Temp1_2.item(3), this.Temp1_2.item(4), "シールドファンネル");
            this.Temp1 = (N(Math.round(N((N(this.Temp1_2.item(5)) / N(45))))) * N(45));
            const _cnt142 = Math.max(0, Math.floor(N(2)));
            for (let _rep142 = 0; _rep142 < _cnt142; _rep142++) {
              yield* this.Fire(this.Temp1_2.item(1), "シールドファンネル", (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1)) * N(36)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1)) * N(36)))), this.Temp1, this.Temp1, "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N(180);
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "ガード破壊"))) {
            if (B(equals(G.Lag_cutter, "0"))) {
              const _cnt143 = Math.max(0, Math.floor(N(5)));
              for (let _rep143 = 0; _rep143 < _cnt143; _rep143++) {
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
            const _cnt144 = Math.max(0, Math.floor(N(temp2)));
            for (let _rep144 = 0; _rep144 < _cnt144; _rep144++) {
              yield* this.Fire(this.Temp1_2.item(1), temp1, (N(this.Temp1_2.item(3)) + N((N(mathop("sin", this.Temp1)) * N(20)))), (N(this.Temp1_2.item(4)) + N((N(mathop("cos", this.Temp1)) * N(20)))), this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N((N(360) / N(temp2)));
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "スパイク爆発"))) {
            this.Temp1 = this.Temp1_2.item(5);
            const _cnt145 = Math.max(0, Math.floor(N(5)));
            for (let _rep145 = 0; _rep145 < _cnt145; _rep145++) {
              yield* this.Fire(this.Temp1_2.item(1), "Gobo spike", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, "0", "0", "0", "0", "0");
              this.Temp1 = N(this.Temp1) + N(72);
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "クレイモア爆発"))) {
            const _cnt146 = Math.max(0, Math.floor(N(10)));
            for (let _rep146 = 0; _rep146 < _cnt146; _rep146++) {
              this.Temp1 = (N(this.Temp1_2.item(5)) + N(random(-30, 30)));
              yield* this.Fire(this.Temp1_2.item(1), "鉄球", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, temp1, temp2, (N(temp3) + N((N(random(-20, 20)) / N(10)))), temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "鉄球爆発"))) {
            const _cnt147 = Math.max(0, Math.floor(N(temp5)));
            for (let _rep147 = 0; _rep147 < _cnt147; _rep147++) {
              this.Temp1 = random(1, 360);
              yield* this.Fire(this.Temp1_2.item(1), "鉄球", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1, temp1, temp2, (N(temp3) + N((N(random(-20, 20)) / N(10)))), temp4, "0");
              if (!this.rt.warpActive) yield;
            }
            return;
          }
          if (B(equals(create_type, "飛び散り爆発"))) {
            yield* this.Fire(this.Temp1_2.item(1), "爆発", this.Temp1_2.item(3), this.Temp1_2.item(4), this.Temp1_2.item(5), temp1, temp2, temp3, temp4, temp5);
            const _cnt148 = Math.max(0, Math.floor(N(6)));
            for (let _rep148 = 0; _rep148 < _cnt148; _rep148++) {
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
            const _cnt149 = Math.max(0, Math.floor(N(3)));
            for (let _rep149 = 0; _rep149 < _cnt149; _rep149++) {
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
              const _cnt150 = Math.max(0, Math.floor(N(3)));
              for (let _rep150 = 0; _rep150 < _cnt150; _rep150++) {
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
            const _cnt151 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
            for (let _rep151 = 0; _rep151 < _cnt151; _rep151++) {
              if (B(equals(G.Bullet_and_effect.item((N(this.f) + N(6))), G.Charge))) {
                const _cnt152 = Math.max(0, Math.floor(N(10)));
                for (let _rep152 = 0; _rep152 < _cnt152; _rep152++) {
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
                      const _cnt153 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
                      for (let _rep153 = 0; _rep153 < _cnt153; _rep153++) {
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
          const _cnt154 = Math.max(0, Math.floor(N(7)));
          for (let _rep154 = 0; _rep154 < _cnt154; _rep154++) {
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
          const _cnt155 = Math.max(0, Math.floor(N(this.c)));
          for (let _rep155 = 0; _rep155 < _cnt155; _rep155++) {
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
          const _cnt156 = Math.max(0, Math.floor(N(8)));
          for (let _rep156 = 0; _rep156 < _cnt156; _rep156++) {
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
                yield* this.Draw_text_image("Mobile: OFF", "80", "L", "65", "UI label / Mobile: OFF", 62.800000000000004, 124.80000000000001, 32, 5.6000000000000005, 11);
              } else {
                yield* this.Draw_text_image("Mobile: ON", "80", "L", "65", "UI label / Mobile: ON", 56.800000000000004, 113.60000000000001, 40, 6.4, 10);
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
              yield* this.Draw_text_image("Next", "88", "C", "189", "UI label / Next", 28.16, 56.32, 20, 5.28, 4);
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
              const _cnt157 = Math.max(0, Math.floor(N((N(this.Starter.length) - N(3)))));
              for (let _rep157 = 0; _rep157 < _cnt157; _rep157++) {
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
              const _cnt158 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
              for (let _rep158 = 0; _rep158 < _cnt158; _rep158++) {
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
              this.switchCostume(this.Costume_cache___Pen);
              this.switchCostume((S(this.b) + S(" hand+")));
              if (B((B(equals(this.costumeNumberName("name"), "Pen")) || B(equals(G.CLOUD.item((N(this.a) + N(24))), "0"))))) {
                yield* this.Stamp("-195", (N(menu) - N(160)), "65", (S(this.b) + S(" hand")));
                yield* this.Stamp("-195", (N(menu) - N(192)), "65", (S(this.b) + S(" hand")));
              } else {
                yield* this.Stamp("-195", (N(menu) - N(160)), "65", (S(this.b) + S(" hand+")));
                yield* this.Stamp("-195", (N(menu) - N(192)), "65", (S(this.b) + S(" hand+")));
              }
              if (B(equals(G.CLOUD.item((N(this.a) + N(24))), "1"))) {
                yield* this.Stamp("-206", (N(menu) - N(176)), "65", (S(this.b) + S(" body+")));
              } else {
                yield* this.Stamp("-206", (N(menu) - N(176)), "65", (S(this.b) + S(" body")));
              }
              this.b = "-180";
              this.c = "0";
              this.d = (N(menu) - N(170));
              const _cnt159 = Math.max(0, Math.floor(N(5)));
              for (let _rep159 = 0; _rep159 < _cnt159; _rep159++) {
                this.gotoXY(this.b, this.d);
                this.setPenColor("#000000");
                yield* this.Draw_item_box(G.Weapon_name.item(G.CLOUD.item((N(this.a) + N((N(36) + N(this.c)))))));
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
              const _cnt160 = Math.max(0, Math.floor(N(G.Shop_menu.length)));
              for (let _rep160 = 0; _rep160 < _cnt160; _rep160++) {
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
                  const _cnt161 = Math.max(0, Math.floor(N(5)));
                  for (let _rep161 = 0; _rep161 < _cnt161; _rep161++) {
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
              this.setPenColor("#333333");
              this.setPenSize(5);
              this.gotoXY(-220, (N(menu) - N(160)));
              this.penDown();
              this.changeXBy(440);
              this.penUp();
              this.Temp1 = (N(G.Menu.item(25)) * N(10));
              this.switchCostume(this.Costume_cache___Pen);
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
              const _cnt162 = Math.max(0, Math.floor(N(G.Menu.item(88))));
              for (let _rep162 = 0; _rep162 < _cnt162; _rep162++) {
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
                const _cnt163 = Math.max(0, Math.floor(N(3)));
                for (let _rep163 = 0; _rep163 < _cnt163; _rep163++) {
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
              const _cnt164 = Math.max(0, Math.floor(N(5)));
              for (let _rep164 = 0; _rep164 < _cnt164; _rep164++) {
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
              this.a = "0";
              this.b = "-180";
              this.c = (N(menu) - N(215));
              const _cnt165 = Math.max(0, Math.floor(N(G.Menu.item(25))));
              for (let _rep165 = 0; _rep165 < _cnt165; _rep165++) {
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
              const _cnt166 = Math.max(0, Math.floor(N((N(G.Got_weapon.length) - N(this.a)))));
              for (let _rep166 = 0; _rep166 < _cnt166; _rep166++) {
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
              const _cnt167 = Math.max(0, Math.floor(N(30)));
              for (let _rep167 = 0; _rep167 < _cnt167; _rep167++) {
                this.a = N(this.a) + N(1);
                this.b = N(this.b) + N(1);
                this.Inventory_mode.replace(this.a, G.Inventory_2.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              this.gotoXY(35, (N(menu) - N(70)));
              this.a = "0";
              const _cnt168 = Math.max(0, Math.floor(N(3)));
              for (let _rep168 = 0; _rep168 < _cnt168; _rep168++) {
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
              const _cnt169 = Math.max(0, Math.floor(N(this.c)));
              for (let _rep169 = 0; _rep169 < _cnt169; _rep169++) {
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
                const _cnt170 = Math.max(0, Math.floor(N(this.a)));
                for (let _rep170 = 0; _rep170 < _cnt170; _rep170++) {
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
                const _cnt171 = Math.max(0, Math.floor(N(7)));
                for (let _rep171 = 0; _rep171 < _cnt171; _rep171++) {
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
                const _cnt172 = Math.max(0, Math.floor(N((N((N(G.Character_tree.length) / N(10))) - N(1)))));
                for (let _rep172 = 0; _rep172 < _cnt172; _rep172++) {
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
                    const _cnt173 = Math.max(0, Math.floor(N(11)));
                    for (let _rep173 = 0; _rep173 < _cnt173; _rep173++) {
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
                const _cnt174 = Math.max(0, Math.floor(N((N(G.Character_tree.length) / N(10)))));
                for (let _rep174 = 0; _rep174 < _cnt174; _rep174++) {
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
                yield* this.Draw_text_image("Status", "85", "C", "162", "UI label / Status", 38.25, 76.5, 19, 5.1, 6);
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
                this.changeXBy((N(this.a) / N(1.6666666666666667)));
                this.penUp();
                this.changeXBy((N((N(0) - N(this.a))) / N(1.6666666666666667)));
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
                const _cnt175 = Math.max(0, Math.floor(N(18)));
                for (let _rep175 = 0; _rep175 < _cnt175; _rep175++) {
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
                this.b = G.Skill_2.item((N(G.Skill) + N(3)));
                if (B((compare("1", this.b) < 0))) {
                  this.changeXBy((N((N(this.b) - N(1))) * N(-6)));
                  this.setPenColor("#00ffff");
                  this.setPenSize(10);
                  const _cnt176 = Math.max(0, Math.floor(N(this.b)));
                  for (let _rep176 = 0; _rep176 < _cnt176; _rep176++) {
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
            const _cnt177 = Math.max(0, Math.floor(N(4)));
            for (let _rep177 = 0; _rep177 < _cnt177; _rep177++) {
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
              const _cnt178 = Math.max(0, Math.floor(N(5)));
              for (let _rep178 = 0; _rep178 < _cnt178; _rep178++) {
                this.changeYBy(-45);
                this.setX(-177);
                if (B((B((compare(mathop("abs", this.rt.mouse.x), "195") < 0)) && B((compare(mathop("abs", (N(this.rt.mouse.y) - N(this.y))), "18") < 0))))) {
                  this.setPenColor("#b3b3b3");
                  if (B(equals(letterOf(G.Team.item(this.a), 1), "2"))) {
                    this.Mouse_touch = "About team";
                    this.Touch = (N(G.Team.item(this.a)) - N(20000));
                    const _cnt179 = Math.max(0, Math.floor(N((N(4) - N(S(this.Touch).length)))));
                    for (let _rep179 = 0; _rep179 < _cnt179; _rep179++) {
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
              const _cnt180 = Math.max(0, Math.floor(N(5)));
              for (let _rep180 = 0; _rep180 < _cnt180; _rep180++) {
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
                yield* this.Draw_text_image("New team", "140", "L", "-185", "UI label / New team", 89.6, 184.79999999999998, 13, 14, 8);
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
              const _cnt181 = Math.max(0, Math.floor(N(2)));
              for (let _rep181 = 0; _rep181 < _cnt181; _rep181++) {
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
                yield* this.Draw_text_image("OFF", "80", "C", "103", "UI label / OFF", 20.8, 41.6, 32, 5.6000000000000005, 3);
              } else {
                yield* this.Draw_text_image("ON", "80", "C", "103", "UI label / ON", 14.8, 30.400000000000002, 40, 6.4, 2);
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
                yield* this.Draw_text_image("Free", "80", "C", "120", "UI label / Free", 23.200000000000003, 48, 5, 5.6000000000000005, 4);
              } else {
                yield* this.Draw_text_image("Private", "80", "C", "120", "UI label / Private", 38.800000000000004, 78.4, 5, 5.6000000000000005, 7);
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
                  const _cnt182 = Math.max(0, Math.floor(N(12)));
                  for (let _rep182 = 0; _rep182 < _cnt182; _rep182++) {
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
                const _cnt183 = Math.max(0, Math.floor(N(4)));
                for (let _rep183 = 0; _rep183 < _cnt183; _rep183++) {
                  this.a = N(this.a) + N(1);
                  if (B((!B(equals(G.Team.item(this.a), ""))))) {
                    this.b = N(this.b) + N(1);
                    this.d = G.CLOUD.item((N(G.ID_num.item(G.IDs.itemNum(G.Team.item(this.a)))) + N((N(G.Number_of_data) - N(1)))));
                    if (B((compare("13", S(this.d).length) < 0))) {
                      this.e = "0";
                      this.f = "";
                      const _cnt184 = Math.max(0, Math.floor(N(12)));
                      for (let _rep184 = 0; _rep184 < _cnt184; _rep184++) {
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
              yield* this.Draw_text_image("Back", "110", "C", "-130", "UI label / Back", 33.550000000000004, 68.2, 11, 7.700000000000001, 4);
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
                const _cnt185 = Math.max(0, Math.floor(N(8)));
                for (let _rep185 = 0; _rep185 < _cnt185; _rep185++) {
                  this.Temp1_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                this.a = "1";
                const _cnt186 = Math.max(0, Math.floor(N(5)));
                for (let _rep186 = 0; _rep186 < _cnt186; _rep186++) {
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
                const _cnt187 = Math.max(0, Math.floor(N(3)));
                for (let _rep187 = 0; _rep187 < _cnt187; _rep187++) {
                  const _cnt188 = Math.max(0, Math.floor(N(3)));
                  for (let _rep188 = 0; _rep188 < _cnt188; _rep188++) {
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
          const _cnt189 = Math.max(0, Math.floor(N(4)));
          for (let _rep189 = 0; _rep189 < _cnt189; _rep189++) {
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
            const _cnt190 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let _rep190 = 0; _rep190 < _cnt190; _rep190++) {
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
                    const _cnt191 = Math.max(0, Math.floor(N(5)));
                    for (let _rep191 = 0; _rep191 < _cnt191; _rep191++) {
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
            const _cnt192 = Math.max(0, Math.floor(N((N(this.Temp1_2.length) / N(2)))));
            for (let _rep192 = 0; _rep192 < _cnt192; _rep192++) {
              this.a = N(this.a) + N(2);
              this.b = "0";
              this.c = "0";
              const _cnt193 = Math.max(0, Math.floor(N((N(this.Temp2_2.length) / N(2)))));
              for (let _rep193 = 0; _rep193 < _cnt193; _rep193++) {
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
              const _cnt194 = Math.max(0, Math.floor(N(8)));
              for (let _rep194 = 0; _rep194 < _cnt194; _rep194++) {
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
              const _cnt195 = Math.max(0, Math.floor(N(5)));
              for (let _rep195 = 0; _rep195 < _cnt195; _rep195++) {
                if (B((compare("0", this.Temp2_2.item((N(this.a) + N(2)))) < 0))) {
                  if (B((compare("10", S(this.Temp2_2.item((N(this.a) + N(1)))).length) < 0))) {
                    this.b = "";
                    this.c = "0";
                    const _cnt196 = Math.max(0, Math.floor(N(10)));
                    for (let _rep196 = 0; _rep196 < _cnt196; _rep196++) {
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
            const _cnt197 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
            for (let _rep197 = 0; _rep197 < _cnt197; _rep197++) {
              if (B((!B(equals(G.CLOUD.item((N(this.a) + N(1))), ""))))) {
                this.Temp1_2.add(G.CLOUD.item((N(this.a) + N(36))));
              }
              this.a = N(this.a) + N(G.Number_of_data);
              if (!this.rt.warpActive) yield;
            }
            this.a = "0";
            this.b = "0";
            const _cnt198 = Math.max(0, Math.floor(N(this.Temp1_2.length)));
            for (let _rep198 = 0; _rep198 < _cnt198; _rep198++) {
              this.a = N(this.a) + N(1);
              this.b = N(this.b) + N(this.Temp1_2.item(this.a));
              if (!this.rt.warpActive) yield;
            }
            this.b = (N(this.b) / N(this.Temp1_2.length));
            this.a = "0";
            this.c = "0";
            const _cnt199 = Math.max(0, Math.floor(N(this.Temp1_2.length)));
            for (let _rep199 = 0; _rep199 < _cnt199; _rep199++) {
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
          const _cnt200 = Math.max(0, Math.floor(N(4)));
          for (let _rep200 = 0; _rep200 < _cnt200; _rep200++) {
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
          const _cnt201 = Math.max(0, Math.floor(N((N(G.Wall___object.length) / N(7)))));
          for (let _rep201 = 0; _rep201 < _cnt201; _rep201++) {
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
                  this.switchCostume(this.Costume_cache___Wall);
                }
                if (B(equals(this.b, "6"))) {
                  this.switchCostume(this.Costume_cache___Spike_wall);
                }
                if (B(equals(this.b, "18"))) {
                  this.switchCostume(this.Costume_cache___Grid_wall);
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
            this.a = "0";
            const _cnt202 = Math.max(0, Math.floor(N((N(G.Bullet_and_effect.length) / N(10)))));
            for (let _rep202 = 0; _rep202 < _cnt202; _rep202++) {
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
          const _cnt203 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep203 = 0; _rep203 < _cnt203; _rep203++) {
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
        const _cnt204 = Math.max(0, Math.floor(N((N(this.Rank.length) / N(2)))));
        for (let _rep204 = 0; _rep204 < _cnt204; _rep204++) {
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
      const _cnt205 = Math.max(0, Math.floor(N((N(G.Buff_Debuff.length) / N(2)))));
      for (let _rep205 = 0; _rep205 < _cnt205; _rep205++) {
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
      const _cnt206 = Math.max(0, Math.floor(N(v_length)));
      for (let _rep206 = 0; _rep206 < _cnt206; _rep206++) {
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
                      const _cnt207 = Math.max(0, Math.floor(N(5)));
                      for (let _rep207 = 0; _rep207 < _cnt207; _rep207++) {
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
      const _cnt208 = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
      for (let _rep208 = 0; _rep208 < _cnt208; _rep208++) {
        this.b = "0";
        this.Temp1_2.deleteAll();
        const _cnt209 = Math.max(0, Math.floor(N(10)));
        for (let _rep209 = 0; _rep209 < _cnt209; _rep209++) {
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
            const _cnt210 = Math.max(0, Math.floor(N((N(this.Screen_effect.length) / N(10)))));
            for (let _rep210 = 0; _rep210 < _cnt210; _rep210++) {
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
        const _cnt211 = Math.max(0, Math.floor(N(10)));
        for (let _rep211 = 0; _rep211 < _cnt211; _rep211++) {
          this.b = N(this.b) + N(1);
          this.Screen_effect.replace((N(this.a) + N(this.b)), this.Temp1_2.item(this.b));
          if (!this.rt.warpActive) yield;
        }
        this.a = N(this.a) + N(10);
        if (!this.rt.warpActive) yield;
      }
      this.a = this.Delete_screen_effect.length;
      const _cnt212 = Math.max(0, Math.floor(N(this.Delete_screen_effect.length)));
      for (let _rep212 = 0; _rep212 < _cnt212; _rep212++) {
        const _cnt213 = Math.max(0, Math.floor(N(10)));
        for (let _rep213 = 0; _rep213 < _cnt213; _rep213++) {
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
            const _cnt214 = Math.max(0, Math.floor(N(40)));
            for (let _rep214 = 0; _rep214 < _cnt214; _rep214++) {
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
      if (B((compare(val, center) < 0))) {
        this.a = (N(13) - N(Math.round(N((N(13) / N((N((N(min) - N(center))) / N((N(val) - N(center))))))))));
      } else {
        this.a = (N(13) + N(Math.round(N((N(14) / N((N((N(max) - N(center))) / N((N(val) - N(center))))))))));
      }
      const _cnt215 = Math.max(0, Math.floor(N(this.a)));
      for (let _rep215 = 0; _rep215 < _cnt215; _rep215++) {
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
      const _cnt216 = Math.max(0, Math.floor(N(speed)));
      for (let _rep216 = 0; _rep216 < _cnt216; _rep216++) {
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
      const _cnt217 = Math.max(0, Math.floor(N(5)));
      for (let _rep217 = 0; _rep217 < _cnt217; _rep217++) {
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
      const _cnt218 = Math.max(0, Math.floor(N(18)));
      for (let _rep218 = 0; _rep218 < _cnt218; _rep218++) {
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
        const _cnt219 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep219 = 0; _rep219 < _cnt219; _rep219++) {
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
      const _cnt220 = Math.max(0, Math.floor(N(8)));
      for (let _rep220 = 0; _rep220 < _cnt220; _rep220++) {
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
      const _cnt221 = Math.max(0, Math.floor(N(8)));
      for (let _rep221 = 0; _rep221 < _cnt221; _rep221++) {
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
          const _cnt222 = Math.max(0, Math.floor(N(3)));
          for (let _rep222 = 0; _rep222 < _cnt222; _rep222++) {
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
      const _cnt223 = Math.max(0, Math.floor(N(5)));
      for (let _rep223 = 0; _rep223 < _cnt223; _rep223++) {
        this.e = G.Team.item(this.c);
        if (B(equals(this.e, ""))) {
          this.i = N(this.i) + N(1);
          G.Menu.replace((N(99) + N(this.i)), "-352");
        } else {
          if (B(equals(S(this.e).length, "5"))) {
            this.e = N(this.e) + N(-20000);
            const _cnt224 = Math.max(0, Math.floor(N((N(4) - N(S(this.e).length)))));
            for (let _rep224 = 0; _rep224 < _cnt224; _rep224++) {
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
              const _cnt225 = Math.max(0, Math.floor(N(S(this.f).length)));
              for (let _rep225 = 0; _rep225 < _cnt225; _rep225++) {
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
                const _cnt226 = Math.max(0, Math.floor(N(G.Skill_2.item((N(this.g) + N(2))))));
                for (let _rep226 = 0; _rep226 < _cnt226; _rep226++) {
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
      const _cnt227 = Math.max(0, Math.floor(N((N(this.Screen_stamp.length) / N(6)))));
      for (let _rep227 = 0; _rep227 < _cnt227; _rep227++) {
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
      const _cnt228 = Math.max(0, Math.floor(N(15)));
      for (let _rep228 = 0; _rep228 < _cnt228; _rep228++) {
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
              const _cnt229 = Math.max(0, Math.floor(N(31)));
              for (let _rep229 = 0; _rep229 < _cnt229; _rep229++) {
                this.b = N(this.b) + N(1);
                G.Temp_inventory.add(G.Inventory_2.item(this.b));
                if (!this.rt.warpActive) yield;
              }
              G.Special_weapon = "1";
              G.Inventory_2.deleteAll();
              const _cnt230 = Math.max(0, Math.floor(N(5)));
              for (let _rep230 = 0; _rep230 < _cnt230; _rep230++) {
                G.Inventory_2.add("");
                G.Inventory_2.add("");
                const _cnt231 = Math.max(0, Math.floor(N(4)));
                for (let _rep231 = 0; _rep231 < _cnt231; _rep231++) {
                  G.Inventory_2.add("0");
                  if (!this.rt.warpActive) yield;
                }
                if (!this.rt.warpActive) yield;
              }
              G.Inventory_2.add("1");
              this.a = N(this.a) + N(2);
              this.b = "0";
              const _cnt232 = Math.max(0, Math.floor(N(G.Special_weapon_2.item(this.a))));
              for (let _rep232 = 0; _rep232 < _cnt232; _rep232++) {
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
                this.rt.soundPlay("cb2303c485b0e35bee97117839f54038.wav");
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
                  this.rt.soundPlay("d781211549b5e4f1c52329f0137d5094.wav");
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
      const _cnt233 = Math.max(0, Math.floor(N(2)));
      for (let _rep233 = 0; _rep233 < _cnt233; _rep233++) {
        const _cnt234 = Math.max(0, Math.floor(N(this.c)));
        for (let _rep234 = 0; _rep234 < _cnt234; _rep234++) {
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
            const _cnt235 = Math.max(0, Math.floor(N(2)));
            for (let _rep235 = 0; _rep235 < _cnt235; _rep235++) {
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
            const _cnt236 = Math.max(0, Math.floor(N(20)));
            for (let _rep236 = 0; _rep236 < _cnt236; _rep236++) {
              this.moveSteps((N(mathop("sin", this.Temp1_2.item(6))) * N((N(1.2) * N(this.c)))));
              this.changePenParam(S("brightness"), (N(mathop("cos", this.Temp1_2.item(6))) * N(1.25)));
              if (!this.rt.warpActive) yield;
            }
          } else {
            yield* this.Stamp(X, Y, this.a, "Turret1");
            this.setPenColor("#737373");
            this.setPenSize((N(16) * N(this.c)));
            this.penDown();
            const _cnt237 = Math.max(0, Math.floor(N(20)));
            for (let _rep237 = 0; _rep237 < _cnt237; _rep237++) {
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
      const _cnt238 = Math.max(0, Math.floor(N(15)));
      for (let _rep238 = 0; _rep238 < _cnt238; _rep238++) {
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
              const _cnt239 = Math.max(0, Math.floor(N(10)));
              for (let _rep239 = 0; _rep239 < _cnt239; _rep239++) {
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
                this.rt.soundPlay("10cb089e1f363053b470eff97baf5769.wav");
                G.Money = N(G.Money) + N(1);
              } else {
                if (B(equals(v_name, "About tektite"))) {
                  this.rt.soundPlay("e30469068edc6015a288d1af1e17de0c.wav");
                  G.Tektite = N(G.Tektite) + N(1);
                } else {
                  this.rt.soundPlay("8e3b323f0713225b7c104b3d2daa952c.wav");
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
          const _cnt240 = Math.max(0, Math.floor(N(3)));
          for (let _rep240 = 0; _rep240 < _cnt240; _rep240++) {
            this.k = N(this.k) + N(1);
            this.h = this.e;
            this.i = this.f;
            this.setPenColor("#ff0000");
            this.setPenSize((N(9) * N(G.Zoom_temp)));
            const _cnt241 = Math.max(0, Math.floor(N(10)));
            for (let _rep241 = 0; _rep241 < _cnt241; _rep241++) {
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
          const _cnt242 = Math.max(0, Math.floor(N(random(5, 10))));
          for (let _rep242 = 0; _rep242 < _cnt242; _rep242++) {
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
            const _cnt243 = Math.max(0, Math.floor(N(2)));
            for (let _rep243 = 0; _rep243 < _cnt243; _rep243++) {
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
            const _cnt244 = Math.max(0, Math.floor(N(8)));
            for (let _rep244 = 0; _rep244 < _cnt244; _rep244++) {
              yield* this.Fire(this.Pickupped.item(1), "煙", (N(this.Pickupped.item(3)) + N((N((N(mathop("sin", this.Pickupped.item(5))) * N(30))) + N((N(mathop("sin", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))), (N(this.Pickupped.item(4)) + N((N((N(mathop("cos", this.Pickupped.item(5))) * N(30))) + N((N(mathop("cos", (N(this.Pickupped.item(5)) + N(90)))) * N(23)))))), (N(direction) + N(random(160, 200))), (N(random(120, 150)) / N(10)), "0", "0", "0", "0");
              if (!this.rt.warpActive) yield;
            }
          }
        }
        if (B(equals(create_type, "煙ランチャー"))) {
          if (B(equals(G.Lag_cutter, "0"))) {
            const _cnt245 = Math.max(0, Math.floor(N(5)));
            for (let _rep245 = 0; _rep245 < _cnt245; _rep245++) {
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
        const _cnt246 = Math.max(0, Math.floor(N(this.Temp2)));
        for (let _rep246 = 0; _rep246 < _cnt246; _rep246++) {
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
          const _cnt247 = Math.max(0, Math.floor(N(S(this.Temp1).length)));
          for (let _rep247 = 0; _rep247 < _cnt247; _rep247++) {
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
        const _cnt248 = Math.max(0, Math.floor(N(2)));
        for (let _rep248 = 0; _rep248 < _cnt248; _rep248++) {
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
        const _cnt249 = Math.max(0, Math.floor(N((N(letterOf(create_type, 1)) - N(6)))));
        for (let _rep249 = 0; _rep249 < _cnt249; _rep249++) {
          G.Bullet_and_effect.add("0");
          if (!this.rt.warpActive) yield;
        }
        G.Bullet_and_effect.add((N((S(letterOf(create_type, 5)) + S((S(letterOf(create_type, 6)) + S(letterOf(create_type, 7)))))) - N(500)));
        const _cnt250 = Math.max(0, Math.floor(N((N(10) - N(letterOf(create_type, 1))))));
        for (let _rep250 = 0; _rep250 < _cnt250; _rep250++) {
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
        const _cnt251 = Math.max(0, Math.floor(N((N((S(letterOf(create_type, 5)) + S(letterOf(create_type, 6)))) - N(10)))));
        for (let _rep251 = 0; _rep251 < _cnt251; _rep251++) {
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
        const _cnt252 = Math.max(0, Math.floor(N(3)));
        for (let _rep252 = 0; _rep252 < _cnt252; _rep252++) {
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
        const _cnt253 = Math.max(0, Math.floor(N(5)));
        for (let _rep253 = 0; _rep253 < _cnt253; _rep253++) {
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

  // procedure: "Respawn"
  *Respawn(): ScriptGen {
      if (B((B((compare(G.Kill_counter, "1") < 0)) && B((compare("29", this.Match_damage) < 0))))) {
        const _cnt254 = Math.max(0, Math.floor(N(mathop("floor", (N(this.Match_damage) / N(35))))));
        for (let _rep254 = 0; _rep254 < _cnt254; _rep254++) {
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
        const _cnt255 = Math.max(0, Math.floor(N(31)));
        for (let _rep255 = 0; _rep255 < _cnt255; _rep255++) {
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
        this.UF_best_slot = random(0, 9);
        this.UF_start_slot = this.UF_best_slot;
        this.UF_best_count = 99999;
        this.UF_total_recs = (N(G.CLOUD.length) / N(G.Number_of_data));
        this.UF_slot_s = 0;
        if (B((compare(this.UF_total_recs, 0) > 0))) {
          const _cnt256 = Math.max(0, Math.floor(N(10)));
          for (let _rep256 = 0; _rep256 < _cnt256; _rep256++) {
            this.UF_cand_slot = mod((N(this.UF_start_slot) + N(this.UF_slot_s)), 10);
            this.UF_slot_count = 0;
            this.UF_scan_off = 0;
            const _cnt257 = Math.max(0, Math.floor(N(this.UF_total_recs)));
            for (let _rep257 = 0; _rep257 < _cnt257; _rep257++) {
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
            G.ID = "0000";
            while (!B((!B((B(equals(G.ID, "0000")) || B((B(equals(G.ID, "1000")) || B(equals(G.ID, "2000"))))))))) {
              G.ID = (S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S(this.UF_best_slot))))));
              if (!this.rt.warpActive) yield;
            }
          }
          this.a = "0";
          this.b = "0";
          const _cnt258 = Math.max(0, Math.floor(N((N(G.CLOUD.length) / N(G.Number_of_data)))));
          for (let _rep258 = 0; _rep258 < _cnt258; _rep258++) {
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
                G.ID = (S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S(this.UF_best_slot))))));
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
      const _cnt259 = Math.max(0, Math.floor(N(this.f)));
      for (let _rep259 = 0; _rep259 < _cnt259; _rep259++) {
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
      const _cnt260 = Math.max(0, Math.floor(N(S(this.rt.username).length)));
      for (let _rep260 = 0; _rep260 < _cnt260; _rep260++) {
        this.a = N(this.a) + N(1);
        this.switchCostume((S("Font ") + S(letterOf(this.rt.username, this.a))));
        G.User_ID = (S(G.User_ID) + S((N(this.costumeNumberName("number")) + N(10))));
        if (!this.rt.warpActive) yield;
      }
      const _cnt261 = Math.max(0, Math.floor(N((N(20) - N(S(this.rt.username).length)))));
      for (let _rep261 = 0; _rep261 < _cnt261; _rep261++) {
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
        G.Menu.replace(104, "0");
        const _cnt262 = Math.max(0, Math.floor(N((N(G.Guard.length) / N(3)))));
        for (let _rep262 = 0; _rep262 < _cnt262; _rep262++) {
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
        const _cnt263 = Math.max(0, Math.floor(N(5)));
        for (let _rep263 = 0; _rep263 < _cnt263; _rep263++) {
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
        const _cnt264 = Math.max(0, Math.floor(N(4)));
        for (let _rep264 = 0; _rep264 < _cnt264; _rep264++) {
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
      const _cnt265 = Math.max(0, Math.floor(N(3)));
      for (let _rep265 = 0; _rep265 < _cnt265; _rep265++) {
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
      const _cnt266 = Math.max(0, Math.floor(N(4)));
      for (let _rep266 = 0; _rep266 < _cnt266; _rep266++) {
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
      const _cnt267 = Math.max(0, Math.floor(N(3)));
      for (let _rep267 = 0; _rep267 < _cnt267; _rep267++) {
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
      const _cnt268 = Math.max(0, Math.floor(N(2)));
      for (let _rep268 = 0; _rep268 < _cnt268; _rep268++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const _cnt269 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep269 = 0; _rep269 < _cnt269; _rep269++) {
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
      const _cnt270 = Math.max(0, Math.floor(N(2)));
      for (let _rep270 = 0; _rep270 < _cnt270; _rep270++) {
        this.setX((N(G.Mobile_2.item(3)) + N(-53)));
        const _cnt271 = Math.max(0, Math.floor(N(this.a)));
        for (let _rep271 = 0; _rep271 < _cnt271; _rep271++) {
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
        this.setPenSize(20);
        const _cnt272 = Math.max(0, Math.floor(N(2)));
        for (let _rep272 = 0; _rep272 < _cnt272; _rep272++) {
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

  // procedure: "Draw item box %s"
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

  // procedure: "Pick up fixed 1 [b,c] %s"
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

  // procedure: "Build costume cache" (warp)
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

  // procedure: "Draw text %s %s %s %s"
  *Draw_text(text: any, size: any, position: any, X: any): ScriptGen {
      this.Text_cache___scale = (N(size) / N(100));
      this.rotationStyle = "don't rotate";
      if (B((B(equals(position, "R")) || B(equals(position, "C"))))) {
        this.setX(-220);
        this.Font_size___Draw.replace(88, "0");
        const _cnt274 = Math.max(0, Math.floor(N(S(text).length)));
        for (let _rep274 = 0; _rep274 < _cnt274; _rep274++) {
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
      if (B((B((compare(mathop("abs", this.y), 300) < 0)) && B((B((compare(this.x, 350) < 0)) && B((compare(this.x, -700) > 0))))))) {
        const _cnt275 = Math.max(0, Math.floor(N(S(text).length)));
        for (let _rep275 = 0; _rep275 < _cnt275; _rep275++) {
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

  // procedure: "Draw text image %s %s %s %s %s %s %s %s %s %s"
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

  // procedure: "Shot roll"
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
