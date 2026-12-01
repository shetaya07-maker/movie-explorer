import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPopularMovies, getNowPlayingMovies, IMG_BIG } from "../api";
import Loading from "../components/loading";
import ErrorMessage from "../components/errorMessage";
import MovieCard from "../components/movieCard";

function Home() {
  const [popular, setPopular] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies() {
      try {
        const popularMovies = await getPopularMovies();
        const trendingMovies = await getNowPlayingMovies();
        setPopular(popularMovies);
        setTrending(trendingMovies);
      } catch (error) {
        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    }
    getMovies();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (popular.length === 0) return <p className="text-center py-20">No movies found.</p>;

  const featured = popular[0];
  const year = (featured.release_date || "N/A").slice(0, 4);

  return (
    <div>
      <div
        className="featured-hero h-[420px] bg-cover bg-center flex items-end"
        style={{
          backgroundImage: `linear-gradient(to top, #0f1117, transparent), url(${IMG_BIG}${featured.backdrop_path})`,
        }}
      >
        <div className="p-6 max-w-2xl">
          <h1 className="text-4xl font-bold mb-2">{featured.title}</h1>
          <p className="text-[#a0a6b5] mb-2">
            {year} | Rating: {featured.vote_average.toFixed(1)}
          </p>
          <p className="mb-4 line-clamp-3">{featured.overview}</p>
          <Link
            to={`/movies/${featured.id}`}
            className="bg-[#e5b817] text-black font-semibold px-5 py-2 rounded-lg"
          >
            View Details
          </Link>
        </div>
      </div>

      <section className="content-section px-6 mt-8">
        <h2 className="text-2xl font-bold mb-4">Popular Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {popular.slice(1, 7).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="content-section px-6 mt-8">
        <h2 className="text-2xl font-bold mb-4">Trending Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trending.slice(0, 6).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
