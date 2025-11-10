import { useState } from 'react';
import { User, Bell, Moon, Sun, Volume2, VolumeX, Zap } from 'lucide-react';

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoDispatch, setAutoDispatch] = useState(true);
  const [notifications, setNotifications] = useState({
    sos: true,
    lowBattery: true,
    success: true,
    weather: false,
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and system preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-cyan-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Profile Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Full Name</label>
              <input
                type="text"
                defaultValue="Admin User"
                className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Email Address</label>
              <input
                type="email"
                defaultValue="admin@aeroaid.com"
                className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Role</label>
              <select className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors">
                <option>System Administrator</option>
                <option>Hospital Operator</option>
                <option>Hub Manager</option>
                <option>Viewer</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">API Key</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  defaultValue="sk_live_xxxxxxxxxxxxxxxx"
                  className="flex-1 px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
                  readOnly
                />
                <button className="px-4 py-3 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/30 transition-all font-semibold">
                  Regenerate
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#FFEA00]/20 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#FFEA00]" />
            </div>
            <h2 className="text-xl font-bold text-white">Notification Preferences</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
              <div>
                <div className="text-white font-semibold mb-1">Emergency SOS Alerts</div>
                <div className="text-xs text-gray-400">Get notified of new emergency situations</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, sos: !notifications.sos })}
                className={`w-14 h-8 rounded-full transition-colors ${
                  notifications.sos ? 'bg-cyan-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                  notifications.sos ? 'translate-x-7' : 'translate-x-1'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
              <div>
                <div className="text-white font-semibold mb-1">Low Battery Warnings</div>
                <div className="text-xs text-gray-400">Alert when drone battery is below 30%</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, lowBattery: !notifications.lowBattery })}
                className={`w-14 h-8 rounded-full transition-colors ${
                  notifications.lowBattery ? 'bg-cyan-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                  notifications.lowBattery ? 'translate-x-7' : 'translate-x-1'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
              <div>
                <div className="text-white font-semibold mb-1">Success Notifications</div>
                <div className="text-xs text-gray-400">Notify on successful deliveries</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, success: !notifications.success })}
                className={`w-14 h-8 rounded-full transition-colors ${
                  notifications.success ? 'bg-cyan-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                  notifications.success ? 'translate-x-7' : 'translate-x-1'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
              <div>
                <div className="text-white font-semibold mb-1">Weather Warnings</div>
                <div className="text-xs text-gray-400">Alert for adverse weather conditions</div>
              </div>
              <button
                onClick={() => setNotifications({ ...notifications, weather: !notifications.weather })}
                className={`w-14 h-8 rounded-full transition-colors ${
                  notifications.weather ? 'bg-cyan-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                  notifications.weather ? 'translate-x-7' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-white">System Preferences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-cyan-400" />
              ) : (
                <Sun className="w-5 h-5 text-[#FFEA00]" />
              )}
              <div>
                <div className="text-white font-semibold">Dark Mode</div>
                <div className="text-xs text-gray-400">Theme preference</div>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-14 h-8 rounded-full transition-colors ${
                darkMode ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                darkMode ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
            <div className="flex items-center gap-3">
              {soundAlerts ? (
                <Volume2 className="w-5 h-5 text-cyan-400" />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
              <div>
                <div className="text-white font-semibold">Sound Alerts</div>
                <div className="text-xs text-gray-400">Audio notifications</div>
              </div>
            </div>
            <button
              onClick={() => setSoundAlerts(!soundAlerts)}
              className={`w-14 h-8 rounded-full transition-colors ${
                soundAlerts ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                soundAlerts ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#FFEA00]" />
              <div>
                <div className="text-white font-semibold">Auto Dispatch</div>
                <div className="text-xs text-gray-400">Automated response</div>
              </div>
            </div>
            <button
              onClick={() => setAutoDispatch(!autoDispatch)}
              className={`w-14 h-8 rounded-full transition-colors ${
                autoDispatch ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <div className={`w-6 h-6 bg-white rounded-full transition-transform ${
                autoDispatch ? 'translate-x-7' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#0B0F14]/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-white">Drone Hub Management</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Default Response Time (minutes)</label>
            <input
              type="number"
              defaultValue="5"
              className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Max Flight Altitude (meters)</label>
            <input
              type="number"
              defaultValue="120"
              className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Battery Return Threshold (%)</label>
            <input
              type="number"
              defaultValue="30"
              className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Max Delivery Range (km)</label>
            <input
              type="number"
              defaultValue="15"
              className="w-full px-4 py-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl text-white focus:outline-none focus:border-cyan-500/40 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button className="px-6 py-3 bg-gray-500/20 text-gray-400 border border-gray-500/30 rounded-xl hover:bg-gray-500/30 transition-all font-semibold">
          Cancel
        </button>
        <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-[#0B0F14] rounded-xl font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
          Save Changes
        </button>
      </div>
    </div>
  );
}
