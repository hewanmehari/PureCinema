import axios from "axios";
import { Movie } from "../types/tmdb";

// Set your TMDB API key in .env.local as TMDB_API_KEY
const TMDB_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_KEY,
    language: "en-US",
  },
});

// Trending movies and series (daily)
export async function getTrending(): Promise<Movie[]> {
  const res = await api.get("/trending/all/day");
  return res.data.results;
}

// Popular movies
export async function getPopular(): Promise<Movie[]> {
  const res = await api.get("/movie/popular");
  return res.data.results;
}

// Latest movies/series (sorted by release date descending)
export async function getLatest(): Promise<Movie[]> {
  const res = await api.get("/discover/movie", {
    params: {
      sort_by: "release_date.desc",
      "release_date.lte": new Date().toISOString().split("T")[0],
    },
  });
  return res.data.results;
}

// Get all movie genres
export async function getAllGenres(): Promise<{ id: number; name: string }[]> {
  const res = await api.get("/genre/movie/list");
  return res.data.genres;
}

// Get all TV genres
export async function getAllTVGenres(): Promise<{ id: number; name: string }[]> {
  const res = await api.get("/genre/tv/list");
  return res.data.genres;
}

// Movies by genre and sort
export async function getMoviesByGenre(
  genreId: number,
  sort: string
): Promise<Movie[]> {
  const res = await api.get("/discover/movie", {
    params: {
      with_genres: genreId,
      sort_by: sort,
    },
  });
  return res.data.results;
}

// Movies sorted (no genre filter)
export async function getMoviesSorted(sort: string): Promise<Movie[]> {
  const res = await api.get("/discover/movie", {
    params: { sort_by: sort },
  });
  return res.data.results;
}

// Series by genre and sort
export async function getSeriesByGenre(
  genreId: number,
  sort: string
): Promise<Movie[]> {
  const res = await api.get("/discover/tv", {
    params: {
      with_genres: genreId,
      sort_by: sort,
    },
  });
  return res.data.results;
}

// Series sorted (no genre filter)
export async function getSeriesSorted(sort: string): Promise<Movie[]> {
  const res = await api.get("/discover/tv", {
    params: { sort_by: sort },
  });
  return res.data.results;
}

// Get movie details
export async function getMovieDetails(id: string): Promise<Movie> {
  const res = await api.get(`/movie/${id}`);
  return res.data;
}

// Get series details
export async function getSeriesDetails(id: string): Promise<Movie> {
  const res = await api.get(`/tv/${id}`);
  return res.data;
}

// Get movie trailer (returns the first YouTube trailer URL)
export async function getMovieTrailer(id: string): Promise<string | null> {
  const res = await api.get(`/movie/${id}/videos`);
  const trailer = res.data.results.find(
    (v: any) =>
      v.site === "YouTube" && v.type === "Trailer" && v.official === true
  );
  if (trailer) {
    return `https://www.youtube.com/embed/${trailer.key}`;
  }
  // fallback: any YouTube trailer
  const yt = res.data.results.find((v: any) => v.site === "YouTube" && v.type === "Trailer");
  return yt ? `https://www.youtube.com/embed/${yt.key}` : null;
}

// Get series trailer (returns the first YouTube trailer URL)
export async function getSeriesTrailer(id: string): Promise<string | null> {
  const res = await api.get(`/tv/${id}/videos`);
  const trailer = res.data.results.find(
    (v: any) =>
      v.site === "YouTube" && v.type === "Trailer" && v.official === true
  );
  if (trailer) {
    return `https://www.youtube.com/embed/${trailer.key}`;
  }
  // fallback: any YouTube trailer
  const yt = res.data.results.find((v: any) => v.site === "YouTube" && v.type === "Trailer");
  return yt ? `https://www.youtube.com/embed/${yt.key}` : null;
}

// Get similar movies
export async function getSimilarMovies(id: string): Promise<Movie[]> {
  const res = await api.get(`/movie/${id}/similar`);
  return res.data.results;
}

// Get similar series
export async function getSimilarSeries(id: string): Promise<Movie[]> {
  const res = await api.get(`/tv/${id}/similar`);
  return res.data.results;
}

// Search movies and series
export async function searchMoviesAndSeries(query: string): Promise<Movie[]> {
  const res = await api.get("/search/multi", {
    params: { query },
  });
  // Filter only movies and TV
  return res.data.results.filter(
    (item: any) => item.media_type === "movie" || item.media_type === "tv"
  );
}