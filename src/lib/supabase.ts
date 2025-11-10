import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Drone {
  id: string;
  drone_id: string;
  status: 'idle' | 'en_route' | 'delivering' | 'maintenance';
  battery_percent: number;
  current_lat: number;
  current_lng: number;
  speed_kmh: number;
  firmware_version: string;
  hub_id: string;
  last_maintenance: string;
  created_at: string;
}

export interface Hub {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  power_level: number;
  storage_capacity: number;
  pods_available: number;
  operational: boolean;
  created_at: string;
}

export interface Mission {
  id: string;
  mission_code: string;
  drone_id: string;
  status: 'pending' | 'active' | 'completed' | 'failed';
  priority: 'critical' | 'high' | 'medium' | 'low';
  start_lat: number;
  start_lng: number;
  dest_lat: number;
  dest_lng: number;
  destination_name: string;
  distance_km: number;
  eta_minutes: number;
  payload_type: string;
  recipient_name: string;
  otp: string;
  otp_verified: boolean;
  dispatch_time: string;
  delivery_time: string | null;
  created_at: string;
}

export interface Alert {
  id: string;
  alert_type: 'sos' | 'low_battery' | 'weather' | 'success';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  lat: number | null;
  lng: number | null;
  drone_id: string | null;
  mission_id: string | null;
  read: boolean;
  created_at: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  contact_email: string;
  contact_phone: string;
  hub_id: string;
  readiness_score: number;
  active: boolean;
  created_at: string;
}

export interface MedicalPod {
  id: string;
  pod_code: string;
  type: 'blood' | 'adrenaline' | 'insulin' | 'defibrillator' | 'trauma_kit';
  temperature: number;
  locked: boolean;
  mission_id: string | null;
  hub_id: string;
  status: 'available' | 'in_transit' | 'delivered';
  created_at: string;
}

export interface Analytics {
  id: string;
  date: string;
  total_missions: number;
  successful_deliveries: number;
  avg_response_time_min: number;
  lives_impacted: number;
  energy_used_kwh: number;
  created_at: string;
}
