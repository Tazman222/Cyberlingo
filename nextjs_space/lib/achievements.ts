
/**
 * Achievement System for Gamification
 */

export interface AchievementDefinition {
  id: string;
  badgeType: string;
  title: string;
  description: string;
  iconUrl?: string;
  xpReward: number;
  condition: (stats: UserStats) => boolean;
}

export interface UserStats {
  userId: string;
  totalXp: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyRate: number;
  totalStudyTime: number; // in seconds
  lessonsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  domainsCompleted: number;
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // First Steps
  {
    id: 'first_lesson',
    badgeType: 'first_lesson',
    title: 'First Steps',
    description: 'Complete your first lesson',
    xpReward: 50,
    condition: (stats) => stats.lessonsCompleted >= 1,
  },
  {
    id: 'first_10_questions',
    badgeType: 'question_novice',
    title: 'Question Novice',
    description: 'Answer 10 questions correctly',
    xpReward: 75,
    condition: (stats) => stats.questionsCorrect >= 10,
  },

  // Streak Achievements
  {
    id: 'streak_3',
    badgeType: 'streak_3',
    title: '3-Day Streak',
    description: 'Study for 3 consecutive days',
    xpReward: 100,
    condition: (stats) => stats.currentStreak >= 3,
  },
  {
    id: 'streak_7',
    badgeType: 'streak_7',
    title: 'Week Warrior',
    description: 'Study for 7 consecutive days',
    xpReward: 200,
    condition: (stats) => stats.currentStreak >= 7,
  },
  {
    id: 'streak_30',
    badgeType: 'streak_30',
    title: 'Monthly Master',
    description: 'Study for 30 consecutive days',
    xpReward: 500,
    condition: (stats) => stats.currentStreak >= 30,
  },
  {
    id: 'streak_100',
    badgeType: 'streak_100',
    title: 'Century Scholar',
    description: 'Study for 100 consecutive days',
    xpReward: 1500,
    condition: (stats) => stats.currentStreak >= 100,
  },

  // Lesson Completion
  {
    id: 'lessons_5',
    badgeType: 'lesson_achiever',
    title: 'Lesson Achiever',
    description: 'Complete 5 lessons',
    xpReward: 150,
    condition: (stats) => stats.lessonsCompleted >= 5,
  },
  {
    id: 'lessons_10',
    badgeType: 'knowledge_seeker',
    title: 'Knowledge Seeker',
    description: 'Complete 10 lessons',
    xpReward: 300,
    condition: (stats) => stats.lessonsCompleted >= 10,
  },

  // Question Mastery
  {
    id: 'questions_50',
    badgeType: 'question_adept',
    title: 'Question Adept',
    description: 'Answer 50 questions correctly',
    xpReward: 200,
    condition: (stats) => stats.questionsCorrect >= 50,
  },
  {
    id: 'questions_100',
    badgeType: 'question_expert',
    title: 'Question Expert',
    description: 'Answer 100 questions correctly',
    xpReward: 400,
    condition: (stats) => stats.questionsCorrect >= 100,
  },
  {
    id: 'questions_500',
    badgeType: 'question_master',
    title: 'Question Master',
    description: 'Answer 500 questions correctly',
    xpReward: 1000,
    condition: (stats) => stats.questionsCorrect >= 500,
  },

  // Accuracy Achievements
  {
    id: 'accuracy_80',
    badgeType: 'accuracy_pro',
    title: 'Accuracy Pro',
    description: 'Maintain 80% accuracy over 50 questions',
    xpReward: 250,
    condition: (stats) =>
      stats.questionsAnswered >= 50 && stats.accuracyRate >= 0.8,
  },
  {
    id: 'accuracy_90',
    badgeType: 'precision_expert',
    title: 'Precision Expert',
    description: 'Maintain 90% accuracy over 100 questions',
    xpReward: 500,
    condition: (stats) =>
      stats.questionsAnswered >= 100 && stats.accuracyRate >= 0.9,
  },

  // Domain Completion
  {
    id: 'domain_1_complete',
    badgeType: 'domain_master_1',
    title: 'Risk Management Master',
    description: 'Complete all lessons in Domain 1',
    xpReward: 500,
    condition: (stats) => stats.domainsCompleted >= 1,
  },
  {
    id: 'domain_2_complete',
    badgeType: 'domain_master_2',
    title: 'Asset Security Champion',
    description: 'Complete all lessons in Domain 2',
    xpReward: 500,
    condition: (stats) => stats.domainsCompleted >= 2,
  },

  // Study Time
  {
    id: 'study_time_10h',
    badgeType: 'dedicated_learner',
    title: 'Dedicated Learner',
    description: 'Study for a total of 10 hours',
    xpReward: 300,
    condition: (stats) => stats.totalStudyTime >= 36000, // 10 hours in seconds
  },
  {
    id: 'study_time_50h',
    badgeType: 'committed_scholar',
    title: 'Committed Scholar',
    description: 'Study for a total of 50 hours',
    xpReward: 800,
    condition: (stats) => stats.totalStudyTime >= 180000, // 50 hours in seconds
  },
];

/**
 * Check which new achievements a user has earned
 */
export function checkNewAchievements(
  stats: UserStats,
  currentAchievements: string[]
): AchievementDefinition[] {
  const newAchievements: AchievementDefinition[] = [];

  for (const achievement of ACHIEVEMENT_DEFINITIONS) {
    // Skip if already earned
    if (currentAchievements.includes(achievement.badgeType)) {
      continue;
    }

    // Check if condition is met
    if (achievement.condition(stats)) {
      newAchievements.push(achievement);
    }
  }

  return newAchievements;
}

/**
 * Get all achievements for display
 */
export function getAllAchievements(): AchievementDefinition[] {
  return ACHIEVEMENT_DEFINITIONS;
}
