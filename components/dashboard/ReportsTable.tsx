'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { FullReport } from './mockAllReports';

interface ReportsTableProps {
  reports: FullReport[];
}

const riskVariant: Record<string, 'safe' | 'warning' | 'danger'> = {
  low: 'safe',
  medium: 'warning',
  high: 'danger',
};

const statusVariant: Record<string, 'safe' | 'warning' | 'danger' | 'info'> = {
  pending: 'info',
  verified: 'safe',
  flagged: 'danger',
  resolved: 'safe',
};

export default function ReportsTable({ reports }: ReportsTableProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">ID</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Type</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Risk</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Location</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Time</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-text-muted uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reports.map((report) => (
              <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-sm font-mono text-text-primary">#{report.id}</td>
                <td className="px-4 py-3 text-sm text-text-primary font-medium">{report.hazardType}</td>
                <td className="px-4 py-3">
                  <Badge variant={riskVariant[report.riskLevel]} size="sm">
                    {report.riskLevel.toUpperCase()}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={statusVariant[report.status]} size="sm">
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-text-muted">{report.location}</td>
                <td className="px-4 py-3 text-sm text-text-muted">{formatDate(report.reportedAt)}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/authority/reports/${report.id}`}
                    className="text-sm text-primary hover:underline font-medium flex items-center gap-1"
                  >
                    View <ArrowRight className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
