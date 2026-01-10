'use client';

import dynamic from 'next/dynamic';
import Loader from '@/components/ui/Loader';
import { DashboardReport } from './mockDashboardData';

const MapContent = dynamic(() => import('./DashboardMapContent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[350px] bg-slate-100 rounded-xl flex items-center justify-center">
      <Loader size="md" text="Loading map..." />
    </div>
  ),
});

interface DashboardMapProps {
  reports: DashboardReport[];
}

export default function DashboardMap({ reports }: DashboardMapProps) {
  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Live Risk Map</h3>
        <span className="flex items-center gap-1.5 text-xs text-emerald-600">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Live
        </span>
      </div>

      {/* Map */}
      <div className="h-[350px]">
        <MapContent reports={reports} />
      </div>
    </div>
  );
}
