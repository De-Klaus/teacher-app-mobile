// API конфигурация

export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080', // Замените на ваш URL
  ENDPOINTS: {
    // Auth
    SIGN_IN: '/auth/sign-in',
    REFRESH: '/auth/refresh',
    
    // Users
    USER: (userId: string) => `/users/${userId}`,
    
    // Teachers
    TEACHER_BY_USER: (userId: string) => `/teachers/by-user/${userId}`,
    TEACHER_STUDENTS: (teacherId: string) => `/teachers/${teacherId}/students`,
    
    // Students
    STUDENT: (studentId: string) => `/students/${studentId}`,
    STUDENT_CREATE: '/student-teachers/by-system',
    STUDENT_CLAIM_TOKEN: (studentId: string) => `/students/${studentId}/claim-token`,
    
    // Lessons
    LESSONS: '/lessons',
    LESSON: (lessonId: string) => `/lessons/${lessonId}`,
    LESSON_START: (lessonId: string) => `/lessons/${lessonId}/start`,
    LESSON_COMPLETE: (lessonId: string) => `/lessons/${lessonId}/complete`,
    LESSON_CANCEL: (lessonId: string) => `/lessons/${lessonId}/cancel`,
    
    // Dashboard
    DASHBOARD_STATS: '/dashboard/stats',
    
    // Dictionary
    LESSON_STATUSES: '/lesson-statuses',
    TIMEZONES: '/dictionary/timezones',
  },
};

export const getAuthHeaders = (token: string) => ({
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json',
});

