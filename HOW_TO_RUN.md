# 🚀 Как запустить проект

## Вариант 1: Из Run and Debug (рекомендуется)

### Шаги:

1. **Откройте папку** `TeacherApp` в VS Code/Cursor
   - File → Open Folder → выберите папку `TeacherApp`

2. **Перейдите в Run and Debug**
   - Нажмите `Ctrl+Shift+D` (Windows)
   - Или нажмите на иконку "Run and Debug" слева

3. **Выберите конфигурацию** из выпадающего списка:
   - 🚀 **Запустить Expo** - основной способ (выбирайте этот!)
   - 📱 Expo: Запустить на iOS
   - 🤖 Expo: Запустить на Android
   - 🌐 Expo: Запустить в браузере
   - 🧹 Очистить кэш и запустить

4. **Нажмите F5** или кнопку "▶ Start Debugging"

5. **Откроется терминал** с Expo Dev Server

6. **Отсканируйте QR-код** в Expo Go на вашем iPhone

---

## Вариант 2: Из терминала

```bash
# Убедитесь, что вы в папке TeacherApp
cd TeacherApp

# Запустите проект
npm start
```

---

## 📱 Важно!

### Если видите ошибку "Missing script: start":

Вы находитесь не в папке `TeacherApp`. Нужно перейти в неё:

```bash
cd "C:\Users\user\Desktop\Project\001_TeacherApp\Teacher App\TeacherApp"
npm start
```

### В Run and Debug уже настроено правильно!

Конфигурация автоматически перейдет в папку `TeacherApp`, так что вы можете запускать откуда угодно.

---

## 🎯 Рекомендуемый процесс:

1. **Откройте именно папку TeacherApp в VS Code**
   ```
   File → Open Folder → TeacherApp
   ```

2. **Run and Debug (Ctrl+Shift+D)**

3. **Выберите "🚀 Запустить Expo"**

4. **Нажмите F5**

5. **Готово!** QR-код появится в терминале

---

## 🔧 Установка расширений (опционально)

VS Code предложит установить рекомендуемые расширения:
- **React Native Tools** - для отладки React Native
- **Prettier** - форматирование кода
- **ESLint** - проверка кода
- **TypeScript** - поддержка TypeScript

**Нажмите "Install All"** когда VS Code предложит.

---

## 🐛 Решение проблем

### Проблема: "Missing script: start"
**Решение:** Вы не в папке TeacherApp
```bash
cd TeacherApp
npm start
```

### Проблема: "node_modules not found"
**Решение:** Установите зависимости
```bash
cd TeacherApp
npm install
```

### Проблема: "Cannot find module"
**Решение:** Очистите кэш
```bash
npm start -- --clear
```
Или используйте конфигурацию "🧹 Очистить кэш и запустить"

---

## ✅ Проверка

После запуска вы должны увидеть:
```
› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

**Если видите это - всё работает! 🎉**

---

## 📱 Открытие на iPhone

1. Установите **Expo Go** из App Store
2. Убедитесь, что iPhone и компьютер в одной WiFi сети
3. Откройте Expo Go
4. Отсканируйте QR-код
5. Приложение загрузится на iPhone

---

## 🎨 Горячая перезагрузка

После запуска:
- Изменения в коде автоматически применяются
- Сохраните файл (Ctrl+S) → приложение перезагрузится
- Встряхните телефон → откроется меню разработчика

---

**Готово! Теперь можно разрабатывать! 🚀**

