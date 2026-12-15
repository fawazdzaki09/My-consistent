function SearchBar({ value, onChange }) {
  return (
    <label className="search-control">
      <span>Cari kebiasaan</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari berdasarkan nama..."
      />
    </label>
  );
}

export default SearchBar;
