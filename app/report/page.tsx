import ReportForm from '@/components/report/ReportForm';

export default function ReportPage() {
  return (
    <section className="py-8 md:py-12">
      <div className="container-main max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚨</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Report a Coastal Hazard
          </h1>
          <p className="text-text-muted max-w-md mx-auto">
            Your report helps authorities respond faster and keeps communities safe. 
            Every report matters.
          </p>
        </div>

        {/* Form */}
        <ReportForm />

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <span className="text-secondary">🔒</span>
            <span>Your data is secure</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-secondary">🤖</span>
            <span>AI-verified reports</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-secondary">🌐</span>
            <span>Any language supported</span>
          </div>
        </div>
      </div>
    </section>
  );
}
