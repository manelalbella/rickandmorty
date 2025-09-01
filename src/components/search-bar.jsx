

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
    </div>
  );
};

export default SearchBar;
