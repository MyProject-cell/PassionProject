import { API_ORIGIN } from './api-config';

export function mediaUrl(path: string | null): string | null {
  return path ? new URL(path, API_ORIGIN).toString() : null;
}
