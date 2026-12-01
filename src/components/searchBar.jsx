function SearchBar({ search, onSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search for movies......"
      className="w-full bg-[#1c202b] text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#f5c518]"
    />
  );
}

export default SearchBar;
