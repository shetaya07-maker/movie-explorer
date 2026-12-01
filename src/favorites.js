const KEY = "favorites";

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (error) {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().some((movie) => movie.id === id);
}

export function toggleFavorite(movie) {
  let favorites = getFavorites();
  if (favorites.some((item) => item.id === movie.id)) {
    favorites = favorites.filter((item) => item.id !== movie.id);
  } else {
    favorites.push(movie);
  }
  localStorage.setItem(KEY, JSON.stringify(favorites));
  window.dispatchEvent(new Event("favoritesChanged"));
  return favorites;
}
