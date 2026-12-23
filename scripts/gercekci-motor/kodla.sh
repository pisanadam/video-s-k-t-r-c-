#!/bin/bash
# kodla.sh <film> <video bit hizi, ornek 4050k> : 1620x2160, altyazili, iki gecisli mp4 -> <film>/son.mp4
cd "$(dirname "$0")/$1"; V="scale=1620:2160:flags=lanczos:out_color_matrix=bt709:out_range=tv,hqdn3d=1.2:1:2:2,ass=alt.ass,format=yuv420p"; C="-c:v libx264 -preset medium -b:v $2 -maxrate 14M -bufsize 24M -profile:v high -level 5.1 -g 72 -colorspace bt709 -color_primaries bt709 -color_trc bt709"
ffmpeg -y -v error -framerate 24 -i k/%05d.jpg -vf "$V" $C -pass 1 -an -f mp4 /dev/null && ffmpeg -y -v error -framerate 24 -i k/%05d.jpg -i ses.wav -vf "$V" $C -pass 2 -af volume=-1.5dB -c:a aac -b:a 192k -movflags +faststart -shortest son.mp4 && ls -la son.mp4
