// 📋 ТИПЫ ДАННЫХ - Teacher App

// Роли пользователей
export type Role = 'TEACHER' | 'STUDENT' | 'ADMIN';

// Пользователь
export interface User {
  id: string;
  userId?: number;
  email: string;
  role: Role;
  roles?: Role[];
  firstName: string;
  lastName: string;
}

// Учетные данные для входа
export interface UserCredentialsDto {
  email: string;
  password: string;
}

// Данные для регистрации
export interface UserRequestDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roles?: Role[];
}

// Ответ аутентификации с JWT
export interface JwtAuthenticationDto {
  token: string;
  refreshToken: string;
  user: User;
}

// Токен для обновления
export interface RefreshTokenDto {
  refreshToken: string;
}

// Ответ создания пользователя
export interface UserResponseDto {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
}

// Учитель
export interface Teacher {
  id: string;
  teacherId: number;
  userId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phoneNumber: string;
  city: string;
  timeZone?: string;
  specialization?: string;
  email?: string;
}

// Ученик
export interface Student {
  id: string;
  studentId: number;
  userId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: string;
  phoneNumber: string;
  city: string;
  timeZone: string;
  grade: number;
  school: string;
  status: 'ACTIVE' | 'INACTIVE';
  agreedRate?: number;
}

// Урок
export interface Lesson {
  id: string;
  lessonId: number;
  scheduledAt: string;
  durationMinutes: number;
  duration?: number; // alias
  price: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  topic: string;
  subject?: string; // alias
  studentId: string;
  teacherId: string;
  homework?: string | null;
  feedback?: string | null;
  student?: Student;
  studentName?: string;
}

// Статус урока
export interface LessonStatus {
  id: string;
  name: string;
  color?: string;
}

// Часовой пояс
export interface TimeZone {
  id: string;
  name: string;
}

// Статистика дашборда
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


// Пагинированный ответ
export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

// Токен для регистрации ученика
export interface StudentClaimToken {
  token: string;
  expiresAt: string;
  registrationUrl: string;
}

