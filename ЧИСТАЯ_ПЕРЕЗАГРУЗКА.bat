@echo off
chcp 65001 >nul
cls

echo ========================================
echo    ПОЛНАЯ ПЕРЕЗАГРУЗКА
echo ========================================
echo.

cd /d "%~dp0"

echo ✅ Удаляю node_modules...
rmdir /s /q node_modules 2>nul

echo.
echo ✅ Удаляю .expo...
rmdir /s /q .expo 2>nul

echo.
echo ✅ Устанавливаю зависимости...
call npm install

echo.
echo ✅ Запускаю с очисткой кеша...
call npm start -- --clear

pause

