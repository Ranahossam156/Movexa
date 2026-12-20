import { create } from 'zustand';
import { moviesApi } from '../api/moviesApi';
import { Movie } from '../types/movie.types';

interface MoviesState {
  movies: Movie[];
  page: number;
  totalPages: number;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  error: string | null;
  loadMoreError: string | null;
  fetchMovies: (language: string) => Promise<void>;
  refreshMovies: (language: string) => Promise<void>;
  loadMoreMovies: (language: string) => Promise<void>;
}

const deduplicateMovies = (existing: Movie[], incoming: Movie[]): Movie[] => {
  const seen = new Set(existing.map(m => m.id));
  return [...existing, ...incoming.filter(m => !seen.has(m.id))];
};

export const useMoviesStore = create<MoviesState>((set, get) => ({
  movies: [],
  page: 1,
  totalPages: 1,
  isLoading: false,
  isRefreshing: false,
  isLoadingMore: false,
  error: null,
  loadMoreError: null,

  fetchMovies: async (language: string) => {
    set({ isLoading: true, error: null, loadMoreError: null });
    try {
      const data = await moviesApi.getPopularMovies(1, language);
      set({
        movies: data.results,
        page: data.page,
        totalPages: data.total_pages,
        isLoading: false,
      });
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      });
    }
  },

  refreshMovies: async (language: string) => {
    set({ isRefreshing: true, error: null, loadMoreError: null });
    try {
      const data = await moviesApi.getPopularMovies(1, language);
      set({
        movies: data.results,
        page: data.page,
        totalPages: data.total_pages,
        isRefreshing: false,
      });
    } catch (err) {
      set({
        isRefreshing: false,
        error:
          get().movies.length === 0
            ? err instanceof Error
              ? err.message
              : 'Unknown error'
            : null,
      });
    }
  },

  loadMoreMovies: async (language: string) => {
    const { isLoading, isRefreshing, isLoadingMore, page, totalPages } = get();
    if (isLoading || isRefreshing || isLoadingMore || page >= totalPages) {
      return;
    }

    const nextPage = page + 1;
    set({ isLoadingMore: true, loadMoreError: null });
    try {
      const data = await moviesApi.getPopularMovies(nextPage, language);
      set(state => ({
        movies: deduplicateMovies(state.movies, data.results),
        page: data.page,
        totalPages: data.total_pages,
        isLoadingMore: false,
      }));
    } catch (err) {
      set({
        isLoadingMore: false,
        loadMoreError: err instanceof Error ? err.message : 'Unknown error',
      });
    }
  },
}));
