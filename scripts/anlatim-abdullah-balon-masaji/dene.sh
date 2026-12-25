#!/bin/bash
# dene.sh sutun zamanlar.. : derle, 3:4 yap, kare al
S=$(dirname $(dirname $(realpath $0))); cd $S; N=abdullah-balon-masaji; c=$1; shift
ort/yap.sh bm 1 || exit 1
KOK=/home/user/video-s-k-t-r-c- python3 $S/dik/dik3x4.py $N || exit 1
H=/home/user/video-s-k-t-r-c-/$N-3x4.html; grep -q "color = '#ff6b8a'" $H || exit 2; sed -i "s/color = '#ff6b8a'/color = '#ffe14a'/" $H
cd bm; ts=("$@"); for j in 0 1 2 3; do g=(); for ((i=j;i<${#ts[@]};i+=4)); do g+=(${ts[$i]}); done; [ ${#g[@]} -gt 0 ] && W=360 H=480 THREE_PATH=$S/node_modules/three/build/three.module.js HTMLF=$N-3x4.html OUT=l/a timeout 170 node stills.cjs ${g[@]} > l/e$j 2>&1 & done; wait; cat l/e? | sort | uniq -c | head; python3 grid.py l/a $c "$@"
