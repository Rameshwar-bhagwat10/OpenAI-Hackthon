'use client';

import { useState } from 'react';
import AuthoritySidebar from '@/components/layout/AuthoritySidebar';

export default function AuthorityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <AuthoritySidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-16 z-30 bg-bg-card border-b border-border px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 text-text-primary"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="font-medium">Menu</span>
          </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  );
}
