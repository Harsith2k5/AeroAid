import { ArrowRight, Clock, Heart, Leaf, Plane, ShieldCheck, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onEnterDashboard: () => void;
  onLearnMore: () => void;
}

export default function LandingPage({ onEnterDashboard, onLearnMore }: LandingPageProps) {
  return (
    <div className="h-screen w-full bg-slate-950 relative overflow-hidden font-sans selection:bg-indigo-500/30 flex flex-col">
      
      {/* Background Grid - Absolute Positioned to cover full screen */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 pointer-events-none" />

      {/* 1. Navbar: Fixed Height (flex-none) */}
      <nav className="flex-none relative z-10 container mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Plane className="w-5 h-5 text-white transform -rotate-45" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-100">
            Aero<span className="text-indigo-400">AID</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <span className="hover:text-slate-200 cursor-pointer transition-colors">Network</span>
          <span className="hover:text-slate-200 cursor-pointer transition-colors">Technology</span>
          <span className="hover:text-slate-200 cursor-pointer transition-colors">Safety</span>
        </div>
      </nav>

      {/* 2. Main Content: Takes all remaining space (flex-1) and centers content vertically */}
      <main className="flex-1 relative z-10 container mx-auto px-6 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto w-full">
          
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-xs font-medium text-indigo-300 tracking-wide uppercase">System Operational • v2.4</span>
          </div>

          {/* Hero Typography */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white tracking-tight leading-[1.1]">
            Autonomous <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Emergency Logistics
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
            Bridging the gap between critical care and logistical speed. 
            We deliver blood, organs, and medical supplies during the golden hour, autonomously.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
            <button
              onClick={onEnterDashboard}
              className="group px-8 py-4 bg-indigo-600 text-white rounded-lg font-medium text-lg hover:bg-indigo-500 transition-all duration-200 shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2"
            >
              Access Command Center
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onLearnMore}
              className="px-8 py-4 bg-slate-900 text-slate-300 border border-slate-700 rounded-lg font-medium text-lg hover:bg-slate-800 hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
            >
              System Documentation
              <ChevronRight className="w-5 h-5 opacity-50" />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full text-left">
            <div className="group bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                   <Clock className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-sm text-slate-500 font-medium">Response Time</div>
              </div>
              <div className="text-2xl font-bold text-white">4 min</div>
            </div>

            <div className="group bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-rose-500/10 rounded-lg flex items-center justify-center">
                   <Heart className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-sm text-slate-500 font-medium">Integrity Rate</div>
              </div>
              <div className="text-2xl font-bold text-white">99.9%</div>
            </div>

            <div className="group bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                   <Leaf className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-sm text-slate-500 font-medium">Emissions</div>
              </div>
              <div className="text-2xl font-bold text-white">0g</div>
            </div>
          </div>
          
        </div>
      </main>

      {/* 3. Footer: Fixed Height (flex-none) */}
      <footer className="flex-none relative z-10 w-full py-6 border-t border-slate-800/50">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-6 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              <span>HIPAA Compliant Logistics</span>
            </div>
            <span className="hidden md:inline text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <span>Powered by TitanEdge AI</span>
            </div>
        </div>
      </footer>

    </div>
  );
}