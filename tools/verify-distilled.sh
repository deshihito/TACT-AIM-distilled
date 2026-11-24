#!/bin/bash
# Stage D の行動検証: 蒸留 TS から逆変換した .sb3 を順変換し直し、
# 蒸留フックを外した状態で起動ダイジェストが不変であることを確認する。
# (蒸留 TS の編集 -> sb3 -> Scratch で動かす、という往復の等価性担保)
set -e
cd "$(dirname "$0")/.."
SRC=$(pwd)
WORK=/tmp/verify_distilled
OUT=/tmp/distilled_rt.sb3

node tools/detranspile.mjs --build-distilled "$OUT"
rm -rf "$WORK"
mkdir -p "$WORK"
cp -a --reflink=auto . "$WORK/"
cd "$WORK"
rm -rf node_modules
ln -s "$SRC/node_modules" node_modules
cp "$OUT" original/TACT-AIM-16.9-original.sb3
rm -rf src/distilled
python3 tools/transpile.py > /dev/null
npm run build > /dev/null
node tests/boot.test.mjs
