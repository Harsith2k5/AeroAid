import { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Search, 
  Filter, 
  AlertOctagon, 
  MoreHorizontal,
  MapPin,
  ShieldAlert,
  Activity,
  Share2,
  Download,
  Trash2,
  ArrowUpCircle,
  XCircle
} from 'lucide-react';

// --- Types ---
interface Incident {
  id: string;
  code: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  status: 'open' | 'investigating' | 'resolved';
  location: string;
  drone_id?: string;
  affected_system: string;
}

// --- Initial Data ---
const INITIAL_INCIDENTS: Incident[] = [
  {
    id: '1',
    code: 'INC-2024-001',
    severity: 'critical',
    title: 'Payload Temp Excursion',
    description: 'Drone AX-01 reported payload temperature rise above 6°C threshold. Biological cargo at risk of spoilage.',
    timestamp: '10:42 AM',
    status: 'open',
    location: 'Sector 4 (En route to St. Mary)',
    drone_id: 'AX-01',
    affected_system: 'Thermal Control Unit'
  },
  {
    id: '2',
    code: 'INC-2024-002',
    severity: 'warning',
    title: 'High Wind Shear Detected',
    description: 'Gusts exceeding 45km/h detected in North Corridor. Automated re-routing triggered for 3 units.',
    timestamp: '10:38 AM',
    status: 'investigating',
    location: 'Sector 7 (North Corridor)',
    affected_system: 'Navigation / Flight Path'
  },
  {
    id: '3',
    code: 'INC-2024-003',
    severity: 'info',
    title: 'Connection Latency Spike',
    description: 'Intermittent packet loss (5%) observed on Tower 4 relay. Redundancy link active.',
    timestamp: '09:15 AM',
    status: 'open',
    location: 'Tower 4 Relay',
    affected_system: 'Network Mesh'
  },
  {
    id: '4',
    code: 'INC-2024-004',
    severity: 'critical',
    title: 'Battery Voltage Drop',
    description: 'Sudden voltage sag on Drone AX-09 during return leg. Emergency landing protocols available.',
    timestamp: '08:55 AM',
    status: 'resolved',
    location: 'Sector 1',
    drone_id: 'AX-09',
    affected_system: 'Power Management'
  },
];

export default function Incidents() {
  // --- State ---
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_INCIDENTS[0].id);
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // UI States
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- Helpers ---
  const getSeverityStyles = (s: string) => {
    switch (s) {
      case 'critical': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'warning': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'info': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  // --- Logic ---
  const filteredIncidents = useMemo(() => {
    return incidents.filter(incident => {
      const matchesFilter = filterStatus === 'all' || 
                           (filterStatus === 'resolved' ? incident.status === 'resolved' : incident.status !== 'resolved');
      const matchesSearch = incident.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            incident.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [incidents, filterStatus, searchQuery]);

  const selectedIncident = incidents.find(i => i.id === selectedId) || incidents[0];

  // --- Actions ---
  const handleResolve = () => {
    if (!selectedIncident) return;
    setIncidents(prev => prev.map(i => 
      i.id === selectedId ? { ...i, status: 'resolved' } : i
    ));
    setIsMenuOpen(false);
  };

  const handleDismiss = () => {
    if (!selectedIncident) return;
    const remaining = incidents.filter(i => i.id !== selectedId);
    setIncidents(remaining);
    if (remaining.length > 0) setSelectedId(remaining[0].id);
    setIsMenuOpen(false);
  };

  const handleEscalate = () => {
    setIncidents(prev => prev.map(i => 
      i.id === selectedId ? { ...i, severity: 'critical', title: `[ESCALATED] ${i.title}` } : i
    ));
    setIsMenuOpen(false);
  };

  if (!selectedIncident) return <div className="p-6 text-slate-500">No incidents found.</div>;

  return (
    <div className="h-full flex flex-col gap-6" onClick={() => { setIsFilterOpen(false); setIsMenuOpen(false); }}>
      
      {/* 1. Header & KPIs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Incident Response</h2>
          <p className="text-slate-500 text-sm">Real-time anomaly detection and resolution logs.</p>
        </div>
        
        {/* KPI Cards */}
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center gap-3">
            <AlertOctagon className="w-5 h-5 text-rose-500" />
            <div>
              <div className="text-xl font-bold text-rose-400 leading-none">
                {incidents.filter(i => i.severity === 'critical' && i.status !== 'resolved').length}
              </div>
              <div className="text-[10px] text-rose-300/70 uppercase font-bold mt-1">Active Critical</div>
            </div>
          </div>
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
            <Activity className="w-5 h-5 text-indigo-400" />
            <div>
              <div className="text-xl font-bold text-slate-200 leading-none">98.2%</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold mt-1">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Split View */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* LEFT PANEL: Incident List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
          
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-800 flex gap-2" onClick={(e) => e.stopPropagation()}>
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search logs..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>
            
            {/* Filter Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`p-2 rounded-lg border transition-colors ${
                  isFilterOpen || filterStatus !== 'all' 
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' 
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                <Filter className="w-4 h-4" />
              </button>
              
              {isFilterOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-20 py-1">
                  <div className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Filter By</div>
                  {(['all', 'open', 'resolved'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => { setFilterStatus(status); setIsFilterOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-800 capitalize ${filterStatus === status ? 'text-indigo-400' : 'text-slate-300'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* List Items */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {filteredIncidents.length === 0 ? (
               <div className="p-8 text-center text-slate-500 text-sm">No matches found.</div>
            ) : (
              filteredIncidents.map((incident) => (
                <button
                  key={incident.id}
                  onClick={() => setSelectedId(incident.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 group relative overflow-hidden
                    ${selectedId === incident.id 
                      ? 'bg-slate-800 border-indigo-500/30 shadow-lg shadow-black/20' 
                      : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-800'
                    }
                  `}
                >
                  {/* Status Indicator Bar */}
                  {selectedId === incident.id && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
                  )}

                  <div className="flex justify-between items-start mb-2 pl-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getSeverityStyles(incident.severity)}`}>
                      {incident.severity}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{incident.timestamp}</span>
                  </div>
                  <h3 className={`text-sm font-semibold mb-1 pl-2 ${selectedId === incident.id ? 'text-white' : 'text-slate-300'}`}>
                    {incident.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1 group-hover:text-slate-400 pl-2">
                    {incident.description}
                  </p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Detailed View */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-2xl relative">
          
          {/* Detailed Header */}
          <div className="p-6 border-b border-slate-800 flex justify-between items-start" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-white">{selectedIncident.title}</h2>
                <span className={`px-2 py-0.5 text-xs rounded border uppercase font-bold tracking-wide ${
                    selectedIncident.status === 'open' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' :
                    selectedIncident.status === 'resolved' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
                    'bg-slate-700 text-slate-300 border-slate-600'
                  }`}>
                  {selectedIncident.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                <span>ID: {selectedIncident.code}</span>
                <span>•</span>
                <span>Detected by: {selectedIncident.affected_system}</span>
              </div>
            </div>
            
            {/* 3 DOTS MENU */}
            <div className="relative">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${isMenuOpen ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-slate-950 border border-slate-800 rounded-lg shadow-xl z-30 py-1">
                   <button onClick={handleEscalate} className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2">
                     <ArrowUpCircle className="w-4 h-4 text-rose-400" /> Escalate Priority
                   </button>
                   <button className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2">
                     <Share2 className="w-4 h-4 text-indigo-400" /> Share Report
                   </button>
                   <button className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2">
                     <Download className="w-4 h-4 text-emerald-400" /> Export Logs
                   </button>
                   <div className="h-px bg-slate-800 my-1" />
                   <button onClick={handleDismiss} className="w-full text-left px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 flex items-center gap-2">
                     <Trash2 className="w-4 h-4" /> Archive Incident
                   </button>
                </div>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              
              {/* Description Block */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</h4>
                  <p className="text-slate-300 text-sm leading-relaxed bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
                    {selectedIncident.description}
                  </p>
                </div>
                
                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                      <MapPin className="w-3 h-3" /> Location
                    </div>
                    <div className="text-slate-200 text-sm font-medium">{selectedIncident.location}</div>
                  </div>
                  {selectedIncident.drone_id && (
                    <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-800/50">
                       <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                        <ShieldAlert className="w-3 h-3" /> Asset ID
                      </div>
                      <div className="text-slate-200 text-sm font-medium">{selectedIncident.drone_id}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Context / Map Placeholder */}
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-1 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_70%)]" />
                
                {/* Mock Map Lines */}
                <svg className="w-full h-full opacity-30" viewBox="0 0 200 150">
                  <path d="M20,100 Q100,50 180,100" stroke="#94a3b8" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                  <circle cx="100" cy="75" r="3" fill="#ef4444" className="animate-pulse" />
                </svg>

                <div className="absolute bottom-3 left-3 bg-slate-900/90 px-3 py-1.5 rounded border border-slate-700 backdrop-blur-sm">
                   <div className="text-[10px] text-slate-400">Coordinates</div>
                   <div className="text-xs font-mono text-indigo-400">34.0522° N, 118.2437° W</div>
                </div>
              </div>
            </div>

            {/* Action Log Mockup */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">System Logs</h4>
              <div className="space-y-0 relative border-l border-slate-800 ml-2">
                {[
                   { time: selectedIncident.timestamp, msg: `Alert triggered: ${selectedIncident.title}`, type: 'error' },
                   { time: 'Active (+2m)', msg: 'Automated diagnostics initiated.', type: 'info' },
                   { time: 'Active (+5m)', msg: 'Operator notified via Channel 1.', type: 'info' },
                   ...(selectedIncident.status === 'resolved' ? [{ time: 'Now', msg: 'Incident resolved by operator.', type: 'success' }] : [])
                ].map((log, idx) => (
                  <div key={idx} className="mb-6 ml-6 relative">
                    <div className={`
                      absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full border-2 border-slate-900 
                      ${log.type === 'error' ? 'bg-rose-500' : log.type === 'success' ? 'bg-emerald-500' : 'bg-slate-600'}
                    `} />
                    <div className="flex items-baseline justify-between">
                      <span className={`text-sm ${log.type === 'success' ? 'text-emerald-400' : 'text-slate-300'}`}>{log.msg}</span>
                      <span className="text-xs font-mono text-slate-500">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex justify-end gap-3">
             <button 
               onClick={handleDismiss}
               className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2 hover:bg-slate-800 rounded-lg"
             >
               <XCircle className="w-4 h-4" /> Dismiss
             </button>
             
             {selectedIncident.status !== 'resolved' ? (
               <button 
                 onClick={handleResolve}
                 className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all active:scale-95"
               >
                 <CheckCircle2 className="w-4 h-4" />
                 Resolve Incident
               </button>
             ) : (
               <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium rounded-lg flex items-center gap-2 cursor-default">
                 <CheckCircle2 className="w-4 h-4" />
                 Resolved
               </div>
             )}
          </div>

        </div>
      </div>
    </div>
  );
}