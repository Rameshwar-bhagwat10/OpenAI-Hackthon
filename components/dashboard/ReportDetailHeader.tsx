import Badge from '@/components/ui/Badge';
import { ReportDetail } from './mockReportDetail';

interface ReportDetailHeaderProps {
  report: ReportDetail;
}

const riskBadgeVariant: Record<string, 'safe' | 'warning' | 'danger'> = {
  low: 'safe',
  medium: 'warning',
  high: 'danger',
};

const statusConfig: Record<string, { label: string; variant: 'safe' | 'warning' | 'danger' | 'info' }> = {
  pending: { label: 'Pending Review', variant: 'info' },
  verified: { label: 'Verified', variant: 'safe' },
  flagged: { label: 'Flagged', variant: 'danger' },
  duplicate: { label: 'Duplicate', variant: 'warning' },
};

export default function ReportDetailHeader({ report }: ReportDetailHeaderProps) {
  const statusInfo = statusConfig[report.status];
  const reportTime = new Date(report.timeReported).toLocaleString();

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-text-primary">
            {report.hazardType}
          </h1>
          <Badge variant={riskBadgeVariant[report.riskLevel]} size="md">
            {report.riskLevel.toUpperCase()} RISK
          </Badge>
          <Badge variant={statusInfo.variant} size="md">
            {statusInfo.label}
          </Badge>
        </div>
        
        <div className="text-sm text-text-muted">
          <p>Report ID: <span className="font-mono text-text-primary">#{report.id}</span></p>
          <p>Reported: <span className="text-text-primary">{reportTime}</span></p>
        </div>
      </div>
    </div>
  );
}
