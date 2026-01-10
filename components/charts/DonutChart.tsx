'use client';

interface DonutData {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutData[];
  title: string;
}

export default function DonutChart({ data, title }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cumulativePercent = 0;

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-6">
      <h3 className="font-semibold text-text-primary mb-4">{title}</h3>
      <div className="flex items-center gap-6">
        {/* SVG Donut */}
        <div className="relative w-32 h-32">
          <svg viewBox="-1 -1 2 2" className="w-full h-full -rotate-90">
            {data.map((item) => {
              const percent = item.value / total;
              const [startX, startY] = getCoordinatesForPercent(cumulativePercent);
              cumulativePercent += percent;
              const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
              const largeArcFlag = percent > 0.5 ? 1 : 0;
              const pathData = `M ${startX} ${startY} A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY} L 0 0`;
              return <path key={item.label} d={pathData} fill={item.color} />;
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-bg-card rounded-full flex items-center justify-center">
              <span className="text-lg font-bold text-text-primary">{total}</span>
            </div>
          </div>
        </div>
        {/* Legend */}
        <div className="flex-1 space-y-2">
          {data.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-text-muted flex-1">{item.label}</span>
              <span className="text-sm font-semibold text-text-primary">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
