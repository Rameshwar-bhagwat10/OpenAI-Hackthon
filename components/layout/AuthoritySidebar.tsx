'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/authority/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/authority/reports', label: 'Reports', icon: '📋', disabled: true },
  { href: '/authority/analytics', label: 'Analytics', icon: '📈', disabled: true },
];

interface AuthoritySidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AuthoritySidebar({ isOpen = true, onClose }: AuthoritySidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-slate-900 text-white
          transform transition-transform duration-300 ease-in-out
          lg:transform-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-xl">🛡️</span>
              </div>
              <div>
                <h2 className="font-semibold text-white">Authority Panel</h2>
                <p className="text-xs text-slate-400">Coastal Safety Command</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <li key={item.href}>
                    {item.disabled ? (
                      <span
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 cursor-not-allowed"
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                        <span className="ml-auto text-xs bg-slate-700 px-2 py-0.5 rounded">Soon</span>
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`
                          flex items-center gap-3 px-4 py-3 rounded-xl
                          transition-colors duration-200
                          ${isActive
                            ? 'bg-primary text-white'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }
                        `}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-700">
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
                <span className="text-sm">👤</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Demo User</p>
                <p className="text-xs text-slate-400">Authority Access</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
