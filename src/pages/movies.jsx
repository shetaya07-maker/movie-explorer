import { useEffect, useState } from "react";
import { getGenres, searchMovies, discoverMovies } from "../api";
import Loading from "../components/loading";
import MovieList from "../components/movieList";
import SearchBar from "../components/searchBar";
import GenreFilter from "../components/genreFilter";
import SortDropdown from "../components/sortDropdown";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("popularity");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadGenres() {
      try {
        const data = await getGenres();
        setGenres(data);
      } catch (error) {
        setError("Failed to load genres");
      }
    }
    loadGenres();
  }, []);

  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      try {
        let results;
        if (search) {
          results = await searchMovies(search, page);
        } else {
          results = await discoverMovies(genre, page);
        }

        if (page === 1) {
          setMovies(results);
        } else {
          setMovies((old) => [...old, ...results]);
        }
        setError("");
      } catch (error) {
        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    }
    loadMovies();
  }, [search, genre, page]);

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleGenre(id) {
    setGenre(id);
    setPage(1);
  }

  const sortedMovies = [...movies].sort((a, b) => {
    if (sort === "rating") return b.vote_average - a.vote_average;
    if (sort === "releaseDate")
      return (b.release_date || "").localeCompare(a.release_date || "");
    return b.popularity - a.popularity;
  });

  return (
    <div className="page-shell px-6 py-6">
      <h1 className="text-3xl font-bold mb-4">Explore Movies</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="flex-1">
          <SearchBar search={search} onSearch={handleSearch} />
        </div>
        <SortDropdown sort={sort} onSort={setSort} />
      </div>
      <div className="mb-6">
        <GenreFilter genres={genres} selected={genre} onSelect={handleGenre} />
      </div>

      {error && <p className="text-center text-red-400 py-4">{error}</p>}

      {loading && page === 1 ? (
        <Loading />
      ) : (
        <>
          <MovieList movies={sortedMovies} />
          {movies.length > 0 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setPage(page + 1)}
                className="bg-[#e5b817] text-black font-semibold px-6 py-2 rounded-lg"
              >
                {loading ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Movies;
