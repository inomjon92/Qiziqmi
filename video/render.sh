#!/bin/sh
# Ishlatish: sh video/render.sh <slug>   (masalan: smartfon)
# Natija: videolar/<slug>.mp4 va videolar/<slug>.jpg (poster)
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm i --silent
B=$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)
OPT=""; [ -n "$B" ] && OPT="--browser-executable=$B"
mkdir -p ../videolar
npx remotion render src/index.ts "$1" "../videolar/$1.mp4" --codec=h264 --crf=26 $OPT
npx remotion still src/index.ts "$1" "../videolar/$1.jpg" --frame=100 --image-format=jpeg --scale=0.5 $OPT
