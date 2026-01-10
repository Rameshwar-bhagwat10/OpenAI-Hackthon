'use client';

interface BarData {
  label: string;
  value: number;
  color?: string;
}

interface HazardBarChartProps {
  data: BarData[];
  title: string;
  maxValue?: number;
}

const defaultColors = ['#0369a1', '#0d9488', '#f97316', '#ef4444', '#8b5cf6'];

export default function HazardBarChart({ data, title, maxValue }: HazardBarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-6">
      <h3 className="font-semibold text-text-primary mb-4">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className="text-sm text-text-muted w-28 truncate">{item.label}</span>
            <div className="flex-1 h-6 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  backgroundColor: item.color || defaultColors[index % defaultColors.length],
                }}
              />
            </div>
            <span className="text-sm font-semibold text-text-primary w-10 text-right">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
