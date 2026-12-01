import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IMG, NO_POSTER } from "../api";
import { isFavorite, toggleFavorite } from "../favorites";

function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(isFavorite(movie.id));
  const poster = movie.poster_path ? IMG + movie.poster_path : NO_POSTER;
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";

  useEffect(() => {
    function syncFavorite() {
      setFavorite(isFavorite(movie.id));
    }
    window.addEventListener("favoritesChanged", syncFavorite);
    return () => window.removeEventListener("favoritesChanged", syncFavorite);
  }, [movie.id]);

  function handleFavorite(event) {
    event.preventDefault();
    toggleFavorite(movie);
  }

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="movie-card bg-[#1c202b] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300"
    >
      <div className="relative">
        <img src={poster} alt={movie.title} className="w-full" />
        <button
          onClick={handleFavorite}
          title={favorite ? "Remove from Favorites" : "Add to Favorites"}
          className="favorite-toggle absolute top-2 right-2 bg-black/60 rounded-full px-3 py-1 text-sm"
        >
          {favorite ? "Favorited" : "Favorite"}
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-semibold truncate">{movie.title}</h3>
        <p className="text-[#a0a6b5] text-sm">
          {year} | Rating: {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </Link>
  );
}

export default MovieCard;
