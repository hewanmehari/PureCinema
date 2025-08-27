import { Movie } from "../types/tmdb";
import FavoritesButton from "./FavoritesButton";

type Props = {
  movie: Movie;
};

export default function HeroBanner({ movie }: Props) {
  return (
    <section
      className="relative h-[60vh] flex items-center"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-r from-[#181818]/95 to-transparent"></div>
      <div className="relative z-10 max-w-2xl pl-14 py-8 text-white space-y-6">
        <h1 className="text-4xl font-extrabold font-poppins">{movie.title || movie.name}</h1>
        <div className="flex gap-6 items-center text-lg text-gray-200 font-semibold">
          <span>⭐ {movie.vote_average}</span>
          <span>{movie.release_date?.slice(0, 4)}</span>
          <span className="uppercase">{movie.original_language}</span>
        </div>
        <p className="text-base text-gray-300 line-clamp-4">{movie.overview}</p>
        <div className="flex gap-4 mt-4">
          <button className="bg-[#e50914] text-white font-poppins font-medium text-base px-12 py-4 rounded hover:bg-red-600 transition-colors">WATCH</button>
          <FavoritesButton item={movie} />
        </div>
      </div>
    </section>
  );
}