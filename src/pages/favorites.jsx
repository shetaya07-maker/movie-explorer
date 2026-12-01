import { useEffect, useState } from "react";
import { getFavorites } from "../favorites";
import MovieList from "../components/movieList";
import EmptyState from "../components/emptyState";

function Favorites() {
  const [favorites, setFavorites] = useState(getFavorites());

  useEffect(() => {
    function syncFavorites() {
      setFavorites(getFavorites());
    }
    window.addEventListener("favoritesChanged", syncFavorites);
    return () => window.removeEventListener("favoritesChanged", syncFavorites);
  }, []);

  return (
    <div className="page-shell px-6 py-6">
      <h1 className="text-3xl font-bold mb-4">
        My Favorites ({favorites.length})
      </h1>
      {favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <MovieList movies={favorites} />
      )}
    </div>
  );
}

export default Favorites;
