function SearchProjects(props) {
  const { search, setSearch } = props;

  return (
    <div className="search">
      <input
        type="text"
        placeholder="Search Projects"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </div>
  );
}

export default SearchProjects;