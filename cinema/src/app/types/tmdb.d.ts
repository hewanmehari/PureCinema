export interface Movie {
  id: number;
  title?: string;           // for movies
  name?: string;            // for series
  original_title?: string;
  original_name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;    // for movies
  first_air_date?: string;  // for series
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult?: boolean;
  original_language: string;
  runtime?: number;               // for movies
  number_of_seasons?: number;     // for series
  number_of_episodes?: number;    // for series
  media_type?: "movie" | "tv";
}

export interface Genre {
  id: number;
  name: string;
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface VideoResult {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official?: boolean;
  published_at?: string;
}