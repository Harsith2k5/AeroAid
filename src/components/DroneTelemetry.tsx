'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plane, Box, Lock, Unlock, Thermometer, 
  Zap, Activity, Signal, Wind, AlertTriangle 
} from 'lucide-react';

export default function DroneTelemetry() {
  // --- MOCK STATE ---
  const [telemetry, setTelemetry] = useState({
    battery: 87,
    altitude: 145, // meters
    speed: 62, // km/h
    signal: 98, // %
  });

  const [boxState, setBoxState] = useState({
    isLocked: true,
    temperature: 4.2, // Celsius (Ideal for medicine)
    humidity: 35
  });

  const [isEmergency, setIsEmergency] = useState(false);

  // --- SIMULATION EFFECT ---
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        battery: Math.max(0, prev.battery - 0.05), // Slow drain
        altitude: prev.altitude + (Math.random() * 2 - 1), // Jitter +/- 1m
        speed: Math.max(0, 65 + (Math.random() * 4 - 2)), // Jitter +/- 2km/h
        signal: Math.max(0, Math.min(100, prev.signal + (Math.random() * 2 - 1)))
      }));

      // Fluctuate fridge temperature slightly
      setBoxState(prev => ({
        ...prev,
        temperature: 4.0 + (Math.random() * 0.4) // Keeps between 4.0 and 4.4
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Toggle Lock Function (Simulating a remote command)
  const toggleLock = () => {
    setBoxState(prev => ({ ...prev, isLocked: !prev.isLocked }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 flex flex-col items-center justify-center font-sans">
      
      {/* HEADER */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
             <Activity className="text-indigo-500 animate-pulse" /> 
             AX-04 Telemetry Stream
          </h1>
          <p className="text-slate-500 text-sm mt-1">Real-time link via Starlink • Latency: 24ms</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
           <Signal className="w-4 h-4 text-emerald-400" />
           <span className="text-emerald-400 text-xs font-bold uppercase">Connected</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">

        {/* --- LEFT PANEL: DRONE FLIGHT DATA --- */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-3xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Plane className="w-32 h-32 text-indigo-500 transform -rotate-45" />
          </div>

          <h2 className="text-lg font-semibold text-indigo-300 mb-6 flex items-center gap-2">
            <Plane className="w-5 h-5" /> Flight Systems
          </h2>

          <div className="space-y-6 relative z-10">
            {/* Battery Large Display */}
            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
               <div className="flex justify-between items-end mb-2">
                 <span className="text-slate-400 text-sm font-medium">Li-Ion Battery</span>
                 <span className={`text-2xl font-bold font-mono ${telemetry.battery < 20 ? 'text-red-400' : 'text-emerald-400'}`}>
                   {telemetry.battery.toFixed(0)}%
                 </span>
               </div>
               <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden">
                 <div 
                   className={`h-full rounded-full transition-all duration-1000 ${telemetry.battery < 20 ? 'bg-red-500' : 'bg-emerald-500'}`}
                   style={{ width: `${telemetry.battery}%` }}
                 />
               </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                 <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Wind className="w-4 h-4" /> <span className="text-xs uppercase">Airspeed</span>
                 </div>
                 <div className="text-2xl font-bold text-white font-mono">{telemetry.speed.toFixed(0)} <span className="text-sm text-slate-500">km/h</span></div>
               </div>
               <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                 <div className="flex items-center gap-2 text-slate-400 mb-2">
                    <Activity className="w-4 h-4" /> <span className="text-xs uppercase">Altitude</span>
                 </div>
                 <div className="text-2xl font-bold text-white font-mono">{telemetry.altitude.toFixed(1)} <span className="text-sm text-slate-500">m</span></div>
               </div>
            </div>
          </div>
        </div>

        {/* --- RIGHT PANEL: CARGO BOX DATA --- */}
        <div className={`bg-slate-900/50 backdrop-blur-md border rounded-3xl p-6 relative overflow-hidden transition-all ${!boxState.isLocked ? 'border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.1)]' : 'border-slate-800 hover:border-amber-500/30'}`}>
          
          <h2 className={`text-lg font-semibold mb-6 flex items-center gap-2 ${!boxState.isLocked ? 'text-red-400' : 'text-amber-300'}`}>
            <Box className="w-5 h-5" /> Payload Container
          </h2>

          <div className="space-y-6">
            
            {/* LOCK STATUS (The core feature) */}
            <div className="flex items-center justify-between bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
               <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${boxState.isLocked ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-500 animate-pulse'}`}>
                    {boxState.isLocked ? <Lock className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-sm text-slate-400 uppercase font-bold tracking-wider">Security Lock</h3>
                    <p className={`text-lg font-bold ${boxState.isLocked ? 'text-white' : 'text-red-400'}`}>
                      {boxState.isLocked ? 'SECURE' : 'UNLOCKED'}
                    </p>
                  </div>
               </div>

               {/* Manual Toggle for Demo */}
               <button 
                 onClick={toggleLock}
                 className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded transition-colors"
               >
                 {boxState.isLocked ? 'Simulate Unlock' : 'Re-Lock'}
               </button>
            </div>

            {/* Alert if Unlocked */}
            {!boxState.isLocked && (
              <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                 <AlertTriangle className="w-5 h-5 text-red-500" />
                 <span className="text-xs text-red-200">Warning: Payload container is open during flight.</span>
              </div>
            )}

            {/* Medicine Environment */}
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
               <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-2 text-slate-400">
                    <Thermometer className="w-4 h-4" /> <span className="text-xs uppercase">Internal Temp</span>
                 </div>
                 <span className="px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    COLD CHAIN ACTIVE
                 </span>
               </div>
               
               <div className="flex items-baseline gap-2">
                 <span className="text-4xl font-bold text-white font-mono">{boxState.temperature.toFixed(1)}°C</span>
                 <span className="text-sm text-slate-500">Target: 4.0°C</span>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}