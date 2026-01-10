'use client';

interface TimelineData {
  label: string;
  value: number;
}

interface TimelineChartProps {
  data: TimelineData[];
  title: string;
}

export default function TimelineChart({ data, title }: TimelineChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-6">
      <h3 className="font-semibold text-text-primary mb-4">{title}</h3>
      <div className="flex items-end justify-between gap-2 h-40">
        {data.map((item) => (
          <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex flex-col items-center justify-end h-32">
              <span className="text-xs font-semibold text-text-primary mb-1">{item.value}</span>
              <div
                className="w-full max-w-8 bg-primary rounded-t-lg transition-all duration-500"
                style={{ height: `${(item.value / max) * 100}%` }}
              />
            </div>
            <span className="text-xs text-text-muted">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
