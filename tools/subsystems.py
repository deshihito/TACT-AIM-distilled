#!/usr/bin/env python3
"""サブシステム対応表の生成: original/*.sb3 の project.json から全カスタムブロックを
抽出し、名前のキーワードでサブシステムに分類して docs/SUBSYSTEMS.md を書く。
Phase 2（サブシステム単位の蒸留）の地図として使う。分類は機械的な下敷きであり、
境界の判断は蒸留時に手順の中身を見て確定する。"""
import json
import re
import zipfile
from collections import Counter, OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SB3 = ROOT / "original" / "TACT-AIM-16.9-original.sb3"

# 上から順に最初に当たった分類を採用する
RULES = [
    ("メインループ", ("all %",)),
    ("クラウド・同期", ("cloud", "pick up", "static data", "find player", "add player", "ids", "create user id")),
    ("描画・テキスト", ("draw", "pen mode", "font", "stamp", "arrow bar")),
    ("チャット", ("chat",)),
    ("チーム・マッチ", ("team", "match", "lobby", "battle", "respawn", "mvp", "prepare")),
    ("レーティング", ("rate", "ranking")),
    ("戦闘・弾", ("bullet", "damage", "shot", "shoot", "reload", "weapon", "gun", "dummy", "laser")),
    ("スキル・バフ", ("skill", "buff", "charge")),
    ("インベントリ・アイテム", ("inventory", "item", "shop", "buy", "equip")),
    ("マップ・地形", ("map", "wall", "object", "level")),
    ("チュートリアル", ("tutorial",)),
    ("サウンド", ("sound",)),
    ("メニュー・入力", ("menu", "mouse", "click", "scroll", "csm", "button", "mobile")),
    ("移動・プレイヤー状態", ("movement", "motion", "move", "speed", "jump", "step", "player")),
    ("初期化・共通", ("set val", "reset", "check", "set ", "data", "search")),
]

# キーワードでは決まらない手順の明示分類（蒸留時に中身を見て見直す）
OVERRIDES = {
    "Create %s %s %s %s %s %s": "戦闘・弾",       # 弾/エンティティ生成系
    "Delete %s %s %s %s %s %s": "戦闘・弾",       # 同上（削除系）
    "CS val %s %s %s": "メニュー・入力",          # キャラステータス値の読み書き
    "Fix position %s %s %s %s %s": "描画・テキスト",  # 描画位置の補正
    "Hand position %s %s %s %s %s %s": "描画・テキスト",  # 手の描画位置
    "Get mission point %s %s": "ミッション",
    "Create guard %s": "戦闘・弾",               # ガード（NPC）生成
    "Result": "チーム・マッチ",
    "Wait %s": "チーム・マッチ",
    "Next": "チュートリアル",
    "Leave stoper %s %s %s %s": "チュートリアル",
    "Sp sear": "チュートリアル",
    "Creator's pet %s": "チュートリアル",
    "Defender_bu01 %s": "チュートリアル",
}

# ターゲット自体がサブシステムになっている場合のフォールバック
TARGET_FALLBACK = {
    "開発者ツール": "開発者ツール",
    "TEAMMODE": "チーム・マッチ",
    "Map": "マップ・地形",
    "Combat rating": "レーティング",
    "Tutorial/Others": "チュートリアル",
    "Title": "タイトル・ホーム",
    "April": "その他",
    "Idea": "その他",
}


def classify(proccode: str, target_name: str = "") -> str:
    if proccode in OVERRIDES:
        return OVERRIDES[proccode]
    low = proccode.lower()
    for name, keys in RULES:
        if any(k in low for k in keys):
            return name
    return TARGET_FALLBACK.get(target_name, "その他")


def main():
    with zipfile.ZipFile(SB3) as z:
        project = json.loads(z.read("project.json"))
    lines = []
    A = lines.append
    A("# サブシステム対応表（自動生成）")
    A("")
    A("`tools/subsystems.py` が原本 .sb3 から生成した、カスタムブロック（手順）の")
    A("サブシステム分類。Phase 2 の蒸留はこの単位で進め、各単位の完了条件は")
    A("`npm test` の決定論ダイジェストが変わらないこととする。")
    A("分類は名前キーワードによる機械的な下敷きで、境界は蒸留時に中身を見て確定する。")
    A("")
    total_counter = Counter()
    for target in project["targets"]:
        blocks = target.get("blocks", {})
        procs = []
        for b in blocks.values():
            if not isinstance(b, dict) or b.get("opcode") != "procedures_definition":
                continue
            proto = blocks[b["inputs"]["custom_block"][1]]
            mut = proto.get("mutation", {})
            proccode = mut.get("proccode", "")
            procs.append((proccode, mut.get("warp") == "true", classify(proccode, target["name"])))
        if not procs:
            continue
        scripts = sum(1 for b in blocks.values() if isinstance(b, dict) and b.get("topLevel"))
        A(f"## {target['name']}（手順 {len(procs)} 件 / スクリプト {scripts} 本）")
        A("")
        by_sub = OrderedDict()
        for proccode, warp, sub in procs:
            by_sub.setdefault(sub, []).append((proccode, warp))
            total_counter[sub] += 1
        for sub, items in by_sub.items():
            A(f"### {sub}（{len(items)} 件）")
            A("")
            for proccode, warp in sorted(items):
                A(f"- {proccode}" + (" （warp）" if warp else ""))
            A("")
    A("## 全体集計")
    A("")
    for sub, n in total_counter.most_common():
        A(f"- {sub}: {n} 件")
    A("")
    out = ROOT / "docs" / "SUBSYSTEMS.md"
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {out} ({sum(total_counter.values())} procedures)")


if __name__ == "__main__":
    main()
