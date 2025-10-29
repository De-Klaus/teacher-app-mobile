# 🏗️ Архитектура TeacherApp

## 📊 Общая структура

```
┌─────────────────────────────────────────────┐
│           TeacherApp (iOS/Android)          │
├─────────────────────────────────────────────┤
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │        App.tsx (Entry Point)          │ │
│  │    NavigationContainer + Theme        │ │
│  └─────────────────┬─────────────────────┘ │
│                    │                        │
│  ┌─────────────────▼─────────────────────┐ │
│  │     BottomTabNavigator                │ │
│  │  ┌────┬────────┬────────┬──────────┐  │ │
│  │  │Home│Calendar│Students│ Profile  │  │ │
│  │  └────┴────────┴────────┴──────────┘  │ │
│  └───────────────────────────────────────┘ │
│                                             │
└─────────────────────────────────────────────┘
```

## 🎨 Слои приложения

### 1. Presentation Layer (UI)
```
src/screens/          ← Экраны
  ├── HomeScreen
  ├── CalendarScreen
  ├── StudentsScreen
  └── ProfileScreen

src/components/       ← UI компоненты
  ├── GlassCard
  ├── NeonButton
  ├── LessonCard
  ├── StudentCard
  └── StatCard
```

### 2. Navigation Layer
```
src/navigation/
  └── BottomTabNavigator.tsx
      ├── Home Tab
      ├── Calendar Tab
      ├── Students Tab
      └── Profile Tab
```

### 3. Business Logic Layer
```
src/services/
  └── api.ts          ← API интеграция
      ├── Auth methods
      ├── Teacher methods
      ├── Student methods
      ├── Lesson methods
      └── Dashboard methods
```

### 4. Data Layer
```
src/types/            ← TypeScript типы
  └── index.ts
      ├── User
      ├── Teacher
      ├── Student
      ├── Lesson
      └── DashboardStats

src/utils/            ← Утилиты
  └── mockData.ts     ← Моковые данные
```

### 5. Configuration Layer
```
src/config/           ← Конфигурация
  └── api.ts          ← API endpoints

src/constants/        ← Константы
  └── colors.ts       ← Цветовая палитра
```

## 🔄 Поток данных

```
┌──────────────┐
│   Screen     │  ← Пользовательский интерфейс
└──────┬───────┘
       │
       │ (useState, useEffect)
       │
┌──────▼───────┐
│  API Service │  ← Запросы к backend
└──────┬───────┘
       │
       │ (fetch + auth)
       │
┌──────▼───────┐
│   Backend    │  ← REST API
└──────┬───────┘
       │
       │ (JSON response)
       │
┌──────▼───────┐
│   Screen     │  ← Обновление UI
└──────────────┘
```

## 📱 Экраны и их зависимости

### HomeScreen
```
HomeScreen
├── использует: FuturisticBackground
├── использует: StatCard (x4)
├── использует: LessonCard (список)
├── использует: NeonButton (x2)
├── данные: mockStats, mockLessons
└── API: getDashboardStats(), getLessons()
```

### CalendarScreen
```
CalendarScreen
├── использует: FuturisticBackground
├── использует: GlassCard (календарь)
├── использует: LessonCard (список)
├── библиотека: react-native-calendars
├── данные: mockLessons
└── API: getLessons(date)
```

### StudentsScreen
```
StudentsScreen
├── использует: FuturisticBackground
├── использует: StudentCard (список)
├── использует: NeonButton
├── функция: Поиск (TextInput + filter)
├── данные: mockStudents
└── API: getTeacherStudents()
```

### ProfileScreen
```
ProfileScreen
├── использует: FuturisticBackground
├── использует: GlassCard (профиль, меню)
├── использует: NeonButton
├── данные: mockStats
└── API: getTeacherByUserId(), getDashboardStats()
```

## 🎨 UI Component Hierarchy

```
App
└── NavigationContainer
    └── BottomTabNavigator
        ├── HomeScreen
        │   ├── FuturisticBackground
        │   ├── SafeAreaView
        │   │   └── ScrollView
        │   │       ├── Header
        │   │       ├── StatCard (x4)
        │   │       ├── LessonCard (loop)
        │   │       └── NeonButton (x2)
        │   
        ├── CalendarScreen
        │   ├── FuturisticBackground
        │   ├── SafeAreaView
        │   │   └── ScrollView
        │   │       ├── GlassCard (calendar)
        │   │       └── LessonCard (loop)
        │   
        ├── StudentsScreen
        │   ├── FuturisticBackground
        │   ├── SafeAreaView
        │   │   ├── Search Bar
        │   │   └── ScrollView
        │   │       ├── StudentCard (loop)
        │   │       └── NeonButton
        │   
        └── ProfileScreen
            ├── FuturisticBackground
            └── SafeAreaView
                └── ScrollView
                    ├── GlassCard (profile)
                    ├── GlassCard (stats x3)
                    ├── GlassCard (menu loop)
                    └── NeonButton
```

## 🔌 API Integration Pattern

```typescript
// 1. Определяем endpoint
API_CONFIG.ENDPOINTS.LESSONS = '/lessons'

// 2. Создаем функцию в api.ts
export const getLessons = async (): Promise<Lesson[]> => {
  return apiRequest(API_CONFIG.ENDPOINTS.LESSONS);
}

// 3. Используем в компоненте
const [lessons, setLessons] = useState<Lesson[]>([]);

useEffect(() => {
  const loadData = async () => {
    const data = await API.getLessons();
    setLessons(data);
  };
  loadData();
}, []);

// 4. Рендерим данные
{lessons.map(lesson => (
  <LessonCard key={lesson.id} lesson={lesson} />
))}
```

## 🎯 Design Patterns

### 1. Component Pattern
```typescript
// Переиспользуемые компоненты
<GlassCard>
  <Content />
</GlassCard>

// Props для кастомизации
<NeonButton 
  title="Текст"
  onPress={() => {}}
  variant="primary|outline"
/>
```

### 2. Service Pattern
```typescript
// Централизованный API сервис
import { API } from '../services/api';

// Все запросы через единый интерфейс
const lessons = await API.getLessons();
const student = await API.getStudent(id);
```

### 3. Type Pattern
```typescript
// Строгая типизация
interface Lesson {
  id: string;
  scheduledAt: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

// TypeScript подскажет ошибки
const lesson: Lesson = { ... };
```

### 4. Container/Presenter Pattern
```
Screen (Container)
├── Управляет состоянием
├── Загружает данные
├── Обрабатывает события
└── Передает props в компоненты

Components (Presenters)
├── Чистые UI компоненты
├── Принимают props
├── Отображают данные
└── Вызывают callbacks
```

## 🔒 Аутентификация Flow

```
1. User вводит credentials
   │
   ▼
2. API.signIn(email, password)
   │
   ▼
3. Backend возвращает tokens
   │
   ▼
4. setAuthTokens(token, refreshToken)
   │
   ▼
5. Все запросы с Authorization header
   │
   ▼
6. При 401 → refreshAuthToken()
   │
   ▼
7. Повторить запрос с новым токеном
```

## 📦 State Management

### Сейчас: Local State (useState)
```typescript
const [lessons, setLessons] = useState<Lesson[]>([]);
const [loading, setLoading] = useState(false);
```

### Можно добавить: Redux / Context API
```typescript
// Глобальный state для:
- Данные пользователя
- Список уроков
- Список учеников
- Кэш запросов
```

## 🎨 Styling Architecture

```
Colors (constants/colors.ts)
  ↓
Components (styled inline)
  ↓
Screens (compose components)
  ↓
Theme (NavigationContainer)
```

### Цветовая система:
```
Primary → Основные действия
Secondary → Вторичные элементы
Accent → Акценты и внимание
Status → Статусы (scheduled/completed/cancelled)
Glass → Эффекты прозрачности
```

## 🚀 Performance Optimization

### Уже реализовано:
- ✅ React Navigation (ленивая загрузка экранов)
- ✅ FlatList для больших списков (можно добавить)
- ✅ Memo для компонентов (можно добавить)

### Можно добавить:
- [ ] React.memo() для компонентов
- [ ] useMemo() для вычислений
- [ ] useCallback() для функций
- [ ] Кэширование API запросов
- [ ] Image optimization
- [ ] Code splitting

## 📐 Scalability

### Горизонтальное масштабирование (больше экранов):
```
src/screens/
  ├── Home/
  │   ├── HomeScreen.tsx
  │   └── components/
  ├── Calendar/
  │   ├── CalendarScreen.tsx
  │   ├── LessonDetailsModal.tsx
  │   └── components/
  └── Students/
      ├── StudentsScreen.tsx
      ├── StudentDetailsScreen.tsx
      └── components/
```

### Вертикальное масштабирование (больше функций):
```
src/
  ├── features/
  │   ├── auth/
  │   ├── lessons/
  │   ├── students/
  │   └── dashboard/
  ├── shared/
  │   ├── components/
  │   ├── hooks/
  │   └── utils/
  └── core/
      ├── api/
      ├── navigation/
      └── theme/
```

## 🧪 Testing Strategy

### Unit Tests (можно добавить):
```typescript
// components/__tests__/LessonCard.test.tsx
test('LessonCard renders correctly', () => {
  const lesson = mockLessons[0];
  render(<LessonCard lesson={lesson} />);
  expect(screen.getByText(lesson.topic)).toBeInTheDocument();
});
```

### Integration Tests:
```typescript
// screens/__tests__/HomeScreen.test.tsx
test('HomeScreen loads and displays lessons', async () => {
  render(<HomeScreen />);
  await waitFor(() => {
    expect(screen.getByText('Математика')).toBeInTheDocument();
  });
});
```

## 📊 Диаграмма зависимостей

```
App.tsx
  ↓
NavigationContainer
  ↓
BottomTabNavigator
  ↓
Screens ──→ Components ──→ Colors
  ↓
API Service ──→ Config ──→ Types
  ↓
Backend
```

---

**Архитектура спроектирована для:**
- 📈 Масштабируемости
- 🔧 Легкого расширения
- 🧹 Чистого кода
- 🚀 Высокой производительности
- 🐛 Простой отладки

*Создано с учетом best practices React Native + TypeScript*

