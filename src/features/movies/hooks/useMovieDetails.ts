import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { CastMember, MovieDetails } from '../types/movie.types';
import { moviesApi } from '../api/moviesApi';
import { useFavoritesStore } from '../../favorites/store/useFavoritesStore';

const MAX_CAROUSEL_IMAGES = 10;
const MAX_CAST_MEMBERS = 15;

export const useMovieDetails = (movieId: number) => {
  const { i18n } = useTranslation();
  const cachedFavorite = useFavoritesStore(s => s.favorites[movieId]);
  const updateCachedFavorite = useFavoritesStore(s => s.updateCachedFavorite);

  const [movie, setMovie] = useState<MovieDetails | null>(
    cachedFavorite ?? null,
  );
  const [images, setImages] = useState<string[]>(cachedFavorite?.images ?? []);
  const [cast, setCast] = useState<CastMember[]>(cachedFavorite?.cast ?? []);
  const [isLoading, setIsLoading] = useState(!cachedFavorite);
  const [error, setError] = useState<string | null>(null);

  const loadDetails = useCallback(async () => {
    const localSnapshot = useFavoritesStore.getState().favorites[movieId];
    if (!localSnapshot) {
      setIsLoading(true);
    }
    setError(null);

    try {
      const [detailsData, imagesData, creditsData] = await Promise.all([
        moviesApi.getMovieDetails(movieId, i18n.language),
        moviesApi.getMovieImages(movieId).catch(() => null),
        moviesApi.getMovieCredits(movieId, i18n.language).catch(() => null),
      ]);

      const rawPaths: string[] = [];
      if (detailsData.backdrop_path) {
        rawPaths.push(detailsData.backdrop_path);
      }
      if (imagesData?.backdrops?.length) {
        imagesData.backdrops.forEach(img => rawPaths.push(img.file_path));
      }
      if (rawPaths.length === 0 && detailsData.poster_path) {
        rawPaths.push(detailsData.poster_path);
      }

      const uniquePaths = Array.from(new Set(rawPaths)).slice(
        0,
        MAX_CAROUSEL_IMAGES,
      );
      const castList = (creditsData?.cast ?? []).slice(0, MAX_CAST_MEMBERS);

      setMovie(detailsData);
      setImages(uniquePaths);
      setCast(castList);

      if (localSnapshot) {
        updateCachedFavorite({
          ...detailsData,
          images: uniquePaths,
          cast: castList,
          addedAt: localSnapshot.addedAt,
        });
      }
    } catch (err) {
      if (localSnapshot) {
        setMovie(localSnapshot);
        setImages(localSnapshot.images);
        setCast(localSnapshot.cast);
        setError(null);
      } else {
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
    } finally {
      setIsLoading(false);
    }
  }, [movieId, i18n.language, updateCachedFavorite]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  return {
    movie,
    images,
    cast,
    isLoading,
    error,
    retry: loadDetails,
  };
};
