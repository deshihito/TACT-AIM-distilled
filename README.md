# TACT-AIM-distilled

Scratch 作品 **TACT-AIM 17.1**（作: uk-400）を TypeScript へ全移植したリポジトリ。
原作の全ブロックを機械変換し（生成コード）、サブシステム単位で読みやすく書き直した（蒸留コード）。
蒸留コードは生成コードと等価であることをテストで担保し、TypeScript から .sb3 へ戻す逆変換も備える。

原作: https://turbowarp.org/831274817 （Scratch project 831274817）
構成の地図: [docs/STRUCTURE.md](docs/STRUCTURE.md)

## 中身

| パス | 内容 |
|---|---|
| `original/TACT-AIM-17.1-original.sb3` | 原本そのもの（3,934,568 bytes）。Scratch 公式 API から project.json と全アセットを取得して組み立て、完全性を検証済み。移植の正解（オラクル） |
| `src/generated/` | `tools/transpile.py` が .sb3 から生成した TS（スプライト 9 本 + `project.ts` / `globals.ts` + Stage リスト 51 本 + `blockmap.json`）。手で編集しない |
| `src/distilled/` | 生成コードをサブシステム単位で書き直した TS。全 10 ターゲット置換済み。`Pen_All/` は責務別 9 モジュールに分割 |
| `src/runtime/` | Scratch 意味論ランタイム（スケジューラ / warp 伝播 / ペン描画 / Cast・SList / クラウドクライアント） |
| `src/main.ts` + `index.html` | ブラウザ用プレイヤー |
| `assets/svg/` `assets/wav/` `assets/png/` | 原作アセット 1,160 点（SVG 1,014 + WAV 名義 122 + PNG 24）。ファイル名は Scratch の md5ext そのまま。音声は 122 点中 121 点が実体 M4A/AAC（17.1 原作のまま） |
| `tools/` | 順変換 `transpile.py`、逆変換 `detranspile.mjs`、検証スクリプト |
| `tests/` | 起動回帰 `boot.test.mjs`、Pen/All 単体 `pen/`、スプライト単体 `sprites/` の計 17 スイート |
| `docs/` | 解析 `ANALYSIS.md`、変換カバレッジ `COVERAGE.md`（自動生成）、サブシステム表 `SUBSYSTEMS.md`（自動生成）、往復変換 `ROUND-TRIP.md`、構成 `STRUCTURE.md` |

## 実測値（原作 17.1）

- 総ブロック 26,546。到達可能 25,387、到達不可能 1,158（原作でも実行されない断片とメタデータ）
- opcode 102 種を実装（17.1 で `control_while` が初出）、スタブ 0
- 逆変換の無改造往復: 26,546 ブロック中 24,069 件がバイト一致。残り 2,477 件は入力種別フラグ（[2, 変数] → [1, 変数]）等の表現差で、構造チェックは 177/177 一致（`docs/ROUND-TRIP.md`）
- 起動回帰テスト（決定論モード、15,000 フレーム）: エラー 0、状態ダイジェスト `c3d4abba / d5b6482a / d46d3f2e`（frame 9000 / 12000 / 14999）、ペン描画 5,308,368 回、スタンプ 1,287,625 回（テキスト/コスチュームキャッシュ導入でスタンプ減）

## 原作との意図的な差分

蒸留側にだけ、次の 2 点の意図的な乖離がある（生成コードにはない）。

1. フェス日判定（Title script4）を無効化している
2. フェスアクセス表示（Stage リストと Title script1 の表示分岐）を削除している

## 既知の差異

- Canvas 2D では fisheye / whirl / pixelate / mosaic のシェーダ効果は再現できず、値は保持して描画は近似になる
- 変数・リストのモニター表示は未実装
- 目標 FPS 60 は TurboWarp 既定に合わせた値で、オラクル実測による校正はしていない

## 使い方

プレイヤー:

```
npm install
npm run build
python3 -m http.server   # その後 index.html を開く
```

テスト（型チェック + 17 スイート）:

```
npm test
```

再生成（.sb3 → TS。通常は不要で、実行しても生成物は同一になる）:

```
npm run transpile
```

.sb3 へ戻す:

```
npm run detranspile:build            # 生成 TS から
npm run detranspile:build-distilled  # 蒸留 TS から
npm run verify-distilled             # 蒸留 TS 往復の行動検証（ダイジェスト一致）
```

原本の起動: `original/TACT-AIM-17.1-original.sb3` を TurboWarp（https://turbowarp.org/editor の「コンピューターから読み込む」）や Scratch デスクトップアプリで開く。オンライン対戦（クラウド変数）は TurboWarp 上で開いた場合にそのまま動作する。

## クレジット / ライセンス

- 原作 TACT-AIM は uk-400 氏の作品であり、Scratch で共有された作品として CC BY-SA 2.0 の対象。本リポジトリは原作者クレジットを明記して移植したもの。
- 素材クレジット（効果音・画像等）は原作の説明文に従う: @kz-104、@uk-400、ほか原作クレジット欄参照。
- 本リポジトリ全体（移植コードを含む）のライセンスは、原作の継承条件に従い CC BY-SA 2.0 とする（全文は同梱の LICENSE を参照）。
  https://creativecommons.org/licenses/by-sa/2.0/
