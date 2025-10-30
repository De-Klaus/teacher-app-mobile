import { Platform } from 'react-native';

// Определение базового URL для backend
// Android эмулятор: 10.0.2.2, iOS симулятор/веб: localhost
export const getApiBaseUrl = (): string => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:8080';
  }
  return 'http://localhost:8080';
};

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
  return `${getApiBaseUrl()}${pathOrUrl}`;
}

export async function apiGetJson<T>(pathOrUrl: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const url = buildUrl(pathOrUrl);

  try {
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
      throw new ApiError(text || `Request failed with ${res.status}`, res.status);
    }

    // Некоторые backends могут вернуть пустое тело при 204
    const text = await res.text();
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
      throw new ApiError(text || `Request failed with ${res.status}`, res.status);
    }

    const text = await res.text();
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


