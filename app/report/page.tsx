import { AlertTriangle, Shield, Bot, Globe } from 'lucide-react';
import ReportForm from '@/components/report/ReportForm';

export default function ReportPage() {
  return (
    <section className="py-8 md:py-12">
      <div className="container-main max-w-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-danger/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-danger" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">Report a Coastal Hazard</h1>
          <p className="text-text-muted max-w-md mx-auto">
            Your report helps authorities respond faster and keeps communities safe. Every report matters.
          </p>
        </div>

        <ReportForm />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-secondary" />
            <span>Your data is secure</span>
          </div>
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-secondary" />
            <span>AI-verified reports</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-secondary" />
            <span>Any language supported</span>
          </div>
        </div>
      </div>
    </section>
  );
}
