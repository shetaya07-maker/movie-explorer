import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails, IMG, IMG_BIG, NO_POSTER } from "../api";
import Loading from "../components/loading";
import ErrorMessage from "../components/errorMessage";
import FavoriteButton from "../components/favoriteButton";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovie() {
      setLoading(true);
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
        setError("");
      } catch (error) {
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    }
    getMovie();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return null;

  const poster = movie.poster_path ? IMG + movie.poster_path : NO_POSTER;
  const backdrop = movie.backdrop_path ? IMG_BIG + movie.backdrop_path : "";
  const genres = movie.genres.map((genre) => genre.name).join(", ");

  return (
    <div
      className="details-page bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(15,17,23,0.85), #0f1117), url(${backdrop})`,
      }}
    >
      <div className="px-6 py-10 flex flex-col md:flex-row gap-8">
        <img
          src={poster}
          alt={movie.title}
          className="w-64 rounded-xl self-center md:self-start"
        />
        <div>
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-[#a0a6b5] mb-1">Release date: {movie.release_date}</p>
          <p className="mb-1">Rating: {movie.vote_average.toFixed(1)}</p>
          <p className="mb-1">Runtime: {movie.runtime} minutes</p>
          <p className="mb-4">Genres: {genres}</p>
          <p className="mb-6 max-w-2xl">{movie.overview}</p>
          <div className="flex flex-wrap gap-4">
            <FavoriteButton movie={movie} />
            <Link
              to="/movies"
              className="bg-[#e5b817] text-black font-semibold px-5 py-2 rounded-lg"
            >
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
