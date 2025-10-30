import { API_BASE_URL } from '../config/api';
import { authService } from './authService';

export interface PageResponseDto<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface LessonDto {
  id: number;
  topic: string;
  scheduledAt: string; // ISO datetime
  durationMinutes: number;
  status: { name: string; text: string; color: string };
  studentName?: string;
  price?: number;
}

export async function getAllLessons(page = 0, size = 20): Promise<PageResponseDto<LessonDto>> {
  const token = authService.getCurrentToken();
  const url = `${API_BASE_URL}/lessons?page=${page}&size=${size}`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`, { Authorization: token ? 'Bearer <token>' : 'none' });
  }
  const result = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!result.ok) {
    const text = await result.text().catch(() => '');
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url} -> ${result.status} ${result.statusText}. Body:`, text);
    }
    throw new Error(text || `Failed to load lessons: ${result.status}`);
  }
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url} -> ${result.status} OK`);
  }
  const json = await result.json();
  return json as PageResponseDto<LessonDto>;
}


