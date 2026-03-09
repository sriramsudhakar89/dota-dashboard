import { Trophy, Globe } from 'lucide-react';
import type { Player, WinLoss } from '../types/dota';

const RANK_NAMES = [
  '', 'Herald', 'Guardian', 'Crusader', 'Archon', 'Legend', 'Ancient', 'Divine', 'Immortal',
];

function getRankName(tier: number | null): string {
  if (!tier) return 'Unranked';
  return RANK_NAMES[Math.floor(tier / 10)] ?? 'Unknown';
}

function getRankStars(tier: number | null): number {
  if (!tier) return 0;
  return tier % 10;
}

function winRate(wl: WinLoss): string {
  const total = wl.win + wl.lose;
  if (!total) return '0%';
  return ((wl.win / total) * 100).toFixed(1) + '%';
}

interface Props {
  player: Player;
  winLoss: WinLoss;
}

export function PlayerHeader({ player, winLoss }: Props) {
  const rankName = getRankName(player.rank_tier);
  const stars = getRankStars(player.rank_tier);
  const total = winLoss.win + winLoss.lose;

  return (
    <div className="player-header">
      <img src={player.avatarfull} alt={player.personaname} className="player-avatar" />
      <div className="player-info">
        <div className="player-name-row">
          <h1 className="player-name">{player.personaname}</h1>
          {player.profile.loccountrycode && (
            <span className="player-country">
              <Globe size={14} /> {player.profile.loccountrycode}
            </span>
          )}
        </div>
        <div className="rank-badge">
          <Trophy size={16} />
          <span>{rankName}{stars > 0 ? ` ★${stars}` : ''}</span>
          {player.leaderboard_rank && (
            <span className="leaderboard-rank">#{player.leaderboard_rank}</span>
          )}
        </div>
        <div className="wl-stats">
          <span className="stat-win">{winLoss.win}W</span>
          <span className="stat-sep">/</span>
          <span className="stat-lose">{winLoss.lose}L</span>
          <span className="stat-total">({total} games)</span>
          <span className={`stat-wr ${parseFloat(winRate(winLoss)) >= 50 ? 'wr-positive' : 'wr-negative'}`}>
            {winRate(winLoss)} WR
          </span>
        </div>
      </div>
    </div>
  );
}
