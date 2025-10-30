// 🔐 AUTH SERVICE - Teacher App (Mock)

import { 
  UserCredentialsDto, 
  JwtAuthenticationDto, 
  UserRequestDto, 
  UserResponseDto,
  RefreshTokenDto,
  User 
} from '../types';
import { apiGetJson, apiPostJson, ApiError } from '../config/api';

// Mock пользователи
const mockUsers = [
  {
    id: 'user-uuid-1',
    userId: 1,
    email: 'teacher@example.com',
    password: 'password123',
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
    // Реальный вызов backend по указанному адресу
    // Прямой URL, чтобы не зависеть от auto baseURL
    const url = 'http://192.168.1.101:8080/auth/sign-in';
    try {
      const result = await apiPostJson<JwtAuthenticationDto, UserCredentialsDto>(url, credentials, 10000);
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
      role: (userData.roles?.[0] || 'TEACHER') as const,
      roles: userData.roles || ['TEACHER'],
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
}

export const authService = new AuthService();

