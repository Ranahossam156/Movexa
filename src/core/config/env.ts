import { TMDB_READ_ACCESS_TOKEN, GOOGLE_WEB_CLIENT_ID } from '@env';

export const ENV = {
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  TMDB_READ_ACCESS_TOKEN,
  GOOGLE_WEB_CLIENT_ID,
} as const;

export const getPosterUrl = (
  path: string | null,
  size: 'w342' | 'w500' | 'w780' = 'w500',
): string | null => {
  if (!path) {
    return null;
  }
  return `${ENV.TMDB_IMAGE_BASE_URL}/${size}${path}`;
};
