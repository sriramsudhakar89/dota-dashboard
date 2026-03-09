import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { PlayerHeader } from './components/PlayerHeader';
import { InsightsPanel } from './components/InsightsPanel';
import { PerformanceTrend } from './components/PerformanceTrend';
import { HeroPerformance } from './components/HeroPerformance';
import { RecentMatchesTable } from './components/RecentMatchesTable';
import { usePlayerData } from './hooks/usePlayerData';
import './App.css';

function parsePlayerId(input: string): string {
  const match = input.match(/players\/(\d+)/);
  return match ? match[1] : input.replace(/\D/g, '');
}

export default function App() {
  const [playerId, setPlayerId] = useState<string | null>(null);
  const { player, winLoss, recentMatches, heroStats, heroes, loading, error } = usePlayerData(playerId);

  const handleSearch = (input: string) => {
    setPlayerId(parsePlayerId(input));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⚔</span>
            <span className="logo-text">Dota 2 <span className="logo-accent">Insights</span></span>
          </div>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
      </header>

      <main className="app-main">
        {!playerId && !loading && (
          <div className="landing">
            <div className="landing-hero">
              <h1>Analyze Your Dota 2 Performance</h1>
              <p>Enter your Steam ID or OpenDota profile URL to get detailed stats, hero insights, and performance trends.</p>
              <div className="landing-tips">
                <span>Find your ID at</span>
                <code>opendota.com/players/YOUR_ID</code>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Fetching player data...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>{error}</p>
          </div>
        )}

        {player && winLoss && !loading && (
          <div className="dashboard">
            <PlayerHeader player={player} winLoss={winLoss} />
            <InsightsPanel
              matches={recentMatches}
              heroStats={heroStats}
              heroes={heroes}
              winLoss={winLoss}
            />
            {recentMatches.length > 0 && <PerformanceTrend matches={recentMatches} />}
            {heroStats.length > 0 && <HeroPerformance heroStats={heroStats} heroes={heroes} />}
            {recentMatches.length > 0 && <RecentMatchesTable matches={recentMatches} heroes={heroes} />}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Data provided by <a href="https://www.opendota.com" target="_blank" rel="noreferrer">OpenDota API</a></p>
      </footer>
    </div>
  );
}
