const CATEGORIES = ["Semua", "Spiritual", "Health", "Learning", "Productivity", "Personal"];

function CategoryFilter({ value, onChange }) {
  return (
    <label className="category-filter">
      <span>Kategori</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </label>
  );
}

export default CategoryFilter;
