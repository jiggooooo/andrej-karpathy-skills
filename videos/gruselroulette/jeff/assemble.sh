#!/bin/sh
# Intro (unverändert, mit Ton) + Story -> Endvideo + Handy-Version (<40 MB)
ffmpeg -v error -y -i intro.mp4 -i video_noaudio.mp4 -i audio/story_final.wav -filter_complex "
[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];
[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[2:a]aresample=48000,aformat=channel_layouts=stereo[a1];
[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart Gruselroulette_Jeff_Schlafsaal4.mp4
ffmpeg -v error -y -i Gruselroulette_Jeff_Schlafsaal4.mp4 -c:v libx264 -preset medium -b:v 2500k -maxrate 3200k -bufsize 6000k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart Gruselroulette_Jeff_Schlafsaal4_Handy.mp4
