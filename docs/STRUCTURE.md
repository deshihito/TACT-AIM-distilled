# リポジトリ構成

## 読む順番

1. `src/distilled/` — 実際に読むためのコード。原作のサブシステム単位で書き直してある
2. `src/runtime/` — 蒸留・生成の両方が動く土台（Scratch 意味論）
3. `src/generated/` — 機械生成の原文対照用。蒸留と食い違ったらこちらが原作に近い
4. `docs/ANALYSIS.md` — 原作 project.json の実測解析

## ディレクトリ

```
.
├── README.md / LICENSE
├── index.html                 プレイヤーの入口
├── original/                  原本 .sb3（オラクル、1 ファイル）
├── assets/
│   ├── svg/                   コスチューム 1,014 点（md5ext 名）
│   ├── wav/                   サウンド 122 点（md5ext 名。実体は 121 点が M4A/AAC）
│   └── png/                   コスチューム 24 点（md5ext 名。17.1 で追加）
├── src/
│   ├── main.ts                プレイヤーの起動処理
│   ├── runtime/               cast.ts / list.ts / pen.ts / runtime.ts
│   ├── generated/             生成コード（手で編集しない）
│   │   ├── <スプライト>.ts    9 本
│   │   ├── globals.ts         Stage の変数・リストの組立
│   │   ├── lists/stage/       Stage リスト 51 本（1 リスト 1 ファイル）
│   │   ├── project.ts         プロジェクトの組み立て
│   │   └── blockmap.json      TS → sb3 逆変換用の対応表
│   └── distilled/             蒸留コード
│       ├── <スプライト>.ts    9 本（Pen_All.ts は下記ディレクトリへの再エクスポート）
│       ├── Pen_All/           Pen/All の責務別 9 モジュール（下記）
│       └── README.md          置換の完了条件
├── tests/
│   ├── boot.test.mjs          起動回帰（決定論ダイジェスト）
│   ├── pen/                   Pen/All 単体テスト 9 スイート
│   └── sprites/               スプライト単体テスト 7 スイート
├── tools/
│   ├── transpile.py           sb3 → TS
│   ├── detranspile.mjs        TS → sb3
│   ├── subsystems.py          SUBSYSTEMS.md の生成
│   ├── validate_sb3.py        sb3 構造検証
│   └── verify-distilled.sh    蒸留 TS 往復の行動検証
└── docs/
    ├── ANALYSIS.md            原作の実測解析
    ├── COVERAGE.md            変換カバレッジ（transpile.py が自動生成）
    ├── SUBSYSTEMS.md          手順のサブシステム分類（subsystems.py が自動生成）
    ├── ROUND-TRIP.md          逆変換の設計と一致率
    └── STRUCTURE.md           本書
```

## `src/distilled/Pen_All/` の 9 モジュール

| ファイル | 責務 |
|---|---|
| `index.ts` | メインループ `All()` と `Pen_All` エントリポイント |
| `state.ts` | 定数表・状態フィールド・コンストラクタ・`registerHats`・スクリプト 17 本 |
| `cloud.ts` | クラウド同期・エンコード/デコード・ID 管理・チーム招待 |
| `world.ts` | 初期値構築・インベントリ・壁判定・モーション・バフ・サウンド |
| `combat.ts` | 弾シミュレーション・ダメージ決済・武器発射・ガード・レーザー |
| `draw.ts` | ペン描画・テキスト・プレイヤー/マップ/HUD/エフェクト描画 |
| `ui.ts` | ボタン・ショップ/メニュー UI・ロビー NPC・モバイル UI |
| `assets.ts` | コスチューム一覧・サウンド一覧 |
| `types.ts` | 分割クラス間の相互呼び出し用メソッド型 |

## パスの制約

- `src/distilled/<クラス名>.ts` の有無が `tools/transpile.py` の蒸留フック判定になる。ファイル名は生成側のクラス名と一致させる
- `assets/` のファイル名（md5ext）は project.json が参照する識別子そのもの。改名しない
- 日本語ファイル名（`開発者ツール.ts`、一部の Stage リスト）は原作のターゲット名・リスト名がそのまま識別子になっているため維持する
