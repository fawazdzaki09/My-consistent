function StatCard({ title, value, icon, accent = "blue" }) {
  return (
    <article className={`stat-card stat-card-${accent}`}>
      <span className="stat-card-icon" aria-hidden="true"><img src={icon} alt="" /></span>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}

export default StatCard;
