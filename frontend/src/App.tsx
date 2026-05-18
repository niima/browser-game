import { useEffect } from 'react';
import { HexMap } from './components/HexMap';
import { SlideOver } from './components/SlideOver';
import { Header } from './components/Header';
import { useGameStore } from './store/gameStore';

function App() {
  const fetchPlanets = useGameStore((s) => s.fetchPlanets);

  useEffect(() => {
    fetchPlanets();
    const interval = setInterval(fetchPlanets, 30000);
    return () => clearInterval(interval);
  }, [fetchPlanets]);

  return (
    <div className="h-screen flex flex-col bg-terminal-bg text-terminal-text overflow-hidden">
      <Header />
      <main className="flex-1 relative">
        <HexMap />
        <SlideOver />
      </main>
    </div>
  );
}

export default App;
