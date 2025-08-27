import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import Loader from "../components/Loader";
import { searchMoviesAndSeries } from "../utils/tmdbApi";
import { Movie } from "../types/tmdb";

export default function SearchPage() {
  const router = useRouter();
  const { query } = router.query;
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    searchMoviesAndSeries(query as string).then((res) => {
      setResults(res);
      setLoading(false);
    });
  }, [query]);

  return (
    <div className="py-8 px-5 md:px-12 max-w-[1600px] mx-auto">
      <h1 className="text-white text-2xl font-bold mb-5">
        Search Results{query ? `: "${query}"` : ""}
      </h1>
      {loading ? <Loader /> : <MovieList movies={results} />}
      {!loading && results.length === 0 && (
        <p className="text-white text-lg">No results found.</p>
      )}
    </div>
  );
}