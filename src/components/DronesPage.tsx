import { useEffect, useState } from 'react';
import { Plane, Battery, MapPin, Wrench, RefreshCw } from 'lucide-react';
import { supabase, Drone, Hub } from '../lib/supabase';

export default function DronesPage() {
  const [drones, setDrones] = useState<Drone[]>([]);
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [dronesData, hubsData] = await Promise.all([
        supabase.from('drones').select('*').order('drone_id', { ascending: true }),
        supabase.from('hubs').select('*'),
      ]);

      if (dronesData.data) setDrones(dronesData.data);
      if (hubsData.data) setHubs(hubsData.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const getHubName = (hubId: string) => {
    const hub = hubs.find(h => h.id === hubId);
    return hub?.name || 'Unknown Hub';
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      idle: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
      en_route: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      delivering: 'bg-[#FFEA00]/20 text-[#FFEA00] border-[#FFEA00]/30',
      maintenance: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    };
    return styles[status as keyof typeof styles] || styles.idle;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Drone Fleet Management</h1>
          <p className="text-gray-400">Monitor and manage all drones in the network</p>
        </div>
        <button
          onClick={fetchData}
          className="px-4 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/30 transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drones.map((drone) => (
          <div
            key={drone.id}
            className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Plane className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg">{drone.drone_id}</div>
                  <div className={`text-xs px-2 py-1 rounded-full border inline-block mt-1 ${getStatusBadge(drone.status)}`}>
                    {drone.status.replace('_', ' ')}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400">
                  <Battery className="w-4 h-4" />
                  <span className="text-sm">Battery</span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${
                    drone.battery_percent > 70 ? 'text-green-400' :
                    drone.battery_percent > 40 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {drone.battery_percent}%
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    drone.battery_percent > 70 ? 'bg-green-500' :
                    drone.battery_percent > 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${drone.battery_percent}%` }}
                />
              </div>

              <div className="pt-3 border-t border-cyan-500/10 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Speed</span>
                  <span className="text-cyan-400 font-semibold">{drone.speed_kmh} km/h</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Firmware</span>
                  <span className="text-white">v{drone.firmware_version}</span>
                </div>

                <div className="flex items-start justify-between text-sm">
                  <span className="text-gray-400">Location</span>
                  <div className="text-right">
                    <div className="text-white text-xs">
                      {drone.current_lat.toFixed(4)}, {drone.current_lng.toFixed(4)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Hub</span>
                  <span className="text-cyan-400 text-xs">{getHubName(drone.hub_id)}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-1">
                    <Wrench className="w-3 h-3" />
                    Last Service
                  </span>
                  <span className="text-white text-xs">
                    {new Date(drone.last_maintenance).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-cyan-500/10">
              <button className="w-full py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all text-sm font-semibold">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Hub Control Centers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hubs.map((hub) => (
            <div
              key={hub.id}
              className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent border border-[#FFEA00]/20 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#FFEA00]/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#FFEA00]" />
                </div>
                <div>
                  <div className="text-white font-bold">{hub.name}</div>
                  <div className="text-xs text-gray-400">{hub.location}</div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Power Level</span>
                  <span className="text-green-400 font-semibold">{hub.power_level}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Pods Available</span>
                  <span className="text-cyan-400 font-semibold">{hub.pods_available}/{hub.storage_capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status</span>
                  <span className={hub.operational ? 'text-green-400' : 'text-red-400'}>
                    {hub.operational ? 'Operational' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
