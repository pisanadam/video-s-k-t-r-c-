#!/bin/bash
# yayin.sh klasör : betikleri kopyala + commit + push
S=$(dirname $(dirname $(realpath $0))); d=$S/$1; R=/home/user/video-s-k-t-r-c-; N=$(python3 -c "import json;print(json.load(open('$d/conf.json'))['name'])"); T=$(python3 -c "import json;print(json.load(open('$d/conf.json'))['title'])")
cd $R; o=scripts/anlatim-$N; mkdir -p $o/ortak assets/anlatim
ffmpeg -y -v error -i $d/anlatim.wav -b:a 128k assets/anlatim/$N-anlatim.mp3
for f in build stretch mk caps mix sfx; do cp $d/$f.py $o/; done; cp $d/{a.js,b.js,ses.js,audio.js,conf.json,tr.json} $o/; cp $S/ort/*.{js,sh,py,cjs} $o/ortak/; cp scripts/anlatim-abdullah-minecraft-oynadi/SESLER.md $o/
git add $N.html $N.mp4 assets/anlatim/$N-anlatim.mp3 $o
git commit -q -m "Yeni video: $T" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_019rYEdquxe9jqWAjo4FeEGo"
for i in 1 2 3 4; do git push -q -u origin claude/3d-animasyon-olustur-sztvjs && break; sleep $((2**i)); done; git status -sb | head -3
