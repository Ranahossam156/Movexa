import { apiClient } from '../../../core/api/apiClient';
import {
  MovieDetails,
  MovieImagesResponse,
  PaginatedMoviesResponse,
  MovieCreditsResponse,
} from '../types/movie.types';

const mapLanguageToTmdb = (lang: string): string =>
  lang === 'ar' ? 'ar-SA' : 'en-US';

export const moviesApi = {
  getPopularMovies: (page: number, language: string) =>
    apiClient.get<PaginatedMoviesResponse>('/movie/popular', {
      params: {
        page,
        language: mapLanguageToTmdb(language),
      },
    }),

  getMovieDetails: (movieId: number, language: string) =>
    apiClient.get<MovieDetails>(`/movie/${movieId}`, {
      params: {
        language: mapLanguageToTmdb(language),
      },
    }),

  getMovieImages: (movieId: number) =>
    apiClient.get<MovieImagesResponse>(`/movie/${movieId}/images`, {
      params: {
        include_image_language: 'en,null',
      },
    }),
  getMovieCredits: (movieId: number, language: string) =>
    apiClient.get<MovieCreditsResponse>(`/movie/${movieId}/credits`, {
      params: {
        language: mapLanguageToTmdb(language),
      },
    }),
};
