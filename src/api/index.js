import axios from "axios";

export const IMG = "https://image.tmdb.org/t/p/w500";
export const IMG_BIG = "https://image.tmdb.org/t/p/w1280";
export const NO_POSTER = "https://placehold.co/500x750?text=No+Poster";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export const getPopularMovies = async () => {
  const response = await tmdb.get("/movie/popular");
  return response.data.results;
};

export const getNowPlayingMovies = async () => {
  const response = await tmdb.get("/movie/now_playing");
  return response.data.results;
};

export const getGenres = async () => {
  const response = await tmdb.get("/genre/movie/list");
  return response.data.genres;
};

export const searchMovies = async (searchTerm, page = 1) => {
  const response = await tmdb.get("/search/movie", {
    params: { query: searchTerm, page: page },
  });
  return response.data.results;
};

export const discoverMovies = async (genreId, page = 1) => {
  const response = await tmdb.get("/discover/movie", {
    params: { with_genres: genreId, page: page },
  });
  return response.data.results;
};

export const getMovieDetails = async (id) => {
  const response = await tmdb.get(`/movie/${id}`);
  return response.data;
};

export default tmdb;
