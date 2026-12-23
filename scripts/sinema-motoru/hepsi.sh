#!/bin/bash
# hepsi.sh <film>... : 4K kareler, kaldigi yerden devam eder
cd "$(dirname "$0")"; for F in "$@"; do for d in 1 2 3; do for p in 0 1 2; do node film.cjs 3840 $F/k4 $p 3 $F/b.html & done; wait; done; echo tamam $F $(ls $F/k4/*.jpg | wc -l); done
