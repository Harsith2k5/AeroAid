import { useState, useEffect } from 'react';
import { 
  Server, 
  Wifi, 
  Zap, 
  Anchor, 
  Activity, 
  Cpu, 
  Search, 
  Filter, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Signal, 
  MapPin,
  Power,
  RotateCcw,Clock
} from 'lucide-react';

// --- Types ---
type NodeType = 'Hub' | 'Relay Tower' | 'Medical Depot';
type NodeStatus = 'online' | 'offline' | 'maintenance' | 'congested';

interface NodeTelemetry {
  uptime: string;
  load: number; // %
  temp: number; // Celsius
  power_draw: number; // kW
  active_connections?: number; // For towers
  dock_capacity?: number; // For hubs
  docks_available?: number; // For hubs
}

interface NetworkNode {
  id: string;
  code: string;
  name: string;
  type: NodeType;
  status: NodeStatus;
  location: string;
  telemetry: NodeTelemetry;
}

// --- Mock Data ---
const MOCK_NODES: NetworkNode[] = [
  {
    id: '1', code: 'HUB-ALPHA', name: 'Central Command Hub', type: 'Hub', status: 'online', 
    location: 'Downtown Sector 1',
    telemetry: { uptime: '45d 12h', load: 78, temp: 42, power_draw: 12.5, dock_capacity: 12, docks_available: 3 }
  },
  {
    id: '2', code: 'TOWER-WEST', name: 'Westside Relay', type: 'Relay Tower', status: 'online', 
    location: 'West Hills Summit',
    telemetry: { uptime: '12d 4h', load: 45, temp: 38, power_draw: 2.1, active_connections: 142 }
  },
  {
    id: '3', code: 'DEPOT-ST-MARY', name: 'St. Mary Cold Storage', type: 'Medical Depot', status: 'congested', 
    location: 'St. Mary Hospital Roof',
    telemetry: { uptime: '22d 8h', load: 92, temp: 18, power_draw: 8.4 }
  },
  {
    id: '4', code: 'TOWER-NORTH', name: 'North Corridor Relay', type: 'Relay Tower', status: 'maintenance', 
    location: 'Industrial Park Block 4',
    telemetry: { uptime: '0h 0m', load: 0, temp: 22, power_draw: 0.5, active_connections: 0 }
  },
  {
    id: '5', code: 'HUB-BETA', name: 'Suburban Hub', type: 'Hub', status: 'online', 
    location: 'Eastern Suburbs',
    telemetry: { uptime: '8d 14h', load: 32, temp: 35, power_draw: 6.2, dock_capacity: 8, docks_available: 6 }
  },
];

export default function NetworkNodes() {
  const [nodes, setNodes] = useState<NetworkNode[]>(MOCK_NODES);
  const [selectedId, setSelectedId] = useState<string>(MOCK_NODES[0].id);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'All' | NodeType>('All');

  // Simulation: Fluctuate Load
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(n => {
        if (n.status === 'online' || n.status === 'congested') {
           return {
             ...n,
             telemetry: {
               ...n.telemetry,
               load: Math.min(100, Math.max(0, n.telemetry.load + (Math.random() * 6 - 3)))
             }
           };
        }
        return n;
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const selectedNode = nodes.find(n => n.id === selectedId) || nodes[0];

  const filteredNodes = nodes.filter(n => {
     const matchesSearch = n.name.toLowerCase().includes(search.toLowerCase()) || n.code.toLowerCase().includes(search.toLowerCase());
     const matchesFilter = filterType === 'All' || n.type === filterType;
     return matchesSearch && matchesFilter;
  });

  const getStatusColor = (s: NodeStatus) => {
    switch (s) {
      case 'online': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'offline': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'maintenance': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'congested': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default: return 'text-slate-400';
    }
  };

  const getNodeIcon = (type: NodeType) => {
    switch (type) {
      case 'Hub': return Anchor;
      case 'Relay Tower': return Wifi;
      case 'Medical Depot': return Server;
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* 1. Header & Quick Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center shrink-0 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight">Network Infrastructure</h2>
          <p className="text-slate-500 text-sm">Physical layer status and power grid monitoring.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <Activity className="w-5 h-5 text-emerald-400" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">99.9%</div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Network Uptime</div>
             </div>
           </div>
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-3">
             <Zap className="w-5 h-5 text-amber-400" />
             <div>
               <div className="text-lg font-bold text-slate-100 leading-none">245 kW</div>
               <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Total Draw</div>
             </div>
           </div>
        </div>
      </div>

      {/* 2. Main Split View */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* LEFT PANEL: Node List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
          
          {/* Controls */}
          <div className="p-4 border-b border-slate-800 space-y-3">
             <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search Nodes..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50"
                />
             </div>
             <div className="flex gap-2">
               {(['All', 'Hub', 'Relay Tower', 'Medical Depot'] as const).map((t) => (
                 <button
                   key={t}
                   onClick={() => setFilterType(t as any)}
                   className={`px-3 py-1.5 text-[10px] uppercase font-bold rounded border transition-colors ${
                     filterType === t 
                     ? 'bg-slate-800 text-white border-slate-600' 
                     : 'bg-transparent text-slate-500 border-transparent hover:bg-slate-800/50'
                   }`}
                 >
                   {t === 'Medical Depot' ? 'Depot' : t}
                 </button>
               ))}
             </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
             {filteredNodes.map(node => {
               const Icon = getNodeIcon(node.type);
               return (
                 <button
                   key={node.id}
                   onClick={() => setSelectedId(node.id)}
                   className={`w-full p-4 rounded-xl border text-left transition-all group relative overflow-hidden
                     ${selectedId === node.id 
                       ? 'bg-slate-800 border-indigo-500/30 shadow-lg' 
                       : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-800'
                     }
                   `}
                 >
                   {selectedId === node.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />}
                   
                   <div className="flex justify-between items-start mb-2 pl-2">
                     <div className="flex items-center gap-3">
                       <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
                         <Icon className="w-4 h-4" />
                       </div>
                       <div>
                         <span className="text-sm font-bold text-white block">{node.name}</span>
                         <span className="text-[10px] text-slate-500">{node.code}</span>
                       </div>
                     </div>
                     <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded border ${getStatusColor(node.status)}`}>
                       {node.status}
                     </span>
                   </div>

                   {/* Mini Bar */}
                   <div className="pl-2 mt-3 flex items-center gap-3 text-[10px] text-slate-500">
                      <div className="flex-1 flex items-center gap-2">
                        <span>Load</span>
                        <div className="flex-1 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${node.telemetry.load > 90 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{width: `${node.telemetry.load}%`}} />
                        </div>
                        <span>{Math.round(node.telemetry.load)}%</span>
                      </div>
                   </div>
                 </button>
               );
             })}
          </div>
        </div>

        {/* RIGHT PANEL: Details Deck */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex justify-between items-start">
             <div>
               <div className="flex items-center gap-3">
                 <h2 className="text-2xl font-bold text-white tracking-tight">{selectedNode.name}</h2>
               </div>
               <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                 <div className="flex items-center gap-1.5">
                   <MapPin className="w-3 h-3 text-indigo-400" />
                   {selectedNode.location}
                 </div>
                 <span>•</span>
                 <div className="flex items-center gap-1.5">
                   <Clock className="w-3 h-3 text-emerald-400" /> {/* Clock icon needed in imports? Used RotateCcw for simplicity below or add Clock to imports */}
                   Uptime: {selectedNode.telemetry.uptime}
                 </div>
               </div>
             </div>

             <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors border border-transparent hover:border-slate-700">
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button className="px-3 py-1.5 bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700 rounded-lg hover:text-white hover:bg-slate-700">
                   System Log
                </button>
             </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            
            {/* 1. Vital Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Cpu className="w-3 h-3" /> System Load
                 </div>
                 <div className="text-2xl font-bold text-white">{Math.round(selectedNode.telemetry.load)}%</div>
                 <div className="w-full bg-slate-950 h-1 mt-2 rounded-full overflow-hidden">
                   <div className={`h-full ${selectedNode.telemetry.load > 90 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{width: `${selectedNode.telemetry.load}%`}} />
                 </div>
              </div>

              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Zap className="w-3 h-3" /> Power Draw
                 </div>
                 <div className="text-2xl font-bold text-white">{selectedNode.telemetry.power_draw} kW</div>
                 <div className="text-[10px] text-emerald-400 mt-1">Grid Stable</div>
              </div>

              {selectedNode.type === 'Relay Tower' ? (
                <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                   <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                     <Signal className="w-3 h-3" /> Active Links
                   </div>
                   <div className="text-2xl font-bold text-white">{selectedNode.telemetry.active_connections}</div>
                   <div className="text-[10px] text-slate-500 mt-1">Bandwidth: 1.2 Gbps</div>
                </div>
              ) : (
                <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                   <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                     <Anchor className="w-3 h-3" /> Dock Status
                   </div>
                   <div className="text-2xl font-bold text-white">
                     {selectedNode.telemetry.docks_available} <span className="text-sm text-slate-500 font-normal">/ {selectedNode.telemetry.dock_capacity} Free</span>
                   </div>
                   <div className="text-[10px] text-slate-500 mt-1">2 Charging</div>
                </div>
              )}

               <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                 <div className="text-slate-500 text-xs mb-1 flex items-center gap-2">
                   <Activity className="w-3 h-3" /> Core Temp
                 </div>
                 <div className={`text-2xl font-bold ${selectedNode.telemetry.temp > 70 ? 'text-rose-400' : 'text-emerald-400'}`}>
                   {selectedNode.telemetry.temp}°C
                 </div>
                 <div className="text-[10px] text-slate-500 mt-1">Fan Speed: 45%</div>
              </div>
            </div>

            {/* 2. Visualizers (Conditional based on type) */}
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-6">
               
               {/* HUB VISUALIZER */}
               {selectedNode.type === 'Hub' && (
                 <>
                   <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                     <Anchor className="w-4 h-4" /> Docking Bay Layout
                   </h3>
                   <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                     {[...Array(selectedNode.telemetry.dock_capacity)].map((_, i) => {
                       const isOccupied = i >= (selectedNode.telemetry.docks_available || 0);
                       return (
                         <div key={i} className={`aspect-square rounded-lg border flex flex-col items-center justify-center gap-1 transition-all
                           ${isOccupied 
                             ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.1)]' 
                             : 'bg-slate-900 border-slate-800 opacity-50'
                           }
                         `}>
                           <div className={`w-2 h-2 rounded-full ${isOccupied ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`} />
                           <span className="text-[10px] text-slate-500 font-mono">D-{i+1}</span>
                         </div>
                       );
                     })}
                   </div>
                 </>
               )}

               {/* TOWER VISUALIZER */}
               {selectedNode.type === 'Relay Tower' && (
                 <>
                   <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                     <Signal className="w-4 h-4" /> Signal Coverage Heatmap
                   </h3>
                   <div className="h-48 rounded-lg bg-slate-900 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.2),transparent_70%)]" />
                      {/* Pulse rings */}
                      <div className="absolute w-32 h-32 border border-indigo-500/30 rounded-full animate-ping" />
                      <div className="absolute w-64 h-64 border border-indigo-500/10 rounded-full" />
                      
                      {/* Center Tower */}
                      <div className="relative z-10 flex flex-col items-center">
                        <Wifi className="w-8 h-8 text-indigo-400" />
                        <span className="text-[10px] text-slate-400 mt-2 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                          Radius: 12km
                        </span>
                      </div>
                   </div>
                 </>
               )}

               {/* DEPOT VISUALIZER */}
               {selectedNode.type === 'Medical Depot' && (
                 <>
                   <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                     <Server className="w-4 h-4" /> Storage Capacity
                   </h3>
                   <div className="space-y-4">
                     <div>
                       <div className="flex justify-between text-xs mb-1">
                         <span className="text-slate-400">Cold Chain (Blood/Organs)</span>
                         <span className="text-emerald-400">85% Full</span>
                       </div>
                       <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                         <div className="h-full bg-emerald-500 w-[85%]" />
                       </div>
                     </div>
                     <div>
                       <div className="flex justify-between text-xs mb-1">
                         <span className="text-slate-400">Ambient (Equipment/Kits)</span>
                         <span className="text-indigo-400">42% Full</span>
                       </div>
                       <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                         <div className="h-full bg-indigo-500 w-[42%]" />
                       </div>
                     </div>
                   </div>
                 </>
               )}

            </div>

            {/* Logs */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-400">Recent Events</h3>
              <div className="p-3 bg-slate-800/30 rounded-lg flex items-center gap-3 border border-slate-800/50">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-slate-300">Daily diagnostic scan completed. Systems nominal.</span>
                <span className="ml-auto text-xs text-slate-500">2h ago</span>
              </div>
            </div>

          </div>

          {/* Footer Controls */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex gap-3">
             <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-lg border border-slate-700 transition-colors">
               Run Diagnostics
             </button>
             <button className="flex-1 py-2 bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/30 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
               <Power className="w-4 h-4" /> Reboot Node
             </button>
          </div>

        </div>
      </div>
    </div>
  );
}