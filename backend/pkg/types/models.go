package types

import "time"

type BiomeType string

const (
	BiomeBarren   BiomeType = "barren"
	BiomeTemperate BiomeType = "temperate"
	BiomeVolcanic BiomeType = "volcanic"
	BiomeIce      BiomeType = "ice"
	BiomeGasGiant BiomeType = "gas_giant"
)

type PlanetFocus string

const (
	FocusMining PlanetFocus = "mining"
	FocusForge  PlanetFocus = "forge"
	FocusTech   PlanetFocus = "tech"
)

type Planet struct {
	ID       string    `json:"id"`
	HexQ     int       `json:"hex_q"`
	HexR     int       `json:"hex_r"`
	Biome    BiomeType `json:"biome_type"`
	Tier     int       `json:"tier"`
	OwnerID  *string   `json:"owner_id,omitempty"`
	Focus    PlanetFocus `json:"focus"`
	TerraformingUntil *time.Time `json:"terraforming_until,omitempty"`
}

type ResourceSnapshot struct {
	Energy        float64 `json:"energy"`
	MineralsTonnes float64 `json:"minerals_tonnes"`
	DarkMatter    float64 `json:"dark_matter"`
}

type SupplyRoute struct {
	ID            string  `json:"id"`
	SourceID      string  `json:"source_id"`
	TargetID      string  `json:"target_id"`
	MaxThroughput float64 `json:"max_throughput_tonnes_hr"` // metric naming
	CurrentLoad   float64 `json:"current_load_tonnes_hr"`
	Tier          int     `json:"tier"`
}

type FleetDispatch struct {
	ID              string    `json:"id"`
	FleetPayload    []Ship    `json:"fleet_payload"`
	TargetHexQ      int       `json:"target_hex_q"`
	TargetHexR      int       `json:"target_hex_r"`
	ArrivalTime     time.Time `json:"arrival_time"`
	Status          DispatchStatus `json:"status"`
	CombatReport    *string   `json:"combat_report,omitempty"`
}

type DispatchStatus string

const (
	DispatchTraveling DispatchStatus = "traveling"
	DispatchResolved  DispatchStatus = "resolved"
)

type Ship struct {
	Type   string  `json:"type"`
	Attack float64 `json:"attack_power"`
	Defense float64 `json:"defense_power"`
}
