import { TrendingUp, TrendingDown, Zap, Shield, Target } from 'lucide-react';
import type { RecentMatch, HeroStats, Hero, WinLoss } from '../types/dota';

function isWin(match: RecentMatch): boolean {
  const isRadiant = match.player_slot < 128;
  return isRadiant ? match.radiant_win : !match.radiant_win;
}

function avg(arr: number[]): number {
  return arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
}

interface Props {
  matches: RecentMatch[];
  heroStats: HeroStats[];
  heroes: Hero[];
  winLoss: WinLoss;
}

export function InsightsPanel({ matches, heroStats, heroes, winLoss }: Props) {
  const heroMap = new Map(heroes.map(h => [h.id, h]));

  const recentWins = matches.filter(isWin).length;
  const recentWR = matches.length > 0 ? ((recentWins / matches.length) * 100).toFixed(1) : '0';
  const overallWR = winLoss.win + winLoss.lose > 0
    ? ((winLoss.win / (winLoss.win + winLoss.lose)) * 100).toFixed(1)
    : '0';

  const avgKills = avg(matches.map(m => m.kills)).toFixed(1);
  const avgDeaths = avg(matches.map(m => m.deaths)).toFixed(1);
  const avgAssists = avg(matches.map(m => m.assists)).toFixed(1);
  const avgGPM = avg(matches.map(m => m.gold_per_min)).toFixed(0);
  const avgXPM = avg(matches.map(m => m.xp_per_min)).toFixed(0);

  const bestHero = [...heroStats]
    .filter(h => h.games >= 5)
    .sort((a, b) => (b.win / b.games) - (a.win / a.games))[0];
  const bestHeroName = bestHero ? heroMap.get(bestHero.hero_id)?.localized_name ?? 'Unknown' : 'N/A';
  const bestHeroWR = bestHero ? ((bestHero.win / bestHero.games) * 100).toFixed(0) : 0;

  const recentTrend = parseFloat(recentWR) > parseFloat(overallWR);

  const insights: { icon: React.ReactNode; label: string; value: string; color: string }[] = [
    {
      icon: recentTrend ? <TrendingUp size={18} /> : <TrendingDown size={18} />,
      label: 'Recent Form',
      value: `${recentWR}% WR (last ${matches.length})`,
      color: recentTrend ? '#68d391' : '#fc8181',
    },
    {
      icon: <Target size={18} />,
      label: 'Avg K/D/A',
      value: `${avgKills} / ${avgDeaths} / ${avgAssists}`,
      color: '#90cdf4',
    },
    {
      icon: <Zap size={18} />,
      label: 'Avg GPM / XPM',
      value: `${avgGPM} / ${avgXPM}`,
      color: '#f6e05e',
    },
    {
      icon: <Shield size={18} />,
      label: 'Best Hero (5+ games)',
      value: `${bestHeroName} — ${bestHeroWR}% WR`,
      color: '#b794f4',
    },
  ];

  return (
    <div className="card">
      <h2 className="card-title">Insights</h2>
      <div className="insights-grid">
        {insights.map(ins => (
          <div key={ins.label} className="insight-card" style={{ borderLeftColor: ins.color }}>
            <div className="insight-icon" style={{ color: ins.color }}>{ins.icon}</div>
            <div>
              <div className="insight-label">{ins.label}</div>
              <div className="insight-value" style={{ color: ins.color }}>{ins.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
