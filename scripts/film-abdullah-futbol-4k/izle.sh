#!/bin/bash
# izle.sh <genislik> <sutun> zamanlar...
cd "$(dirname "$0")"; w=$1; c=$2; shift 2; python3 -c "
a=open('a.html').read(); open('b.html','w').write(a.replace('//SAHNELER',open('sahne.js').read()))"
rm -f k/*.jpg; i=0; for p in 0 1 2; do l=(); j=0; for t in "$@"; do [ $((j%3)) = $p ] && l+=($t); j=$((j+1)); done; [ ${#l[@]} -gt 0 ] && timeout 170 node kare.cjs $w k/ ${l[@]} > k$p.log 2>&1 & done; wait; grep -hE "HATA|LOG|ERR" k?.log | sort -u | head
a=(); for t in "$@"; do a+=(k/$t.jpg); done
python3 - $c "${a[@]}" <<'P'
import sys; from PIL import Image
c=int(sys.argv[1]); im=[Image.open(f) for f in sys.argv[2:]]; w,h=im[0].size; r=-(-len(im)//c); o=Image.new('RGB',(w*c,h*r))
for i,m in enumerate(im): o.paste(m,(i%c*w,i//c*h))
o.save('izle.jpg',quality=92)
P
