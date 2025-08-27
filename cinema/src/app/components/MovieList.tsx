import { Movie } from "../types/tmdb";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  title?: string;
};

export default function MovieList({ movies, title }: Props) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="my-6">
      {title && <h2 className="text-2xl font-bold text-white mb-5">{title}</h2>}
      <div className="flex flex-wrap gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}