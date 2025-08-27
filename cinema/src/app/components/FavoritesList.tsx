import { useContext } from "react";
import { FavoritesContext } from "../context/FavouritesContext";
import MovieList from "./MovieList";

export default function FavoritesList() {
  const { favorites } = useContext(FavoritesContext);

  if (!favorites.length)
    return <p className="text-white text-lg py-10">You haven't added any favorites yet.</p>;

  return <MovieList movies={favorites} title="Your Favorites" />;
}