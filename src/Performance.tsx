import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Zap, 
  Target, 
  CalendarRange,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

export default function Performance() {
  return (
    <div className="h-full overflow-y-auto p-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      
      <div className="flex flex-col gap-8 pb-10">
        
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-100 tracking-tight">System Performance</h2>
            <p className="text-slate-500 text-sm">Operational metrics and fleet efficiency analysis.</p>
          </div>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
            {['24H', '7D', '30D', 'YTD'].map((range) => (
              <button 
                key={range}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  range === '30D' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="flex items-start justify-between mb-4">
               <div className="p-2 bg-emerald-500/10 rounded-lg"><Clock className="w-5 h-5 text-emerald-400" /></div>
               <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                 <ArrowUp className="w-3 h-3" /> 12%
               </span>
            </div>
            <div className="text-3xl font-bold text-slate-100">4.2 min</div>
            <div className="text-sm text-slate-500 mt-1">Avg. Delivery Time</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="flex items-start justify-between mb-4">
               <div className="p-2 bg-indigo-500/10 rounded-lg"><Target className="w-5 h-5 text-indigo-400" /></div>
               <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                 <ArrowUp className="w-3 h-3" /> 99.8%
               </span>
            </div>
            <div className="text-3xl font-bold text-slate-100">98.5%</div>
            <div className="text-sm text-slate-500 mt-1">Mission Success Rate</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <div className="flex items-start justify-between mb-4">
               <div className="p-2 bg-amber-500/10 rounded-lg"><Zap className="w-5 h-5 text-amber-400" /></div>
               <span className="flex items-center gap-1 text-xs font-medium text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                 <ArrowDown className="w-3 h-3" /> 2.1%
               </span>
            </div>
            <div className="text-3xl font-bold text-slate-100">142 Wh/km</div>
            <div className="text-sm text-slate-500 mt-1">Fleet Energy Consumption</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chart (CSS Only Bar Chart) */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-semibold text-slate-200">Flight Volume</h3>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Medical</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-700"></div> Organ</span>
              </div>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-2">
              {[65, 45, 75, 55, 85, 95, 70, 60, 80, 50, 65, 90].map((h, i) => (
                <div key={i} className="w-full bg-slate-800/50 rounded-t-sm relative group">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-indigo-600 rounded-t-sm hover:bg-indigo-500 transition-all duration-500"
                    style={{ height: `${h}%` }}
                  >
                    {/* Tooltip */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700 pointer-events-none">
                      {h} Missions
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-slate-500 uppercase font-medium">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
              <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
            </div>
          </div>

          {/* Side Stats */}
          <div className="space-y-6">
            
            {/* Battery Health Distribution */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
               <h3 className="text-lg font-semibold text-slate-200 mb-6">Fleet Health</h3>
               <div className="space-y-4">
                 <div>
                   <div className="flex justify-between text-sm mb-1 text-slate-400">
                     <span>Optimal (90%+)</span>
                     <span className="text-white">65%</span>
                   </div>
                   <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500 w-[65%]" />
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-sm mb-1 text-slate-400">
                     <span>Serviceable (70-90%)</span>
                     <span className="text-white">25%</span>
                   </div>
                   <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-500 w-[25%]" />
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-sm mb-1 text-slate-400">
                     <span>Critical (&lt;70%)</span>
                     <span className="text-white">10%</span>
                   </div>
                   <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                     <div className="h-full bg-rose-500 w-[10%]" />
                   </div>
                 </div>
               </div>
            </div>

            {/* Quick Alert Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-200 mb-4">Top Incidents</h3>
              <div className="space-y-3">
                {[
                  { label: 'Signal Interference', count: 12, color: 'text-amber-400' },
                  { label: 'Wind Shear Aborts', count: 8, color: 'text-rose-400' },
                  { label: 'Docking Alignment', count: 5, color: 'text-indigo-400' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 hover:bg-slate-800 rounded transition-colors">
                    <span className="text-sm text-slate-400">{item.label}</span>
                    <span className={`text-sm font-bold ${item.color}`}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}