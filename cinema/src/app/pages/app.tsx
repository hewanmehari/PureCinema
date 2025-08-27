import type { AppProps } from "next/app";
import "../styles/globals.css";
import Navbar from "../components/Navbar";
import { FavoritesProvider } from "../context/FavouritesContext";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <FavoritesProvider>
      <div className="bg-[#181818] min-h-screen">
        <Navbar />
        <Component {...pageProps} />
      </div>
    </FavoritesProvider>
  );
}