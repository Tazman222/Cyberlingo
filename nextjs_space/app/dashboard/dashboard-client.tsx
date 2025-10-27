'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Lock, 
  CheckCircle2, 
  Trophy, 
  Flame, 
  TrendingUp,
  Star,
  Award,
  Zap,
  Target,
  Info
} from 'lucide-react';
import { LevelProgress } from '@/components/gamification/level-progress';
import { HelpTooltip } from '@/components/help-tooltip';
import { CyberMascot } from '@/components/cyber-mascot';

interface DashboardClientProps {
  user: {
    name: string;
    level: number;
    xp: number;
    xpToNextLevel: number;
    streak: number;
    totalXp: number;
  };
  domains: Array<{
    id: string;
    name: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
    totalLessons: number;
    completedLessons: number;
    isLocked: boolean;
  }>;
  recentAchievements: Array<{
    id: string;
    name: string;
    description: string;
    icon: string;
    rarity: string;
    unlockedAt: string;
  }>;
  stats: {
    totalLessons: number;
    completedLessons: number;
    totalAchievements: number;
    unlockedAchievements: number;
  };
}

export function DashboardClient({ user, domains, recentAchievements, stats }: DashboardClientProps) {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Section with Cyber Mascot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Welcome Message */}
          <div className="lg:col-span-2 space-y-2">
            <h1 className="text-4xl font-bold text-white">
              Welcome back, <span className="text-cyber-gradient">{user.name}</span>! 👋
            </h1>
            <p className="text-white/70">Continue your cybersecurity journey</p>
          </div>

          {/* Cyber Mascot */}
          <CyberMascot 
            showRandomMessage={true}
            variant="default"
          />
        </div>

        {/* Quick Start Guide */}
        <Card className="glass-card border-cyan-400/20 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                Quick Start Guide
                <HelpTooltip content="Follow these steps to make the most of your CISSP study journey. Consistent practice is key to certification success!" />
              </h3>
              <ul className="text-white/70 text-sm space-y-1">
                <li>• <strong className="text-white">Learn:</strong> Start with lessons in any CISSP domain</li>
                <li>• <strong className="text-white">Practice:</strong> Test your knowledge with exercises and quizzes</li>
                <li>• <strong className="text-white">Mock Exam:</strong> Take full-length practice exams when ready</li>
                <li>• <strong className="text-white">Track Progress:</strong> Monitor your stats in the Analytics page</li>
                <li>• <strong className="text-white">Stay Consistent:</strong> Maintain your streak for bonus XP!</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-yellow-500/20 border border-yellow-500/30">
                <Star className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">Level {user.level}</div>
                <div className="text-sm text-white/60">{user.totalXp.toLocaleString()} Total XP</div>
              </div>
            </div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-orange-500/20 border border-orange-500/30">
                <Flame className="h-6 w-6 text-orange-400 pulse-glow" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{user.streak} Days</div>
                <div className="text-sm text-white/60">Current Streak</div>
              </div>
            </div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-green-500/20 border border-green-500/30">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.completedLessons}/{stats.totalLessons}</div>
                <div className="text-sm text-white/60">Lessons Done</div>
              </div>
            </div>
          </Card>

          <Card className="glass-card rounded-xl p-6 card-hover">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-purple-500/20 border border-purple-500/30">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.unlockedAchievements}/{stats.totalAchievements}</div>
                <div className="text-sm text-white/60">Achievements</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Level Progress */}
        <Card className="glass-card rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-cyan-400" />
            Your Progress
          </h2>
          <LevelProgress
            currentXP={user.totalXp}
          />
        </Card>

        {/* Recent Achievements */}
        {recentAchievements.length > 0 && (
          <Card className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-400" />
                Recent Achievements
              </h2>
              <Link href="/profile">
                <Button variant="ghost" className="glass-button text-sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentAchievements.slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="glass rounded-lg p-4 card-hover">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="font-semibold text-white mb-1">{achievement.name}</h3>
                  <p className="text-xs text-white/60 mb-2">{achievement.description}</p>
                  <Badge className={`text-xs ${getRarityColor(achievement.rarity)}`}>
                    {achievement.rarity}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Domains */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-cyan-400" />
            CISSP Domains
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {domains.map((domain) => {
              const progressPercentage = domain.totalLessons > 0 
                ? (domain.completedLessons / domain.totalLessons) * 100 
                : 0;

              return (
                <Card key={domain.id} className="glass-card rounded-xl p-6 card-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="text-4xl p-3 rounded-lg glass-strong"
                        style={{ color: domain.color }}
                      >
                        {domain.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{domain.name}</h3>
                        <p className="text-sm text-white/60 line-clamp-2">{domain.description}</p>
                      </div>
                    </div>
                    {domain.isLocked && (
                      <Lock className="h-5 w-5 text-white/40" />
                    )}
                  </div>

                  {/* Progress */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/70">
                        {domain.completedLessons} of {domain.totalLessons} lessons
                      </span>
                      <span className="text-cyan-400 font-semibold">
                        {progressPercentage.toFixed(0)}%
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  {/* Action Button */}
                  <Link href={`/learn/${domain.slug}`}>
                    <Button 
                      className="w-full btn-cyber-primary"
                      disabled={domain.isLocked}
                    >
                      {domain.isLocked ? (
                        <>
                          <Lock className="h-4 w-4 mr-2" />
                          Locked
                        </>
                      ) : domain.completedLessons === 0 ? (
                        <>
                          <BookOpen className="h-4 w-4 mr-2" />
                          Start Learning
                        </>
                      ) : domain.completedLessons === domain.totalLessons ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Review
                        </>
                      ) : (
                        <>
                          <Zap className="h-4 w-4 mr-2" />
                          Continue
                        </>
                      )}
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/learn">
            <Card className="glass-card rounded-xl p-6 card-hover cursor-pointer group">
              <BookOpen className="h-8 w-8 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">Continue Learning</h3>
              <p className="text-sm text-white/60">Pick up where you left off</p>
            </Card>
          </Link>

          <Link href="/practice">
            <Card className="glass-card rounded-xl p-6 card-hover cursor-pointer group">
              <Target className="h-8 w-8 text-green-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">Practice Mode</h3>
              <p className="text-sm text-white/60">Test your knowledge</p>
            </Card>
          </Link>

          <Link href="/analytics">
            <Card className="glass-card rounded-xl p-6 card-hover cursor-pointer group">
              <TrendingUp className="h-8 w-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white mb-2">View Analytics</h3>
              <p className="text-sm text-white/60">Track your progress</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}

function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'common': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    case 'rare': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'epic': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'legendary': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
}
