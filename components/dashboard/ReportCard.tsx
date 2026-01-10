'use client';

import Link from 'next/link';
import { MapPin, Clock } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { DashboardReport } from './mockDashboardData';

interface ReportCardProps {
  report: DashboardReport;
  isSelected?: boolean;
  onClick?: () => void;
}

const riskBadgeVariant: Record<string, 'safe' | 'warning' | 'danger'> = {
  low: 'safe',
  medium: 'warning',
  high: 'danger',
};

export default function ReportCard({ report, isSelected, onClick }: ReportCardProps) {
  return (
    <Link href={`/authority/reports/${report.id}`}>
      <div
        onClick={onClick}
        className={`p-4 rounded-xl border cursor-pointer transition-all duration-200
          ${isSelected ? 'bg-primary/5 border-primary shadow-sm' : 'bg-bg-card border-border hover:border-primary/50 hover:shadow-sm'}`}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="font-semibold text-text-primary">{report.hazardType}</span>
          <Badge variant={riskBadgeVariant[report.riskLevel]} size="sm">
            {report.riskLevel.toUpperCase()}
          </Badge>
        </div>
        <p className="text-sm text-text-muted mb-3 line-clamp-2">{report.summary}</p>
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {report.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {report.time}
          </span>
        </div>
      </div>
    </Link>
  );
}
