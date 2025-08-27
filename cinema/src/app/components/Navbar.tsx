import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 bg-[#121212] shadow-md">
      <div className="text-[#e50914] font-extrabold text-3xl tracking-wide font-poppins">
        <Link href="/">NETFLIX</Link>
      </div>
      <ul className="flex gap-8 items-center">
        <li>
          <Link href="/" className="text-white font-medium hover:text-[#e50914] transition-colors">Home</Link>
        </li>
        <li>
          <Link href="/movies" className="text-white font-medium hover:text-[#e50914] transition-colors">Movies</Link>
        </li>
        <li>
          <Link href="/series" className="text-white font-medium hover:text-[#e50914] transition-colors">Series</Link>
        </li>
        <li>
          <Link href="/favorites" className="text-white font-medium hover:text-[#e50914] transition-colors">My List</Link>
        </li>
      </ul>
      <Link href="/search" className="text-white text-2xl hover:text-[#e50914] transition-colors">🔍</Link>
    </nav>
  );
}