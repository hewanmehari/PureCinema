import { Movie } from "../types/tmdb";
import MovieList from "./MovieList";

type Props = {
  movies: Movie[];
  title?: string;
};

export default function LatestSection({ movies, title }: Props) {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-extrabold text-white mb-5">{title || "Latest Releases"}</h2>
      <MovieList movies={movies} />
    </section>
  );
}