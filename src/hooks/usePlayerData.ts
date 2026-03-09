import { useState, useEffect } from 'react';
import { opendota } from '../services/opendota';
import type { Player, WinLoss, RecentMatch, HeroStats, Hero, Peer } from '../types/dota';

interface PlayerData {
  player: Player | null;
  winLoss: WinLoss | null;
  recentMatches: RecentMatch[];
  heroStats: HeroStats[];
  heroes: Hero[];
  peers: Peer[];
  loading: boolean;
  error: string | null;
}

export function usePlayerData(playerId: string | null): PlayerData {
  const [data, setData] = useState<PlayerData>({
    player: null,
    winLoss: null,
    recentMatches: [],
    heroStats: [],
    heroes: [],
    peers: [],
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!playerId) return;

    setData(prev => ({ ...prev, loading: true, error: null }));

    Promise.all([
      opendota.getPlayer(playerId),
      opendota.getWinLoss(playerId),
      opendota.getRecentMatches(playerId),
      opendota.getHeroStats(playerId),
      opendota.getHeroes(),
      opendota.getPeers(playerId),
    ])
      .then(([player, winLoss, recentMatches, heroStats, heroes, peers]) => {
        setData({
          player,
          winLoss,
          recentMatches,
          heroStats,
          heroes,
          peers,
          loading: false,
          error: null,
        });
      })
      .catch(err => {
        setData(prev => ({
          ...prev,
          loading: false,
          error: err.response?.status === 404
            ? 'Player not found. Make sure the account is public.'
            : 'Failed to load player data. Please try again.',
        }));
      });
  }, [playerId]);

  return data;
}
