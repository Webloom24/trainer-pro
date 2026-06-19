function MetricCard({ title, value, subtitle }) {
  return (
    <div className="bg-dark-card p-4 rounded-lg border border-dark-input">
      <p className="text-gray-400 text-sm mb-2">{title}</p>
      <p className="text-2xl font-bold text-brand-blue mb-1">{value}</p>
      {subtitle && <p className="text-gray-500 text-xs">{subtitle}</p>}
    </div>
  );
}

export default MetricCard;
