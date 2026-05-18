import React from 'react';
import { Zap, Gem, FlaskConical, Bell } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-14 bg-terminal-panel border-b border-terminal-border flex items-center justify-between px-4 z-40">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-terminal-accent animate-pulse" />
        <h1 className="text-sm font-bold tracking-wider text-terminal-accent">SECTOR COMMAND</h1>
      </div>
      <div className="flex items-center gap-6 text-xs">
        <div className="flex items-center gap-1.5">
          <Zap size={14} className="text-terminal-warning" />
          <span className="text-terminal-muted">ENERGY</span>
          <span className="font-mono font-bold">1,240</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Gem size={14} className="text-terminal-accent" />
          <span className="text-terminal-muted">MINERALS</span>
          <span className="font-mono font-bold">85 t</span>
        </div>
        <div className="flex items-center gap-1.5">
          <FlaskConical size={14} className="text-terminal-danger" />
          <span className="text-terminal-muted">DARK MATTER</span>
          <span className="font-mono font-bold">12</span>
        </div>
        <button className="relative p-1 hover:bg-terminal-border rounded">
          <Bell size={16} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-terminal-danger rounded-full" />
        </button>
      </div>
    </header>
  );
};
