
// Flashcard system with spaced repetition
export interface Flashcard {
  id: string;
  domainId: string;
  front: string;
  back: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const flashcardsData: Flashcard[] = [
  // Security and Risk Management - 8 flashcards
  {
    id: 'fc-srm-1',
    domainId: 'security-risk-management',
    front: 'What are the three core principles of the CIA Triad?',
    back: 'Confidentiality (protecting data from unauthorized access), Integrity (ensuring data accuracy and trustworthiness), and Availability (ensuring authorized access to data when needed).',
    category: 'Fundamentals',
    difficulty: 'easy'
  },
  {
    id: 'fc-srm-2',
    domainId: 'security-risk-management',
    front: 'Define Risk in cybersecurity terms',
    back: 'Risk = Threat × Vulnerability × Asset Value. It represents the potential for loss or damage when a threat exploits a vulnerability.',
    category: 'Risk Management',
    difficulty: 'medium'
  },
  {
    id: 'fc-srm-3',
    domainId: 'security-risk-management',
    front: 'What is the difference between Quantitative and Qualitative Risk Analysis?',
    back: 'Quantitative uses numerical values (SLE, ALE, ARO) to calculate risk. Qualitative uses subjective ratings (High, Medium, Low) based on judgment and experience.',
    category: 'Risk Analysis',
    difficulty: 'medium'
  },
  {
    id: 'fc-srm-4',
    domainId: 'security-risk-management',
    front: 'What does SLE stand for and how is it calculated?',
    back: 'Single Loss Expectancy. SLE = Asset Value × Exposure Factor (percentage of loss). It represents the expected monetary loss from a single security incident.',
    category: 'Risk Metrics',
    difficulty: 'hard'
  },
  {
    id: 'fc-srm-5',
    domainId: 'security-risk-management',
    front: 'Name the four risk response strategies',
    back: '1) Accept (acknowledge and monitor), 2) Avoid (eliminate the risk), 3) Mitigate (reduce likelihood/impact), 4) Transfer (shift risk to third party via insurance/outsourcing).',
    category: 'Risk Treatment',
    difficulty: 'medium'
  },
  {
    id: 'fc-srm-6',
    domainId: 'security-risk-management',
    front: 'What is Defense in Depth?',
    back: 'A layered security approach using multiple security controls at different levels (physical, technical, administrative) so that if one layer fails, others still provide protection.',
    category: 'Security Strategy',
    difficulty: 'easy'
  },
  {
    id: 'fc-srm-7',
    domainId: 'security-risk-management',
    front: 'Explain Due Care vs Due Diligence',
    back: 'Due Care: Taking reasonable steps to protect assets (doing the right thing). Due Diligence: Investigating and understanding risks before taking action (knowing what to do).',
    category: 'Legal Concepts',
    difficulty: 'hard'
  },
  {
    id: 'fc-srm-8',
    domainId: 'security-risk-management',
    front: 'What are the three security control types by purpose?',
    back: 'Preventive (stop incidents before they occur), Detective (identify incidents during or after), and Corrective (fix issues and restore systems after incidents).',
    category: 'Security Controls',
    difficulty: 'medium'
  },

  // Asset Security - 7 flashcards
  {
    id: 'fc-as-1',
    domainId: 'asset-security',
    front: 'What is Data Classification?',
    back: 'The process of organizing data into categories based on sensitivity, value, and criticality to determine appropriate security controls (e.g., Top Secret, Confidential, Public).',
    category: 'Data Management',
    difficulty: 'easy'
  },
  {
    id: 'fc-as-2',
    domainId: 'asset-security',
    front: 'Describe the Data Lifecycle phases',
    back: '1) Create, 2) Store, 3) Use, 4) Share, 5) Archive, 6) Destroy. Security controls must be applied at each phase.',
    category: 'Data Lifecycle',
    difficulty: 'medium'
  },
  {
    id: 'fc-as-3',
    domainId: 'asset-security',
    front: 'What is Data Remanence?',
    back: 'Residual data that remains on storage media after deletion or formatting. Requires secure wiping, degaussing, or physical destruction to prevent recovery.',
    category: 'Data Destruction',
    difficulty: 'hard'
  },
  {
    id: 'fc-as-4',
    domainId: 'asset-security',
    front: 'Explain Data at Rest vs Data in Transit vs Data in Use',
    back: 'At Rest: stored data (encrypt with AES). In Transit: data moving across networks (encrypt with TLS/VPN). In Use: data being processed (protect with memory encryption/secure enclaves).',
    category: 'Data States',
    difficulty: 'medium'
  },
  {
    id: 'fc-as-5',
    domainId: 'asset-security',
    front: 'What is the difference between Data Owner and Data Custodian?',
    back: 'Owner: accountable for data, sets classification and access policies (business role). Custodian: implements controls and handles day-to-day management (IT role).',
    category: 'Data Roles',
    difficulty: 'medium'
  },
  {
    id: 'fc-as-6',
    domainId: 'asset-security',
    front: 'Define Media Sanitization methods',
    back: 'Clearing (logical deletion, data recoverable), Purging (advanced overwriting, hard to recover), Destroying (physical destruction, unrecoverable).',
    category: 'Data Destruction',
    difficulty: 'hard'
  },
  {
    id: 'fc-as-7',
    domainId: 'asset-security',
    front: 'What is Scoping in asset security?',
    back: 'The process of identifying which security controls apply to specific assets based on their classification, location, and regulatory requirements.',
    category: 'Asset Protection',
    difficulty: 'medium'
  }
];

// Helper functions
export function getFlashcardsByDomain(domainId: string): Flashcard[] {
  return flashcardsData.filter(fc => fc.domainId === domainId);
}

export function getRandomFlashcards(domainId: string, count: number = 5): Flashcard[] {
  const domainCards = getFlashcardsByDomain(domainId);
  const shuffled = [...domainCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getFlashcardsByDifficulty(domainId: string, difficulty: Flashcard['difficulty']): Flashcard[] {
  return flashcardsData.filter(fc => fc.domainId === domainId && fc.difficulty === difficulty);
}

