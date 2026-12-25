cd "$(dirname "$0")/.."; for a in "$@"; do echo $a; done | xargs -P 3 -I{} python3 oz/yap.py {} video; echo TAMAM
