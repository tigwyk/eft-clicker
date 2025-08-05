import Decimal from "break_eternity.js";
import { Item, RankInfo, MasteryUpgrade } from "@/types/game";
import { RANKS, ITEMS, XP_PER_LEVEL, RANK_BONUSES, MASTERY_UPGRADES } from "@/constants/game";

// Utility function to format large numbers
export function formatNumber(num: Decimal): string {
  if (num.lt(1000)) return num.toFixed(0);
  if (num.lt(1000000)) return (num.div(1000)).toFixed(1) + "K";
  if (num.lt(1000000000)) return (num.div(1000000)).toFixed(1) + "M";
  if (num.lt(1000000000000)) return (num.div(1000000000)).toFixed(1) + "B";
  return (num.div(1000000000000)).toFixed(1) + "T";
}

// Calculate level from experience
export function calculateLevel(experience: Decimal): number {
  return Math.floor(experience.div(100).toNumber()) + 1;
}

// Calculate current PMC rank and division
export function calculateRank(xp: number): RankInfo {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].lpRequired) {
      const rank = RANKS[i];
      return { rank: rank.name, division: 1, color: rank.color };
    }
  }
  return { rank: "Scav", division: 1, color: "#8B4513" };
}

// Get rank bonus multiplier
export function getRankBonus(rank: string): number {
  return RANK_BONUSES[rank] || 1.0;
}

// Calculate XP needed for next PMC level
export function getXPNeededForNext(currentXP: number): { needed: number; isRankUp: boolean; nextTarget: string } {
  const currentRank = calculateRank(currentXP);
  const currentRankIndex = RANKS.findIndex(r => r.name === currentRank.rank);
  
  if (currentRankIndex === -1) return { needed: 0, isRankUp: false, nextTarget: "Max Level" };
  
  // If we're at max rank
  if (currentRankIndex === RANKS.length - 1) {
    return { needed: 0, isRankUp: false, nextTarget: "Sherpa" };
  }
  
  const nextRank = RANKS[currentRankIndex + 1];
  const needed = nextRank.lpRequired - currentXP;
  return { needed, isRankUp: true, nextTarget: nextRank.name };
}

// Calculate upgrade cost with exponential scaling
export function calculateUpgradeCost(item: Item, currentLevel: Decimal): Decimal {
  return item.baseCost.mul(new Decimal(1.15).pow(currentLevel));
}

// Calculate total loot value from upgrades
export function calculateClickValue(upgrades: { [gearId: string]: Decimal }): Decimal {
  let totalMultiplier = new Decimal(1);
  
  ITEMS.forEach(item => {
    if (item.effect.type === 'loot_multiplier') {
      const level = upgrades[item.id] || new Decimal(0);
      if (level.gt(0)) {
        totalMultiplier = totalMultiplier.mul(item.effect.value.pow(level));
      }
    }
  });
  
  return totalMultiplier;
}

// Calculate total passive rubles from upgrades
export function calculatePassiveGold(upgrades: { [gearId: string]: Decimal }): Decimal {
  let totalPassive = new Decimal(0);
  
  ITEMS.forEach(item => {
    if (item.effect.type === 'passive_rubles') {
      const level = upgrades[item.id] || new Decimal(0);
      if (level.gt(0)) {
        totalPassive = totalPassive.add(item.effect.value.mul(level));
      }
    }
  });
  
  return totalPassive;
}

// Calculate experience multiplier from upgrades
export function calculateExperienceMultiplier(upgrades: { [gearId: string]: Decimal }): Decimal {
  let totalMultiplier = new Decimal(1);
  
  ITEMS.forEach(item => {
    if (item.effect.type === 'experience_bonus') {
      const level = upgrades[item.id] || new Decimal(0);
      if (level.gt(0)) {
        totalMultiplier = totalMultiplier.mul(item.effect.value.pow(level));
      }
    }
  });
  
  return totalMultiplier;
}

// Calculate mastery upgrade cost
export function calculateMasteryUpgradeCost(upgrade: MasteryUpgrade, currentLevel: Decimal): Decimal {
  return upgrade.baseCost.mul(new Decimal(2).pow(currentLevel));
}

// Calculate global multiplier from hideout upgrades
export function calculateMasteryBonus(hideoutUpgrades: { [upgradeId: string]: Decimal }): {
  globalMultiplier: Decimal;
  startingGold: Decimal;
  lpBonus: Decimal;
  itemDiscount: Decimal;
} {
  let globalMultiplier = new Decimal(1);
  let startingGold = new Decimal(0);
  let lpBonus = new Decimal(0);
  let itemDiscount = new Decimal(1);

  MASTERY_UPGRADES.forEach(upgrade => {
    const level = hideoutUpgrades[upgrade.id] || new Decimal(0);
    if (level.gt(0)) {
      switch (upgrade.effect.type) {
        case 'global_multiplier':
          globalMultiplier = globalMultiplier.mul(upgrade.effect.value.pow(level));
          break;
        case 'starting_rubles':
          startingGold = startingGold.add(upgrade.effect.value.mul(level));
          break;
        case 'xp_bonus':
          lpBonus = lpBonus.add(upgrade.effect.value.mul(level));
          break;
        case 'gear_discount':
          itemDiscount = itemDiscount.mul(upgrade.effect.value.pow(level));
          break;
      }
    }
  });

  return { globalMultiplier, startingGold, lpBonus, itemDiscount };
}

// Check if wipe is available (minimum requirements)
export function canPrestige(gameState: { totalRublesEarned: Decimal; pmcLevel: number }): boolean {
  return gameState.totalRublesEarned.gte(1000000) || gameState.pmcLevel >= 15;
}