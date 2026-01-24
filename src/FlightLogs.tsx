import { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Plane, 
  MapPin, 
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Clock
} from 'lucide-react';

interface LogEntry {
  id: string;
  date: string;
  drone_id: string;
  route: string;
  distance: string;
  duration: string;
  battery_usage: number;
  status: 'Completed' | 'Delayed' | 'Aborted';
  incident_report?: string;
}

const MOCK_LOGS: LogEntry[] = [
  { id: 'LOG-8821', date: '2024-03-15 14:30', drone_id: 'AX-04', route: 'Hub A → St. Mary', distance: '3.2 km', duration: '4m 12s', battery_usage: 12, status: 'Completed' },
  { id: 'LOG-8820', date: '2024-03-15 13:15', drone_id: 'AX-01', route: 'Hub A → Metro Stn', distance: '5.1 km', duration: '8m 45s', battery_usage: 18, status: 'Delayed', incident_report: 'Headwind' },
  { id: 'LOG-8819', date: '2024-03-15 11:00', drone_id: 'AX-09', route: 'North Clinic → Hub B', distance: '8.4 km', duration: '12m 30s', battery_usage: 28, status: 'Completed' },
  { id: 'LOG-8818', date: '2024-03-14 16:45', drone_id: 'AX-02', route: 'Hub C → City Lab', distance: '11.2 km', duration: '15m 10s', battery_usage: 35, status: 'Completed' },
  { id: 'LOG-8817', date: '2024-03-14 09:20', drone_id: 'AX-04', route: 'Hub A → St. Mary', distance: '3.2 km', duration: '—', battery_usage: 5, status: 'Aborted', incident_report: 'Bird Strike Risk' },
  { id: 'LOG-8816', date: '2024-03-13 18:30', drone_id: 'AX-12', route: 'Hub B → Hub A', distance: '15.0 km', duration: '22m 00s', battery_usage: 45, status: 'Completed' },
];

export default function FlightLogs() {
  const [logs] = useState<LogEntry[]>(MOCK_LOGS);
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter(log => 
    log.id.toLowerCase().includes(search.toLowerCase()) || 
    log.drone_id.toLowerCase().includes(search.toLowerCase()) ||
    log.route.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Delayed': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Aborted': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-800 text-slate-400';
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center shrink-0 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Flight Logs</h2>
          <p className="text-slate-500 text-sm">Historical mission data and audit trails.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-indigo-500/20">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Main Table Card */}
      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-sm">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-800 flex gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search Log ID, Drone, or Route..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <button className="px-3 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-950/50 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-2">Log ID / Date</div>
          <div className="col-span-2">Drone Asset</div>
          <div className="col-span-3">Route</div>
          <div className="col-span-2">Performance</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {/* Table Body */}
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {filteredLogs.map((log) => (
            <div key={log.id} className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-800 hover:bg-slate-800/30 transition-colors items-center group">
              
              {/* ID & Date */}
              <div className="col-span-2">
                <div className="text-sm font-medium text-white flex items-center gap-2">
                  <History className="w-3 h-3 text-indigo-400" /> {log.id}
                </div>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {log.date}
                </div>
              </div>

              {/* Drone */}
              <div className="col-span-2 flex items-center gap-2">
                <div className="p-1.5 bg-slate-800 rounded text-slate-400">
                  <Plane className="w-4 h-4" />
                </div>
                <span className="text-sm text-slate-300 font-mono">{log.drone_id}</span>
              </div>

              {/* Route */}
              <div className="col-span-3">
                <div className="text-sm text-slate-300">{log.route}</div>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {log.distance}
                </div>
              </div>

              {/* Performance */}
              <div className="col-span-2 text-xs">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Clock className="w-3 h-3" /> {log.duration}
                </div>
                <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-emerald-500 rounded-full" 
                     style={{ width: `${100 - log.battery_usage}%` }} 
                   />
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Bat. Efficiency</div>
              </div>

              {/* Status */}
              <div className="col-span-2">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(log.status)}`}>
                  {log.status === 'Completed' && <CheckCircle2 className="w-3 h-3" />}
                  {log.status === 'Delayed' && <Clock className="w-3 h-3" />}
                  {log.status === 'Aborted' && <AlertTriangle className="w-3 h-3" />}
                  {log.status}
                </span>
                {log.incident_report && (
                  <div className="text-[10px] text-rose-400 mt-1 pl-1">
                    ⚠ {log.incident_report}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="col-span-1 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-indigo-400 hover:text-indigo-300 text-xs font-medium">Details</button>
              </div>

            </div>
          ))}
        </div>

        {/* Footer Pagination */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex justify-between items-center text-xs text-slate-500">
          <span>Showing {filteredLogs.length} of 1,240 records</span>
          <div className="flex gap-1">
            <button className="p-1 rounded hover:bg-slate-800 hover:text-white disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
            <button className="p-1 rounded hover:bg-slate-800 hover:text-white"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>

      </div>
    </div>
  );
}