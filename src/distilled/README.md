# 蒸留済みコードの置き場（Phase 2）

`src/generated/` のクラスをサブシステム単位で読みやすく書き直したら、
ここに同じクラス名で置く。`tools/transpile.py` は `src/distilled/<クラス名>.ts` が
存在するターゲットについて、生成側ではなくこちらを `project.ts` から参照する。

置換の完了条件:

1. クラス名・コンストラクタ・`registerHats` の登録内容（hat の種類とキー、手順の
   呼び出し関係）が生成版と等価であること
2. `npm test` の決定論ダイジェストが置換前と完全一致すること
3. 変数名の意味付けは推測で確定させない。原作の文脈（使い方・代入箇所）から
   根拠が取れるものだけ改名し、根拠が弱いものは元の名前のままコメントで補う

蒸留の単位と分類は `docs/SUBSYSTEMS.md` を参照。

## `Pen_All/` ディレクトリ分割

`Pen/All` は規模が大きいため、責務別に `src/distilled/Pen_All/` 配下へ分割している（`src/distilled/Pen_All.ts` は互換用の再エクスポート窓口、`tools/detranspile.mjs` はディレクトリ分割を自動認識する）:

- `assets.ts`: コスチューム一覧（`PEN_ALL_COSTUMES`）・サウンド一覧（`PEN_ALL_SOUNDS`）
- `types.ts`: 分割クラス間の相互呼び出し用メソッド型（`PenAllMethods`）
- `state.ts`: モジュール定数表・状態フィールド・コンストラクタ・`varByName`・`registerHats`・`script1..17`
- `cloud.ts`: クラウド同期・エンコード/デコード・ID 管理・チーム招待
- `world.ts`: 初期値構築（`Set_val`）・インベントリ・壁判定・モーション・バフ・サウンド
- `combat.ts`: 弾シミュレーション・ダメージ決済・武器発射・ガード・レーザー
- `draw.ts`: ペン描画・テキスト・プレイヤー/マップ/HUD/エフェクト描画
- `ui.ts`: ボタン・ショップ/メニュー UI・ロビー NPC・モバイル UI
- `index.ts`: メインループ `All()` および `Pen_All` エントリポイント
