@echo off
chcp 65001 >nul
echo ====================================
echo Vercel 배포 준비 스크립트
echo ====================================
echo.

echo [1단계] Git 저장소 초기화 중...
git init
echo.

echo [2단계] 모든 파일 추가 중...
git add .
echo.

echo [3단계] 첫 번째 커밋 생성 중...
git commit -m "첫 번째 커밋"
echo.

echo ====================================
echo 준비 완료!
echo ====================================
echo.
echo 다음 단계:
echo 1. GitHub에서 저장소를 만드세요
echo 2. 아래 명령어를 실행하세요 (YOUR_USERNAME을 본인 사용자명으로 변경):
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/저장소명.git
echo    git branch -M main
echo    git push -u origin main
echo.
pause

