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
  userId: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phoneNumber?: string;
  city?: string;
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
  durationMinutes: number;
  price?: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  topic?: string;
  studentId: string;
  teacherId: string;
  homework?: string;
  feedback?: string;
  student?: Student;
}

export interface LessonStatus {
  id: string;
  name: string;
}

export interface DashboardStats {
  totalLessons: number;
  completedLessons: number;
  cancelledLessons: number;
  totalStudents: number;
  activeStudents: number;
  totalEarnings: number;
  upcomingLessons: number;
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
