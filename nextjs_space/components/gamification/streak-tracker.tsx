
'use client';

import { motion } from 'framer-motion';
import { Flame, Calendar, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakTrackerProps {
  currentStreak: number;
  longestStreak: number;
  lastLoginDate?: Date;
  className?: string;
}

export function StreakTracker({ 
  currentStreak, 
  longestStreak, 
  lastLoginDate,
  className 
}: StreakTrackerProps) {
  const isStreakActive = lastLoginDate ? 
    (Date.now() - lastLoginDate.getTime()) < 24 * 60 * 60 * 1000 * 2 : false;

  const getStreakColor = () => {
    if (currentStreak === 0) return "text-gray-400";
    if (currentStreak < 3) return "text-orange-400";
    if (currentStreak < 7) return "text-yellow-400";
    if (currentStreak < 30) return "text-red-400";
    return "text-purple-400";
  };

  const getFlameIntensity = () => {
    if (currentStreak === 0) return 0;
    if (currentStreak < 3) return 1;
    if (currentStreak < 7) return 2;
    if (currentStreak < 30) return 3;
    return 4;
  };

  return (
    <div className={cn("bg-slate-800/50 rounded-lg p-4 border border-white/10", className)}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-cyan-400" />
          Study Streak
        </h3>
        <motion.div
          animate={{ 
            scale: isStreakActive ? [1, 1.2, 1] : 1,
            rotate: isStreakActive ? [0, 5, -5, 0] : 0
          }}
          transition={{ 
            duration: 0.6, 
            repeat: isStreakActive ? Infinity : 0,
            repeatDelay: 2
          }}
        >
          <Flame 
            className={cn(
              "h-8 w-8",
              getStreakColor(),
              getFlameIntensity() > 0 && "filter drop-shadow-lg"
            )}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <motion.div
            className={cn(
              "text-2xl font-bold count-up",
              getStreakColor()
            )}
            key={currentStreak}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {currentStreak}
          </motion.div>
          <p className="text-sm text-white/60">Current</p>
        </div>

        <div className="text-center">
          <div className="text-xl font-semibold text-white/80">
            {longestStreak}
          </div>
          <p className="text-sm text-white/60">Best</p>
        </div>
      </div>

      {/* Streak milestones */}
      <div className="mt-4 flex justify-between items-center">
        {[3, 7, 14, 30].map((milestone) => (
          <div
            key={milestone}
            className={cn(
              "flex flex-col items-center text-xs",
              currentStreak >= milestone ? "text-cyan-400" : "text-white/30"
            )}
          >
            <Target className={cn(
              "h-4 w-4 mb-1",
              currentStreak >= milestone ? "text-cyan-400 fill-current" : "text-white/30"
            )} />
            <span>{milestone}d</span>
          </div>
        ))}
      </div>

      {!isStreakActive && currentStreak > 0 && (
        <div className="mt-3 p-2 bg-orange-500/20 rounded text-center">
          <p className="text-xs text-orange-300">
            Your streak is at risk! Study today to keep it alive.
          </p>
        </div>
      )}
    </div>
  );
}
