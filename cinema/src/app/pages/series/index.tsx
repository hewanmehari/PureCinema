import { useEffect, useState } from "react";
import MovieList from "../../components/MovieList";
import GenreFilter from "../../components/GenreFilter";
import SortDropdown from "@/app/components/SortDropDown";
import Loader from "../../components/Loader";
import { getAllTVGenres, getSeriesByGenre, getSeriesSorted } from "@/app/utils/tmdbApi";
import { Movie } from "@/app/types/tmdb";

const sortOptions = [
  { label: "Latest", value: "first_air_date.desc" },
  { label: "Oldest", value: "first_air_date.asc" },
  { label: "Rating ↑", value: "vote_average.desc" },
  { label: "Rating ↓", value: "vote_average.asc" },
];

export default function SeriesPage() {
  const [series, setSeries] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [sort, setSort] = useState("first_air_date.desc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllTVGenres().then(setGenres);
  }, []);

  useEffect(() => {
    setLoading(true);
    const fetch = selectedGenre
      ? getSeriesByGenre(selectedGenre, sort)
      : getSeriesSorted(sort);
    fetch.then((data) => {
      setSeries(data);
      setLoading(false);
    });
  }, [selectedGenre, sort]);

  return (
    <div className="py-6 px-5 md:px-12 max-w-[1600px] mx-auto">
      <h1 className="text-white text-3xl font-bold mb-7">Series</h1>
      <GenreFilter genres={genres} selectedGenre={selectedGenre} onSelect={setSelectedGenre} />
      <SortDropdown value={sort} onChange={setSort} options={sortOptions} label="Sort by:" />
      {loading ? <Loader /> : <MovieList movies={series} />}
    </div>
  );
}