import { useState } from 'react';
import Sidebar from './Sidebar'; // Adjust path as needed
import Dashboard from './Dashboard'; // Adjust path as needed
import { Menu, Plane } from 'lucide-react';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* 1. TOP NAVIGATION BAR (Fixed) */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-950 border-b border-slate-800/60 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Plane className="w-5 h-5 text-white transform -rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-100 hidden sm:block">
              Aero<span className="text-indigo-400">AID</span>
            </span>
          </div>
        </div>
        
        {/* Right side nav items (User, etc) */}
        <div className="flex items-center gap-4">
           <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-indigo-400">
             OP
           </div>
        </div>
      </nav>

      {/* 2. SIDEBAR (Fixed Left) */}
      {/* - The sidebar component itself handles the 'fixed' positioning.
         - We pass the open state to it.
      */}
      <Sidebar 
        currentPage="dashboard" 
        onNavigate={(p) => console.log(p)} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* 3. MAIN CONTENT AREA (The Fix) */}
      <main 
        className={`
          pt-16              /* Push content down by Navbar height (4rem) */
          transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-0'} /* Push content right by Sidebar width (18rem) */
        `}
      >
        <div className="p-6">
          <Dashboard />
        </div>
      </main>

    </div>
  );
}