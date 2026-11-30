#!/usr/bin/env bash
# Encode a source clip into the hero loop files the site expects.
#   usage: scripts/encode-hero.sh path/to/source.mp4 [start_seconds] [length_seconds]
# Writes public/video/hero-1080.{webm,mp4}, hero-720.{webm,mp4} and hero-poster.jpg.
# The loop is made seamless with a 1s crossfade from the clip's end into its start.
set -euo pipefail
SRC="$1"; START="${2:-0}"; LEN="${3:-8}"; FADE="${FADE:-1}"
OUT="$(dirname "$0")/../public/video"; mkdir -p "$OUT"
TMP="$(mktemp -d)"

# 1. Trim, drop audio, 30 fps, and crossfade the tail into the head so it loops.
ffmpeg -y -v error -ss "$START" -t "$LEN" -i "$SRC" -an -filter_complex "
  [0:v]fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,split[a][b];
  [a]trim=start=$FADE,setpts=PTS-STARTPTS[body];
  [b]trim=end=$FADE,setpts=PTS-STARTPTS[head];
  [body][head]xfade=transition=fade:duration=$FADE:offset=$(echo "$LEN-2*$FADE" | bc)[v]" \
  -map "[v]" -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p "$TMP/loop.mp4"

# 2. Web encodes: 1080p for desktop, 720p for phones. No audio track.
for H in 1080 720; do
  W=$(( H * 16 / 9 ))
  ffmpeg -y -v error -i "$TMP/loop.mp4" -vf "scale=$W:$H" -c:v libvpx-vp9 -b:v 0 -crf $([ $H = 1080 ] && echo 36 || echo 38) \
    -row-mt 1 -deadline good -cpu-used 4 -pix_fmt yuv420p "$OUT/hero-$H.webm.tmp.webm" && mv "$OUT/hero-$H.webm.tmp.webm" "$OUT/hero-$H.webm"
  ffmpeg -y -v error -i "$TMP/loop.mp4" -vf "scale=$W:$H" -c:v libx264 -crf $([ $H = 1080 ] && echo 26 || echo 28) \
    -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart "$OUT/hero-$H.tmp.mp4" && mv "$OUT/hero-$H.tmp.mp4" "$OUT/hero-$H.mp4"
done

# 3. Poster = first frame, so there is no jump when the video starts.
ffmpeg -y -v error -i "$TMP/loop.mp4" -frames:v 1 -q:v 3 "$OUT/hero-poster.jpg"
rm -rf "$TMP"
ls -lh "$OUT"
