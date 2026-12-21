#!/bin/bash
# bitir.sh klasör "commit mesajı" : render + ses + commit + push
S=$(dirname $(dirname $(realpath $0))); d=$S/$1; R=/home/user/video-s-k-t-r-c-; N=$(python3 -c "import json;print(json.load(open('$d/conf.json'))['name'])")
cd $R; D=$(grep -o "CARD === null ? [0-9.]*" $N.html | head -1 | awk '{print $5}'); FR=$(python3 -c "print(round($D*30))"); K=${K:-4}; export THREE_PATH=$S/node_modules/three/build/three.module.js HTML=$N.html
for ((j=0;j<K;j++)); do F0=$((FR*j/K)) F1=$((FR*(j+1)/K)) WAV=$([ $j = 0 ] && echo $d/ses.wav) node $S/ort/parca.cjs $d/p$j.mp4 > $d/r$j.log 2>&1 & done; wait; grep -h hata $d/r?.log | head -2
rm -f $d/pl.txt; for ((j=0;j<K;j++)); do echo "file '$d/p$j.mp4'" >> $d/pl.txt; done; ffmpeg -y -v error -f concat -safe 0 -i $d/pl.txt -i $d/ses.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest $d/ham.mp4
cd $d && python3 mix.py $R/$N.mp4 ham.mp4 anlatim.wav 2>&1 | tail -c 300
ffprobe -v error -show_entries format=duration -of csv=p=0 $R/$N.mp4; ffmpeg -i $R/$N.mp4 -af volumedetect -f null - 2>&1 | grep mean_
ls -la $R/$N.mp4 | awk '{print $5}'
