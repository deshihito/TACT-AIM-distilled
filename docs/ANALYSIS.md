# TACT-AIM 16.8 — 解析ドキュメント

原作: TACT-AIM 16.8 by uk-400 (Scratch project 831274817, https://turbowarp.org/831274817)
本ドキュメントは project.json（5.0MB）の実測解析に基づく。数値はすべて実測値であり推測を含まない。

## 全体像

- ターゲット（ステージ+スプライト）: 10
- 総ブロック数: 28135
- コスチューム総数: 1080 / サウンド総数: 122
- ユニークアセット: 1184（SVG 1063 + WAV 121、PNGなし）
- 拡張機能: pen, translate
- モニター: 28
- 統計（Scratch公式）: 閲覧 103,395 / ラブ 3,572 / お気に入り 3,536 / リミックス 143（2026-11-21取得時）
- 最終更新（原作）: 2026-11-20

## ターゲット別内訳

| ターゲット | ブロック | 変数 | リスト | コスチューム | サウンド |
|---|---:|---:|---:|---:|---:|
| Stage | 1 | 107 | 52 | 1 | 0 |
| Idea | 17 | 0 | 0 | 1 | 0 |
| Pen/All | 25348 | 57 | 28 | 1068 | 117 |
| Tutorial/Others | 925 | 18 | 2 | 1 | 2 |
| Title | 199 | 4 | 1 | 3 | 0 |
| Map | 184 | 4 | 3 | 1 | 0 |
| April | 49 | 1 | 0 | 2 | 0 |
| Combat rating | 216 | 12 | 1 | 1 | 0 |
| TEAMMODE | 609 | 10 | 2 | 1 | 3 |
| 開発者ツール | 587 | 5 | 5 | 1 | 0 |

`Pen/All` 1スプライトに全体の約90%（25,348ブロック）が集中するモノリス構造。

## Pen/All カスタムブロック（81件）

- `Add combat data %s %s %s`
- `Add player movement %s`
- `All %b`
- `Arrow bar %s %s %s`
- `Break wall [b] %s %s %s %s %s %s`
- `Bullet action %s %s %b`
- `Bullet wall %s %s`
- `Button`
- `CS val %s %s %s`
- `CSM menu %s %s %s %s`
- `Cloud %s`
- `Create %s %s %s %s %s %s`
- `Create guard %s`
- `Create user ID`
- `Damage %s %s %s %s %s %s %s %s %s`
- `Damage effect`
- `Data cut 3 to 2 %s`
- `Delete %s %s %s %s %s %s`
- `Direction to bullet [e, f]`
- `Distance to bullet [e]`
- `Draw NPC %s %s %s %s %s`
- `Draw UI %s %s %s`
- `Draw arrow`
- `Draw bullet %s %b`
- `Draw character mission`
- `Draw character status bar %s %s %s %s`
- `Draw dummy rail`
- `Draw inventory [a,b,c] %s %s`
- `Draw lock on`
- `Draw map object %s %s %s`
- `Draw my combat status`
- `Draw player search`
- `Draw players %b`
- `Draw screen effect`
- `Draw screen stamp`
- `Draw ship`
- `Draw skill gage`
- `Draw square`
- `Draw team point`
- `Draw teammate`
- `Draw text %s %s %s %s`
- `Draw tutorial`
- `Draw wall & object %s %s %s %s %s %s`
- `Find player [a]`
- `Fix position %s %s %s %s %s`
- `Get mission point %s %s`
- `Get skill point %s %s`
- `Hand position %s %s %s %s %s %s`
- `Hit wall`
- `ID check %s`
- `Laser detect`
- `Laser sight`
- `Load cloud data %s %s`
- `Make sound %s %s %s`
- `Mobile`
- `Pen mode`
- `Pick up data [b,c] %s %s`
- `Pick up user name [b,c] %s %s`
- `Player shot %s %s %s %s`
- `Put buff %s %s`
- `Reload inventory %s`
- `Reset dummy damage %s`
- `Reset val %s %s %s`
- `Respawn`
- `Search first [b] %s %s`
- `Set bullet val %s`
- `Set inventory [T1, T2, T3] %s %s`
- `Set motion`
- `Set pet position`
- `Set player data temp [b]`
- `Set size %s %s`
- `Set val`
- `Set weapon`
- `Shot [c] %s %b`
- `Shot create %s %s %s`
- `Sound %s`
- `Stamp %s %s %s %s`
- `Static data %s`
- `Step %s %s`
- `Team invitation`
- `Weapon motion %b %b %b %b`

## Pen/All リスト（データ形式の格納先）

- `Font size / Draw` （初期要素数 89）
- `@Pickupped` （初期要素数 2）
- `@Cloud check` （初期要素数 1）
- `Temp1` （初期要素数 1）
- `Delete bullet` （初期要素数 0）
- `Players shot` （初期要素数 0）
- `Players hit` （初期要素数 0）
- `Temp2` （初期要素数 8）
- `Screen effect` （初期要素数 0）
- `Delete screen effect` （初期要素数 0）
- `Laser sight` （初期要素数 0）
- `#Bullet` （初期要素数 174）
- `Bullet name` （初期要素数 174）
- `Character status` （初期要素数 12）
- `Rank` （初期要素数 30）
- `Wall position` （初期要素数 0）
- `Screen stamp` （初期要素数 0）
- `Buff name` （初期要素数 72）
- `Starter` （初期要素数 12）
- `Chat` （初期要素数 140）
- `Chat user` （初期要素数 0）
- `Inventory mode` （初期要素数 97）
- `Skill counter` （初期要素数 0）
- `Team chat` （初期要素数 0）
- `Player movement` （初期要素数 0）
- `Player wall` （初期要素数 1345）
- `Gimmick wall` （初期要素数 62）
- `Quick chat` （初期要素数 4）

## ステージ変数とクラウド

ステージ変数 107件、ステージリスト 52件。
クラウド変数は `☁ CLOUD1`〜`☁ CLOUD10` の10本＋ `☁ Check`（値は `TACT-AIM`）。
各CLOUD変数は長い数字文字列で、プレイヤー1人分の状態（位置・HP・装備・名前の符号化など）を固定長レコードとして詰めたもの。
`Cloud data` / `User ID` 変数も同じ符号化レコードを持つ。レコードのフィールド配置は Phase 1 で `Load cloud data` / `Cloud` 手順を読み解いて確定させる。

## opcode 出現頻度（全ターゲット合計、103種）

| opcode | 出現数 |
|---|---:|
| `argument_reporter_string_number` | 4286 |
| `data_itemoflist` | 3027 |
| `data_setvariableto` | 1621 |
| `operator_add` | 1598 |
| `operator_equals` | 1539 |
| `control_if` | 1424 |
| `operator_subtract` | 1057 |
| `data_addtolist` | 1047 |
| `operator_multiply` | 965 |
| `operator_lt` | 945 |
| `procedures_call` | 780 |
| `data_replaceitemoflist` | 767 |
| `control_if_else` | 650 |
| `operator_divide` | 557 |
| `operator_join` | 463 |
| `operator_mathop` | 454 |
| `data_changevariableby` | 414 |
| `operator_and` | 349 |
| `control_repeat` | 319 |
| `motion_changexby` | 311 |
| `pen_setPenColorToColor` | 270 |
| `argument_reporter_boolean` | 265 |
| `operator_not` | 257 |
| `operator_or` | 253 |
| `motion_gotoxy` | 226 |
| `operator_letter_of` | 209 |
| `pen_penDown` | 205 |
| `motion_changeyby` | 202 |
| `pen_penUp` | 202 |
| `data_itemnumoflist` | 165 |
| `pen_setPenSizeTo` | 162 |
| `looks_seteffectto` | 150 |
| `data_lengthoflist` | 139 |
| `operator_contains` | 135 |
| `operator_round` | 118 |
| `procedures_definition` | 117 |
| `procedures_prototype` | 117 |
| `pen_menu_colorParam` | 116 |
| `operator_random` | 113 |
| `sensing_mousex` | 112 |
| `data_deletealloflist` | 111 |
| `pen_setPenColorParamTo` | 110 |
| `control_stop` | 103 |
| `motion_xposition` | 102 |
| `sensing_mousey` | 100 |
| `looks_switchcostumeto` | 86 |
| `looks_costume` | 86 |
| `operator_mod` | 86 |
| `sound_play` | 81 |
| `sound_sounds_menu` | 81 |
| `data_listcontainsitem` | 78 |
| `motion_yposition` | 74 |
| `operator_length` | 73 |
| `sensing_keypressed` | 73 |
| `sensing_keyoptions` | 73 |
| `motion_pointindirection` | 57 |
| `control_repeat_until` | 55 |
| `data_deleteoflist` | 45 |
| `motion_movesteps` | 41 |
| `event_whenflagclicked` | 38 |
| `control_wait_until` | 37 |
| `control_forever` | 36 |
| `control_wait` | 35 |
| `looks_costumenumbername` | 29 |
| `sensing_dayssince2000` | 29 |
| `sensing_username` | 28 |
| `motion_setx` | 26 |
| `pen_stamp` | 22 |
| `sensing_current` | 21 |
| `looks_setsizeto` | 18 |
| `sensing_timer` | 16 |
| `sensing_mousedown` | 14 |
| `motion_turnright` | 14 |
| `sensing_distanceto` | 14 |
| `sensing_distancetomenu` | 14 |
| `motion_setrotationstyle` | 13 |
| `data_insertatlist` | 12 |
| `data_hidelist` | 12 |
| `motion_sety` | 9 |
| `event_whenbroadcastreceived` | 9 |
| `data_showlist` | 8 |
| `pen_changePenColorParamBy` | 6 |
| `sensing_answer` | 5 |
| `motion_turnleft` | 5 |
| `data_showvariable` | 5 |
| `motion_direction` | 4 |
| `event_broadcast` | 4 |
| `event_whenkeypressed` | 3 |
| `operator_gt` | 3 |
| `looks_show` | 3 |
| `data_hidevariable` | 3 |
| `sensing_askandwait` | 2 |
| `pen_clear` | 2 |
| `looks_nextcostume` | 2 |
| `sensing_resettimer` | 2 |
| `looks_hide` | 2 |
| `looks_cleargraphiceffects` | 2 |
| `motion_pointtowards` | 1 |
| `motion_pointtowards_menu` | 1 |
| `sensing_of` | 1 |
| `sensing_of_object_menu` | 1 |
| `translate_getViewerLanguage` | 1 |
| `pen_changePenSizeBy` | 1 |

## 移植方針

目標: 全機能を移植し、原作と全く同じ状態で起動・動作すること。

- Phase 0: 原本 .sb3（TACT-AIM-16.8-original.sb3, 8.5MB）をオラクルとして保持し、同一状態で起動できるベースラインにする
- Phase 1: opcode 103種をカバーする sb3→TypeScript トランスパイラと、Scratch意味論ランタイム（スケジューラ/warp、ペン描画、リスト・変数、クラウド通信）を実装し、全ブロックを機械変換する
- クラウド通信は TurboWarp cloud-server と同一プロトコル（WebSocket/JSON、handshake/set/create/rename/delete）を話す自前サーバーで再現する（プロトコル仕様: TurboWarp/cloud-server の doc/protocol.md）
- Phase 2: サブシステム単位で生成コードを読みやすく整理し、各段階でオラクルと同一入力→同一状態を比較検証する

## ライセンス・クレジット

原作は uk-400 氏による Scratch 作品。Scratch で共有された作品は CC BY-SA 2.0 の対象であり、本移植でも原作者クレジットを明記する。
効果音・画像等の素材クレジットは原作の説明文（@kz-104、@uk-400 ほか）に従う。
