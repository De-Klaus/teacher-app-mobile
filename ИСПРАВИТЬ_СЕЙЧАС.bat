@echo off
chcp 65001 >nul
cls

echo ========================================
echo    ИСПРАВЛЕНИЕ БИБЛИОТЕК
echo ========================================
echo.

cd /d "%~dp0"

echo ✅ Шаг 1: Удаляю проблемные библиотеки...
call npm uninstall react-native-gesture-handler react-native-reanimated

echo.
echo ✅ Шаг 2: Удаляю node_modules и кеш...
rmdir /s /q node_modules 2>nul
rmdir /s /q .expo 2>nul

echo.
echo ✅ Шаг 3: Переустанавливаю зависимости...
call npm install

echo.
echo ✅ Шаг 4: Запускаю приложение...
call npm start

pause

