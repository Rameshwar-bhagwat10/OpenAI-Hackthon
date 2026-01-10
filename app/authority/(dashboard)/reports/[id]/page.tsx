'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
      <div>
        <Link href="/authority/dashboard">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Button>
        </Link>
      </div>

      <ReportDetailHeader report={report} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ReportMeta report={report} />
          <AIInsightCard report={report} />
        </div>
        <div className="space-y-6">
          <ReportMapPreview lat={report.reporterLocation.lat} lng={report.reporterLocation.lng} locationText={report.reporterLocation.text} />
          <ReportActionPanel initialStatus={report.status} />
        </div>
      </div>
    </div>
  );
}
