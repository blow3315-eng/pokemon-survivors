@echo off
chcp 65001 >nul
rem Classroom server: the game built and served on this PC, for the class's devices on the same Wi-Fi.
cd /d "%~dp0"
echo.
echo [1/3] 최신 버전 받는 중...
git pull
echo.
echo [2/3] 게임 만드는 중 (몇 분 걸려요)...
call npm install --no-audit --no-fund
set NODE_OPTIONS=--max-old-space-size=6144
call npx vite build
if errorlevel 1 (
  echo.
  echo 게임 만들기에 실패했어요. 이 창을 캡처해서 보내 주세요.
  pause
  exit /b 1
)
echo.
echo [3/3] 수업 서버 시작!
echo ------------------------------------------------------------
echo  아래 "Network:" 줄의 주소를 학생 크롬북에서 여세요.
echo  수업이 끝날 때까지 이 창을 닫지 마세요.
echo ------------------------------------------------------------
call npx vite preview --host --port 4173 --strictPort
pause
