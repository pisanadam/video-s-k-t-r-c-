#!/bin/bash
# izle.sh <film> <genislik> <sutun> zamanlar...
cd "$(dirname "$0")"; F=$1; w=$2; c=$3; shift 3; python3 kur.py $F || exit 1; mkdir -p $F/k; rm -f $F/k/*.jpg
for p in 0 1 2; do l=(); j=0; for t in "$@"; do [ $((j%3)) = $p ] && l+=($t); j=$((j+1)); done; [ ${#l[@]} -gt 0 ] && HT=$PWD/$F/b.html timeout 170 node kare.cjs $w $F/k/ ${l[@]} > $F/k$p.log 2>&1 & done; wait; grep -hE "HATA|LOG|ERR" $F/k?.log | sort -u | cut -c1-1500 | head -8
a=(); for t in "$@"; do a+=($F/k/$t.jpg); done
python3 - $c $F "${a[@]}" <<'P'
import sys; from PIL import Image
c=int(sys.argv[1]); im=[Image.open(f) for f in sys.argv[3:]]; w,h=im[0].size; r=-(-len(im)//c); o=Image.new('RGB',(w*c,h*r))
for i,m in enumerate(im): o.paste(m,(i%c*w,i//c*h))
o.save(sys.argv[2]+'/izle.jpg',quality=92)
P
