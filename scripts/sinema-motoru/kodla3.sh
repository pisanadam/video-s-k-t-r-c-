#!/bin/bash
# kodla3.sh <film> <maxrate> : dikey film, altyazi goruntunun ustune
cd "$(dirname "$0")/$1"; ffmpeg -y -v error -framerate 24 -i k4/%05d.jpg -i ses.wav -vf "scale=out_color_matrix=bt709:out_range=tv,ass=alt.ass,format=yuv420p" -c:v libx264 -preset medium -crf 18 -maxrate $2 -bufsize 20M -profile:v high -level 5.1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -shortest son.mp4
