// One accent colour for each category.
const COLORS = {
  Plumbing: "#2563eb",
  Electrical: "#d97706",
  Cleaning: "#059669",
  "AC Repair": "#0891b2",
  Carpentry: "#9a3412",
};

export default function ProviderCard({ provider }) {
  const { name, category, city, rating } = provider;

  return (
    <article className="card" style={{ "--accent": COLORS[category] || "#4b5563" }}>
      <h2>{name}</h2>
      <span className="badge">{category}</span>
      <div className="details">
        <span>{city}</span>
        <span className="rating">Rating {rating.toFixed(1)}</span>
      </div>
    </article>
  );
}