import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { HeroStats, Hero } from '../types/dota';

const DOTA_CDN = 'https://cdn.cloudflare.steamstatic.com';

interface Props {
  heroStats: HeroStats[];
  heroes: Hero[];
}

export function HeroPerformance({ heroStats, heroes }: Props) {
  const heroMap = new Map(heroes.map(h => [h.id, h]));

  const top10 = [...heroStats]
    .filter(h => h.games >= 3)
    .sort((a, b) => b.games - a.games)
    .slice(0, 10)
    .map(h => {
      const hero = heroMap.get(h.hero_id);
      const wr = h.games > 0 ? ((h.win / h.games) * 100).toFixed(1) : '0';
      const kda = h.deaths > 0
        ? (((h.kills + h.assists) / h.deaths) / h.games).toFixed(2)
        : ((h.kills + h.assists) / h.games).toFixed(2);
      return {
        name: hero?.localized_name ?? `Hero ${h.hero_id}`,
        icon: hero ? `${DOTA_CDN}${hero.icon}` : '',
        games: h.games,
        winRate: parseFloat(wr),
        kda: parseFloat(kda),
      };
    });

  return (
    <div className="card">
      <h2 className="card-title">Most Played Heroes</h2>
      <div className="hero-chart-grid">
        <div className="chart-section">
          <h3 className="chart-subtitle">Games Played</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={top10} layout="vertical" margin={{ left: 80, right: 20 }}>
              <XAxis type="number" tick={{ fill: '#a0aec0', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: '#e2e8f0', fontSize: 12 }}
                width={75}
              />
              <Tooltip
                contentStyle={{ background: '#1a202c', border: '1px solid #4a5568', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
                itemStyle={{ color: '#90cdf4' }}
              />
              <Bar dataKey="games" radius={[0, 4, 4, 0]}>
                {top10.map((_, i) => (
                  <Cell key={i} fill={`hsl(${220 + i * 8}, 70%, 60%)`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-section">
          <h3 className="chart-subtitle">Win Rate %</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={top10} layout="vertical" margin={{ left: 80, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#a0aec0', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fill: '#e2e8f0', fontSize: 12 }}
                width={75}
              />
              <Tooltip
                formatter={(v) => [`${v}%`, 'Win Rate']}
                contentStyle={{ background: '#1a202c', border: '1px solid #4a5568', borderRadius: 8 }}
                labelStyle={{ color: '#e2e8f0' }}
                itemStyle={{ color: '#68d391' }}
              />
              <Bar dataKey="winRate" radius={[0, 4, 4, 0]}>
                {top10.map((entry, i) => (
                  <Cell key={i} fill={entry.winRate >= 50 ? '#48bb78' : '#fc8181'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="hero-cards">
        {top10.map(hero => (
          <div key={hero.name} className="hero-mini-card">
            {hero.icon && <img src={hero.icon} alt={hero.name} className="hero-mini-icon" />}
            <div className="hero-mini-name">{hero.name}</div>
            <div className="hero-mini-stats">
              <span className={hero.winRate >= 50 ? 'wr-positive' : 'wr-negative'}>
                {hero.winRate}% WR
              </span>
              <span className="hero-mini-kda">{hero.kda} KDA</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
