import axios from 'axios';
import type { Player, WinLoss, RecentMatch, HeroStats, Hero, Peer } from '../types/dota';

const BASE_URL = 'https://api.opendota.com/api';

const api = axios.create({ baseURL: BASE_URL });

export const opendota = {
  getPlayer: (id: string) =>
    api.get<Player>(`/players/${id}`).then(r => r.data),

  getWinLoss: (id: string) =>
    api.get<WinLoss>(`/players/${id}/wl`).then(r => r.data),

  getRecentMatches: (id: string) =>
    api.get<RecentMatch[]>(`/players/${id}/recentMatches`).then(r => r.data),

  getHeroStats: (id: string) =>
    api.get<HeroStats[]>(`/players/${id}/heroes`).then(r => r.data),

  getPeers: (id: string) =>
    api.get<Peer[]>(`/players/${id}/peers`).then(r => r.data),

  getHeroes: () =>
    api.get<Hero[]>('/heroes').then(r => r.data),
};
