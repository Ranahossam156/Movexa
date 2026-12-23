import { apiClient } from '../../../core/api/apiClient';
import {
  MovieDetails,
  MovieImagesResponse,
  PaginatedMoviesResponse,
  MovieCreditsResponse,
  GenresResponse,
  MovieFilters,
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
  searchMovies: (query: string, page: number, language: string) =>
    apiClient.get<PaginatedMoviesResponse>('/search/movie', {
      params: {
        query,
        page,
        language: mapLanguageToTmdb(language),
        include_adult: 'false',
      },
    }),

  discoverMovies: (filters: MovieFilters, page: number, language: string) =>
    apiClient.get<PaginatedMoviesResponse>('/discover/movie', {
      params: {
        page,
        language: mapLanguageToTmdb(language),
        sort_by: filters.sortBy,
        with_genres: filters.genreId ?? undefined,
        with_origin_country: filters.region ?? undefined,
        primary_release_year: filters.year ?? undefined,
        include_adult: 'false',
      },
    }),

  getGenres: (language: string) =>
    apiClient.get<GenresResponse>('/genre/movie/list', {
      params: {
        language: mapLanguageToTmdb(language),
      },
    }),
};
