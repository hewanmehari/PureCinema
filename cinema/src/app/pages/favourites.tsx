import FavoritesButton from "../components/FavoritesButton";
import FavoritesList from "../components/FavoritesList";

export default function FavoritesPage() {
  return (
    <div className="py-8 px-5 md:px-12 max-w-[1600px] mx-auto">
      <h1 className="text-white text-3xl font-bold mb-5">My List</h1>
      <FavoritesList />
    </div>
  );
}