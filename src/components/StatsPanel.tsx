import { GameState, RankInfo } from "@/types/game";
import { formatNumber, getRankBonus, getXPNeededForNext } from "@/utils/gameCalculations";

interface StatsPanelProps {
  gameState: GameState;
  currentRankInfo: RankInfo;
}

export default function StatsPanel({ gameState, currentRankInfo }: StatsPanelProps) {
  const rankBonus = getRankBonus(gameState.rank);
  const xpProgress = getXPNeededForNext(gameState.experiencePoints);

  return (
    <div className="lg:col-span-1">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold mb-4 text-center">PMC Stats</h2>
        
        {/* PMC Level Display */}
        <div className="mb-6 text-center">
          <div 
            className="text-3xl font-bold mb-2"
            style={{ color: currentRankInfo.color }}
          >
            {gameState.rank}
          </div>
          <div className="text-sm text-gray-400">
            {gameState.experiencePoints} XP
          </div>
          
          {/* Rank Bonus */}
          <div className="text-xs text-blue-400 mt-1">
            +{Math.round((rankBonus - 1) * 100)}% rank bonus
          </div>
          
          {/* Next Level Progress */}
          {xpProgress.needed > 0 && (
            <div className="mt-2">
              <div className="text-xs text-gray-400 mb-1">
                {xpProgress.needed} XP to {xpProgress.nextTarget}
              </div>
              <div className="w-full bg-gray-700 rounded-full h-1">
                <div 
                  className="h-1 rounded-full transition-all duration-300 bg-gradient-to-r from-green-400 to-yellow-500"
                  style={{ 
                    width: `${Math.max(10, 100 - (xpProgress.needed / 200) * 100)}%` 
                  }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* PMC Level */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium">PMC Level</span>
            <span className="text-sm font-bold text-yellow-400">{gameState.pmcLevel}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-yellow-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${(gameState.experience.mod(100).toNumber())}%` 
              }}
            ></div>
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {formatNumber(gameState.experience.mod(100))} / 100 XP
          </div>
        </div>

        {/* Rubles */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Rubles</span>
            <span className="text-lg font-bold text-yellow-400">
              {formatNumber(gameState.rubles)}₽
            </span>
          </div>
        </div>

        {/* Rubles per second */}
        {gameState.rublesPerSecond.gt(0) && (
          <div className="mb-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Rubles/sec</span>
              <span className="text-sm text-green-400">
                +{formatNumber(gameState.rublesPerSecond)}₽/s
              </span>
            </div>
          </div>
        )}

        {/* Total rubles earned */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Total Rubles Earned</span>
            <span className="text-sm text-gray-400">
              {formatNumber(gameState.totalRublesEarned)}₽
            </span>
          </div>
        </div>

        {/* Loot value */}
        <div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Rubles per Extraction</span>
            <span className="text-sm text-blue-400">
              {formatNumber(gameState.lootValue)}₽
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}