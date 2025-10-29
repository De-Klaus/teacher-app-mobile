@echo off
chcp 65001 >nul
cls

echo ========================================
echo    УСТАНОВКА ВСЕХ БИБЛИОТЕК
echo ========================================
echo.

cd /d "%~dp0"
cd TeacherApp

echo ✅ Удаляю старые модули...
rmdir /s /q node_modules 2>nul

echo.
echo ✅ Устанавливаю все зависимости...
call npm install

echo.
echo ✅ Очищаю кеш Expo...
call npm start -- --clear

pause

