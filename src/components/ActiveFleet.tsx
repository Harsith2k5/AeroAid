import { useState, useEffect } from 'react';
import { 
  Plane, 
  Battery, 
  Wifi, 
  MapPin, 
  RotateCw, 
  Cpu, 
  Thermometer, 
  Signal, 
  Navigation,
  Wrench,
  Power,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight
} from 'lucide-react';

// --- Types ---
interface DroneSystem {
  motor_fl: number; // Front Left Motor %
  motor_fr: number; // Front Right Motor %
  motor_bl: number; // Back Left Motor %
  motor_br: number; // Back Right Motor %
  gps_sats: number;
  imu_status: 'calibrated' | 'drift';
}

interface Drone {
  id: string;
  code: string;
  model: string;
  status: 'idle' | 'en_route' | 'returning' | 'maintenance' | 'charging';
  battery_level: number;
  battery_cycles: number;
  flight_hours: number;
  location: string;
  last_maintenance: string;
  signal_strength: number; // 0-100
  systems: DroneSystem;
}

// --- Mock Data ---
const MOCK_FLEET: Drone[] = [
  {
    id: '1', code: 'AX-01', model: 'Titan-X4 Cargo', status: 'en_route', 
    battery_level: 78, battery_cycles: 142, flight_hours: 312, 
    location: 'Sector 4 (Outbound)', last_maintenance: '2 days ago', signal_strength: 92,
    systems: { motor_fl: 98, motor_fr: 97, motor_bl: 99, motor_br: 98, gps_sats: 12, imu_status: 'calibrated' }
  },
  {
    id: '2', code: 'AX-04', model: 'Titan-X4 Cargo', status: 'returning', 
    battery_level: 45, battery_cycles: 89, flight_hours: 156, 
    location: 'Sector 7 (Inbound)', last_maintenance: '5 days ago', signal_strength: 88,
    systems: { motor_fl: 95, motor_fr: 95, motor_bl: 94, motor_br: 96, gps_sats: 10, imu_status: 'calibrated' }
  },
  {
    id: '3', code: 'AX-09', model: 'Titan-X4 Cargo', status: 'charging', 
    battery_level: 92, battery_cycles: 45, flight_hours: 80, 
    location: 'Hub Central (Dock 3)', last_maintenance: '1 week ago', signal_strength: 100,
    systems: { motor_fl: 100, motor_fr: 100, motor_bl: 100, motor_br: 100, gps_sats: 0, imu_status: 'calibrated' }
  },
  {
    id: '4', code: 'AX-02', model: 'Titan-V2 Rapid', status: 'maintenance', 
    battery_level: 15, battery_cycles: 310, flight_hours: 640, 
    location: 'Maintenance Bay', last_maintenance: 'Overdue', signal_strength: 0,
    systems: { motor_fl: 82, motor_fr: 85, motor_bl: 80, motor_br: 81, gps_sats: 0, imu_status: 'drift' }
  },
  {
    id: '5', code: 'AX-12', model: 'Titan-X4 Cargo', status: 'idle', 
    battery_level: 100, battery_cycles: 12, flight_hours: 24, 
    location: 'Hub North', last_maintenance: '1 day ago', signal_strength: 100,
    systems: { motor_fl: 100, motor_fr: 100, motor_bl: 100, motor_br: 100, gps_sats: 14, imu_status: 'calibrated' }
  },
];

export default function ActiveFleet() {
  const [fleet, setFleet] = useState<Drone[]>(MOCK_FLEET);
  const [selectedId, setSelectedId] = useState<string>(MOCK_FLEET[0].id);
  const [filter, setFilter] = useState<'all' | 'active' | 'grounded'>('all');
  const [search, setSearch] = useState('');
  
  // Simulation: Update telemetry for selected drone
  useEffect(() => {
    const interval = setInterval(() => {
      setFleet(prev => prev.map(drone => {
        if (drone.status === 'en_route' || drone.status === 'returning') {
          return {
             ...drone,
             // Fluctuate signal and battery slightly
             signal_strength: Math.max(50, Math.min(100, drone.signal_strength + (Math.random() > 0.5 ? 1 : -1))),
             systems: {
               ...drone.systems,
               motor_fl: Math.max(90, drone.systems.motor_fl + (Math.random() * 0.2 - 0.1))
             }
          };
        }
        return drone;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const selectedDrone = fleet.find(d => d.id === selectedId) || fleet[0];

  const filteredFleet = fleet.filter(d => {
    const matchesFilter = filter === 'all' 
      ? true 
      : filter === 'active' 
        ? ['en_route', 'returning'].includes(d.status) 
        : ['idle', 'maintenance', 'charging'].includes(d.status);
    const matchesSearch = d.code.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'en_route': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'returning': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'maintenance': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'charging': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-800 border-slate-700';
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* 1. Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center shrink-0 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Active Fleet</h2>
          <p className="text-slate-500 text-sm">Real-time telemetry and asset management.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <Plane className="w-5 h-5 text-indigo-400" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">{fleet.length}</div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Total Units</div>
             </div>
           </div>
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <Wrench className="w-5 h-5 text-rose-400" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">
                 {fleet.filter(d => d.status === 'maintenance').length}
               </div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Service Req</div>
             </div>
           </div>
        </div>
      </div>

      {/* 2. Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* LEFT PANEL: Fleet List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
          
          {/* Controls */}
          <div className="p-4 border-b border-slate-800 flex flex-col gap-3">
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Find unit..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50"
                />
             </div>
             <div className="flex gap-2">
               {['all', 'active', 'grounded'].map((f) => (
                 <button
                   key={f}
                   onClick={() => setFilter(f as any)}
                   className={`flex-1 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${
                     filter === f 
                     ? 'bg-slate-800 text-white shadow-sm' 
                     : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                   }`}
                 >
                   {f}
                 </button>
               ))}
             </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
             {filteredFleet.map(drone => (
               <button
                 key={drone.id}
                 onClick={() => setSelectedId(drone.id)}
                 className={`w-full p-4 rounded-xl border text-left transition-all group relative overflow-hidden
                   ${selectedId === drone.id 
                     ? 'bg-slate-800 border-indigo-500/30 shadow-lg' 
                     : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-800'
                   }
                 `}
               >
                 {selectedId === drone.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />}
                 
                 <div className="flex justify-between items-start mb-2 pl-2">
                   <div>
                     <span className="text-sm font-bold text-white block">{drone.code}</span>
                     <span className="text-[10px] text-slate-500">{drone.model}</span>
                   </div>
                   <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded border ${getStatusColor(drone.status)}`}>
                     {drone.status.replace('_', ' ')}
                   </span>
                 </div>

                 {/* Mini Stats Row */}
                 <div className="flex items-center gap-4 pl-2 mt-3">
                   <div className="flex items-center gap-1.5">
                      <Battery className={`w-3 h-3 ${drone.battery_level < 20 ? 'text-rose-400' : 'text-emerald-400'}`} />
                      <span className="text-xs font-mono text-slate-300">{drone.battery_level}%</span>
                   </div>
                   <div className="w-px h-3 bg-slate-700" />
                   <div className="flex items-center gap-1.5">
                      <Navigation className="w-3 h-3 text-slate-500" />
                      <span className="text-[10px] text-slate-400 truncate max-w-[100px]">{drone.location}</span>
                   </div>
                 </div>
               </button>
             ))}
          </div>
        </div>

        {/* RIGHT PANEL: Telemetry Cockpit */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-2xl relative">
          
          {/* Top Bar */}
          <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-950/30">
             <div>
               <div className="flex items-center gap-3">
                 <h2 className="text-2xl font-bold text-white tracking-tight">{selectedDrone.code}</h2>
                 <div className="flex gap-1">
                   {[1,2,3,4,5].map(bar => (
                     <div key={bar} className={`w-1 h-3 rounded-full ${
                       (selectedDrone.signal_strength / 20) >= bar ? 'bg-emerald-500' : 'bg-slate-800'
                     }`} />
                   ))}
                 </div>
               </div>
               <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                 <span className="text-indigo-400">{selectedDrone.model}</span>
                 <span>•</span>
                 <span>Flight Hours: {selectedDrone.flight_hours}h</span>
               </p>
             </div>

             <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition-colors flex items-center gap-2">
               <RotateCw className="w-3 h-3" /> Run Diagnostics
             </button>
          </div>

          {/* Scrollable Telemetry Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            
            {/* Status Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Battery className="w-3 h-3" /> Battery Health
                 </div>
                 <div className="text-xl font-bold text-white">{selectedDrone.battery_level}%</div>
                 <div className="text-[10px] text-slate-500 mt-1">{selectedDrone.battery_cycles} Cycles</div>
                 <div className="w-full bg-slate-800 h-1 mt-2 rounded-full overflow-hidden">
                   <div className={`h-full ${selectedDrone.battery_level < 20 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{width: `${selectedDrone.battery_level}%`}} />
                 </div>
              </div>

              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Signal className="w-3 h-3" /> Link Quality
                 </div>
                 <div className="text-xl font-bold text-white">{selectedDrone.signal_strength}%</div>
                 <div className="text-[10px] text-emerald-400 mt-1">Stable (5ms)</div>
              </div>

              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Cpu className="w-3 h-3" /> CPU Load
                 </div>
                 <div className="text-xl font-bold text-white">12%</div>
                 <div className="text-[10px] text-slate-500 mt-1">Temp: 45°C</div>
              </div>

              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Navigation className="w-3 h-3" /> GPS Satellites
                 </div>
                 <div className="text-xl font-bold text-white">{selectedDrone.systems.gps_sats}</div>
                 <div className={`text-[10px] mt-1 ${selectedDrone.systems.gps_sats > 8 ? 'text-emerald-400' : 'text-amber-400'}`}>
                   {selectedDrone.systems.gps_sats > 8 ? '3D Fix Locked' : 'Searching...'}
                 </div>
              </div>
            </div>

            {/* Motor Diagnostics Visualization */}
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
              <h3 className="text-sm font-semibold text-slate-400 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Propulsion Systems
              </h3>
              
              <div className="flex items-center justify-center relative h-48">
                {/* Drone Schematic (CSS Drawing) */}
                <div className="relative w-32 h-32 border-2 border-slate-700 rounded-2xl flex items-center justify-center">
                   <div className="w-16 h-16 bg-slate-800 rounded-full border border-slate-600 flex items-center justify-center text-[10px] text-slate-500">
                     HULL
                   </div>
                   
                   {/* Motor Indicators */}
                   {/* FL */}
                   <div className="absolute -top-4 -left-4 bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-lg">
                      <div className="text-[10px] text-slate-500 mb-1">M1 (FL)</div>
                      <div className="text-xs font-mono text-emerald-400">{selectedDrone.systems.motor_fl.toFixed(1)}%</div>
                   </div>
                   {/* FR */}
                   <div className="absolute -top-4 -right-4 bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-lg text-right">
                      <div className="text-[10px] text-slate-500 mb-1">M2 (FR)</div>
                      <div className="text-xs font-mono text-emerald-400">{selectedDrone.systems.motor_fr.toFixed(1)}%</div>
                   </div>
                   {/* BL */}
                   <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-lg">
                      <div className="text-[10px] text-slate-500 mb-1">M3 (BL)</div>
                      <div className="text-xs font-mono text-emerald-400">{selectedDrone.systems.motor_bl.toFixed(1)}%</div>
                   </div>
                   {/* BR */}
                   <div className="absolute -bottom-4 -right-4 bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-lg text-right">
                      <div className="text-[10px] text-slate-500 mb-1">M4 (BR)</div>
                      <div className="text-xs font-mono text-emerald-400">{selectedDrone.systems.motor_br.toFixed(1)}%</div>
                   </div>
                </div>
              </div>
            </div>

            {/* Maintenance Log */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 mb-3">Recent Logs</h3>
              <div className="space-y-2">
                 <div className="p-3 bg-slate-800/30 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                       <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                       <span className="text-sm text-slate-300">Routine Post-Flight Check</span>
                    </div>
                    <span className="text-xs text-slate-500">2h ago</span>
                 </div>
                 {selectedDrone.status === 'maintenance' && (
                   <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex justify-between items-center">
                      <div className="flex items-center gap-3">
                         <AlertTriangle className="w-4 h-4 text-rose-500" />
                         <span className="text-sm text-rose-300">Rotor Obstruction Detected</span>
                      </div>
                      <span className="text-xs text-rose-400">Current</span>
                   </div>
                 )}
                 <div className="p-3 bg-slate-800/30 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                       <Wifi className="w-4 h-4 text-slate-500" />
                       <span className="text-sm text-slate-300">Firmware Updated to v4.2.1</span>
                    </div>
                    <span className="text-xs text-slate-500">1d ago</span>
                 </div>
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex gap-3">
             <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-700 transition-colors">
               View Full History
             </button>
             {selectedDrone.status === 'en_route' && (
               <button className="flex-1 py-2 bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-rose-900/20 flex items-center justify-center gap-2">
                 <Power className="w-4 h-4" /> Emergency Land
               </button>
             )}
             {(selectedDrone.status === 'idle' || selectedDrone.status === 'charging') && (
               <button className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2">
                 <ArrowUpRight className="w-4 h-4" /> Deploy Unit
               </button>
             )}
          </div>

        </div>
      </div>
    </div>
  );
}