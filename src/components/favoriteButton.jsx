import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "../favorites";

function FavoriteButton({ movie }) {
  const [favorite, setFavorite] = useState(isFavorite(movie.id));

  useEffect(() => {
    function syncFavorite() {
      setFavorite(isFavorite(movie.id));
    }
    window.addEventListener("favoritesChanged", syncFavorite);
    return () => window.removeEventListener("favoritesChanged", syncFavorite);
  }, [movie.id]);

  return (
    <button
      onClick={() => toggleFavorite(movie)}
      className={`font-semibold px-5 py-2 rounded-lg ${
        favorite ? "bg-[#1c202b] text-[#f5c518]" : "bg-[#e5b817] text-black"
      }`}
    >
      {favorite ? "Remove from Favorites" : "Add to Favorites"}
    </button>
  );
}

export default FavoriteButton;
