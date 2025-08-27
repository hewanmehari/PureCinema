import Link from "next/link";
import { Movie } from "../types/tmdb";
import StarRating from "./StarRating";
import FavoritesButton from "./FavoritesButton";

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  return (
    <div className="bg-[#222] rounded-lg overflow-hidden w-[180px] shadow-lg flex flex-col relative group">
      <Link href={`/movies/${movie.id}`}>
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "/images/placeholder.jpg"
          }
          alt={movie.title || movie.name}
          className="w-full h-[270px] object-cover transition group-hover:scale-105"
        />
      </Link>
      <div className="p-3 flex flex-col gap-2">
        <h4 className="text-white font-semibold text-[1.08rem] line-clamp-1">{movie.title || movie.name}</h4>
        <div className="flex items-center gap-2 text-xs text-gray-300">
          <span>{movie.release_date?.slice(0, 4)}</span>
          <StarRating rating={movie.vote_average / 2} />
        </div>
        <FavoritesButton item={movie} small />
      </div>
    </div>
  );
}