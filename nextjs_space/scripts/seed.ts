
import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  try {
    // Create test user with admin privileges
    const testUserPassword = await hash('johndoe123', 12);
    const testUser = await prisma.user.upsert({
      where: { email: 'john@doe.com' },
      update: {},
      create: {
        email: 'john@doe.com',
        passwordHash: testUserPassword,
        username: 'johndoe',
        displayName: 'John Doe',
        xp: 500,
        level: 3,
        currentStreak: 5,
        longestStreak: 12,
        lastLogin: new Date(),
        stats: {
          create: {
            totalXp: 500,
            questionsAnswered: 45,
            questionsCorrect: 38,
            accuracyRate: 0.844,
            totalStudyTime: 1800, // 30 hours in minutes
            lessonsCompleted: 2
          }
        }
      }
    });

    console.log('✅ Test user created:', testUser.email);

    // Seed CISSP Domains
    const domains = [
      {
        name: 'Security and Risk Management',
        description: 'Governance, risk management, compliance, and business continuity',
        order: 1,
        icon: 'shield-check',
        color: '#00D9FF',
        isActive: true
      },
      {
        name: 'Asset Security',
        description: 'Information and asset classification, handling, and retention',
        order: 2,
        icon: 'database',
        color: '#00B4D8',
        isActive: false
      },
      {
        name: 'Security Architecture and Engineering',
        description: 'Secure design principles, security models, and architecture',
        order: 3,
        icon: 'building',
        color: '#0077B6',
        isActive: false
      },
      {
        name: 'Communication and Network Security',
        description: 'Network protocols, secure network architecture, and attacks',
        order: 4,
        icon: 'network',
        color: '#023E8A',
        isActive: false
      },
      {
        name: 'Identity and Access Management',
        description: 'Identity management, authentication, authorization, and accountability',
        order: 5,
        icon: 'user-check',
        color: '#03045E',
        isActive: false
      },
      {
        name: 'Security Assessment and Testing',
        description: 'Security testing, assessments, and security audits',
        order: 6,
        icon: 'search',
        color: '#370617',
        isActive: false
      },
      {
        name: 'Security Operations',
        description: 'Incident response, logging, monitoring, and forensics',
        order: 7,
        icon: 'activity',
        color: '#6A040F',
        isActive: false
      },
      {
        name: 'Software Development Security',
        description: 'Secure software development lifecycle and security controls',
        order: 8,
        icon: 'code',
        color: '#9D0208',
        isActive: false
      }
    ];

    for (const domainData of domains) {
      const existingDomain = await prisma.domain.findFirst({
        where: { name: domainData.name }
      });
      
      if (existingDomain) {
        const domain = await prisma.domain.update({
          where: { id: existingDomain.id },
          data: domainData
        });
        console.log(`✅ Domain updated: ${domain.name}`);
      } else {
        const domain = await prisma.domain.create({
          data: domainData
        });
        console.log(`✅ Domain created: ${domain.name}`);
      }
    }

    // Seed Cyberlingo Avatars
    const avatars = [
      {
        name: 'cyra-shield',
        displayName: 'Cyra Shield',
        role: 'Blue Team Mentor',
        specialization: 'Security Operations & Asset Security',
        description: 'A warm and encouraging mentor who specializes in defensive cybersecurity strategies and asset protection.',
        imageUrl: 'https://cdn.abacus.ai/images/947e7a0d-cf41-4b09-845d-2833a0dceeb9.jpg',
        voiceSettings: { pitch: 1.2, rate: 0.9, voice: 'female' },
        personality: {
          catchphrases: [
            "Defense is the best offense!",
            "Your security posture is strengthening!",
            "Together we build unbreakable shields!"
          ],
          encouragements: [
            "Great job! Your defenses are getting stronger!",
            "Excellent work on that security concept!",
            "You're building solid cybersecurity foundations!"
          ],
          corrections: [
            "Not quite right, but let's learn from this together.",
            "Close! Let me help you understand this better.",
            "Every mistake is a learning opportunity in cybersecurity."
          ]
        },
        domains: ['security-operations', 'asset-security'],
        isActive: true
      },
      {
        name: 'hex-raptor',
        displayName: 'Hex Raptor',
        role: 'Red Team Tactician',
        specialization: 'Security Architecture & Engineering',
        description: 'A confident and sharp strategist who thinks like an attacker to teach better defense.',
        imageUrl: 'https://cdn.abacus.ai/images/5e6fbbec-b63f-4cf7-8e36-5ee89ce0c718.jpg',
        voiceSettings: { pitch: 0.8, rate: 1.1, voice: 'male' },
        personality: {
          catchphrases: [
            "Think like the adversary!",
            "Every system has a weakness!",
            "Hunt or be hunted!"
          ],
          encouragements: [
            "Nice attack vector analysis!",
            "You're thinking like a penetration tester now!",
            "Sharp thinking on that vulnerability assessment!"
          ],
          corrections: [
            "Think like an attacker - what would they try next?",
            "Good attempt, but attackers are more creative than that.",
            "Let's approach this from a threat actor's perspective."
          ]
        },
        domains: ['security-architecture', 'security-engineering'],
        isActive: true
      },
      {
        name: 'byte-sage',
        displayName: 'Byte Sage',
        role: 'Risk & Governance Guru',
        specialization: 'Security & Risk Management',
        description: 'A thoughtful and wise advisor who understands the strategic aspects of cybersecurity governance.',
        imageUrl: 'https://cdn.abacus.ai/images/77215a23-eb95-4e67-9af4-66ae4a833126.jpg',
        voiceSettings: { pitch: 0.9, rate: 0.8, voice: 'male' },
        personality: {
          catchphrases: [
            "Wisdom guides security decisions!",
            "Risk without knowledge is reckless!",
            "Governance is the foundation of security!"
          ],
          encouragements: [
            "Wise decision on that risk assessment!",
            "Your governance understanding is developing well!",
            "Excellent policy interpretation!"
          ],
          corrections: [
            "Consider the broader organizational impact here.",
            "Think about the risk management framework.",
            "Let's examine the compliance implications together."
          ]
        },
        domains: ['security-risk-management'],
        isActive: true
      },
      {
        name: 'packet-phantom',
        displayName: 'Packet Phantom',
        role: 'Network Security Expert',
        specialization: 'Communication & Network Security',
        description: 'An analytical and precise expert who understands the intricate world of network communications.',
        imageUrl: 'https://cdn.abacus.ai/images/9aa4eecc-c55f-4f02-856c-50d041b7f8b2.jpg',
        voiceSettings: { pitch: 1.0, rate: 1.0, voice: 'neutral' },
        personality: {
          catchphrases: [
            "Every packet tells a story!",
            "Networks never lie, only hide!",
            "Protocol precision prevents problems!"
          ],
          encouragements: [
            "Precise network analysis!",
            "Your protocol understanding is solid!",
            "Network security concepts mastered!"
          ],
          corrections: [
            "Analyze the network flow more carefully.",
            "Consider the OSI layer implications.",
            "Think about the packet inspection process."
          ]
        },
        domains: ['communication-network-security'],
        isActive: true
      },
      {
        name: 'cipher-nova',
        displayName: 'Cipher Nova',
        role: 'Cryptography & IAM Specialist',
        specialization: 'Identity & Access Management, Cryptography',
        description: 'A mysterious and intelligent expert who unlocks the secrets of cryptography and identity systems.',
        imageUrl: 'https://cdn.abacus.ai/images/050eee98-69bb-4d9e-8261-f86a5b61fa1c.jpg',
        voiceSettings: { pitch: 1.3, rate: 0.95, voice: 'female' },
        personality: {
          catchphrases: [
            "Cryptography is the art of secrets!",
            "Identity is the key to everything!",
            "Encryption hides, but knowledge reveals!"
          ],
          encouragements: [
            "Brilliant cryptographic reasoning!",
            "Your identity management logic is sound!",
            "Mysterious and correct - perfect!"
          ],
          corrections: [
            "The cryptographic puzzle has more layers...",
            "Identity verification requires deeper thought.",
            "Unlock the secrets step by step."
          ]
        },
        domains: ['identity-access-management', 'cryptography'],
        isActive: true
      }
    ];

    for (const avatarData of avatars) {
      const existingAvatar = await prisma.avatar.findFirst({
        where: { name: avatarData.name }
      });
      
      if (existingAvatar) {
        const avatar = await prisma.avatar.update({
          where: { id: existingAvatar.id },
          data: avatarData
        });
        console.log(`✅ Avatar updated: ${avatar.displayName}`);
      } else {
        const avatar = await prisma.avatar.create({
          data: avatarData
        });
        console.log(`✅ Avatar created: ${avatar.displayName}`);
      }
    }

    // Create sample lessons for Domain 1 (Security and Risk Management)
    const securityRiskDomain = await prisma.domain.findFirst({
      where: { name: 'Security and Risk Management' }
    });

    if (securityRiskDomain) {
      const sampleLessons = [
        {
          title: 'Introduction to Security Governance',
          description: 'Learn the fundamentals of security governance and its role in organizational risk management.',
          content: 'This lesson covers the basic principles of security governance...',
          order: 1,
          estimatedMinutes: 15,
          difficulty: 'beginner'
        },
        {
          title: 'Risk Assessment Frameworks',
          description: 'Understand different risk assessment methodologies and when to apply them.',
          content: 'Risk assessment is a critical component of security management...',
          order: 2,
          estimatedMinutes: 20,
          difficulty: 'intermediate'
        },
        {
          title: 'Compliance and Regulatory Requirements',
          description: 'Explore key compliance frameworks and regulatory requirements for security.',
          content: 'Organizations must comply with various regulations...',
          order: 3,
          estimatedMinutes: 25,
          difficulty: 'intermediate'
        }
      ];

      for (const lessonData of sampleLessons) {
        const existingLesson = await prisma.lesson.findFirst({
          where: {
            domainId: securityRiskDomain.id,
            title: lessonData.title
          }
        });
        
        if (existingLesson) {
          const lesson = await prisma.lesson.update({
            where: { id: existingLesson.id },
            data: lessonData
          });
          console.log(`✅ Lesson updated: ${lesson.title}`);
        } else {
          const lesson = await prisma.lesson.create({
            data: {
              ...lessonData,
              domainId: securityRiskDomain.id
            }
          });
          console.log(`✅ Lesson created: ${lesson.title}`);
        }
      }
    }

    console.log('🎉 Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
