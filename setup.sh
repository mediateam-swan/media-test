#!/bin/bash
# 8체질의학회 영상 템플릿 — 첫 설치 스크립트

echo "=================================="
echo "  8체질의학회 영상 템플릿 설치 중..."
echo "=================================="

# Node.js 확인
if ! command -v node &>/dev/null; then
  echo "❌ Node.js가 설치되어 있지 않습니다."
  echo "   https://nodejs.org 에서 설치 후 다시 실행해 주세요."
  exit 1
fi

# npm install
echo "📦 패키지 설치 중..."
npm install

echo ""
echo "✅ 설치 완료!"
echo ""
echo "다음 단계:"
echo "  1. 나레이션 MP3를 이 폴더에 넣고:"
echo "     ./convert.sh 파일명.mp3"
echo ""
echo "  2. 대본에 맞게 config/episode.config.ts 수정"
echo ""
echo "  3. 미리보기:"
echo "     npm start"
echo ""
echo "  4. 최종 렌더링:"
echo "     npm run render"
echo ""
echo "자세한 내용은 사용방법.md 참고"
