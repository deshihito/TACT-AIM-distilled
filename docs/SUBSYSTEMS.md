# サブシステム対応表（自動生成）

`tools/subsystems.py` が原本 .sb3 から生成した、カスタムブロック（手順）の
サブシステム分類。蒸留はこの単位で行い、各単位の完了条件は
`npm test` の決定論ダイジェストが変わらないこととする。
分類は名前キーワードによる機械的な下敷きで、境界は蒸留時に中身を見て確定する。

## Pen/All（手順 93 件 / スクリプト 108 本）

### メインループ（2 件）

- All %b （warp）
- Bullet wall %s %s

### クラウド・同期（14 件）

- Add player movement %s
- Cloud %s （warp）
- Create user ID
- Find player [a]
- Load cloud data %s %s
- Pick up fixed 1 [b,c] %s
- Pick up fixed 2 [b,c] %s
- Pick up fixed 3 [b,c] %s
- Pick up fixed 4 [b,c] %s
- Pick up fixed 5 [b,c] %s
- Pick up fixed 7 [b,c] %s
- Pick up fixed 9 [b,c] %s
- Pick up user name [b,c] %s %s
- Static data %s

### メニュー・入力（4 件）

- Button
- CS val %s %s %s
- CSM menu %s %s %s %s
- Mobile

### 描画・テキスト（30 件）

- Arrow bar %s %s %s
- Draw NPC %s %s %s %s %s
- Draw UI %s %s %s
- Draw arrow
- Draw bullet %s %b
- Draw character mission
- Draw character status bar %s %s %s %s
- Draw dummy rail
- Draw inventory [a,b,c] %s %s
- Draw item box %s
- Draw lock on
- Draw map object %s %s %s
- Draw my combat status
- Draw player search
- Draw players %b
- Draw screen effect
- Draw screen stamp
- Draw ship
- Draw skill gage
- Draw square （warp）
- Draw team point
- Draw teammate
- Draw text %s %s %s %s
- Draw text image %s %s %s %s %s %s %s %s %s %s
- Draw tutorial
- Draw wall & object %s %s %s %s %s %s
- Fix position %s %s %s %s %s
- Hand position %s %s %s %s %s %s
- Pen mode
- Stamp %s %s %s %s

### 移動・プレイヤー状態（3 件）

- Set motion
- Set player data temp [b]
- Step %s %s

### マップ・地形（3 件）

- Break wall [b] %s %s %s %s %s %s
- Hit wall
- mod wall effect

### 戦闘・弾（19 件）

- Bullet action %s %s %b
- Create %s %s %s %s %s %s
- Create guard %s
- Damage %s %s %s %s %s %s %s %s %s
- Damage effect
- Delete %s %s %s %s %s %s
- Direction to bullet [e, f]
- Distance to bullet [e]
- Laser detect
- Laser sight
- Player shot %s %s %s %s
- Reload inventory %s
- Reset dummy damage %s
- Set bullet val %s
- Set weapon
- Shot [c] %s %b
- Shot create %s %s %s
- Shot roll
- Weapon motion %b %b %b %b

### 初期化・共通（8 件）

- Add combat data %s %s %s
- Data cut 3 to 2 %s
- ID check %s （warp）
- Reset val %s %s %s
- Search first [b] %s %s
- Set pet position
- Set size %s %s
- Set val （warp）

### サウンド（2 件）

- Make sound %s %s %s
- Sound %s

### スキル・バフ（2 件）

- Get skill point %s %s
- Put buff %s %s

### ミッション（1 件）

- Get mission point %s %s

### チーム・マッチ（2 件）

- Respawn
- Team invitation

### インベントリ・アイテム（1 件）

- Set inventory [T1, T2, T3] %s %s

### その他（2 件）

- Build costume cache （warp）
- Fire %s %s %s %s %s %s %s %s %s %s

## Tutorial/Others（手順 10 件 / スクリプト 29 本）

### チュートリアル（5 件）

- Creator's pet %s
- Defender_bu01 %s （warp）
- Leave stoper %s %s %s %s
- Next
- Sp sear

### 戦闘・弾（2 件）

- Delete weapon %s
- Weapon festival （warp）

### インベントリ・アイテム（3 件）

- Drop item
- Set inventory %s %s
- Swap item （warp）

## Map（手順 4 件 / スクリプト 5 本）

### マップ・地形（4 件）

- Add %s （warp）
- Delete level
- Fix map （warp）
- Load map %s （warp）

## Combat rating（手順 2 件 / スクリプト 4 本）

### レーティング（2 件）

- Ranking （warp）
- Rate （warp）

## TEAMMODE（手順 9 件 / スクリプト 12 本）

### チーム・マッチ（8 件）

- Battle
- Join team %s
- MVP %s
- Prepare
- Respawn （warp）
- Result
- Team score modify
- Wait %s

### 移動・プレイヤー状態（1 件）

- Process players （warp）

## 開発者ツール（手順 10 件 / スクリプト 19 本）

### 開発者ツール（10 件）

- AS アイテム %s %s （warp）
- アイテムステータス変更
- アイテム比較 %s （warp）
- コード作成 %s %s
- マップ保存 （warp）
- マップ読み込み %s （warp）
- ワープ地点の設定 %s %s
- 弾丸パラメータ変更 （warp）
- 弾丸パラメータ表示 %s （warp）
- 複製: 弾丸名 %s 複製後弾丸名 %s （warp）

## 全体集計

- 描画・テキスト: 30 件
- 戦闘・弾: 21 件
- クラウド・同期: 14 件
- チーム・マッチ: 10 件
- 開発者ツール: 10 件
- 初期化・共通: 8 件
- マップ・地形: 7 件
- チュートリアル: 5 件
- メニュー・入力: 4 件
- 移動・プレイヤー状態: 4 件
- インベントリ・アイテム: 4 件
- メインループ: 2 件
- サウンド: 2 件
- スキル・バフ: 2 件
- その他: 2 件
- レーティング: 2 件
- ミッション: 1 件
