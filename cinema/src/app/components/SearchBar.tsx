import { useRouter } from "next/router";
import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <form className="flex justify-center my-8" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for movies or series..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="w-80 px-5 py-3 rounded-l bg-[#222] text-white border-none outline-none font-medium"
      />
      <button
        type="submit"
        className="bg-[#e50914] text-white font-poppins font-medium text-base px-8 py-3 rounded-r hover:bg-red-600 transition-colors"
      >
        Search
      </button>
    </form>
  );
}