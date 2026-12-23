# bak.sh <cikti> <sutun> <zamanlar>
o=$1; c=$2; shift 2; rm -f l/*; mkdir -p l; for j in 0 1 2 3; do l=(); i=0; for t in "$@"; do [ $((i%4)) = $j ] && l+=($t); i=$((i+1)); done; [ ${#l[@]} -gt 0 ] && timeout 150 node kare.cjs ${l[@]} & done | sort | uniq -c; wait; a=(); for t in "$@"; do a+=(l/$t.jpg); done; montage "${a[@]}" -tile ${c}x -geometry 230x+2+2 $o
