import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-body">

        <div className="input-group">

          <span className="input-group-text bg-white border-end-0">
            <FaSearch />
          </span>

          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Search students by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>
    </div>
  );
}

export default SearchBar;