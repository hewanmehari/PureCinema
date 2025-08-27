import { useEffect, useState } from "react";
import HeroBanner from "../components/HeroBanner";
import MovieList from "../components/MovieList";
import LatestSection from "../components/LatestSection";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import { getTrending, getPopular, getLatest } from "../utils/tmdbApi";
import { Movie } from "../types/tmdb";

export default function Home() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [latest, setLatest] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [tr, pop, lat] = await Promise.all([
        getTrending(),
        getPopular(),
        getLatest(),
      ]);
      setTrending(tr);
      setPopular(pop);
      setLatest(lat);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <main className="pb-10 px-5 md:px-12 max-w-[1600px] mx-auto">
      {trending.length > 0 && <HeroBanner movie={trending[0]} />}
      <SearchBar />
      <LatestSection movies={latest.slice(0, 12)} title="Latest Movies & Series" />
      <MovieList movies={trending.slice(1, 13)} title="Trending Now" />
      <MovieList movies={popular.slice(0, 12)} title="Popular" />
    </main>
  );
}