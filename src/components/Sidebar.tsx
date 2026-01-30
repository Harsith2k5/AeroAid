import { 
  LayoutDashboard, 
  Plane, 
  Map, 
  Package, 
  Network, 
  BarChart3, 
  Settings, 
  X, 
  History,
  AlertOctagon,
  LogOut,
  PanelLeftClose,
  Activity // <--- IMPORT THIS
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { 
    group: 'Operations',
    items: [
      { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
      { id: 'map', label: 'Live Dispatch', icon: Map },
      { id: 'incidents', label: 'Incidents', icon: AlertOctagon },
    ]
  },
  { 
    group: 'Assets',
    items: [
      { id: 'drones', label: 'Active Fleet', icon: Plane },
      { id: 'telemetry', label: 'Live Telemetry', icon: Activity }, // <--- ADD THIS LINE
      { id: 'pods', label: 'Smart Payloads', icon: Package },
      { id: 'network', label: 'Network Nodes', icon: Network },
    ]
  },
  { 
    group: 'System',
    items: [
      { id: 'analytics', label: 'Flight Logs', icon: History },
      { id: 'reports', label: 'Performance', icon: BarChart3 },
      { id: 'settings', label: 'Configuration', icon: Settings },
    ]
  }
];

export default function Sidebar({ currentPage, onNavigate, isOpen = true, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay (Click to close) */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] w-72 bg-slate-950 border-r border-slate-800/60 z-40 
          transition-transform duration-300 ease-in-out flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* --- HEADER WITH CLOSE BUTTON --- */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Main Menu
          </span>
          
          {/* THE CLOSING BUTTON */}
          <button 
            onClick={onClose}
            className="p-2 -mr-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors group"
            title="Close Sidebar"
          >
            {/* Shows 'X' on mobile, 'Panel Icon' on desktop */}
            <X className="w-5 h-5 lg:hidden" /> 
            <PanelLeftClose className="w-5 h-5 hidden lg:block group-hover:text-indigo-400" />
          </button>
        </div>

        {/* --- SCROLLABLE NAVIGATION --- */}
        {/* Note: classes hide the scrollbar but keep scrolling functionality */}
        <div className="flex-1 overflow-y-auto py-4 px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <nav className="space-y-8">
            {menuItems.map((group, groupIdx) => (
              <div key={groupIdx}>
                <h3 className="px-4 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">
                  {group.group}
                </h3>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          onNavigate(item.id);
                          // Optional: Auto-close on mobile when item clicked
                          if (window.innerWidth < 1024) onClose?.();
                        }}
                        className={`
                          w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                          ${isActive
                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                          }
                        `}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* --- FOOTER (USER & STATUS) --- */}
        <div className="p-4 border-t border-slate-800/60 bg-slate-950">
          
          {/* Signal Status */}
          <div className="mb-4 p-3 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wide">Net Link</span>
                <span className="text-[10px] text-slate-500">Secure • 12ms</span>
              </div>
            </div>
            <div className="text-emerald-400 text-xs font-mono">100%</div>
          </div>

          {/* User Profile */}
          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-900 transition-colors group">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-indigo-400 shadow-sm">
              OP
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-medium text-slate-200 group-hover:text-white">Operator 01</div>
              <div className="text-xs text-slate-500">Central Hub</div>
            </div>
            <LogOut className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
          </button>
        </div>
      </aside>
    </>
  );
}