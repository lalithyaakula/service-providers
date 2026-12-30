export default function Filters({ q, category, categories, onSearch, onCategory, onClear }) {
  return (
    <div className="filters">
      <input
        type="search"
        aria-label="Search"
        placeholder="Search by name or city or category"
        value={q}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select
        aria-label="Category"
        value={category}
        onChange={(e) => onCategory(e.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      {(q || category) && (
        <button type="button" onClick={onClear}>Clear</button>
      )}
    </div>
  );
}
