import { FileText, AlertTriangle, Bell, Clock } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';
import { DashboardStats } from './mockDashboardData';

interface StatsCardsProps {
  stats: DashboardStats;
}

const statConfig = [
  { key: 'totalReports' as const, label: 'Total Reports', icon: FileText, color: 'bg-sky-100 text-sky-600' },
  { key: 'highRiskZones' as const, label: 'High Risk Zones', icon: AlertTriangle, color: 'bg-red-100 text-red-600' },
  { key: 'activeAlerts' as const, label: 'Active Alerts', icon: Bell, color: 'bg-orange-100 text-orange-600' },
  { key: 'lastHourReports' as const, label: 'Last Hour', icon: Clock, color: 'bg-emerald-100 text-emerald-600' },
];

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statConfig.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.key} hover>
            <CardBody className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-text-muted mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-text-primary">{stats[stat.key]}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
