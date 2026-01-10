import Card, { CardBody } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { ReportDetail } from './mockReportDetail';

interface AIInsightCardProps {
  report: ReportDetail;
}

export default function AIInsightCard({ report }: AIInsightCardProps) {
  const confidenceColor = report.aiConfidence >= 90 
    ? 'text-emerald-600' 
    : report.aiConfidence >= 75 
      ? 'text-orange-600' 
      : 'text-red-600';

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <CardBody className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <span className="text-lg">🤖</span>
          </div>
          <h3 className="font-semibold text-text-primary">AI Analysis</h3>
          <Badge variant="info" size="sm" className="ml-auto">
            GPT-4 Powered
          </Badge>
        </div>

        {/* AI Summary */}
        <div className="mb-4">
          <p className="text-sm text-text-muted mb-2">Summary</p>
          <p className="text-text-primary leading-relaxed">
            {report.aiSummary}
          </p>
        </div>

        {/* AI Category & Confidence */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <p className="text-sm text-text-muted mb-1">Category</p>
            <p className="font-medium text-text-primary">{report.aiCategory}</p>
          </div>
          <div>
            <p className="text-sm text-text-muted mb-1">Confidence</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${report.aiConfidence}%` }}
                />
              </div>
              <span className={`text-sm font-semibold ${confidenceColor}`}>
                {report.aiConfidence}%
              </span>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
