@echo off
chcp 65001 >nul
echo ===================================================
echo   BDS VIDEO GENERATOR AI - KHOI DONG HE THONG
echo ===================================================
echo.
echo [1] Kiem tra Node.js va Python...
node -v
python --version
ffmpeg -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [CANH BAO] FFmpeg chua duoc cai dat hoac chua them vao PATH!
) else (
    echo [OK] FFmpeg san sang.
)
echo.
echo [2] Menu chuc nang:
echo     1. Chay toan bo quy trinh tu dong tao video (Pipeline)
echo     2. Mo Remotion Studio xem truoc truc tiep tren Web (npm start)
echo     3. Xuat video MP4 (npx remotion render)
echo.
set /p choice="Chon chuc nang (1, 2, hoac 3): "

if "%choice%"=="1" (
    echo.
    echo Dang khoi chay Pipeline tu dong...
    python scripts/pipeline.py
    pause
) else if "%choice%"=="2" (
    echo.
    echo Dang mo Remotion Studio tai http://localhost:3000...
    npm start
) else if "%choice%"=="3" (
    echo.
    echo Dang render video...
    npx remotion render EcoPalaceVideo ecopalace_daklak_v2.mp4 --overwrite
    pause
) else (
    echo Lua chon khong hop le.
    pause
)
