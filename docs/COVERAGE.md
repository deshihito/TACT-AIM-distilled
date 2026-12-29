# 変換カバレッジ（tools/transpile.py の生成レポート）

- 総ブロック数（project.json 実測）: 26546
- 実行到達可能なブロック: 25387
- 実行到達不可能なブロック: 1158（下記の内訳参照。Scratch VM でも実行されない）
- opcode 種類: 102
- ブロック対応表: `src/generated/blockmap.json`（メソッド ↔ 元ブロック ID、変数/リスト ↔ 識別子。TS → sb3 逆変換用）

| opcode | 出現 | スタブ（未変換） |
|---|---:|---:|
| `data_itemoflist` | 3093 | 0 |
| `data_setvariableto` | 1824 | 0 |
| `operator_add` | 1719 | 0 |
| `operator_equals` | 1624 | 0 |
| `control_if` | 1504 | 0 |
| `operator_subtract` | 1072 | 0 |
| `operator_lt` | 1031 | 0 |
| `operator_multiply` | 979 | 0 |
| `argument_reporter_string_number` | 979 | 0 |
| `procedures_call` | 844 | 0 |
| `data_replaceitemoflist` | 823 | 0 |
| `control_if_else` | 719 | 0 |
| `data_addtolist` | 614 | 0 |
| `operator_divide` | 564 | 0 |
| `operator_mathop` | 508 | 0 |
| `operator_join` | 495 | 0 |
| `data_changevariableby` | 440 | 0 |
| `operator_and` | 403 | 0 |
| `control_repeat` | 323 | 0 |
| `motion_changexby` | 298 | 0 |
| `operator_not` | 296 | 0 |
| `pen_setPenColorToColor` | 270 | 0 |
| `operator_or` | 254 | 0 |
| `operator_letter_of` | 233 | 0 |
| `motion_gotoxy` | 229 | 0 |
| `pen_penDown` | 201 | 0 |
| `pen_penUp` | 198 | 0 |
| `motion_changeyby` | 182 | 0 |
| `data_itemnumoflist` | 173 | 0 |
| `data_lengthoflist` | 162 | 0 |
| `pen_setPenSizeTo` | 158 | 0 |
| `looks_seteffectto` | 156 | 0 |
| `operator_contains` | 141 | 0 |
| `looks_switchcostumeto` | 139 | 0 |
| `motion_xposition` | 122 | 0 |
| `data_deletealloflist` | 118 | 0 |
| `operator_round` | 117 | 0 |
| `sensing_mousex` | 112 | 0 |
| `pen_menu_colorParam` | 111 | 0 |
| `operator_random` | 111 | 0 |
| `control_stop` | 106 | 0 |
| `pen_setPenColorParamTo` | 105 | 0 |
| `sensing_mousey` | 100 | 0 |
| `motion_yposition` | 90 | 0 |
| `operator_mod` | 89 | 0 |
| `looks_costumenumbername` | 86 | 0 |
| `sound_play` | 82 | 0 |
| `sound_sounds_menu` | 81 | 0 |
| `operator_length` | 77 | 0 |
| `data_listcontainsitem` | 75 | 0 |
| `sensing_keypressed` | 65 | 0 |
| `sensing_keyoptions` | 65 | 0 |
| `motion_pointindirection` | 62 | 0 |
| `control_repeat_until` | 58 | 0 |
| `operator_gt` | 54 | 0 |
| `looks_costume` | 46 | 0 |
| `data_deleteoflist` | 46 | 0 |
| `motion_movesteps` | 42 | 0 |
| `argument_reporter_boolean` | 40 | 0 |
| `event_whenflagclicked` | 37 | 0 |
| `control_forever` | 35 | 0 |
| `control_wait` | 34 | 0 |
| `control_wait_until` | 32 | 0 |
| `motion_setx` | 32 | 0 |
| `pen_stamp` | 31 | 0 |
| `sensing_dayssince2000` | 29 | 0 |
| `sensing_username` | 21 | 0 |
| `looks_setsizeto` | 21 | 0 |
| `sensing_current` | 21 | 0 |
| `sensing_timer` | 16 | 0 |
| `motion_setrotationstyle` | 15 | 0 |
| `sensing_mousedown` | 14 | 0 |
| `motion_turnright` | 14 | 0 |
| `sensing_distanceto` | 14 | 0 |
| `sensing_distancetomenu` | 14 | 0 |
| `data_insertatlist` | 12 | 0 |
| `motion_sety` | 9 | 0 |
| `event_whenbroadcastreceived` | 9 | 0 |
| `data_hidelist` | 8 | 0 |
| `pen_changePenColorParamBy` | 6 | 0 |
| `data_showlist` | 6 | 0 |
| `sensing_answer` | 5 | 0 |
| `motion_direction` | 5 | 0 |
| `motion_turnleft` | 5 | 0 |
| `event_broadcast` | 4 | 0 |
| `looks_cleargraphiceffects` | 4 | 0 |
| `event_whenkeypressed` | 3 | 0 |
| `looks_show` | 3 | 0 |
| `data_hidevariable` | 3 | 0 |
| `sensing_askandwait` | 2 | 0 |
| `pen_clear` | 2 | 0 |
| `looks_nextcostume` | 2 | 0 |
| `sensing_resettimer` | 2 | 0 |
| `looks_hide` | 2 | 0 |
| `motion_pointtowards` | 1 | 0 |
| `motion_pointtowards_menu` | 1 | 0 |
| `sensing_of` | 1 | 0 |
| `sensing_of_object_menu` | 1 | 0 |
| `control_while` | 1 | 0 |
| `translate_getViewerLanguage` | 1 | 0 |
| `pen_changePenSizeBy` | 1 | 0 |
| `data_showvariable` | 1 | 0 |

## グラフィック効果の使用内訳（looks_seteffectto / changeeffectby の EFFECT 別）

- BRIGHTNESS: 96
- GHOST: 31
- COLOR: 29

注: Canvas 2D で再現できるのは ghost / brightness / color の近似まで。
fisheye / whirl / pixelate / mosaic は WebGL シェーダ効果のため値は保持するが描画は近似になる。

## 意味論メモ（ランタイムの仕様判断）

- warp は手順定義単位ではなくスレッドの実行状態として扱い、呼び出し先へ伝播させる（scratch-vm の意味論）。
  本作の Cloud(warp) → Load cloud data(非warp) のような設計はこの伝播が前提であり、伝播させないと起動時の ID 割り当てループが進まない。
- warp 中でも 1 回の実行が 100ms を超えたら 1 フレーム譲る安全弁を入れた（ブラウザ固着防止）。
- repeat の回数はループ開始時に 1 回だけ評価する（Scratch の意味論）。条件式で再評価すると、本体でリストを縮めるループ（例: Ranking の選抜ソート）の回数が原作より少なくなる。
- compare の空文字列は数値 0 ではなく NaN として扱い文字列比較に落とす（scratch-vm Cast.compare）。"" と "0" を等しいと判定すると、letter of の終端判定が "0" の文字で誤発し、"0" を含むフィールドのパース（Load map 等）が途中で止まる。
- 目標 FPS は TurboWarp の既定に合わせて 60 とした（要オラクル実測で校正）。

## 実行到達不可能なブロックの内訳

大半は procedures_prototype にぶら下がる引数レポーターのメタデータ複製と、
ハットに接続されていない切り離された断片（作者の残したデッドコード）であり、原作でも実行されない。

- `argument_reporter_string_number`: 883
- `looks_costume`: 90
- `argument_reporter_boolean`: 45
- `event_whenflagclicked`: 37
- `operator_add`: 10
- `event_whenbroadcastreceived`: 9
- `sensing_keypressed`: 8
- `sensing_keyoptions`: 8
- `operator_multiply`: 8
- `operator_divide`: 8
- `procedures_call`: 6
- `data_itemoflist`: 6
- `control_if`: 5
- `data_showvariable`: 4
- `data_replaceitemoflist`: 4
- `control_wait_until`: 4
- `operator_not`: 4
- `event_whenkeypressed`: 3
- `data_hidelist`: 2
- `data_setvariableto`: 2
- `data_addtolist`: 2
- `operator_equals`: 2
- `operator_subtract`: 2
- `sound_sounds_menu`: 1
- `control_if_else`: 1
- `data_showlist`: 1
- `control_forever`: 1
- `operator_and`: 1
- `operator_round`: 1

## 変換時の注記

- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック data_hidelist はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック control_if_else はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
- 開発者ツール: topLevel の非ハットブロック procedures_call はスクリプトとして登録した（hatKey なし）
