# bak.sh <ad>: bitmis mp4 denetimi
cd "$(dirname "$0")/.."; f=oz/c/$1.mp4
ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,avg_frame_rate,nb_read_packets,duration -of csv=p=0 $f | tr '\n' ' '; du -m $f | cut -f1
ffmpeg -v error -i $f -f null - 2>&1 | head -3
ffmpeg -hide_banner -nostats -i $f -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):" | tr '\n' ' '; echo
ffmpeg -y -v error -skip_frame nokey -i $f -vf "scale=200:-1,tile=8x2" -frames:v 1 oz/f_$1.jpg
