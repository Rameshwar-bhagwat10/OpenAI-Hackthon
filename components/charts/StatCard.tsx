import { LucideIcon } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
  color?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, color = 'bg-primary/10 text-primary' }: StatCardProps) {
  return (
    <Card hover>
      <CardBody className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-text-muted mb-1">{title}</p>
            <p className="text-3xl font-bold text-text-primary">{value}</p>
            {trend && (
              <p className={`text-xs mt-1 ${trend.positive ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend.positive ? '↑' : '↓'} {trend.value}
              </p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
