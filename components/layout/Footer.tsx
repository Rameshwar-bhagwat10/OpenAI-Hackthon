'use client';

import { usePathname } from 'next/navigation';
import { Waves } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/authority')) {
    return null;
  }

  return (
    <footer className="bg-slate-50 border-t border-border">
      <div className="container-main py-8">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex items-center gap-2">
            <Waves className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold text-primary">Coastal AI</span>
          </div>
          <p className="text-text-muted text-sm max-w-md">
            AI-powered coastal hazard intelligence for safer communities
          </p>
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
