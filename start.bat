@echo off
chcp 65001 >nul
echo ========================================
echo   Dentist Project - Baslatiliyor...
echo ========================================
echo.

REM Script'in bulunduğu dizini al ve tırnak içine al
set "ROOT_DIR=%~dp0"
set "ROOT_DIR=%ROOT_DIR:~0,-1%"

REM 1. Arayüz klasöründe npm run dev
echo [1/3] Arayuz (Next.js) baslatiliyor...
start "Arayuz (Next.js)" cmd /k "cd /d "%ROOT_DIR%\arayüz" && npm run dev"

REM Kısa bir bekleme
timeout /t 2 /nobreak >nul

REM 2. Sunucu klasöründe npm run dev
echo [2/3] Backend sunucusu baslatiliyor...
start "Backend Server" cmd /k "cd /d "%ROOT_DIR%\sunucu" && npm run dev"

REM Next.js'in başlamasını bekle (localhost:3000 hazır olana kadar)
echo [3/3] Next.js hazir olmayi bekliyor...
timeout /t 10 /nobreak >nul
echo Electron baslatiliyor...

REM 3. Electron klasöründe npm start
start "Electron App" cmd /k "cd /d "%ROOT_DIR%\arayüz\electron" && npm start"

echo.
echo ========================================
echo   Tum servisler baslatildi!
echo ========================================
echo.
echo Backend:    http://localhost:4000
echo Frontend:   http://localhost:3000
echo.
echo Electron uygulamasi otomatik olarak acilacaktir.
echo.
echo Servisleri durdurmak icin terminal pencerelerini kapatin.
echo.
pause
