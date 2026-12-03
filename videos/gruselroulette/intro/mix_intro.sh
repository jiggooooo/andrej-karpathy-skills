#!/bin/bash
# Mischt Markensound + Stimme (Frage fuer alle Folgen gleich, Name pro Episode) -> sound/intro_mix.wav
set -e; cd "$(dirname "$0")"
M=$(python3 -c "import json;print(json.load(open('${EP:-episode.json}'))['monster'])")
LINE=$(python3 -c "import json;print(json.load(open('timing.json'))['line'])"); NAME=$(python3 -c "import json;print(json.load(open('${EP:-episode.json}')).get('name_at') or json.load(open('timing.json'))['name'])"); DUR=$(python3 -c "import json;print(json.load(open('timing.json'))['intro'])")
ffmpeg -v error -y -i sound/intro_sfx.wav -i voice/line.wav -i voice/name_$M.wav -filter_complex "\
[1]adelay=$(python3 -c "print(int($LINE*1000))")|$(python3 -c "print(int($LINE*1000))")[l];[2]volume=1.5,adelay=$(python3 -c "print(int($NAME*1000))")|$(python3 -c "print(int($NAME*1000))")[n];\
[l][n]amix=inputs=2:normalize=0,aresample=48000,pan=stereo|c0=c0|c1=c0,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.35,apad,asplit=2[v][sc];\
[0][sc]sidechaincompress=threshold=0.03:ratio=5:attack=3:release=150[fx];\
[v][fx]amix=inputs=2:normalize=0:duration=first,atrim=0:$DUR" -t $DUR sound/premix.wav
G=$(ffmpeg -hide_banner -i sound/premix.wav -af loudnorm=print_format=json -f null - 2>&1 | python3 -c "import sys,json;s=sys.stdin.read();d=json.loads(s[s.rindex('{'):]);print(-14-float(d['input_i']))")
ffmpeg -v error -y -i sound/premix.wav -af "volume=${G}dB,alimiter=limit=0.89:attack=1:release=50:level=false" -ar 48000 sound/intro_mix.wav
echo "Gain $G dB"
