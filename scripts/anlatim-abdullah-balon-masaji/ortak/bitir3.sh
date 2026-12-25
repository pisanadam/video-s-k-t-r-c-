#!/bin/bash
# bitir3.sh klasor : <ad>-3x4.html -> 1080x1440 mp4 (cizim + ses + anlatim)
S=$(dirname $(dirname $(realpath $0))); d=$S/$1; R=/home/user/video-s-k-t-r-c-; N=$(python3 -c "import json;print(json.load(open('$d/conf.json'))['name'])")-3x4
cd $R; D=$(grep -o "CARD === null ? [0-9.]*" $N.html | head -1 | awk '{print $5}'); FR=$(python3 -c "print(round($D*30))"); K=${K:-4}; export VW=1080 VH=1440 THREE_PATH=$S/node_modules/three/build/three.module.js HTML=$N.html
for ((j=0;j<K;j++)); do F0=$((FR*j/K)) F1=$((FR*(j+1)/K)) WAV=$([ $j = 0 ] && echo $d/ses.wav) node $S/dik/parca.cjs $d/p$j.mp4 > $d/r$j.log 2>&1 & done; wait; grep -h hata $d/r?.log | head -2
rm -f $d/pl.txt; for ((j=0;j<K;j++)); do echo "file '$d/p$j.mp4'" >> $d/pl.txt; done; ffmpeg -y -v error -f concat -safe 0 -i $d/pl.txt -i $d/ses.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest $d/ham.mp4
cd $d && python3 mix.py $R/$N.mp4 ham.mp4 anlatim.wav 2>&1 | tail -c 300
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv=p=0 $R/$N.mp4; ffmpeg -hide_banner -i $R/$N.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|Peak:"; ls -la $R/$N.mp4 | awk '{print $5}'
