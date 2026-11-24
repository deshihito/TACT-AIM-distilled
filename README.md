# TACT-AIM-distilled

Scratch 作品 **TACT-AIM 16.9**（作: uk-400）を、読みやすい言語（TypeScript）へ**全移植**するプロジェクト。
目標は「全機能を移植し、原作と全く同じ状態で起動・動作すること」。省略や簡略化はしない。

原作: https://turbowarp.org/831274817 （Scratch project 831274817）

## 現状（Phase 2 蒸留 + 往復変換 Stage A〜D 完了、原作 16.9 対応 2026-11-24）

- `original/TACT-AIM-16.9-original.sb3` — 原本そのもの。Scratch 公式 API から project.json と
  全アセット 1,160 点（SVG 1,039 + WAV 121）を取得して組み立て、欠け・形式不一致ゼロを検証済み。
  これが移植の正解（オラクル）になる。
- `docs/ANALYSIS.md` — project.json の実測解析（総ブロック 28,453、opcode 103 種、
  `Pen/All` スプライトへの集中度、カスタムブロック 82 件、クラウド変数仕様の概要）。
- `tools/transpile.py` — sb3→TypeScript トランスパイラ。到達可能ブロック 24,288 件をスタブ 0 で
  変換（opcode 101 種を実装）。変換の内訳は `docs/COVERAGE.md`（自動生成）。
- `src/runtime/` — Scratch 意味論ランタイム（generator スケジューラ、warp の呼び出し先への伝播、
  ペン描画（HSV 色モデル再現）、値セマンティクス Cast / SList、TurboWarp 互換クラウドクライアント）。
- `src/generated/` — 生成コード（ターゲット別クラス 10 本、約 15,700 行）。
- `index.html` + `src/main.ts` — 開発用プレイヤー。`?cloud=wss://...&user=名前` でクラウド対戦に接続可能。
- `src/distilled/` — 全 10 ターゲットの蒸留済みコード（生成コードと等価検証済み。
  起動ダイジェスト固定 + サブシステム単体テスト約 780 チェック）。
- `tools/detranspile.mjs` — TS→sb3 逆変換（往復ワークフロー）。生成 TS / 蒸留 TS の
  どちらを編集しても .sb3 に戻せる。生成 TS は `npm run detranspile:build`、
  蒸留 TS は `npm run detranspile:build-distilled` で `out/` に .sb3 が出る。
  無改造の往復では原作と 28,453 ブロック中 28,451 件がバイト一致し、残り 2 件も
  意味論同一。蒸留 TS の往復は行動検証（起動ダイジェスト一致）で等価性を担保
  （詳細は `docs/ROUND-TRIP.md`）。

検証: `tsc` エラー 0、Cast / SList の意味論テスト全通過。Node 上の起動テストで 12,000 フレーム
無エラーを確認し、起動シーケンス（クラウド同期 → ID 割り当て → データ走査 約 7,800 フレーム）
完了後にメインループが描画を開始した（ペン描画 18 万回超、スタンプ 5.6 万回）。
約 8,500 フレームで全スレッドが止まるのは原作の無操作検出（マウス無移動で `stop all`）が
スタブ環境で発動するためで、原作通りの挙動である。

起動方法: `npm install && npm run build` ののち `index.html` を HTTP 配信する
（例: `python3 -m http.server`）。再生成は `npm run transpile`。

既知の差異: Canvas 2D では fisheye / whirl / pixelate / mosaic のシェーダ効果は再現できず近似になる。
変数・リストのモニター表示は未実装。目標 FPS 60 は TurboWarp 既定に合わせた仮置きで、
オラクル実測による校正は Phase 2 で行う。

## 原本の起動方法

`.sb3` をそのまま開けば、現在の 16.9 と同一状態で起動する。

1. TurboWarp: https://turbowarp.org/editor を開き、ファイル → コンピューターから読み込む で
   `original/TACT-AIM-16.9-original.sb3` を選択
2. TurboWarp Desktop / Scratch デスクトップアプリでも同様に読み込み可能
3. オンライン対戦（クラウド変数）は TurboWarp 上で開いた場合にそのまま動作する

## 移植計画

- **Phase 0（完了）**: 原本 .sb3 をオラクルとして固定し、同一状態で起動できるベースラインを作る
- **Phase 1（完了）**: opcode をカバーする sb3→TypeScript トランスパイラと、Scratch 意味論ランタイム
  （スケジューラ / warp モード、ペン描画、変数・リスト、クラウド通信）を実装し、全ブロックを機械変換した。
  クラウド通信は TurboWarp cloud-server と同一プロトコル（WebSocket / JSON）を話す自前クライアントで再現する
- **Phase 2**: サブシステム単位（弾 / ダメージ / 描画 / インベントリ / スキル / チャット / チーム等）で
  生成コードを読みやすく整理し、各段階でオラクルと同一入力 → 同一状態を比較検証する

手書きで 28,453 ブロックを写す方式は取らない。どこかで静かにズレて「同じ」にならないため、
機械変換で完全性を担保し、その後に蒸留（distilled）する。

## クレジット / ライセンス

- 原作 TACT-AIM は uk-400 氏の作品であり、Scratch で共有された作品として CC BY-SA 2.0 の対象。
  本プロジェクトは原作者クレジットを明記して移植する。
- 素材クレジット（効果音・画像等）は原作の説明文に従う: @kz-104、@uk-400、ほか原作クレジット欄参照。
- 本リポジトリ全体（移植コードを含む）のライセンスは、原作の継承条件に従い
  CC BY-SA 2.0 とする（全文は同梱の LICENSE を参照）。
  https://creativecommons.org/licenses/by-sa/2.0/
