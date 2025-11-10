import { useEffect, useState } from 'react';
import { Radio, MapPin, Clock, Package, User, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase, Mission } from '../lib/supabase';

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMissions();
    const interval = setInterval(fetchMissions, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchMissions = async () => {
    try {
      const { data } = await supabase
        .from('missions')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setMissions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching missions:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'active': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'failed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400';
      case 'high': return 'bg-orange-500/20 text-orange-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeMissions = missions.filter(m => m.status === 'active');
  const completedToday = missions.filter(m =>
    m.status === 'completed' &&
    new Date(m.created_at).toDateString() === new Date().toDateString()
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Live Mission Feed</h1>
          <p className="text-gray-400">Real-time tracking of all active and recent missions</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 rounded-xl">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-cyan-400 text-sm font-semibold">Live Updates</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
            <Radio className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-cyan-400 mb-1">{activeMissions.length}</div>
          <div className="text-sm text-gray-400">Active Missions</div>
          <div className="text-xs text-gray-500 mt-2">In progress now</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">{completedToday.length}</div>
          <div className="text-sm text-gray-400">Completed Today</div>
          <div className="text-xs text-gray-500 mt-2">Successful deliveries</div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-[#FFEA00]" />
          </div>
          <div className="text-3xl font-bold text-[#FFEA00] mb-1">{missions.length}</div>
          <div className="text-sm text-gray-400">Total Missions</div>
          <div className="text-xs text-gray-500 mt-2">All time</div>
        </div>
      </div>

      <div className="space-y-4">
        {missions.map((mission) => (
          <div
            key={mission.id}
            className="bg-gradient-to-r from-cyan-500/5 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    mission.status === 'active' ? 'bg-cyan-500/20' :
                    mission.status === 'completed' ? 'bg-green-500/20' :
                    mission.status === 'failed' ? 'bg-red-500/20' : 'bg-gray-500/20'
                  }`}>
                    {mission.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : mission.status === 'failed' ? (
                      <AlertCircle className="w-6 h-6 text-red-400" />
                    ) : (
                      <Radio className="w-6 h-6 text-cyan-400" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white">{mission.mission_code}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs border ${getStatusColor(mission.status)}`}>
                        {mission.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs ${getPriorityColor(mission.priority)}`}>
                        {mission.priority}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span className="font-semibold text-white">{mission.destination_name}</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-400">
                        <User className="w-4 h-4 text-cyan-400" />
                        <span>Recipient: <span className="text-white">{mission.recipient_name}</span></span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-400">
                        <Package className="w-4 h-4 text-cyan-400" />
                        <span>Payload: <span className="text-[#FFEA00]">{mission.payload_type}</span></span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-4 h-4 text-cyan-400" />
                        <span>
                          {mission.status === 'completed' ? (
                            <>Delivered: {new Date(mission.delivery_time!).toLocaleTimeString()}</>
                          ) : (
                            <>ETA: {mission.eta_minutes} min</>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-cyan-500/10">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div>
                      <span className="text-gray-500">Distance:</span>{' '}
                      <span className="text-cyan-400 font-semibold">{mission.distance_km.toFixed(1)} km</span>
                    </div>
                    <div>
                      <span className="text-gray-500">OTP:</span>{' '}
                      <span className="text-white font-mono">{mission.otp}</span>
                      {mission.otp_verified && (
                        <CheckCircle className="w-3 h-3 text-green-400 inline ml-1" />
                      )}
                    </div>
                    <div>
                      <span className="text-gray-500">Dispatched:</span>{' '}
                      <span className="text-white">
                        {mission.dispatch_time ? new Date(mission.dispatch_time).toLocaleTimeString() : 'Pending'}
                      </span>
                    </div>
                  </div>

                  {mission.status === 'active' && (
                    <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/30 transition-all text-xs font-semibold">
                      Track Live
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {missions.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Radio className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400">No missions found</p>
        </div>
      )}
    </div>
  );
}
