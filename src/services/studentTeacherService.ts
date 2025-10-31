import { API_BASE_URL } from '../config/api';

export interface StudentCreateRequestDto {
  firstName: string;
  lastName: string;
  birthDate: string; // ISO YYYY-MM-DD
  phoneNumber: string;
  city: string;
  timeZone: string;
  grade: number;
  school: string;
}

export interface StudentTeacherSystemRequestDto {
  teacherId: number;
  startDate?: string; // ISO YYYY-MM-DD
  endDate?: string;   // ISO YYYY-MM-DD
  agreedRate?: number; // decimal as number
  student: StudentCreateRequestDto;
}

export interface StudentTeacherDto {
  id: number;
}

export async function createStudentTeacherAndStudentBySystem(
  dto: StudentTeacherSystemRequestDto,
  bearer?: string
): Promise<StudentTeacherDto> {
  const url = `${API_BASE_URL}/student-teachers/by-system`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log('[API] POST', url, { body: dto, Authorization: bearer ? 'Bearer <token>' : 'none' });
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
    body: JSON.stringify(dto),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Failed to create student-teacher: ${res.status}`);
  }
  return (await res.json()) as StudentTeacherDto;
}


