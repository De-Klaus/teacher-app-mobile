import { API_BASE_URL } from '../config/api';
import { Role } from '../types';

export interface UserResponseDto {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
}

export async function getUserByEmail(email: string, token?: string): Promise<UserResponseDto> {
  const url = `${API_BASE_URL}/users?email=${encodeURIComponent(email)}`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`, { Authorization: token ? 'Bearer <token>' : 'none' });
  }
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.log(`[API] GET ${url} -> ${res.status} ${res.statusText}. Body:`, text);
    }
    throw new Error(text || `Failed to fetch user by email: ${res.status}`);
  }
  const data = (await res.json()) as UserResponseDto;
  return data;
}


