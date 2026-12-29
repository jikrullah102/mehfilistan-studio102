#!/bin/bash
# produce.sh film frames music.mp3 procs : render frames in parallel (resumable) and encode
cd "$(dirname "$0")"; F=../render/$1; O=../output; mkdir -p $F $O; N=$2; J=${4:-4}
for i in $(seq 0 $((J-1))); do node render.cjs $1 seq $((N*i/J)) $((N*(i+1)/J)) $F & done; wait
[ $(ls $F | wc -l) -eq $N ] || { echo "MISSING FRAMES $(ls $F | wc -l)/$N"; exit 1; }
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.jpg -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv" -c:v libx264 -preset medium -crf 17 -movflags +faststart $O/$1_no_music.mp4
ffmpeg -y -loglevel error -i $O/$1_no_music.mp4 -i $3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $O/$1_temp_music.mp4
ls -la $O; ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv $O/$1_temp_music.mp4
