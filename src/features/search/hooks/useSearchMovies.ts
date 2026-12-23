import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Genre, Movie, MovieFilters } from '../../movies/types/movie.types';
import { moviesApi } from '../../movies/api/moviesApi';

export const DEFAULT_FILTERS: MovieFilters = {
  genreId: null,
  region: null,
  year: null,
  sortBy: 'popularity.desc',
};

const DEBOUNCE_MS = 400;

export const useSearchMovies = () => {
  const { i18n } = useTranslation();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filters, setFilters] = useState<MovieFilters>(DEFAULT_FILTERS);
  const [genres, setGenres] = useState<Genre[]>([]);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestIdRef = useRef(0);

  useEffect(() => {
    const trimmed = query.trim();
    const timer = setTimeout(() => {
      if (trimmed !== debouncedQuery) {
        setIsLoading(true);
        setDebouncedQuery(trimmed);
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query, debouncedQuery]);

  useEffect(() => {
    moviesApi
      .getGenres(i18n.language)
      .then(res => setGenres(res.genres))
      .catch(() => {});
  }, [i18n.language]);

  const hasActiveFilters =
    filters.genreId !== null ||
    filters.region !== null ||
    filters.year !== null ||
    filters.sortBy !== DEFAULT_FILTERS.sortBy;

  const fetchPage = useCallback(
    async (targetPage: number, append: boolean) => {
      const currentRequestId = ++requestIdRef.current;

      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
        setError(null);
      }

      try {
        const data = debouncedQuery
          ? await moviesApi.searchMovies(
              debouncedQuery,
              targetPage,
              i18n.language,
            )
          : await moviesApi.discoverMovies(filters, targetPage, i18n.language);

        if (currentRequestId !== requestIdRef.current) {
          return;
        }

        setPage(data.page);
        setTotalPages(data.total_pages);
        setMovies(prev => {
          if (!append) {
            return data.results;
          }
          const seen = new Set(prev.map(m => m.id));
          return [...prev, ...data.results.filter(m => !seen.has(m.id))];
        });
      } catch (err) {
        if (currentRequestId !== requestIdRef.current) {
          return;
        }
        if (!append) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    },
    [debouncedQuery, filters, i18n.language],
  );

  useEffect(() => {
    fetchPage(1, false);
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || page >= totalPages) {
      return;
    }
    fetchPage(page + 1, true);
  }, [isLoading, isLoadingMore, page, totalPages, fetchPage]);

  const applyFilters = useCallback((nextFilters: MovieFilters) => {
    setIsLoading(true);
    setQuery('');
    setDebouncedQuery('');
    setFilters(nextFilters);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const isSearching = isLoading || query.trim() !== debouncedQuery;

  return {
    query,
    setQuery,
    filters,
    genres,
    movies,
    isLoading,
    isSearching,
    isLoadingMore,
    error,
    hasActiveFilters,
    loadMore,
    applyFilters,
    resetFilters,
    retry: () => fetchPage(1, false),
  };
};
