export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

export interface PaginatedMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}
export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number | null;
  tagline: string | null;
  original_language: string;
  origin_country?: string[];
  vote_count: number;
}

export interface MovieImage {
  file_path: string;
  aspect_ratio: number;
  width: number;
  height: number;
}

export interface MovieImagesResponse {
  id: number;
  backdrops: MovieImage[];
  posters: MovieImage[];
}
export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieCreditsResponse {
  id: number;
  cast: CastMember[];
}
export type MovieSortOption =
  | 'popularity.desc'
  | 'primary_release_date.desc'
  | 'vote_average.desc';

export interface MovieFilters {
  genreId: number | null;
  region: string | null;
  year: number | null;
  sortBy: MovieSortOption;
}

export interface GenresResponse {
  genres: Genre[];
}
