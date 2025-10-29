@echo off
chcp 65001 >nul
cls

echo ========================================
echo    ПОЛНАЯ ОЧИСТКА ВСЕХ КЕШЕЙ
echo ========================================
echo.

cd /d "%~dp0"

echo ✅ Шаг 1: Останавливаю Metro Bundler...
taskkill /F /IM node.exe 2>nul

echo.
echo ✅ Шаг 2: Удаляю node_modules...
rmdir /s /q node_modules 2>nul

echo.
echo ✅ Шаг 3: Удаляю .expo...
rmdir /s /q .expo 2>nul

echo.
echo ✅ Шаг 4: Удаляю package-lock.json...
del /f /q package-lock.json 2>nul

echo.
echo ✅ Шаг 5: Очищаю npm кеш...
call npm cache clean --force

echo.
echo ✅ Шаг 6: Очищаю Watchman (если установлен)...
call watchman watch-del-all 2>nul

echo.
echo ✅ Шаг 7: Устанавливаю зависимости заново...
call npm install

echo.
echo ✅ Шаг 8: Запускаю Expo с полной очисткой...
call npx expo start -c

pause

