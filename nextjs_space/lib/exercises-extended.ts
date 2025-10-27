// Extended exercise bank with 25+ additional questions across domains

export interface Exercise {
  id: string;
  lessonId: string;
  domainId: string;
  type: 'multiple-choice' | 'true-false' | 'scenario';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
}

export const extendedExercises: Exercise[] = [
  // Security and Risk Management - Domain 1 (13 new questions)
  {
    id: 'ex-srm-13',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'What is the primary purpose of a Business Impact Analysis (BIA)?',
    options: [
      'To calculate the organization\'s annual revenue',
      'To identify critical business functions and their recovery priorities',
      'To audit financial statements',
      'To assess employee performance'
    ],
    correctAnswer: 1,
    explanation: 'A BIA identifies critical business functions, their dependencies, and recovery time objectives (RTO) to prioritize business continuity efforts.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-14',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'true-false',
    question: 'Residual risk is the risk that remains after implementing security controls.',
    correctAnswer: 0,
    explanation: 'TRUE. Residual risk is what remains after controls are applied. It should be at an acceptable level according to the organization\'s risk appetite.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-srm-15',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'Which security framework provides a risk-based approach to selecting security controls?',
    options: [
      'ISO 27001',
      'NIST Cybersecurity Framework',
      'CIS Controls',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'All major frameworks (ISO 27001, NIST CSF, CIS Controls) incorporate risk-based approaches for selecting appropriate security controls.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-16',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'scenario',
    question: 'Your organization faces a potential data breach that could cost $500,000. Implementing a security control costs $100,000 and reduces the likelihood by 80%. What is the value of this control?',
    options: [
      '$100,000',
      '$400,000',
      '$300,000',
      '$500,000'
    ],
    correctAnswer: 2,
    explanation: 'Risk reduction = $500,000 × 80% = $400,000. Net value = $400,000 - $100,000 = $300,000. This control provides positive ROI.',
    difficulty: 'hard',
    xpReward: 25
  },
  {
    id: 'ex-srm-17',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'What is the formula for Annual Loss Expectancy (ALE)?',
    options: [
      'ALE = SLE × Asset Value',
      'ALE = SLE × ARO',
      'ALE = Asset Value × Exposure Factor',
      'ALE = Threat × Vulnerability'
    ],
    correctAnswer: 1,
    explanation: 'ALE (Annual Loss Expectancy) = SLE (Single Loss Expectancy) × ARO (Annual Rate of Occurrence). This calculates expected annual loss.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-18',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'true-false',
    question: 'Administrative controls include policies, procedures, and training programs.',
    correctAnswer: 0,
    explanation: 'TRUE. Administrative (management) controls are non-technical measures like policies, procedures, training, and awareness programs.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-srm-19',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'Which principle states that subjects should have only the minimum access needed to perform their job?',
    options: [
      'Separation of Duties',
      'Least Privilege',
      'Need to Know',
      'Defense in Depth'
    ],
    correctAnswer: 1,
    explanation: 'Least Privilege ensures users/systems have only the minimum access rights necessary to perform authorized tasks, reducing security risks.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-srm-20',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'scenario',
    question: 'A company wants to avoid the risk of data center failure. Which risk response strategy should they choose?',
    options: [
      'Risk Mitigation',
      'Risk Transfer',
      'Risk Avoidance',
      'Risk Acceptance'
    ],
    correctAnswer: 2,
    explanation: 'Risk Avoidance means eliminating the risk entirely, such as moving to cloud infrastructure to avoid data center risks.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-21',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'What type of control is a security awareness training program?',
    options: [
      'Technical control',
      'Physical control',
      'Administrative control',
      'Detective control'
    ],
    correctAnswer: 2,
    explanation: 'Security awareness training is an administrative (management) control that educates users about security policies and best practices.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-srm-22',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'true-false',
    question: 'Separation of Duties helps prevent fraud by requiring multiple people to complete a sensitive task.',
    correctAnswer: 0,
    explanation: 'TRUE. Separation of Duties (SoD) divides critical functions among multiple people to prevent fraud, errors, and conflicts of interest.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-srm-23',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'multiple-choice',
    question: 'Which is NOT a valid security governance principle?',
    options: [
      'Alignment with business objectives',
      'Risk management integration',
      'Maximizing security budget regardless of risk',
      'Stakeholder involvement'
    ],
    correctAnswer: 2,
    explanation: 'Security governance should align with business objectives and be risk-based, not automatically maximize spending without considering actual risks.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-24',
    lessonId: 'lesson-srm-2',
    domainId: 'security-risk-management',
    type: 'scenario',
    question: 'Your organization purchases cyber insurance for $50K/year to cover potential ransomware losses. What risk strategy is this?',
    options: [
      'Risk Avoidance',
      'Risk Mitigation',
      'Risk Transfer',
      'Risk Acceptance'
    ],
    correctAnswer: 2,
    explanation: 'Purchasing insurance is Risk Transfer - shifting financial consequences to a third party (insurance company).',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-srm-25',
    lessonId: 'lesson-srm-1',
    domainId: 'security-risk-management',
    type: 'true-false',
    question: 'Inherent risk is the risk level before any controls are applied.',
    correctAnswer: 0,
    explanation: 'TRUE. Inherent risk is the natural level of risk before controls. Residual risk is what remains after controls are implemented.',
    difficulty: 'easy',
    xpReward: 10
  },

  // Asset Security - Domain 2 (12 new questions)
  {
    id: 'ex-as-13',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'multiple-choice',
    question: 'What is the correct order of data classification levels in a commercial organization (highest to lowest)?',
    options: [
      'Public, Internal, Confidential, Secret',
      'Confidential, Internal, Sensitive, Public',
      'Secret, Confidential, Sensitive, Public',
      'Top Secret, Secret, Confidential, Unclassified'
    ],
    correctAnswer: 1,
    explanation: 'Commercial organizations typically use: Confidential (highest), Internal/Private, Sensitive, Public (lowest). Government uses Top Secret, Secret, etc.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-14',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'true-false',
    question: 'Data masking is a technique to protect sensitive data in non-production environments.',
    correctAnswer: 0,
    explanation: 'TRUE. Data masking replaces sensitive data with realistic but fake data for testing/development while preserving data structure.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-as-15',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'multiple-choice',
    question: 'Which encryption method should be used for data in transit over the internet?',
    options: [
      'AES-256',
      'TLS 1.3',
      'RSA-2048',
      'MD5'
    ],
    correctAnswer: 1,
    explanation: 'TLS 1.3 (Transport Layer Security) is the standard for encrypting data in transit. AES-256 is for data at rest. MD5 is deprecated.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-16',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'scenario',
    question: 'You need to permanently destroy hard drives containing Top Secret data. Which method is most appropriate?',
    options: [
      'Formatting the drive',
      'Software overwriting (7 passes)',
      'Degaussing followed by physical destruction',
      'Deleting all files'
    ],
    correctAnswer: 2,
    explanation: 'For Top Secret data, degaussing (magnetic field erasure) followed by physical destruction (shredding/incineration) ensures complete data destruction.',
    difficulty: 'hard',
    xpReward: 25
  },
  {
    id: 'ex-as-17',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'true-false',
    question: 'Tokenization replaces sensitive data with non-sensitive substitutes while maintaining a mapping to retrieve original data.',
    correctAnswer: 0,
    explanation: 'TRUE. Tokenization substitutes sensitive data (like credit cards) with tokens. A secure token vault maintains the mapping for legitimate retrieval.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-18',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'multiple-choice',
    question: 'Who is ultimately accountable for data classification and protection decisions?',
    options: [
      'Data Custodian',
      'Data Owner',
      'Security Administrator',
      'Database Administrator'
    ],
    correctAnswer: 1,
    explanation: 'The Data Owner (usually a business manager) is accountable for classification decisions and access policies. Custodians implement them.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-as-19',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'multiple-choice',
    question: 'What is the primary purpose of Digital Rights Management (DRM)?',
    options: [
      'Encrypt data at rest',
      'Control and restrict usage of digital content',
      'Monitor user activity',
      'Backup critical data'
    ],
    correctAnswer: 1,
    explanation: 'DRM controls how digital content can be used, distributed, and accessed, protecting intellectual property from unauthorized use.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-20',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'scenario',
    question: 'A cloud provider stores your encrypted data and also holds the encryption keys. What risk does this create?',
    options: [
      'No risk - this is standard practice',
      'Data is vulnerable if provider is compromised',
      'Encryption becomes ineffective',
      'Compliance violations'
    ],
    correctAnswer: 1,
    explanation: 'If the provider holds both data and keys, a breach could expose everything. Better to use customer-managed keys (BYOK) or key management services.',
    difficulty: 'hard',
    xpReward: 25
  },
  {
    id: 'ex-as-21',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'true-false',
    question: 'Data loss prevention (DLP) systems can prevent unauthorized data exfiltration.',
    correctAnswer: 0,
    explanation: 'TRUE. DLP systems monitor, detect, and block sensitive data from leaving the organization through email, USB, web uploads, etc.',
    difficulty: 'easy',
    xpReward: 10
  },
  {
    id: 'ex-as-22',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'multiple-choice',
    question: 'What is the main difference between data encryption and data obfuscation?',
    options: [
      'Encryption is reversible with a key; obfuscation makes data unclear but may be reversible',
      'They are the same thing',
      'Obfuscation is stronger than encryption',
      'Encryption is only for data at rest'
    ],
    correctAnswer: 0,
    explanation: 'Encryption uses algorithms and keys for reversible protection. Obfuscation makes data harder to understand but isn\'t cryptographically secure.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-23',
    lessonId: 'lesson-as-1',
    domainId: 'asset-security',
    type: 'scenario',
    question: 'Your organization wants to allow employees to work on sensitive documents from home. What control is most appropriate?',
    options: [
      'Email documents to personal accounts',
      'Use cloud storage with end-to-end encryption and MFA',
      'Save to USB drives',
      'Print documents to take home'
    ],
    correctAnswer: 1,
    explanation: 'Cloud storage with E2E encryption and MFA provides secure remote access while maintaining control and audit trails.',
    difficulty: 'medium',
    xpReward: 15
  },
  {
    id: 'ex-as-24',
    lessonId: 'lesson-as-2',
    domainId: 'asset-security',
    type: 'true-false',
    question: 'Steganography hides data within other files (like images) to avoid detection.',
    correctAnswer: 0,
    explanation: 'TRUE. Steganography conceals data within other files. Unlike encryption (which is obvious but unreadable), steganography hides the existence of data.',
    difficulty: 'medium',
    xpReward: 15
  }
];

// Combine with existing exercises
export function getAllExercises(): Exercise[] {
  return extendedExercises;
}

export function getExercisesByDomain(domainId: string): Exercise[] {
  return extendedExercises.filter(ex => ex.domainId === domainId);
}

export function getExercisesByLesson(lessonId: string): Exercise[] {
  return extendedExercises.filter(ex => ex.lessonId === lessonId);
}

export function getRandomExercises(domainId: string, count: number = 10): Exercise[] {
  const domainExercises = getExercisesByDomain(domainId);
  const shuffled = [...domainExercises].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
