import { Map, Navigation, Locate, Layers, Shield,Plane } from 'lucide-react';

export default function LiveDispatch() {
  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden">
      
      {/* MOCK MAP BACKGROUND (Replace with Google Maps/Leaflet later) */}
      <div className="absolute inset-0 opacity-20">
        {/* Grid Pattern representing map tiles */}
        <div className="w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Mock River/Roads */}
        <svg className="absolute inset-0 w-full h-full stroke-slate-500/30 fill-none stroke-2" xmlns="http://www.w3.org/2000/svg">
           <path d="M0,300 Q200,400 400,300 T800,400 T1200,200" />
           <path d="M200,0 Q250,300 100,600" />
           <circle cx="600" cy="300" r="5" className="fill-indigo-500/50" />
        </svg>
      </div>

      {/* OVERLAY: Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 shadow-xl">
          <Layers className="w-5 h-5" />
        </button>
        <button className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 shadow-xl">
          <Locate className="w-5 h-5" />
        </button>
      </div>

      {/* OVERLAY: Active Mission Card */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-xl p-4 shadow-2xl z-20">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <Navigation className="w-4 h-4" />
            <span className="font-semibold text-sm tracking-wide">LIVE TRACKING</span>
          </div>
          <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded">
            En Route
          </span>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
            <Plane className="w-5 h-5 text-indigo-400 transform -rotate-45" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-100 font-medium">Drone AX-04</h3>
            <p className="text-xs text-slate-500 mt-1">Carrying: <span className="text-slate-300">AED Kit (High Priority)</span></p>
            
            {/* Progress Bar */}
            <div className="mt-3 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
            </div>
            <div className="flex justify-between mt-1.5 text-[10px] text-slate-500 font-mono">
              <span>Dist: 1.2km</span>
              <span>ETA: 2m 30s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Center Marker (The Drone) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute -inset-4 bg-indigo-500/20 rounded-full animate-ping" />
          <div className="relative w-8 h-8 bg-indigo-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center z-10">
            <Plane className="w-4 h-4 text-white transform -rotate-45" />
          </div>
          {/* Tooltip */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded border border-slate-700 whitespace-nowrap">
            AX-04 • 65 km/h
          </div>
        </div>
      </div>

    </div>
  );
}