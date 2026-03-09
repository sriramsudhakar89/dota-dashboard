export interface Player {
  account_id: number;
  personaname: string;
  avatarfull: string;
  rank_tier: number | null;
  leaderboard_rank: number | null;
  mmr_estimate: { estimate: number } | null;
  profile: {
    profileurl: string;
    loccountrycode?: string;
  };
}

export interface WinLoss {
  win: number;
  lose: number;
}

export interface RecentMatch {
  match_id: number;
  hero_id: number;
  player_slot: number;
  radiant_win: boolean;
  duration: number;
  game_mode: number;
  kills: number;
  deaths: number;
  assists: number;
  xp_per_min: number;
  gold_per_min: number;
  last_hits: number;
  denies: number;
  hero_damage: number;
  tower_damage: number;
  hero_healing: number;
  start_time: number;
}

export interface HeroStats {
  hero_id: number;
  last_played: number;
  games: number;
  win: number;
  with_games: number;
  with_win: number;
  against_games: number;
  against_win: number;
  kills: number;
  deaths: number;
  assists: number;
}

export interface Hero {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: string;
  attack_type: string;
  roles: string[];
  img: string;
  icon: string;
}

export interface WordCloud {
  word: string;
  count: number;
}

export interface Peer {
  account_id: number;
  last_played: number;
  win: number;
  games: number;
  with_win: number;
  with_games: number;
  against_win: number;
  against_games: number;
  personaname: string;
  avatarfull: string;
}

export type RankName =
  | 'Herald'
  | 'Guardian'
  | 'Crusader'
  | 'Archon'
  | 'Legend'
  | 'Ancient'
  | 'Divine'
  | 'Immortal'
  | 'Unknown';
