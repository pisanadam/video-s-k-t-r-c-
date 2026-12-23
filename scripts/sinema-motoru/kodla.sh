#!/bin/bash
# kodla.sh <film> <cikti.mp4> <maxrate>
cd "$(dirname "$0")/$1"; ffmpeg -y -v error -framerate 24 -i k4/%05d.jpg -i ses.wav -vf "scale=out_color_matrix=bt709:out_range=tv,pad=3840:2160:0:276:black,ass=alt.ass,format=yuv420p" -c:v libx264 -preset medium -crf 19 -maxrate $3 -bufsize 20M -profile:v high -level 5.1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$2"
