#!/bin/bash
# bash produce.sh <track.wav|mp3|mp4> : renders the words film in 4 parallel parts and adds the track
cd "$(dirname "$0")"; T=$(mktemp -d); N=846; mkdir -p ../../output
for i in 0 1 2 3; do node render.cjs seq $((N*i/4)) $((N*(i+1)/4)) $T/seg$i.mp4 & echo "file seg$i.mp4" >> $T/l.txt; done; wait
ffmpeg -v error -y -f concat -i $T/l.txt -i "$1" -map 0:v -map 1:a -af "afade=t=out:st=27.6:d=0.6" -t 28.2 -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart ../../output/mehfilistan_words.mp4; rm -r $T
