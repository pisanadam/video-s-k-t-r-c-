#!/bin/bash
# ciz.sh : 1080x1440 4 parca + ses
cd "$(dirname "$0")"; N=abdullah-fabrikaspor-fenerbahce; FR=5292; export VW=1080 VH=1440 HTML=$N.html THREE_PATH=$PWD/../node_modules/three/build/three.module.js; rm -f p?.mp4
for j in 0 1 2 3; do F0=$((FR*j/4)) F1=$((FR*(j+1)/4)) node ../dik/parca.cjs $PWD/p$j.mp4 > r$j.log 2>&1 & done; wait; grep -h hata r?.log | sort | uniq -c
printf "file 'p%s.mp4'\n" 0 1 2 3 > pl.txt; ffmpeg -y -v error -f concat -safe 0 -i pl.txt -i son.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart son.mp4; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 son.mp4; ls -la son.mp4
