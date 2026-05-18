export type BiomeType = 'barren' | 'temperate' | 'volcanic' | 'ice' | 'gas_giant';

export type PlanetFocus = 'mining' | 'forge' | 'tech';

export interface Planet {
  id: string;
  hex_q: number;
  hex_r: number;
  biome_type: BiomeType;
  tier: number;
  owner_id?: string;
  focus: PlanetFocus;
  terraforming_until?: string; // ISO 8601
}

export interface ResourceSnapshot {
  energy: number;
  minerals_tonnes: number;
  dark_matter: number;
}

export interface SupplyRoute {
  id: string;
  source_id: string;
  target_id: string;
  max_throughput_tonnes_hr: number;
  current_load_tonnes_hr: number;
  tier: number;
}

export type DispatchStatus = 'traveling' | 'resolved';

export interface Ship {
  type: string;
  attack_power: number;
  defense_power: number;
}

export interface FleetDispatch {
  id: string;
  fleet_payload: Ship[];
  target_hex_q: number;
  target_hex_r: number;
  arrival_time: string; // ISO 8601
  status: DispatchStatus;
  combat_report?: string;
}
