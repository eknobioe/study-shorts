#!/bin/bash
# できた動画を上げる前の自動検査。1つでもだめなら失敗にして、その動画は上げない（ほかの3本はそのまま出る）
#   使い方: bash .github/scripts/check_film.sh 動画.mp4
set -uo pipefail
f="$1"; bad=0; ng() { echo "だめ：$1"; bad=1; }
size=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of default=nw=1:nk=1 "$f" | head -2 | paste -sd x)   # csv の形は ffprobe の版で末尾に区切りが付くので使わない
sec=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); sec=${sec%.*}
log=$(ffmpeg -hide_banner -nostats -i "$f" -vf "scale=270:-2,freezedetect=n=-60dB:d=2,blackdetect=d=0.5" -af ebur128 -f null - 2>&1)
vol=$(grep -E '^ +I: ' <<<"$log" | tail -1 | grep -oE -- '-?[0-9]+(\.[0-9]+)?' | head -1)
stop=$(grep -c freeze_start <<<"$log"); black=$(grep -c black_start <<<"$log")
echo "検査：$f 大きさ $size／長さ ${sec}秒／音量 ${vol} LUFS／絵が2秒止まった所 $stop／真っ暗 $black"
[ "$size" = 1080x1920 ] || ng "大きさが 1080x1920 でない"
{ [ "${sec:-0}" -ge 15 ] && [ "$sec" -le 90 ]; } || ng "長さが 15〜90秒でない"
awk -v v="${vol:--99}" 'BEGIN{exit !(v>=-18 && v<=-11)}' || ng "音量が -18〜-11 LUFS でない（音が入っていないかもしれない）"
[ "$stop" = 0 ] || ng "絵が止まっている"
[ "$black" = 0 ] || ng "真っ暗な所がある"
[ $bad = 0 ] && echo "合格"; exit $bad
