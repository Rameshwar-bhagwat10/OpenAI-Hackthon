export default function MapLegend() {
  const legendItems = [
    { color: 'bg-red-500', label: 'High Risk' },
    { color: 'bg-orange-500', label: 'Medium Risk' },
    { color: 'bg-emerald-500', label: 'Low Risk' },
  ];

  return (
    <div className="bg-bg-card/95 backdrop-blur-sm rounded-xl border border-border shadow-soft p-3">
      <h4 className="text-xs font-semibold text-text-primary mb-2 uppercase tracking-wide">
        Risk Level
      </h4>
      <div className="space-y-1.5">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${item.color}`} />
            <span className="text-sm text-text-muted">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
