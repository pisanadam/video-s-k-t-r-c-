#!/bin/bash
# yap.sh klasör sütun zamanlar... : derle + kare al
S=$(dirname $(dirname $(realpath $0))); d=$S/$1; c=$2; shift 2; cd $d
python3 ../ort/oto.py $(basename $d) > zaman.txt 2>&1 || { tail -5 zaman.txt; exit 1; }
sed -i 's/camera.up.set(0, 1, 0)/camera.up.set(Math.sin(roll), Math.cos(roll), 0)/; s/^  setHTML(el.stamp, stA ? stA\[1\] : .*$/&\n  if (stA) { el.stamp.style.fontSize = Math.min(9, 112 \/ ([...stA[1]].length + 1)) + "cqw"; el.stamp.style.top = "17%"; }/' tail.js
{ cat p1.js p2.js ../ort/ortA.js a.js; cat reset.js; sed -n '1,/^  const sc = /p' ../ok/p3b.js | sed '$d'; grep "const walkTo" ../ok/p3b.js; cat ../ort/ortB0.js b.js ../ort/ortC.js tail.js; } > body.js
{ head -9 ../bu/audio.js; sed "s/ASH1/$(python3 -c "import re;print(re.search(r'ASH=([\d.]+)',open('caps.js').read()).group(1))")/g" ses.js; echo '}'; } > audio.js
python3 build.py || exit 1
N=$(python3 -c "import json;print(json.load(open('conf.json'))['name'])")
if [ $# -gt 0 ]; then ts=("$@"); n=${#ts[@]}; k=4; for ((j=0;j<k;j++)); do g=(); for ((i=j;i<n;i+=k)); do g+=(${ts[$i]}); done; [ ${#g[@]} -gt 0 ] && THREE_PATH=$S/node_modules/three/build/three.module.js HTMLF=$N.html OUT=l/a timeout 100 node stills.cjs ${g[@]} > l/e$j 2>&1 & done; wait; cat l/e? | grep -i err | sort | uniq -c | head -4; python3 grid.py l/a $c "$@"; fi
exit 0
