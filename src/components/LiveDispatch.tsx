'use client';

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Navigation, Locate, Layers, Plane, CloudFog, 
  Building, AlertTriangle, CloudRain, Clock, Ruler,
  Warehouse, Signal
} from 'lucide-react';

// --- CONFIG ---
const API_KEY = '629535624c8df7544f9d374d7229ec2c';
const DRONE_SPEED_KMH = 65;

// --- 1. Custom Icons ---

// The Drone (You)
const droneIcon = L.divIcon({
  className: 'custom-drone-icon',
  html: `
    <div class="relative w-8 h-8">
      <div class="absolute -inset-4 bg-indigo-500/20 rounded-full animate-ping"></div>
      <div class="relative w-8 h-8 bg-indigo-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white transform -rotate-45"><path d="M2 22h20"/><path d="M20.5 5c0 8-10 17-10 17S.5 13 .5 5a10 10 0 0 1 20 0z"/></svg>
      </div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

// The Hospital (Destination)
const hospitalIcon = L.divIcon({
  className: 'custom-hospital-icon',
  html: `
    <div class="relative w-8 h-8 flex items-center justify-center">
      <div class="absolute -inset-2 bg-red-500/20 rounded-full animate-pulse"></div>
      <div class="relative w-8 h-8 bg-slate-900 rounded-lg border-2 border-red-500 shadow-lg flex items-center justify-center">
        <div class="text-red-500 font-bold text-lg">+</div>
      </div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

// The Hubs (Base Stations)
const hubIcon = L.divIcon({
  className: 'custom-hub-icon',
  html: `
    <div class="relative w-8 h-8 flex items-center justify-center">
      <div class="relative w-8 h-8 bg-slate-900 rounded-md border-2 border-amber-500 shadow-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-amber-500"><path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9"/><path d="M9 22V12h6v10"/><path d="M2 10.6L12 2l10 8.6"/></svg>
      </div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

// --- 2. Helper Functions ---

// Calculate Distance (Haversine)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; 
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
}

function calculateETA(distanceKm: number, speedKmh: number) {
  const timeHours = distanceKm / speedKmh;
  const timeMinutes = timeHours * 60;
  const minutes = Math.floor(timeMinutes);
  const seconds = Math.floor((timeMinutes - minutes) * 60);
  return `${minutes}m ${seconds}s`;
}

// Map Controller (Auto-center)
function LocationController({ location }: { location: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (location) {
      map.flyTo(location, 14, { animate: true, duration: 2 });
    }
  }, [location, map]);
  return null;
}

const getAQIStatus = (aqi: number) => {
  switch (aqi) {
    case 1: return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
    case 2: return { label: 'Fair', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' };
    case 3: return { label: 'Moderate', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30' };
    case 4: return { label: 'Poor', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    case 5: return { label: 'Hazardous', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' };
    default: return { label: 'Unknown', color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30' };
  }
};

// Types
interface HubLocation {
  id: number;
  name: string;
  coords: [number, number];
}

export default function LiveDispatch() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [hospitalPos, setHospitalPos] = useState<[number, number] | null>(null);
  const [hubs, setHubs] = useState<HubLocation[]>([]);
  
  // Data States
  const [aqiData, setAqiData] = useState<{ index: number, components: any } | null>(null);
  const [weatherData, setWeatherData] = useState<{ temp: number, pop: number, desc: string } | null>(null);
  const [estimation, setEstimation] = useState<{ dist: string, eta: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1. Get User Location & Initialize World
  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const userLat = pos.coords.latitude;
        const userLng = pos.coords.longitude;
        setPosition([userLat, userLng]);

        // Only set static destinations once to prevent flickering
        setHospitalPos(prev => {
           if (prev) return prev;
           return [userLat + 0.012, userLng + 0.012];
        });

        // Generate Scattered Hubs around user
        setHubs(prev => {
          if (prev.length > 0) return prev;
          return [
            { id: 1, name: "Alpha Base", coords: [userLat + 0.008, userLng - 0.008] },
            { id: 2, name: "Beta Outpost", coords: [userLat - 0.005, userLng + 0.009] },
            { id: 3, name: "Central Hub", coords: [userLat - 0.009, userLng - 0.003] },
          ];
        });
      },
      (err) => {
        setError('Unable to retrieve location');
        console.error(err);
      },
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 2. Fetch Data & Estimates
  useEffect(() => {
    if (position && hospitalPos) {
      // Mission Estimate
      const dist = calculateDistance(position[0], position[1], hospitalPos[0], hospitalPos[1]);
      const eta = calculateETA(dist, DRONE_SPEED_KMH);
      setEstimation({ dist: dist.toFixed(2), eta });

      // Weather Data (Fetch only once)
      if (!weatherData) {
        const midLat = (position[0] + hospitalPos[0]) / 2;
        const midLon = (position[1] + hospitalPos[1]) / 2;

        const fetchData = async () => {
          try {
            // Pollution
            const pollRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${midLat}&lon=${midLon}&appid=${API_KEY}`);
            const pollData = await pollRes.json();
            if (pollData.list?.[0]) {
              setAqiData({
                index: pollData.list[0].main.aqi,
                components: pollData.list[0].components
              });
            }

            // Weather
            const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${midLat}&lon=${midLon}&appid=${API_KEY}&units=metric&cnt=1`);
            const wData = await weatherRes.json();
            if (wData.list?.[0]) {
              setWeatherData({
                temp: wData.list[0].main.temp,
                pop: wData.list[0].pop,
                desc: wData.list[0].weather[0].description
              });
            }
          } catch (err) {
            console.error("API Error", err);
          }
        };
        fetchData();
      }
    }
  }, [position, hospitalPos, weatherData]);

  const aqiStatus = aqiData ? getAQIStatus(aqiData.index) : null;

  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden isolate">
      
      {/* --- REAL MAP LAYER --- */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={[20, 0]} 
          zoom={3} 
          style={{ height: '100%', width: '100%', background: '#0f172a' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <LocationController location={position} />

          {/* DRONE */}
          {position && <Marker position={position} icon={droneIcon} />}

          {/* HOSPITAL (Target) */}
          {hospitalPos && (
             <Marker position={hospitalPos} icon={hospitalIcon}>
                <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent>
                   <span className="font-bold text-xs text-red-500">TARGET</span>
                </Tooltip>
             </Marker>
          )}

          {/* HUBS (Scattered) */}
          {hubs.map((hub) => (
            <Marker key={hub.id} position={hub.coords} icon={hubIcon}>
               <Tooltip 
                  className="custom-tooltip-dark" 
                  direction="top" 
                  offset={[0, -20]} 
                  opacity={1}
               >
                  <div className="p-1 text-center">
                    <div className="font-bold text-amber-500 flex items-center gap-1 justify-center">
                       <Warehouse className="w-3 h-3" /> {hub.name}
                    </div>
                    {position && (
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                        Distance: {calculateDistance(position[0], position[1], hub.coords[0], hub.coords[1]).toFixed(2)} km
                      </div>
                    )}
                  </div>
               </Tooltip>
            </Marker>
          ))}

          {/* FLIGHT PATH */}
          {position && hospitalPos && (
             <Polyline 
               positions={[position, hospitalPos]} 
               pathOptions={{ color: '#6366f1', weight: 2, dashArray: '5, 10', opacity: 0.6 }} 
             />
          )}
        </MapContainer>
      </div>

      {/* --- WIDGETS --- */}

      {error && (
        <div className="absolute top-4 left-4 z-50 bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-md">
          {error}
        </div>
      )}

      {/* TOP LEFT: ENVIRONMENT STACK */}
      <div className="absolute top-4 left-4 md:left-auto md:right-16 flex flex-col gap-3 z-40">
        
        {/* Pollution */}
        {aqiData && aqiStatus && (
          <div className={`backdrop-blur-md border rounded-xl p-3 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-700 ${aqiStatus.bg} ${aqiStatus.border}`}>
            <div className={`p-2 rounded-full border ${aqiStatus.border} bg-slate-900/50`}>
                <CloudFog className={`w-5 h-5 ${aqiStatus.color}`} />
            </div>
            <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Air Quality</p>
                <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${aqiStatus.color}`}>{aqiStatus.label} (AQI {aqiData.index})</span>
                    {aqiData.index > 3 && <AlertTriangle className="w-3 h-3 text-red-400 animate-pulse" />}
                </div>
            </div>
          </div>
        )}

        {/* Weather */}
        {weatherData && (
           <div className="backdrop-blur-md bg-slate-900/80 border border-slate-700 rounded-xl p-3 shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-8 duration-700 delay-100">
             <div className="p-2 rounded-full border border-blue-500/30 bg-blue-500/10">
                 <CloudRain className="w-5 h-5 text-blue-400" />
             </div>
             <div>
                 <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Weather Risk</p>
                 <div className="flex items-center gap-2">
                     <span className="text-sm font-bold text-slate-200">
                       {Math.round(weatherData.pop * 100)}% Rain
                     </span>
                     <span className="text-xs text-slate-500 border-l border-slate-700 pl-2 ml-1 capitalize">
                       {weatherData.desc}
                     </span>
                 </div>
                 <p className="text-[10px] text-slate-500 font-mono mt-0.5">Temp: {Math.round(weatherData.temp)}°C</p>
             </div>
           </div>
        )}
      </div>

      {/* TOP RIGHT: CONTROLS */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 shadow-xl">
          <Layers className="w-5 h-5" />
        </button>
        <button 
          onClick={() => { if(position) alert(`Lat: ${position[0].toFixed(5)}\nLng: ${position[1].toFixed(5)}`) }}
          className="p-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700 shadow-xl"
        >
          <Locate className="w-5 h-5" />
        </button>
      </div>

      {/* BOTTOM CENTER: MISSION CARD */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-96 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-xl p-4 shadow-2xl z-20">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <Navigation className="w-4 h-4" />
            <span className="font-semibold text-sm tracking-wide">LIVE TRACKING</span>
          </div>
          <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded">
            Autopilot Active
          </span>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
            <Plane className="w-5 h-5 text-indigo-400 transform -rotate-45" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-100 font-medium">Delivery to City General</h3>
            <div className="flex items-center gap-2 mt-1">
                 <Building className="w-3 h-3 text-red-400" />
                 <p className="text-xs text-slate-400">Target: <span className="text-slate-200">Emergency Entrance Roof</span></p>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-3 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[45%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] animate-pulse" />
            </div>
            
            <div className="flex justify-between mt-3">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Ruler className="w-3 h-3" />
                <span className="text-xs font-mono">{estimation ? `${estimation.dist} km` : '...'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-400">
                <Clock className="w-3 h-3" />
                <span className="text-xs font-mono font-bold">{estimation ? `ETA: ${estimation.eta}` : 'Calculating...'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}