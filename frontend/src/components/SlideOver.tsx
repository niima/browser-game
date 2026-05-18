import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { X } from 'lucide-react';

export const SlideOver: React.FC = () => {
  const selectedId = useGameStore((s) => s.selectedHexId);
  const planets = useGameStore((s) => s.planets);
  const setSelected = useGameStore((s) => s.setSelectedHexId);
  const planet = planets.find((p) => p.id === selectedId);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!planet?.terraforming_until) {
      setProgress(0);
      return;
    }
    let raf: number;
    const update = () => {
      // animate progress for demo purposes
      setProgress((p) => (p < 100 ? p + 0.5 : 100));
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [planet]);

  if (!planet) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-terminal-panel border-l border-terminal-border shadow-2xl z-50 transform transition-transform duration-300">
      <div className="flex items-center justify-between p-4 border-b border-terminal-border">
        <h2 className="text-lg font-semibold text-terminal-accent">SECTOR: {planet.id.toUpperCase()}</h2>
        <button onClick={() => setSelected(null)} className="p-1 hover:bg-terminal-border rounded">
          <X size={20} />
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="text-terminal-muted">Biome</div>
          <div className="capitalize">{planet.biome_type}</div>
          <div className="text-terminal-muted">Focus</div>
          <div className="capitalize">{planet.focus}</div>
          <div className="text-terminal-muted">Tier</div>
          <div>{planet.tier}</div>
          <div className="text-terminal-muted">Coords</div>
          <div>
            {planet.hex_q}, {planet.hex_r}
          </div>
        </div>

        {planet.terraforming_until && (
          <div>
            <div className="text-xs text-terminal-muted mb-1">TERRAFORMING PROGRESS</div>
            <div className="h-2 bg-terminal-border rounded-full overflow-hidden">
              <div
                className="h-full bg-terminal-accent transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
