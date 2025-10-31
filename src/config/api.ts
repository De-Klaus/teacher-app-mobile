// Глобальная точка входа API (единый URL для всего приложения)
export const API_BASE_URL = 'https://teacherappthisdocker.onrender.com';
// URL фронтенда регистрации для формирования ссылки с токеном
export const REGISTRATION_FRONTEND_URL = 'https://teacher-app-frontend-mnsu.onrender.com/register';

// Включить простой лог запросов/ответов (только в dev)
const DEBUG_API = __DEV__;

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Маленький helper для GET JSON с таймаутом и обработкой ошибок
function buildUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${API_BASE_URL}${pathOrUrl}`;
}

export async function apiGetJson<T>(pathOrUrl: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const url = buildUrl(pathOrUrl);

  try {
    if (DEBUG_API) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url}`);
    }
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      if (DEBUG_API) {
        // eslint-disable-next-line no-console
        console.log(`[API] GET ${url} -> ${res.status} ${res.statusText}. Body:`, text);
      }
      throw new ApiError(text || `Request failed with ${res.status}`, res.status);
    }

    // Некоторые backends могут вернуть пустое тело при 204
    const text = await res.text();
    if (DEBUG_API) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url} -> ${res.status} OK`);
    }
    if (!text) return {} as T;
    return JSON.parse(text) as T;
  } catch (err: any) {
    clearTimeout(timeout);
    if (err?.name === 'AbortError') {
      throw new ApiError('Request timeout');
    }
    if (err instanceof ApiError) throw err;
    throw new ApiError(err?.message || 'Network error');
  }
}

export async function apiPostJson<T, B = any>(pathOrUrl: string, body: B, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const url = buildUrl(pathOrUrl);

  try {
    if (DEBUG_API) {
      // eslint-disable-next-line no-console
      console.log(`[API] POST ${url}`, { body });
    }
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body ?? {}),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      if (DEBUG_API) {
        // eslint-disable-next-line no-console
        console.log(`[API] POST ${url} -> ${res.status} ${res.statusText}. Body:`, text);
      }
      throw new ApiError(text || `Request failed with ${res.status}`, res.status);
    }

    const text = await res.text();
    if (DEBUG_API) {
      // eslint-disable-next-line no-console
      console.log(`[API] POST ${url} -> ${res.status} OK`);
    }
    if (!text) return {} as T;
    return JSON.parse(text) as T;
  } catch (err: any) {
    clearTimeout(timeout);
    if (err?.name === 'AbortError') {
      throw new ApiError('Request timeout');
    }
    if (err instanceof ApiError) throw err;
    throw new ApiError(err?.message || 'Network error');
  }
}


