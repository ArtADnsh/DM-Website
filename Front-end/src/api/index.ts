/**
 * API client helper to interact with Django Backend API.
 * Automatically falls back to relative /api or custom VITE_API_URL.
 */

import type {
  CourseAnnouncement,
  CourseFile,
  CourseFileOptions,
  HealthResponse,
  RecitationClass,
  RequestOptions,
} from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

interface CacheEntry {
  promise: Promise<unknown>;
  time: number;
}

const CACHE_TTL = 60_000;
const cache = new Map<string, CacheEntry>();

/** Shared by every caller, so it is never tied to one component's abort signal. */
function fetchJson(path: string): Promise<unknown> {
  const cached = cache.get(path);
  if (cached && Date.now() - cached.time < CACHE_TTL) return cached.promise;

  const promise: Promise<unknown> = fetch(`${API_BASE_URL}${path}`).then((res) => {
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    return res.json();
  });
  const entry = { promise, time: Date.now() };
  cache.set(path, entry);
  // Failed requests must not be cached.
  promise.catch(() => {
    if (cache.get(path) === entry) cache.delete(path);
  });
  return promise;
}

/**
 * GET `path` and parse JSON. Responses are reused for a minute, so moving
 * between pages doesn't refetch the same data. Resolves to null when aborted.
 */
async function request<T>(path: string, { signal }: RequestOptions = {}): Promise<T | null> {
  if (signal?.aborted) return null;

  const aborted = new Promise<null>((resolve) => {
    signal?.addEventListener('abort', () => resolve(null), { once: true });
  });

  try {
    return (await Promise.race([fetchJson(path), aborted])) as T | null;
  } catch (err) {
    // Navigation cancellation is expected, not a backend error.
    if (signal?.aborted) return null;
    throw err;
  }
}

export const fetchAnnouncement = (options?: RequestOptions): Promise<CourseAnnouncement | null> =>
  request<CourseAnnouncement>('/announcement/', options);

export const fetchRecitations = (options?: RequestOptions): Promise<RecitationClass[] | null> =>
  request<RecitationClass[]>('/recitations/', options);

export function fetchCourseFiles(
  { category = null, signal }: CourseFileOptions = {},
): Promise<CourseFile[] | null> {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  return request<CourseFile[]>(`/files/${query}`, { signal });
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/health/`);
    if (!res.ok) return false;
    const data: HealthResponse = await res.json();
    return data.status === 'ok';
  } catch {
    return false;
  }
}
