function GenreFilter({ genres, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect("")}
        className={`px-3 py-1 rounded-full ${
          selected === "" ? "bg-[#e5b817] text-black" : "bg-[#1c202b]"
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelect(genre.id)}
          className={`px-3 py-1 rounded-full ${
            selected === genre.id ? "bg-[#e5b817] text-black" : "bg-[#1c202b]"
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
