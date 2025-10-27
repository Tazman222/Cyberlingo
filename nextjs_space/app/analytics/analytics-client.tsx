
'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Trophy,
  Target,
  TrendingUp,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Star,
  BookOpen,
  Zap
} from 'lucide-react';
import { LevelProgress } from '@/components/gamification/level-progress';
import { StreakTracker } from '@/components/gamification/streak-tracker';

interface AnalyticsClientProps {
  user: {
    name: string;
    email: string;
    level: number;
    xp: number;
    xpToNextLevel: number;
    streak: number;
    longestStreak: number;
    totalXp: number;
  };
  stats: {
    completedLessons: number;
    totalLessons: number;
    completionRate: number;
    unlockedAchievements: number;
    totalAchievements: number;
  };
  domainProgress: Array<{
    name: string;
    slug: string;
    completed: number;
    total: number;
    percentage: number;
  }>;
  recentActivity: Array<{
    id: string;
    lessonName: string;
    domainName: string;
    xpEarned: number;
    completed: boolean;
    date: string;
  }>;
}

export function AnalyticsClient({ user, stats, domainProgress, recentActivity }: AnalyticsClientProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-cyber-gradient">
            Analytics Dashboard
          </h1>
          <p className="text-white/70">
            Track your learning progress and achievements
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="h-8 w-8 text-yellow-400" />
              <Badge className="badge-glow bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                Level {user.level}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{user.totalXp.toLocaleString()}</div>
            <div className="text-sm text-white/60">Total XP Earned</div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-2">
              <Flame className="h-8 w-8 text-orange-400" />
              <Badge className="badge-glow bg-orange-500/20 text-orange-400 border-orange-500/30">
                {user.streak} Day{user.streak !== 1 ? 's' : ''}
              </Badge>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{user.longestStreak}</div>
            <div className="text-sm text-white/60">Longest Streak</div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="h-8 w-8 text-green-400" />
              <Badge className="badge-glow bg-green-500/20 text-green-400 border-green-500/30">
                {stats.completionRate.toFixed(0)}%
              </Badge>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.completedLessons}/{stats.totalLessons}
            </div>
            <div className="text-sm text-white/60">Lessons Completed</div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center justify-between mb-2">
              <Award className="h-8 w-8 text-purple-400" />
              <Badge className="badge-glow bg-purple-500/20 text-purple-400 border-purple-500/30">
                {((stats.unlockedAchievements / stats.totalAchievements) * 100).toFixed(0)}%
              </Badge>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stats.unlockedAchievements}/{stats.totalAchievements}
            </div>
            <div className="text-sm text-white/60">Achievements Unlocked</div>
          </Card>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Level Progress */}
          <Card className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-400" />
              Level Progress
            </h2>
            <LevelProgress
              currentXP={user.totalXp}
            />
          </Card>

          {/* Streak Tracker */}
          <Card className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-400" />
              Current Streak
            </h2>
            <StreakTracker currentStreak={user.streak} longestStreak={user.longestStreak} />
          </Card>
        </div>

        {/* Domain Progress */}
        <Card className="glass-card rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Target className="h-5 w-5 text-cyan-400" />
            Domain Progress
          </h2>
          <div className="space-y-4">
            {domainProgress.map((domain) => (
              <div key={domain.slug} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{domain.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/60">
                      {domain.completed}/{domain.total} lessons
                    </span>
                    <Badge
                      className={`${
                        domain.percentage === 100
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                      }`}
                    >
                      {domain.percentage.toFixed(0)}%
                    </Badge>
                  </div>
                </div>
                <Progress value={domain.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="glass-card rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Clock className="h-5 w-5 text-purple-400" />
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.length === 0 ? (
              <div className="text-center py-8 text-white/60">
                <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No recent activity yet. Start learning to see your progress here!</p>
              </div>
            ) : (
              recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="glass rounded-lg p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {activity.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-green-400 flex-shrink-0" />
                    ) : (
                      <TrendingUp className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                    )}
                    <div>
                      <div className="text-white font-medium">{activity.lessonName}</div>
                      <div className="text-sm text-white/60">{activity.domainName}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-yellow-400 font-semibold">
                      <Zap className="h-4 w-4" />
                      +{activity.xpEarned} XP
                    </div>
                    <div className="text-xs text-white/60">{formatDate(activity.date)}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

