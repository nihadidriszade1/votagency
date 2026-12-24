#!/bin/sh
# Qiymət panelini yığır (paket-alet/dist): bütün yollar nisbi olur ki, istənilən yerdə açılsın
set -e
cd "$(dirname "$0")/.."
npx vite build -c paket-alet/vite.config.ts --logLevel error
D=paket-alet/dist; mkdir -p $D/fonts $D/seher
cp public/fonts/archivo.woff2 public/fonts/vlogo.woff2 $D/fonts/
cp -R public/seher/g $D/seher/
sed -i '' 's#/fonts/#../fonts/#g' $D/assets/*.css; sed -i '' 's#/seher/g/#seher/g/#g' $D/assets/*.js
