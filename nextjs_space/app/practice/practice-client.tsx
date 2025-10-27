'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { HelpTooltip } from '@/components/help-tooltip';
import { CyberMascot } from '@/components/cyber-mascot';
import {
  BookOpen,
  Target,
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  Zap,
  RotateCcw,
  Lightbulb,
  Info
} from 'lucide-react';

interface PracticeClientProps {
  domains: Array<{
    id: string;
    name: string;
    slug: string;
    icon: string;
    color: string;
    questionCount: number;
  }>;
}

export function PracticeClient({ domains }: PracticeClientProps) {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-cyber-gradient flex items-center gap-3">
            <Target className="h-10 w-10" />
            Practice Mode
          </h1>
          <p className="text-white/70">Test your knowledge with practice questions</p>
        </div>

        {!isStarted ? (
          <>
            {/* Cyber Mascot Welcome */}
            <CyberMascot 
              message="Practice makes perfect! Let's test your knowledge and earn some XP. You've got this! 💪"
              variant="default"
            />

            {/* Practice Tips */}
            <Card className="glass-card border-cyan-400/20 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 p-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                    Practice Mode Guide
                    <HelpTooltip content="Practice questions help reinforce what you've learned in lessons. Answer questions to earn XP and track your progress!" />
                  </h3>
                  <ul className="text-white/70 text-sm space-y-1">
                    <li>• Select a domain to practice specific topics</li>
                    <li>• Questions include multiple choice, scenario-based, and technical problems</li>
                    <li>• Earn XP for correct answers and learn from detailed explanations</li>
                    <li>• Review incorrect answers to strengthen weak areas</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="glass-card rounded-xl p-6 card-hover">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-cyan-500/20 border border-cyan-500/30">
                    <BookOpen className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {domains.reduce((acc, d) => acc + d.questionCount, 0)}
                    </div>
                    <div className="text-sm text-white/60">Total Questions</div>
                  </div>
                </div>
              </Card>

              <Card className="glass-card rounded-xl p-6 card-hover">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-green-500/20 border border-green-500/30">
                    <Target className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">Mixed</div>
                    <div className="text-sm text-white/60">Difficulty Levels</div>
                  </div>
                </div>
              </Card>

              <Card className="glass-card rounded-xl p-6 card-hover">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-purple-500/20 border border-purple-500/30">
                    <Trophy className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">XP</div>
                    <div className="text-sm text-white/60">Earn Rewards</div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Domain Selection */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Select Domain</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {domains.map((domain) => (
                  <Card
                    key={domain.id}
                    className={`glass-card rounded-xl p-6 cursor-pointer card-hover transition-all ${
                      selectedDomain === domain.slug ? 'ring-2 ring-cyan-400' : ''
                    }`}
                    onClick={() => setSelectedDomain(domain.slug)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className="text-4xl p-3 rounded-lg glass-strong"
                          style={{ color: domain.color }}
                        >
                          {domain.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{domain.name}</h3>
                          <p className="text-sm text-white/60">
                            {domain.questionCount} questions available
                          </p>
                        </div>
                      </div>
                      {selectedDomain === domain.slug && (
                        <CheckCircle2 className="h-6 w-6 text-cyan-400" />
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Start Button */}
            <Button
              onClick={() => selectedDomain && setIsStarted(true)}
              disabled={!selectedDomain}
              className="w-full btn-cyber-primary text-lg py-6"
            >
              <Zap className="h-5 w-5 mr-2" />
              Start Practice Session
            </Button>
          </>
        ) : (
          <Card className="glass-card rounded-xl p-8 text-center">
            <Lightbulb className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">Practice Mode Coming Soon!</h2>
            <p className="text-white/70 mb-6">
              We're building an interactive practice session with randomized questions,
              instant feedback, and detailed explanations.
            </p>
            <Button onClick={() => setIsStarted(false)} className="btn-cyber-primary">
              <RotateCcw className="h-4 w-4 mr-2" />
              Back to Selection
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
