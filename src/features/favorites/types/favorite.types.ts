import { CastMember, MovieDetails } from '../../movies/types/movie.types';

export interface FavoriteMovie extends MovieDetails {
  images: string[];
  cast: CastMember[];
  addedAt: number;
}

export interface PendingFavoriteOp {
  type: 'add' | 'remove';
  movieId: number;
  movie?: FavoriteMovie;
  timestamp: number;
}
