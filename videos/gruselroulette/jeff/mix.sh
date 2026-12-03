#!/bin/sh
# Stimme (ab 2,2 s, der Name läuft im Intro) vorne; Effekte per Sidechain darunter; Drone leise; Hits; -14 LUFS
D=113.5
ffmpeg -v error -y -i audio/voice3.wav -i audio/fx.wav -i audio/bed.wav -i audio/hits.wav -filter_complex "
[0]aresample=48000,atrim=start=2.2,asetpts=PTS-STARTPTS,adelay=400,apad=whole_dur=$D,asplit=2[v][sc];
[1]volume=0.32[fx];[fx][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=300[fxd];
[2]volume=1.0[bed];[3]volume=0.6[h];
[v][fxd][bed][h]amix=inputs=4:normalize=0,atrim=0:$D[out]" -map "[out]" -ac 2 -c:a pcm_s16le audio/story_mix.wav
J=$(ffmpeg -hide_banner -i audio/story_mix.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g(){ echo "$J" | grep "\"$1\"" | grep -o '[-0-9.]*'; }
ffmpeg -v error -y -i audio/story_mix.wav -af loudnorm=I=-14:TP=-1:LRA=20:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):linear=true,aresample=48000 audio/story_final.wav
