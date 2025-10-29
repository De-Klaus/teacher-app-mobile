import axios from 'axios';
import { Lesson, Student, DashboardStats, TeacherProfile } from '../types';

// API Base URL
// Для физического устройства: замените localhost на IP вашего компьютера (например: http://192.168.1.101:8080)
// Для эмулятора/симулятора: можно использовать localhost
const API_BASE_URL = 'http://localhost:8080';

// Временный токен (в продакшене должен храниться в SecureStore)
let authToken: string | null = null;

// Установка токена
export const setAuthToken = (token: string) => {
  authToken = token;
};

// Получение токена
export const getAuthToken = () => authToken;

// Axios instance с настройками
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor для добавления токена к запросам
api.interceptors.request.use(
  (config) => {
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Токен истек или недействителен
      console.log('Unauthorized - token expired');
      authToken = null;
    }
    return Promise.reject(error);
  }
);

// ============================================
// AUTHENTICATION
// ============================================

export const authAPI = {
  // Вход по email/password
  signIn: async (email: string, password: string) => {
    const response = await api.post('/auth/sign-in', { email, password });
    const { token, refreshToken, user } = response.data;
    setAuthToken(token);
    return { token, refreshToken, user };
  },

  // Обновление токена
  refreshToken: async (refreshToken: string) => {
    const response = await api.post('/auth/refresh', { refreshToken });
    const { token: newToken, refreshToken: newRefreshToken } = response.data;
    setAuthToken(newToken);
    return { token: newToken, refreshToken: newRefreshToken };
  },

  // Выход
  signOut: async () => {
    authToken = null;
  },
};

// ============================================
// USERS
// ============================================

export const usersAPI = {
  // Получить пользователя по ID
  getById: async (userId: string) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },
};

// ============================================
// TEACHERS
// ============================================

export const teachersAPI = {
  // Получить профиль учителя по userId
  getByUserId: async (userId: string): Promise<TeacherProfile> => {
    const response = await api.get(`/teachers/by-user/${userId}`);
    return response.data;
  },

  // Получить учеников учителя
  getStudents: async (teacherId: string): Promise<Student[]> => {
    const response = await api.get(`/teachers/${teacherId}/students`);
    return response.data;
  },
};

// ============================================
// STUDENTS
// ============================================

export const studentsAPI = {
  // Получить ученика по ID
  getById: async (studentId: string): Promise<Student> => {
    const response = await api.get(`/students/${studentId}`);
    return response.data;
  },

  // Создать ученика (через систему)
  create: async (studentData: Partial<Student>, teacherId: string) => {
    const response = await api.post('/student-teachers/by-system', {
      studentData,
      teacherId,
    });
    return response.data;
  },

  // Обновить ученика
  update: async (studentId: string, data: Partial<Student>): Promise<Student> => {
    const response = await api.put(`/students/${studentId}`, data);
    return response.data;
  },

  // Генерация токена регистрации
  generateClaimToken: async (studentId: string, expirationDays: number = 7) => {
    const response = await api.post(`/students/${studentId}/claim-token`, {
      expirationDays,
    });
    return response.data;
  },
};

// ============================================
// LESSONS
// ============================================

export const lessonsAPI = {
  // Получить список уроков с пагинацией
  getList: async (params: {
    page?: number;
    size?: number;
    sort?: string;
  } = {}): Promise<{
    content: Lesson[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
  }> => {
    const { page = 0, size = 100, sort = 'scheduledAt,ASC' } = params;
    const response = await api.get('/lessons', {
      params: { page, size, sort },
    });
    return response.data;
  },

  // Получить урок по ID
  getById: async (lessonId: string): Promise<Lesson> => {
    const response = await api.get(`/lessons/${lessonId}`);
    return response.data;
  },

  // Создать урок
  create: async (lessonData: {
    scheduledAt: string;
    durationMinutes: number;
    topic?: string;
    studentId: string;
    teacherId: string;
    price?: number;
    status?: string;
  }): Promise<Lesson> => {
    const response = await api.post('/lessons', lessonData);
    return response.data;
  },

  // Обновить урок
  update: async (lessonId: string, data: Partial<Lesson>): Promise<Lesson> => {
    const response = await api.put(`/lessons/${lessonId}`, data);
    return response.data;
  },

  // Начать урок
  start: async (lessonId: string): Promise<Lesson> => {
    const response = await api.patch(`/lessons/${lessonId}/start`);
    return response.data;
  },

  // Завершить урок
  complete: async (lessonId: string): Promise<Lesson> => {
    const response = await api.patch(`/lessons/${lessonId}/complete`);
    return response.data;
  },

  // Отменить урок
  cancel: async (lessonId: string): Promise<Lesson> => {
    const response = await api.patch(`/lessons/${lessonId}/cancel`);
    return response.data;
  },

  // Удалить урок
  delete: async (lessonId: string): Promise<void> => {
    await api.delete(`/lessons/${lessonId}`);
  },
};

// ============================================
// DASHBOARD
// ============================================

export const dashboardAPI = {
  // Получить статистику
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },
};

// ============================================
// DICTIONARIES
// ============================================

export const dictionariesAPI = {
  // Получить список часовых поясов
  getTimezones: async () => {
    const response = await api.get('/dictionary/timezones');
    return response.data;
  },

  // Получить статусы уроков
  getLessonStatuses: async () => {
    const response = await api.get('/lesson-statuses');
    return response.data;
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

// Обработка ошибок API
export const handleAPIError = (error: any): string => {
  if (error.response) {
    // Сервер ответил с ошибкой
    return error.response.data?.message || 'Ошибка сервера';
  } else if (error.request) {
    // Запрос был отправлен, но ответа не получено
    return 'Нет связи с сервером';
  } else {
    // Ошибка при настройке запроса
    return error.message || 'Неизвестная ошибка';
  }
};

// Проверка доступности API
export const checkAPIHealth = async (): Promise<boolean> => {
  try {
    await api.get('/health');
    return true;
  } catch (error) {
    return false;
  }
};

export default api;
