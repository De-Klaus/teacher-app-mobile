# 📡 Примеры использования API

## Подключение API сервиса

```typescript
import { API } from './src/services/api';
```

## 🔐 Аутентификация

### Вход в систему

```typescript
try {
  const response = await API.signIn('teacher@example.com', 'password123');
  console.log('Токен:', response.token);
  console.log('Пользователь:', response.user);
} catch (error) {
  console.error('Ошибка входа:', error);
}
```

### Обновление токена

```typescript
try {
  const tokens = await API.refreshAuthToken(refreshToken);
  API.setAuthTokens(tokens.token, tokens.refreshToken);
} catch (error) {
  console.error('Ошибка обновления токена:', error);
}
```

### Выход из системы

```typescript
API.clearAuthTokens();
```

## 👨‍🏫 Работа с учителем

### Получить профиль учителя

```typescript
const userId = 'user-uuid';
const teacher = await API.getTeacherByUserId(userId);
console.log('Учитель:', teacher);
```

### Получить список учеников учителя

```typescript
const teacherId = 'teacher-uuid';
const students = await API.getTeacherStudents(teacherId);
console.log('Ученики:', students);
```

## 👥 Работа с учениками

### Получить информацию об ученике

```typescript
const student = await API.getStudent('student-uuid');
console.log('Ученик:', student);
```

### Создать нового ученика

```typescript
const newStudent = await API.createStudent({
  studentData: {
    firstName: 'Иван',
    lastName: 'Петров',
    middleName: 'Сергеевич',
    birthDate: '2010-05-15',
    phoneNumber: '+7 (999) 123-45-67',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 8,
    school: 'Гимназия №1',
  },
  teacherId: 'teacher-uuid',
});
console.log('Создан ученик:', newStudent);
```

### Обновить данные ученика

```typescript
const updated = await API.updateStudent('student-uuid', {
  grade: 9,
  school: 'Новая школа',
});
console.log('Обновлено:', updated);
```

### Сгенерировать токен для регистрации ученика

```typescript
const claimToken = await API.generateClaimToken('student-uuid', 7);
console.log('Токен:', claimToken.token);
console.log('Ссылка для регистрации:', claimToken.registrationUrl);
console.log('Действителен до:', claimToken.expiresAt);
```

## 📚 Работа с уроками

### Получить список уроков

```typescript
const lessons = await API.getLessons(0, 100);
console.log('Всего уроков:', lessons.totalElements);
console.log('Уроки:', lessons.content);
```

### Получить конкретный урок

```typescript
const lesson = await API.getLesson('lesson-uuid');
console.log('Урок:', lesson);
```

### Создать новый урок

```typescript
const newLesson = await API.createLesson({
  scheduledAt: '2024-01-20T15:00:00Z',
  durationMinutes: 60,
  topic: 'Алгебра: логарифмы',
  studentId: 'student-uuid',
  teacherId: 'teacher-uuid',
  price: 1500,
  status: 'SCHEDULED',
});
console.log('Создан урок:', newLesson);
```

### Обновить урок

```typescript
const updated = await API.updateLesson('lesson-uuid', {
  topic: 'Новая тема',
  price: 2000,
  homework: 'Решить задачи 15-20',
});
console.log('Обновлено:', updated);
```

### Изменить статус урока

```typescript
// Начать урок
const started = await API.startLesson('lesson-uuid');

// Завершить урок
const completed = await API.completeLesson('lesson-uuid');

// Отменить урок
const cancelled = await API.cancelLesson('lesson-uuid');
```

### Удалить урок

```typescript
await API.deleteLesson('lesson-uuid');
console.log('Урок удален');
```

## 📊 Статистика

### Получить статистику учителя

```typescript
const stats = await API.getDashboardStats();
console.log('Всего уроков:', stats.totalLessons);
console.log('Завершено:', stats.completedLessons);
console.log('Активных учеников:', stats.activeStudents);
console.log('Заработано:', stats.totalEarnings);
```

## 📖 Справочники

### Получить статусы уроков

```typescript
const statuses = await API.getLessonStatuses();
console.log('Статусы:', statuses);
// [{ id: 'SCHEDULED', name: 'Запланирован' }, ...]
```

### Получить часовые пояса

```typescript
const timezones = await API.getTimeZones();
console.log('Часовые пояса:', timezones);
// [{ id: 'Europe/Moscow', name: 'Москва (UTC+3)' }, ...]
```

## 🔄 Использование в React компонентах

### Пример: Загрузка уроков в компоненте

```typescript
import React, { useEffect, useState } from 'react';
import { API } from '../services/api';
import { Lesson } from '../types';

export const LessonsScreen = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const response = await API.getLessons();
      setLessons(response.content);
    } catch (err) {
      setError('Ошибка загрузки уроков');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Text>Загрузка...</Text>;
  if (error) return <Text>{error}</Text>;

  return (
    <View>
      {lessons.map(lesson => (
        <LessonCard key={lesson.id} lesson={lesson} />
      ))}
    </View>
  );
};
```

### Пример: Создание урока

```typescript
const handleCreateLesson = async () => {
  try {
    const newLesson = await API.createLesson({
      scheduledAt: new Date().toISOString(),
      durationMinutes: 60,
      topic: 'Математика',
      studentId: selectedStudent.id,
      teacherId: currentTeacher.id,
      price: 1500,
    });
    
    alert('Урок создан успешно!');
    // Обновить список уроков
    await loadLessons();
  } catch (error) {
    alert('Ошибка создания урока');
  }
};
```

## ⚙️ Настройка API URL

### В файле `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://192.168.1.100:8080', // Ваш IP
  // или
  BASE_URL: 'https://your-api-domain.com',
};
```

### Динамическая настройка (для разных окружений):

```typescript
const API_BASE_URL = __DEV__
  ? 'http://192.168.1.100:8080'  // Development
  : 'https://api.production.com';  // Production

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
};
```

## 🔒 Безопасность

### Хранение токенов (рекомендуется)

```bash
npm install expo-secure-store
```

```typescript
import * as SecureStore from 'expo-secure-store';

// Сохранить токен
await SecureStore.setItemAsync('authToken', token);
await SecureStore.setItemAsync('refreshToken', refreshToken);

// Получить токен
const token = await SecureStore.getItemAsync('authToken');

// Удалить токен
await SecureStore.deleteItemAsync('authToken');
await SecureStore.deleteItemAsync('refreshToken');
```

## 🚀 Оптимизация

### Кэширование запросов

```typescript
const cache = new Map();

const getCachedLessons = async () => {
  if (cache.has('lessons')) {
    return cache.get('lessons');
  }
  
  const lessons = await API.getLessons();
  cache.set('lessons', lessons);
  
  return lessons;
};
```

### Debounce для поиска

```typescript
import { debounce } from 'lodash';

const searchStudents = debounce(async (query: string) => {
  const students = await API.getTeacherStudents(teacherId);
  const filtered = students.filter(s => 
    s.firstName.toLowerCase().includes(query.toLowerCase())
  );
  setFilteredStudents(filtered);
}, 300);
```

## 📝 Типизация

Все функции API полностью типизированы. TypeScript подскажет вам правильную структуру данных:

```typescript
// TypeScript подскажет доступные поля
const lesson: Lesson = await API.getLesson('id');
lesson.scheduledAt; // string (ISO 8601)
lesson.durationMinutes; // number
lesson.status; // 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
```

---

**Готово! 🎉** Теперь вы можете интегрировать приложение с вашим backend.

