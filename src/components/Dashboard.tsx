import { useEffect, useState } from 'react';
import { 
  Plane, 
  Activity, 
  Zap, 
  AlertOctagon, 
  MapPin, 
  Thermometer, 
  Clock, 
  Package,
  Wind,
  CheckCircle2,
  MoreHorizontal
} from 'lucide-react';

// --- Types ---
interface Drone {
  id: string;
  drone_id: string;
  status: 'idle' | 'en_route' | 'delivering' | 'returning' | 'maintenance';
  battery_percent: number;
  speed_kmh: number;
  location: string;
  payload_temp?: number;
}

interface Mission {
  id: string;
  mission_code: string;
  priority: 'critical' | 'high' | 'standard';
  payload_type: string;
  destination: string;
  eta_minutes: number;
  distance_km: number;
  status: 'active' | 'pending';
  recipient: string;
}

interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
}

export default function AeroDashboard() {
  const [drones, setDrones] = useState<Drone[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  // --- Mock Data & Simulation (Identical logic, new styling) ---
  const generateMockData = () => {
    const mockDrones: Drone[] = [
      { id: '1', drone_id: 'AX-01', status: 'delivering', battery_percent: 78, speed_kmh: 65, location: 'Sector 4', payload_temp: 4.2 },
      { id: '2', drone_id: 'AX-04', status: 'en_route', battery_percent: 92, speed_kmh: 80, location: 'Sector 7', payload_temp: 3.8 },
      { id: '3', drone_id: 'AX-09', status: 'returning', battery_percent: 45, speed_kmh: 55, location: 'Sector 1' },
      { id: '4', drone_id: 'AX-02', status: 'idle', battery_percent: 100, speed_kmh: 0, location: 'Hub Central' },
      { id: '5', drone_id: 'AX-05', status: 'maintenance', battery_percent: 12, speed_kmh: 0, location: 'Hub Central' },
    ];

    const mockMissions: Mission[] = [
      { id: '1', mission_code: 'TX-2941', priority: 'critical', payload_type: 'O- Blood Units', destination: 'St. Mary Trauma', recipient: 'Dr. Evans', eta_minutes: 4, distance_km: 3.2, status: 'active' },
      { id: '2', mission_code: 'TX-2942', priority: 'high', payload_type: 'AED Kit', destination: 'Metro Station 4', recipient: 'Station Master', eta_minutes: 7, distance_km: 5.1, status: 'active' },
      { id: '3', mission_code: 'TX-2943', priority: 'critical', payload_type: 'Epinephrine', destination: 'Northside Clinic', recipient: 'Nurse Joy', eta_minutes: 12, distance_km: 8.4, status: 'active' },
      { id: '4', mission_code: 'TX-2944', priority: 'standard', payload_type: 'Lab Samples', destination: 'City Path Lab', recipient: 'Lab Tech A.', eta_minutes: 15, distance_km: 11.0, status: 'active' },
    ];

    const mockAlerts: Alert[] = [
      { id: '1', severity: 'warning', title: 'High Wind Shear', message: 'Gusts >40km/h in Sector 7.', timestamp: '10:42 AM' },
      { id: '2', severity: 'critical', title: 'Temp Excursion', message: 'AX-01 payload rising (4.2°C).', timestamp: '10:38 AM' },
    ];

    setDrones(mockDrones);
    setMissions(mockMissions);
    setAlerts(mockAlerts);
    setLoading(false);
  };

  useEffect(() => {
    generateMockData();
    const interval = setInterval(() => {
      setDrones(prev => prev.map(d => ({
        ...d,
        battery_percent: d.status !== 'idle' && d.status !== 'maintenance' ? Math.max(0, d.battery_percent - 1) : d.battery_percent,
      })));
      setMissions(prev => prev.map(m => ({ ...m, eta_minutes: Math.max(1, m.eta_minutes - (Math.random() > 0.8 ? 1 : 0)) })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // --- Helpers ---
  const getPriorityBadge = (priority: string) => {
    const styles = {
      critical: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      high: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      standard: 'bg-slate-700/50 text-slate-300 border-slate-600/50'
    };
    return `px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded border ${styles[priority as keyof typeof styles]}`;
  };

  const getStatusDot = (status: string) => {
    const colors = {
      idle: 'bg-slate-500',
      en_route: 'bg-indigo-500',
      delivering: 'bg-emerald-500 animate-pulse',
      returning: 'bg-blue-500',
      maintenance: 'bg-amber-500',
    };
    return colors[status as keyof typeof colors] || 'bg-slate-500';
  };

  if (loading) return <div className="h-screen bg-slate-950 flex items-center justify-center text-slate-500">Loading AeroAID...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Plane className="w-5 h-5 text-white transform -rotate-45" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-100">
              Aero<span className="text-indigo-400">AID</span> <span className="text-slate-600 font-light mx-2">|</span> <span className="text-sm text-slate-400 font-normal">Command Center</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <div className="hidden md:flex items-center gap-2 text-slate-400">
              <Wind className="w-4 h-4" />
              <span>12 km/h NW</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-medium text-xs">Systems Nominal</span>
            </div>
            <div className="w-8 h-8 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center">
              <span className="text-xs font-bold text-slate-300">OP</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* KPI Section */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Fleet', value: drones.filter(d => d.status !== 'idle').length, icon: Plane, color: 'text-indigo-400' },
            { label: 'Critical Tasks', value: missions.filter(m => m.priority === 'critical').length, icon: Activity, color: 'text-rose-400' },
            { label: 'Avg Battery', value: `${Math.round(drones.reduce((a,b)=>a+b.battery_percent,0)/drones.length)}%`, icon: Zap, color: 'text-emerald-400' },
            { label: 'Active Alerts', value: alerts.length, icon: AlertOctagon, color: 'text-amber-400' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center justify-between shadow-sm hover:border-slate-700 transition-colors">
              <div>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-semibold text-slate-100 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Column: Missions */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-slate-200">Live Logistics</h2>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium">View Full Manifest &rarr;</button>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/50 text-slate-400 font-medium border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4">ID & Payload</th>
                    <th className="px-6 py-4">Destination</th>
                    <th className="px-6 py-4">Priority</th>
                    <th className="px-6 py-4 text-right">ETA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {missions.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-800 rounded-lg text-slate-400 group-hover:text-indigo-400 transition-colors">
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-medium text-slate-200">{m.payload_type}</div>
                            <div className="text-xs text-slate-500 font-mono">{m.mission_code}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-300">{m.destination}</div>
                        <div className="text-xs text-slate-500">{m.distance_km} km • {m.recipient}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={getPriorityBadge(m.priority)}>{m.priority}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="font-mono text-slate-200">{m.eta_minutes} min</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar: Drones & Alerts */}
          <div className="space-y-8">
            
            {/* Fleet Status */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-slate-200">Fleet Health</h2>
                <MoreHorizontal className="w-4 h-4 text-slate-500 cursor-pointer" />
              </div>
              
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2 shadow-sm">
                {drones.map((d) => (
                  <div key={d.id} className="flex items-center justify-between p-3 hover:bg-slate-800/50 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${getStatusDot(d.status)}`} />
                      <div>
                        <div className="text-sm font-medium text-slate-200">{d.drone_id}</div>
                        <div className="text-xs text-slate-500 capitalize">{d.status.replace('_', ' ')}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {d.payload_temp && (
                        <div className={`text-xs font-mono flex items-center gap-1 ${d.payload_temp > 6 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          <Thermometer className="w-3 h-3" />
                          {d.payload_temp}°C
                        </div>
                      )}
                      <div className="w-16">
                        <div className="flex justify-end text-[10px] text-slate-400 mb-1">{d.battery_percent}%</div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${d.battery_percent < 20 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${d.battery_percent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts - Minimalist */}
            <div className="space-y-4">
               <h2 className="text-lg font-medium text-slate-200">System Feed</h2>
               <div className="space-y-3">
                 {alerts.map(alert => (
                   <div key={alert.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex gap-3 shadow-sm">
                     <AlertOctagon className={`w-5 h-5 flex-shrink-0 ${alert.severity === 'critical' ? 'text-rose-500' : 'text-amber-500'}`} />
                     <div>
                       <div className="flex items-center justify-between">
                         <h4 className="text-sm font-medium text-slate-200">{alert.title}</h4>
                         <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                       </div>
                       <p className="text-xs text-slate-400 mt-1 leading-relaxed">{alert.message}</p>
                     </div>
                   </div>
                 ))}
                 <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex gap-3 opacity-50">
                    <CheckCircle2 className="w-5 h-5 text-slate-600" />
                    <div>
                      <h4 className="text-sm font-medium text-slate-400">Route Optimization</h4>
                      <p className="text-xs text-slate-500 mt-1">Daily calibration complete.</p>
                    </div>
                 </div>
               </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}