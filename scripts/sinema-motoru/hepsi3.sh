#!/bin/bash
# hepsi3.sh <film>... : 3:4 dikey 1620x2160 kareler, sonra mp4 (cikti: <film>/son.mp4)
cd "$(dirname "$0")"; for F in "$@"; do python3 kur.py $F; for d in 1 2 3; do for p in 0 1 2; do node film.cjs 1620 $F/k4 $p 3 $F/b.html & done; wait; done; ./kodla3.sh $F ${MB:-14M} && echo tamam $F $(ls $F/k4/*.jpg | wc -l) $(du -m $F/son.mp4); done
