import { useEffect, useState } from 'react';
import { Plane, Package, Activity, Zap, AlertTriangle, MapPin } from 'lucide-react';
import { supabase, Drone, Mission, Alert } from '../lib/supabase';

export default function Dashboard() {
  const [drones, setDrones] = useState<Drone[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [dronesData, missionsData, alertsData] = await Promise.all([
        supabase.from('drones').select('*').order('created_at', { ascending: false }),
        supabase.from('missions').select('*').eq('status', 'active').order('created_at', { ascending: false }),
        supabase.from('alerts').select('*').eq('read', false).order('created_at', { ascending: false }).limit(5),
      ]);

      if (dronesData.data) setDrones(dronesData.data);
      if (missionsData.data) setMissions(missionsData.data);
      if (alertsData.data) setAlerts(alertsData.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'idle': return 'text-gray-400';
      case 'en_route': return 'text-cyan-400';
      case 'delivering': return 'text-[#FFEA00]';
      case 'maintenance': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'warning': return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
      case 'info': return 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400';
      default: return 'bg-gray-500/10 border-gray-500/30 text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0B0F14]">
        <div className="text-cyan-400 flex items-center gap-3">
          <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-xl font-semibold">Loading AeroAid Systems...</span>
        </div>
      </div>
    );
  }

  const activeDrones = drones.filter(d => d.status !== 'idle').length;
  const totalMissions = missions.length;
  const avgBattery = Math.round(drones.reduce((sum, d) => sum + d.battery_percent, 0) / drones.length);

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
              <Plane className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-2xl font-bold text-cyan-400">{activeDrones}</span>
          </div>
          <div className="text-gray-400 text-sm">Active Drones</div>
          <div className="text-xs text-gray-500 mt-1">of {drones.length} total</div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-6 hover:border-[#FFEA00]/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-[#FFEA00]" />
            </div>
            <span className="text-2xl font-bold text-[#FFEA00]">{totalMissions}</span>
          </div>
          <div className="text-gray-400 text-sm">Active Missions</div>
          <div className="text-xs text-gray-500 mt-1">in progress</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-6 hover:border-green-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-green-400">{avgBattery}%</span>
          </div>
          <div className="text-gray-400 text-sm">Avg Battery</div>
          <div className="text-xs text-gray-500 mt-1">fleet health</div>
        </div>

        <div className="bg-gradient-to-br from-red-500/10 to-transparent backdrop-blur-sm border border-red-500/20 rounded-2xl p-6 hover:border-red-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <span className="text-2xl font-bold text-red-400">{alerts.length}</span>
          </div>
          <div className="text-gray-400 text-sm">Active Alerts</div>
          <div className="text-xs text-gray-500 mt-1">require attention</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Active Drones</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-xs text-cyan-400">Live</span>
            </div>
          </div>

          <div className="space-y-4">
            {drones.slice(0, 5).map((drone) => (
              <div
                key={drone.id}
                className="bg-gradient-to-r from-cyan-500/5 to-transparent border border-cyan-500/10 rounded-xl p-4 hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <Plane className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{drone.drone_id}</div>
                      <div className={`text-xs ${getStatusColor(drone.status)} capitalize`}>
                        {drone.status.replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-cyan-400">{drone.battery_percent}%</div>
                    <div className="text-xs text-gray-500">battery</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div>Speed: {drone.speed_kmh} km/h</div>
                  <div>v{drone.firmware_version}</div>
                </div>

                <div className="mt-2 bg-gray-800/50 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      drone.battery_percent > 70 ? 'bg-green-500' :
                      drone.battery_percent > 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${drone.battery_percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Active Missions</h2>
            <Package className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="space-y-4">
            {missions.map((mission) => (
              <div
                key={mission.id}
                className="bg-gradient-to-r from-[#FFEA00]/5 to-transparent border border-[#FFEA00]/10 rounded-xl p-4 hover:border-[#FFEA00]/30 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-white font-semibold">{mission.mission_code}</div>
                    <div className="text-sm text-gray-400 mt-1">{mission.destination_name}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs border ${getPriorityColor(mission.priority)}`}>
                    {mission.priority}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{mission.distance_km.toFixed(1)} km</span>
                  <span>•</span>
                  <span>ETA: {mission.eta_minutes} min</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="text-cyan-400">{mission.payload_type}</div>
                  <div className="text-gray-500">To: {mission.recipient_name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Recent Alerts</h2>
          <AlertTriangle className="w-5 h-5 text-red-400" />
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`border rounded-xl p-4 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold mb-1">{alert.title}</div>
                  <div className="text-sm opacity-80">{alert.message}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs border capitalize ${getSeverityColor(alert.severity)}`}>
                  {alert.severity}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
