import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import VideoPlayer from "../../components/VideoPlayer";
import MovieList from "../../components/MovieList";
import { getSeriesDetails, getSeriesTrailer, getSimilarSeries } from "@/app/utils/tmdbApi";
import { Movie } from "@/app/types/tmdb";

export default function SeriesDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [series, setSeries] = useState<Movie | null>(null);
  const [trailer, setTrailer] = useState<string | null>(null);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      getSeriesDetails(id as string),
      getSeriesTrailer(id as string),
      getSimilarSeries(id as string),
    ]).then(([ser, tr, sim]) => {
      setSeries(ser);
      setTrailer(tr);
      setSimilar(sim);
      setLoading(false);
    });
  }, [id]);

  if (loading || !series) return <Loader />;

  return (
    <div className="px-5 md:px-12 max-w-[1200px] mx-auto py-9">
      <div className="flex flex-col md:flex-row gap-10">
        <img
          src={
            series.poster_path
              ? `https://image.tmdb.org/t/p/w500${series.poster_path}`
              : "/images/placeholder.jpg"
          }
          alt={series.name}
          className="w-[220px] rounded-lg shadow-lg"
        />
        <div>
          <h1 className="text-white text-3xl font-extrabold">{series.name}</h1>
          <div className="flex gap-5 text-gray-300 mt-2 mb-3">
            <span>{series.first_air_date?.slice(0, 4)}</span>
            <span>{series.number_of_seasons} Seasons</span>
            <span>⭐ {series.vote_average}</span>
          </div>
          <p className="text-gray-300 mb-5">{series.overview}</p>
          {trailer && (
            <VideoPlayer videoUrl={trailer} />
          )}
        </div>
      </div>
      <div className="mt-12">
        <MovieList movies={similar} title="Similar Series" />
      </div>
    </div>
  );
}