#!/bin/bash
# bash queue.sh <file to wait for> <film>...   renders films one after another, plus lighter *_share copies of main films
cd "$(dirname "$0")"; W=$1; shift; [ "$W" = - ] || until [ -e "$W" ]; do sleep 10; done
for f in "$@"; do case $f in main*) n=3354; m=full;; *) n=1072; m=reel;; esac
bash produce.sh $f $n ../music/mehfilistan_theme_$m.mp3 || { echo "FAILED $f"; continue; }
case $f in main*) (cd ../output; ffmpeg -y -loglevel error -i ${f}_temp_music.mp4 -c:v libx264 -preset medium -crf 21 -c:a copy -movflags +faststart ${f}_temp_music_share.mp4; ffmpeg -y -loglevel error -i ${f}_temp_music_share.mp4 -c:v copy -an -movflags +faststart ${f}_no_music_share.mp4);; esac
echo "DONE $f"; done
