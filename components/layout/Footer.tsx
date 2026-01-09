export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-border">
      <div className="container-main py-8">
        <div className="flex flex-col items-center text-center gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌊</span>
            <span className="text-lg font-semibold text-primary">
              Coastal AI
            </span>
          </div>
          
          {/* Tagline */}
          <p className="text-text-muted text-sm max-w-md">
            AI-powered coastal hazard intelligence for safer communities
          </p>

          {/* Bottom Row */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-xs text-text-muted pt-4 border-t border-border w-full justify-center">
            <span>© 2026 Coastal AI</span>
            <span className="hidden sm:inline">•</span>
            <span>Hackathon Prototype</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
