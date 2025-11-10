import { useEffect, useState } from 'react';
import { TrendingUp, Clock, Heart, Zap, Activity } from 'lucide-react';
import { supabase, Analytics } from '../lib/supabase';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<Analytics[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await supabase
        .from('analytics')
        .select('*')
        .order('date', { ascending: true });

      if (data) setAnalytics(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const latestData = analytics[analytics.length - 1];
  const totalMissions = analytics.reduce((sum, a) => sum + a.total_missions, 0);
  const totalLivesImpacted = analytics.reduce((sum, a) => sum + a.lives_impacted, 0);
  const avgResponseTime = analytics.reduce((sum, a) => sum + a.avg_response_time_min, 0) / analytics.length;
  const totalEnergy = analytics.reduce((sum, a) => sum + a.energy_used_kwh, 0);

  const ambulanceAvgTime = 18.5;
  const improvement = ((ambulanceAvgTime - avgResponseTime) / ambulanceAvgTime * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics & Golden-Hour Insights</h1>
        <p className="text-gray-400">Real-time performance metrics and impact analysis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold text-cyan-400 mb-1">{totalMissions}</div>
          <div className="text-sm text-gray-400">Total Missions</div>
          <div className="text-xs text-gray-500 mt-2">Last 7 days</div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent backdrop-blur-sm border border-[#FFEA00]/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-[#FFEA00]" />
          </div>
          <div className="text-3xl font-bold text-[#FFEA00] mb-1">{totalLivesImpacted}</div>
          <div className="text-sm text-gray-400">Lives Impacted</div>
          <div className="text-xs text-green-400 mt-2">+40% Golden Hour</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-transparent backdrop-blur-sm border border-green-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">{avgResponseTime.toFixed(1)} min</div>
          <div className="text-sm text-gray-400">Avg Response Time</div>
          <div className="text-xs text-green-400 mt-2">{improvement}% faster</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-transparent backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
            <Zap className="w-6 h-6 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-purple-400 mb-1">{totalEnergy.toFixed(1)} kWh</div>
          <div className="text-sm text-gray-400">Energy Used</div>
          <div className="text-xs text-gray-500 mt-2">100% Electric</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">AeroAid vs Traditional Ambulance</h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">AeroAid Drone Delivery</span>
                <span className="text-cyan-400 font-bold">{avgResponseTime.toFixed(1)} min</span>
              </div>
              <div className="bg-gray-800/50 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-full"
                  style={{ width: `${(avgResponseTime / ambulanceAvgTime) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Traditional Ambulance</span>
                <span className="text-red-400 font-bold">{ambulanceAvgTime} min</span>
              </div>
              <div className="bg-gray-800/50 rounded-full h-3 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-400 to-red-600 rounded-full w-full" />
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-semibold">Time Saved</span>
            </div>
            <div className="text-2xl font-bold text-green-400">
              {(ambulanceAvgTime - avgResponseTime).toFixed(1)} minutes per delivery
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {improvement}% improvement in emergency response time
            </div>
          </div>
        </div>

        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Daily Performance Metrics</h2>

          <div className="space-y-4">
            {analytics.map((data, index) => (
              <div
                key={data.id}
                className="bg-gradient-to-r from-cyan-500/5 to-transparent border border-cyan-500/10 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-white font-semibold">
                    {new Date(data.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="text-cyan-400 font-bold">{data.total_missions} missions</div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-gray-500">Success Rate</div>
                    <div className="text-green-400 font-semibold">
                      {((data.successful_deliveries / data.total_missions) * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500">Avg Time</div>
                    <div className="text-cyan-400 font-semibold">{data.avg_response_time_min.toFixed(1)} min</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Lives</div>
                    <div className="text-[#FFEA00] font-semibold">{data.lives_impacted}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Success Rate</h3>
          <div className="text-4xl font-bold text-cyan-400 mb-2">
            {latestData ? ((latestData.successful_deliveries / latestData.total_missions) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-sm text-gray-400">Successful deliveries today</div>
          <div className="mt-4 pt-4 border-t border-cyan-500/10">
            <div className="text-xs text-gray-500">
              {latestData?.successful_deliveries} of {latestData?.total_missions} missions completed
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFEA00]/10 to-transparent border border-[#FFEA00]/20 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Golden Hour Impact</h3>
          <div className="text-4xl font-bold text-[#FFEA00] mb-2">+40%</div>
          <div className="text-sm text-gray-400">Improved survival rates</div>
          <div className="mt-4 pt-4 border-t border-[#FFEA00]/10">
            <div className="text-xs text-gray-500">
              Critical care delivered within the first hour
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-transparent border border-green-500/20 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Carbon Neutral</h3>
          <div className="text-4xl font-bold text-green-400 mb-2">0 kg</div>
          <div className="text-sm text-gray-400">CO₂ emissions</div>
          <div className="mt-4 pt-4 border-t border-green-500/10">
            <div className="text-xs text-gray-500">
              100% electric fleet powered by renewable energy
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
