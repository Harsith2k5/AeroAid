import { useState } from 'react';
import { Menu, Plane } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LiveDispatch from './components/LiveDispatch'; 
import Incidents from './components/Incidents';
import ActiveFleet from './components/ActiveFleet';
import SmartPayloads from './SmartPayloads';
import NetworkNodes from './NetworkNodes';
import FlightLogs from './FlightLogs';
import Performance from './Performance';
import Configuration from './Configuration';
import DroneTelemetry from './components/DroneTelemetry'; // <--- IMPORT THIS

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 overflow-hidden">
      
      {/* 1. TOP NAVBAR (Fixed) */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-950 border-b border-slate-800/60 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Plane className="w-5 h-5 text-white transform -rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-100 hidden sm:block">
              Aero<span className="text-indigo-400">AID</span>
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-indigo-400">
             OP
           </div>
        </div>
      </nav>

      {/* 2. SIDEBAR (Managed) */}
      <Sidebar 
        currentPage={activePage} 
        onNavigate={setActivePage} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* 3. DYNAMIC CONTENT AREA */}
      <main 
        className={`
          pt-16 h-screen 
          transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-0'}
          flex flex-col /* Ensures children fill height */
        `}
      >
        {/* Render the correct page based on state */}
        <div className="flex-1 overflow-hidden relative">
          
          {activePage === 'dashboard' && (
            <div className="h-full overflow-y-auto p-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <Dashboard />
            </div>
          )}
          
          {activePage === 'map' && <LiveDispatch />}
          
          {activePage === 'incidents' && (
            <div className="h-full overflow-hidden p-6">
              <Incidents />
            </div>
          )}
          
          {activePage === 'drones' && (
            <div className="h-full overflow-hidden p-6">
              <ActiveFleet />
            </div>
          )}

          {/* --- NEW TELEMETRY PAGE --- */}
          {activePage === 'telemetry' && (
            <div className="h-full overflow-y-auto">
              <DroneTelemetry />
            </div>
          )}

          {activePage === 'pods' && (
            <div className="h-full overflow-hidden p-6">
              <SmartPayloads />
            </div>
          )}
          
          {activePage === 'network' && (
            <div className="h-full overflow-hidden p-6">
              <NetworkNodes />
            </div>
          )}
          
          {activePage === 'analytics' && (
            <div className="h-full overflow-hidden p-6">
              <FlightLogs />
            </div>
          )}

          {activePage === 'reports' && (
            <div className="h-full overflow-hidden p-6">
              <Performance />
            </div>
          )}

          {activePage === 'settings' && (
            <div className="h-full overflow-hidden p-6">
              <Configuration />
            </div>
          )}
        </div>
      </main>

    </div>
  );
}