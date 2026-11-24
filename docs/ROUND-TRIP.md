# TS → sb3 逆変換（往復ワークフロー）の設計

最終目標: MOD を TS 側で改造し、Scratch（.sb3）に戻して TurboWarp / Scratch 上で
動かせること。この文書は逆変換の設計と段階計画を定める。

## 前提（実測済み）

- 順変換（tools/transpile.py）の出力 TS は、opcode ごとに固定テンプレートで
  生成される正規化された部分言語である。式は N()/S()/B() のラッパー、
  (N(a) + N(b)) 形式の二項演算、equals/compare/mod/random/mathop/letterOf の
  関数呼び出し、リストメソッド（.item/.itemNum/.length/.contains）、
  変数参照（this.x / G.x / G.cloudGet("名前")）だけからなる。
- スタブ（unimplemented）は 0 件。到達可能ブロック 24,288 件は全て実変換されている。
- 変数読みは全て入力リテラル [12, 名前, id] 形式（data_variable ブロックは 0 件）。
- ハットは event_whenflagclicked / whenkeypressed / whenbroadcastreceived の
  3 種のみ（+ procedures_definition 118 件）。非ハットの topLevel 断片 11 件は
  デッドコードとして原作に残置する。
- 対応表 src/generated/blockmap.json が、メソッド ↔ 元ブロック ID（出現順）、
  変数/リスト ID ↔ TS 識別子、手順の proccode/引数、コスチューム/サウンドを保持する。

## 方式

逆変換は TypeScript コンパイラ API で生成 TS を AST 化し、順変換のテンプレートを
逆向きにたどってブロック木を再構築する（tools/detranspile.mjs）。

ブロック ID の扱い:

- 同一性検証（Stage A）では ID を捨て、構造（opcode / fields / 入力木）だけで
  原作 project.json と比較する。
- 実出力（Stage B）では blockmap の出現順と位置対応させて元 ID を再利用し、
  未訪問ブロック（デッドコード等）は原作のまま残す。新規ブロックには新規 ID を振る。
  ハット・手順定義・プロトタイプは原作オブジェクトを再利用し、next だけ差し替える。

原作側の正規化（比較時）:

- メニューブロック（looks_costume 等）は順変換でフィールド値の文字列に潰れるため、
  文字列リテラルとして比較する。
- 数値リテラル種別（4〜8）は値で正規化する。
- sensing_of（ステージ変数）は順変換で通常の変数読みと同一の TS になるため、
  変数読みとして比較する。
- モニター表示切替（show/hide variable/list）は順変換でコメントに潰れるため、
  位置だけを比較する（実体は Stage B で元ブロックを再利用して復元する）。

## 段階

- **Stage A**: 生成 TS（無改造）→ ブロック木の再構築が、原作と構造一致することの
  全メソッド検証。→ tools/detranspile.mjs の `--check` モード。
- **Stage B**: ID 再利用 + 未訪問ブロック残置で project.json を組み立て、.sb3 を出す。
  検証は「出した .sb3 を順変換し直すと入力 TS とバイト同一になること」+
  起動ダイジェスト一致。
- **Stage C**: MOD スモークテスト。生成 TS のリテラルを 1 つ書き換えて往復させ、
  差分がその 1 点だけに閉じることを確認する。
- **Stage D**: 蒸留 TS への対応拡張。蒸留で導入されたパターン（ループ変数の改名は
  構造的に同一なので無追加で対応、ローカル const のインライン化、muzzle() 等の
  ローカルヘルパーのインライン展開）を順に追加する。

## Stage D の結果（2026-11-21 完了）

蒸留 TS も往復対象になった。`--check-distilled` / `--build-distilled` /
`npm run verify-distilled` を追加。

- 蒸留側の ident 対応付け: 変数は varByName の反転（同名変数が複数ある
  Pen/All では反転を無効化）、リストは SList 初期値の内容一致で機械的に対応付け。
- 蒸留構文の扱い: ローカル変数は Scratch 変数を新規追加して対応（名前が衝突する
  場合は `ts_` 接頭辞）。回数イディオムは束縛名によらず認識し、カウンタを使う
  ループは set + repeat_until 形へ。一般化 for / for-of（表データは直線展開、
  キー参照は if 分岐へ）、三項演算子は文レベルの if_else 展開、ローカル関数は
  インライン展開（値関数・文関数・generator 関数とも）。動的インデックスで
  参照される表は初期値付き Scratch リストとして実体化する。
- 構造チェック（診断）: 142/168 メソッドが原作と構造一致、変換エラー 0（16.9 時点）。
  残りの差分は表現の違い（カウンタ変数化、set/change の書き分け等）で、
  等価性は次の行動検証で担保する。
- **行動検証（合格）**: 蒸留 TS から逆変換した .sb3 を順変換し直し、蒸留フックを
  外して起動すると、起動ダイジェストが完全一致（16.9 では 648883ff / 51648265 /
  42afe643、ペン描画 5,308,362 回・スタンプ 1,935,089 回も同一）。
  `tools/verify-distilled.sh` で再現できる。
- MOD スモークテスト: 蒸留 Title の waitSeconds 0.5 → 0.25 の編集が、往復後の
  生成 TS でその 1 行だけの差分になることを確認。
- 使い方: 蒸留 TS を編集して `npm run detranspile:build-distilled` を実行すると
  `out/TACT-AIM-16.9-from-distilled.sb3` が得られる。

## 実績（2026-11-21、Stage A〜C 完了）

- Stage A: **168/168 メソッド**が原作と構造一致（`npm run detranspile:check`、16.9 時点）。
- Stage B: 往復 .sb3 を原作 project.json と全ブロック比較すると、**28,453 件中
  28,451 件がバイト一致**（16.9 で再実測）。残り 2 件は Set val 内の operator_not で、原作では
  OPERAND 入力自体が空（順変換がデフォルト 0 を補う箇所）— 意味論は同一。
  往復 .sb3 を順変換し直すと生成 TS はバイト同一、起動ダイジェストも不変
  （16.9 では 648883ff / 51648265 / 42afe643）、全テスト通過。
- Stage C: Title の waitSeconds 0.5 → 0.25 の MOD で往復させると、原作との差分は
  その control_wait ブロック 1 件（+ 上記の既知 2 件）だけに閉じ、再順変換の
  TS 差分もその 1 行だけになることを確認。
- 使い方: `npm run detranspile:build` で `out/TACT-AIM-16.9-from-ts.sb3` を生成。
  生成 TS を編集してから実行すれば、その編集が反映された .sb3 が得られる。

## 既知の制限

- 入力の背後に隠れたブロック（obscured input）は全体で 2 件のみ。順変換が
  リテラルを優先するため、逆変換後もリテラルが残り、隠れたブロックは
  親を持たない残置ブロックになる（scratch-vm のロードには影響しない）。
- 色リテラル（種別 9）と文字列リテラル（種別 10）の区別は、ペン色入力位置でのみ
  復元する（"#rrggbb" 形式）。
