#!/bin/bash
# MP3 → WAV 변환 (Remotion/Chromium 호환)
# 사용법: ./convert.sh 나레이션.mp3
if [ -z "$1" ]; then
  echo "사용법: ./convert.sh 파일명.mp3"
  exit 1
fi
afconvert "$1" public/narration.wav -f WAVE -d LEI16@44100
echo "완료: public/narration.wav 생성됨"
