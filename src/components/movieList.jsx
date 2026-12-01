import MovieCard from "./movieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p className="text-center text-[#a0a6b5] py-10">No movies found</p>;
  }

  return (
    <div className="movie-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
