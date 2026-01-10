'use client';

import { use } from 'react';
import Link from 'next/link';
import ReportDetailHeader from '@/components/dashboard/ReportDetailHeader';
import ReportMeta from '@/components/dashboard/ReportMeta';
import AIInsightCard from '@/components/dashboard/AIInsightCard';
import ReportMapPreview from '@/components/dashboard/ReportMapPreview';
import ReportActionPanel from '@/components/dashboard/ReportActionPanel';
import Button from '@/components/ui/Button';
import { getReportById } from '@/components/dashboard/mockReportDetail';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ReportDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const report = getReportById(id);

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Back Button */}
      <div>
        <Link href="/authority/dashboard">
          <Button variant="outline" size="sm">
            ← Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Header */}
      <ReportDetailHeader report={report} />

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Report Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Original Report */}
          <ReportMeta report={report} />

          {/* AI Analysis */}
          <AIInsightCard report={report} />

          {/* Image if available */}
          {report.imageUrl && (
            <div className="bg-bg-card rounded-xl border border-border shadow-soft p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">📷</span>
                <h3 className="font-semibold text-text-primary">Photo Evidence</h3>
              </div>
              <div className="bg-slate-100 rounded-xl h-48 flex items-center justify-center text-text-muted">
                <span>Image preview placeholder</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Map & Actions */}
        <div className="space-y-6">
          {/* Map Preview */}
          <ReportMapPreview
            lat={report.reporterLocation.lat}
            lng={report.reporterLocation.lng}
            locationText={report.reporterLocation.text}
          />

          {/* Action Panel */}
          <ReportActionPanel initialStatus={report.status} />

          {/* Additional Info */}
          <div className="bg-bg-card rounded-xl border border-border shadow-soft p-4">
            <h4 className="font-semibold text-text-primary mb-3">Quick Info</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Report Type</span>
                <span className="text-text-primary">{report.hazardType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Source Language</span>
                <span className="text-text-primary">{report.originalLanguage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">AI Confidence</span>
                <span className="text-text-primary">{report.aiConfidence}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
