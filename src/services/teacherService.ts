import { API_BASE_URL } from '../config/api';

export interface TeacherDto {
  id: number;
  userId: string; // UUID
  firstName: string;
  lastName: string;
  subject: string;
  timeZone: string;
}

export interface StudentDto {
  id: number;
  firstName: string;
  lastName: string;
  grade?: number;
}

export async function getTeacherByUserId(userId: string, bearer?: string): Promise<TeacherDto | null> {
  const url = `${API_BASE_URL}/teachers/by-user/${encodeURIComponent(userId)}`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`, { Authorization: bearer ? 'Bearer <token>' : 'none' });
  }
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url} -> ${res.status} ${res.statusText}. Body:`, text);
    }
    throw new Error(text || `Failed to fetch teacher by userId: ${res.status}`);
  }
  const data = (await res.json()) as TeacherDto;
  return data;
}

export async function getStudentsByTeacherId(teacherId: number, bearer?: string): Promise<StudentDto[]> {
  const url = `${API_BASE_URL}/teachers/${teacherId}/students`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`, { Authorization: bearer ? 'Bearer <token>' : 'none' });
  }
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url} -> ${res.status} ${res.statusText}. Body:`, text);
    }
    throw new Error(text || `Failed to fetch students by teacherId: ${res.status}`);
  }
  const data = (await res.json()) as StudentDto[];
  return data;
}


