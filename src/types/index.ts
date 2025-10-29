// Типы данных для приложения учителя

export interface User {
  id: string;
  email: string;
  role: 'TEACHER' | 'STUDENT';
  firstName?: string;
  lastName?: string;
}

export interface Teacher {
  id: string;
  teacherId?: number;
  userId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phoneNumber?: string;
  city?: string;
  timeZone?: string;
  specialization?: string;
  email?: string;
}

export interface Student {
  id: string;
  studentId?: number;
  userId?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate?: string;
  phoneNumber?: string;
  city?: string;
  timeZone?: string;
  grade?: number;
  school?: string;
  status: 'ACTIVE' | 'INACTIVE';
  avatar?: string;
}

export interface Lesson {
  id: string;
  lessonId?: number;
  scheduledAt: string; // ISO 8601
  durationMinutes?: number;
  duration?: number; // Alias для durationMinutes
  price?: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  topic?: string;
  subject?: string; // Предмет
  studentId: string;
  studentName?: string; // Имя студента для быстрого доступа
  teacherId: string;
  homework?: string | null;
  feedback?: string | null;
  student?: Student;
}

export interface LessonStatus {
  id: string;
  name: string;
  color?: string;
}

export interface DashboardStats {
  totalLessons: number;
  completedLessons: number;
  cancelledLessons: number;
  scheduledLessons?: number;
  totalStudents: number;
  activeStudents: number;
  totalEarnings: number;
  upcomingLessons: number;
  todayLessons?: number;
  thisWeekLessons?: number;
  thisMonthEarnings?: number;
}

export interface StudentClaimToken {
  token: string;
  expiresAt: string;
  registrationUrl: string;
}

export interface TimeZone {
  id: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
