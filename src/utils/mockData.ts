import { Student, Lesson, DashboardStats } from '../types';

// Моковые данные для демонстрации

export const mockStudents: Student[] = [
  {
    id: '1',
    studentId: 1001,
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
  },
  {
    id: '2',
    firstName: 'Дмитрий',
    lastName: 'Иванов',
    grade: 9,
    school: 'Лицей №5',
    status: 'ACTIVE',
  },
  {
    id: '3',
    firstName: 'Мария',
    lastName: 'Смирнова',
    grade: 10,
    school: 'СОШ №3',
    status: 'ACTIVE',
  },
  {
    id: '4',
    firstName: 'Алексей',
    lastName: 'Козлов',
    grade: 11,
    status: 'ACTIVE',
  },
  {
    id: '5',
    firstName: 'София',
    lastName: 'Новикова',
    grade: 9,
    school: 'Гимназия №7',
    status: 'INACTIVE',
  },
];

export const mockLessons: Lesson[] = [
  {
    id: '1',
    lessonId: 1,
    scheduledAt: new Date(2025, 9, 28, 14, 30).toISOString(),
    durationMinutes: 60,
    price: 1500,
    status: 'SCHEDULED',
    topic: 'Математика: квадратные уравнения',
    studentId: '1',
    teacherId: 'teacher-1',
    homework: 'Решить задачи 15-20 из учебника',
    student: mockStudents[0],
  },
  {
    id: '2',
    scheduledAt: new Date(2025, 9, 28, 16, 0).toISOString(),
    durationMinutes: 60,
    price: 1500,
    status: 'SCHEDULED',
    topic: 'Алгебра: логарифмы',
    studentId: '2',
    teacherId: 'teacher-1',
    student: mockStudents[1],
  },
  {
    id: '3',
    scheduledAt: new Date(2025, 9, 29, 10, 0).toISOString(),
    durationMinutes: 90,
    price: 2000,
    status: 'SCHEDULED',
    topic: 'Геометрия: тригонометрия',
    studentId: '3',
    teacherId: 'teacher-1',
    student: mockStudents[2],
  },
  {
    id: '4',
    scheduledAt: new Date(2025, 9, 27, 15, 0).toISOString(),
    durationMinutes: 60,
    price: 1500,
    status: 'COMPLETED',
    topic: 'Математический анализ',
    studentId: '4',
    teacherId: 'teacher-1',
    feedback: 'Отличное занятие! Все материалы усвоены.',
    student: mockStudents[3],
  },
  {
    id: '5',
    scheduledAt: new Date(2025, 9, 30, 14, 0).toISOString(),
    durationMinutes: 60,
    price: 1500,
    status: 'SCHEDULED',
    topic: 'Подготовка к ЕГЭ',
    studentId: '1',
    teacherId: 'teacher-1',
    student: mockStudents[0],
  },
];

export const mockStats: DashboardStats = {
  totalLessons: 150,
  completedLessons: 120,
  cancelledLessons: 10,
  totalStudents: 25,
  activeStudents: 22,
  totalEarnings: 180000,
  upcomingLessons: 15,
};

// Пустые массивы для ClassesScreen и ScheduleScreen
export const mockClasses: any[] = [];
export const mockSchedule: any[] = [];
