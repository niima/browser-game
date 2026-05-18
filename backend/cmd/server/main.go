package main

import (
	"encoding/json"
	"log"
	"net/http"
	"time"

	"sector-command/pkg/types"
)

func main() {
	mux := http.NewServeMux()

	mux.HandleFunc("/api/status", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{
			"status": "operational",
			"time":   time.Now().UTC().Format(time.RFC3339),
		})
	})

	mux.HandleFunc("/api/planets", func(w http.ResponseWriter, r *http.Request) {
		// TODO: fetch from DB
		planets := []types.Planet{
			{ID: "p1", HexQ: 0, HexR: 0, Biome: types.BiomeTemperate, Tier: 1, Focus: types.FocusMining},
			{ID: "p2", HexQ: 1, HexR: 0, Biome: types.BiomeVolcanic, Tier: 1, Focus: types.FocusForge},
			{ID: "p3", HexQ: 0, HexR: 1, Biome: types.BiomeIce, Tier: 1, Focus: types.FocusTech},
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(planets)
	})

	mux.HandleFunc("/api/routes", func(w http.ResponseWriter, r *http.Request) {
		routes := []types.SupplyRoute{}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(routes)
	})

	mux.HandleFunc("/api/dispatches", func(w http.ResponseWriter, r *http.Request) {
		dispatches := []types.FleetDispatch{}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(dispatches)
	})

	log.Println("Sector Command backend listening on :8080")
	log.Fatal(http.ListenAndServe(":8080", mux))
}
