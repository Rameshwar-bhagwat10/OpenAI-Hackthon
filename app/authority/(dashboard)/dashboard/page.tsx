'use client';

import { AlertTriangle, FileText, Download, Phone } from 'lucide-react';
import StatsCards from '@/components/dashboard/StatsCards';
import AIQueryBox from '@/components/dashboard/AIQueryBox';
import ReportsList from '@/components/dashboard/ReportsList';
import DashboardMap from '@/components/dashboard/DashboardMap';
import { mockStats, mockReports } from '@/components/dashboard/mockDashboardData';

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Authority Dashboard</h1>
          <p className="text-text-muted">Real-time coastal hazard monitoring and response</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-text-muted">System Online</span>
        </div>
      </div>

      <div className="bg-bg-card rounded-xl border border-border shadow-soft p-4">
        <AIQueryBox />
      </div>

      <StatsCards stats={mockStats} />

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3"><DashboardMap reports={mockReports} /></div>
        <div className="lg:col-span-2"><ReportsList reports={mockReports} /></div>
      </div>

      <div className="bg-bg-card rounded-xl border border-border shadow-soft p-4">
        <h3 className="font-semibold text-text-primary mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-danger/10 text-danger rounded-xl text-sm font-medium hover:bg-danger/20 transition-colors">
            <AlertTriangle className="w-4 h-4" /> Issue Alert
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium hover:bg-primary/20 transition-colors">
            <FileText className="w-4 h-4" /> Generate Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-xl text-sm font-medium hover:bg-secondary/20 transition-colors">
            <Download className="w-4 h-4" /> Export Data
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-warning/10 text-warning rounded-xl text-sm font-medium hover:bg-warning/20 transition-colors">
            <Phone className="w-4 h-4" /> Contact Teams
          </button>
        </div>
      </div>
    </div>
  );
}
