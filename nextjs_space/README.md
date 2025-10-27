
# Cyberlingo - CISSP Certification Learning Platform

A Duolingo-style gamified learning platform for cybersecurity certifications, starting with CISSP. Built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## 🛡️ Features

### Learning System
- **8 CISSP Domains**: Complete coverage of all CISSP certification domains
- **Interactive Lessons**: Engaging, bite-sized lessons with AI mentor guidance
- **Practice Modes**: Flashcards, quizzes, and mock exams
- **Spaced Repetition**: Smart review system for optimal retention

### Gamification
- **XP System**: Earn experience points for completing activities
- **Level Progression**: Advance through security expertise levels
- **Streak Tracking**: Maintain daily study streaks
- **Achievement Badges**: Unlock achievements for milestones
- **Leaderboards**: Compete with other learners

### AI Mentors
- **Cyra Shield**: Blue Team Mentor specializing in defensive security
- **Hex Raptor**: Red Team Tactician focusing on attack vectors
- **Byte Sage**: Risk & Governance Guru for strategic security
- **Packet Phantom**: Network Security Expert for communication protocols
- **Cipher Nova**: Cryptography & IAM Specialist for identity systems

### Technology Stack
- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes, NextAuth.js authentication
- **Database**: PostgreSQL with Prisma ORM
- **UI Components**: Radix UI primitives, Framer Motion animations
- **TTS Integration**: Web Speech API for avatar voice interactions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and Yarn
- PostgreSQL database

### Installation

1. Clone and install dependencies:
```bash
git clone <repository>
cd cyberlingo/nextjs_space
yarn install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Configure your database URL and NextAuth secret in `.env`

3. Set up the database:
```bash
npx prisma generate
npx prisma db push
yarn prisma db seed
```

4. Start the development server:
```bash
yarn dev
```

Visit `http://localhost:3000` to access the application.

### Default Test Account
- **Email**: john@doe.com
- **Password**: johndoe123

## 📊 Database Schema

### Core Models
- **Users**: Authentication, progress tracking, gamification stats
- **Domains**: CISSP certification domains
- **Lessons**: Interactive learning content
- **Questions**: Practice questions and assessments
- **Flashcards**: Spaced repetition review cards
- **Avatars**: AI mentor configurations
- **Achievements**: Gamification badges and rewards

### Gamification Models
- **UserProgress**: Lesson completion tracking
- **SrsCards**: Spaced repetition scheduling
- **UserStats**: Performance analytics
- **StudySessions**: Learning session tracking
- **Leaderboards**: Social competition features

## 🎯 Learning Domains

1. **Security and Risk Management** (Available)
   - Governance and compliance
   - Risk assessment frameworks
   - Business continuity planning

2. **Asset Security** (Coming Soon)
   - Information classification
   - Data handling procedures
   - Asset lifecycle management

3. **Security Architecture and Engineering** (Coming Soon)
   - Secure design principles
   - Security models and frameworks
   - Threat modeling

4. **Communication and Network Security** (Coming Soon)
   - Network protocols and security
   - Secure communications
   - Network attacks and defenses

5. **Identity and Access Management** (Coming Soon)
   - Authentication and authorization
   - Identity lifecycle management
   - Access control models

6. **Security Assessment and Testing** (Coming Soon)
   - Vulnerability assessments
   - Penetration testing
   - Security auditing

7. **Security Operations** (Coming Soon)
   - Incident response
   - Security monitoring
   - Digital forensics

8. **Software Development Security** (Coming Soon)
   - Secure SDLC
   - Code review and testing
   - Application security

## 🎨 UI/UX Design

### Theme
- **Dark cybersecurity aesthetic** with green-to-blue gradients
- **Neon accents** and glowing effects for engagement
- **Mobile-first responsive design**
- **Smooth animations** with Framer Motion

### Navigation
- **Sticky header** with user profile and progress
- **Main sections**: Dashboard, Learn, Practice, Profile
- **Quick actions** for common tasks

### Accessibility
- **Screen reader support**
- **Keyboard navigation**
- **High contrast colors**
- **Focus indicators**

## 🔧 API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/auth/signin` - User login (NextAuth)
- `POST /api/auth/signout` - User logout (NextAuth)

### User Data
- `GET /api/user/stats` - User progress and statistics
- `PUT /api/user/progress` - Update lesson progress
- `POST /api/user/achievements` - Award achievements

### Content
- `GET /api/domains` - Available learning domains
- `GET /api/lessons/[domainId]` - Domain lessons
- `GET /api/questions/[lessonId]` - Practice questions
- `GET /api/flashcards` - Spaced repetition cards

## 🎮 Gamification System

### XP Calculation
- **Lesson completion**: 50 XP (base)
- **Correct answers**: 10 XP per question
- **Daily streaks**: 25 XP bonus
- **Difficulty multipliers**: Easy (1x), Medium (1.2x), Hard (1.5x)
- **Accuracy bonuses**: 80%+ (1.2x), 90%+ (1.5x)

### Level Progression
- Formula: `level = 1 + sqrt(xp / 50)`
- Each level requires exponentially more XP
- Level titles: Novice → Guardian → Expert → Master → Legend

### Achievement Types
- **Streak achievements**: 3, 7, 14, 30, 100 days
- **Lesson milestones**: 1, 10, 50, 100 lessons
- **Accuracy targets**: 80%, 90%, 95% accuracy
- **Domain completion**: Master individual domains
- **Special achievements**: Night owl, early bird, weekend warrior

## 🔮 Roadmap

### Phase 1: Foundation (Current)
- ✅ Authentication and user management
- ✅ Database schema and seeding
- ✅ Core UI components and navigation
- ✅ Gamification system
- ✅ AI avatar integration
- ✅ Domain 1 content structure

### Phase 2: Content & Practice (Next)
- 📝 Complete Domain 1 lessons and questions
- 🎯 Interactive flashcard system
- 🧠 Quiz and practice modes
- 📊 Progress analytics dashboard
- 🎤 Enhanced TTS integration

### Phase 3: Advanced Features
- 🤖 AI-generated practice questions
- 👥 Social features and leaderboards
- 📱 Mobile app development
- 💳 Subscription and payment integration
- 🔍 Content scanning and upload

### Phase 4: Expansion
- 🎓 Additional certifications (Security+, CISM, CEH)
- 🌍 Multi-language support
- 🏢 Enterprise features
- 📈 Advanced analytics and reporting

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines for details on how to submit pull requests, report issues, and suggest improvements.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- CISSP certification materials from (ISC)²
- Avatar character designs and personalities
- Open source community for tools and libraries
- Cybersecurity education community for feedback

---

**Ready to master cybersecurity?** Start your journey with Cyberlingo today! 🛡️
