#!/bin/bash
cd "$(dirname "$0")"; for d in 1 2 3; do for p in 0 1 2; do node film.cjs 3840 k4 $p 3 & done; wait; done; echo tamam $(ls k4/*.jpg | wc -l)
