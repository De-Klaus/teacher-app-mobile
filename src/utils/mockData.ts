// 🎭 MOCK DATA - Teacher App

import { Teacher, Student, Lesson, DashboardStats, LessonStatus, TimeZone } from '../types';

// Текущий учитель
export const mockTeacher: Teacher = {
  id: 'teacher-uuid-1',
  teacherId: 1,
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

// Студенты
export const mockStudents: Student[] = [
  {
    id: 'student-uuid-1',
    studentId: 1,
    userId: 'user-uuid-2',
    firstName: 'Анна',
    lastName: 'Смирнова',
    middleName: 'Ивановна',
    birthDate: '2010-05-15',
    phoneNumber: '+7 (999) 111-11-11',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 8,
    school: 'Гимназия №1',
    status: 'ACTIVE',
  },
  {
    id: 'student-uuid-2',
    studentId: 2,
    userId: 'user-uuid-3',
    firstName: 'Дмитрий',
    lastName: 'Петров',
    middleName: 'Сергеевич',
    birthDate: '2009-08-22',
    phoneNumber: '+7 (999) 222-22-22',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 9,
    school: 'Лицей №2',
    status: 'ACTIVE',
  },
  {
    id: 'student-uuid-3',
    studentId: 3,
    userId: 'user-uuid-4',
    firstName: 'Мария',
    lastName: 'Иванова',
    middleName: 'Александровна',
    birthDate: '2011-03-10',
    phoneNumber: '+7 (999) 333-33-33',
    city: 'Санкт-Петербург',
    timeZone: 'Europe/Moscow',
    grade: 7,
    school: 'Школа №5',
    status: 'ACTIVE',
  },
  {
    id: 'student-uuid-4',
    studentId: 4,
    userId: 'user-uuid-5',
    firstName: 'Алексей',
    lastName: 'Козлов',
    middleName: 'Дмитриевич',
    birthDate: '2010-11-30',
    phoneNumber: '+7 (999) 444-44-44',
    city: 'Москва',
    timeZone: 'Europe/Moscow',
    grade: 8,
    school: 'Гимназия №3',
    status: 'INACTIVE',
  },
];

// Уроки
export const mockLessons: Lesson[] = [
  {
    id: 'lesson-uuid-1',
    lessonId: 1,
    scheduledAt: new Date(new Date().setHours(14, 0, 0, 0)).toISOString(),
    durationMinutes: 60,
    duration: 60,
    price: 1500,
    status: 'SCHEDULED',
    topic: 'Квадратные уравнения',
    subject: 'Квадратные уравнения',
    studentId: 'student-uuid-1',
    teacherId: 'teacher-uuid-1',
    homework: 'Решить задачи №15-20 из учебника',
    feedback: null,
    student: mockStudents[0],
    studentName: 'Анна Смирнова',
  },
  {
    id: 'lesson-uuid-2',
    lessonId: 2,
    scheduledAt: new Date(new Date().setHours(16, 30, 0, 0)).toISOString(),
    durationMinutes: 90,
    duration: 90,
    price: 2000,
    status: 'SCHEDULED',
    topic: 'Логарифмы и их свойства',
    subject: 'Логарифмы и их свойства',
    studentId: 'student-uuid-2',
    teacherId: 'teacher-uuid-1',
    homework: 'Выучить формулы логарифмов',
    feedback: null,
    student: mockStudents[1],
    studentName: 'Дмитрий Петров',
  },
  {
    id: 'lesson-uuid-3',
    lessonId: 3,
    scheduledAt: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
    durationMinutes: 60,
    duration: 60,
    price: 1500,
    status: 'COMPLETED',
    topic: 'Векторы на плоскости',
    subject: 'Векторы на плоскости',
    studentId: 'student-uuid-3',
    teacherId: 'teacher-uuid-1',
    homework: 'Начертить векторы из задания',
    feedback: 'Отличная работа! Все задачи решены верно.',
    student: mockStudents[2],
    studentName: 'Мария Иванова',
  },
  {
    id: 'lesson-uuid-4',
    lessonId: 4,
    scheduledAt: new Date(new Date(Date.now() + 86400000).setHours(15, 0, 0, 0)).toISOString(),
    durationMinutes: 60,
    duration: 60,
    price: 1500,
    status: 'SCHEDULED',
    topic: 'Тригонометрия: синус и косинус',
    subject: 'Тригонометрия: синус и косинус',
    studentId: 'student-uuid-1',
    teacherId: 'teacher-uuid-1',
    homework: null,
    feedback: null,
    student: mockStudents[0],
    studentName: 'Анна Смирнова',
  },
  {
    id: 'lesson-uuid-5',
    lessonId: 5,
    scheduledAt: new Date(new Date(Date.now() + 86400000).setHours(17, 0, 0, 0)).toISOString(),
    durationMinutes: 90,
    duration: 90,
    price: 2000,
    status: 'SCHEDULED',
    topic: 'Производные функций',
    subject: 'Производные функций',
    studentId: 'student-uuid-2',
    teacherId: 'teacher-uuid-1',
    homework: null,
    feedback: null,
    student: mockStudents[1],
    studentName: 'Дмитрий Петров',
  },
];

// Статистика
export const mockStats: DashboardStats = {
  totalLessons: 156,
  completedLessons: 120,
  cancelledLessons: 11,
  scheduledLessons: 25,
  totalStudents: 24,
  activeStudents: 22,
  totalEarnings: 186000,
  upcomingLessons: 15,
  todayLessons: 3,
  thisWeekLessons: 12,
  thisMonthEarnings: 45000,
};

// Статусы уроков
export const mockLessonStatuses: LessonStatus[] = [
  { id: 'SCHEDULED', name: 'Запланирован', color: '#6366f1' },
  { id: 'IN_PROGRESS', name: 'Проводится', color: '#f59e0b' },
  { id: 'COMPLETED', name: 'Завершён', color: '#10b981' },
  { id: 'CANCELLED', name: 'Отменён', color: '#ef4444' },
];

// Часовые пояса
export const mockTimeZones: TimeZone[] = [
  { id: 'Europe/Moscow', name: 'Москва (UTC+3)' },
  { id: 'Europe/Samara', name: 'Самара (UTC+4)' },
  { id: 'Asia/Yekaterinburg', name: 'Екатеринбург (UTC+5)' },
  { id: 'Asia/Novosibirsk', name: 'Новосибирск (UTC+7)' },
];

// Утилиты
export const getTodayLessons = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockLessons.filter(lesson => lesson.scheduledAt.startsWith(today));
};

export const getUpcomingLessons = () => {
  const now = new Date();
  return mockLessons.filter(lesson => new Date(lesson.scheduledAt) > now);
};

export const getLessonsByStudent = (studentId: string) => {
  return mockLessons.filter(lesson => lesson.studentId === studentId);
};

export const getStudentById = (studentId: string) => {
  return mockStudents.find(student => student.id === studentId);
};

export const getLessonById = (lessonId: string) => {
  return mockLessons.find(lesson => lesson.id === lessonId);
};

