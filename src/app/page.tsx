"use client";

import { useState, useEffect, useCallback } from "react";
import Decimal from "break_eternity.js";
import { GameState, Item, MasteryUpgrade } from "@/types/game";
import { calculateMasteryPointsGained } from "@/constants/game";
import { 
  calculateLevel, 
  calculateRank, 
  calculateClickValue, 
  calculatePassiveGold, 
  calculateExperienceMultiplier,
  calculateUpgradeCost,
  getRankBonus,
  calculateMasteryBonus,
  calculateMasteryUpgradeCost
} from "@/utils/gameCalculations";
import StatsPanel from "@/components/StatsPanel";
import ClickArea from "@/components/ClickArea";
import ItemShop from "@/components/ItemShop";
import PrestigePanel from "@/components/PrestigePanel";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    rubles: new Decimal(0),
    experience: new Decimal(0),
    pmcLevel: 1,
    lootValue: new Decimal(1),
    rublesPerSecond: new Decimal(0),
    totalRublesEarned: new Decimal(0),
    rank: "Scav",
    division: 1,
    experiencePoints: 0,
    upgrades: {},
    // Wipe system
    skillPoints: new Decimal(0),
    totalSkillPoints: new Decimal(0),
    wipeCount: 1,
    hideoutUpgrades: {},
  });

  const [extractionEffect, setExtractionEffect] = useState(false);

  // Load game data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('eft-clicker-save');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        const upgrades: { [gearId: string]: Decimal } = {};
        const hideoutUpgrades: { [upgradeId: string]: Decimal } = {};
        
        // Convert saved upgrade data back to Decimal
        if (parsed.upgrades) {
          Object.keys(parsed.upgrades).forEach(key => {
            upgrades[key] = new Decimal(parsed.upgrades[key] || 0);
          });
        }
        
        // Convert saved hideout upgrade data back to Decimal
        if (parsed.hideoutUpgrades) {
          Object.keys(parsed.hideoutUpgrades).forEach(key => {
            hideoutUpgrades[key] = new Decimal(parsed.hideoutUpgrades[key] || 0);
          });
        }
        
        setGameState(prev => ({
          ...prev,
          rubles: new Decimal(parsed.rubles || 0),
          experience: new Decimal(parsed.experience || 0),
          pmcLevel: parsed.pmcLevel || 1,
          lootValue: calculateClickValue(upgrades),
          rublesPerSecond: calculatePassiveGold(upgrades),
          totalRublesEarned: new Decimal(parsed.totalRublesEarned || 0),
          rank: parsed.rank || "Scav",
          division: parsed.division || 1,
          experiencePoints: parsed.experiencePoints || 0,
          upgrades,
          skillPoints: new Decimal(parsed.skillPoints || 0),
          totalSkillPoints: new Decimal(parsed.totalSkillPoints || 0),
          wipeCount: parsed.wipeCount || 1,
          hideoutUpgrades,
        }));
      } catch (error) {
        console.error('Failed to load save data:', error);
      }
    }
  }, []);

  // Auto-save functionality
  useEffect(() => {
    const saveInterval = setInterval(() => {
      const upgrades: { [gearId: string]: string } = {};
      Object.keys(gameState.upgrades).forEach(key => {
        upgrades[key] = gameState.upgrades[key].toString();
      });
      
      const hideoutUpgrades: { [upgradeId: string]: string } = {};
      Object.keys(gameState.hideoutUpgrades).forEach(key => {
        hideoutUpgrades[key] = gameState.hideoutUpgrades[key].toString();
      });
      
      const saveData = {
        rubles: gameState.rubles.toString(),
        experience: gameState.experience.toString(),
        pmcLevel: gameState.pmcLevel,
        lootValue: gameState.lootValue.toString(),
        rublesPerSecond: gameState.rublesPerSecond.toString(),
        totalRublesEarned: gameState.totalRublesEarned.toString(),
        rank: gameState.rank,
        division: gameState.division,
        experiencePoints: gameState.experiencePoints,
        upgrades,
        skillPoints: gameState.skillPoints.toString(),
        totalSkillPoints: gameState.totalSkillPoints.toString(),
        wipeCount: gameState.wipeCount,
        hideoutUpgrades,
      };
      localStorage.setItem('eft-clicker-save', JSON.stringify(saveData));
    }, 5000); // Save every 5 seconds

    return () => clearInterval(saveInterval);
  }, [gameState]);

  // Passive income generation
  useEffect(() => {
    if (gameState.rublesPerSecond.gt(0)) {
      const interval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          rubles: prev.rubles.add(prev.rublesPerSecond),
          totalRublesEarned: prev.totalRublesEarned.add(prev.rublesPerSecond),
        }));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [gameState.rublesPerSecond]);

  // Update PMC level when experience changes
  useEffect(() => {
    const newLevel = calculateLevel(gameState.experience);
    if (newLevel !== gameState.pmcLevel) {
      setGameState(prev => ({ ...prev, pmcLevel: newLevel }));
    }
  }, [gameState.experience, gameState.pmcLevel]);

  // Update rank when XP changes
  useEffect(() => {
    const rankInfo = calculateRank(gameState.experiencePoints);
    if (rankInfo.rank !== gameState.rank || rankInfo.division !== gameState.division) {
      setGameState(prev => ({
        ...prev,
        rank: rankInfo.rank,
        division: rankInfo.division,
      }));
    }
  }, [gameState.experiencePoints, gameState.rank, gameState.division]);

  // Handle gear purchase
  const purchaseItem = useCallback((item: Item) => {
    const currentLevel = gameState.upgrades[item.id] || new Decimal(0);
    const hideoutBonus = calculateMasteryBonus(gameState.hideoutUpgrades);
    const cost = calculateUpgradeCost(item, currentLevel).mul(hideoutBonus.itemDiscount);
    
    if (gameState.rubles.gte(cost)) {
      setGameState(prev => {
        const newUpgrades = { ...prev.upgrades };
        newUpgrades[item.id] = currentLevel.add(1);
        
        return {
          ...prev,
          rubles: prev.rubles.sub(cost),
          upgrades: newUpgrades,
          lootValue: calculateClickValue(newUpgrades),
          rublesPerSecond: calculatePassiveGold(newUpgrades),
        };
      });
    }
  }, [gameState.rubles, gameState.upgrades, gameState.hideoutUpgrades]);

  // Handle wipe reset (prestige)
  const handlePrestige = useCallback(() => {
    const skillPointsGained = calculateMasteryPointsGained(gameState.totalRublesEarned, gameState.pmcLevel);
    const hideoutBonus = calculateMasteryBonus(gameState.hideoutUpgrades);
    
    setGameState(prev => ({
      // Reset core progression
      rubles: hideoutBonus.startingGold,
      experience: new Decimal(0),
      pmcLevel: 1,
      lootValue: calculateClickValue({}),
      rublesPerSecond: calculatePassiveGold({}),
      totalRublesEarned: new Decimal(0),
      rank: "Scav",
      division: 1,
      experiencePoints: 0,
      upgrades: {},
      
      // Keep hideout progression
      skillPoints: prev.skillPoints.add(skillPointsGained),
      totalSkillPoints: prev.totalSkillPoints.add(skillPointsGained),
      wipeCount: prev.wipeCount + 1,
      hideoutUpgrades: prev.hideoutUpgrades,
    }));
  }, [gameState.totalRublesEarned, gameState.pmcLevel, gameState.hideoutUpgrades]);

  // Handle hideout upgrade purchase
  const purchaseHideoutUpgrade = useCallback((upgrade: MasteryUpgrade) => {
    const currentLevel = gameState.hideoutUpgrades[upgrade.id] || new Decimal(0);
    const cost = calculateMasteryUpgradeCost(upgrade, currentLevel);
    
    if (gameState.skillPoints.gte(cost) && currentLevel.lt(upgrade.maxLevel)) {
      setGameState(prev => {
        const newHideoutUpgrades = { ...prev.hideoutUpgrades };
        newHideoutUpgrades[upgrade.id] = currentLevel.add(1);
        
        return {
          ...prev,
          skillPoints: prev.skillPoints.sub(cost),
          hideoutUpgrades: newHideoutUpgrades,
        };
      });
    }
  }, [gameState.skillPoints, gameState.hideoutUpgrades]);

  // Handle raid extraction click
  const handleExtraction = useCallback(() => {
    const rankBonus = getRankBonus(gameState.rank);
    const hideoutBonus = calculateMasteryBonus(gameState.hideoutUpgrades);
    const totalMultiplier = hideoutBonus.globalMultiplier.mul(rankBonus);
    
    const rublesGained = gameState.lootValue.mul(totalMultiplier);
    const expMultiplier = calculateExperienceMultiplier(gameState.upgrades);
    const expGained = new Decimal(1).mul(expMultiplier).mul(totalMultiplier);
    const xpGained = gameState.pmcLevel >= 5 ? Math.max(1, Math.floor(rankBonus) + hideoutBonus.lpBonus.toNumber()) : 0;

    setGameState(prev => ({
      ...prev,
      rubles: prev.rubles.add(rublesGained),
      experience: prev.experience.add(expGained),
      totalRublesEarned: prev.totalRublesEarned.add(rublesGained),
      experiencePoints: prev.experiencePoints + xpGained,
    }));

    // Visual feedback
    setExtractionEffect(true);
    setTimeout(() => setExtractionEffect(false), 200);
  }, [gameState.lootValue, gameState.pmcLevel, gameState.upgrades, gameState.hideoutUpgrades, gameState.rank]);

  const currentRankInfo = calculateRank(gameState.experiencePoints);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
            EFT Clicker
          </h1>
          <p className="text-gray-300">Survive raids and extract with legendary loot</p>
        </div>

        {/* Main Game Area */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <StatsPanel gameState={gameState} currentRankInfo={currentRankInfo} />
          <ClickArea 
            gameState={gameState} 
            extractionEffect={extractionEffect} 
            onExtraction={handleExtraction} 
          />
        </div>

        <ItemShop gameState={gameState} onPurchaseItem={purchaseItem} />

        <PrestigePanel 
          gameState={gameState} 
          onPrestige={handlePrestige}
          onPurchaseHideoutUpgrade={purchaseHideoutUpgrade}
        />

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Welcome to Tarkov, PMC. Your survival depends on your choices.</p>
        </div>
      </div>
    </div>
  );
}