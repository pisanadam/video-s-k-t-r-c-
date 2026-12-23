#!/bin/bash
# ciz.sh <film> <genislik> <islem> : k/ klasorune kareler, kaldigi yerden devam eder
cd "$(dirname "$0")"; F=$1; mkdir -p $F/k; for d in 1 2 3; do for p in $(seq 0 $(($3-1))); do node film.cjs $2 $F/k $p $3 $F/b.html > $F/r$p.log 2>&1 & done; wait; done; cat $F/r*.log; ls $F/k/*.jpg | wc -l
