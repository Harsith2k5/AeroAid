import { useEffect, useState } from 'react';
import { Package, Thermometer, Lock, Unlock, MapPin } from 'lucide-react';
import { supabase, MedicalPod, Hub } from '../lib/supabase';

export default function MedicalPodsPage() {
  const [pods, setPods] = useState<MedicalPod[]>([]);
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [podsData, hubsData] = await Promise.all([
        supabase.from('medical_pods').select('*').order('created_at', { ascending: false }),
        supabase.from('hubs').select('*'),
      ]);

      if (podsData.data) setPods(podsData.data);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in_transit': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'delivered': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    const colors: { [key: string]: string } = {
      blood: 'text-red-400',
      adrenaline: 'text-[#FFEA00]',
      insulin: 'text-blue-400',
      defibrillator: 'text-orange-400',
      trauma_kit: 'text-purple-400',
    };
    return colors[type] || 'text-gray-400';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const availablePods = pods.filter(p => p.status === 'available').length;
  const inTransitPods = pods.filter(p => p.status === 'in_transit').length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Medical Pod Management</h1>
        <p className="text-gray-400">IoT-enabled temperature-controlled medical supply pods</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">{availablePods}</div>
          <div className="text-sm text-gray-400">Available Pods</div>
          <div className="text-xs text-gray-500 mt-2">Ready for deployment</div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
            <MapPin className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-cyan-400 mb-1">{inTransitPods}</div>
          <div className="text-sm text-gray-400">In Transit</div>
          <div className="text-xs text-gray-500 mt-2">Active deliveries</div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center mb-4">
            <Thermometer className="w-6 h-6 text-[#FFEA00]" />
          </div>
          <div className="text-3xl font-bold text-[#FFEA00] mb-1">4.2°C</div>
          <div className="text-sm text-gray-400">Avg Temperature</div>
          <div className="text-xs text-gray-500 mt-2">Peltier cooling active</div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-cyan-500/20">
          <h2 className="text-xl font-bold text-white">Pod Inventory</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cyan-500/5">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Pod Code
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Temperature
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Lock Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-500/10">
              {pods.map((pod) => (
                <tr
                  key={pod.id}
                  className="hover:bg-cyan-500/5 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-white font-semibold">{pod.pod_code}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Package className={`w-4 h-4 ${getTypeIcon(pod.type)}`} />
                      <span className="text-white capitalize">{pod.type.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-cyan-400" />
                      <span className={`font-semibold ${
                        pod.temperature <= 8 ? 'text-cyan-400' : 'text-orange-400'
                      }`}>
                        {pod.temperature.toFixed(1)}°C
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {pod.locked ? (
                        <>
                          <Lock className="w-4 h-4 text-green-400" />
                          <span className="text-green-400 text-sm">Locked</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-400 text-sm">Unlocked</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(pod.status)}`}>
                      {pod.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-400">{getHubName(pod.hub_id)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        pod.locked
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                          : 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                      }`}
                    >
                      {pod.locked ? 'Unlock' : 'Lock'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Temperature Monitoring</h2>

          <div className="space-y-4">
            {pods.slice(0, 6).map((pod) => (
              <div
                key={pod.id}
                className="bg-gradient-to-r from-cyan-500/5 to-transparent border border-cyan-500/10 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-white font-semibold">{pod.pod_code}</div>
                  <div className={`text-lg font-bold ${
                    pod.temperature <= 8 ? 'text-cyan-400' : 'text-orange-400'
                  }`}>
                    {pod.temperature.toFixed(1)}°C
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 capitalize">{pod.type.replace('_', ' ')}</span>
                  <span className={pod.temperature <= 8 ? 'text-green-400' : 'text-orange-400'}>
                    {pod.temperature <= 8 ? 'Optimal' : 'Cooling required'}
                  </span>
                </div>

                <div className="mt-2 bg-gray-800/50 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      pod.temperature <= 4 ? 'bg-cyan-400' :
                      pod.temperature <= 8 ? 'bg-green-400' : 'bg-orange-400'
                    }`}
                    style={{ width: `${Math.min((pod.temperature / 25) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Pod Distribution by Type</h2>

          <div className="space-y-4">
            {['blood', 'adrenaline', 'insulin', 'defibrillator', 'trauma_kit'].map((type) => {
              const count = pods.filter(p => p.type === type).length;
              const percentage = (count / pods.length) * 100;

              return (
                <div key={type} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package className={`w-4 h-4 ${getTypeIcon(type)}`} />
                      <span className="text-white capitalize">{type.replace('_', ' ')}</span>
                    </div>
                    <span className="text-cyan-400 font-semibold">{count} pods</span>
                  </div>
                  <div className="bg-gray-800/50 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all bg-gradient-to-r ${
                        type === 'blood' ? 'from-red-400 to-red-600' :
                        type === 'adrenaline' ? 'from-yellow-400 to-yellow-600' :
                        type === 'insulin' ? 'from-blue-400 to-blue-600' :
                        type === 'defibrillator' ? 'from-orange-400 to-orange-600' :
                        'from-purple-400 to-purple-600'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl">
            <div className="text-sm text-gray-400 mb-2">IoT Features</div>
            <ul className="space-y-2 text-xs text-cyan-400">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Real-time temperature monitoring via Peltier cooling
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Remote lock/unlock capability
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                OTP verification for secure delivery
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                Tether and parachute drop mechanism
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
