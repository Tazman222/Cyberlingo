
'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, BookOpen, ChevronRight, Star, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { CISSP_DOMAINS } from '@/lib/avatars';
import { HelpTooltip } from '@/components/help-tooltip';
import { CyberMascot } from '@/components/cyber-mascot';
import Link from 'next/link';

export function LearnClient() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-4">Learn CISSP</h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Master all eight CISSP domains through interactive lessons and expert guidance from our AI mentors.
        </p>
      </motion.div>

      {/* Cyber Mascot Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <CyberMascot 
          message="Let's start learning! Choose a domain below and I'll introduce you to your specialized mentor. 📚"
          variant="default"
        />
      </motion.div>

      {/* Learning Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className="glass-card border-cyan-400/20 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 p-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                Learning Path Tips
                <HelpTooltip content="Each domain has a specialized AI mentor who will guide you through the content with personalized encouragement and feedback." />
              </h3>
              <p className="text-white/70 text-sm">
                Click on any active domain below to start learning. Each domain features a dedicated AI mentor who specializes in that area. 
                Complete lessons in order for the best learning experience, and take your time - mastery is more important than speed!
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Domains Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {CISSP_DOMAINS.map((domain, index) => (
          <motion.div
            key={domain.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`
              relative overflow-hidden rounded-lg border
              ${domain.isActive 
                ? 'bg-slate-800/50 border-white/20 hover:border-cyan-400/50 cursor-pointer' 
                : 'bg-slate-900/50 border-white/10 opacity-60'
              }
            `}
          >
            {/* Domain Card Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${domain.color}20` }}
                  >
                    <Shield className="h-6 w-6" style={{ color: domain.color }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{domain.name}</h3>
                    <p className="text-sm text-white/60">Domain {domain.order}</p>
                  </div>
                </div>
                
                {domain.isActive ? (
                  <ChevronRight className="h-5 w-5 text-white/40" />
                ) : (
                  <Lock className="h-5 w-5 text-white/30" />
                )}
              </div>

              <p className="text-white/70 text-sm mb-4 line-clamp-2">
                {domain.description}
              </p>

              {domain.isActive ? (
                <div className="space-y-3">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white/60">Progress</span>
                      <span className="text-white/60">0 / 12 lessons</span>
                    </div>
                    <Progress value={0} className="h-2" />
                  </div>

                  {/* Action Button */}
                  <Link href={`/learn/${domain.id}`}>
                    <Button 
                      className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Start Learning
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Coming Soon Badge */}
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-yellow-400 font-medium">Coming Soon</span>
                  </div>
                  
                  <Button 
                    disabled 
                    className="w-full bg-slate-700 text-white/40 cursor-not-allowed"
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    Locked
                  </Button>
                </div>
              )}
            </div>

            {/* Hover Effect */}
            {domain.isActive && (
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Study Path Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Your Study Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-1">0</div>
            <div className="text-sm text-white/60">Lessons Completed</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400 mb-1">0%</div>
            <div className="text-sm text-white/60">Overall Progress</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400 mb-1">~6 months</div>
            <div className="text-sm text-white/60">Estimated Time</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
