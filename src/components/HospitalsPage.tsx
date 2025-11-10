import { useEffect, useState } from 'react';
import { Building2, Phone, Mail, MapPin, Activity, CheckCircle } from 'lucide-react';
import { supabase, Hospital, Hub } from '../lib/supabase';

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [hospitalsData, hubsData] = await Promise.all([
        supabase.from('hospitals').select('*').order('name', { ascending: true }),
        supabase.from('hubs').select('*'),
      ]);

      if (hospitalsData.data) setHospitals(hospitalsData.data);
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

  const getReadinessColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 75) return 'text-cyan-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-orange-400';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeHospitals = hospitals.filter(h => h.active).length;
  const avgReadiness = Math.round(hospitals.reduce((sum, h) => sum + h.readiness_score, 0) / hospitals.length);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Hospital Partner Network</h1>
        <p className="text-gray-400">Connected healthcare facilities and emergency readiness</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
            <Building2 className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-cyan-400 mb-1">{activeHospitals}</div>
          <div className="text-sm text-gray-400">Active Partners</div>
          <div className="text-xs text-gray-500 mt-2">Connected to AeroAid</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">{avgReadiness}%</div>
          <div className="text-sm text-gray-400">Avg Readiness</div>
          <div className="text-xs text-gray-500 mt-2">Emergency preparedness</div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-[#FFEA00]" />
          </div>
          <div className="text-3xl font-bold text-[#FFEA00] mb-1">24/7</div>
          <div className="text-sm text-gray-400">Availability</div>
          <div className="text-xs text-gray-500 mt-2">Round-the-clock service</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {hospitals.map((hospital) => (
          <div
            key={hospital.id}
            className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/40 transition-all"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{hospital.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{hospital.location}</span>
                  </div>
                </div>
              </div>

              <div className={hospital.active ? 'text-green-400' : 'text-gray-500'}>
                <div className="flex items-center gap-1 text-xs">
                  <div className={`w-2 h-2 rounded-full ${hospital.active ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
                  {hospital.active ? 'Active' : 'Inactive'}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-cyan-500/5 border border-cyan-500/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">Emergency Readiness</div>
                  <div className={`text-2xl font-bold ${getReadinessColor(hospital.readiness_score)}`}>
                    {hospital.readiness_score}%
                  </div>
                  <div className="mt-2 bg-gray-800/50 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full ${
                        hospital.readiness_score >= 90 ? 'bg-green-500' :
                        hospital.readiness_score >= 75 ? 'bg-cyan-500' :
                        hospital.readiness_score >= 60 ? 'bg-yellow-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${hospital.readiness_score}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#FFEA00]/5 border border-[#FFEA00]/10 rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-2">Connected Hub</div>
                  <div className="text-sm font-semibold text-[#FFEA00]">
                    {getHubName(hospital.hub_id)}
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-cyan-500/10">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span className="text-gray-400">Contact:</span>
                  <span className="text-white">{hospital.contact_phone}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span className="text-gray-400">Email:</span>
                  <span className="text-white">{hospital.contact_email}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span className="text-gray-400">Coordinates:</span>
                  <span className="text-white text-xs">
                    {hospital.lat.toFixed(4)}, {hospital.lng.toFixed(4)}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-cyan-500/10">
                <button className="w-full py-3 bg-cyan-500/20 text-cyan-400 rounded-xl hover:bg-cyan-500/30 transition-all font-semibold flex items-center justify-center gap-2">
                  <Activity className="w-4 h-4" />
                  View Emergency Dashboard
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Integration Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-cyan-500/5 to-transparent border border-cyan-500/10 rounded-xl p-4">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-3">
              <CheckCircle className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">OTP Verification</h3>
            <p className="text-sm text-gray-400">
              Secure pod delivery confirmation with one-time passwords for authorized personnel
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#FFEA00]/5 to-transparent border border-[#FFEA00]/10 rounded-xl p-4">
            <div className="w-10 h-10 bg-[#FFEA00]/20 rounded-lg flex items-center justify-center mb-3">
              <Activity className="w-5 h-5 text-[#FFEA00]" />
            </div>
            <h3 className="text-white font-semibold mb-2">Real-time Tracking</h3>
            <p className="text-sm text-gray-400">
              Live updates on incoming pods with ETA and payload information
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500/5 to-transparent border border-green-500/10 rounded-xl p-4">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
              <Building2 className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">108 Integration</h3>
            <p className="text-sm text-gray-400">
              Direct connection to emergency services for coordinated response
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
