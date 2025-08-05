import Decimal from "break_eternity.js";
import { Rank, Item, MasteryUpgrade } from "@/types/game";

// EFT PMC level system
export const RANKS: Rank[] = [
  { name: "Scav", divisions: 1, color: "#8B4513", lpRequired: 0 },
  { name: "Rat", divisions: 1, color: "#696969", lpRequired: 200 },
  { name: "Rookie", divisions: 1, color: "#228B22", lpRequired: 500 },
  { name: "Veteran", divisions: 1, color: "#4682B4", lpRequired: 1000 },
  { name: "Elite", divisions: 1, color: "#9932CC", lpRequired: 1800 },
  { name: "Chad", divisions: 1, color: "#FF6347", lpRequired: 2800 },
  { name: "Kappa", divisions: 1, color: "#FFD700", lpRequired: 4000 },
  { name: "Legend", divisions: 1, color: "#FF1493", lpRequired: 5500 },
  { name: "Sherpa", divisions: 1, color: "#00FFFF", lpRequired: 7500 },
];

// XP requirements per level (200 XP per level base)
export const XP_PER_LEVEL = 200;

// PMC level bonus multipliers (applied to all rubles/XP gains)
export const RANK_BONUSES: { [rankName: string]: number } = {
  "Scav": 1.0,
  "Rat": 1.1,
  "Rookie": 1.25,
  "Veteran": 1.5,
  "Elite": 1.75,
  "Chad": 2.0,
  "Kappa": 2.5,
  "Legend": 3.0,
  "Sherpa": 4.0,
};

// EFT Gear for upgrades
export const ITEMS: Item[] = [
  // Starting Gear
  {
    id: 'makarov_pm',
    name: 'Makarov PM',
    description: 'Increases rubles per raid extraction',
    baseCost: new Decimal(15000),
    tier: 'starting',
    effect: { type: 'loot_multiplier', value: new Decimal(1.5) },
    icon: '🔫',
    color: '#8B4513'
  },
  {
    id: 'scav_backpack',
    name: 'Scav Backpack',
    description: 'Provides passive ruble generation',
    baseCost: new Decimal(25000),
    tier: 'starting',
    effect: { type: 'passive_rubles', value: new Decimal(1) },
    icon: '🎒',
    color: '#654321'
  },
  
  // Basic Gear
  {
    id: 'ak74',
    name: 'AK-74',
    description: 'Significantly increases loot efficiency',
    baseCost: new Decimal(100000),
    tier: 'basic',
    effect: { type: 'loot_multiplier', value: new Decimal(2) },
    icon: '🔫',
    color: '#8B4513'
  },
  {
    id: 'alpha_container',
    name: 'Alpha Container',
    description: 'Boosts experience gain',
    baseCost: new Decimal(150000),
    tier: 'basic',
    effect: { type: 'experience_bonus', value: new Decimal(2) },
    icon: '📦',
    color: '#4169E1'
  },
  {
    id: 'salewa',
    name: 'Salewa First Aid Kit',
    description: 'Steady passive ruble income',
    baseCost: new Decimal(200000),
    tier: 'basic',
    effect: { type: 'passive_rubles', value: new Decimal(5) },
    icon: '🏥',
    color: '#FF0000'
  },
  
  // Military Gear
  {
    id: 'm4a1',
    name: 'M4A1',
    description: 'Massive loot efficiency increase',
    baseCost: new Decimal(500000),
    tier: 'epic',
    effect: { type: 'loot_multiplier', value: new Decimal(3) },
    icon: '🔫',
    color: '#2F4F4F'
  },
  {
    id: 'bitcoin_farm',
    name: 'Bitcoin Farm',
    description: 'Enhanced passive ruble generation',
    baseCost: new Decimal(750000),
    tier: 'epic',
    effect: { type: 'passive_rubles', value: new Decimal(15) },
    icon: '₿',
    color: '#FFD700'
  },
  
  // Elite Gear
  {
    id: 'hk416',
    name: 'HK416',
    description: 'Elite tactical loot multiplier',
    baseCost: new Decimal(2000000),
    tier: 'legendary',
    effect: { type: 'loot_multiplier', value: new Decimal(5) },
    icon: '🔫',
    color: '#000000'
  },
  {
    id: 'intelligence_center',
    name: 'Intelligence Center',
    description: 'High-tech passive ruble generation',
    baseCost: new Decimal(3000000),
    tier: 'legendary',
    effect: { type: 'passive_rubles', value: new Decimal(50) },
    icon: '🖥️',
    color: '#00FFFF'
  },
  
  // Legendary Gear
  {
    id: 'ash12',
    name: 'ASh-12',
    description: 'Legendary assault rifle with massive loot efficiency',
    baseCost: new Decimal(10000000),
    tier: 'mythic',
    effect: { type: 'loot_multiplier', value: new Decimal(10) },
    icon: '🔫',
    color: '#FFD700'
  },
  {
    id: 'red_keycard',
    name: 'Red Keycard',
    description: 'Access to the most valuable loot areas',
    baseCost: new Decimal(15000000),
    tier: 'mythic',
    effect: { type: 'passive_rubles', value: new Decimal(200) },
    icon: '🗝️',
    color: '#FF0000'
  }
];

// Hideout upgrades for wipe system
export const MASTERY_UPGRADES: MasteryUpgrade[] = [
  {
    id: 'survival_expertise',
    name: 'Survival Expertise',
    description: 'Increases all ruble and XP gains globally',
    baseCost: new Decimal(1),
    effect: { type: 'global_multiplier', value: new Decimal(1.1) },
    maxLevel: 50,
    icon: '🏆'
  },
  {
    id: 'stash_value',
    name: 'Stash Value',
    description: 'Begin each wipe with bonus starting rubles',
    baseCost: new Decimal(2),
    effect: { type: 'starting_rubles', value: new Decimal(100000) },
    maxLevel: 25,
    icon: '💰'
  },
  {
    id: 'combat_experience',
    name: 'Combat Experience',
    description: 'Gain bonus XP from each raid extraction',
    baseCost: new Decimal(3),
    effect: { type: 'xp_bonus', value: new Decimal(1) },
    maxLevel: 20,
    icon: '⭐'
  },
  {
    id: 'flea_market',
    name: 'Flea Market',
    description: 'Reduces the cost of all gear upgrades',
    baseCost: new Decimal(5),
    effect: { type: 'gear_discount', value: new Decimal(0.95) },
    maxLevel: 15,
    icon: '🏪'
  }
];

// Calculate skill points gained from wipe
export function calculateMasteryPointsGained(totalRublesEarned: Decimal, pmcLevel: number): Decimal {
  // Base formula: (total rubles earned / 1000000) + (PMC Level / 5)
  const rubleBonus = totalRublesEarned.div(1000000);
  const levelBonus = new Decimal(pmcLevel).div(5);
  return rubleBonus.add(levelBonus).floor();
}