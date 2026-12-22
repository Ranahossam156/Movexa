import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { FavoriteMovie } from '../types/favorite.types';
import {
  CastMember,
  Movie,
  MovieDetails,
} from '../../movies/types/movie.types';
import { moviesApi } from '../../movies/api/moviesApi';

const buildFallbackFavorite = (movie: Movie): FavoriteMovie => ({
  ...movie,
  genres: [],
  runtime: null,
  tagline: null,
  original_language: 'en',
  vote_count: 0,
  images: movie.backdrop_path
    ? [movie.backdrop_path]
    : movie.poster_path
    ? [movie.poster_path]
    : [],
  cast: [],
  addedAt: Date.now(),
});

export const useFavoriteToggle = () => {
  const { i18n } = useTranslation();
  const favorites = useFavoritesStore(s => s.favorites);
  const addFavorite = useFavoritesStore(s => s.addFavorite);
  const removeFavorite = useFavoritesStore(s => s.removeFavorite);
  const updateCachedFavorite = useFavoritesStore(s => s.updateCachedFavorite);

  const isFavorite = useCallback(
    (movieId: number) => Boolean(favorites[movieId]),
    [favorites],
  );

  const toggleFavoriteFromDetails = useCallback(
    async (movie: MovieDetails, images: string[], cast: CastMember[]) => {
      if (favorites[movie.id]) {
        await removeFavorite(movie.id);
      } else {
        await addFavorite({
          ...movie,
          images,
          cast,
          addedAt: Date.now(),
        });
      }
    },
    [favorites, addFavorite, removeFavorite],
  );

  const toggleFavoriteFromCard = useCallback(
    async (movie: Movie) => {
      if (favorites[movie.id]) {
        await removeFavorite(movie.id);
        return;
      }

      const initial = buildFallbackFavorite(movie);
      await addFavorite(initial);

      try {
        const [details, imagesRes, creditsRes] = await Promise.all([
          moviesApi.getMovieDetails(movie.id, i18n.language),
          moviesApi.getMovieImages(movie.id).catch(() => null),
          moviesApi.getMovieCredits(movie.id, i18n.language).catch(() => null),
        ]);

        const rawPaths: string[] = [];
        if (details.backdrop_path) {
          rawPaths.push(details.backdrop_path);
        }
        imagesRes?.backdrops?.forEach(img => rawPaths.push(img.file_path));
        if (rawPaths.length === 0 && details.poster_path) {
          rawPaths.push(details.poster_path);
        }

        await updateCachedFavorite({
          ...details,
          images: Array.from(new Set(rawPaths)).slice(0, 10),
          cast: (creditsRes?.cast ?? []).slice(0, 15),
          addedAt: initial.addedAt,
        });
      } catch {}
    },
    [
      favorites,
      addFavorite,
      removeFavorite,
      updateCachedFavorite,
      i18n.language,
    ],
  );

  return {
    isFavorite,
    toggleFavoriteFromDetails,
    toggleFavoriteFromCard,
  };
};
