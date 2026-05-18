package game

import (
	"time"

	"sector-command/pkg/types"
)

// DeltaTimeResult holds updated state after offline progress
 type DeltaTimeResult struct {
	Resources types.ResourceSnapshot `json:"resources"`
	Planets   []types.Planet         `json:"planets"`
}

// CalculateDeltaTime computes resource generation since lastLogin.
// It resolves supply route bottlenecks using a DAG approach.
func CalculateDeltaTime(
	lastLogin time.Time,
	planets []types.Planet,
	routes []types.SupplyRoute,
) DeltaTimeResult {
	elapsed := time.Since(lastLogin).Hours()
	_ = elapsed // TODO: implement production graph resolution

	// Stub: return zeroed resources
	return DeltaTimeResult{
		Resources: types.ResourceSnapshot{Energy: 0, MineralsTonnes: 0, DarkMatter: 0},
		Planets:   planets,
	}
}
