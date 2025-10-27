
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';

interface XPCounterProps {
  currentXP: number;
  targetXP?: number;
  showAnimation?: boolean;
  className?: string;
}

export function XPCounter({ currentXP, targetXP, showAnimation = false, className = "" }: XPCounterProps) {
  const [displayXP, setDisplayXP] = useState(showAnimation ? 0 : currentXP);

  useEffect(() => {
    if (showAnimation && currentXP !== displayXP) {
      const duration = 1000;
      const steps = 50;
      const increment = (currentXP - displayXP) / steps;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        setDisplayXP(prev => {
          const newValue = prev + increment;
          if (currentStep >= steps) {
            clearInterval(interval);
            return currentXP;
          }
          return Math.round(newValue);
        });
      }, stepDuration);

      return () => clearInterval(interval);
    } else if (!showAnimation) {
      setDisplayXP(currentXP);
    }
  }, [currentXP, displayXP, showAnimation]);

  return (
    <motion.div 
      className={`flex items-center space-x-2 ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center space-x-1">
        <Star className="h-5 w-5 text-yellow-400 fill-current" />
        <span className="text-lg font-bold text-white count-up">
          {displayXP.toLocaleString()}
        </span>
        <span className="text-sm text-white/60">XP</span>
      </div>
      {targetXP && targetXP > currentXP && (
        <div className="flex items-center space-x-1 text-sm text-white/60">
          <TrendingUp className="h-4 w-4" />
          <span>+{(targetXP - currentXP).toLocaleString()}</span>
        </div>
      )}
    </motion.div>
  );
}
