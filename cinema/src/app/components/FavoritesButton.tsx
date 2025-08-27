import { useContext } from "react";
import { FavoritesContext } from "../context/FavouritesContext";
import { Movie } from "../types/tmdb";

type Props = {
  item: Movie;
  small?: boolean;
};

export default function FavoritesButton({ item, small }: Props) {
  const { isFavorite, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const fav = isFavorite(item.id);

  return (
    <button
      className={`ml-2 rounded-full border-none outline-none bg-transparent ${
        fav
          ? "text-[#e50914] bg-white"
          : "text-white bg-[#e50914] hover:bg-white hover:text-[#e50914]"
      } ${small ? "text-xl" : "text-2xl"} px-3 py-1 transition-colors`}
      onClick={e => {
        e.stopPropagation();
        fav ? removeFavorite(item.id) : addFavorite(item);
      }}
      aria-label={fav ? "Remove from favorites" : "Add to favorites"}
    >
      {fav ? "♥" : "♡"}
    </button>
  );
}