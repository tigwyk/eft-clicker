import Decimal from "break_eternity.js";

// Item interface
export interface Item {
  id: string;
  name: string;
  description: string;
  baseCost: Decimal;
  tier: 'starting' | 'basic' | 'epic' | 'legendary' | 'mythic';
  effect: {
    type: 'loot_multiplier' | 'passive_rubles' | 'experience_bonus';
    value: Decimal;
  };
  icon: string;
  color: string;
}

// Mastery upgrade interface
export interface MasteryUpgrade {
  id: string;
  name: string;
  description: string;
  baseCost: Decimal;
  effect: {
    type: 'global_multiplier' | 'starting_rubles' | 'xp_bonus' | 'gear_discount';
    value: Decimal;
  };
  maxLevel: number;
  icon: string;
}

// Game state interface
export interface GameState {
  rubles: Decimal;
  experience: Decimal;
  pmcLevel: number;
  lootValue: Decimal;
  rublesPerSecond: Decimal;
  totalRublesEarned: Decimal;
  rank: string;
  division: number;
  experiencePoints: number;
  upgrades: {
    [gearId: string]: Decimal;
  };
  // Wipe system
  skillPoints: Decimal;
  totalSkillPoints: Decimal;
  wipeCount: number;
  hideoutUpgrades: {
    [upgradeId: string]: Decimal;
  };
}

// Rank interface
export interface Rank {
  name: string;
  divisions: number;
  color: string;
  lpRequired: number;
}

// PMC Level info interface
export interface RankInfo {
  rank: string;
  division: number;
  color: string;
}