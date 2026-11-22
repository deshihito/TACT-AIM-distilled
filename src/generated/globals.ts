// ステージ変数・リスト（全スプライト共有）とクラウド変数の格納先。自動生成。
import { SList } from "../runtime/list.js";
import { CloudStore } from "../runtime/runtime.js";
import { SVal } from "../runtime/cast.js";
import CLOUD_initial from "./lists/stage/CLOUD.js";
import DATA_initial from "./lists/stage/DATA.js";
import Cloud_memo_initial from "./lists/stage/Cloud_memo.js";
import Wall___object_initial from "./lists/stage/Wall___object.js";
import Inventory_2_initial from "./lists/stage/Inventory_2.js";
import Item_list_initial from "./lists/stage/Item_list.js";
import Bullet_list_initial from "./lists/stage/Bullet_list.js";
import Bullet_and_effect_initial from "./lists/stage/Bullet_and_effect.js";
import My_shot_initial from "./lists/stage/My_shot.js";
import Weapon_name_initial from "./lists/stage/Weapon_name.js";
import My_hit_initial from "./lists/stage/My_hit.js";
import Character_2_initial from "./lists/stage/Character_2.js";
import English_weapon_name_initial from "./lists/stage/English_weapon_name.js";
import Got_weapon_initial from "./lists/stage/Got_weapon.js";
import IDs_initial from "./lists/stage/IDs.js";
import Skill_2_initial from "./lists/stage/Skill_2.js";
import Team_initial from "./lists/stage/Team.js";
import Buff_effect_initial from "./lists/stage/Buff_effect.js";
import Buff_initial from "./lists/stage/Buff.js";
import Turrets_initial from "./lists/stage/Turrets.js";
import Special_weapon_2_initial from "./lists/stage/Special_weapon_2.js";
import Menu_initial from "./lists/stage/Menu.js";
import Tutorial_initial from "./lists/stage/Tutorial.js";
import Buff_Debuff_initial from "./lists/stage/Buff_Debuff.js";
import Bullet_wall_initial from "./lists/stage/Bullet_wall.js";
import Motion_initial from "./lists/stage/Motion.js";
import Character_tree_initial from "./lists/stage/Character_tree.js";
import Pet_data_initial from "./lists/stage/Pet_data.js";
import Turbowarp推奨_Please_play_this_link_initial from "./lists/stage/Turbowarp推奨_Please_play_this_link.js";
import Remaining_bullet_initial from "./lists/stage/Remaining_bullet.js";
import Mobile_2_initial from "./lists/stage/Mobile_2.js";
import Blocked_player_initial from "./lists/stage/Blocked_player.js";
import Shop_menu_initial from "./lists/stage/Shop_menu.js";
import My_IDs_initial from "./lists/stage/My_IDs.js";
import CSPID_initial from "./lists/stage/CSPID.js";
import Bullet_damage_initial from "./lists/stage/Bullet_damage.js";
import Guard_initial from "./lists/stage/Guard.js";
import Ignored_invitation_initial from "./lists/stage/Ignored_invitation.js";
import Mod投票_initial from "./lists/stage/Mod投票.js";
import Turret_position_initial from "./lists/stage/Turret_position.js";
import Respawned_player_initial from "./lists/stage/Respawned_player.js";
import Combat_data_initial from "./lists/stage/Combat_data.js";
import ID_num_initial from "./lists/stage/ID_num.js";
import Ranking_initial from "./lists/stage/Ranking.js";
import TEAMMODE_2_initial from "./lists/stage/TEAMMODE_2.js";
import Team_color_2_initial from "./lists/stage/Team_color_2.js";
import MVPpoint_initial from "./lists/stage/MVPpoint.js";
import Team_sub_initial from "./lists/stage/Team_sub.js";
import Temp_inventory_initial from "./lists/stage/Temp_inventory.js";
import Weapon_initial from "./lists/stage/Weapon.js";
import BU_initial from "./lists/stage/BU.js";

class Globals {
  X: any = 0; // "X"
  Y: any = 0; // "Y"
  User_ID: any = "3121736763630000000000000000000000000000"; // "User ID"
  Cloud_data: any = "6802596553500050004585135278524724907856802100000000000000000000000000000000000000000000000000000000000000000010110100000000000000000000000000000000000000000000000000000000021502150002000010015000000000000000510000105005005001000000205050000001863632"; // "Cloud data"
  Camera_x: any = -15.99988674472977; // "Camera x"
  Camera_y: any = 17.999988682922005; // "Camera y"
  Zoom: any = 100; // "Zoom"
  Zoom_temp: any = 1; // "Zoom temp"
  Mouse_camera_lock: any = 0; // "Mouse camera lock?"
  All_camera_x: any = -15.99988674472977; // "All camera x"
  All_camera_y: any = 17.999988682922005; // "All camera y"
  Number_of_data: any = 59; // "#Number of data"
  Active_players: any = 1; // "Active players"
  開発者ツール: any = 0; // "開発者ツール"
  開発者ツール_オブジェクト: any = 26; // "開発者ツール：オブジェクト"
  FPS: any = 60; // "FPS"
  Health: any = 150; // "Health"
  Max_health: any = 150; // "Max health"
  Not_attack: any = 1; // "Not attack"
  Not_hit: any = 1; // "Not hit"
  DPS: any = 0; // "DPS"
  Use_item: any = 101; // "Use item"
  Scoping: any = 0; // "Scoping?"
  Use_Item_ID: any = 1; // "Use Item ID"
  Hide_ghost: any = 0; // "Hide ghost"
  Hiding: any = 0; // "Hiding?"
  World_timer: any = 59655; // "World timer"
  Health_timer: any = 0; // "Health timer"
  Speed: any = 6.24; // "Speed"
  Target_zoom: any = 100; // "Target zoom"
  Sound: any = 0; // "Sound"
  Lag_cutter: any = 0; // "Lag cutter"
  Character: any = 0; // "#Character"
  Laser_sight_length: any = 0; // "Laser sight length"
  えっくす: any = -740; // "えっくす"
  わい: any = -224; // "わい"
  おーきさ: any = 25; // "おーきさ"
  Special_skin: any = 0; // "Special skin"
  Money: any = 8; // "Money"
  Kill_counter: any = 0; // "Kill counter"
  Max_kill: any = 0; // "Max kill"
  Shooting: any = 0; // "Shooting"
  Inventory: any = 0; // "#Inventory"
  Skill_point: any = 50; // "Skill point"
  Max_skill_point: any = 100; // "Max skill point"
  Skill: any = 0; // "#Skill"
  Lock_on_player: any = "0000"; // "Lock on player"
  Sniping_player: any = "0000"; // "Sniping player"
  FPS_temp: any = 0.57; // "FPS temp"
  Special_weapon: any = 0; // "Special weapon?"
  Object_trigger: any = "0000000"; // "Object trigger"
  Shot: any = 0; // "Shot"
  Bush: any = 0; // "Bush"
  Dummy_damage: any = 0; // "Dummy damage"
  Charge: any = "00"; // "Charge"
  Tree: any = 0; // "#Tree"
  Language: any = 2; // "Language"
  Max_rank: any = 1; // "Max rank"
  Move_lock: any = 0; // "Move lock"
  Select_pet: any = -1; // "Select pet"
  Tektite: any = 0; // "Tektite"
  Creator: any = 1; // "Creator"
  Mobile: any = 0; // "Mobile"
  Pet_x: any = 0; // "Pet x"
  Pet_y: any = 0; // "Pet y"
  Pet_direction: any = 0; // "Pet direction"
  Pet_animation: any = 0; // "Pet animation"
  pet_animaion: any = 0; // "pet animaion"
  Leave_timer: any = 0; // "Leave timer"
  Check: any = "TACT-AIM"; // "☁ Check"
  Festival: any = 0; // "Festival"
  Block_num: any = 0; // "Block num"
  Shield: any = 0; // "Shield"
  Frame: any = 182; // "Frame"
  Bush_buff: any = 0; // "Bush buff"
  X_Y: any = "0/0"; // "X/Y"
  Character_name: any = "Cat"; // "Character name"
  Aim_correction: any = 0; // "Aim correction"
  プレイヤー位置予測機能: any = 0; // "プレイヤー位置予測機能"
  Version: any = 5; // "@Version"
  Mobile_players: any = 0; // "Mobile players"
  Mission: any = "Money"; // "Mission"
  Date: any = 18; // "Date"
  Combat_Power: any = 111.11; // "Combat Power"
  CP_freq: any = 0; // "CP freq"
  gamePad: any = 0; // "gamePad"
  Badge: any = 0; // "Badge"
  TEAMMODE: any = 0; // "TEAMMODE"
  ID: any = 6803; // "@ID"
  Team_ID: any = "0000"; // "Team ID"
  Team_color: any = 0; // "Team color"
  Team_menu: any = 0; // "Team menu"
  Speed_x: any = 0; // "Speed x"
  Speed_y: any = 0; // "Speed y"
  Version_name: any = 0; // "Version name"
  SURVIVAL: any = 0; // "SURVIVAL"
  d: any = 0; // "d"
  CLOUD = new SList(CLOUD_initial); // "@CLOUD"
  DATA = new SList(DATA_initial); // "DATA"
  Cloud_memo = new SList(Cloud_memo_initial); // "Cloud memo"
  Wall___object = new SList(Wall___object_initial); // "Wall & object"
  Inventory_2 = new SList(Inventory_2_initial); // "Inventory"
  Item_list = new SList(Item_list_initial); // "Item list"
  Bullet_list = new SList(Bullet_list_initial); // "Bullet list"
  Bullet_and_effect = new SList(Bullet_and_effect_initial); // "Bullet and effect"
  My_shot = new SList(My_shot_initial); // "My shot"
  Weapon_name = new SList(Weapon_name_initial); // "Weapon name"
  My_hit = new SList(My_hit_initial); // "My hit"
  Character_2 = new SList(Character_2_initial); // "Character"
  English_weapon_name = new SList(English_weapon_name_initial); // "English weapon name"
  Got_weapon = new SList(Got_weapon_initial); // "Got weapon"
  IDs = new SList(IDs_initial); // "@IDs"
  Skill_2 = new SList(Skill_2_initial); // "Skill"
  Team = new SList(Team_initial); // "@Team"
  Buff_effect = new SList(Buff_effect_initial); // "Buff effect"
  Buff = new SList(Buff_initial); // "Buff"
  Turrets = new SList(Turrets_initial); // "Turrets"
  Special_weapon_2 = new SList(Special_weapon_2_initial); // "Special weapon"
  Menu = new SList(Menu_initial); // "Menu"
  Tutorial = new SList(Tutorial_initial); // "Tutorial"
  Buff_Debuff = new SList(Buff_Debuff_initial); // "Buff Debuff"
  Bullet_wall = new SList(Bullet_wall_initial); // "Bullet wall"
  Motion = new SList(Motion_initial); // "Motion"
  Character_tree = new SList(Character_tree_initial); // "Character tree"
  Pet_data = new SList(Pet_data_initial); // "Pet data"
  Turbowarp推奨_Please_play_this_link = new SList(Turbowarp推奨_Please_play_this_link_initial); // "Turbowarp推奨　Please play this link."
  Remaining_bullet = new SList(Remaining_bullet_initial); // "Remaining bullet"
  Mobile_2 = new SList(Mobile_2_initial); // "Mobile"
  Blocked_player = new SList(Blocked_player_initial); // "Blocked player"
  Shop_menu = new SList(Shop_menu_initial); // "Shop menu"
  My_IDs = new SList(My_IDs_initial); // "My IDs"
  CSPID = new SList(CSPID_initial); // "CSPID"
  Bullet_damage = new SList(Bullet_damage_initial); // "Bullet damage"
  Guard = new SList(Guard_initial); // "Guard"
  Ignored_invitation = new SList(Ignored_invitation_initial); // "Ignored invitation"
  Mod投票 = new SList(Mod投票_initial); // "Mod投票"
  Turret_position = new SList(Turret_position_initial); // "Turret position"
  Respawned_player = new SList(Respawned_player_initial); // "Respawned player"
  Combat_data = new SList(Combat_data_initial); // "Combat data"
  ID_num = new SList(ID_num_initial); // "#ID num"
  Ranking = new SList(Ranking_initial); // "Ranking"
  TEAMMODE_2 = new SList(TEAMMODE_2_initial); // "TEAMMODE"
  Team_color_2 = new SList(Team_color_2_initial); // "Team color"
  MVPpoint = new SList(MVPpoint_initial); // "MVPpoint"
  Team_sub = new SList(Team_sub_initial); // "Team sub"
  Temp_inventory = new SList(Temp_inventory_initial); // "Temp inventory"
  Weapon = new SList(Weapon_initial); // "#Weapon"
  BU = new SList(BU_initial); // "BU"

  private cloudStore: CloudStore | null = null;
  private cloudLocal = new Map<string, SVal>();
  bindCloud(cs: CloudStore): void {
    this.cloudStore = cs;
    cs.init("☁ CLOUD1", "746421507584615485529530502557486526500746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215012100001001500000000000000018100000500500500100205050000055000009");
    cs.init("☁ CLOUD2", "746421359584615478537529493571485526504746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215000200001001500000000000000018100000500500500100205050000055017310");
    cs.init("☁ CLOUD3", "746421580584615491529530497562481524855746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215000100001001500000000000000019101500500500500100205050000055015291");
    cs.init("☁ CLOUD4", "746421533584615491529530502557485526860746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215011100001001500000000000000024110000500500500100205050000055069008");
    cs.init("☁ CLOUD5", "746421475584615478529530500559484525858746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215000100001001500000000000000014100000500500500100205050000055031155");
    cs.init("☁ CLOUD6", "746421484584615478529530501558485526859746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215000100001001500000000000000024110000500500500100205050000055069697");
    cs.init("☁ CLOUD7", "746421297553095000551529491579497530522746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215000200001001500000000000000012100100500500500100205050000055031155");
    cs.init("☁ CLOUD8", "746421153553095000613505470641525517584746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215006200001001500000000000000014100000500500500100205050000055015291");
    cs.init("☁ CLOUD9", "746421558584615491529530499560483525857746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215005100001001500000000000000015100000500500500100205050000055029306");
    cs.init("☁ CLOUD10", "746421568584615491529530498561482524856746410000000000000000000000000000000000000000000000000000000000000000001011010000000000000000000000000000000000000000000000000000000002150215002100001001500000000000000022100000500500500100205050000055029306");
  }
  cloudGet(name: string): SVal {
    if (this.cloudStore) return this.cloudStore.get(name);
    return this.cloudLocal.get(name) ?? 0;
  }
  cloudSet(name: string, value: SVal): void {
    this.cloudLocal.set(name, value);
    if (this.cloudStore) this.cloudStore.set(name, value);
  }
}

export const G = new Globals();
