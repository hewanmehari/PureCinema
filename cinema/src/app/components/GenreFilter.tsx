type Props = {
  genres: { id: number; name: string }[];
  selectedGenre: number | null;
  onSelect: (genreId: number | null) => void;
};

export default function GenreFilter({ genres, selectedGenre, onSelect }: Props) {
  return (
    <div className="flex gap-3 flex-wrap mb-4">
      <button
        className={`px-5 py-2 rounded-full border-2 font-medium transition-all ${
          selectedGenre === null
            ? "bg-[#e50914] text-white border-[#e50914]"
            : "bg-[#222] text-white border-[#222] hover:bg-[#e50914] hover:border-[#e50914]"
        }`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          className={`px-5 py-2 rounded-full border-2 font-medium transition-all ${
            selectedGenre === genre.id
              ? "bg-[#e50914] text-white border-[#e50914]"
              : "bg-[#222] text-white border-[#222] hover:bg-[#e50914] hover:border-[#e50914]"
          }`}
          onClick={() => onSelect(genre.id)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}