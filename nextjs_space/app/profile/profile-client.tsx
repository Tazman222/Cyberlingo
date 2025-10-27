
'use client';

import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { User, Trophy, Target, Calendar, Clock, Award, Star } from 'lucide-react';
import { XPCounter } from '@/components/gamification/xp-counter';
import { StreakTracker } from '@/components/gamification/streak-tracker';
import { LevelProgress } from '@/components/gamification/level-progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function ProfileClient() {
  const { data: session, status } = useSession();

  // Show loading state while session is loading
  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Mock data - will be replaced with real user data
  const userStats = {
    xp: 1250,
    level: 5,
    currentStreak: 7,
    longestStreak: 14,
    questionsAnswered: 85,
    questionsCorrect: 72,
    accuracyRate: 0.847,
    lessonsCompleted: 3,
    studyTime: 1240, // minutes
    joinDate: new Date('2024-01-15'),
    lastLogin: new Date()
  };

  const achievements = [
    { id: 'first_lesson', title: 'First Steps', description: 'Completed first lesson', earned: true, icon: '🎯' },
    { id: 'streak_7', title: 'Week Warrior', description: '7-day study streak', earned: true, icon: '🔥' },
    { id: 'accuracy_80', title: 'Sharp Shooter', description: '80% accuracy rate', earned: true, icon: '🎯' },
    { id: 'lessons_10', title: 'Quick Learner', description: 'Complete 10 lessons', earned: false, icon: '📚' },
    { id: 'streak_30', title: 'Dedication Master', description: '30-day study streak', earned: false, icon: '💎' },
    { id: 'domain_complete', title: 'Domain Expert', description: 'Complete all lessons in a domain', earned: false, icon: '🏆' },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <div className="flex items-center space-x-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src={session?.user?.image || ""} />
            <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-500 text-2xl">
              {session?.user?.email?.charAt(0)?.toUpperCase() || "?"}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-2">
              {session?.user?.email?.split('@')[0] || 'Cyber Warrior'}
            </h1>
            <p className="text-white/60 mb-4">{session?.user?.email}</p>
            
            <div className="flex items-center space-x-6 text-sm text-white/60">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Joined {userStats.joinDate.toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{Math.floor(userStats.studyTime / 60)}h {userStats.studyTime % 60}m studied</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <XPCounter currentXP={userStats.xp} />
        <StreakTracker 
          currentStreak={userStats.currentStreak}
          longestStreak={userStats.longestStreak}
          lastLoginDate={userStats.lastLogin}
        />
        <LevelProgress currentXP={userStats.xp} />
      </motion.div>

      {/* Detailed Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">{userStats.lessonsCompleted}</div>
            <div className="text-sm text-white/60">Lessons Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">{userStats.questionsAnswered}</div>
            <div className="text-sm text-white/60">Questions Answered</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">{Math.round(userStats.accuracyRate * 100)}%</div>
            <div className="text-sm text-white/60">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">{userStats.questionsCorrect}</div>
            <div className="text-sm text-white/60">Correct Answers</div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="h-6 w-6 text-yellow-400" />
          <h2 className="text-xl font-semibold text-white">Achievements</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.id}
              whileHover={{ scale: 1.02 }}
              className={`
                p-4 rounded-lg border transition-all
                ${achievement.earned 
                  ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400/30' 
                  : 'bg-slate-700/50 border-white/10 opacity-60'
                }
              `}
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{achievement.icon}</span>
                <div className="flex-1">
                  <h3 className={`font-semibold ${achievement.earned ? 'text-yellow-400' : 'text-white/60'}`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm ${achievement.earned ? 'text-white/80' : 'text-white/40'}`}>
                    {achievement.description}
                  </p>
                  {achievement.earned && (
                    <div className="flex items-center space-x-1 mt-2">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-yellow-400">Earned</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Study History Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Study History</h2>
        <div className="h-64 bg-slate-700/30 rounded-lg flex items-center justify-center">
          <p className="text-white/40">Study history chart coming soon...</p>
        </div>
      </motion.div>
    </div>
  );
}
