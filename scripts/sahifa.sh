#!/bin/sh
# Foydalanish: sh scripts/sahifa.sh <slug>  — sohalar/<slug>/data.js uchun index.html yaratadi
s="$1"
mkdir -p "sohalar/$s"
sed "s/__SLUG__/$s/g" scripts/shablon.html > "sohalar/$s/index.html"
