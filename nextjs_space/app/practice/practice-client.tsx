
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Zap, Clock, Trophy, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const practiceTypes = [
  {
    id: 'flashcards',
    title: 'Flashcards',
    description: 'Quick spaced repetition review of key concepts',
    icon: Target,
    color: 'from-purple-500 to-pink-500',
    difficulty: 'Easy',
    time: '5-10 min',
    available: true
  },
  {
    id: 'quick-quiz',
    title: 'Quick Quiz',
    description: '10 random questions across all domains',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
    difficulty: 'Medium',
    time: '5-8 min',
    available: true
  },
  {
    id: 'domain-quiz',
    title: 'Domain Quiz',
    description: 'Focused practice on a specific CISSP domain',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500',
    difficulty: 'Medium',
    time: '10-15 min',
    available: false
  },
  {
    id: 'mock-exam',
    title: 'Mock Exam',
    description: 'Full-length practice exam simulation',
    icon: Trophy,
    color: 'from-red-500 to-pink-500',
    difficulty: 'Hard',
    time: '3 hours',
    available: false
  }
];

export function PracticeClient() {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-4">Practice & Review</h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Reinforce your knowledge with interactive practice sessions and flashcard reviews.
        </p>
      </motion.div>

      {/* Practice Types Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {practiceTypes.map((type, index) => {
          const Icon = type.icon;
          return (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: type.available ? 1.02 : 1 }}
              className={`
                relative overflow-hidden rounded-lg border cursor-pointer
                ${type.available 
                  ? 'bg-slate-800/50 border-white/20 hover:border-cyan-400/50' 
                  : 'bg-slate-900/50 border-white/10 opacity-60'
                }
              `}
              onClick={() => type.available && setSelectedType(type.id)}
            >
              <Card className="border-none bg-transparent">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div 
                      className={`w-12 h-12 rounded-lg bg-gradient-to-r ${type.color} flex items-center justify-center mb-4`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    {!type.available && (
                      <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-white">{type.title}</CardTitle>
                  <CardDescription className="text-white/60">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center space-x-4">
                      <span className="text-white/60">
                        <Clock className="inline h-4 w-4 mr-1" />
                        {type.time}
                      </span>
                      <span className={`
                        px-2 py-1 rounded-full text-xs
                        ${type.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 
                          type.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 
                          'bg-red-500/20 text-red-400'}
                      `}>
                        {type.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full ${type.available 
                      ? `bg-gradient-to-r ${type.color} hover:opacity-90`
                      : 'bg-slate-700 text-white/40 cursor-not-allowed'
                    }`}
                    disabled={!type.available}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {type.available ? 'Start Practice' : 'Coming Soon'}
                  </Button>
                </CardContent>
              </Card>
              
              {/* Hover gradient overlay */}
              {type.available && (
                <div className={`absolute inset-0 bg-gradient-to-r ${type.color} opacity-0 hover:opacity-10 transition-opacity duration-300`} />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Study Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-slate-800/50 rounded-lg p-6 border border-white/10"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Practice Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">0</div>
            <div className="text-sm text-white/60">Flashcards Reviewed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">0</div>
            <div className="text-sm text-white/60">Quizzes Taken</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">0%</div>
            <div className="text-sm text-white/60">Average Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400 mb-1">0</div>
            <div className="text-sm text-white/60">Hours Practiced</div>
          </div>
        </div>
      </motion.div>

      {/* Quick Start Flashcards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center"
      >
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-6 border border-purple-400/30">
          <h3 className="text-xl font-semibold text-white mb-2">Ready to Practice?</h3>
          <p className="text-white/80 mb-4">Start with flashcards to review key concepts quickly</p>
          <Button 
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            onClick={() => setSelectedType('flashcards')}
          >
            <Target className="mr-2 h-4 w-4" />
            Start Flashcard Review
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
