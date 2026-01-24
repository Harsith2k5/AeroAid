import { useState, useEffect } from 'react';
import { 
  Package, 
  Thermometer, 
  Lock, 
  Unlock, 
  Droplets, 
  Battery, 
  AlertTriangle, 
  Snowflake, 
  Search, 
  RefreshCw, 
  History,
  ShieldCheck,
  Plane
} from 'lucide-react';

// --- Types ---
interface Telemetry {
  temp_current: number; // Celsius
  temp_target: number;
  humidity: number; // %
  battery: number; // %
  is_locked: boolean;
  tamper_alert: boolean;
  last_sync: string;
}

interface PayloadPod {
  id: string;
  code: string;
  type: 'Cryo-Box' | 'Standard Med' | 'Organ Transporter';
  status: 'in_transit' | 'storage' | 'maintenance';
  contents: string;
  assigned_drone?: string;
  destination?: string;
  telemetry: Telemetry;
}

// --- Mock Data ---
const MOCK_PODS: PayloadPod[] = [
  {
    id: '1', code: 'POD-X102', type: 'Cryo-Box', status: 'in_transit', 
    contents: 'O- Blood Units (x2)', assigned_drone: 'AX-01', destination: 'St. Mary Trauma',
    telemetry: { temp_current: 4.2, temp_target: 4.0, humidity: 45, battery: 88, is_locked: true, tamper_alert: false, last_sync: 'Just now' }
  },
  {
    id: '2', code: 'POD-M205', type: 'Standard Med', status: 'in_transit', 
    contents: 'Epinephrine Auto-Injectors', assigned_drone: 'AX-04', destination: 'Northside Clinic',
    telemetry: { temp_current: 22.5, temp_target: 22.0, humidity: 30, battery: 92, is_locked: true, tamper_alert: false, last_sync: '1m ago' }
  },
  {
    id: '3', code: 'POD-O900', type: 'Organ Transporter', status: 'storage', 
    contents: 'Empty (Sterilized)', 
    telemetry: { temp_current: 18.0, temp_target: 4.0, humidity: 10, battery: 100, is_locked: false, tamper_alert: false, last_sync: '5m ago' }
  },
  {
    id: '4', code: 'POD-X105', type: 'Cryo-Box', status: 'maintenance', 
    contents: 'N/A - Sensor Calibration', 
    telemetry: { temp_current: 12.4, temp_target: 4.0, humidity: 55, battery: 15, is_locked: true, tamper_alert: true, last_sync: '2d ago' }
  },
];

export default function SmartPayloads() {
  const [pods, setPods] = useState<PayloadPod[]>(MOCK_PODS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_PODS[0].id);
  const [search, setSearch] = useState('');

  // Simulation: Fluctuate temperature slightly to make it look "alive"
  useEffect(() => {
    const interval = setInterval(() => {
      setPods(prev => prev.map(pod => {
        if (pod.status === 'in_transit') {
          const noise = (Math.random() * 0.2) - 0.1;
          return {
            ...pod,
            telemetry: {
              ...pod.telemetry,
              temp_current: Number((pod.telemetry.temp_current + noise).toFixed(2))
            }
          };
        }
        return pod;
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const selectedPod = pods.find(p => p.id === selectedId) || pods[0];

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'in_transit': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'storage': return 'text-slate-400 bg-slate-800 border-slate-700';
      case 'maintenance': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      default: return 'text-slate-400';
    }
  };

  const handleToggleLock = () => {
    setPods(prev => prev.map(p => 
      p.id === selectedId 
        ? { ...p, telemetry: { ...p.telemetry, is_locked: !p.telemetry.is_locked } }
        : p
    ));
  };

  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* 1. Header & Quick Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center shrink-0 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Smart Payloads</h2>
          <p className="text-slate-500 text-sm">Bio-secure container management and thermal logs.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <Snowflake className="w-5 h-5 text-cyan-400" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">
                 {pods.filter(p => p.type === 'Cryo-Box' && p.status === 'in_transit').length}
               </div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Active Cold Chain</div>
             </div>
           </div>
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <AlertTriangle className="w-5 h-5 text-amber-500" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">
                 {pods.filter(p => p.telemetry.tamper_alert).length}
               </div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Tamper Alerts</div>
             </div>
           </div>
        </div>
      </div>

      {/* 2. Main Split View */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* LEFT PANEL: Pod List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
          
          {/* Search */}
          <div className="p-4 border-b border-slate-800">
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search Pod ID or Contents..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50"
                />
             </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
             {pods
               .filter(p => p.code.toLowerCase().includes(search.toLowerCase()) || p.contents.toLowerCase().includes(search.toLowerCase()))
               .map(pod => (
               <button
                 key={pod.id}
                 onClick={() => setSelectedId(pod.id)}
                 className={`w-full p-4 rounded-xl border text-left transition-all group relative overflow-hidden
                   ${selectedId === pod.id 
                     ? 'bg-slate-800 border-indigo-500/30 shadow-lg' 
                     : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-800'
                   }
                 `}
               >
                 {selectedId === pod.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />}
                 
                 <div className="flex justify-between items-start mb-2 pl-2">
                   <div>
                     <span className="text-sm font-bold text-white block">{pod.code}</span>
                     <span className="text-[10px] text-slate-500">{pod.type}</span>
                   </div>
                   <div className="flex flex-col items-end gap-1">
                     <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded border ${getStatusColor(pod.status)}`}>
                       {pod.status.replace('_', ' ')}
                     </span>
                     {pod.telemetry.is_locked ? (
                       <Lock className="w-3 h-3 text-emerald-500" />
                     ) : (
                       <Unlock className="w-3 h-3 text-amber-500" />
                     )}
                   </div>
                 </div>

                 {/* Contents Preview */}
                 <div className="pl-2 mt-2">
                   <div className="text-xs text-slate-300 truncate max-w-[200px] flex items-center gap-2">
                     <Package className="w-3 h-3 text-slate-500" />
                     {pod.contents}
                   </div>
                   {/* Temp Indicator */}
                   <div className={`text-[10px] mt-1 font-mono flex items-center gap-1
                     ${Math.abs(pod.telemetry.temp_current - pod.telemetry.temp_target) > 2 ? 'text-rose-400' : 'text-emerald-400'}
                   `}>
                     <Thermometer className="w-3 h-3" />
                     {pod.telemetry.temp_current}°C
                   </div>
                 </div>
               </button>
             ))}
          </div>
        </div>

        {/* RIGHT PANEL: Telemetry Deck */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex justify-between items-start">
             <div>
               <div className="flex items-center gap-3">
                 <h2 className="text-2xl font-bold text-white tracking-tight">{selectedPod.code}</h2>
                 <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono text-slate-400">
                   FW-v2.1
                 </span>
               </div>
               <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                 <span>{selectedPod.type}</span>
                 {selectedPod.assigned_drone && (
                   <>
                     <span>•</span>
                     <span className="flex items-center gap-1 text-indigo-400">
                       <Plane className="w-3 h-3" /> Attached to {selectedPod.assigned_drone}
                     </span>
                   </>
                 )}
               </p>
             </div>

             <div className="text-right">
               <div className="flex items-center justify-end gap-2 text-xs text-slate-400">
                 <RefreshCw className="w-3 h-3 animate-spin duration-[3000ms]" />
                 Syncing
               </div>
               <div className="text-[10px] text-slate-600 mt-0.5">Last: {selectedPod.telemetry.last_sync}</div>
             </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            
            {/* 1. Vital Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Temperature */}
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-10">
                   <Thermometer className="w-12 h-12 text-white" />
                 </div>
                 <div className="text-slate-500 text-xs mb-1">Temperature</div>
                 <div className={`text-2xl font-bold ${
                   Math.abs(selectedPod.telemetry.temp_current - selectedPod.telemetry.temp_target) > 2 ? 'text-rose-400' : 'text-emerald-400'
                 }`}>
                   {selectedPod.telemetry.temp_current}°C
                 </div>
                 <div className="text-[10px] text-slate-500 mt-1">Target: {selectedPod.telemetry.temp_target}°C</div>
              </div>

              {/* Humidity */}
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-10">
                   <Droplets className="w-12 h-12 text-cyan-400" />
                 </div>
                 <div className="text-slate-500 text-xs mb-1">Humidity</div>
                 <div className="text-2xl font-bold text-cyan-400">
                   {selectedPod.telemetry.humidity}%
                 </div>
                 <div className="text-[10px] text-slate-500 mt-1">Optimal Range</div>
              </div>

              {/* Battery */}
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1">Internal Power</div>
                 <div className="text-2xl font-bold text-slate-200">
                   {selectedPod.telemetry.battery}%
                 </div>
                 <div className="w-full bg-slate-800 h-1 mt-2 rounded-full overflow-hidden">
                   <div className={`h-full ${selectedPod.telemetry.battery < 20 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{width: `${selectedPod.telemetry.battery}%`}} />
                 </div>
              </div>

              {/* Security Status */}
              <div className={`p-4 border rounded-xl flex flex-col justify-center items-center gap-2 transition-colors ${
                selectedPod.telemetry.is_locked 
                  ? 'bg-emerald-500/5 border-emerald-500/20' 
                  : 'bg-amber-500/5 border-amber-500/20'
              }`}>
                 {selectedPod.telemetry.is_locked ? (
                   <>
                     <ShieldCheck className="w-8 h-8 text-emerald-500" />
                     <span className="text-xs font-bold text-emerald-400 uppercase">Secured</span>
                   </>
                 ) : (
                   <>
                     <Unlock className="w-8 h-8 text-amber-500" />
                     <span className="text-xs font-bold text-amber-400 uppercase">Unlocked</span>
                   </>
                 )}
              </div>
            </div>

            {/* 2. Visual Cargo Manifest */}
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-6">
               <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                 <Package className="w-4 h-4" /> Cargo Manifest
               </h3>
               
               <div className="flex items-start gap-4 p-4 bg-slate-900 border border-slate-800 rounded-lg">
                 {/* Visual Box Icon */}
                 <div className="w-16 h-16 bg-slate-800 rounded border border-slate-700 flex items-center justify-center shrink-0">
                   {selectedPod.type === 'Cryo-Box' ? (
                     <Snowflake className="w-8 h-8 text-cyan-500/50" />
                   ) : (
                     <Package className="w-8 h-8 text-indigo-500/50" />
                   )}
                 </div>
                 
                 <div className="flex-1">
                   <div className="text-base font-medium text-white">{selectedPod.contents}</div>
                   <div className="text-xs text-slate-500 mt-1">
                     Destination: <span className="text-slate-300">{selectedPod.destination || 'Unassigned'}</span>
                   </div>
                   
                   {/* Timeline Mock */}
                   <div className="flex items-center gap-2 mt-4 text-[10px] text-slate-500">
                      <span className="text-emerald-400">Loaded 10:30 AM</span>
                      <span className="w-4 h-px bg-slate-700" />
                      <span className="text-indigo-400">Sealed 10:35 AM</span>
                      <span className="w-4 h-px bg-slate-700" />
                      <span>In Transit</span>
                   </div>
                 </div>
               </div>

               {selectedPod.telemetry.tamper_alert && (
                 <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
                    <div>
                      <div className="text-sm font-bold text-rose-400">Tamper Seal Broken</div>
                      <div className="text-xs text-rose-300/70">Manual inspection required immediately.</div>
                    </div>
                 </div>
               )}
            </div>

            {/* 3. Temperature Graph (CSS Visual) */}
            <div>
               <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                 <History className="w-4 h-4" /> Thermal Log (Last 1h)
               </h3>
               <div className="h-24 flex items-end justify-between gap-1 px-1">
                  {[...Array(20)].map((_, i) => {
                    // Generate random bar heights around a "stable" temp
                    const height = 40 + Math.random() * 40;
                    const isSpike = Math.random() > 0.9;
                    return (
                      <div 
                        key={i} 
                        className={`w-full rounded-t-sm transition-all duration-500 ${isSpike ? 'bg-rose-500/50' : 'bg-emerald-500/20'}`} 
                        style={{ height: `${isSpike ? 90 : height}%` }}
                      />
                    );
                  })}
               </div>
               <div className="border-t border-slate-700 mt-1 pt-1 flex justify-between text-[10px] text-slate-600 font-mono">
                 <span>-60m</span>
                 <span>-30m</span>
                 <span>Now</span>
               </div>
            </div>

          </div>

          {/* Footer Controls */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex gap-3">
             <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-700 transition-colors">
               Adjust Temp
             </button>
             <button 
               onClick={handleToggleLock}
               className={`flex-1 py-2 text-white text-sm font-medium rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
                 selectedPod.telemetry.is_locked 
                   ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/20' 
                   : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/20'
               }`}
             >
               {selectedPod.telemetry.is_locked ? (
                 <><Unlock className="w-4 h-4" /> Remote Unlock</>
               ) : (
                 <><Lock className="w-4 h-4" /> Engage Lock</>
               )}
             </button>
          </div>

        </div>
      </div>
    </div>
  );
}