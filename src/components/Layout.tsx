import { ReactNode } from 'react';
import { Menu, Bell, User, Zap } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  onMenuClick?: () => void;
  notificationCount?: number;
}

export default function Layout({ children, onMenuClick, notificationCount = 0 }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B0F14]">
      <nav className="fixed top-0 left-0 right-0 h-16 bg-[#0B0F14]/80 backdrop-blur-lg border-b border-cyan-500/20 z-50">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onMenuClick && (
              <button
                onClick={onMenuClick}
                className="lg:hidden text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#0B0F14]" />
              </div>
              <div>
                <div className="text-xl font-bold text-white flex items-center gap-2">
                  AeroAid
                  <span className="text-cyan-400 text-sm">⚡</span>
                </div>
                <div className="text-[10px] text-gray-400 -mt-1">by TitanEdge</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-cyan-400 transition-colors">
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-[#FFEA00] text-[#0B0F14] text-xs font-bold rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>
            <button className="flex items-center gap-2 p-2 text-gray-400 hover:text-cyan-400 transition-colors">
              <User className="w-5 h-5" />
              <span className="hidden sm:inline text-sm">Admin</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
