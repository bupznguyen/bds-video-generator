@echo off
title BDS Video Generator - Quick Render
cd /d "%~dp0"
echo ========================================================
echo   BDS VIDEO GENERATOR - BAT DAU RENDER VIDEO
echo ========================================================
python generate_bds_video.py --output "bds_rendered_final.mp4"
echo.
echo Video da duoc xuat ra file: bds_rendered_final.mp4
pause
