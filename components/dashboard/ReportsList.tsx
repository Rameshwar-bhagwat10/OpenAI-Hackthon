'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import ReportCard from './ReportCard';
import { DashboardReport } from './mockDashboardData';

interface ReportsListProps {
  reports: DashboardReport[];
  onSelectReport?: (report: DashboardReport) => void;
}

export default function ReportsList({ reports, onSelectReport }: ReportsListProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = (report: DashboardReport) => {
    setSelectedId(report.id);
    onSelectReport?.(report);
  };

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-text-primary">Recent Reports</h3>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
            {reports.length} new
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[500px]">
        {reports.map((report) => (
          <ReportCard
            key={report.id}
            report={report}
            isSelected={selectedId === report.id}
            onClick={() => handleSelect(report)}
          />
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center justify-center gap-1 text-sm text-primary font-medium hover:underline">
          View All Reports <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
