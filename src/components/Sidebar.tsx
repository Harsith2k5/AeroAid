import { Home, Plane, Radio, Target, BarChart3, Settings, Package, Building2, X } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'drones', label: 'Drones', icon: Plane },
  { id: 'missions', label: 'Live Feed', icon: Radio },
  { id: 'pods', label: 'Medical Pods', icon: Package },
  { id: 'hospitals', label: 'Hospitals', icon: Building2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ currentPage, onNavigate, isOpen = true, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-[#0B0F14]/95 backdrop-blur-xl
          border-r border-cyan-500/20 z-40 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <span className="text-cyan-400 font-semibold">Menu</span>
            <button onClick={onClose} className="text-gray-400 hover:text-cyan-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose?.();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/20'
                      : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/5'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-cyan-500/10">
            <div className="px-4 py-3 bg-gradient-to-r from-cyan-500/10 to-[#FFEA00]/10 rounded-xl border border-cyan-500/20">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-gray-400">System Status</span>
              </div>
              <div className="text-sm font-semibold text-cyan-400">All Systems Operational</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
