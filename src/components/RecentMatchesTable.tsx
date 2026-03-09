import type { RecentMatch, Hero } from '../types/dota';

const DOTA_CDN = 'https://cdn.cloudflare.steamstatic.com';

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString();
}

function isWin(match: RecentMatch): boolean {
  const isRadiant = match.player_slot < 128;
  return isRadiant ? match.radiant_win : !match.radiant_win;
}

interface Props {
  matches: RecentMatch[];
  heroes: Hero[];
}

export function RecentMatchesTable({ matches, heroes }: Props) {
  const heroMap = new Map(heroes.map(h => [h.id, h]));

  return (
    <div className="card">
      <h2 className="card-title">Recent Matches</h2>
      <div className="table-wrapper">
        <table className="matches-table">
          <thead>
            <tr>
              <th>Result</th>
              <th>Hero</th>
              <th>K/D/A</th>
              <th>GPM</th>
              <th>XPM</th>
              <th>Duration</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {matches.map(match => {
              const win = isWin(match);
              const hero = heroMap.get(match.hero_id);
              return (
                <tr key={match.match_id} className={win ? 'row-win' : 'row-loss'}>
                  <td>
                    <span className={`result-badge ${win ? 'badge-win' : 'badge-loss'}`}>
                      {win ? 'W' : 'L'}
                    </span>
                  </td>
                  <td className="hero-cell">
                    {hero && (
                      <img
                        src={`${DOTA_CDN}${hero.icon}`}
                        alt={hero.localized_name}
                        className="hero-icon"
                        title={hero.localized_name}
                      />
                    )}
                    <span>{hero?.localized_name ?? `Hero ${match.hero_id}`}</span>
                  </td>
                  <td className="kda">
                    <span className="k">{match.kills}</span>/
                    <span className="d">{match.deaths}</span>/
                    <span className="a">{match.assists}</span>
                  </td>
                  <td>{match.gold_per_min}</td>
                  <td>{match.xp_per_min}</td>
                  <td>{formatDuration(match.duration)}</td>
                  <td>{formatDate(match.start_time)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
