import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import type { RecentMatch } from '../types/dota';

function isWin(match: RecentMatch): boolean {
  const isRadiant = match.player_slot < 128;
  return isRadiant ? match.radiant_win : !match.radiant_win;
}

interface Props {
  matches: RecentMatch[];
}

export function PerformanceTrend({ matches }: Props) {
  const data = [...matches].reverse().map((m, i) => ({
    game: i + 1,
    GPM: m.gold_per_min,
    XPM: m.xp_per_min,
    KDA: m.deaths > 0
      ? parseFloat(((m.kills + m.assists) / m.deaths).toFixed(2))
      : m.kills + m.assists,
    result: isWin(m) ? 1 : 0,
  }));

  return (
    <div className="card">
      <h2 className="card-title">Performance Trend (Last {matches.length} Games)</h2>
      <div className="trend-charts">
        <div className="chart-section">
          <h3 className="chart-subtitle">GPM & XPM over time</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data} margin={{ left: 0, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
              <XAxis dataKey="game" tick={{ fill: '#a0aec0', fontSize: 11 }} label={{ value: 'Game', position: 'insideBottom', fill: '#718096' }} />
              <YAxis tick={{ fill: '#a0aec0', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: '#1a202c', border: '1px solid #4a5568', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ color: '#a0aec0' }} />
              <Line type="monotone" dataKey="GPM" stroke="#f6e05e" dot={false} strokeWidth={2} />
              <Line type="monotone" dataKey="XPM" stroke="#90cdf4" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-section">
          <h3 className="chart-subtitle">KDA over time</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data} margin={{ left: 0, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
              <XAxis dataKey="game" tick={{ fill: '#a0aec0', fontSize: 11 }} />
              <YAxis tick={{ fill: '#a0aec0', fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: '#1a202c', border: '1px solid #4a5568', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ color: '#a0aec0' }} />
              <Line type="monotone" dataKey="KDA" stroke="#68d391" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
