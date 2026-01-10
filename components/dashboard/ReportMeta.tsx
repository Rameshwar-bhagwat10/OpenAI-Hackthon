import { FileText, Lightbulb } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';
import { ReportDetail } from './mockReportDetail';

interface ReportMetaProps {
  report: ReportDetail;
}

export default function ReportMeta({ report }: ReportMetaProps) {
  return (
    <Card>
      <CardBody className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Original Report</h3>
          <span className="ml-auto text-xs bg-slate-100 text-text-muted px-2 py-1 rounded-full">
            {report.originalLanguage}
          </span>
        </div>
        
        <div className="bg-slate-50 rounded-xl p-4 mb-4">
          <p className="text-text-primary leading-relaxed italic">
            &ldquo;{report.originalText}&rdquo;
          </p>
        </div>
        
        <p className="text-xs text-text-muted flex items-center gap-1">
          <Lightbulb className="w-3 h-3" />
          Original report shown above. AI translation and analysis below.
        </p>
      </CardBody>
    </Card>
  );
}
