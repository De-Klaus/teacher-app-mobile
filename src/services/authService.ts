// 🔐 AUTH SERVICE - Teacher App (Mock)

import {
  UserCredentialsDto,
  JwtAuthenticationDto,
  UserRequestDto,
  UserResponseDto,
  RefreshTokenDto,
  User,
  Role
} from '../types';
import { apiGetJson, apiPostJson, ApiError } from '../config/api';
import { getUserByEmail } from './userService';

// Mock пользователи
const mockUsers = [
  {
    id: 'user-uuid-1',
    userId: 1,
    email: 'ek.vk.teacher@smart.school',
    password: 'teacher',
    firstName: 'Александр',
    lastName: 'Иванов',
    role: 'TEACHER' as const,
    roles: ['TEACHER' as const],
  },
  {
    id: 'user-uuid-2',
    userId: 2,
    email: 'student@example.com',
    password: 'password123',
    firstName: 'Анна',
    lastName: 'Смирнова',
    role: 'STUDENT' as const,
    roles: ['STUDENT' as const],
  },
];

// Mock токены
let currentToken = 'mock-jwt-token-' + Date.now();
let currentRefreshToken = 'mock-refresh-token-' + Date.now();

class AuthService {
  /**
   * Вход в систему
   * POST /auth/sign-in
   */
  async signIn(credentials: UserCredentialsDto): Promise<JwtAuthenticationDto> {
    try {
      const result = await apiPostJson<JwtAuthenticationDto, UserCredentialsDto>('/auth/sign-in', credentials, 10000);
      currentToken = result.token || '';
      currentRefreshToken = result.refreshToken || '';
      return result;
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        throw new Error('Invalid email or password');
      }
      throw e;
    }
  }

  /**
   * Регистрация нового пользователя
   * POST /users
   */
  async register(userData: UserRequestDto): Promise<UserResponseDto> {
    // Симуляция задержки сети
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Проверка существующего email
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // Создание нового пользователя
    const newUser = {
      id: 'user-uuid-' + (mockUsers.length + 1),
      userId: mockUsers.length + 1,
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: ((userData.roles && userData.roles[0]) ? userData.roles[0] : 'TEACHER') as Role,
      roles: (userData.roles || ['TEACHER']) as Role[],
    };

    mockUsers.push(newUser as any);

    return {
      userId: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      roles: newUser.roles as any,
    };
  }

  /**
   * Обновление токена
   * POST /auth/refresh
   */
  async refreshToken(refreshTokenDto: RefreshTokenDto): Promise<JwtAuthenticationDto> {
    // Симуляция задержки сети
    await new Promise(resolve => setTimeout(resolve, 500));

    if (refreshTokenDto.refreshToken !== currentRefreshToken) {
      throw new Error('Invalid refresh token');
    }

    // Генерация новых токенов
    currentToken = 'mock-jwt-token-' + Date.now();
    currentRefreshToken = 'mock-refresh-token-' + Date.now();

    // Возвращаем первого пользователя (для демо)
    const user = mockUsers[0];
    const { password, ...userWithoutPassword } = user;

    return {
      token: currentToken,
      refreshToken: currentRefreshToken,
      user: userWithoutPassword as User,
    };
  }

  /**
   * Выход из системы (очистка токенов)
   */
  async logout(): Promise<void> {
    currentToken = '';
    currentRefreshToken = '';
  }

  /**
   * Вход через Google (мок)
   * GET /auth/oauth2/success → JwtAuthenticationDto
   */
  async signInWithGoogle(): Promise<JwtAuthenticationDto> {
    // Реальный вызов backend: ожидаем JwtAuthenticationDto от вашего контроллера
    // GET http://<base>/auth/oauth2/success
    const result = await apiGetJson<JwtAuthenticationDto>('/auth/oauth2/success');

    // Сохраняем токены локально
    currentToken = result.token || '';
    currentRefreshToken = result.refreshToken || '';

    return result;
  }

  /**
   * Получить текущий токен
   */
  getCurrentToken(): string {
    return currentToken;
  }

  /**
   * Проверить, авторизован ли пользователь
   */
  isAuthenticated(): boolean {
    return !!currentToken;
  }

  /**
   * Извлечь email из JWT (payload.claims.email)
   */
  getEmailFromToken(token?: string): string | null {
    try {
      const t = (token || currentToken || '').split('.')[1];
      if (!t) return null;
      const payload = JSON.parse(Buffer.from(t, 'base64').toString('utf8'));
      return payload?.email || null;
    } catch {
      try {
        // Fallback for RN without Buffer polyfill
        const t = (token || currentToken || '').split('.')[1];
        if (!t) return null;
        const decoded = global.atob ? global.atob(t) : atob(t);
        const payload = JSON.parse(decoded);
        return payload?.email || null;
      } catch {
        return null;
      }
    }
  }

  /**
   * Загрузить профиль текущего пользователя по email из токена
   */
  async fetchCurrentUserFromToken(): Promise<User | null> {
    const email = this.getEmailFromToken();
    if (!email) return null;
    const dto = await getUserByEmail(email, currentToken);
    const roles = dto.roles || [];
    const role = (roles[0] || 'TEACHER') as User['role'];
    return {
      id: dto.userId,
      userId: undefined,
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      role,
      roles,
    } as User;
  }
}

export const authService = new AuthService();

