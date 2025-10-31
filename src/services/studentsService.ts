import { API_BASE_URL } from '../config/api';

export interface StudentClaimTokenDto {
  token: string;
  expiresAt?: string;
}

export async function generateStudentClaimToken(studentId: number, bearer?: string): Promise<StudentClaimTokenDto> {
  const url = `${API_BASE_URL}/students/${studentId}/claim-token`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] POST ${url}`, { Authorization: bearer ? 'Bearer <token>' : 'none' });
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[API] POST ${url} -> ${res.status} ${res.statusText}. Body:`, text);
    }
    throw new Error(text || `Failed to generate claim token: ${res.status}`);
  }
  return (await res.json()) as StudentClaimTokenDto;
}


