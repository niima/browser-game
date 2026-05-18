import React, { useRef, useState, useCallback } from 'react';
import { useGameStore } from '../store/gameStore';
import type { Planet } from '../types/models';

const HEX_SIZE = 40;

function hexToPixel(q: number, r: number) {
  const x = HEX_SIZE * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r);
  const y = HEX_SIZE * ((3 / 2) * r);
  return { x, y };
}

function hexPolygonPoints(): string {
  const points: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    const x = HEX_SIZE * Math.cos(angle);
    const y = HEX_SIZE * Math.sin(angle);
    points.push(`${x},${y}`);
  }
  return points.join(' ');
}

const HEX_POINTS = hexPolygonPoints();

const BIOME_COLORS: Record<string, string> = {
  barren: '#4a4a4a',
  temperate: '#2d6a4f',
  volcanic: '#9b2226',
  ice: '#48cae4',
  gas_giant: '#bf8cff',
};

export const HexMap: React.FC = () => {
  const planets = useGameStore((s) => s.planets);
  const setSelected = useGameStore((s) => s.setSelectedHexId);
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewBox, setViewBox] = useState({ x: -400, y: -300, w: 800, h: 600 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number } | null>(null);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 1.1 : 0.9;
    setViewBox((vb) => ({
      x: vb.x + (vb.w - vb.w * zoomFactor) / 2,
      y: vb.y + (vb.h - vb.h * zoomFactor) / 2,
      w: vb.w * zoomFactor,
      h: vb.h * zoomFactor,
    }));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning || !panStart.current) return;
      const dx = e.clientX - panStart.current.x;
      const dy = e.clientY - panStart.current.y;
      setViewBox((vb) => ({
        ...vb,
        x: vb.x - dx * (vb.w / (svgRef.current?.clientWidth || 800)),
        y: vb.y - dy * (vb.h / (svgRef.current?.clientHeight || 600)),
      }));
      panStart.current = { x: e.clientX, y: e.clientY };
    },
    [isPanning]
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
    panStart.current = null;
  }, []);

  return (
    <svg
      ref={svgRef}
      className="w-full h-full cursor-move"
      viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <rect x={viewBox.x} y={viewBox.y} width={viewBox.w} height={viewBox.h} fill="#0a0f14" />
      {planets.map((p: Planet) => {
        const { x, y } = hexToPixel(p.hex_q, p.hex_r);
        return (
          <g
            key={p.id}
            transform={`translate(${x}, ${y})`}
            className="cursor-pointer hover:opacity-90 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(p.id);
            }}
          >
            <polygon
              points={HEX_POINTS}
              fill={BIOME_COLORS[p.biome_type] || '#333'}
              stroke="#1e2d3d"
              strokeWidth={2}
            />
            <text
              y={4}
              textAnchor="middle"
              fill="#fff"
              fontSize={10}
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {p.id.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
