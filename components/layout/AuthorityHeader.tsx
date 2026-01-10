'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { Menu, LogOut } from 'lucide-react';

interface AuthorityHeaderProps {
  onMenuClick: () => void;
}

export default function AuthorityHeader({ onMenuClick }: AuthorityHeaderProps) {
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/authority/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-border shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg text-text-muted hover:bg-slate-100">
          <Menu className="w-6 h-6" />
        </button>

        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold text-text-primary">Coastal Safety Command Center</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-text-muted">Online</span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-danger hover:bg-danger/10 border border-danger/30 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
