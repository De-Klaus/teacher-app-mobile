import { Student, Lesson, DashboardStats, LessonStatus, Teacher } from '../types';

// Статусы уроков
export const LESSON_STATUSES: LessonStatus[] = [
  { id: 'SCHEDULED', name: 'Запланирован', color: '#6366F1' },
  { id: 'IN_PROGRESS', name: 'Проводится', color: '#3B82F6' },
  { id: 'COMPLETED', name: 'Завершён', color: '#10B981' },
  { id: 'CANCELLED', name: 'Отменён', color: '#EF4444' },
];

// Часовые пояса
export const TIMEZONES = [
  { id: 'Europe/Moscow', name: 'Москва (UTC+3)' },
  { id: 'Asia/Yekaterinburg', name: 'Екатеринбург (UTC+5)' },
  { id: 'Asia/Novosibirsk', name: 'Новосибирск (UTC+7)' },
  { id: 'Asia/Vladivostok', name: 'Владивосток (UTC+10)' },
];

// Профиль учителя
export const mockTeacher: Teacher = {
  id: 'teacher-uuid-1',
  teacherId: 1001,
  userId: 'user-uuid-1',
  firstName: 'Александр',
  lastName: 'Иванов',
  middleName: 'Петрович',
  phoneNumber: '+7 (999) 123-45-67',
  city: 'Москва',
  timeZone: 'Europe/Moscow',
  specialization: 'Математика и Физика',
  email: 'alex.ivanov@example.com',
};

// Студенты с полными данными
export const mockStudents: Student[] = [
  {
    id: 'student-uuid-1',
    studentId: 1001,
    userId: 'user-uuid-s1',
    firstName: 'Анна',
    lastName: 'Петрова',
    middleName: 'Сергеевна',
    birthDate: '2010-05-15',
    phoneNumber: '+7 (999) 123-45-67',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 8,
    school: 'Гимназия №1',
    status: 'ACTIVE',
    avatar: '👧',
  },
  {
    id: 'student-uuid-2',
    studentId: 1002,
    userId: 'user-uuid-s2',
    firstName: 'Дмитрий',
    lastName: 'Иванов',
    middleName: 'Александрович',
    birthDate: '2009-08-22',
    phoneNumber: '+7 (999) 234-56-78',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 9,
    school: 'Лицей №5',
    status: 'ACTIVE',
    avatar: '👦',
  },
  {
    id: 'student-uuid-3',
    studentId: 1003,
    userId: 'user-uuid-s3',
    firstName: 'Мария',
    lastName: 'Смирнова',
    middleName: 'Ивановна',
    birthDate: '2008-03-10',
    phoneNumber: '+7 (999) 345-67-89',
    city: 'Санкт-Петербург',
    timeZone: 'Europe/Moscow',
    grade: 10,
    school: 'СОШ №3',
    status: 'ACTIVE',
    avatar: '👧',
  },
  {
    id: 'student-uuid-4',
    studentId: 1004,
    userId: 'user-uuid-s4',
    firstName: 'Алексей',
    lastName: 'Козлов',
    middleName: 'Дмитриевич',
    birthDate: '2007-11-30',
    phoneNumber: '+7 (999) 456-78-90',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 11,
    school: 'Гимназия №1',
    status: 'ACTIVE',
    avatar: '👦',
  },
  {
    id: 'student-uuid-5',
    studentId: 1005,
    userId: 'user-uuid-s5',
    firstName: 'София',
    lastName: 'Новикова',
    middleName: 'Андреевна',
    birthDate: '2009-06-18',
    phoneNumber: '+7 (999) 567-89-01',
    city: 'Екатеринбург',
    timeZone: 'Asia/Yekaterinburg',
    grade: 9,
    school: 'Гимназия №7',
    status: 'INACTIVE',
    avatar: '👧',
  },
  {
    id: 'student-uuid-6',
    studentId: 1006,
    userId: 'user-uuid-s6',
    firstName: 'Егор',
    lastName: 'Волков',
    middleName: 'Максимович',
    birthDate: '2010-02-14',
    phoneNumber: '+7 (999) 678-90-12',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 8,
    school: 'Лицей №5',
    status: 'ACTIVE',
    avatar: '👦',
  },
];

// Генерация цвета для ученика
export const getStudentColor = (studentId: string): string => {
  const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];
  const index = mockStudents.findIndex(s => s.id === studentId);
  return colors[index % colors.length];
};

// Уроки с полными данными
export const mockLessons: Lesson[] = [
  {
    id: 'lesson-uuid-1',
    lessonId: 1,
    scheduledAt: new Date(2025, 9, 29, 14, 30).toISOString(), // Сегодня 14:30
    durationMinutes: 60,
    price: 1500.00,
    status: 'SCHEDULED',
    topic: 'Математика: квадратные уравнения',
    studentId: 'student-uuid-1',
    teacherId: 'teacher-uuid-1',
    homework: 'Решить задачи 15-20 из учебника. Повторить формулы сокращенного умножения.',
    feedback: null,
    studentName: 'Анна Петрова',
    subject: 'Математика',
    duration: 60,
  },
  {
    id: 'lesson-uuid-2',
    lessonId: 2,
    scheduledAt: new Date(2025, 9, 29, 16, 0).toISOString(), // Сегодня 16:00
    durationMinutes: 60,
    price: 1500.00,
    status: 'SCHEDULED',
    topic: 'Алгебра: логарифмы',
    studentId: 'student-uuid-2',
    teacherId: 'teacher-uuid-1',
    homework: 'Изучить свойства логарифмов, решить примеры 1-10.',
    feedback: null,
    studentName: 'Дмитрий Иванов',
    subject: 'Алгебра',
    duration: 60,
  },
  {
    id: 'lesson-uuid-3',
    lessonId: 3,
    scheduledAt: new Date(2025, 9, 29, 18, 0).toISOString(), // Сегодня 18:00
    durationMinutes: 90,
    price: 2000.00,
    status: 'SCHEDULED',
    topic: 'Геометрия: тригонометрия',
    studentId: 'student-uuid-3',
    teacherId: 'teacher-uuid-1',
    homework: 'Выучить тригонометрические формулы, решить задачи.',
    feedback: null,
    studentName: 'Мария Смирнова',
    subject: 'Геометрия',
    duration: 90,
  },
  {
    id: 'lesson-uuid-4',
    lessonId: 4,
    scheduledAt: new Date(2025, 9, 28, 15, 0).toISOString(), // Вчера 15:00
    durationMinutes: 60,
    price: 1500.00,
    status: 'COMPLETED',
    topic: 'Математический анализ: производные',
    studentId: 'student-uuid-4',
    teacherId: 'teacher-uuid-1',
    homework: 'Повторить правила дифференцирования.',
    feedback: 'Отличное занятие! Алексей хорошо усвоил материал. Рекомендую дополнительно решить задачи на применение производных.',
    studentName: 'Алексей Козлов',
    subject: 'Математика',
    duration: 60,
  },
  {
    id: 'lesson-uuid-5',
    lessonId: 5,
    scheduledAt: new Date(2025, 9, 30, 14, 0).toISOString(), // Завтра 14:00
    durationMinutes: 60,
    price: 1500.00,
    status: 'SCHEDULED',
    topic: 'Подготовка к ЕГЭ: задачи С1-С3',
    studentId: 'student-uuid-1',
    teacherId: 'teacher-uuid-1',
    homework: 'Решить пробный вариант ЕГЭ.',
    feedback: null,
    studentName: 'Анна Петрова',
    subject: 'Математика',
    duration: 60,
  },
  {
    id: 'lesson-uuid-6',
    lessonId: 6,
    scheduledAt: new Date(2025, 9, 30, 16, 30).toISOString(), // Завтра 16:30
    durationMinutes: 60,
    price: 1500.00,
    status: 'SCHEDULED',
    topic: 'Физика: механика',
    studentId: 'student-uuid-6',
    teacherId: 'teacher-uuid-1',
    homework: 'Решить задачи на законы Ньютона.',
    feedback: null,
    studentName: 'Егор Волков',
    subject: 'Физика',
    duration: 60,
  },
  {
    id: 'lesson-uuid-7',
    lessonId: 7,
    scheduledAt: new Date(2025, 9, 27, 10, 0).toISOString(), // Позавчера 10:00
    durationMinutes: 60,
    price: 1500.00,
    status: 'COMPLETED',
    topic: 'Алгебра: системы уравнений',
    studentId: 'student-uuid-2',
    teacherId: 'teacher-uuid-1',
    homework: null,
    feedback: 'Хорошая работа на уроке. Дмитрий справился с большинством задач.',
    studentName: 'Дмитрий Иванов',
    subject: 'Алгебра',
    duration: 60,
  },
  {
    id: 'lesson-uuid-8',
    lessonId: 8,
    scheduledAt: new Date(2025, 9, 26, 14, 0).toISOString(), // 3 дня назад
    durationMinutes: 60,
    price: 1500.00,
    status: 'CANCELLED',
    topic: 'Геометрия: стереометрия',
    studentId: 'student-uuid-3',
    teacherId: 'teacher-uuid-1',
    homework: null,
    feedback: 'Урок отменен по просьбе ученика.',
    studentName: 'Мария Смирнова',
    subject: 'Геометрия',
    duration: 60,
  },
  {
    id: 'lesson-uuid-9',
    lessonId: 9,
    scheduledAt: new Date(2025, 10, 1, 15, 0).toISOString(), // Через 2 дня
    durationMinutes: 90,
    price: 2000.00,
    status: 'SCHEDULED',
    topic: 'Подготовка к олимпиаде',
    studentId: 'student-uuid-4',
    teacherId: 'teacher-uuid-1',
    homework: 'Решить олимпиадные задачи.',
    feedback: null,
    studentName: 'Алексей Козлов',
    subject: 'Математика',
    duration: 90,
  },
  {
    id: 'lesson-uuid-10',
    lessonId: 10,
    scheduledAt: new Date(2025, 10, 2, 11, 0).toISOString(), // Через 3 дня
    durationMinutes: 60,
    price: 1500.00,
    status: 'SCHEDULED',
    topic: 'Физика: электричество',
    studentId: 'student-uuid-6',
    teacherId: 'teacher-uuid-1',
    homework: 'Изучить закон Ома.',
    feedback: null,
    studentName: 'Егор Волков',
    subject: 'Физика',
    duration: 60,
  },
];

// Статистика dashboard (реальные данные из API)
export const mockStats: DashboardStats = {
  totalLessons: 150,
  completedLessons: 120,
  cancelledLessons: 10,
  totalStudents: 25,
  activeStudents: 22,
  totalEarnings: 180000.00,
  upcomingLessons: 15,
  scheduledLessons: 20,
  todayLessons: 5,
  thisWeekLessons: 12,
  thisMonthEarnings: 45000.00,
};

// Пустые массивы для будущих экранов
export const mockClasses: any[] = [];
export const mockSchedule: any[] = [];

// Utility функции
export const getLessonsByDate = (date: Date): Lesson[] => {
  const dateStr = date.toISOString().split('T')[0];
  return mockLessons.filter(lesson => {
    const lessonDate = new Date(lesson.scheduledAt).toISOString().split('T')[0];
    return lessonDate === dateStr;
  });
};

export const getLessonsByStudent = (studentId: string): Lesson[] => {
  return mockLessons.filter(lesson => lesson.studentId === studentId);
};

export const getLessonsByStatus = (status: string): Lesson[] => {
  return mockLessons.filter(lesson => lesson.status === status);
};

export const getUpcomingLessons = (limit: number = 5): Lesson[] => {
  const now = new Date();
  return mockLessons
    .filter(lesson => new Date(lesson.scheduledAt) > now && lesson.status === 'SCHEDULED')
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
    .slice(0, limit);
};

export const getTodayLessons = (): Lesson[] => {
  const today = new Date();
  return getLessonsByDate(today);
};
