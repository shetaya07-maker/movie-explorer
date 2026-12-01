import { Link } from "react-router-dom";

function EmptyState() {
  return (
    <div className="text-center py-20">
      <p className="text-[#a0a6b5] text-lg mb-4">
        You haven't added any favorites yet.
      </p>
      <Link
        to="/movies"
        className="bg-[#e5b817] text-black font-semibold px-5 py-2 rounded-lg"
      >
        Explore Movies
      </Link>
    </div>
  );
}

export default EmptyState;
