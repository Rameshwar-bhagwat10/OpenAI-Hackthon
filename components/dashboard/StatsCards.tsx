import Card, { CardBody } from '@/components/ui/Card';
import { DashboardStats } from './mockDashboardData';

interface StatsCardsProps {
  stats: DashboardStats;
}

const statConfig = [
  {
    key: 'totalReports' as const,
    label: 'Total Reports',
    icon: '📋',
    color: 'bg-sky-100 text-sky-600',
  },
  {
    key: 'highRiskZones' as const,
    label: 'High Risk Zones',
    icon: '🔴',
    color: 'bg-red-100 text-red-600',
  },
  {
    key: 'activeAlerts' as const,
    label: 'Active Alerts',
    icon: '🚨',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    key: 'lastHourReports' as const,
    label: 'Last Hour',
    icon: '⏱️',
    color: 'bg-emerald-100 text-emerald-600',
  },
];

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statConfig.map((stat) => (
        <Card key={stat.key} hover>
          <CardBody className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-text-muted mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-text-primary">
                  {stats[stat.key]}
                </p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <span className="text-lg">{stat.icon}</span>
              </div>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
