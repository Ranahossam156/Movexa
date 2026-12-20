import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CastMember,
  MovieDetails,
} from '../../features/movies/types/movie.types';
import { moviesApi } from '../../features/movies/api/moviesApi';

const MAX_CAROUSEL_IMAGES = 10;
const MAX_CAST_MEMBERS = 15;

export const useMovieDetails = (movieId: number) => {
  const { i18n } = useTranslation();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetails = useCallback(async () => {
    setIsLoading(true);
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

      setMovie(detailsData);
      setImages(uniquePaths);
      setCast((creditsData?.cast ?? []).slice(0, MAX_CAST_MEMBERS));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, [movieId, i18n.language]);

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
