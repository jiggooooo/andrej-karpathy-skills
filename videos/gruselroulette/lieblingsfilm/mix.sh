#!/bin/sh
# Stimme vorne; Effekte per Sidechain darunter; Drone leise; Hits; -14 LUFS
ffmpeg -v error -y -i audio/voice4.wav -i audio/fx.wav -i audio/bed.wav -i audio/hits.wav -i audio/scream_track.wav -filter_complex "
[0]aresample=48000,adelay=400,apad=whole_dur=107.45,volume=1.0,asplit=2[v][sc];
[1]volume=0.32[fx];[fx][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=300[fxd];
[2]volume=1.0[bed];[3]volume=0.6[h];[4]volume=0.55,lowpass=f=5000[scr];
[v][fxd][bed][h][scr]amix=inputs=5:normalize=0,atrim=0:107.45[out]" -map "[out]" -ac 2 -c:a pcm_s16le audio/story_mix.wav
# zweiter Durchgang: linear auf -14 LUFS
J=$(ffmpeg -hide_banner -i audio/story_mix.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g(){ echo "$J" | grep "\"$1\"" | grep -o '[-0-9.]*'; }
ffmpeg -v error -y -i audio/story_mix.wav -af loudnorm=I=-14:TP=-1:LRA=20:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):linear=true,aresample=48000 audio/story_final.wav
