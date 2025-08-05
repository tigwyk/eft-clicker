import Decimal from "break_eternity.js";
import { GameState, MasteryUpgrade } from "@/types/game";
import { MASTERY_UPGRADES, calculateMasteryPointsGained } from "@/constants/game";
import { formatNumber, calculateMasteryUpgradeCost, canPrestige } from "@/utils/gameCalculations";

interface PrestigePanelProps {
  gameState: GameState;
  onPrestige: () => void;
  onPurchaseHideoutUpgrade: (upgrade: MasteryUpgrade) => void;
}

export default function PrestigePanel({ gameState, onPrestige, onPurchaseHideoutUpgrade }: PrestigePanelProps) {
  const prestigeAvailable = canPrestige(gameState);
  const skillPointsGained = calculateMasteryPointsGained(gameState.totalRublesEarned, gameState.pmcLevel);

  return (
    <div className="mt-8">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-center">Wipe Reset (Prestige)</h2>
        
        {/* Current Skill Points */}
        <div className="text-center mb-6">
          <div className="text-xl font-bold text-green-400 mb-2">
            {formatNumber(gameState.skillPoints)} Skill Points
          </div>
          <div className="text-sm text-gray-400">
            Total Earned: {formatNumber(gameState.totalSkillPoints)}
          </div>
          <div className="text-xs text-gray-400">
            Wipe {gameState.wipeCount}
          </div>
        </div>

        {/* Prestige Button */}
        <div className="text-center mb-8">
          <button
            onClick={onPrestige}
            disabled={!prestigeAvailable}
            className={`
              px-6 py-3 rounded-lg font-bold transition-all duration-200
              ${prestigeAvailable 
                ? 'bg-gradient-to-r from-green-600 to-yellow-600 hover:from-green-500 hover:to-yellow-500 text-white cursor-pointer transform hover:scale-105' 
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {prestigeAvailable 
              ? `Reset Wipe (+${formatNumber(skillPointsGained)} SP)`
              : 'Requires 1M Rubles or PMC Level 15'
            }
          </button>
          
          {prestigeAvailable && (
            <div className="text-xs text-yellow-400 mt-2">
              Warning: This will reset all progress except Hideout upgrades!
            </div>
          )}
        </div>

        {/* Mastery Upgrades */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-center">Hideout Upgrades</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MASTERY_UPGRADES.map(upgrade => {
              const currentLevel = gameState.hideoutUpgrades[upgrade.id] || new Decimal(0);
              const cost = calculateMasteryUpgradeCost(upgrade, currentLevel);
              const canAfford = gameState.skillPoints.gte(cost);
              const maxed = currentLevel.gte(upgrade.maxLevel);
              
              return (
                <div
                  key={upgrade.id}
                  className={`
                    relative p-4 rounded-lg border-2 transition-all duration-200
                    ${canAfford && !maxed
                      ? 'border-green-500 bg-green-900/20 hover:bg-green-900/30 cursor-pointer' 
                      : maxed
                      ? 'border-yellow-500 bg-yellow-900/20'
                      : 'border-gray-600 bg-gray-900/20 cursor-not-allowed opacity-60'
                    }
                  `}
                  onClick={() => canAfford && !maxed && onPurchaseHideoutUpgrade(upgrade)}
                >
                  {/* Maxed Badge */}
                  {maxed && (
                    <div className="absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-bold bg-yellow-600 text-white">
                      MAX
                    </div>
                  )}
                  
                  {/* Upgrade Icon */}
                  <div className="text-2xl mb-2 text-center">
                    {upgrade.icon}
                  </div>
                  
                  {/* Upgrade Name */}
                  <h4 className="font-bold text-center mb-2 text-green-300">
                    {upgrade.name}
                  </h4>
                  
                  {/* Current Level */}
                  <div className="text-center mb-2">
                    <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">
                      Level {currentLevel.toString()}/{upgrade.maxLevel}
                    </span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-300 text-center mb-3">
                    {upgrade.description}
                  </p>
                  
                  {/* Effect */}
                  <div className="text-xs text-center mb-3">
                    {upgrade.effect.type === 'global_multiplier' && (
                      <span className="text-green-400">
                        +{((upgrade.effect.value.toNumber() - 1) * 100).toFixed(1)}% per level
                      </span>
                    )}
                    {upgrade.effect.type === 'starting_rubles' && (
                      <span className="text-yellow-400">
                        +{upgrade.effect.value.toString()} starting rubles per level
                      </span>
                    )}
                    {upgrade.effect.type === 'xp_bonus' && (
                      <span className="text-blue-400">
                        +{upgrade.effect.value.toString()} XP per extraction per level
                      </span>
                    )}
                    {upgrade.effect.type === 'gear_discount' && (
                      <span className="text-orange-400">
                        -{((1 - upgrade.effect.value.toNumber()) * 100).toFixed(1)}% gear cost per level
                      </span>
                    )}
                  </div>
                  
                  {/* Cost */}
                  {!maxed && (
                    <div className="text-center">
                      <span className={`
                        text-sm font-bold
                        ${canAfford ? 'text-green-400' : 'text-red-400'}
                      `}>
                        {formatNumber(cost)} SP
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Instructions */}
        <div className="mt-6 text-center text-sm text-gray-400">
          <p>Skill Points are earned based on total rubles earned and PMC level achieved.</p>
          <p className="mt-1">Wipe Reset keeps your Hideout upgrades but resets everything else!</p>
        </div>
      </div>
    </div>
  );
}