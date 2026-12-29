#!/bin/bash
# sheet.sh film outdir times1 times2 tile
mkdir -p $2/a $2/b; node render.cjs $1 still $3 $2/a & node render.cjs $1 still $4 $2/b & wait
i=0; for f in $2/a/*.jpg $2/b/*.jpg; do cp $f $(printf $2/z%02d.jpg $i); i=$((i+1)); done
ffmpeg -y -loglevel error -i $2/z%02d.jpg -vf "scale=${6:-405}:-1,tile=$5" -frames:v 1 $2/sheet.jpg
