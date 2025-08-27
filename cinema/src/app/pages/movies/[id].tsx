import { useEffect, useState } from "react";
import MovieList from "../../components/MovieList";
import GenreFilter from "../../components/GenreFilter";
import SortDropdown from "@/app/components/SortDropDown";
import Loader from "../../components/Loader";
import { getAllGenres, getMoviesByGenre, getMoviesSorted } from "../../utils/tmdbApi";
import { Movie } from "../../types/tmdb";

const sortOptions = [
  { label: "Latest", value: "release_date.desc" },
  { label: "Oldest", value: "release_date.asc" },
  { label: "Rating ↑", value: "vote_average.desc" },
  { label: "Rating ↓", value: "vote_average.asc" },
];

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [sort, setSort] = useState("release_date.desc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllGenres().then(setGenres);
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetch = selectedGenre
      ? getMoviesByGenre(selectedGenre, sort)
      : getMoviesSorted(sort);
    fetch.then((data) => {
      setMovies(data);
      setLoading(false);
    });
  }, [selectedGenre, sort]);

  return (
    <div className="py-6 px-5 md:px-12 max-w-[1600px] mx-auto">
      <h1 className="text-white text-3xl font-bold mb-7">Movies</h1>
      <GenreFilter genres={genres} selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
      <SortDropdown value={sort} onChange={setSort} options={sortOptions} label="Sort by:" />
      {loading ? <Loader /> : <MovieList movies={movies} />}
    </div>
  );
}