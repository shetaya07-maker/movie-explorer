function SortDropdown({ sort, onSort }) {
  return (
    <select
      value={sort}
      onChange={(e) => onSort(e.target.value)}
      className="bg-[#1c202b] text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#f5c518]"
    >
      <option value="popularity">Popularity</option>
      <option value="rating">Rating</option>
      <option value="releaseDate">Release Date</option>
    </select>
  );
}

export default SortDropdown;
