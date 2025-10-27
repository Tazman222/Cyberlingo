# 🛡️ Cyberlingo - CISSP Certification Training Platform

## 📋 Repository Overview
**Purpose**: Duolingo-style learning platform for CISSP certification preparation  
**Tech Stack**: Next.js 14, TypeScript, PostgreSQL, Prisma, NextAuth, TailwindCSS  
**Created**: October 2025  
**Status**: Foundation Complete - Ready for Content Development

---

## 🎯 Project Vision
Cyberlingo applies proven learning principles (Active Recall, Spaced Repetition, Interleaving, Elaboration, Dual Coding, Retrieval Practice) to make CISSP certification preparation engaging and effective through gamification.

---

## 🤖 AI Avatars (5 Unique Mentors)

### 1. **Cyra Shield** - Blue Team Mentor
- **Domain**: Security Operations, Incident Response
- **Voice**: Calm, reassuring, methodical
- **Personality**: Protective mentor focused on defense strategies
- **Image**: `public/avatars/cyra-shield.png`

### 2. **Hex Raptor** - Red Team Tactician
- **Domain**: Offensive Security, Penetration Testing
- **Voice**: Sharp, energetic, challenging
- **Personality**: Bold strategist who questions assumptions
- **Image**: `public/avatars/hex-raptor.png`

### 3. **Byte Sage** - Risk & Governance Guru
- **Domain**: GRC, Risk Management, Compliance
- **Voice**: Wise, patient, business-focused
- **Personality**: Strategic advisor bridging security and business
- **Image**: `public/avatars/byte-sage.png`

### 4. **Packet Phantom** - Network Security Expert
- **Domain**: Network Security, Architecture
- **Voice**: Technical, precise, analytical
- **Personality**: Mysterious expert in network mysteries
- **Image**: `public/avatars/packet-phantom.png`

### 5. **Cipher Nova** - Cryptography & IAM Specialist
- **Domain**: Cryptography, Identity & Access Management
- **Voice**: Enigmatic, intellectual, precise
- **Personality**: Guardian of secrets and digital identities
- **Image**: `public/avatars/cipher-nova.png`

---

## 📁 Project Structure

```
cyberlingo/nextjs_space/
├── app/
│   ├── api/              # API routes (auth, signup)
│   ├── dashboard/        # User dashboard
│   ├── learn/            # Learning modules with domain-specific content
│   ├── practice/         # Practice exercises
│   ├── profile/          # User profile & settings
│   └── page.tsx          # Landing page
├── components/
│   ├── auth/             # Login/signup forms
│   ├── gamification/     # XP, levels, streaks
│   ├── ui/               # Shadcn UI components
│   └── navigation.tsx    # App navigation
├── lib/
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Database client
│   ├── gamification.ts   # XP & level calculations
│   ├── tts.ts            # Text-to-speech integration
│   ├── avatars.ts        # Avatar configuration
│   └── types.ts          # TypeScript types
├── prisma/
│   └── schema.prisma     # Database schema
├── scripts/
│   └── seed.ts           # Database seeding
└── public/
    └── avatars/          # Avatar images (5 mentors)
```

---

## 🗄️ Database Schema

### Core Models:
- **User**: Authentication, profile, XP, level, streak
- **Domain**: CISSP domains (8 total)
- **Lesson**: Learning content within domains
- **Exercise**: Practice questions (multiple choice, scenario-based)
- **UserProgress**: Lesson completion tracking
- **UserExerciseAttempt**: Exercise attempts with spaced repetition
- **Achievement**: Gamification badges/rewards
- **UserAchievement**: User's earned achievements

### Key Features:
- Spaced repetition tracking (nextReviewDate, intervalDays)
- Mastery levels (0-100 scale)
- Streak tracking with lastActive dates
- XP and leveling system

---

## 🎮 Gamification System

### XP Awards:
- Lesson completion: **50 XP**
- Exercise correct (first try): **20 XP**
- Daily streak milestone: **100 XP**
- Achievement unlock: **Variable XP**

### Leveling Formula:
```typescript
Level = floor(sqrt(totalXP / 100))
XP to next level = (currentLevel + 1)² × 100 - currentXP
```

### Streak System:
- Daily login tracking
- Milestone achievements (7, 30, 100 days)
- Visual streak calendar

---

## 🧠 Learning Principles Implementation

| Principle | Implementation |
|-----------|----------------|
| **Active Recall** | Exercise-based learning, no passive reading |
| **Spaced Repetition** | Algorithm-driven review scheduling |
| **Interleaving** | Mixed domain practice sessions |
| **Elaboration** | Scenario-based questions with explanations |
| **Dual Coding** | Text + visual aids (diagrams, avatars) |
| **Retrieval Practice** | Regular quizzes before introducing new content |
| **Gamification** | XP, levels, streaks, achievements |

---

## 🚀 Getting Started

### Prerequisites:
- Node.js 18+
- PostgreSQL database
- Yarn package manager

### Setup:
```bash
# Install dependencies
yarn install

# Setup environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL and NEXTAUTH_SECRET

# Initialize database
yarn prisma generate
yarn prisma db push

# Seed sample data
yarn prisma db seed

# Run development server
yarn dev
```

### Test Account:
- **Email**: test@cyberlingo.com
- **Password**: password123

---

## 🎨 Design System

### Color Palette:
- **Primary**: Blue/Cyan (trust, security)
- **Secondary**: Purple (innovation)
- **Accent**: Green (success/progress)
- **Dark Theme**: Default with high contrast

### Typography:
- **Font**: Inter (system-ui fallback)
- **Headings**: Bold, gradient effects
- **Body**: Regular weight, optimal readability

### Components:
- Shadcn UI (accessible, customizable)
- Framer Motion animations
- Responsive mobile-first design

---

## 📝 Content Status (Initial POC)

### Phase 1 - Foundation ✅
- [x] Authentication system
- [x] Database schema
- [x] 5 AI avatars created
- [x] Gamification system
- [x] Core UI components
- [x] Navigation & routing

### Phase 2 - Content Development 🚧
- [ ] Domain 1: Security & Risk Management (lessons, exercises)
- [ ] Domain 2: Asset Security (lessons, exercises)
- [ ] TTS integration for avatar voices
- [ ] Spaced repetition algorithm refinement
- [ ] Achievement system expansion

### Phase 3 - Advanced Features 🔮
- [ ] Payment integration (Stripe test mode)
- [ ] Progress analytics dashboard
- [ ] Social features (leaderboards, study groups)
- [ ] Mobile app (React Native)
- [ ] API for third-party integrations

---

## 🔐 Security Features

- NextAuth.js authentication
- Password hashing (bcrypt)
- SQL injection prevention (Prisma)
- Environment variable protection
- CSRF protection
- Secure session management

---

## 📊 CISSP Domains Covered

1. **Security and Risk Management** (Byte Sage)
2. **Asset Security** (Cyra Shield)
3. **Security Architecture and Engineering** (Packet Phantom)
4. **Communication and Network Security** (Packet Phantom)
5. **Identity and Access Management (IAM)** (Cipher Nova)
6. **Security Assessment and Testing** (Hex Raptor)
7. **Security Operations** (Cyra Shield)
8. **Software Development Security** (Hex Raptor)

---

## 🤝 Contributing

This is a proof-of-concept project. Future contributions welcome for:
- Content creation (lessons, exercises)
- Avatar voice generation
- UI/UX improvements
- Spaced repetition algorithm optimization
- Accessibility enhancements

---

## 📄 License

[Specify your license here]

---

## 📞 Contact

**Project Owner**: Tazman222  
**GitHub**: https://github.com/Tazman222/Cyberlingo

---

## 🎯 Next Steps

1. **Content Creation**: Build out Domain 1 & 2 with 5-10 lessons each
2. **TTS Integration**: Connect avatar voices to learning content
3. **Exercise Bank**: Create 50+ practice questions per domain
4. **Testing**: User testing with CISSP candidates
5. **Payment Setup**: Stripe integration (test mode)
6. **Deployment**: Production deployment strategy

---

**Built with ❤️ for the cybersecurity community**
