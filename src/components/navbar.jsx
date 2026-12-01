import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="site-nav bg-[#1c202b] px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-[#f5c518] text-2xl font-bold site-logo">
        Movie Explorer
      </Link>
      <div className="nav-links flex gap-6 items-center">
        <NavLink to="/" className="hover:text-[#f5c518]">
          Home
        </NavLink>
        <NavLink to="/movies" className="hover:text-[#f5c518]">
          Movies
        </NavLink>
        <NavLink to="/favorites" className="hover:text-[#f5c518]">
          Favorites
        </NavLink>
        <NavLink to="/movies" title="Search" className="hover:text-[#f5c518]">
          Search
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
