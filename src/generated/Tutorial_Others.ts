// このファイルは tools/transpile.py による自動生成。手で編集しないこと。
// 元ターゲット: Tutorial/Others
import { Sprite, Runtime, ScriptGen } from "../runtime/runtime.js";
import { SList } from "../runtime/list.js";
import { toNumber as N, toString as S, toBoolean as B, compare, equals, mod, random, mathop, letterOf } from "../runtime/cast.js";
import { G } from "./globals.js";

// var: "Render cache / grid offset" -> this.Render_cache___grid_offset
// var: "server change" -> this.server_change
// var: "Weapon festival" -> this.Weapon_festival
// var: "a" -> this.a_2
// var: "c" -> this.c_2
// var: "b" -> this.b_2
// var: "Temp1" -> this.Temp1_2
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
// var: "d" -> this.d_2
// var: "Temp2" -> this.Temp2_2
// var: "F key" -> this.F_key
// var: "Temp3" -> this.Temp3_2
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
// list: "Server changer" -> this.Server_changer
// list: "item copy" -> this.item_copy
// list: "Font size / Draw" -> this.Font_size___Draw
// list: "@Pickupped" -> this.Pickupped
// list: "@Cloud check" -> this.Cloud_check
// list: "Temp1" -> this.Temp1_3
// list: "Delete bullet" -> this.Delete_bullet
// list: "Players shot" -> this.Players_shot
// list: "Players hit" -> this.Players_hit
// list: "Temp2" -> this.Temp2_3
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

export class Tutorial_Others extends Sprite {
  Render_cache___grid_offset: any = 0;
  a: any = 571.9202;
  b: any = 0;
  c: any = 25;
  d: any = 0;
  detect_change1: any = 1;
  detect_change2: any = 2;
  prev_active: any = 1;
  server_change: any = 0;
  fps_stop: any = 5;
  fs_counter: any = 0;
  Weapon_festival: any = 0;
  Temp1: any = 0;
  Temp2: any = 12;
  Temp3: any = 6;
  defender_a: any = 0;
  defender_b: any = 0;
  defender_c: any = 0;
  defender_d: any = 0;
  a_2: any = 0;
  c_2: any = 0;
  b_2: any = 0;
  Temp1_2: any = 0;
  Mouse_touch: any = 0;
  Clicking: any = 0;
  IDX: any = 0;
  IDY: any = 0;
  Mouse_wheel: any = 0;
  FPS_counter: any = 0;
  Hold_click: any = 0;
  First_number: any = 0;
  First_distance: any = 0;
  First_type: any = 0;
  Bomb_damage: any = 0;
  Bullet_damage: any = 0;
  e: any = 0;
  f: any = 0;
  DPS_counter: any = 0;
  Hit_ID: any = 0;
  IF: any = 0;
  IF_T_F: any = 0;
  IF_ACT: any = 0;
  Attack_power: any = 0;
  g: any = 0;
  Kill_point: any = 0;
  Touch: any = 0;
  Hit: any = 0;
  d_2: any = 0;
  Temp2_2: any = 0;
  F_key: any = 0;
  Temp3_2: any = 0;
  h: any = 0;
  Bullet_team_ID: any = 0;
  i: any = 0;
  j: any = 0;
  k: any = 0;
  Drag_x: any = 0;
  Drag_y: any = 0;
  Drag_touch: any = 0;
  Match_damage: any = 0;
  Dummy_X: any = 0;
  Dummy_Y: any = 0;
  Chat: any = 0;
  Frame_cutter: any = 0;
  Turreting: any = 0;
  Temp4: any = 0;
  Bullet_wall: any = 0;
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
  Costume_cache____Money_star: any = 0;
  Costume_cache___Bush: any = 0;
  Costume_cache___Center_lock_on: any = 0;
  Costume_cache___Center_lock_on0: any = 0;
  Costume_cache___Center_lock_on1: any = 0;
  Costume_cache___Center_lock_on2: any = 0;
  Costume_cache___Center_lock_on3: any = 0;
  Costume_cache___Door: any = 0;
  Costume_cache___Grid_wall: any = 0;
  Costume_cache___Guy: any = 0;
  Costume_cache___Mud: any = 0;
  Costume_cache___Pen: any = 0;
  Costume_cache___Side_lock_on: any = 0;
  Costume_cache___Small: any = 0;
  Costume_cache___Spike_wall: any = 0;
  Costume_cache___Wall: any = 0;
  Costume_cache___previous_costume: any = 0;
  Server_changer = new SList([]);
  item_copy = new SList(["オーバーヒート", "バースト", "二丁拳銃"]);
  Font_size___Draw = new SList([]);
  Pickupped = new SList([]);
  Cloud_check = new SList([]);
  Temp1_3 = new SList([]);
  Delete_bullet = new SList([]);
  Players_shot = new SList([]);
  Players_hit = new SList([]);
  Temp2_3 = new SList([]);
  Screen_effect = new SList([]);
  Delete_screen_effect = new SList([]);
  Laser_sight = new SList([]);
  Bullet = new SList([]);
  Bullet_name = new SList([]);
  Character_status = new SList([]);
  Rank = new SList([]);
  Wall_position = new SList([]);
  Screen_stamp = new SList([]);
  Buff_name = new SList([]);
  Starter = new SList([]);
  Chat_2 = new SList([]);
  Chat_user = new SList([]);
  Inventory_mode = new SList([]);
  Skill_counter = new SList([]);
  Team_chat = new SList([]);
  Player_movement = new SList([]);
  Player_wall = new SList([]);
  Gimmick_wall = new SList([]);
  Quick_chat = new SList([]);
  Creator = new SList([]);

  constructor(rt: Runtime) {
    super(rt, "Tutorial/Others");
    this.costumes = [
      { name: "Tutorial", assetFile: "0b2526f8f7264a76277bde0ed0ca84d7.svg", rotationCenterX: 0, rotationCenterY: 0 },
    ];
    this.loadCostumeImages();
    this.sounds = [
      { name: "クリア", assetFile: "29a212a763d56fa1c78c81f931db2c5d.wav" },
      { name: "スワップ", assetFile: "af2302517355e1381c32331a235491c6.wav" },
    ];
    this.x = 0;
    this.y = 0;
    this.direction = 90;
    this.size = 100;
    this.visible = false;
  }

  varByName(name: string): any {
    switch (name) {
      case "Render cache / grid offset": return this.Render_cache___grid_offset;
      case "a": return this.a;
      case "b": return this.b;
      case "c": return this.c;
      case "d": return this.d;
      case "detect_change1": return this.detect_change1;
      case "detect_change2": return this.detect_change2;
      case "prev_active": return this.prev_active;
      case "server change": return this.server_change;
      case "fps_stop": return this.fps_stop;
      case "fs_counter": return this.fs_counter;
      case "Weapon festival": return this.Weapon_festival;
      case "Temp1": return this.Temp1;
      case "Temp2": return this.Temp2;
      case "Temp3": return this.Temp3;
      case "defender_a": return this.defender_a;
      case "defender_b": return this.defender_b;
      case "defender_c": return this.defender_c;
      case "defender_d": return this.defender_d;
      case "a": return this.a_2;
      case "c": return this.c_2;
      case "b": return this.b_2;
      case "Temp1": return this.Temp1_2;
      case "Mouse touch": return this.Mouse_touch;
      case "Clicking": return this.Clicking;
      case "IDX": return this.IDX;
      case "IDY": return this.IDY;
      case "Mouse wheel": return this.Mouse_wheel;
      case "FPS counter": return this.FPS_counter;
      case "Hold click": return this.Hold_click;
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
      case "d": return this.d_2;
      case "Temp2": return this.Temp2_2;
      case "F key": return this.F_key;
      case "Temp3": return this.Temp3_2;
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
      default: return 0;
    }
  }

  registerHats(): void {
    this.rt.registerHat(this, "flag", () => this.script1());
    this.rt.registerHat(this, "flag", () => this.script2());
    this.rt.registerHat(this, "flag", () => this.script3());
    this.rt.registerHat(this, "flag", () => this.script4());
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
    this.rt.registerHat(this, "broadcast:Warp", () => this.script15());
    this.rt.registerHat(this, "flag", () => this.script16());
    this.rt.registerHat(this, "broadcast:Warp", () => this.script17());
    this.rt.registerHat(this, "flag", () => this.script18());
    this.rt.registerHat(this, "flag", () => this.script19());
  }

  // hat: event_whenflagclicked (flag)
  *script1(): ScriptGen {
      G.Tutorial.deleteAll();
      G.Tutorial.add("-58");
      G.Tutorial.add("1");
      G.Tutorial.add("58");
      G.Tutorial.add("58");
      yield { waitUntil: () => B((compare(G.X, "400") < 0)) };
      while (true) {
        G.Tutorial.replace(1, (N(G.Tutorial.item(1)) + N((N((N((N(0) - N(G.Tutorial.item(1)))) / N(4))) * N(G.FPS_temp)))));
        G.Tutorial.replace(3, (N(G.Tutorial.item(3)) + N((N((N((N(G.Tutorial.item(4)) - N(G.Tutorial.item(3)))) / N(4))) * N(G.FPS_temp)))));
        if (B((B((compare("400", G.X) < 0)) || B((!B(equals(G.Character, "0"))))))) {
          while (!B((compare(G.Tutorial.item(1), "-57") < 0))) {
            G.Tutorial.replace(1, (N(G.Tutorial.item(1)) + N((N((N((N(-58) - N(G.Tutorial.item(1)))) / N(4))) * N(G.FPS_temp)))));
            if (!this.rt.warpActive) yield;
          }
          G.Tutorial.replace(2, "10");
          return;
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script2(): ScriptGen {
      this.a = "99999";
      while (!B((compare(this.a, "0") < 0))) {
        this.a = (N(mathop("sqrt", (N((N((N(-550) - N(G.X))) * N((N(-550) - N(G.X))))) + N((N((N(350) - N(G.Y))) * N((N(350) - N(G.Y)))))))) - N(80));
        G.Tutorial.replace(4, (N(58) - N((N(58) / N((N(572) / N((N(572) - N(this.a)))))))));
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      G.Tutorial.replace(4, "58");
      while (!B((compare(G.Tutorial.item(4), "1") < 0))) {
        while (!B((B((!B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())))) && B((compare(G.Inventory_2.item((N(G.Inventory) + N(3))), (N(G.Inventory_2.item((N(G.Inventory) + N(4)))) / N(2))) < 0))))) {
          if (B(equals(G.Tutorial.item(2), "10"))) {
            return;
          }
          if (!this.rt.warpActive) yield;
        }
        yield { waitUntil: () => B((compare((N(G.Inventory_2.item((N(G.Inventory) + N(4)))) / N(2)), G.Inventory_2.item((N(G.Inventory) + N(3)))) < 0)) };
        G.Tutorial.replace(4, (N(G.Tutorial.item(4)) - N((N(58) / N(3)))));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      while (!B((compare("1", G.Inventory_2.item(31)) < 0))) {
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      while (!B((B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())) && B((!B(equals(mod(G.Inventory_2.item((N(G.Inventory) + N(3))), G.Inventory_2.item((N(G.Inventory) + N(4)))), "0"))))))) {
        if (B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))) {
          G.Tutorial.replace(4, "29");
        } else {
          G.Tutorial.replace(4, "58");
        }
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
      G.Inventory_2.replace((N(G.Inventory) + N(3)), (N(G.Inventory_2.item((N(G.Inventory) + N(4)))) - N(30)));
      yield* this.Next();
      while (!B(equals(G.Menu.item(17), "1"))) {
        if (B((!B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase()))))) {
          G.Tutorial.replace(4, "29");
        } else {
          G.Tutorial.replace(4, "58");
        }
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      while (!B((compare(G.Tutorial.item(4), "1") < 0))) {
        while (!B(equals(G.Scoping, "0"))) {
          if (B(equals(G.Tutorial.item(2), "10"))) {
            return;
          }
          if (!this.rt.warpActive) yield;
        }
        while (!B(equals(G.Scoping, "1"))) {
          if (B(equals(G.Tutorial.item(2), "10"))) {
            return;
          }
          if (!this.rt.warpActive) yield;
        }
        G.Tutorial.replace(4, (N(G.Tutorial.item(4)) - N((N(58) / N(3)))));
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      while (!B((compare(G.Tutorial.item(4), "1") < 0))) {
        while (!B((B((!B(S(G.Inventory_2.item((N(G.Inventory) + N(2)))).toLowerCase().includes(S("サブ").toLowerCase())))) && B((compare(G.Inventory_2.item((N(G.Inventory) + N(3))), (N(G.Inventory_2.item((N(G.Inventory) + N(4)))) / N(2))) < 0))))) {
          if (B((!B(G.Buff_Debuff.contains("怒り"))))) {
            if (B((compare(G.X, "400") < 0))) {
              if (B((compare(G.Skill_point, "100") < 0))) {
                if (B(equals(G.Not_attack, "0"))) {
                  G.Skill_point = "100";
                } else {
                  G.Skill_point = "50";
                }
              }
            }
          }
          if (B(equals(G.Tutorial.item(2), "10"))) {
            return;
          }
          if (!this.rt.warpActive) yield;
        }
        yield { waitUntil: () => B((compare((N(G.Inventory_2.item((N(G.Inventory) + N(4)))) / N(2)), G.Inventory_2.item((N(G.Inventory) + N(3)))) < 0)) };
        if (B(G.Buff_Debuff.contains("怒り"))) {
          G.Tutorial.replace(4, (N(G.Tutorial.item(4)) - N((N(58) / N(3)))));
        }
        if (!this.rt.warpActive) yield;
      }
      yield* this.Next();
      this.a = "99999";
      this.b = "0";
      while (!B((compare(G.Tutorial.item(4), "0") < 0))) {
        this.a = (N(mathop("sqrt", (N((N((N(100) - N(G.X))) * N((N(100) - N(G.X))))) + N((N((N(350) - N(G.Y))) * N((N(350) - N(G.Y)))))))) - N(80));
        if (B((B((compare(this.a, "0") < 0)) && B((compare("0", G.Hide_ghost) < 0))))) {
          this.a = "0";
          this.b = N(this.b) + N(G.FPS_temp);
        } else {
          this.b = "0";
        }
        G.Tutorial.replace(4, (N(58) - N((N((N(29) / N((N(150) / N(this.b))))) + N((N(29) / N((N(520) / N((N(520) - N(this.a)))))))))));
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
      G.Menu.replace(92, "0");
      yield* this.Next();
      while (!B((compare("400", G.X) < 0))) {
        this.a = (N(mathop("sqrt", (N((N((N(300) - N(G.X))) * N((N(300) - N(G.X))))) + N((N((N(0) - N(G.Y))) * N((N(0) - N(G.Y)))))))) - N(80));
        if (B((compare(this.a, "0") < 0))) {
          this.a = "0";
        }
        G.Tutorial.replace(4, (N(10) + N((N(48) - N((N(48) / N((N(273) / N((N(273) - N(this.a)))))))))));
        if (B(equals(G.Tutorial.item(2), "10"))) {
          return;
        }
        if (!this.rt.warpActive) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script3(): ScriptGen {
      while (true) {
        if (B((compare("2", G.Max_rank) < 0))) {
          G.Pet_data.replace(6, "1");
        }
        if (B((compare("5", G.Max_rank) < 0))) {
          G.Pet_data.replace(16, "1");
        }
        if (B((compare("8", G.Max_rank) < 0))) {
          G.Pet_data.replace(26, "1");
        }
        if (B((compare("11", G.Max_rank) < 0))) {
          G.Pet_data.replace(36, "1");
        }
        yield* this.Creator_s_pet("uk-400");
        yield* this.Creator_s_pet("urukazu");
        yield* this.Creator_s_pet("Takomaru-s");
        yield* this.Creator_s_pet("011208tree");
        yield { waitSeconds: N(5) };
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script4(): ScriptGen {
      G.Leave_timer = "0";
      G.Badge = "1";
      while (true) {
        yield* this.Leave_stoper(this.rt.mouse.x, this.rt.mouse.y, G.X, G.Y);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script5(): ScriptGen {
      while (true) {
        yield { waitUntil: () => B((compare("0", G.CSPID.length) < 0)) };
        G.CSPID.deleteAll();
        G.Respawned_player.deleteAll();
        yield { waitSeconds: N(300) };
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script6(): ScriptGen {
      while (true) {
        yield* this.Sp_sear();
        if (B((B((compare(G.X, "400") < 0)) && B(equals(this.d, "1"))))) {
          yield { waitSeconds: N(10) };
          yield* this.Sp_sear();
          if (B((B((compare(G.X, "400") < 0)) && B(equals(this.d, "1"))))) {
            this.rt.stopAll();
            return;
          }
        }
        if (B((B((compare("400", G.X) < 0)) && B((B(equals(G.Special_weapon, "0")) && B(equals(this.d, "1"))))))) {
          yield { waitSeconds: N(5) };
          yield* this.Sp_sear();
          if (B((B((compare("400", G.X) < 0)) && B((B(equals(G.Special_weapon, "0")) && B(equals(this.d, "1"))))))) {
            this.rt.stopAll();
            return;
          }
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script7(): ScriptGen {
      while (true) {
        yield { waitUntil: () => B((!B(equals(G.Menu.item(111), "0000")))) };
        yield { waitSeconds: N(5) };
        G.Menu.replace(111, "0000");
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script8(): ScriptGen {
      while (true) {
        yield { waitUntil: () => B((!B(equals(G.Menu.item(112), "0")))) };
        yield { waitSeconds: N(15) };
        G.Menu.replace(112, "0");
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script9(): ScriptGen {
      while (true) {
        yield { waitUntil: () => B((compare("0", G.Ignored_invitation.length) < 0)) };
        yield { waitSeconds: N(30) };
        G.Ignored_invitation.delete(1);
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script10(): ScriptGen {
      this.prev_active = G.Active_players;
      this.server_change = "0";
      while (true) {
        yield { waitSeconds: N(5) };
        if (B((compare("7", mathop("abs", (N(G.Active_players) - N(this.prev_active)))) < 0))) {
          this.server_change = N(this.server_change) + N(1);
          if (B((compare("5", this.server_change) < 0))) {
          }
        }
        this.prev_active = G.Active_players;
        if (B(equals(G.開発者ツール, "0"))) {
          if (B((B((compare("400", G.X) < 0)) && B((!B((B((B((compare("1750", G.X) < 0)) && B((compare(G.X, "4650") < 0)))) && B((B((compare("-1000", G.Y) < 0)) && B((compare(G.Y, "1000") < 0))))))))))) {
            this.rt.stopAll();
            return;
          }
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script11(): ScriptGen {
      this.Server_changer.deleteAll();
      while (true) {
        if (B((compare("0", G.Respawned_player.length) < 0))) {
          this.detect_change1 = "0";
          const _cnt1 = Math.max(0, Math.floor(N(G.Respawned_player.length)));
          for (let _rep1 = 0; _rep1 < _cnt1; _rep1++) {
            this.detect_change1 = N(this.detect_change1) + N(1);
            if (B(this.Server_changer.contains(G.Respawned_player.item(this.detect_change1)))) {
              this.detect_change2 = (N(this.Server_changer.itemNum(G.Respawned_player.item(this.detect_change1))) + N(1));
              this.Server_changer.replace(this.detect_change2, (N(this.Server_changer.item(this.detect_change2)) + N(1)));
              if (B((compare("3", this.Server_changer.item(this.detect_change2)) < 0))) {
                if (B((!B(G.CSPID.contains(G.Respawned_player.item(this.detect_change1)))))) {
                  if (B(false)) {
                    G.CSPID.add(G.Respawned_player.item(this.detect_change1));
                  }
                }
              }
            } else {
              this.Server_changer.add(G.Respawned_player.item(this.detect_change1));
              this.Server_changer.add("1");
            }
            if (!this.rt.warpActive) yield;
          }
          G.Respawned_player.deleteAll();
        }
        yield { waitSeconds: N(3) };
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script12(): ScriptGen {
      while (true) {
        yield { waitSeconds: N(600) };
        this.server_change = "0";
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script13(): ScriptGen {
      this.fps_stop = "0";
      this.fs_counter = "0";
      yield { waitUntil: () => B(equals(G.Menu.item(50), "1")) };
      while (true) {
        G.Date = (S(letterOf(mathop("floor", this.rt.daysSince2000()), (N(S(mathop("floor", this.rt.daysSince2000())).length) - N(1)))) + S(letterOf(mathop("floor", this.rt.daysSince2000()), S(mathop("floor", this.rt.daysSince2000())).length)));
        this.fps_stop = N(this.fps_stop) + N(1);
        if (B((compare((N(G.FPS) * N(1.2)), this.fps_stop) < 0))) {
          this.fs_counter = N(this.fs_counter) + N(1);
          if (B((compare("60", this.fs_counter) < 0))) {
            this.rt.stopAll();
            return;
          }
        } else {
          this.fs_counter = "0";
        }
        if (B((B(equals(G.Special_weapon, "1")) && B((B((compare("50", G.X) < 0)) && B((compare(G.X, "400") < 0))))))) {
          this.rt.stopAll();
          return;
        }
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenflagclicked (flag)
  *script14(): ScriptGen {
      while (true) {
        yield { waitSeconds: N(1) };
        this.fps_stop = "0";
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // hat: event_whenbroadcastreceived (broadcast:Warp)
  *script15(): ScriptGen {
      if (B(equals(mathop("floor", (N(this.rt.daysSince2000()) + N(0.375))), "9745"))) {
        yield* this.Weapon_festival_2();
      }
  }

  // hat: event_whenflagclicked (flag)
  *script16(): ScriptGen {
      yield { waitUntil: () => B(equals(mathop("floor", (N(this.rt.daysSince2000()) + N(0.375))), "9745")) };
      yield { waitUntil: () => B((compare("50", G.X) < 0)) };
      G.Version_name = (S(G.Version_name) + S(" InfintyKnives"));
      G.Got_weapon.add("投擲用ナイフ");
  }

  // hat: event_whenbroadcastreceived (broadcast:Warp)
  *script17(): ScriptGen {
      if (B(equals(G.SURVIVAL, "1"))) {
        yield* this.Delete_weapon("Save");
        yield* this.Delete_weapon("2");
      }
  }

  // hat: event_whenflagclicked (flag)
  *script18(): ScriptGen {
      G.SURVIVAL = "0";
      yield { waitSeconds: N(0.5) };
      yield { waitUntil: () => B(equals(mathop("floor", (N(this.rt.daysSince2000()) + N(0.375))), "9759")) };
      G.SURVIVAL = "1";
      G.Version_name = (S(G.Version_name) + S(" Survival"));
      if (B(equals(G.SURVIVAL, "1"))) {
        while (true) {
          if (B(equals(G.Mobile, "1"))) {
            yield { waitUntil: () => B(this.rt.mouse.down) };
          }
          if (B((B(this.rt.keyIsPressed(S("r"))) || B((B(equals(G.Mobile, "1")) && B((compare((N((N((N((N(0) - N(G.Camera_x))) - N(this.rt.mouse.x))) * N((N((N(0) - N(G.Camera_x))) - N(this.rt.mouse.x))))) + N((N((N((N(0) - N(G.Camera_y))) - N(this.rt.mouse.y))) * N((N((N(0) - N(G.Camera_y))) - N(this.rt.mouse.y)))))), "900") < 0))))))) {
            if (B((B((compare("400", G.X) < 0)) && B((B((compare("0", G.Health) < 0)) && B((B(equals(G.Buff_effect.item(12), "0")) && B((B(equals(G.Menu.item(17), "0")) && B((B(equals(G.Menu.item(35), "0")) && B(equals(G.Menu.item(56), "0"))))))))))))) {
              this.Temp1 = (N((N(G.Inventory_2.item(31)) - N(1))) * N(6));
              if (B((B((!B(equals(G.Inventory_2.item((N(this.Temp1) + N(1))), "")))) || B((!B(equals(G.Menu.item(116), "-"))))))) {
                this.rt.soundPlay("af2302517355e1381c32331a235491c6.wav");
                yield* this.Swap_item();
                yield { waitSeconds: N(0.5) };
                yield { waitUntil: () => B((!B(this.rt.keyIsPressed(S("r"))))) };
              }
            }
          }
          if (B(equals(G.Mobile, "1"))) {
            yield { waitUntil: () => B((!B(this.rt.mouse.down))) };
          }
          if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
        }
      }
  }

  // hat: event_whenflagclicked (flag)
  *script19(): ScriptGen {
      while (true) {
        yield { waitSeconds: N(30) };
        yield* this.Defender_bu01("30");
        if (!this.rt.warpActive || this.rt.warpBudgetExceeded()) yield;
      }
  }

  // procedure: "Next"
  *Next(): ScriptGen {
      this.rt.soundPlay("29a212a763d56fa1c78c81f931db2c5d.wav");
      G.Tutorial.replace(1, "-58");
      G.Tutorial.replace(2, (N(G.Tutorial.item(2)) + N(1)));
      G.Tutorial.replace(3, "58");
      G.Tutorial.replace(4, "58");
  }

  // procedure: "Leave stoper %s %s %s %s"
  *Leave_stoper(mx: any, my: any, x: any, y: any): ScriptGen {
      yield { waitSeconds: N(1) };
      G.Leave_timer = N(G.Leave_timer) + N(1);
      if (B((!B((B(equals(mx, this.rt.mouse.x)) && B(equals(my, this.rt.mouse.y))))))) {
        G.Leave_timer = "0";
        if (B((B((compare("240", mathop("abs", this.rt.mouse.x)) < 0)) || B((compare("180", mathop("abs", this.rt.mouse.y)) < 0))))) {
          G.Badge = "0";
        }
      }
      if (B((compare("600", G.Leave_timer) < 0))) {
        this.rt.stopAll();
        return;
      }
  }

  // procedure: "Creator's pet %s"
  *Creator_s_pet(user_name: any): ScriptGen {
      if (B(equals(this.rt.username, user_name))) {
        G.Pet_data.replace((N(G.Pet_data.itemNum(user_name)) + N(5)), "1");
      }
  }

  // procedure: "Sp sear"
  *Sp_sear(): ScriptGen {
      this.c = "1";
      this.d = "0";
      const _cnt2 = Math.max(0, Math.floor(N(5)));
      for (let _rep2 = 0; _rep2 < _cnt2; _rep2++) {
        if (B((!B(equals(G.Inventory_2.item(this.c), ""))))) {
          if (B((!B(G.Got_weapon.contains(G.Inventory_2.item(this.c)))))) {
            if (B(equals(G.SURVIVAL, "0"))) {
              this.d = "1";
            }
          }
        }
        this.c = N(this.c) + N(6);
        if (!this.rt.warpActive) yield;
      }
  }

  // procedure: "Weapon festival" (warp)
  *Weapon_festival_2(): ScriptGen {
    this.rt.pushWarp();
    try {
        this.Weapon_festival = "0";
        const _cnt3 = Math.max(0, Math.floor(N(5)));
        for (let _rep3 = 0; _rep3 < _cnt3; _rep3++) {
          if (B(equals(G.Inventory_2.item((N(this.Weapon_festival) + N(1))), ""))) {
            G.Inventory_2.replace((N(this.Weapon_festival) + N(1)), "投擲用ナイフ");
            G.Inventory_2.replace((N(this.Weapon_festival) + N(2)), "サブ");
            G.Inventory_2.replace((N(this.Weapon_festival) + N(3)), "450");
            G.Inventory_2.replace((N(this.Weapon_festival) + N(4)), "150");
          }
          this.Weapon_festival = N(this.Weapon_festival) + N(6);
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Delete weapon %s"
  *Delete_weapon(remain: any): ScriptGen {
      if (B(equals(remain, "Save"))) {
        G.Temp_inventory.deleteAll();
        this.Weapon_festival = "0";
        const _cnt4 = Math.max(0, Math.floor(N(31)));
        for (let _rep4 = 0; _rep4 < _cnt4; _rep4++) {
          this.Weapon_festival = N(this.Weapon_festival) + N(1);
          G.Temp_inventory.add(G.Inventory_2.item(this.Weapon_festival));
          if (!this.rt.warpActive) yield;
        }
      } else {
        while (!B((compare((N(4) - N(remain)), (N(equals(G.Inventory_2.item(1), "")) + N((N(equals(G.Inventory_2.item(7), "")) + N((N(equals(G.Inventory_2.item(13), "")) + N((N(equals(G.Inventory_2.item(19), "")) + N(equals(G.Inventory_2.item(25), "")))))))))) < 0))) {
          this.Weapon_festival = (N(random(0, 4)) * N(6));
          G.Inventory_2.replace((N(this.Weapon_festival) + N(1)), "");
          G.Inventory_2.replace((N(this.Weapon_festival) + N(2)), "");
          G.Inventory_2.replace((N(this.Weapon_festival) + N(3)), "0");
          G.Inventory_2.replace((N(this.Weapon_festival) + N(4)), "0");
          G.Inventory_2.replace((N(this.Weapon_festival) + N(5)), "0");
          G.Inventory_2.replace((N(this.Weapon_festival) + N(6)), "0");
          if (!this.rt.warpActive) yield;
        }
      }
  }

  // procedure: "Set inventory %s %s"
  *Set_inventory(num: any, wepon_name: any): ScriptGen {
      this.Temp1 = G.Weapon.item(G.Weapon_name.itemNum(wepon_name));
      G.Inventory_2.replace((N(num) + N(1)), wepon_name);
      this.Temp2 = G.Item_list.item((N(this.Temp1) + N(1)));
      G.Inventory_2.replace((N(num) + N(2)), this.Temp2);
      this.Temp3 = G.Item_list.item((N(this.Temp1) + N(2)));
      if (B(S(this.Temp2).toLowerCase().includes(S("オーバーヒート").toLowerCase()))) {
        G.Inventory_2.replace((N(num) + N(3)), "-1");
      } else {
        G.Inventory_2.replace((N(num) + N(3)), "0");
      }
      G.Inventory_2.replace((N(num) + N(4)), this.Temp3);
      G.Inventory_2.replace((N(num) + N(5)), "0");
      G.Inventory_2.replace((N(num) + N(6)), "0");
  }

  // procedure: "Drop item"
  *Drop_item(): ScriptGen {
      if (B((!B(equals(G.Inventory_2.item((N(this.Temp1) + N(1))), ""))))) {
        G.My_shot.add((S("7") + S((S(random(0, 9)) + S((S(random(0, 9)) + S((S(random(0, 9)) + S((N(G.Weapon_name.itemNum(G.Inventory_2.item((N(this.Temp1) + N(1))))) + N(100)))))))))));
        G.Inventory_2.replace((N(this.Temp1) + N(1)), "");
        G.Inventory_2.replace((N(this.Temp1) + N(2)), "");
        G.Inventory_2.replace((N(this.Temp1) + N(3)), "0");
        G.Inventory_2.replace((N(this.Temp1) + N(4)), "0");
        G.Inventory_2.replace((N(this.Temp1) + N(5)), "0");
        G.Inventory_2.replace((N(this.Temp1) + N(6)), "0");
      }
  }

  // procedure: "Swap item" (warp)
  *Swap_item(): ScriptGen {
    this.rt.pushWarp();
    try {
        if (B(equals(G.Menu.item(116), "-"))) {
          yield* this.Drop_item();
        } else {
          G.My_shot.add((S("7") + S((S(G.Bullet_and_effect.item((N(G.Menu.item(116)) + N(6)))) + S("999")))));
          if (B(equals(G.Inventory_2.item((N(this.Temp1) + N(1))), ""))) {
            yield* this.Set_inventory(this.Temp1, G.Weapon_name.item(G.Bullet_and_effect.item((N(G.Menu.item(116)) + N(7)))));
          } else {
            this.Temp2 = "0";
            this.Temp3 = "-";
            const _cnt5 = Math.max(0, Math.floor(N(5)));
            for (let _rep5 = 0; _rep5 < _cnt5; _rep5++) {
              if (B(equals(this.Temp3, "-"))) {
                if (B(equals(G.Inventory_2.item((N(this.Temp2) + N(1))), ""))) {
                  this.Temp3 = this.Temp2;
                  yield* this.Set_inventory(this.Temp3, G.Weapon_name.item(G.Bullet_and_effect.item((N(G.Menu.item(116)) + N(7)))));
                }
                this.Temp2 = N(this.Temp2) + N(6);
              }
              if (!this.rt.warpActive) yield;
            }
            if (B(equals(this.Temp3, "-"))) {
              yield* this.Drop_item();
              yield* this.Set_inventory(this.Temp1, G.Weapon_name.item(G.Bullet_and_effect.item((N(G.Menu.item(116)) + N(7)))));
            }
          }
        }
    } finally {
      this.rt.popWarp();
    }
  }

  // procedure: "Defender_bu01 %s" (warp)
  *Defender_bu01(time: any): ScriptGen {
    this.rt.pushWarp();
    try {
        while (!B(equals(G.BU.length, "0"))) {
          this.defender_b = (S(G.BU.item(1)) + S(G.BU.item(3)));
          this.defender_c = G.BU.item(3);
          if (B((B(S(G.Item_list.item((N(this.defender_c) + N(1)))).toLowerCase().includes(S(this.item_copy.item(1)).toLowerCase())) || B((B(S(G.Item_list.item((N(this.defender_c) + N(1)))).toLowerCase().includes(S(this.item_copy.item(2)).toLowerCase())) || B(S(G.Item_list.item((N(this.defender_c) + N(1)))).toLowerCase().includes(S(this.item_copy.item(3)).toLowerCase()))))))) {
            this.defender_c = "-";
          } else {
            if (B(equals(G.BU.item(3), "weapon"))) {
              this.defender_c = "15";
            } else {
              if (B((B(equals(G.Item_list.item((N(this.defender_c) + N(1))), "サブ")) && B((compare(G.Item_list.item((N(this.defender_c) + N(4))), "1") > 0))))) {
                this.defender_c = "-";
              } else {
                this.defender_c = G.Item_list.item((N(this.defender_c) + N(2)));
              }
            }
          }
          this.defender_a = "3";
          this.defender_d = "1";
          const _cnt6 = Math.max(0, Math.floor(N((N(G.BU.length) / N(3)))));
          for (let _rep6 = 0; _rep6 < _cnt6; _rep6++) {
            if (B(equals((S(G.BU.item((N(this.defender_a) + N(1)))) + S(G.BU.item((N(this.defender_a) + N(3))))), this.defender_b))) {
              this.defender_d = N(this.defender_d) + N(1);
              const _cnt7 = Math.max(0, Math.floor(N(3)));
              for (let _rep7 = 0; _rep7 < _cnt7; _rep7++) {
                G.BU.delete((N(this.defender_a) + N(1)));
                if (!this.rt.warpActive) yield;
              }
            } else {
              this.defender_a = N(this.defender_a) + N(3);
            }
            if (!this.rt.warpActive) yield;
          }
          if (B((!B(equals(this.defender_c, "-"))))) {
            if (B((compare((N((N(30) / N(this.defender_c))) * N(2.5)), (N(this.defender_d) / N(time))) < 0))) {
              if (B((!B(equals(G.ID, G.BU.item(1)))))) {
                if (B(false)) {
                  G.CSPID.add(G.BU.item(1));
                  G.CSPID.add(G.BU.item(2));
                }
              }
            }
          }
          const _cnt8 = Math.max(0, Math.floor(N(3)));
          for (let _rep8 = 0; _rep8 < _cnt8; _rep8++) {
            G.BU.delete(1);
            if (!this.rt.warpActive) yield;
          }
          if (!this.rt.warpActive) yield;
        }
    } finally {
      this.rt.popWarp();
    }
  }

}
