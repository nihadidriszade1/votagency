#!/bin/sh
# Qiymət panelini yığır (paket-alet/dist): bütün yollar nisbi olur ki, istənilən yerdə açılsın
set -e
cd "$(dirname "$0")/.."
npx vite build -c paket-alet/vite.config.ts --logLevel error
D=paket-alet/dist; mkdir -p $D/fonts $D/seher/r
cp public/fonts/archivo.woff2 public/fonts/vlogo.woff2 $D/fonts/
for f in p-xoruz p-dovsan p-beber p-at p-bayqus pisik tovuz ahtapot tulku it tutuqusu; do cp public/seher/r/$f.webp $D/seher/r/; done
sed -i '' 's#/fonts/#../fonts/#g' $D/assets/*.css; sed -i '' 's#/seher/r/#seher/r/#g' $D/assets/*.js
