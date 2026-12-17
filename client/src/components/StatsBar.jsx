export default function StatsBar({ stats }) {
  const items = [
    { label: 'Total Tasks', value: stats.total ?? 0, tone: 'neutral' },
    { label: 'Open', value: stats.open ?? 0, tone: 'open' },
    { label: 'In Progress', value: stats.inProgress ?? 0, tone: 'progress' },
    { label: 'Resolved', value: stats.resolved ?? 0, tone: 'resolved' },
    { label: 'Critical Active', value: stats.critical ?? 0, tone: 'critical' },
  ];

  return (
    <section className="stats-grid" aria-label="Task summary">
      {items.map((item) => (
        <div key={item.label} className={`stat-card stat-${item.tone}`}>
          <span className="stat-label">{item.label}</span>
          <strong className="stat-value">{item.value}</strong>
        </div>
      ))}
    </section>
  );
}
