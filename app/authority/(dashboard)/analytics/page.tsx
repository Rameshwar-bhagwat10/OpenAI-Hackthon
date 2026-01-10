'use client';

import { FileText, CheckCircle, Clock, Zap, TrendingUp, Target, Bot } from 'lucide-react';
import StatCard from '@/components/charts/StatCard';
import HazardBarChart from '@/components/charts/HazardBarChart';
import TimelineChart from '@/components/charts/TimelineChart';
import DonutChart from '@/components/charts/DonutChart';
import { mockAnalyticsData } from '@/components/dashboard/mockAllReports';

export default function AnalyticsPage() {
  const { totalReports, verifiedReports, pendingReports, flaggedReports, avgResponseTime, reportsByType, reportsByRisk, weeklyTrend, topLocations } = mockAnalyticsData;

  const riskDonutData = [
    { label: 'High Risk', value: reportsByRisk[0].count, color: '#ef4444' },
    { label: 'Medium Risk', value: reportsByRisk[1].count, color: '#f97316' },
    { label: 'Low Risk', value: reportsByRisk[2].count, color: '#10b981' },
  ];

  const statusDonutData = [
    { label: 'Verified', value: verifiedReports, color: '#10b981' },
    { label: 'Pending', value: pendingReports, color: '#0369a1' },
    { label: 'Flagged', value: flaggedReports, color: '#ef4444' },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-muted">Insights and trends from hazard reports</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Reports" value={totalReports} icon={FileText} trend={{ value: '+12% this week', positive: true }} />
        <StatCard title="Verified" value={verifiedReports} icon={CheckCircle} color="bg-emerald-100 text-emerald-600" />
        <StatCard title="Pending Review" value={pendingReports} icon={Clock} color="bg-orange-100 text-orange-600" />
        <StatCard title="Avg Response" value={avgResponseTime} icon={Zap} color="bg-sky-100 text-sky-600" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <DonutChart data={riskDonutData} title="Reports by Risk Level" />
        <DonutChart data={statusDonutData} title="Reports by Status" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <HazardBarChart data={reportsByType.map((i) => ({ label: i.type, value: i.count }))} title="Reports by Hazard Type" />
        <HazardBarChart data={topLocations.map((i) => ({ label: i.location, value: i.count }))} title="Top Reporting Locations" />
      </div>

      <TimelineChart data={weeklyTrend.map((i) => ({ label: i.day, value: i.count }))} title="Weekly Report Trend" />

      <div className="bg-gradient-to-br from-primary to-secondary rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Bot className="w-5 h-5" /> AI Insights Summary</h3>
        <p className="text-white/80 mb-4">Based on current data analysis:</p>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Flooding reports increased 23% compared to last week</li>
          <li className="flex items-center gap-2"><Target className="w-4 h-4" /> Mumbai and Chennai are current hotspots requiring attention</li>
          <li className="flex items-center gap-2"><Zap className="w-4 h-4" /> Average response time improved by 18% this month</li>
          <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> AI verification accuracy at 94.2% confidence level</li>
        </ul>
      </div>
    </div>
  );
}
