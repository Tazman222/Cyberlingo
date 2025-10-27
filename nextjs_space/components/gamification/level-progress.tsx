
'use client';

import { motion } from 'framer-motion';
import { Shield, Crown, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { calculateLevel, getXPForLevel, getXPForNextLevel } from '@/lib/gamification';

interface LevelProgressProps {
  currentXP: number;
  className?: string;
}

export function LevelProgress({ currentXP, className = "" }: LevelProgressProps) {
  const currentLevel = calculateLevel(currentXP);
  const xpForCurrentLevel = getXPForLevel(currentLevel);
  const xpForNextLevel = getXPForLevel(currentLevel + 1);
  const xpInCurrentLevel = currentXP - xpForCurrentLevel;
  const xpNeededForNext = xpForNextLevel - xpForCurrentLevel;
  const progressPercentage = (xpInCurrentLevel / xpNeededForNext) * 100;

  const getLevelIcon = (level: number) => {
    if (level < 5) return Shield;
    if (level < 15) return Zap;
    return Crown;
  };

  const getLevelColor = (level: number) => {
    if (level < 5) return "text-green-400";
    if (level < 15) return "text-blue-400";
    return "text-purple-400";
  };

  const getLevelTitle = (level: number) => {
    if (level < 5) return "Security Novice";
    if (level < 10) return "Cyber Guardian";
    if (level < 15) return "Security Expert";
    if (level < 25) return "Cyber Master";
    return "Cybersecurity Legend";
  };

  const Icon = getLevelIcon(currentLevel);

  return (
    <motion.div
      className={`bg-slate-800/50 rounded-lg p-4 border border-white/10 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-white">Level Progress</h3>
        <div className={`flex items-center space-x-2 ${getLevelColor(currentLevel)}`}>
          <Icon className="h-6 w-6" />
          <span className="text-xl font-bold">{currentLevel}</span>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-white/80">{getLevelTitle(currentLevel)}</span>
          <span className="text-white/60">
            {xpInCurrentLevel.toLocaleString()} / {xpNeededForNext.toLocaleString()} XP
          </span>
        </div>
        <Progress 
          value={progressPercentage} 
          className="h-3"
        />
      </div>

      <div className="text-center">
        <p className="text-sm text-white/60">
          {(xpForNextLevel - currentXP).toLocaleString()} XP to level {currentLevel + 1}
        </p>
        <p className="text-xs text-white/40 mt-1">
          Next: {getLevelTitle(currentLevel + 1)}
        </p>
      </div>
    </motion.div>
  );
}
