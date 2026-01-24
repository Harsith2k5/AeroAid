import { useState } from 'react';
import { 
  Bell, 
  Shield, 
  User, 
  Database, 
  Globe, 
  Save, 
  ToggleLeft, 
  ToggleRight,
  ChevronRight
} from 'lucide-react';

export default function Configuration() {
  const [activeTab, setActiveTab] = useState('general');

  // Simple Switch Component
  const Switch = ({ checked }: { checked?: boolean }) => (
    <div className={`w-10 h-5 rounded-full flex items-center transition-colors px-0.5 cursor-pointer ${checked ? 'bg-indigo-600' : 'bg-slate-700'}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
  );

  return (
    <div className="h-full flex flex-col md:flex-row gap-6">
      
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 bg-slate-900 border border-slate-800 rounded-xl p-4 shrink-0 h-fit">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">Settings</h2>
        <div className="space-y-1">
          {[
            { id: 'general', label: 'General', icon: Globe },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'security', label: 'Security & Access', icon: Shield },
            { id: 'system', label: 'System Limits', icon: Database },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id 
                ? 'bg-indigo-600 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Form */}
      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-100 capitalize">{activeTab} Configuration</h2>
            <p className="text-slate-500 text-sm mt-1">Manage your {activeTab} workspace preferences.</p>
          </div>
          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg flex items-center gap-2 transition-colors">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>

        {/* Form Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {/* Section 1 */}
          <section className="space-y-6">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="text-lg font-medium text-slate-200">Flight Parameters</h3>
              <p className="text-sm text-slate-500">Autonomous flight safety thresholds.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Max Wind Speed (km/h)</label>
                <input type="number" defaultValue={45} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Emergency Return Battery (%)</label>
                <input type="number" defaultValue={20} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-300 font-medium">Max Payload Temperature (°C)</label>
                <input type="number" defaultValue={8} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-6">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="text-lg font-medium text-slate-200">Alert Preferences</h3>
              <p className="text-sm text-slate-500">Configure how and when you are notified.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-slate-200">Critical Incidents</div>
                  <div className="text-xs text-slate-500">Immediate popup and sound for Severity 1 alerts.</div>
                </div>
                <Switch checked={true} />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-slate-200">Weather Warnings</div>
                  <div className="text-xs text-slate-500">Alerts for changing meteorological conditions.</div>
                </div>
                <Switch checked={true} />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-slate-200">Routine Maintenance</div>
                  <div className="text-xs text-slate-500">Daily digests of fleet maintenance requirements.</div>
                </div>
                <Switch checked={false} />
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}