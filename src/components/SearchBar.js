function SearchBar({ value, onChange }) {
  return (
    <header className="search-bar">
      <input
        type="text"
        placeholder="Search for countries..."
        aria-label="Search for countries"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </header>
  );
}

export default SearchBar;
