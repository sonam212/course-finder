function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search courses..."
      value={value}
      onChange={onChange}
      style={{
        padding: "8px",
        width: "100%",
        marginBottom: "20px"
      }}
    />
  );
}

export default SearchBar;
