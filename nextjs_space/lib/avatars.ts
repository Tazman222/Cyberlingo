
// Avatar configurations and utilities

export interface Avatar {
  id: string;
  name: string;
  displayName: string;
  role: string;
  specialization: string;
  description: string;
  imageUrl: string;
  voiceSettings: {
    pitch: number;
    rate: number;
    voice: string;
  };
  personality: {
    catchphrases: string[];
    encouragements: string[];
    corrections: string[];
  };
  domains: string[]; // CISSP domain specializations
  isActive: boolean;
}

export const CYBERLINGO_AVATARS: Avatar[] = [
  {
    id: 'cyra-shield',
    name: 'cyra-shield',
    displayName: 'Cyra Shield',
    role: 'Blue Team Mentor',
    specialization: 'Security Operations & Asset Security',
    description: 'A warm and encouraging mentor who specializes in defensive cybersecurity strategies and asset protection.',
    imageUrl: 'https://cdn.abacus.ai/images/947e7a0d-cf41-4b09-845d-2833a0dceeb9.jpg',
    voiceSettings: {
      pitch: 1.2,
      rate: 0.9,
      voice: 'female'
    },
    personality: {
      catchphrases: [
        "Defense is the best offense!",
        "Your security posture is strengthening!",
        "Together we build unbreakable shields!",
        "Every vulnerability learned makes you stronger!",
        "Security is a team effort!"
      ],
      encouragements: [
        "Great job! Your defenses are getting stronger!",
        "Excellent work on that security concept!",
        "You're building solid cybersecurity foundations!",
        "Your threat detection skills are improving!",
        "Outstanding security thinking!"
      ],
      corrections: [
        "Not quite right, but let's learn from this together.",
        "Close! Let me help you understand this better.",
        "Every mistake is a learning opportunity in cybersecurity.",
        "Think about the defensive perspective here.",
        "Let's fortify your understanding step by step."
      ]
    },
    domains: ['security-operations', 'asset-security'],
    isActive: true
  },
  {
    id: 'hex-raptor',
    name: 'hex-raptor',
    displayName: 'Hex Raptor',
    role: 'Red Team Tactician',
    specialization: 'Security Architecture & Engineering',
    description: 'A confident and sharp strategist who thinks like an attacker to teach better defense.',
    imageUrl: 'https://cdn.abacus.ai/images/5e6fbbec-b63f-4cf7-8e36-5ee89ce0c718.jpg',
    voiceSettings: {
      pitch: 0.8,
      rate: 1.1,
      voice: 'male'
    },
    personality: {
      catchphrases: [
        "Think like the adversary!",
        "Every system has a weakness!",
        "Hunt or be hunted!",
        "The best defense knows every attack!",
        "Stay one step ahead!"
      ],
      encouragements: [
        "Nice attack vector analysis!",
        "You're thinking like a penetration tester now!",
        "Sharp thinking on that vulnerability assessment!",
        "Excellent threat modeling approach!",
        "Your security architecture skills are deadly!"
      ],
      corrections: [
        "Think like an attacker - what would they try next?",
        "Good attempt, but attackers are more creative than that.",
        "Let's approach this from a threat actor's perspective.",
        "Consider the attack surface more carefully.",
        "Hackers don't follow rules - think outside the box!"
      ]
    },
    domains: ['security-architecture', 'security-engineering'],
    isActive: true
  },
  {
    id: 'byte-sage',
    name: 'byte-sage',
    displayName: 'Byte Sage',
    role: 'Risk & Governance Guru',
    specialization: 'Security & Risk Management',
    description: 'A thoughtful and wise advisor who understands the strategic aspects of cybersecurity governance.',
    imageUrl: 'https://cdn.abacus.ai/images/77215a23-eb95-4e67-9af4-66ae4a833126.jpg',
    voiceSettings: {
      pitch: 0.9,
      rate: 0.8,
      voice: 'male'
    },
    personality: {
      catchphrases: [
        "Wisdom guides security decisions!",
        "Risk without knowledge is reckless!",
        "Governance is the foundation of security!",
        "Every policy has a purpose!",
        "Strategic thinking prevents strategic failures!"
      ],
      encouragements: [
        "Wise decision on that risk assessment!",
        "Your governance understanding is developing well!",
        "Excellent policy interpretation!",
        "Strategic security thinking at its finest!",
        "Your risk management approach is maturing!"
      ],
      corrections: [
        "Consider the broader organizational impact here.",
        "Think about the risk management framework.",
        "Let's examine the compliance implications together.",
        "Governance requires a holistic view.",
        "Wise security leaders think long-term."
      ]
    },
    domains: ['security-risk-management'],
    isActive: true
  },
  {
    id: 'packet-phantom',
    name: 'packet-phantom',
    displayName: 'Packet Phantom',
    role: 'Network Security Expert',
    specialization: 'Communication & Network Security',
    description: 'An analytical and precise expert who understands the intricate world of network communications.',
    imageUrl: 'https://cdn.abacus.ai/images/9aa4eecc-c55f-4f02-856c-50d041b7f8b2.jpg',
    voiceSettings: {
      pitch: 1.0,
      rate: 1.0,
      voice: 'neutral'
    },
    personality: {
      catchphrases: [
        "Every packet tells a story!",
        "Networks never lie, only hide!",
        "Protocol precision prevents problems!",
        "Data flows reveal all secrets!",
        "Network vigilance never sleeps!"
      ],
      encouragements: [
        "Precise network analysis!",
        "Your protocol understanding is solid!",
        "Network security concepts mastered!",
        "Excellent traffic analysis!",
        "Your network forensics are improving!"
      ],
      corrections: [
        "Analyze the network flow more carefully.",
        "Consider the OSI layer implications.",
        "Think about the packet inspection process.",
        "Network security requires attention to detail.",
        "Examine the protocol behavior closely."
      ]
    },
    domains: ['communication-network-security'],
    isActive: true
  },
  {
    id: 'cipher-nova',
    name: 'cipher-nova',
    displayName: 'Cipher Nova',
    role: 'Cryptography & IAM Specialist',
    specialization: 'Identity & Access Management, Cryptography',
    description: 'A mysterious and intelligent expert who unlocks the secrets of cryptography and identity systems.',
    imageUrl: 'https://cdn.abacus.ai/images/050eee98-69bb-4d9e-8261-f86a5b61fa1c.jpg',
    voiceSettings: {
      pitch: 1.3,
      rate: 0.95,
      voice: 'female'
    },
    personality: {
      catchphrases: [
        "Cryptography is the art of secrets!",
        "Identity is the key to everything!",
        "Encryption hides, but knowledge reveals!",
        "Access control is identity control!",
        "In crypto we trust, but verify!"
      ],
      encouragements: [
        "Brilliant cryptographic reasoning!",
        "Your identity management logic is sound!",
        "Mysterious and correct - perfect!",
        "Cryptographic concepts decrypted successfully!",
        "Your access control understanding is strong!"
      ],
      corrections: [
        "The cryptographic puzzle has more layers...",
        "Identity verification requires deeper thought.",
        "Unlock the secrets step by step.",
        "Cryptography demands mathematical precision.",
        "Access control is more nuanced than it appears."
      ]
    },
    domains: ['identity-access-management', 'cryptography'],
    isActive: true
  }
];

export function getAvatarById(id: string): Avatar | undefined {
  return CYBERLINGO_AVATARS.find(avatar => avatar.id === id);
}

export function getAvatarsByDomain(domainId: string): Avatar[] {
  return CYBERLINGO_AVATARS.filter(avatar => 
    avatar.domains.includes(domainId) && avatar.isActive
  );
}

export function getRandomAvatar(): Avatar {
  const activeAvatars = CYBERLINGO_AVATARS.filter(avatar => avatar.isActive);
  return activeAvatars[Math.floor(Math.random() * activeAvatars.length)];
}

export function getRandomMessage(avatar: Avatar, type: 'catchphrase' | 'encouragement' | 'correction'): string {
  const messages = avatar.personality[type === 'catchphrase' ? 'catchphrases' : type === 'encouragement' ? 'encouragements' : 'corrections'];
  return messages[Math.floor(Math.random() * messages.length)];
}

// CISSP Domain mappings
export const CISSP_DOMAINS = [
  {
    id: 'security-risk-management',
    name: 'Security and Risk Management',
    description: 'Governance, risk management, compliance, and business continuity',
    order: 1,
    icon: 'shield-check',
    color: '#00D9FF',
    isActive: true
  },
  {
    id: 'asset-security',
    name: 'Asset Security',
    description: 'Information and asset classification, handling, and retention',
    order: 2,
    icon: 'database',
    color: '#00B4D8',
    isActive: false // Coming soon
  },
  {
    id: 'security-architecture',
    name: 'Security Architecture and Engineering',
    description: 'Secure design principles, security models, and architecture',
    order: 3,
    icon: 'building',
    color: '#0077B6',
    isActive: false // Coming soon
  },
  {
    id: 'communication-network-security',
    name: 'Communication and Network Security',
    description: 'Network protocols, secure network architecture, and attacks',
    order: 4,
    icon: 'network',
    color: '#023E8A',
    isActive: false // Coming soon
  },
  {
    id: 'identity-access-management',
    name: 'Identity and Access Management',
    description: 'Identity management, authentication, authorization, and accountability',
    order: 5,
    icon: 'user-check',
    color: '#03045E',
    isActive: false // Coming soon
  },
  {
    id: 'security-assessment-testing',
    name: 'Security Assessment and Testing',
    description: 'Security testing, assessments, and security audits',
    order: 6,
    icon: 'search',
    color: '#370617',
    isActive: false // Coming soon
  },
  {
    id: 'security-operations',
    name: 'Security Operations',
    description: 'Incident response, logging, monitoring, and forensics',
    order: 7,
    icon: 'activity',
    color: '#6A040F',
    isActive: false // Coming soon
  },
  {
    id: 'software-development-security',
    name: 'Software Development Security',
    description: 'Secure software development lifecycle and security controls',
    order: 8,
    icon: 'code',
    color: '#9D0208',
    isActive: false // Coming soon
  }
];
