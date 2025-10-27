
'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Play, Target, Trophy, BookOpen, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { XPCounter } from '@/components/gamification/xp-counter';
import { StreakTracker } from '@/components/gamification/streak-tracker';
import { LevelProgress } from '@/components/gamification/level-progress';
import { AvatarDisplay } from '@/components/avatar-display';
import { CYBERLINGO_AVATARS, getRandomAvatar, getRandomMessage } from '@/lib/avatars';
import Link from 'next/link';

interface UserStats {
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyRate: number;
  lessonsCompleted: number;
  lastLogin?: Date;
}

export function DashboardClient() {
  const { data: session } = useSession() || {};

  // Don't render anything during SSR
  if (typeof window === 'undefined') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading your progress...</p>
        </div>
      </div>
    );
  }
  const [userStats, setUserStats] = useState<UserStats>({
    xp: 0,
    level: 1,
    currentStreak: 0,
    longestStreak: 0,
    questionsAnswered: 0,
    questionsCorrect: 0,
    accuracyRate: 0,
    lessonsCompleted: 0
  });
  const [featuredAvatar, setFeaturedAvatar] = useState(getRandomAvatar());
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user stats (placeholder for now)
    const loadUserStats = async () => {
      try {
        // TODO: Fetch real user stats from API
        // For now, using placeholder data
        setUserStats({
          xp: 1250,
          level: 5,
          currentStreak: 7,
          longestStreak: 14,
          questionsAnswered: 85,
          questionsCorrect: 72,
          accuracyRate: 0.847,
          lessonsCompleted: 3,
          lastLogin: new Date()
        });

        // Set welcome message from featured avatar
        const message = getRandomMessage(featuredAvatar, 'encouragement');
        setWelcomeMessage(message);
      } catch (error) {
        console.error('Error loading user stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserStats();
  }, [featuredAvatar]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {session?.user?.email?.split('@')[0] || 'Cyber Warrior'}!
          </h1>
          <p className="text-white/60 text-lg">
            Ready to strengthen your cybersecurity knowledge today?
          </p>
        </div>

        {/* Featured Avatar */}
        <div className="flex justify-center mb-6">
          <AvatarDisplay
            avatar={featuredAvatar}
            message={welcomeMessage}
            isActive={true}
            showSpeechBubble={true}
            className="scale-125"
          />
        </div>
      </motion.section>

      {/* Stats Overview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 rounded-lg p-6 border border-white/10">
            <XPCounter currentXP={userStats.xp} showAnimation={true} />
          </div>
          
          <StreakTracker
            currentStreak={userStats.currentStreak}
            longestStreak={userStats.longestStreak}
            lastLoginDate={userStats.lastLogin}
          />
          
          <LevelProgress currentXP={userStats.xp} />
        </div>
      </motion.section>

      {/* Quick Actions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/learn">
            <Button
              className="w-full h-24 bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 flex flex-col items-center justify-center space-y-2 text-white"
            >
              <BookOpen className="h-6 w-6" />
              <span>Continue Learning</span>
            </Button>
          </Link>
          
          <Link href="/practice">
            <Button
              className="w-full h-24 bg-gradient-to-br from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 flex flex-col items-center justify-center space-y-2 text-white"
            >
              <Brain className="h-6 w-6" />
              <span>Practice Quiz</span>
            </Button>
          </Link>
          
          <Link href="/practice?mode=flashcards">
            <Button
              className="w-full h-24 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 flex flex-col items-center justify-center space-y-2 text-white"
            >
              <Target className="h-6 w-6" />
              <span>Flashcards</span>
            </Button>
          </Link>
          
          <Link href="/profile">
            <Button
              className="w-full h-24 bg-gradient-to-br from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 flex flex-col items-center justify-center space-y-2 text-white"
            >
              <Trophy className="h-6 w-6" />
              <span>Achievements</span>
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Progress Summary */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-white mb-4">Your Progress</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">{userStats.lessonsCompleted}</div>
            <div className="text-sm text-white/60">Lessons Completed</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">{userStats.questionsAnswered}</div>
            <div className="text-sm text-white/60">Questions Answered</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">{Math.round(userStats.accuracyRate * 100)}%</div>
            <div className="text-sm text-white/60">Accuracy Rate</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10 text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">{userStats.currentStreak}</div>
            <div className="text-sm text-white/60">Current Streak</div>
          </div>
        </div>
      </motion.section>

      {/* Daily Goal */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-center"
      >
        <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg p-6 border border-cyan-400/30">
          <h3 className="text-xl font-semibold text-white mb-2">Today's Goal</h3>
          <p className="text-white/80 mb-4">Complete 1 lesson and answer 10 questions correctly</p>
          <div className="flex justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4 text-cyan-400" />
              <span className="text-white/60">0/1 Lessons</span>
            </div>
            <div className="flex items-center space-x-1">
              <Target className="h-4 w-4 text-cyan-400" />
              <span className="text-white/60">0/10 Questions</span>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
