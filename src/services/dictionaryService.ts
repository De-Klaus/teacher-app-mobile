import { API_BASE_URL } from '../config/api';

export interface TimeZoneResponseDto {
  value: string; // e.g. Europe/Moscow
  label: string; // e.g. Europe/Moscow (Moscow)
}

export interface StudentStatusDto {
  name: string;
  text: string;
  color: string; // e.g. success/error/warn or hex
}

export async function getTimezones(bearer?: string): Promise<TimeZoneResponseDto[]> {
  const url = `${API_BASE_URL}/dictionary/timezones`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`);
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
    throw new Error(text || `Failed to fetch timezones: ${res.status}`);
  }
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url} -> ${res.status} OK`);
  }
  return (await res.json()) as TimeZoneResponseDto[];
}

export async function getStudentStatuses(bearer?: string): Promise<StudentStatusDto[]> {
  const url = `${API_BASE_URL}/student-statuses`;
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url}`);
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
    throw new Error(text || `Failed to fetch student statuses: ${res.status}`);
  }
  if (__DEV__) {
    // eslint-disable-next-line no-console
    console.log(`[API] GET ${url} -> ${res.status} OK`);
  }
  return (await res.json()) as StudentStatusDto[];
}


