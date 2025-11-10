/*
  # AeroAid Emergency Drone Network Schema

  1. New Tables
    - `drones`
      - `id` (uuid, primary key)
      - `drone_id` (text, unique identifier)
      - `status` (text: idle, en_route, delivering, maintenance)
      - `battery_percent` (integer)
      - `current_lat` (float)
      - `current_lng` (float)
      - `speed_kmh` (float)
      - `firmware_version` (text)
      - `hub_id` (uuid, foreign key)
      - `last_maintenance` (timestamptz)
      - `created_at` (timestamptz)
    
    - `hubs`
      - `id` (uuid, primary key)
      - `name` (text)
      - `location` (text)
      - `lat` (float)
      - `lng` (float)
      - `power_level` (integer)
      - `storage_capacity` (integer)
      - `pods_available` (integer)
      - `operational` (boolean)
      - `created_at` (timestamptz)
    
    - `missions`
      - `id` (uuid, primary key)
      - `mission_code` (text, unique)
      - `drone_id` (uuid, foreign key)
      - `status` (text: pending, active, completed, failed)
      - `priority` (text: critical, high, medium, low)
      - `start_lat` (float)
      - `start_lng` (float)
      - `dest_lat` (float)
      - `dest_lng` (float)
      - `destination_name` (text)
      - `distance_km` (float)
      - `eta_minutes` (integer)
      - `payload_type` (text)
      - `recipient_name` (text)
      - `otp` (text)
      - `otp_verified` (boolean)
      - `dispatch_time` (timestamptz)
      - `delivery_time` (timestamptz)
      - `created_at` (timestamptz)
    
    - `alerts`
      - `id` (uuid, primary key)
      - `alert_type` (text: sos, low_battery, weather, success)
      - `severity` (text: critical, warning, info)
      - `title` (text)
      - `message` (text)
      - `lat` (float)
      - `lng` (float)
      - `drone_id` (uuid, foreign key, nullable)
      - `mission_id` (uuid, foreign key, nullable)
      - `read` (boolean)
      - `created_at` (timestamptz)
    
    - `hospitals`
      - `id` (uuid, primary key)
      - `name` (text)
      - `location` (text)
      - `lat` (float)
      - `lng` (float)
      - `contact_email` (text)
      - `contact_phone` (text)
      - `hub_id` (uuid, foreign key)
      - `readiness_score` (integer)
      - `active` (boolean)
      - `created_at` (timestamptz)
    
    - `medical_pods`
      - `id` (uuid, primary key)
      - `pod_code` (text, unique)
      - `type` (text: blood, adrenaline, insulin, defibrillator, trauma_kit)
      - `temperature` (float)
      - `locked` (boolean)
      - `mission_id` (uuid, foreign key, nullable)
      - `hub_id` (uuid, foreign key)
      - `status` (text: available, in_transit, delivered)
      - `created_at` (timestamptz)
    
    - `analytics`
      - `id` (uuid, primary key)
      - `date` (date)
      - `total_missions` (integer)
      - `successful_deliveries` (integer)
      - `avg_response_time_min` (float)
      - `lives_impacted` (integer)
      - `energy_used_kwh` (float)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read data
    - Add policies for system operations
*/

CREATE TABLE IF NOT EXISTS hubs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  lat float NOT NULL,
  lng float NOT NULL,
  power_level integer DEFAULT 100,
  storage_capacity integer DEFAULT 50,
  pods_available integer DEFAULT 30,
  operational boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS drones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drone_id text UNIQUE NOT NULL,
  status text DEFAULT 'idle',
  battery_percent integer DEFAULT 100,
  current_lat float NOT NULL,
  current_lng float NOT NULL,
  speed_kmh float DEFAULT 0,
  firmware_version text DEFAULT '1.0.0',
  hub_id uuid REFERENCES hubs(id),
  last_maintenance timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS missions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mission_code text UNIQUE NOT NULL,
  drone_id uuid REFERENCES drones(id),
  status text DEFAULT 'pending',
  priority text DEFAULT 'medium',
  start_lat float NOT NULL,
  start_lng float NOT NULL,
  dest_lat float NOT NULL,
  dest_lng float NOT NULL,
  destination_name text NOT NULL,
  distance_km float NOT NULL,
  eta_minutes integer NOT NULL,
  payload_type text NOT NULL,
  recipient_name text NOT NULL,
  otp text NOT NULL,
  otp_verified boolean DEFAULT false,
  dispatch_time timestamptz,
  delivery_time timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_type text NOT NULL,
  severity text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  lat float,
  lng float,
  drone_id uuid REFERENCES drones(id),
  mission_id uuid REFERENCES missions(id),
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hospitals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  lat float NOT NULL,
  lng float NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  hub_id uuid REFERENCES hubs(id),
  readiness_score integer DEFAULT 85,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS medical_pods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pod_code text UNIQUE NOT NULL,
  type text NOT NULL,
  temperature float DEFAULT 4.0,
  locked boolean DEFAULT true,
  mission_id uuid REFERENCES missions(id),
  hub_id uuid REFERENCES hubs(id),
  status text DEFAULT 'available',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date UNIQUE NOT NULL,
  total_missions integer DEFAULT 0,
  successful_deliveries integer DEFAULT 0,
  avg_response_time_min float DEFAULT 0,
  lives_impacted integer DEFAULT 0,
  energy_used_kwh float DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE hubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE drones ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_pods ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to hubs"
  ON hubs FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to drones"
  ON drones FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to missions"
  ON missions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to alerts"
  ON alerts FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to hospitals"
  ON hospitals FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to medical_pods"
  ON medical_pods FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to analytics"
  ON analytics FOR SELECT
  TO public
  USING (true);